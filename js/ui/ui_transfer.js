window.FGM = window.FGM || {};
FGM.UI = FGM.UI || {};

(function (FGM) {
  const { fmtMoney, fmtWage } = FGM.Utils;

  FGM.UI.Transfer = {
    mode: 'MARKET',
    sortRules: [
      { key: 'ovr', dir: 'desc' },
      { key: 'age', dir: 'asc' }
    ],
    page: 1,
    pageSize: 25,
    _lastFilterSig: '',

    populateLeagueFilter() {
      const sel = document.getElementById('trFilterLeague'), prev = sel.value || 'ALL';
      sel.innerHTML = `<option value="ALL">${FGM.L('allLeagues')}</option>` + FGM.Registry.getAllLeagues().map(l => `<option value="${l.id}">${FGM.T(l.name)}</option>`).join('');
      sel.value = prev;
    },

    getRemainingMonths(player, state) {
      if (!player.clubId) return 0;
      const d = FGM.Career.getWeekDateObj(state) || new Date(2000 + state.season, 6, 1);
      const endYear = 2001 + state.season;
      const monthsToJune = Math.max(1, (endYear - d.getFullYear()) * 12 + (5 - d.getMonth()) + (d.getDate() <= 15 ? 1 : 0));
      const yrs = player.contractYears || 1;
      return yrs <= 1 ? monthsToJune : ((yrs - 1) * 12 + monthsToJune);
    },

    renderIncomingOffersHtml() {
      const s = FGM.Career.state, offers = s.incomingOffers || [];
      if (!offers.length) return '';
      const userClub = FGM.Career.getUserClub(), canSell = userClub.roster.length > FGM.Transfer.MIN_SQUAD;
      return `<div class="neg-box" style="border-color:var(--gold);margin-bottom:14px;"><strong style="color:var(--gold);display:block;margin-bottom:8px;">📩 Kulübüne Gelen Transfer Teklifleri (${offers.length})</strong>${offers.map(off => {
        const buyer = s.clubs[off.buyerClubId], p = s.players[off.playerId]; if (!buyer || !p) return '';
        const val = FGM.Rating.calcMarketValue(p), wp = off.wagePct ?? 100;
        const offerTxt = off.type === 'LOAN'
          ? `Kiralık: <strong>${off.amount > 0 ? fmtMoney(off.amount) : '0 € (Ücretsiz)'}</strong> + <strong>%${wp} Maaş</strong> (${fmtWage((p.wage || 0) * (wp / 100))})`
          : `Bonservis: <strong>${fmtMoney(off.amount)}</strong>`;
        return `<div class="finance-log-row" style="align-items:center;margin-bottom:6px;flex-wrap:wrap;">
          <span>${FGM.SVG.crest(buyer, 'sm')} <strong>${buyer.name}</strong> → <strong>${p.name}</strong> (${p.pos}, OVR ${p.ovr}) •
            <span style="color:#86efac;">${offerTxt}</span>
            <small style="color:var(--gold);margin-left:6px;">(Değer: <strong>${fmtMoney(val)}</strong>)</small>
          </span>
          <span style="display:flex;gap:6px;">
            <button class="success sm-btn" data-inact="accept" data-offid="${off.id}" ${!canSell ? 'disabled' : ''}>Kabul Et</button>
            <button class="primary sm-btn" data-inact="counter" data-offid="${off.id}" ${!canSell ? 'disabled' : ''}>💬 Karşı Teklif</button>
            <button class="danger sm-btn" data-inact="reject" data-offid="${off.id}">Reddet</button>
          </span>
        </div>`;
      }).join('')}</div>`;
    },

    renderPaginationHtml(totalItems, totalPages) {
      if (totalItems === 0) return '';
      const startPage = Math.max(1, this.page - 2), endPage = Math.min(totalPages, startPage + 4), adjStart = Math.max(1, endPage - 4);
      let nums = '';
      for (let i = adjStart; i <= endPage; i++) nums += `<button class="sm-btn ${i === this.page ? 'primary' : ''}" data-page="${i}">${i}</button>`;
      return `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:12px;padding-top:10px;border-top:1px solid var(--border);">
        <span style="font-size:0.79rem;color:var(--silver);">Toplam <strong>${totalItems}</strong> oyuncu • Sayfa <strong>${this.page}/${totalPages}</strong></span>
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          <button class="sm-btn" data-page="1" ${this.page <= 1 ? 'disabled' : ''}>⏮️</button>
          <button class="sm-btn" data-page="${this.page - 1}" ${this.page <= 1 ? 'disabled' : ''}>◀️ Önceki</button>
          ${nums}
          <button class="sm-btn" data-page="${this.page + 1}" ${this.page >= totalPages ? 'disabled' : ''}>Sonraki ▶️</button>
          <button class="sm-btn" data-page="${totalPages}" ${this.page >= totalPages ? 'disabled' : ''}>⏭️</button>
        </div>
      </div>`;
    },

    compareByKey(a, b, key, dirStr, mode = 'MARKET', userClub = null) {
      const dir = dirStr === 'asc' ? 1 : -1;
      const wMode = mode === 'BOSMAN' ? 'BOSMAN' : 'RENEW';
      switch (key) {
        case 'age': return (a.age - b.age) * dir;
        case 'contract': {
          const va = a.retiringEndOfSeason ? 99 : (a.contractYears || 0);
          const vb = b.retiringEndOfSeason ? 99 : (b.contractYears || 0);
          return (va - vb) * dir;
        }
        case 'wage': return (FGM.Rating.getExpectedWage(a, wMode, userClub) - FGM.Rating.getExpectedWage(b, wMode, userClub)) * dir;
        case 'value': return (FGM.Rating.calcMarketValue(a) - FGM.Rating.calcMarketValue(b)) * dir;
        case 'ovr': default: return (a.ovr - b.ovr) * dir;
      }
    },

    sortList(list, mode = 'MARKET', userClub = null) {
      return list.sort((a, b) => {
        if (mode === 'FOLLOWED' && userClub) {
          const aBos = a.preContractClubId === userClub.id ? 0 : 1;
          const bBos = b.preContractClubId === userClub.id ? 0 : 1;
          if (aBos !== bBos) return aBos - bBos;
        }
        for (const r of this.sortRules) {
          const diff = this.compareByKey(a, b, r.key, r.dir, mode, userClub);
          if (diff !== 0) return diff;
        }
        return b.ovr - a.ovr;
      });
    },

    render() {
      const s = FGM.Career.state, userClub = FGM.Career.getUserClub();
      if (!userClub) return;
      this.populateLeagueFilter();

      s.watchlist = (s.watchlist || []).filter(id => !!s.players[id]);
      const mode = this.mode || 'MARKET';
      const affordSub = document.getElementById('trAffordSub').value || 'BUY';
      const bosmanJoinDate = `01.07.${2001 + s.season}`;

      const trSel = document.getElementById('trFilterMode');
      trSel.value = (mode === 'MARKET') ? 'MARKET' : '';
      document.getElementById('trAffordSub').classList.toggle('hidden', mode !== 'AFFORDABLE');

      document.querySelectorAll('#transferModeBtns .tab-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.trmode === mode);
      });
      const qWatchBtn = document.getElementById('btnQuickWatchlist');
      if (qWatchBtn) qWatchBtn.textContent = `⭐ Takip Listesi (${s.watchlist.length})`;

      const win = FGM.Transfer.getWindowStatus(s), open = FGM.Transfer.isWindowOpen(s), bosmanOn = FGM.Transfer.isBosmanActive(s);
      const winLbl = win === 'SUMMER' ? FGM.L('winSummer') : (win === 'WINTER' ? FGM.L('winWinter') : FGM.L('winClosed'));
      const winColor = open ? '#86efac' : '#fca5a5', bosmanLbl = bosmanOn ? ' • <strong style="color:var(--gold);">📜 Bosman (<6 Ay) Aktif</strong>' : '';

      document.getElementById('transferWindowInfo').innerHTML = `<strong style="color:${winColor};">${winLbl}</strong>${bosmanLbl} • 📅 ${FGM.Career.getWeekDateLabel(s)} • ${FGM.L('stRep')}: <strong>${userClub.reputation}</strong>`;
      const wageBill = FGM.Rating.calcClubWageBill(userClub, s.players);
      document.getElementById('transferBudgetBadge').innerHTML = `<span class="hdr-pill money ${userClub.budget < 0 ? 'debt' : ''}">${FGM.L('curCash')}: ${fmtMoney(userClub.budget)}</span><span class="hdr-pill">${FGM.L('periodWage')}: ${fmtWage(wageBill)}</span><span class="hdr-pill">${FGM.L('squadLbl')}: ${userClub.roster.length} (Min ${FGM.Transfer.MIN_SQUAD})</span>`;

      const leagueF = document.getElementById('trFilterLeague').value, posF = document.getElementById('trFilterPos').value;
      const q = (document.getElementById('trSearchInput').value || '').trim().toLowerCase();
      const sig = `${mode}|${affordSub}|${leagueF}|${posF}|${q}|` + this.sortRules.map(r => `${r.key}:${r.dir}`).join(',');
      if (sig !== this._lastFilterSig) { this.page = 1; this._lastFilterSig = sig; }

      let list = [], modeNote = '';

      if (mode === 'FREE') {
        list = s.freeAgents.map(id => s.players[id]).filter(Boolean);
      } else if (mode === 'FOLLOWED') {
        modeNote = `<div class="neg-box" style="border-color:var(--gold);">⭐ <strong>Takip Listesi:</strong> Takip ettiğin oyuncuları ve Bosman ile anlaşıp <strong>${bosmanJoinDate}</strong> tarihinde kadrona katılacak isimleri burada görebilirsin.</div>`;
        list = s.watchlist.map(id => s.players[id]).filter(p => {
          if (!p) return false;
          if (leagueF !== 'ALL') { const c = p.clubId ? s.clubs[p.clubId] : null; if (!c || c.leagueId !== leagueF) return false; }
          return true;
        });
      } else if (mode === 'SELL') {
        modeNote = `<div class="neg-box" style="border-color:var(--sky);">🏷️ Satış veya kiralık listesine koyduğun oyuncular için önümüzdeki haftalarda seviyelerine uygun kulüplerden teklifler gelir.</div>`;
        list = FGM.Rating.getClubPlayers(userClub, s.players);
      } else if (mode === 'BOSMAN') {
        if (!bosmanOn) modeNote = `<div class="neg-box" style="border-color:var(--gold);">📜 Bosman ön-sözleşmeleri <strong>Ocak ayından (≤6 Ay kala)</strong> itibaren imzalanabilir.</div>`;
        Object.values(s.players).forEach(p => {
          if (!p.clubId || p.clubId === userClub.id || p.loanFromClubId || p.retiringEndOfSeason || p.preContractClubId) return;
          const c = s.clubs[p.clubId];
          if (!c || c.isTempEuro || (p.contractYears || 1) > 1) return;
          if (leagueF !== 'ALL' && c.leagueId !== leagueF) return;
          if (FGM.Transfer.checkPlayerAcceptance(userClub, c, p, s, false).ok) list.push(p);
        });
      } else if (mode === 'AFFORDABLE') {
        if (affordSub === 'BUY') {
          modeNote = `<div class="neg-box" style="border-color:#22c55e;">🎯 İtibarına (<strong>${userClub.reputation}</strong>) ve bütçene (<strong>${fmtMoney(userClub.budget)}</strong>) uygun <strong>satın alınabilir</strong>, Bosman ve serbest oyuncular.</div>`;
          Object.values(s.players).forEach(p => {
            if (p.retiringEndOfSeason || p.clubId === userClub.id) return;
            if (!p.clubId) {
              if (leagueF === 'ALL' && FGM.Transfer.checkPlayerAcceptance(userClub, null, p, s, false).ok) {
                if (userClub.budget >= FGM.Rating.calcSigningBonus(p, 'FREE')) list.push(p);
              }
              return;
            }
            const c = s.clubs[p.clubId];
            if (!c || c.isTempEuro || (leagueF !== 'ALL' && c.leagueId !== leagueF)) return;
            const isBos = FGM.Transfer.isBosmanEligible(p, s)
              && userClub.budget >= FGM.Rating.calcSigningBonus(p, 'BOSMAN')
              && FGM.Transfer.checkPlayerAcceptance(userClub, c, p, s, false).ok;
            const canBuy = open && c.roster.length > FGM.Transfer.MIN_SQUAD && FGM.Transfer.getAskingPrice(c, p) <= userClub.budget && FGM.Transfer.checkPlayerAcceptance(userClub, c, p, s, false).ok;
            if (isBos || canBuy) list.push(p);
          });
        } else {
          modeNote = `<div class="neg-box" style="border-color:#38bdf8;">🤝 İtibarına ve bütçene (<strong>${fmtMoney(userClub.budget)}</strong>) uygun <strong>kiralanabilir</strong> oyuncular.</div>`;
          if (open) {
            Object.values(s.players).forEach(p => {
              if (!p.clubId || p.clubId === userClub.id || p.retiringEndOfSeason || p.loanFromClubId) return;
              const c = s.clubs[p.clubId];
              if (!c || c.isTempEuro || c.roster.length <= FGM.Transfer.MIN_SQUAD || (leagueF !== 'ALL' && c.leagueId !== leagueF)) return;
              if (!FGM.Transfer.checkPlayerAcceptance(userClub, c, p, s, true).ok) return;
              const wCost = +(p.wage || FGM.Rating.calcPeriodWage(p)).toFixed(2);
              const polMax = FGM.Transfer.getLoanPolicy(c, p, s, 0, 100, userClub);
              if (polMax.isStarterBlocked || (polMax.chance < 40 && !FGM.Transfer.isLoanListed(c, p, s))) return;
              const minLoanNeed = polMax.requiresFee ? +(polMax.suggestedFee + wCost * 0.5).toFixed(2) : +(wCost * 0.5).toFixed(2);
              if (minLoanNeed <= userClub.budget) list.push(p);
            });
          }
        }
      } else if (mode === 'LOAN_LIST') {
        Object.values(s.players).forEach(p => {
          if (p.clubId && p.clubId !== userClub.id) {
            const c = s.clubs[p.clubId];
            if (c && (leagueF === 'ALL' || c.leagueId === leagueF) && FGM.Transfer.isLoanListed(c, p, s)) list.push(p);
          }
        });
      } else {
        Object.values(s.players).forEach(p => {
          if (p.clubId && p.clubId !== userClub.id && s.clubs[p.clubId] && !s.clubs[p.clubId].isTempEuro && (leagueF === 'ALL' || s.clubs[p.clubId].leagueId === leagueF)) list.push(p);
        });
      }

      list = list.filter(p => (posF === 'ALL' || p.pos === posF) && (!q || p.name.toLowerCase().includes(q) || (p.clubId && s.clubs[p.clubId]?.name.toLowerCase().includes(q))));
      list = this.sortList(list, mode, userClub);

      const totalItems = list.length, totalPages = Math.max(1, Math.ceil(totalItems / this.pageSize));
      this.page = Math.max(1, Math.min(this.page, totalPages));
      const pagedList = list.slice((this.page - 1) * this.pageSize, this.page * this.pageSize);

      const box = document.getElementById('transferMarketList'), incomingHtml = this.renderIncomingOffersHtml() + modeNote;
      const thSort = (key, label) => {
        const idx = this.sortRules.findIndex(r => r.key === key);
        const active = idx !== -1;
        const arrow = active ? (this.sortRules[idx].dir === 'asc' ? ' ▲' : ' ▼') : '';
        const priBadge = active ? `<sup data-pri="${key}" title="1. önceliğe al" style="margin-left:3px;padding:0 4px;border-radius:3px;background:rgba(245,197,24,0.22);color:var(--gold);cursor:pointer;">${idx + 1}</sup>` : '';
        return `<th class="sort-th" data-sort="${key}" style="cursor:pointer;user-select:none;color:${active ? 'var(--gold)' : 'var(--muted)'};">${label}${arrow}${priBadge}</th>`;
      };

      if (!pagedList.length) box.innerHTML = incomingHtml + `<p style="color:var(--muted);">${mode === 'FOLLOWED' ? 'Takip listende henüz oyuncu yok.' : 'Bu kriterlere uygun oyuncu bulunamadı.'}</p>`;
      else {
        const wMode = mode === 'BOSMAN' ? 'BOSMAN' : 'RENEW';
        const rows = pagedList.map(p => {
          const club = p.clubId ? s.clubs[p.clubId] : null, val = FGM.Rating.calcMarketValue(p), tier = FGM.Rating.getTier(p.ovr);
          const tierLbl = FGM.L(tier === 'star' ? 'tierStar' : (tier === 'starter' ? 'tierStarter' : 'tierSquad'));
          const locked = FGM.Transfer.isNegotiationLocked(p, s), bosman = FGM.Transfer.isBosmanEligible(p, s);
          const watched = FGM.Transfer.isWatched(p.id, s), remM = this.getRemainingMonths(p, s);
          const isMyBosman = p.preContractClubId === userClub.id;
          const expWage = FGM.Rating.getExpectedWage(p, wMode, userClub);

          let contractStr = p.clubId ? `${p.contractYears || 1}y` : `<span class="status-badge status-regen">Serbest</span>`;
          if (p.retiringEndOfSeason) contractStr = `🛑 Emekli`;
          else if (isMyBosman) contractStr = `<span class="status-badge status-regen">✅ ${bosmanJoinDate}</span>`;
          else if (p.preContractClubId) contractStr = `<span class="status-badge status-bosman">📝 ${s.clubs[p.preContractClubId]?.short}</span>`;
          else if (p.clubId && (p.contractYears || 1) <= 1) {
            contractStr = bosman
              ? `<span class="status-badge status-regen">Bosman (${remM} Ay)</span>`
              : `<span class="status-badge" style="background:rgba(245,197,24,0.2);color:var(--gold);">${remM} Ay</span>`;
          }

          let actionHtml = '';
          if (mode === 'SELL') {
            if (!open) actionHtml = `<span style="color:var(--muted);font-size:0.74rem;">${FGM.L('winClosed')}</span>`;
            else if (userClub.roster.length <= FGM.Transfer.MIN_SQUAD) actionHtml = `<span style="color:#fca5a5;font-size:0.74rem;">Min ${FGM.Transfer.MIN_SQUAD}</span>`;
            else if (p.loanFromClubId) actionHtml = `<span style="color:var(--muted);font-size:0.74rem;">${FGM.L('loanTag')}</span>`;
            else if (p.retiringEndOfSeason) actionHtml = `<span style="color:#fca5a5;font-size:0.73rem;">Emekli Oluyor</span>`;
            else if (p.listedFor) {
              const badge = p.listedFor === 'LOAN' ? `<span class="status-badge tier-starter">🤝 Kiralık Listesi</span>` : `<span class="status-badge status-regen">🏷️ Satış Listesi</span>`;
              actionHtml = `${badge} <button class="danger sm-btn" data-act="unlist" data-pid="${p.id}">Çıkar</button>`;
            } else {
              actionHtml = `<button class="primary sm-btn" data-act="listsell" data-pid="${p.id}">Satışa Koy</button> <button class="sm-btn" data-act="listloan" data-pid="${p.id}">Kiraya Koy</button>`;
            }
          } else {
            if (p.clubId === userClub.id) actionHtml = `<span class="status-badge status-regen">✅ Kadroda</span>`;
            else if (isMyBosman) actionHtml = `<span class="status-badge status-regen">📅 ${bosmanJoinDate}</span>`;
            else if (locked) actionHtml = `<span class="status-badge status-ban">🔒 ${p.negotiateLockUntilWeek - s.week}h</span>`;
            else if (p.retiringEndOfSeason) actionHtml = `<span style="color:#fca5a5;font-size:0.73rem;">Emekli Oluyor</span>`;
            else if (!p.clubId) actionHtml = `<button class="success sm-btn" data-act="free" data-pid="${p.id}">${FGM.L('signFreeBtn')}</button>`;
            else if (mode === 'LOAN_LIST' || (mode === 'AFFORDABLE' && affordSub === 'LOAN')) actionHtml = !open ? `<span style="color:var(--muted);font-size:0.74rem;">${FGM.L('winClosed')}</span>` : `<button class="success sm-btn" data-act="negloan" data-pid="${p.id}">Kiralık Teklifi</button>`;
            else {
              const lockedMin = club && club.roster.length <= FGM.Transfer.MIN_SQUAD;
              if (bosman) { actionHtml = `<button class="success sm-btn" data-act="bosman" data-pid="${p.id}">📜 Bosman (€0)</button>`; if (open && !lockedMin) actionHtml += ` <button class="primary sm-btn" data-act="neg" data-pid="${p.id}">${FGM.L('offerBtn')}</button>`; }
              else if (!open) actionHtml = `<span style="color:var(--muted);font-size:0.74rem;">${mode === 'BOSMAN' ? `Ocak'ta açılır` : FGM.L('winClosed')}</span>`;
              else if (lockedMin) actionHtml = `<span style="color:#fca5a5;font-size:0.74rem;">Min ${FGM.Transfer.MIN_SQUAD}</span>`;
              else actionHtml = `<button class="primary sm-btn" data-act="neg" data-pid="${p.id}">${FGM.L('offerBtn')}</button>`;
            }
            const watchBtn = `<button class="sm-btn" data-watch="${p.id}" style="${watched ? 'border-color:var(--gold);color:var(--gold);' : ''}">${watched ? '★ Takipte' : '☆ Takip Et'}</button>`;
            actionHtml = `<span style="display:inline-flex;gap:5px;flex-wrap:wrap;justify-content:center;">${actionHtml} ${watchBtn}</span>`;
          }

          return `<tr class="${isMyBosman ? 'player-row' : ''}"><td><strong>${p.name}</strong></td><td>${club ? `${FGM.SVG.crest(club, 'sm')} ${club.short} <small style="color:var(--muted);">(${club.reputation})</small>` : 'Serbest'}</td><td>${p.pos}</td><td>${p.age}</td><td><strong style="color:var(--gold);">${p.ovr}</strong></td><td><span class="tier-tag tier-${tier}">${tierLbl}</span></td><td>${contractStr}</td><td>${fmtWage(expWage)}</td><td>${fmtMoney(val)}</td><td>${actionHtml}</td></tr>`;
        }).join('');

        box.innerHTML = incomingHtml + `<table><thead><tr>
          <th>${FGM.L('tblPlayer')}</th><th>${FGM.L('tblTeam')}</th><th>${FGM.L('tblPos')}</th>
          ${thSort('age', FGM.L('tblAge'))}${thSort('ovr', FGM.L('tblOvr'))}<th>${FGM.L('tblTier')}</th>
          ${thSort('contract', 'Sözl.')}${thSort('wage', 'Beklenen Maaş')}${thSort('value', 'Değer')}<th>${FGM.L('tblAction')}</th>
        </tr></thead><tbody>${rows}</tbody></table>` + this.renderPaginationHtml(totalItems, totalPages);
      }

      box.querySelectorAll('button[data-page]').forEach(btn => { btn.onclick = () => { this.page = Number(btn.dataset.page); this.render(); }; });
      box.querySelectorAll('sup[data-pri]').forEach(sup => {
        sup.onclick = e => {
          e.stopPropagation();
          const k = sup.dataset.pri;
          const idx = this.sortRules.findIndex(r => r.key === k);
          if (idx > 0) {
            const [item] = this.sortRules.splice(idx, 1);
            this.sortRules.unshift(item);
            this.render();
          }
        };
      });

      box.querySelectorAll('th.sort-th').forEach(th => {
        th.onclick = () => {
          const k = th.dataset.sort;
          const existing = this.sortRules.find(r => r.key === k);
          if (existing) {
            existing.dir = existing.dir === 'asc' ? 'desc' : 'asc';
          } else {
            const defDir = (k === 'age' || k === 'contract') ? 'asc' : 'desc';
            this.sortRules = [{ key: k, dir: defDir }, ...this.sortRules.filter(r => r.key === 'ovr' || r.key === 'age')];
          }
          this.render();
        };
      });
      box.querySelectorAll('button[data-watch]').forEach(btn => {
        btn.onclick = () => {
          const added = FGM.Transfer.toggleWatch(btn.dataset.watch, s), pl = s.players[btn.dataset.watch];
          FGM.Career.save();
          if (pl) FGM.Utils.showToast(added ? '⭐ Takip Listesine Eklendi' : 'Takipten Çıkarıldı', pl.name);
          this.render();
        };
      });
      box.querySelectorAll('button[data-act]').forEach(btn => { btn.onclick = () => this.handleAction(btn.dataset.act, btn.dataset.pid); });
      box.querySelectorAll('button[data-inact]').forEach(btn => {
        btn.onclick = () => {
          const act = btn.dataset.inact, offId = btn.dataset.offid;
          if (act === 'counter') { this.openIncomingCounterModal(offId); return; }
          const res = FGM.Transfer.respondIncomingOffer(offId, act === 'accept', s);
          if (!res.ok) { FGM.Utils.showToast('İşlem Başarısız', res.reason); return; }
          if (res.accepted) {
            FGM.Audio.cash();
            const txt = res.isLoan ? `${res.playerName} → ${res.buyerName} (${fmtMoney(res.amount)} + %${res.wagePct} Maaş)` : `${res.playerName} → ${res.buyerName} (+${fmtMoney(res.amount)})`;
            FGM.Utils.showToast('Teklif Onaylandı!', txt);
          }
          FGM.Career.save(); FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
        };
      });
    },

    openIncomingCounterModal(offerId) {
      const s = FGM.Career.state, off = (s.incomingOffers || []).find(o => o.id === offerId);
      if (!off) return;
      const buyer = s.clubs[off.buyerClubId], p = s.players[off.playerId]; if (!buyer || !p) return;
      const isLoan = off.type === 'LOAN', val = FGM.Rating.calcMarketValue(p), pWage = p.wage || FGM.Rating.calcPeriodWage(p);
      const refVal = isLoan ? +(val * 0.16).toFixed(2) : val;
      const suggestAmt = isLoan ? +(Math.max(off.amount, refVal * 0.7)).toFixed(2) : +Math.max(off.amount * 1.12, refVal * 1.05).toFixed(2);
      const initWagePct = off.wagePct ?? 100, modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');

      body.innerHTML = `
        <h2>💬 Gelen Teklife Karşı Teklif</h2>
        <div class="neg-box">Alıcı: ${FGM.SVG.crest(buyer, 'sm')} <strong>${buyer.name}</strong> (Bütçe: <strong>${fmtMoney(buyer.budget)}</strong>)<br>
          Oyuncu: <strong>${p.name}</strong> (${p.pos}, OVR <strong style="color:var(--gold);">${p.ovr}</strong> • Maaş: ${fmtWage(pWage)})<br>
          İlk Teklif: <strong style="color:#86efac;">${isLoan ? `${off.amount > 0 ? fmtMoney(off.amount) : '0 €'} + %${initWagePct} Maaş` : fmtMoney(off.amount)}</strong></div>
        <div style="margin:10px 0;">
          <label style="font-size:0.82rem;">${isLoan ? 'İstediğin Kiralama Ücreti (M€, 0 olabilir)' : 'Karşı Teklif Tutarı (M€)'}</label>
          <input type="number" step="${isLoan ? '0.05' : '0.25'}" min="${isLoan ? '0' : '0.05'}" id="incCounterInput" value="${suggestAmt}" style="width:100%;margin-top:5px;" />
        </div>
        ${isLoan ? `<div style="margin:10px 0;"><div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:800;"><span>Maaş Karşılama Talebi:</span><strong id="incWagePctLbl" style="color:var(--gold);">%${initWagePct} (${fmtWage(pWage * (initWagePct / 100))})</strong></div><input type="range" id="incWageSlider" min="0" max="100" step="5" value="${initWagePct}" style="width:100%;margin-top:6px;" /></div>` : ''}
        <div id="incCounterChanceBox" class="neg-box"></div>
        <small style="color:var(--muted);display:block;">⚠️ Kabul edilmezse alıcı kulüp görüşmeden çekilir!</small>
        <div class="modal-actions"><button id="btnIncCancel">${FGM.L('cancel')}</button><button id="btnIncSubmit" class="primary">Karşı Teklifi Gönder</button></div>`;
      modal.classList.remove('hidden');

      const updChance = () => {
        const rawAmt = parseFloat(document.getElementById('incCounterInput').value);
        const amt = isLoan ? Math.max(0, isNaN(rawAmt) ? 0 : rawAmt) : Math.max(0.05, rawAmt || 0.05);
        const wp = isLoan ? Number(document.getElementById('incWageSlider').value) : 100;
        if (isLoan) document.getElementById('incWagePctLbl').textContent = `%${wp} (${fmtWage(pWage * (wp / 100))})`;
        const res = FGM.Transfer.calcAiBuyAcceptanceChance(buyer, p, amt, isLoan, off.amount, wp, initWagePct);
        const col = res.chance >= 75 ? '#4ade80' : (res.chance >= 40 ? '#facc15' : '#f87171');
        document.getElementById('incCounterChanceBox').innerHTML = `
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:900;margin-bottom:4px;"><span>Alıcı Kabul İhtimali:</span><span style="color:${col};">%${res.chance}</span></div>
          <div class="hold-bar-bg"><div style="width:${res.chance}%;height:100%;background:${col};transition:width 0.15s;"></div></div>
          ${res.reason ? `<small style="color:#fca5a5;display:block;margin-top:4px;">${res.reason}</small>` : ''}`;
      };
      document.getElementById('incCounterInput').oninput = updChance;
      if (isLoan) document.getElementById('incWageSlider').oninput = updChance;
      updChance();

      document.getElementById('btnIncCancel').onclick = () => modal.classList.add('hidden');
      document.getElementById('btnIncSubmit').onclick = () => {
        const rawAmt = parseFloat(document.getElementById('incCounterInput').value);
        const amt = isLoan ? Math.max(0, +(isNaN(rawAmt) ? 0 : rawAmt).toFixed(2)) : Math.max(0.05, +(rawAmt || 0.05).toFixed(2));
        const wp = isLoan ? Number(document.getElementById('incWageSlider').value) : 100;
        const res = FGM.Transfer.respondIncomingCounter(offerId, amt, s, wp);
        FGM.Career.save(); modal.classList.add('hidden');
        if (res.ok && res.accepted) { FGM.Audio.cash(); FGM.Utils.showToast('Karşı Teklif Kabul Edildi!', `${res.playerName} → ${res.buyerName}`); }
        else FGM.Utils.showToast('Görüşme İptal Oldu', res.reason);
        FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
      };
    },

    handleAction(act, pid) {
      const s = FGM.Career.state, userClub = FGM.Career.getUserClub(), p = s.players[pid]; if (!p) return;
      if (act === 'free') this.openFreeOrBosmanModal(p, 'FREE');
      else if (act === 'bosman') this.openFreeOrBosmanModal(p, 'BOSMAN');
      else if (act === 'listsell' || act === 'listloan' || act === 'unlist') {
        const lt = act === 'listsell' ? 'SELL' : (act === 'listloan' ? 'LOAN' : null);
        const res = FGM.Transfer.setPlayerListing(userClub, p, lt, s);
        if (!res.ok) { FGM.Utils.showToast('İşlem Başarısız', res.reason); return; }
        FGM.Career.save();
        FGM.Utils.showToast(lt ? (lt === 'LOAN' ? '🤝 Kiralık Listesine Eklendi' : '🏷️ Satış Listesine Eklendi') : 'Listeden Çıkarıldı', p.name);
        this.render();
      } else if (act === 'neg') this.openNegotiationModal(p, 'BUY');
      else if (act === 'negloan') this.openNegotiationModal(p, 'LOAN');
    },

    renderDynamicChanceWidget(containerId, club, player, mode, getTotalYears, getWageM, getBonusM = null) {
      return () => {
        const bonusArg = getBonusM ? getBonusM() : null;
        const res = FGM.Rating.calcContractAcceptanceChance(club, player, getTotalYears(), getWageM(), mode, bonusArg);
        const col = res.chance >= 75 ? '#4ade80' : (res.chance >= 45 ? '#facc15' : '#f87171');
        document.getElementById(containerId).innerHTML = `
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:900;margin-bottom:4px;"><span>Oyuncu Anlaşma İhtimali:</span><span style="color:${col};">%${res.chance}</span></div>
          <div class="hold-bar-bg"><div style="width:${res.chance}%;height:100%;background:${col};transition:width 0.15s;"></div></div>
          ${res.reasons.length ? `<small style="color:#fca5a5;display:block;margin-top:4px;">${res.reasons.join(' • ')}</small>` : ''}`;
      };
    },

    euroInputToM(inputId) {
      const raw = parseFloat(document.getElementById(inputId).value) || 10000;
      return Math.max(0.01, +(raw / 1000000).toFixed(4));
    },

    openContractRenewalModal(player, onComplete = null) {
      const s = FGM.Career.state, userClub = FGM.Career.getUserClub(), pref = FGM.Rating.getContractPreference(player);
      const curY = player.contractYears || 1, expW = FGM.Rating.getExpectedWage(player);
      const pend = FGM.Transfer.getPendingNegotiation(player, 'RENEW', s), initWageEuro = Math.round((pend ? pend.counterWage : expW) * 1000000);
      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');

      body.innerHTML = `
        <h2>✍️ Sözleşme Yenileme (+Yıl Uzatma)</h2>
        <div class="neg-box"><strong>${player.name}</strong> (${player.pos}, ${player.age} yaş, OVR <strong style="color:var(--gold);">${player.ovr}</strong>)<br>
          Mevcut Süre: <strong>${curY} Yıl</strong> • Beklenen Maaş: <strong>${fmtWage(expW)}</strong><br><small style="color:#7dd3fc;">Tercih: ${pref.minYears}–${pref.maxYears} Yıl</small></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0;">
          <div><label style="font-size:0.8rem;">Eklenecek Süre</label><select id="renAddYears" style="width:100%;margin-top:4px;">${[1, 2, 3, 4, 5].map(y => `<option value="${y}" ${(pend ? y === pend.counterAddYears : (curY + y) === pref.idealYears) ? 'selected' : ''}>+${y} Yıl (Toplam: ${Math.min(6, curY + y)}y)</option>`).join('')}</select></div>
          <div><label style="font-size:0.8rem;">Teklif Maaş (€)</label><input type="number" step="10000" min="10000" id="renWage" value="${initWageEuro}" style="width:100%;margin-top:4px;" /></div>
        </div>
        <div id="renChanceBox" class="neg-box"></div><div id="renCounterBox" class="counter-box ${pend ? '' : 'hidden'}"></div>
        <div class="modal-actions"><button id="btnRenCancel">${FGM.L('cancel')}</button><button id="btnRenSubmit" class="success">${pend ? '2. Teklifi Gönder (Son Şans)' : 'Teklifi Sun'}</button></div>`;
      modal.classList.remove('hidden');

      const upd = this.renderDynamicChanceWidget('renChanceBox', userClub, player, 'RENEW', () => Math.min(6, curY + Number(document.getElementById('renAddYears').value)), () => this.euroInputToM('renWage'));
      document.getElementById('renAddYears').onchange = upd; document.getElementById('renWage').oninput = upd; upd();

      const showCounter = res => {
        const cb = document.getElementById('renCounterBox'); cb.classList.remove('hidden');
        cb.innerHTML = `<strong>💬 ${res.reason}</strong><br>Karşı Teklif: <strong>+${res.counterAddYears} Yıl (Toplam ${res.counterTotalYears} Yıl)</strong> • Maaş: <strong>${fmtWage(res.counterWage)}</strong><br><button id="btnAcceptRenCounter" class="primary sm-btn" style="margin-top:8px;">✅ Karşı Teklifi Kabul Et</button>`;
        document.getElementById('btnRenSubmit').textContent = '2. Teklifi Gönder (Son Şans)';
        document.getElementById('btnAcceptRenCounter').onclick = () => {
		  player.wantsRaise = false; player.raiseWeeks = 0;
          player.contractYears = res.counterTotalYears; player.wage = res.counterWage; player.wageDemandMult = 1.0; player.preContractClubId = null; player.negotiateLockUntilWeek = 0; player.negPending = null;
          FGM.Audio.cash(); FGM.Career.save(); modal.classList.add('hidden');
          FGM.Utils.showToast('Anlaşma Sağlandı!', `${player.name} (${res.counterTotalYears} Yıl)`);
          if (onComplete) onComplete();
        };
      };
      if (pend) showCounter(pend);

      document.getElementById('btnRenCancel').onclick = () => modal.classList.add('hidden');
      document.getElementById('btnRenSubmit').onclick = () => {
        const addY = Number(document.getElementById('renAddYears').value), w = this.euroInputToM('renWage');
        const res = FGM.Transfer.attemptContractRenewal(userClub, player, addY, w, s);
        FGM.Career.save();
        if (res.ok) { FGM.Audio.cash(); modal.classList.add('hidden'); FGM.Utils.showToast('Sözleşme Yenilendi!', `${player.name} (Toplam: ${res.newYears} Yıl)`); if (onComplete) onComplete(); return; }
        if (res.counter) { showCounter(res); return; }
        modal.classList.add('hidden'); FGM.Utils.showToast('Görüşme Başarısız!', res.reason); if (onComplete) onComplete();
      };
    },

    openFreeOrBosmanModal(player, mode) {
      const s = FGM.Career.state, userClub = FGM.Career.getUserClub(), pref = FGM.Rating.getContractPreference(player), isBosman = mode === 'BOSMAN';
      const expW = FGM.Rating.getExpectedWage(player, mode, userClub), baseExpW = FGM.Rating.getExpectedWage(player);
      const expBonus = FGM.Rating.calcSigningBonus(player, mode), bosmanJoinDate = `01.07.${2001 + s.season}`;
      const pend = FGM.Transfer.getPendingNegotiation(player, mode, s);
      const initWageEuro = Math.round((pend ? pend.counterWage : expW) * 1000000);
      const initBonusEuro = Math.round((pend && pend.counterBonus !== undefined ? pend.counterBonus : expBonus) * 1000000);
      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');

      body.innerHTML = `
        <h2>${isBosman ? `📜 Bosman Ön-Sözleşme (${bosmanJoinDate})` : '✍️ Serbest Oyuncu Sözleşmesi'}</h2>
        <div class="neg-box"><strong>${player.name}</strong> (${player.pos}, ${player.age} yaş, OVR <strong style="color:var(--gold);">${player.ovr}</strong>)<br>
          ${isBosman ? `Kulüp: <strong>${s.clubs[player.clubId]?.name}</strong> (İtibar: ${s.clubs[player.clubId]?.reputation} • Kalan: ${this.getRemainingMonths(player, s)} Ay)<br>` : ''}
          Kulübün İtibarı: <strong>${userClub.reputation}</strong> • ${isBosman ? `Bosman Maaş Beklentisi: <strong>${fmtWage(expW)}</strong> <small style="color:var(--muted);">(Normal: ${fmtWage(baseExpW)})</small>` : `Beklenen Maaş: <strong>${fmtWage(expW)}</strong>`}<br>
          Beklenen İmza Parası: <strong style="color:#fca5a5;">${fmtMoney(expBonus)}</strong> (Bütçen: <strong>${fmtMoney(userClub.budget)}</strong>)<br>
          <small style="color:#7dd3fc;">Tercih: ${pref.minYears}–${pref.maxYears} Yıl</small></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0;">
          <div><label style="font-size:0.8rem;">Süre</label><select id="fbYears" style="width:100%;margin-top:4px;">${[1, 2, 3, 4, 5].map(y => `<option value="${y}" ${y === (pend ? pend.counterYears : pref.idealYears) ? 'selected' : ''}>${y} Yıl</option>`).join('')}</select></div>
          <div><label style="font-size:0.8rem;">Teklif Maaş (€)</label><input type="number" step="10000" min="10000" id="fbWage" value="${initWageEuro}" style="width:100%;margin-top:4px;" /></div>
        </div>
        <div style="margin-bottom:10px;">
          <label style="font-size:0.8rem;">Teklif İmza Parası (€ — Peşin Bütçeden Düşer)</label>
          <input type="number" step="10000" min="0" id="fbBonus" value="${initBonusEuro}" style="width:100%;margin-top:4px;" />
        </div>
        <div id="fbChanceBox" class="neg-box"></div><div id="fbCounterBox" class="counter-box ${pend ? '' : 'hidden'}"></div><div id="fbFeedback" style="font-size:0.82rem;font-weight:800;color:#fca5a5;"></div>
        <div class="modal-actions"><button id="btnFbCancel">${FGM.L('cancel')}</button><button id="btnFbSubmit" class="success">${pend ? '2. Teklifi Gönder (Son Şans)' : 'İmzaya Sun'}</button></div>`;
      modal.classList.remove('hidden');

      const getBonusM = () => Math.max(0, +(((parseFloat(document.getElementById('fbBonus').value) || 0)) / 1000000).toFixed(2));
      const upd = this.renderDynamicChanceWidget('fbChanceBox', userClub, player, mode, () => Number(document.getElementById('fbYears').value), () => this.euroInputToM('fbWage'), getBonusM);
      document.getElementById('fbYears').onchange = upd;
      document.getElementById('fbWage').oninput = upd;
      document.getElementById('fbBonus').oninput = upd;
      upd();

      const showCounter = res => {
        const cBonus = res.counterBonus !== undefined ? res.counterBonus : expBonus;
        const cb = document.getElementById('fbCounterBox'); cb.classList.remove('hidden');
        cb.innerHTML = `<strong>💬 ${res.reason}</strong><br>Karşı Teklif: <strong>${res.counterYears} Yıl</strong> • Maaş: <strong>${fmtWage(res.counterWage)}</strong> • İmza Parası: <strong>${fmtMoney(cBonus)}</strong><br><button id="btnAccFb" class="primary sm-btn" style="margin-top:8px;">✅ Karşı Teklifi Kabul Et</button>`;
        document.getElementById('btnFbSubmit').textContent = '2. Teklifi Gönder (Son Şans)';
        document.getElementById('btnAccFb').onclick = () => {
          if (userClub.budget < cBonus) { document.getElementById('fbFeedback').textContent = `İmza parası (${fmtMoney(cBonus)}) için bütçe yetersiz!`; return; }
          player.negPending = null;
          userClub.budget = +(userClub.budget - cBonus).toFixed(2);
          if (isBosman) {
            player.preContractClubId = userClub.id; player.preContractYears = res.counterYears; player.preContractWage = res.counterWage;
            s.financeLog.unshift({ week: s.week, season: s.season, text: `📜 Bosman İmza Parası: ${player.name}`, amount: -cBonus });
            s.watchlist = s.watchlist || [];
            if (!s.watchlist.includes(player.id)) s.watchlist.push(player.id);
            FGM.Transfer.addNews(s, 'BOSMAN', `📜 Bosman: ${player.name}, ${bosmanJoinDate} tarihinde ${userClub.name} ile sözleşme imzalayacak!`, [player.id]);
          } else {
            s.freeAgents = s.freeAgents.filter(id => id !== player.id); userClub.roster.push(player.id);
            player.clubId = userClub.id; player.contractYears = res.counterYears; player.wage = res.counterWage; player.wageDemandMult = 1.0;
            s.financeLog.unshift({ week: s.week, season: s.season, text: `Serbest İmza Parası (${res.counterYears}y): ${player.name}`, amount: -cBonus });
          }
          FGM.Audio.cash(); FGM.Career.save(); modal.classList.add('hidden');
          FGM.Utils.showToast(isBosman ? `Bosman İmzalandı! (${bosmanJoinDate})` : 'İmza Atıldı!', `${player.name} (${res.counterYears} Yıl)`);
          FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
        };
      };
      if (pend) showCounter(pend);

      document.getElementById('btnFbCancel').onclick = () => modal.classList.add('hidden');
      document.getElementById('btnFbSubmit').onclick = () => {
        const yrs = Number(document.getElementById('fbYears').value), w = this.euroInputToM('fbWage'), b = getBonusM();
        const res = isBosman ? FGM.Transfer.signBosmanPreContract(userClub, player, yrs, w, s, b) : FGM.Transfer.signFreeAgent(userClub, player, yrs, w, s, b);
        FGM.Career.save();
        if (res.ok) {
          FGM.Audio.cash(); modal.classList.add('hidden');
          FGM.Utils.showToast(isBosman ? `Bosman İmzalandı! (${bosmanJoinDate})` : 'İmza Atıldı!', `${player.name} (${yrs} Yıl)`);
          FGM.UI.Hub.refreshHeaderAndTopBar(); this.render(); return;
        }
        if (res.counter) { showCounter(res); return; }
        document.getElementById('fbFeedback').textContent = res.reason; this.render();
      };
    },

    openBuyContractModal(player, agreedFee) {
      const s = FGM.Career.state, userClub = FGM.Career.getUserClub(), seller = s.clubs[player.clubId];
      const pref = FGM.Rating.getContractPreference(player), expW = FGM.Rating.getExpectedWage(player);
      const pend = FGM.Transfer.getPendingNegotiation(player, 'BUY_CONTRACT', s), initWageEuro = Math.round((pend ? pend.counterWage : expW) * 1000000);
      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');

      body.innerHTML = `
        <h2>✍️ 2. Aşama: Oyuncuyla Sözleşme Görüşmesi</h2>
        <div class="neg-box" style="border-color:#22c55e;">✅ <strong>${seller.name}</strong>, <strong>${fmtMoney(agreedFee)}</strong> bonservis bedelini kabul etti!<br>Şimdi <strong>${player.name}</strong> (${player.pos}, OVR <strong style="color:var(--gold);">${player.ovr}</strong>) ile anlaş.</div>
        <div class="neg-box">Beklenen Maaş: <strong>${fmtWage(expW)}</strong> • Kulüp İtibarı: <strong>${userClub.reputation}</strong><br><small style="color:#7dd3fc;">Tercih: ${pref.minYears}–${pref.maxYears} Yıl</small></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0;">
          <div><label style="font-size:0.8rem;">Sözleşme Süresi</label><select id="bcYears" style="width:100%;margin-top:4px;">${[1, 2, 3, 4, 5].map(y => `<option value="${y}" ${y === (pend ? pend.counterYears : pref.idealYears) ? 'selected' : ''}>${y} Yıl</option>`).join('')}</select></div>
          <div><label style="font-size:0.8rem;">Teklif Maaş (€)</label><input type="number" step="10000" min="10000" id="bcWage" value="${initWageEuro}" style="width:100%;margin-top:4px;" /></div>
        </div>
        <div id="bcChanceBox" class="neg-box"></div><div id="bcCounterBox" class="counter-box ${pend ? '' : 'hidden'}"></div>
        <div id="bcFeedback" style="font-size:0.82rem;font-weight:800;color:#fca5a5;"></div>
        <div class="modal-actions"><button id="btnBcCancel">${FGM.L('cancel')}</button><button id="btnBcSubmit" class="success">${pend ? '2. Teklifi Gönder (Son Şans)' : 'Sözleşme Sun'}</button></div>`;
      modal.classList.remove('hidden');

      const upd = this.renderDynamicChanceWidget('bcChanceBox', userClub, player, 'BUY', () => Number(document.getElementById('bcYears').value), () => this.euroInputToM('bcWage'));
      document.getElementById('bcYears').onchange = upd; document.getElementById('bcWage').oninput = upd; upd();

      const showCounter = res => {
        const cb = document.getElementById('bcCounterBox'); cb.classList.remove('hidden');
        cb.innerHTML = `<strong>💬 ${res.reason}</strong><br>Oyuncu Talebi: <strong>${res.counterYears} Yıl</strong> • Maaş: <strong>${fmtWage(res.counterWage)}</strong><br><button id="btnAccBc" class="primary sm-btn" style="margin-top:8px;">✅ Oyuncunun Teklifini Kabul Et</button>`;
        document.getElementById('btnBcSubmit').textContent = '2. Teklifi Gönder (Son Şans)';
        document.getElementById('btnAccBc').onclick = () => {
          if (userClub.budget < agreedFee) { document.getElementById('bcFeedback').textContent = 'Bütçe yetersiz!'; return; }
          FGM.Transfer.executeBuy(userClub, seller, player, agreedFee, s, res.counterYears, res.counterWage);
          FGM.Audio.cash(); FGM.Career.save(); modal.classList.add('hidden');
          FGM.Utils.showToast('Transfer Tamamlandı!', `${player.name} (${res.counterYears} Yıl)`);
          FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
        };
      };
      if (pend) showCounter(pend);

      document.getElementById('btnBcCancel').onclick = () => modal.classList.add('hidden');
      document.getElementById('btnBcSubmit').onclick = () => {
        const yrs = Number(document.getElementById('bcYears').value), wage = this.euroInputToM('bcWage');
        const ev = FGM.Transfer.evaluatePlayerBuyContract(userClub, player, yrs, wage, s);
        if (ev.ok) {
          FGM.Transfer.executeBuy(userClub, seller, player, agreedFee, s, ev.years, ev.wage);
          FGM.Audio.cash(); FGM.Career.save(); modal.classList.add('hidden');
          FGM.Utils.showToast('Transfer Tamamlandı!', `${player.name} (${ev.years} Yıl)`);
          FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
        } else if (ev.counter) { FGM.Career.save(); showCounter(ev); }
        else { FGM.Career.save(); document.getElementById('bcFeedback').textContent = ev.reason; this.render(); }
      };
    },

    openNegotiationModal(player, initialTab = 'BUY') {
      const s = FGM.Career.state, userClub = FGM.Career.getUserClub(), seller = s.clubs[player.clubId];
      if (initialTab === 'BUY' && player.clubNegAgreed && player.clubNegAgreed.week === s.week) {
        this.openBuyContractModal(player, player.clubNegAgreed.fee); return;
      }

      const ask = FGM.Transfer.getAskingPrice(seller, player), pWage = player.wage || FGM.Rating.calcPeriodWage(player);
      const clubPend = FGM.Transfer.getPendingClubNegotiation(player, 'BUY_CLUB', s);
      const loanPend = FGM.Transfer.getPendingClubNegotiation(player, 'LOAN', s);
      const initBuyFee = clubPend ? clubPend.counterFee : ask;
      const initLoanPol = FGM.Transfer.getLoanPolicy(seller, player, s, 0, 100, userClub);
      const initLoanFee = loanPend ? loanPend.counterFee : (initLoanPol.requiresFee ? (initLoanPol.suggestedFee || 0.15) : 0);
      const initLoanWagePct = loanPend ? loanPend.counterWagePct : (initLoanPol.stance === 'DEVELOPMENT' ? 50 : 100);
      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');
      const swapOpts = FGM.Rating.getClubPlayers(userClub, s.players).filter(x => !x.loanFromClubId).map(x => `<option value="${x.id}">${x.name} (${x.pos}, OVR ${x.ovr}, ${fmtMoney(FGM.Rating.calcMarketValue(x))})</option>`).join('');

      body.innerHTML = `
        <h2>${FGM.L('negotiateTitle')}</h2>
        <div class="neg-box"><strong>${player.name}</strong> (${player.pos}, ${player.age} yaş, OVR <strong style="color:var(--gold);">${player.ovr}</strong>)<br>Kulüp: <strong>${seller.name}</strong> (İtibar: ${seller.reputation}) • Kalan: ${this.getRemainingMonths(player, s)} Ay • Maaş: ${fmtWage(pWage)} • Bütçen: <strong>${fmtMoney(userClub.budget)}</strong></div>
        <div class="pill-tabs" id="negTypeTabs" style="margin-bottom:10px;">
          <button class="tab-btn ${initialTab === 'BUY' ? 'active' : ''}" data-nt="BUY">${FGM.L('buyTab')}</button>
          <button class="tab-btn ${initialTab === 'LOAN' ? 'active' : ''}" data-nt="LOAN">${FGM.L('loanTab')}</button>
          <button class="tab-btn ${initialTab === 'SWAP' ? 'active' : ''}" data-nt="SWAP">${FGM.L('swapTab')}</button>
        </div>
        <div id="negBuyPane" class="${initialTab !== 'BUY' ? 'hidden' : ''}">
          <small style="color:#7dd3fc;display:block;margin-bottom:6px;">📌 <strong>1. Aşama:</strong> Önce kulüple bonservis bedelinde anlaş. Kabul edilirse sözleşme masasına geçersin.</small>
          <label style="font-size:0.8rem;">${FGM.L('offerPrice')} (Kulüp Beklentisi ~${fmtMoney(ask)})</label>
          <input type="number" step="0.25" min="0.1" id="negBuyAmount" value="${initBuyFee}" style="width:100%;margin-top:4px;margin-bottom:8px;" />
          <div id="negBuyChanceBox" class="neg-box"></div><div id="negBuyCounterBox" class="counter-box ${clubPend ? '' : 'hidden'}"></div>
        </div>
        <div id="negLoanPane" class="${initialTab !== 'LOAN' ? 'hidden' : ''}">
          <label style="font-size:0.8rem;">Kiralama Ücreti (M€, 0 € girilebilir)</label>
          <input type="number" step="0.05" min="0" id="negLoanAmount" value="${initLoanFee}" style="width:100%;margin-top:4px;margin-bottom:10px;" />
          <div style="margin-bottom:10px;"><div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:800;"><span>Maaş Karşılama Oranı:</span><strong id="negLoanWagePctLbl" style="color:var(--gold);">%${initLoanWagePct} (${fmtWage(pWage * (initLoanWagePct / 100))})</strong></div>
            <input type="range" id="negLoanWageSlider" min="0" max="100" step="5" value="${initLoanWagePct}" style="width:100%;margin-top:5px;" /></div>
          <div id="negLoanPolicyBox" class="neg-box"></div><div id="negLoanCounterBox" class="counter-box ${loanPend ? '' : 'hidden'}"></div>
        </div>
        <div id="negSwapPane" class="${initialTab !== 'SWAP' ? 'hidden' : ''}"><label style="font-size:0.8rem;">${FGM.L('swapPlayer')}</label><select id="negSwapSelect" style="width:100%;margin-top:5px;margin-bottom:8px;">${swapOpts}</select><label style="font-size:0.8rem;">+ Nakit (M€)</label><input type="number" step="0.25" id="negSwapCash" value="0" style="width:100%;margin-top:5px;" /></div>
        <div id="negFeedback" style="margin-top:10px;font-size:0.83rem;font-weight:800;color:#fca5a5;"></div>
        <div class="modal-actions"><button id="btnNegCancel">${FGM.L('cancel')}</button><button id="btnNegSubmit" class="success">${((initialTab === 'BUY' && clubPend) || (initialTab === 'LOAN' && loanPend)) ? '2. Teklifi Gönder (Son Şans)' : FGM.L('sendOffer')}</button></div>`;

      modal.classList.remove('hidden');

      const updBuyFee = () => {
        const amt = Math.max(0.05, parseFloat(document.getElementById('negBuyAmount').value) || 0.05);
        const ev = FGM.Transfer.calcClubSellFeeChance(userClub, seller, player, amt, s);
        const col = ev.chance >= 75 ? '#4ade80' : (ev.chance >= 40 ? '#facc15' : '#f87171');
        document.getElementById('negBuyChanceBox').innerHTML = `
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:900;margin-bottom:4px;"><span>Kulübün Kabul İhtimali:</span><span style="color:${col};">%${ev.chance}</span></div>
          <div class="hold-bar-bg"><div style="width:${ev.chance}%;height:100%;background:${col};transition:width 0.15s;"></div></div>
          ${ev.reason ? `<small style="color:#fca5a5;display:block;margin-top:4px;">${ev.reason}</small>` : ''}`;
      };
      document.getElementById('negBuyAmount').oninput = updBuyFee; updBuyFee();

      const showClubBuyCounter = ev => {
        const cb = document.getElementById('negBuyCounterBox'); cb.classList.remove('hidden');
        cb.innerHTML = `<strong>💬 ${ev.reason}</strong><br>Kulüp Talebi: <strong>${fmtMoney(ev.counterFee)}</strong><br><button id="btnAccClubFee" class="primary sm-btn" style="margin-top:8px;">✅ ${fmtMoney(ev.counterFee)} Bedeli Kabul Et &amp; Sözleşmeye Geç</button>`;
        document.getElementById('btnNegSubmit').textContent = '2. Teklifi Gönder (Son Şans)';
        document.getElementById('btnAccClubFee').onclick = () => {
          if (userClub.budget < ev.counterFee) { document.getElementById('negFeedback').textContent = 'Bütçe yetersiz!'; return; }
          player.clubNegPending = null; player.clubNegAgreed = { week: s.week, fee: ev.counterFee };
          FGM.Career.save(); this.openBuyContractModal(player, ev.counterFee);
        };
      };
      if (clubPend) showClubBuyCounter(clubPend);

      const updLoanPolicy = () => {
        const rawFee = parseFloat(document.getElementById('negLoanAmount').value), fee = Math.max(0, isNaN(rawFee) ? 0 : rawFee);
        const wagePct = Number(document.getElementById('negLoanWageSlider').value), wageCost = +(pWage * (wagePct / 100)).toFixed(2);
        document.getElementById('negLoanWagePctLbl').textContent = `%${wagePct} (${fmtWage(wageCost)})`;
        const pol = FGM.Transfer.getLoanPolicy(seller, player, s, fee, wagePct, userClub);
        const col = pol.chance >= 65 ? '#4ade80' : (pol.chance >= 30 ? '#facc15' : '#f87171');
        document.getElementById('negLoanPolicyBox').innerHTML = `
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:900;margin-bottom:4px;"><span>Kiralama İhtimali:</span><span style="color:${col};">%${pol.chance}</span></div>
          <div class="hold-bar-bg"><div style="width:${pol.chance}%;height:100%;background:${col};transition:width 0.15s;"></div></div>
          <small style="color:${col};display:block;margin-top:6px;font-weight:800;">${pol.msg}</small>
          <small style="color:var(--silver);display:block;margin-top:4px;">Toplam Dönem Maliyeti: <strong>${fmtMoney(fee + wageCost)}</strong></small>`;
      };
      document.getElementById('negLoanAmount').oninput = updLoanPolicy;
      document.getElementById('negLoanWageSlider').oninput = updLoanPolicy;
      updLoanPolicy();

      const showLoanCounter = ev => {
        const cb = document.getElementById('negLoanCounterBox'); cb.classList.remove('hidden');
        const cCost = +(ev.counterFee + pWage * (ev.counterWagePct / 100)).toFixed(2);
        cb.innerHTML = `<strong>💬 ${ev.reason}</strong><br>Karşı Teklif: <strong>Ücret ${fmtMoney(ev.counterFee)}</strong> + <strong>%${ev.counterWagePct} Maaş</strong> (Toplam: ${fmtMoney(cCost)})<br><button id="btnAccLoanCounter" class="primary sm-btn" style="margin-top:8px;">✅ Karşı Teklifi Kabul Et</button>`;
        document.getElementById('btnNegSubmit').textContent = '2. Teklifi Gönder (Son Şans)';
        document.getElementById('btnAccLoanCounter').onclick = () => {
          if (userClub.budget < cCost) { document.getElementById('negFeedback').textContent = 'Bütçe yetersiz!'; return; }
          FGM.Transfer.executeLoan(userClub, seller, player, ev.counterFee, s, ev.counterWagePct);
          FGM.Audio.cash(); FGM.Career.save(); modal.classList.add('hidden');
          FGM.Utils.showToast('Kiralama Tamamlandı!', `${player.name} (%${ev.counterWagePct} Maaş)`);
          FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
        };
      };
      if (loanPend) showLoanCounter(loanPend);

      let curType = initialTab;
      body.querySelectorAll('#negTypeTabs button').forEach(b => {
        b.onclick = () => {
          curType = b.dataset.nt;
          body.querySelectorAll('#negTypeTabs button').forEach(x => x.classList.remove('active')); b.classList.add('active');
          document.getElementById('negBuyPane').classList.toggle('hidden', curType !== 'BUY');
          document.getElementById('negLoanPane').classList.toggle('hidden', curType !== 'LOAN');
          document.getElementById('negSwapPane').classList.toggle('hidden', curType !== 'SWAP');
          document.getElementById('negFeedback').textContent = '';
          const hasPend = (curType === 'BUY' && clubPend) || (curType === 'LOAN' && loanPend);
          document.getElementById('btnNegSubmit').textContent = hasPend ? '2. Teklifi Gönder (Son Şans)' : FGM.L('sendOffer');
        };
      });

      document.getElementById('btnNegCancel').onclick = () => modal.classList.add('hidden');
      document.getElementById('btnNegSubmit').onclick = () => {
        const fb = document.getElementById('negFeedback');
        if (curType === 'BUY') {
          const amt = Math.max(0.05, parseFloat(document.getElementById('negBuyAmount').value) || 0.05);
          const ev = FGM.Transfer.evaluateClubBuyOffer(userClub, seller, player, amt, s);
          if (ev.ok) { FGM.Career.save(); this.openBuyContractModal(player, ev.fee); return; }
          if (ev.counter) { FGM.Career.save(); showClubBuyCounter(ev); return; }
          fb.textContent = ev.reason; FGM.Career.save(); this.render(); return;
        }
        if (curType === 'LOAN') {
          const rawFee = parseFloat(document.getElementById('negLoanAmount').value), fee = Math.max(0, isNaN(rawFee) ? 0 : rawFee);
          const wagePct = Number(document.getElementById('negLoanWageSlider').value);
          const ev = FGM.Transfer.evaluateLoanOffer(userClub, seller, player, fee, wagePct, s);
          if (ev.ok) {
            FGM.Transfer.executeLoan(userClub, seller, player, ev.fee, s, ev.wagePct);
            FGM.Audio.cash(); FGM.Career.save(); modal.classList.add('hidden');
            FGM.Utils.showToast('Kiralama Tamamlandı!', `${player.name} (%${ev.wagePct} Maaş)`);
            FGM.UI.Hub.refreshHeaderAndTopBar(); this.render(); return;
          }
          if (ev.counter) { FGM.Career.save(); showLoanCounter(ev); return; }
          fb.textContent = ev.reason; FGM.Career.save(); this.render(); return;
        }
        const sp = s.players[document.getElementById('negSwapSelect').value], cash = Math.max(0, parseFloat(document.getElementById('negSwapCash').value) || 0);
        if (!sp) return;
        const ev = FGM.Transfer.evaluateSwapOffer(userClub, seller, player, sp, cash, s);
        if (!ev.ok) { fb.textContent = ev.reason; return; }
        FGM.Transfer.executeSwap(userClub, seller, player, sp, cash, s);
        FGM.Audio.cash(); FGM.Career.save(); modal.classList.add('hidden');
        FGM.Utils.showToast('Takas Tamamlandı!', `${player.name} artık senin oyuncun!`);
        FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
      };
    }
  };
})(window.FGM);