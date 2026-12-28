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
	  if (sel.dataset.populated === '1') return;
	  sel.dataset.populated = '1';
      const groupsHtml = FGM.Registry.getCountries().map(c => {
        const ls = FGM.Registry.getLeaguesByCountry(c.id);
        if (!ls.length) return '';
        return `<optgroup label="${FGM.T(c.name)}">${ls.map(l => `<option value="${l.id}">${FGM.T(l.name)}</option>`).join('')}</optgroup>`;
      }).join('');
      sel.innerHTML = `<option value="ALL">${FGM.L('allLeagues')}</option>` + groupsHtml;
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
      const userClub = FGM.Career.getUserClub(), canSell = FGM.Transfer.getOwnedPlayerCount(userClub, s) > FGM.Transfer.MIN_SQUAD;
      return `<div class="neg-box" style="border-color:var(--gold);margin-bottom:14px;"><strong style="color:var(--gold);display:block;margin-bottom:8px;">${FGM.L('incomingOffersTitle', { n: offers.length })}</strong>${offers.map(off => {
        const buyer = s.clubs[off.buyerClubId], p = s.players[off.playerId]; if (!buyer || !p) return '';
        const val = FGM.Rating.calcMarketValue(p), wp = off.wagePct ?? 100;
        const amtTxt = off.amount > 0 ? fmtMoney(off.amount) : FGM.L('freeZero');
        const offerTxt = off.type === 'LOAN'
          ? FGM.L('loanOfferDesc', { amt: amtTxt, pct: wp, wage: fmtWage((p.wage || 0) * (wp / 100)) })
          : FGM.L('buyOfferDesc', { amt: fmtMoney(off.amount) });
        return `<div class="finance-log-row" style="align-items:center;margin-bottom:6px;flex-wrap:wrap;">
          <span>${FGM.SVG.crest(buyer, 'sm')} <strong>${buyer.name}</strong> → <strong>${p.name}</strong> (${p.pos}, OVR ${p.ovr}) •
            <span style="color:#86efac;">${offerTxt}</span>
            <small style="color:var(--gold);margin-left:6px;">(${FGM.L('tblVal')}: <strong>${fmtMoney(val)}</strong>)</small>
          </span>
          <span style="display:flex;gap:6px;">
            <button class="success sm-btn" data-inact="accept" data-offid="${off.id}" ${!canSell ? 'disabled' : ''}>${FGM.L('btnAccept')}</button>
            <button class="primary sm-btn" data-inact="counter" data-offid="${off.id}" ${!canSell ? 'disabled' : ''}>${FGM.L('btnCounter')}</button>
            <button class="danger sm-btn" data-inact="reject" data-offid="${off.id}">${FGM.L('btnReject')}</button>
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
        <span style="font-size:0.79rem;color:var(--silver);">${FGM.L('pageSummary', { total: totalItems, cur: this.page, pages: totalPages })}</span>
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          <button class="sm-btn" data-page="1" ${this.page <= 1 ? 'disabled' : ''}>⏮️</button>
          <button class="sm-btn" data-page="${this.page - 1}" ${this.page <= 1 ? 'disabled' : ''}>${FGM.L('prevPage')}</button>
          ${nums}
          <button class="sm-btn" data-page="${this.page + 1}" ${this.page >= totalPages ? 'disabled' : ''}>${FGM.L('nextPage')}</button>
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

      // Sekme butonlarında canlı sayaçları ve aktif sekme durumunu güncelle
      const incCnt = (s.incomingOffers || []).length;
      const outCnt = (s.outgoingOffers || []).length;
      const agCnt = (s.agentOffers || []).length;
      document.querySelectorAll('#transferModeBtns .tab-btn, #transferModeTabs .tab-btn').forEach(b => {
        const mKey = b.dataset.trmode || b.dataset.tmode;
        b.classList.toggle('active', mKey === mode);
        if (mKey === 'INCOMING') b.textContent = `${FGM.L('tabIncomingOffers')}${incCnt ? ` (${incCnt})` : ''}`;
        else if (mKey === 'OUTGOING') b.textContent = `${FGM.L('tabOutgoingOffers')}${outCnt ? ` (${outCnt})` : ''}`;
        else if (mKey === 'AGENTS') b.textContent = `${FGM.L('tabAgentOffers')}${agCnt ? ` (${agCnt})` : ''}`;
      });

      const qWatchBtn = document.getElementById('btnQuickWatchlist');
      if (qWatchBtn) qWatchBtn.textContent = FGM.L('trWatchlistCount', { n: s.watchlist.length });

      const win = FGM.Transfer.getWindowStatus(s), open = FGM.Transfer.isWindowOpen(s), bosmanOn = FGM.Transfer.isBosmanActive(s);
      const winLbl = win === 'SUMMER' ? FGM.L('winSummer') : (win === 'WINTER' ? FGM.L('winWinter') : FGM.L('winClosed'));
      const winColor = open ? '#86efac' : '#fca5a5', bosmanLbl = bosmanOn ? ` • <strong style="color:var(--gold);">${FGM.L('bosmanActiveTag')}</strong>` : '';

      document.getElementById('transferWindowInfo').innerHTML = `<strong style="color:${winColor};">${winLbl}</strong>${bosmanLbl} • 📅 ${FGM.Career.getWeekDateLabel(s)} • ${FGM.L('stRep')}: <strong>${userClub.reputation}</strong>`;
      const wageBill = FGM.Rating.calcClubWageBill(userClub, s.players);
      const ownedCnt = FGM.Transfer.getOwnedPlayerCount(userClub, s), loanedCnt = FGM.Transfer.getLoanedInCount(userClub, s);
      document.getElementById('transferBudgetBadge').innerHTML = `<span class="hdr-pill money ${userClub.budget < 0 ? 'debt' : ''}">${FGM.L('curCash')}: ${fmtMoney(userClub.budget)}</span><span class="hdr-pill">${FGM.L('periodWage')}: ${fmtWage(wageBill)}</span><span class="hdr-pill">${FGM.L('squadLbl')}: ${ownedCnt} (Min ${FGM.Transfer.MIN_SQUAD})</span><span class="hdr-pill">${FGM.L('loanQuotaPill', { cur: loanedCnt, max: FGM.Transfer.MAX_LOANED_IN })}</span>`;

      const ageEl = document.getElementById('trFilterAge');
      const ovrEl = document.getElementById('trFilterOvr');
      if (ageEl && !ageEl.dataset.bound) {
        ageEl.dataset.bound = '1';
        ageEl.onchange = () => this.render();
      }
      if (ovrEl && !ovrEl.dataset.bound) {
        ovrEl.dataset.bound = '1';
        ovrEl.onchange = () => this.render();
      }

      const leagueF = document.getElementById('trFilterLeague').value;
      const posF = document.getElementById('trFilterPos').value;
      const ageF = ageEl ? ageEl.value : 'ALL';
      const ovrF = ovrEl ? ovrEl.value : 'ALL';
      const q = (document.getElementById('trSearchInput').value || '').trim().toLowerCase();

      const sig = `${mode}|${affordSub}|${leagueF}|${posF}|${ageF}|${ovrF}|${q}|` + this.sortRules.map(r => `${r.key}:${r.dir}`).join(',');
      if (sig !== this._lastFilterSig) { this.page = 1; this._lastFilterSig = sig; }

      let list = [], modeNote = '';

      if (mode === 'INCOMING') {
        const offers = s.incomingOffers || [];
        document.getElementById('transferMarketList').innerHTML = offers.length
          ? offers.map(off => {
              const p = s.players[off.playerId], b = s.clubs[off.buyerClubId];
              if (!p || !b) return '';
              const desc = off.type === 'LOAN'
                ? `${FGM.L('loanTag')} (${fmtMoney(off.amount)} + %${off.wagePct ?? 100} ${FGM.L('tblWage')})`
                : `${FGM.L('buyTab')}: ${fmtMoney(off.amount)}`;
              return `<div class="neg-box" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <div>
                  ${FGM.SVG.crest(b, 'sm')} <strong>${b.name}</strong> → <strong data-pcard="${p.id}">${p.name}</strong> (${p.pos}, OVR ${p.ovr})<br>
                  <strong style="color:var(--gold);">${desc}</strong>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button class="success sm-btn" data-inc-acc="${off.id}">${FGM.L('acceptBtn')}</button>
                  <button class="primary sm-btn" data-inc-cnt="${off.id}">${FGM.L('counterBtn')}</button>
                  <button class="danger sm-btn" data-inc-rej="${off.id}">${FGM.L('rejectBtn')}</button>
                </div>
              </div>`;
            }).join('')
          : `<p style="color:var(--muted);">${FGM.L('noIncomingOffersMsg')}</p>`;

        document.querySelectorAll('[data-inc-acc]').forEach(btn => {
          btn.onclick = () => {
            const res = FGM.Transfer.respondIncomingOffer(btn.dataset.incAcc, true, s);
            FGM.Career.save();
            if (res.ok) { FGM.Audio.cash(); FGM.Utils.showToast(FGM.L('toastSoldDone'), `${res.playerName} → ${res.buyerName}`); }
            FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
          };
        });
        document.querySelectorAll('[data-inc-rej]').forEach(btn => {
          btn.onclick = () => {
            FGM.Transfer.respondIncomingOffer(btn.dataset.incRej, false, s);
            FGM.Career.save(); FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
          };
        });
        document.querySelectorAll('[data-inc-cnt]').forEach(btn => {
          btn.onclick = () => {
            if (this.openIncomingCounterModal) this.openIncomingCounterModal(btn.dataset.incCnt);
            else if (this.openCounterModal) this.openCounterModal(btn.dataset.incCnt);
          };
        });
        document.querySelectorAll('#transferMarketList [data-pcard]').forEach(el => {
          el.onclick = e => { e.stopPropagation(); FGM.UI.Squad?.openPlayerCardModal?.(el.dataset.pcard); };
        });
        return;
      }

       if (mode === 'OUTGOING') {
        const outs = s.outgoingOffers || [];
        document.getElementById('transferMarketList').innerHTML = outs.length
          ? outs.map(off => {
              const p = s.players[off.playerId], sc = s.clubs[off.sellerClubId];
              if (!p || !sc) return '';
              const stBadge = off.status === 'ACCEPTED'
                ? `<span class="status-badge status-regen">${FGM.L('statusClubAccepted')}</span>`
                : (off.status === 'COUNTER'
                  ? `<span class="status-badge status-ban">${FGM.L('statusClubCounter')} (${fmtMoney(off.counterFee)})</span>`
                  : `<span class="status-badge status-bosman">${FGM.L('statusWaitingReply')}</span>`);

              let actBtns = '';
              if (off.status === 'ACCEPTED') {
                if (off.type === 'LOAN') {
                  actBtns = `<button class="success sm-btn" data-out-sign="${off.id}">${FGM.L('btnConfirmLoanNow')}</button>
                             <button class="danger sm-btn" data-out-del="${off.id}">${FGM.L('btnDeclineLoanNow')}</button>`;
                } else {
                  actBtns = `<button class="success sm-btn" data-out-sign="${off.id}">${FGM.L('btnSignContractNow')}</button>
                             <button class="danger sm-btn" data-out-del="${off.id}">${FGM.L('btnWithdrawOffer')}</button>`;
                }
              } else if (off.status === 'COUNTER') {
                actBtns = `<button class="primary sm-btn" data-out-rev="${off.id}">${FGM.L('btnReviseOffer')}</button>
                           <button class="danger sm-btn" data-out-del="${off.id}">${FGM.L('btnWithdrawOffer')}</button>`;
              } else {
                actBtns = `<button class="danger sm-btn" data-out-del="${off.id}">${FGM.L('btnWithdrawOffer')}</button>`;
              }

              return `<div class="neg-box" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <div>
                  ${FGM.SVG.crest(sc, 'sm')} <strong>${sc.name}</strong> • <strong data-pcard="${p.id}">${p.name}</strong> (${p.pos}, OVR ${p.ovr})<br>
                  ${stBadge} ${off.reason ? `<small style="color:var(--silver);display:block;margin-top:4px;">${off.reason}</small>` : ''}
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${actBtns}
                </div>
              </div>`;
            }).join('')
          : `<p style="color:var(--muted);">${FGM.L('noOutgoingOffersMsg')}</p>`;

        document.querySelectorAll('[data-out-del]').forEach(btn => {
          btn.onclick = () => {
            s.outgoingOffers = (s.outgoingOffers || []).filter(o => o.id !== btn.dataset.outDel);
            FGM.Career.save(); FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
          };
        });
        document.querySelectorAll('[data-out-rev]').forEach(btn => {
          btn.onclick = () => {
            const off = (s.outgoingOffers || []).find(o => o.id === btn.dataset.outRev);
            const p = off ? s.players[off.playerId] : null;
            if (p) this.openNegotiationModal(p, off.type);
          };
        });
                document.querySelectorAll('[data-out-sign]').forEach(btn => {
          btn.onclick = () => {
            const off = (s.outgoingOffers || []).find(o => o.id === btn.dataset.outSign);
            const p = off ? s.players[off.playerId] : null;
            const sc = off ? s.clubs[off.sellerClubId] : null;
            if (!p || !sc) return;

            if (off.type === 'LOAN') {
              const pWage = p.wage || FGM.Rating.calcPeriodWage(p);
              const totalCost = +(off.fee + pWage * ((off.wagePct ?? 100) / 100)).toFixed(4);
              if (FGM.Transfer.getLoanedInCount(userClub, s) >= FGM.Transfer.MAX_LOANED_IN) {
                FGM.Utils.showToast(FGM.L('errMaxLoanedIn', { max: FGM.Transfer.MAX_LOANED_IN }), '');
                return;
              }
              if (userClub.budget < totalCost) {
                FGM.Utils.showToast(FGM.L('errNoBudget'), '');
                return;
              }
              s.outgoingOffers = (s.outgoingOffers || []).filter(o => o.id !== off.id);
              FGM.Transfer.executeLoan(userClub, sc, p, off.fee, s, off.wagePct ?? 100, off.loanMonths || 12);
              FGM.Audio.cash(); FGM.Career.save();
              FGM.Utils.showToast(FGM.L('toastLoanDone'), `${p.name} (%${off.wagePct ?? 100} ${FGM.L('tblWage')})`);
              FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
              return;
            }

            if (off.type === 'BUY') {
              this.openBuyContractModal(p, off.agreedFee || off.fee);
            } else if (off.type === 'SWAP') {
              const sp = s.players[off.swapPlayerId];
              if (!sp || sp.clubId !== userClub.id || userClub.budget < (off.cash || 0)) {
                FGM.Utils.showToast(FGM.L('errNoBudget'), '');
                return;
              }
              s.outgoingOffers = (s.outgoingOffers || []).filter(o => o.id !== off.id);
              FGM.Transfer.executeSwap(userClub, sc, p, sp, off.cash, s);
              FGM.Audio.cash(); FGM.Career.save(); FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
            }
          };
        });
        document.querySelectorAll('#transferMarketList [data-pcard]').forEach(el => {
          el.onclick = e => { e.stopPropagation(); FGM.UI.Squad?.openPlayerCardModal?.(el.dataset.pcard); };
        });
        return;
      }

      if (mode === 'FREE') {
        list = s.freeAgents.map(id => s.players[id]).filter(Boolean);
      } else if (mode === 'AGENTS') {
        modeNote = `<div class="neg-box" style="border-color:var(--gold);">${FGM.L('noteAgentOffers')}</div>`;
        (s.agentOffers || []).forEach(id => {
          const p = s.players[id];
          if (p && !p.clubId && !p.retiringEndOfSeason) list.push(p);
        });
      } else if (mode === 'FOLLOWED') {
        modeNote = `<div class="neg-box" style="border-color:var(--gold);">${FGM.L('noteFollowed', { date: bosmanJoinDate })}</div>`;
        list = s.watchlist.map(id => s.players[id]).filter(p => {
          if (!p) return false;
          if (leagueF !== 'ALL') { const c = p.clubId ? s.clubs[p.clubId] : null; if (!c || c.leagueId !== leagueF) return false; }
          return true;
        });
      } else if (mode === 'SELL') {
        modeNote = `<div class="neg-box" style="border-color:var(--sky);">${FGM.L('noteSell')}</div>`;
        list = FGM.Rating.getClubPlayers(userClub, s.players);
      } else if (mode === 'BOSMAN') {
        if (!bosmanOn) modeNote = `<div class="neg-box" style="border-color:var(--gold);">${FGM.L('noteBosmanInactive')}</div>`;
        Object.values(s.players).forEach(p => {
          if (!p.clubId || p.clubId === userClub.id || p.loanFromClubId || p.retiringEndOfSeason || p.preContractClubId) return;
          const c = s.clubs[p.clubId];
          if (!c || c.isTempEuro || (p.contractYears || 1) > 1) return;
          if (leagueF !== 'ALL' && c.leagueId !== leagueF) return;
          list.push(p);
        });
      } else if (mode === 'AFFORDABLE') {
        const userOvr = FGM.Rating.calcClubRating(userClub, s.players);
        const minUsefulOvr = Math.max(48, userOvr - 4);

        const passesQuickFilter = (p) => {
          if ((p.ovr || 0) < minUsefulOvr) return false;
          if (posF !== 'ALL' && p.pos !== posF && FGM.Rating.parsePosParts(p.pos).primary !== posF) return false;
          const age = Number(p.age) || 0;
          if (ageF === 'U21' && age > 20) return false;
          if (ageF === '21-25' && (age < 21 || age > 25)) return false;
          if (ageF === '26-30' && (age < 26 || age > 30)) return false;
          if (ageF === '31-35' && (age < 31 || age > 35)) return false;
          if (ageF === '35+' && age < 35) return false;
          const ovr = Number(p.ovr) || 0;
          if (ovrF === '85+' && ovr < 85) return false;
          if (ovrF === '80-84' && (ovr < 80 || ovr > 84)) return false;
          if (ovrF === '75-79' && (ovr < 75 || ovr > 79)) return false;
          if (ovrF === '70-74' && (ovr < 70 || ovr > 74)) return false;
          if (ovrF === '65-69' && (ovr < 65 || ovr > 69)) return false;
          if (ovrF === '60-64' && (ovr < 60 || ovr > 64)) return false;
          if (ovrF === '55-59' && (ovr < 55 || ovr > 59)) return false;
          if (ovrF === 'U55' && ovr >= 55) return false;
          if (q && !p.name.toLowerCase().includes(q) && !(p.clubId && s.clubs[p.clubId]?.name.toLowerCase().includes(q))) return false;
          return true;
        };

        if (affordSub === 'BUY') {
          modeNote = `<div class="neg-box" style="border-color:#22c55e;">${FGM.L('noteAffordBuy', { rep: userClub.reputation, budget: fmtMoney(userClub.budget) })}</div>`;
          Object.values(s.players).forEach(p => {
            if (!p.clubId || p.retiringEndOfSeason || p.clubId === userClub.id || !passesQuickFilter(p)) return;
            const c = s.clubs[p.clubId];
            if (!c || c.isTempEuro || (leagueF !== 'ALL' && c.leagueId !== leagueF)) return;
            if (!open || c.roster.length <= FGM.Transfer.MIN_SQUAD) return;
            if (FGM.Transfer.getAskingPrice(c, p) <= userClub.budget && FGM.Transfer.checkPlayerAcceptance(userClub, c, p, s, false).ok) {
              list.push(p);
            }
          });
        } else if (affordSub === 'LOAN') {
          modeNote = `<div class="neg-box" style="border-color:#38bdf8;">${FGM.L('noteAffordLoan', { budget: fmtMoney(userClub.budget) })}</div>`;
          if (open) {
            Object.values(s.players).forEach(p => {
              if (!p.clubId || p.clubId === userClub.id || p.retiringEndOfSeason || p.loanFromClubId || !passesQuickFilter(p)) return;
              const c = s.clubs[p.clubId];
              if (!c || c.isTempEuro || c.roster.length <= FGM.Transfer.MIN_SQUAD || (leagueF !== 'ALL' && c.leagueId !== leagueF)) return;
              if ((c.lineup || []).includes(p.id)) return;
              if (!FGM.Transfer.checkPlayerAcceptance(userClub, c, p, s, true).ok) return;
              const wCost = +(p.wage || FGM.Rating.calcPeriodWage(p)).toFixed(4);
              const polMax = FGM.Transfer.getLoanPolicy(c, p, s, 0, 100, userClub);
              if (polMax.isStarterBlocked || (polMax.chance < 40 && !FGM.Transfer.isLoanListed(c, p, s))) return;
              const minLoanNeed = polMax.requiresFee ? +(polMax.suggestedFee + wCost * 0.5).toFixed(4) : +(wCost * 0.5).toFixed(4);
              if (minLoanNeed <= userClub.budget) list.push(p);
            });
          }
        } else if (affordSub === 'FREE') {
          modeNote = `<div class="neg-box" style="border-color:#a3e635;">${FGM.L('noteAffordFree', { rep: userClub.reputation, budget: fmtMoney(userClub.budget) })}</div>`;
          (s.freeAgents || []).forEach(id => {
            const p = s.players[id];
            if (!p || p.retiringEndOfSeason || !passesQuickFilter(p)) return;
            if (!FGM.Transfer.checkPlayerAcceptance(userClub, null, p, s, false).ok) return;
            const signCost = FGM.Rating.calcSigningBonus(p, 'FREE');
            const expW = FGM.Rating.getExpectedWage(p, 'FREE', userClub);
            if (userClub.budget >= signCost && userClub.budget >= expW * 0.5) list.push(p);
          });
        } else if (affordSub === 'BOSMAN') {
          modeNote = `<div class="neg-box" style="border-color:var(--gold);">${FGM.L('noteAffordBosman', { budget: fmtMoney(userClub.budget) })}</div>`;
          if (!bosmanOn) modeNote += `<div class="neg-box" style="border-color:var(--gold);">${FGM.L('noteBosmanInactive')}</div>`;
          Object.values(s.players).forEach(p => {
            if (!p.clubId || p.clubId === userClub.id || p.loanFromClubId || p.retiringEndOfSeason || p.preContractClubId || !passesQuickFilter(p)) return;
            if ((p.contractYears || 1) > 1) return;
            const c = s.clubs[p.clubId];
            if (!c || c.isTempEuro || (leagueF !== 'ALL' && c.leagueId !== leagueF)) return;
            const signCost = FGM.Rating.calcSigningBonus(p, 'BOSMAN');
            if (userClub.budget >= signCost && FGM.Transfer.checkPlayerAcceptance(userClub, c, p, s, false).ok) {
              list.push(p);
            }
          });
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
      list = list.filter(p => {
        if (posF !== 'ALL' && p.pos !== posF && FGM.Rating.parsePosParts(p.pos).primary !== posF) return false;
        if (q && !p.name.toLowerCase().includes(q) && !(p.clubId && s.clubs[p.clubId]?.name.toLowerCase().includes(q))) return false;

        const age = Number(p.age) || 0;
        if (ageF === 'U21' && age > 20) return false;
        if (ageF === '21-25' && (age < 21 || age > 25)) return false;
        if (ageF === '26-30' && (age < 26 || age > 30)) return false;
        if (ageF === '31-35' && (age < 31 || age > 35)) return false;
        if (ageF === '35+' && age < 35) return false;

        const ovr = Number(p.ovr) || 0;
        if (ovrF === '85+' && ovr < 85) return false;
        if (ovrF === '80-84' && (ovr < 80 || ovr > 84)) return false;
        if (ovrF === '75-79' && (ovr < 75 || ovr > 79)) return false;
        if (ovrF === '70-74' && (ovr < 70 || ovr > 74)) return false;
        if (ovrF === '65-69' && (ovr < 65 || ovr > 69)) return false;
        if (ovrF === '60-64' && (ovr < 60 || ovr > 64)) return false;
        if (ovrF === '55-59' && (ovr < 55 || ovr > 59)) return false;
        if (ovrF === 'U55' && ovr >= 55) return false;

        return true;
      });

      list = this.sortList(list, mode, userClub);

      const totalItems = list.length, totalPages = Math.max(1, Math.ceil(totalItems / this.pageSize));
      this.page = Math.max(1, Math.min(this.page, totalPages));
      const pagedList = list.slice((this.page - 1) * this.pageSize, this.page * this.pageSize);

      const box = document.getElementById('transferMarketList'), incomingHtml = modeNote;
      const thSort = (key, label) => {
        const idx = this.sortRules.findIndex(r => r.key === key);
        const active = idx !== -1;
        const arrow = active ? (this.sortRules[idx].dir === 'asc' ? ' ▲' : ' ▼') : '';
        const priBadge = active ? `<sup data-pri="${key}" title="${FGM.L('sortPriorityTip')}" style="margin-left:3px;padding:0 4px;border-radius:3px;background:rgba(245,197,24,0.22);color:var(--gold);cursor:pointer;">${idx + 1}</sup>` : '';
        return `<th class="sort-th" data-sort="${key}" style="cursor:pointer;user-select:none;color:${active ? 'var(--gold)' : 'var(--muted)'};">${label}${arrow}${priBadge}</th>`;
      };

      if (!pagedList.length) box.innerHTML = incomingHtml + `<p style="color:var(--muted);">${mode === 'FOLLOWED' ? FGM.L('emptyWatchlist') : FGM.L('emptyMarket')}</p>`;
      else {
        const wMode = mode === 'BOSMAN' ? 'BOSMAN' : 'RENEW';
        const rows = pagedList.map(p => {
          const club = p.clubId ? s.clubs[p.clubId] : null, val = FGM.Rating.calcMarketValue(p), tier = FGM.Rating.getTier(p.ovr);
          const tierLbl = FGM.L(tier === 'star' ? 'tierStar' : (tier === 'starter' ? 'tierStarter' : 'tierSquad'));
          const locked = FGM.Transfer.isNegotiationLocked(p, s), bosman = FGM.Transfer.isBosmanEligible(p, s);
          const watched = FGM.Transfer.isWatched(p.id, s), remM = this.getRemainingMonths(p, s);
          const isMyBosman = p.preContractClubId === userClub.id;
          const activeOut = (s.outgoingOffers || []).find(o => o.playerId === p.id);
          const expWage = FGM.Rating.getExpectedWage(p, wMode, userClub);

          let contractStr = p.clubId ? `${p.contractYears || 1}${FGM.L('yrShort')}` : `<span class="status-badge status-regen">${FGM.L('freeWord')}</span>`;
          if (p.loanFromClubId) {
            const lp = s.clubs[p.loanFromClubId] ? ` (${s.clubs[p.loanFromClubId].short})` : '';
            contractStr = `<span class="status-badge status-bosman">🤝 ${FGM.L('loanTag')}${lp}</span>`;
          }
          else if (p.retiringEndOfSeason) contractStr = FGM.L('retiringBadge');
          else if (isMyBosman) contractStr = `<span class="status-badge status-regen">✅ ${bosmanJoinDate}</span>`;
          else if (p.preContractClubId) contractStr = `<span class="status-badge status-bosman">📝 ${s.clubs[p.preContractClubId]?.short}</span>`;
          else if (p.clubId && (p.contractYears || 1) <= 1) {
            contractStr = bosman
              ? `<span class="status-badge status-regen">${FGM.L('bosmanMonths', { m: remM })}</span>`
              : `<span class="status-badge" style="background:rgba(245,197,24,0.2);color:var(--gold);">${remM} ${FGM.L('moShort')}</span>`;
          }

        let actionHtml = '';
        if (mode === 'SELL') {
          if (!open) actionHtml = `<span style="color:var(--muted);font-size:0.74rem;">${FGM.L('winClosed')}</span>`;
          else if (FGM.Transfer.getOwnedPlayerCount(userClub, s) <= FGM.Transfer.MIN_SQUAD) actionHtml = `<span style="color:#fca5a5;font-size:0.74rem;">Min ${FGM.Transfer.MIN_SQUAD}</span>`;
          else if (p.loanFromClubId) actionHtml = `<span style="color:var(--muted);font-size:0.74rem;">${FGM.L('loanTag')}</span>`;
          else if (p.retiringEndOfSeason) actionHtml = `<span style="color:#fca5a5;font-size:0.73rem;">${FGM.L('retiringWord')}</span>`;
          else if (p.listedFor) {
            const badge = p.listedFor === 'LOAN' ? `<span class="status-badge tier-starter">${FGM.L('listedLoanBadge')}</span>` : `<span class="status-badge status-regen">${FGM.L('listedSellBadge')}</span>`;
            actionHtml = `${badge} <button class="danger sm-btn" data-act="unlist" data-pid="${p.id}">${FGM.L('btnUnlist')}</button>`;
          } else {
            actionHtml = `<button class="primary sm-btn" data-act="listsell" data-pid="${p.id}">${FGM.L('btnListSell')}</button> <button class="sm-btn" data-act="listloan" data-pid="${p.id}">${FGM.L('btnListLoan')}</button>`;
          }
        } else {
          if (p.clubId === userClub.id) actionHtml = `<span class="status-badge status-regen">${FGM.L('inSquadBadge')}</span>`;
          else if (isMyBosman) actionHtml = `<span class="status-badge status-regen">📅 ${bosmanJoinDate}</span>`;
          else if (activeOut) {
            if (activeOut.status === 'ACCEPTED') {
              actionHtml = `<span class="status-badge status-regen">${FGM.L('badgeOfferAccepted')}</span>`;
            } else if (activeOut.status === 'COUNTER') {
              actionHtml = `<span class="status-badge status-ban">${FGM.L('badgeOfferCounter')}</span>`;
            } else {
              actionHtml = `<span class="status-badge status-bosman">${FGM.L('badgeOfferPending')}</span>`;
            }
          }
          else if (locked) actionHtml = `<span class="status-badge status-ban">🔒 ${p.negotiateLockUntilWeek - s.week}${FGM.L('wkShort')}</span>`;
          else if (p.retiringEndOfSeason) actionHtml = `<span style="color:#fca5a5;font-size:0.73rem;">${FGM.L('retiringWord')}</span>`;
          else if (!p.clubId) actionHtml = `<button class="success sm-btn" data-act="free" data-pid="${p.id}">${FGM.L('signFreeBtn')}</button>`;
          else if (p.loanFromClubId) actionHtml = `<span class="status-badge status-bosman">🤝 ${FGM.L('loanTag')}</span>`;
          else if (mode === 'LOAN_LIST' || (mode === 'AFFORDABLE' && affordSub === 'LOAN')) actionHtml = !open ? `<span style="color:var(--muted);font-size:0.74rem;">${FGM.L('winClosed')}</span>` : `<button class="success sm-btn" data-act="negloan" data-pid="${p.id}">${FGM.L('btnLoanOffer')}</button>`;
          else {
            const lockedMin = club && FGM.Transfer.getOwnedPlayerCount(club, s) <= FGM.Transfer.MIN_SQUAD;
            if (bosman) { actionHtml = `<button class="success sm-btn" data-act="bosman" data-pid="${p.id}">${FGM.L('btnBosmanZero')}</button>`; if (open && !lockedMin) actionHtml += ` <button class="primary sm-btn" data-act="neg" data-pid="${p.id}">${FGM.L('offerBtn')}</button>`; }
            else if (!open) actionHtml = `<span style="color:var(--muted);font-size:0.74rem;">${mode === 'BOSMAN' ? FGM.L('opensInJan') : FGM.L('winClosed')}</span>`;
            else if (lockedMin) actionHtml = `<span style="color:#fca5a5;font-size:0.74rem;">Min ${FGM.Transfer.MIN_SQUAD}</span>`;
            else actionHtml = `<button class="primary sm-btn" data-act="neg" data-pid="${p.id}">${FGM.L('offerBtn')}</button>`;
          }
          const watchBtn = `<button class="sm-btn" data-watch="${p.id}" style="${watched ? 'border-color:var(--gold);color:var(--gold);' : ''}">${watched ? FGM.L('btnWatched') : FGM.L('btnWatch')}</button>`;
          actionHtml = `<span style="display:inline-flex;gap:5px;flex-wrap:wrap;justify-content:center;">${actionHtml} ${watchBtn}</span>`;
        }

          return `<tr class="${isMyBosman ? 'player-row' : ''}"><td><strong data-pcard="${p.id}">${p.name}</strong></td><td>${club ? `${FGM.SVG.crest(club, 'sm')} ${club.short} <small style="color:var(--muted);">(${club.reputation})</small>` : FGM.L('freeWord')}</td><td>${p.pos}</td><td>${p.age}</td><td><strong style="color:var(--gold);">${p.ovr}</strong></td><td><span class="tier-tag tier-${tier}">${tierLbl}</span></td><td>${contractStr}</td><td>${fmtWage(expWage)}</td><td>${fmtMoney(val)}</td><td>${actionHtml}</td></tr>`;
        }).join('');

        box.innerHTML = incomingHtml + `<table><thead><tr>
          <th>${FGM.L('tblPlayer')}</th><th>${FGM.L('tblTeam')}</th><th>${FGM.L('tblPos')}</th>
          ${thSort('age', FGM.L('tblAge'))}${thSort('ovr', FGM.L('tblOvr'))}<th>${FGM.L('tblTier')}</th>
          ${thSort('contract', FGM.L('colContract'))}${thSort('wage', FGM.L('colExpWage'))}${thSort('value', FGM.L('tblVal'))}<th>${FGM.L('tblAction')}</th>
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
          if (pl) FGM.Utils.showToast(added ? FGM.L('toastWatchAdded') : FGM.L('toastWatchRemoved'), pl.name);
          this.render();
        };
      });
      box.querySelectorAll('[data-pcard]').forEach(el => {
        el.onclick = e => {
          e.stopPropagation();
          if (FGM.UI.Squad && FGM.UI.Squad.openPlayerCardModal) {
            FGM.UI.Squad.openPlayerCardModal(el.dataset.pcard);
          }
        };
      });
      box.querySelectorAll('button[data-act]').forEach(btn => { btn.onclick = () => this.handleAction(btn.dataset.act, btn.dataset.pid); });
      box.querySelectorAll('button[data-inact]').forEach(btn => {
        btn.onclick = () => {
          const act = btn.dataset.inact, offId = btn.dataset.offid;
          if (act === 'counter') { this.openIncomingCounterModal(offId); return; }
          const res = FGM.Transfer.respondIncomingOffer(offId, act === 'accept', s);
          if (!res.ok) { FGM.Utils.showToast(FGM.L('toastActionFailed'), res.reason); return; }
          if (res.accepted) {
            FGM.Audio.cash();
            const txt = res.isLoan ? `${res.playerName} → ${res.buyerName} (${fmtMoney(res.amount)} + %${res.wagePct} ${FGM.L('tblWage')})` : `${res.playerName} → ${res.buyerName} (+${fmtMoney(res.amount)})`;
            FGM.Utils.showToast(FGM.L('toastOfferAccepted'), txt);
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
      const suggestEuro = Math.round(suggestAmt * 1000000);
      const initWagePct = off.wagePct ?? 100, modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');

      body.innerHTML = `
        <h2>${FGM.L('incCounterTitle')}</h2>
        <div class="neg-box">${FGM.L('lblBuyer')}: ${FGM.SVG.crest(buyer, 'sm')} <strong>${buyer.name}</strong> (${FGM.L('budgetLbl')}: <strong>${fmtMoney(buyer.budget)}</strong>)<br>
          ${FGM.L('tblPlayer')}: <strong>${p.name}</strong> (${p.pos}, OVR <strong style="color:var(--gold);">${p.ovr}</strong> • ${FGM.L('tblWage')}: ${fmtWage(pWage)})<br>
          ${FGM.L('lblInitialOffer')}: <strong style="color:#86efac;">${isLoan ? `${off.amount > 0 ? fmtMoney(off.amount) : '0 €'} + %${initWagePct} ${FGM.L('tblWage')}` : fmtMoney(off.amount)}</strong></div>
        <div style="margin:10px 0;">
          <label style="font-size:0.82rem;">${(isLoan ? FGM.L('lblAskLoanFee') : FGM.L('lblCounterAmt')).replace('(M€)', '(€)')}</label>
          <input type="text" inputmode="numeric" id="incCounterInput" value="${suggestEuro}" style="width:100%;margin-top:5px;font-weight:800;" />
        </div>
        ${isLoan ? `<div style="margin:10px 0;"><div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:800;"><span>${FGM.L('lblWageCoverReq')}</span><strong id="incWagePctLbl" style="color:var(--gold);">%${initWagePct} (${fmtWage(pWage * (initWagePct / 100))})</strong></div><input type="range" id="incWageSlider" min="0" max="100" step="5" value="${initWagePct}" style="width:100%;margin-top:6px;" /></div>` : ''}
        <div id="incCounterChanceBox" class="neg-box"></div>
        <small style="color:var(--muted);display:block;">${FGM.L('warnBuyerWalkAway')}</small>
        <div class="modal-actions"><button id="btnIncCancel">${FGM.L('cancel')}</button><button id="btnIncSubmit" class="primary">${FGM.L('btnSendCounter')}</button></div>`;
      modal.classList.remove('hidden');

      const updChance = () => {
        const rawAmt = this.euroInputToM('incCounterInput');
        const amt = isLoan ? Math.max(0, rawAmt) : Math.max(0.01, rawAmt);
        const wp = isLoan ? Number(document.getElementById('incWageSlider').value) : 100;
        if (isLoan) document.getElementById('incWagePctLbl').textContent = `%${wp} (${fmtWage(pWage * (wp / 100))})`;
        const res = FGM.Transfer.calcAiBuyAcceptanceChance(buyer, p, amt, isLoan, off.amount, wp, initWagePct);
        const col = res.chance >= 75 ? '#4ade80' : (res.chance >= 40 ? '#facc15' : '#f87171');
        document.getElementById('incCounterChanceBox').innerHTML = `
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:900;margin-bottom:4px;"><span>${FGM.L('lblBuyerAcceptChance')}</span><span style="color:${col};">%${res.chance}</span></div>
          <div class="hold-bar-bg"><div style="width:${res.chance}%;height:100%;background:${col};transition:width 0.15s;"></div></div>
          ${res.reason ? `<small style="color:#fca5a5;display:block;margin-top:4px;">${res.reason}</small>` : ''}`;
      };
      this.bindDotEuroInput('incCounterInput', updChance);
      if (isLoan) document.getElementById('incWageSlider').oninput = updChance;
      updChance();

      document.getElementById('btnIncCancel').onclick = () => modal.classList.add('hidden');
      document.getElementById('btnIncSubmit').onclick = () => {
        const rawAmt = this.euroInputToM('incCounterInput');
        const amt = isLoan ? Math.max(0, rawAmt) : Math.max(0.01, rawAmt);
        const wp = isLoan ? Number(document.getElementById('incWageSlider').value) : 100;
        const res = FGM.Transfer.respondIncomingCounter(offerId, amt, s, wp);
        FGM.Career.save(); modal.classList.add('hidden');
        if (res.ok && res.accepted) { FGM.Audio.cash(); FGM.Utils.showToast(FGM.L('toastCounterAccepted'), `${res.playerName} → ${res.buyerName}`); }
        else FGM.Utils.showToast(FGM.L('toastNegCancelled'), res.reason);
        FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
      };
    },

    openCounterModal(offerId) { return this.openIncomingCounterModal(offerId); },

    handleAction(act, pid) {
      const s = FGM.Career.state, userClub = FGM.Career.getUserClub(), p = s.players[pid]; if (!p) return;
      if (act === 'free') this.openFreeOrBosmanModal(p, 'FREE');
      else if (act === 'bosman') this.openFreeOrBosmanModal(p, 'BOSMAN');
      else if (act === 'listsell' || act === 'listloan' || act === 'unlist') {
        const lt = act === 'listsell' ? 'SELL' : (act === 'listloan' ? 'LOAN' : null);
        const res = FGM.Transfer.setPlayerListing(userClub, p, lt, s);
        if (!res.ok) { FGM.Utils.showToast(FGM.L('toastActionFailed'), res.reason); return; }
        FGM.Career.save();
        FGM.Utils.showToast(lt ? (lt === 'LOAN' ? FGM.L('toastListedLoan') : FGM.L('toastListedSell')) : FGM.L('toastUnlisted'), p.name);
        this.render();
      } else if (act === 'neg') this.openNegotiationModal(p, 'BUY');
      else if (act === 'negloan') this.openNegotiationModal(p, 'LOAN');
    },

    buildRoleSelectHtml(selectId, selectedVal, playerAge = 20) {
      const roles = Number(playerAge) > 23 ? [1, 2, 3, 4, 7] : [1, 2, 3, 4, 5, 6, 7];
      const safeSel = roles.includes(Number(selectedVal)) ? Number(selectedVal) : 3;
      return `<select id="${selectId}" style="width:100%;margin-top:4px;">
        ${roles.map(r => `<option value="${r}" ${safeSel === r ? 'selected' : ''}>${FGM.Rating.getRoleLabel(r, false)}</option>`).join('')}
      </select>`;
    },

    renderDynamicChanceWidget(containerId, club, player, mode, getTotalYears, getWageM, getBonusM = null, getRoleFn = null) {
      return () => {
        const bonusArg = getBonusM ? getBonusM() : null;
        const roleArg = getRoleFn ? getRoleFn() : null;
        const res = FGM.Rating.calcContractAcceptanceChance(club, player, getTotalYears(), getWageM(), mode, bonusArg, roleArg);
        const col = res.chance >= 75 ? '#4ade80' : (res.chance >= 45 ? '#facc15' : '#f87171');
        const expRoleLbl = FGM.Rating.getRoleLabel(res.expectedRole, false);
        const dynExpWage = FGM.Rating.getExpectedWage(player, mode, club, roleArg);
        document.getElementById(containerId).innerHTML = `
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:900;margin-bottom:4px;"><span>${FGM.L('lblPlayerAgreeChance')}</span><span style="color:${col};">%${res.chance}</span></div>
          <div class="hold-bar-bg"><div style="width:${res.chance}%;height:100%;background:${col};transition:width 0.15s;"></div></div>
          <div style="display:flex;justify-content:space-between;font-size:0.75rem;color:var(--silver);margin-top:5px;flex-wrap:wrap;gap:6px;">
            <span>${FGM.L('roleExpectedHint')}: <strong style="color:var(--gold);">${expRoleLbl}</strong></span>
            <span>${FGM.L('lblExpWage')}: <strong>${fmtWage(dynExpWage)}</strong></span>
          </div>
          ${res.reasons.length ? `<small style="color:#fca5a5;display:block;margin-top:4px;">${res.reasons.join(' • ')}</small>` : ''}`;
      };
    },

    euroInputToM(id) {
      const el = document.getElementById(id);
      if (!el) return 0;
      const num = Number(String(el.value || '').replace(/\./g, '').replace(/[^0-9]/g, '')) || 0;
      return +(Math.max(0, num) / 1000000).toFixed(4);
    },

    bindDotEuroInput(id, onChangeFn = null) {
      const el = document.getElementById(id);
      if (!el) return;
      el.type = 'text';
      el.inputMode = 'numeric';
      const initNum = Number(String(el.value || '').replace(/\./g, '').replace(/[^0-9]/g, '')) || 0;
      el.value = initNum > 0 ? initNum.toLocaleString('tr-TR') : '';
      el.addEventListener('input', () => {
        const clean = Number(String(el.value || '').replace(/\./g, '').replace(/[^0-9]/g, '')) || 0;
        el.value = clean > 0 ? clean.toLocaleString('tr-TR') : '';
        if (onChangeFn) onChangeFn();
      });
    },
	
    getOfferSubmitLabel(pend, defaultKey = 'sendOffer') {
      if (!pend) return FGM.L(defaultKey);
      const num = pend.attemptNum || 2;
      if (num === 2) return FGM.L('btnSecondOffer');
      if (num === 3) return FGM.L('btnThirdOffer');
      return FGM.L('btnFourthFinalOffer');
    },	
	
    openContractRenewalModal(player, onComplete = null) {
      const s = FGM.Career.state, userClub = FGM.Career.getUserClub(), pref = FGM.Rating.getContractPreference(player);
      const curY = player.contractYears || 1, expRole = FGM.Rating.getExpectedSquadRole(player, userClub, 'RENEW');
      const pend = FGM.Transfer.getPendingNegotiation(player, 'RENEW', s);
      const initRole = pend && pend.counterStatus ? pend.counterStatus : (Number(player.status) > 0 ? Number(player.status) : expRole);
      const expW = FGM.Rating.getExpectedWage(player, 'RENEW', userClub, initRole);
      const initWageEuro = Math.round((pend ? pend.counterWage : expW) * 1000000);
      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');

      body.innerHTML = `
        <h2>${FGM.L('renewModalTitle')}</h2>
                <div class="neg-box"><strong>${player.name}</strong> (${player.pos}, ${player.age} ${FGM.L('ageWord')}, OVR <strong style="color:var(--gold);">${player.ovr}</strong>)<br>
          ${FGM.L('lblCurLength')}: <strong>${curY} ${FGM.L('yearsWord')}</strong> • ${FGM.L('tblWage')}: <strong style="color:#fca5a5;">${fmtWage(player.wage)}</strong> • ${FGM.L('squadRoleLbl')}: <strong style="color:#7dd3fc;">${FGM.Rating.getRoleLabel(player.status, false)}</strong><br>
          <small style="color:#7dd3fc;">${FGM.L('lblPref')}: ${pref.minYears}–${pref.maxYears} ${FGM.L('yearsWord')}</small></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0;">
          <div><label style="font-size:0.8rem;">${FGM.L('lblAddYears')}</label><select id="renAddYears" style="width:100%;margin-top:4px;">${[1, 2, 3, 4, 5].map(y => `<option value="${y}" ${(pend ? y === pend.counterAddYears : (curY + y) === pref.idealYears) ? 'selected' : ''}>+${y} ${FGM.L('yearsWord')} (${FGM.L('totalWord')}: ${Math.min(6, curY + y)}${FGM.L('yrShort')})</option>`).join('')}</select></div>
          <div><label style="font-size:0.8rem;">${FGM.L('lblOfferWageEuro')}</label><input type="number" step="1000" min="1000" id="renWage" value="${initWageEuro}" style="width:100%;margin-top:4px;" /></div>
        </div>
        <div style="margin-bottom:10px;">
          <label style="font-size:0.8rem;">${FGM.L('squadRoleLbl')}</label>
          ${this.buildRoleSelectHtml('renRole', initRole, player.age)}
        </div>
        <div id="renChanceBox" class="neg-box"></div><div id="renCounterBox" class="counter-box ${pend ? '' : 'hidden'}"></div>
        <div class="modal-actions"><button id="btnRenCancel">${FGM.L('cancel')}</button><button id="btnRenSubmit" class="success">${pend ? FGM.L('btnSecondOffer') : FGM.L('btnSubmitContract')}</button></div>`;
      modal.classList.remove('hidden');

      const getRole = () => Number(document.getElementById('renRole').value);
      const upd = this.renderDynamicChanceWidget('renChanceBox', userClub, player, 'RENEW', () => Math.min(6, curY + Number(document.getElementById('renAddYears').value)), () => this.euroInputToM('renWage'), null, getRole);
      document.getElementById('renAddYears').onchange = upd;
      document.getElementById('renWage').oninput = upd;
      document.getElementById('renRole').onchange = upd;
      upd();
	  this.bindDotEuroInput('renWage', upd);

      const showCounter = res => {
        const cRole = res.counterStatus || expRole;
        const cb = document.getElementById('renCounterBox'); cb.classList.remove('hidden');
        cb.innerHTML = `<strong>💬 ${res.reason}</strong><br>${FGM.L('lblCounterOffer')}: <strong>+${res.counterAddYears} ${FGM.L('yearsWord')} (${FGM.L('totalWord')} ${res.counterTotalYears} ${FGM.L('yearsWord')})</strong> • ${FGM.L('tblWage')}: <strong>${fmtWage(res.counterWage)}</strong> • ${FGM.L('squadRoleLbl')}: <strong>${FGM.Rating.getRoleLabel(cRole, true)}</strong><br><button id="btnAcceptRenCounter" class="primary sm-btn" style="margin-top:8px;">${FGM.L('btnAcceptCounter')}</button>`;
        document.getElementById('btnRenSubmit').textContent = FGM.L('btnSecondOffer');
        document.getElementById('btnAcceptRenCounter').onclick = () => {
          player.wantsRaise = false; player.raiseWeeks = 0;  player.raiseResolvedSeason = s.season; player.unsettledRoleWeeks = 0;
          player.contractYears = res.counterTotalYears; player.wage = res.counterWage; player.status = cRole; player.wageDemandMult = 1.0; player.preContractClubId = null; player.negotiateLockUntilWeek = 0; player.negPending = null;
          FGM.Audio.cash(); FGM.Career.save(); modal.classList.add('hidden');
          FGM.Utils.showToast(FGM.L('toastDealDone'), `${player.name} (${res.counterTotalYears} ${FGM.L('yearsWord')})`);
          if (onComplete) onComplete();
        };
      };
      if (pend) showCounter(pend);

      document.getElementById('btnRenCancel').onclick = () => modal.classList.add('hidden');
      document.getElementById('btnRenSubmit').onclick = () => {
        const addY = Number(document.getElementById('renAddYears').value), w = this.euroInputToM('renWage'), role = getRole();
        const res = FGM.Transfer.attemptContractRenewal(userClub, player, addY, w, s, role);
        FGM.Career.save();
        if (res.ok) { FGM.Audio.cash(); modal.classList.add('hidden'); FGM.Utils.showToast(FGM.L('toastRenewed'), `${player.name} (${FGM.L('totalWord')}: ${res.newYears} ${FGM.L('yearsWord')})`); if (onComplete) onComplete(); return; }
        if (res.counter) { showCounter(res); return; }
        modal.classList.add('hidden'); FGM.Utils.showToast(FGM.L('toastNegFailed'), res.reason); if (onComplete) onComplete();
      };
    },
	
	    openTerminationModal(player, onComplete = null) {
      const s = FGM.Career.state, userClub = FGM.Career.getUserClub();
      const calc = FGM.Transfer.getTerminationCalc(player);
      const pend = player.termPending && player.termPending.week === s.week
        ? player.termPending
        : { week: s.week, attemptsLeft: 3, currentDemand: calc.initialDemand };

      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');

      const renderTermBody = (feedbackHtml = '') => {
        const curDemandEuro = Math.round(pend.currentDemand * 1000000);
		this.bindDotEuroInput('termOfferEuro');
        body.innerHTML = `
          <h2>${FGM.L('termModalTitle')}</h2>
          <div class="neg-box">
            ${FGM.L('termModalDesc', {
              player: player.name,
              age: player.age,
              ovr: player.ovr,
              yrs: calc.yrs,
              periods: calc.periods,
              totalRem: fmtMoney(calc.totalRemainingWage)
            })}<br>
            ${FGM.L('termPlayerDemand', { amt: fmtMoney(pend.currentDemand), pct: calc.basePct })}
          </div>
          <div style="margin:10px 0;">
            <label style="font-size:0.82rem;">${FGM.L('termOfferInputLbl')}</label>
            <input type="number" step="1000" min="0" id="termOfferEuro" value="${curDemandEuro}" style="width:100%;margin-top:5px;" />
          </div>
          ${feedbackHtml ? `<div class="counter-box">${feedbackHtml}</div>` : ''}
          <div class="modal-actions">
            <button id="btnTermCancel">${FGM.L('cancel')}</button>
            <button id="btnTermSubmit" class="danger">${FGM.L('termSubmitBtn', { left: pend.attemptsLeft })}</button>
          </div>`;

        document.getElementById('btnTermCancel').onclick = () => modal.classList.add('hidden');
        document.getElementById('btnTermSubmit').onclick = () => {
          const rawEuro = Math.max(0, parseFloat(document.getElementById('termOfferEuro').value) || 0);
          const offerM = +(rawEuro / 1000000).toFixed(4);
          const res = FGM.Transfer.evaluateContractTermination(userClub, player, offerM, s);
          FGM.Career.save();

          if (res.ok) {
            FGM.Audio.cash();
            modal.classList.add('hidden');
            FGM.Utils.showToast(FGM.L('termSuccessToast'), FGM.L('termSuccessSub', { player: player.name, amt: fmtMoney(res.fee) }));
            if (onComplete) onComplete();
            return;
          }
          if (res.locked || res.flatReject) {
            modal.classList.add('hidden');
            FGM.Utils.showToast(FGM.L('toastNegFailed'), res.reason);
            if (onComplete) onComplete();
            return;
          }
          if (res.counter) {
            pend.attemptsLeft = res.attemptsLeft;
            pend.currentDemand = res.currentDemand;
            renderTermBody(res.reason);
          }
        };
      };

      modal.classList.remove('hidden');
      renderTermBody();
    },


    openFreeOrBosmanModal(player, mode) {
      const s = FGM.Career.state, userClub = FGM.Career.getUserClub(), pref = FGM.Rating.getContractPreference(player), isBosman = mode === 'BOSMAN';
      const expRole = FGM.Rating.getExpectedSquadRole(player, userClub, mode);
      const pend = FGM.Transfer.getPendingNegotiation(player, mode, s);
      const initRole = pend && pend.counterStatus ? pend.counterStatus : expRole;
      const expW = FGM.Rating.getExpectedWage(player, mode, userClub, initRole), baseExpW = FGM.Rating.getExpectedWage(player);
      const expBonus = FGM.Rating.calcSigningBonus(player, mode), bosmanJoinDate = `01.07.${2001 + s.season}`;
      const initWageEuro = Math.round((pend ? pend.counterWage : expW) * 1000000);
      const initBonusEuro = Math.round((pend && pend.counterBonus !== undefined ? pend.counterBonus : expBonus) * 1000000);
      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');

      body.innerHTML = `
        <h2>${isBosman ? FGM.L('bosmanModalTitle', { date: bosmanJoinDate }) : FGM.L('freeModalTitle')}</h2>
        <div class="neg-box"><strong>${player.name}</strong> (${player.pos}, ${player.age} ${FGM.L('ageWord')}, OVR <strong style="color:var(--gold);">${player.ovr}</strong>)<br>
          ${isBosman ? `${FGM.L('lblClub')}: <strong>${s.clubs[player.clubId]?.name}</strong> (${FGM.L('repLbl')}: ${s.clubs[player.clubId]?.reputation} • ${FGM.L('lblRemaining')}: ${this.getRemainingMonths(player, s)} ${FGM.L('moShort')})<br>` : ''}
          ${FGM.L('lblYourClubRep')}: <strong>${userClub.reputation}</strong> • ${isBosman ? `${FGM.L('lblBosmanWageExp')}: <strong>${fmtWage(expW)}</strong> <small style="color:var(--muted);">(${FGM.L('lblNormal')}: ${fmtWage(baseExpW)})</small>` : `${FGM.L('lblExpWage')}: <strong>${fmtWage(expW)}</strong>`}<br>
          ${FGM.L('lblExpSignBonus')}: <strong style="color:#fca5a5;">${fmtMoney(expBonus)}</strong> (${FGM.L('lblYourBudget')}: <strong>${fmtMoney(userClub.budget)}</strong>)<br>
          <small style="color:#7dd3fc;">${FGM.L('lblPref')}: ${pref.minYears}–${pref.maxYears} ${FGM.L('yearsWord')}</small></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0;">
          <div><label style="font-size:0.8rem;">${FGM.L('lblDuration')}</label><select id="fbYears" style="width:100%;margin-top:4px;">${[1, 2, 3, 4, 5].map(y => `<option value="${y}" ${y === (pend ? pend.counterYears : pref.idealYears) ? 'selected' : ''}>${y} ${FGM.L('yearsWord')}</option>`).join('')}</select></div>
          <div><label style="font-size:0.8rem;">${FGM.L('lblOfferWageEuro')}</label><input type="text" inputmode="numeric" id="fbWage" value="${initWageEuro}" style="width:100%;margin-top:4px;font-weight:800;" /></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">
          <div><label style="font-size:0.8rem;">${FGM.L('lblOfferBonusEuro')}</label><input type="text" inputmode="numeric" id="fbBonus" value="${initBonusEuro}" style="width:100%;margin-top:4px;font-weight:800;" /></div>
          <div><label style="font-size:0.8rem;">${FGM.L('squadRoleLbl')}</label>${this.buildRoleSelectHtml('fbRole', initRole, player.age)}</div>
        </div>
        <div id="fbChanceBox" class="neg-box"></div><div id="fbCounterBox" class="counter-box ${pend ? '' : 'hidden'}"></div><div id="fbFeedback" style="font-size:0.82rem;font-weight:800;color:#fca5a5;"></div>
        <div class="modal-actions"><button id="btnFbCancel">${FGM.L('cancel')}</button><button id="btnFbSubmit" class="success">${this.getOfferSubmitLabel(pend, 'btnOfferSign')}</button></div>`;
      modal.classList.remove('hidden');

      const getBonusM = () => this.euroInputToM('fbBonus');
      const getRole = () => Number(document.getElementById('fbRole').value);
      const upd = this.renderDynamicChanceWidget('fbChanceBox', userClub, player, mode, () => Number(document.getElementById('fbYears').value), () => this.euroInputToM('fbWage'), getBonusM, getRole);
      document.getElementById('fbYears').onchange = upd;
      document.getElementById('fbRole').onchange = upd;
      this.bindDotEuroInput('fbWage', upd);
      this.bindDotEuroInput('fbBonus', upd);
      upd();

      const showCounter = res => {
        const cBonus = res.counterBonus !== undefined ? res.counterBonus : expBonus;
        const cRole = res.counterStatus || expRole;
        const cb = document.getElementById('fbCounterBox'); cb.classList.remove('hidden');
        cb.innerHTML = `<strong>${res.reason}</strong><br>${FGM.L('lblCounterOffer')}: <strong>${res.counterYears} ${FGM.L('yearsWord')}</strong> • ${FGM.L('tblWage')}: <strong>${fmtWage(res.counterWage)}</strong> • ${FGM.L('lblSignBonus')}: <strong>${fmtMoney(cBonus)}</strong> • ${FGM.L('squadRoleLbl')}: <strong>${FGM.Rating.getRoleLabel(cRole, true)}</strong><br><button id="btnAccFb" class="primary sm-btn" style="margin-top:8px;">${FGM.L('btnAcceptCounter')}</button>`;
        document.getElementById('btnFbSubmit').textContent = this.getOfferSubmitLabel(res, 'btnOfferSign');
        document.getElementById('btnAccFb').onclick = () => {
          if (userClub.budget < cBonus) { document.getElementById('fbFeedback').textContent = FGM.L('errBonusBudget', { amt: fmtMoney(cBonus) }); return; }
          player.negPending = null;
          player.negPatiencePenalty = 0;
          userClub.budget = +(userClub.budget - cBonus).toFixed(2);
          if (isBosman) {
            player.preContractClubId = userClub.id; player.preContractYears = res.counterYears; player.preContractWage = res.counterWage; player.preContractStatus = cRole;
            s.financeLog.unshift({ week: s.week, season: s.season, text: `📜 Bosman: ${player.name}`, amount: -cBonus });
            s.watchlist = s.watchlist || [];
            if (!s.watchlist.includes(player.id)) s.watchlist.push(player.id);
            FGM.Transfer.addNews(s, 'BOSMAN', `📜 Bosman: ${player.name} → ${userClub.name} (${bosmanJoinDate})`, [player.id]);
          } else {
            s.freeAgents = s.freeAgents.filter(id => id !== player.id); userClub.roster.push(player.id);
            player.clubId = userClub.id; player.freeSeasons = 0; player.contractYears = res.counterYears; player.wage = res.counterWage; player.status = cRole; player.unsettledRoleWeeks = 0; player.wageDemandMult = 1.0;
            s.financeLog.unshift({ week: s.week, season: s.season, text: `Free Agent (${res.counterYears}y): ${player.name}`, amount: -cBonus });
            if (FGM.Career.logPlayerHistory) {
              FGM.Career.logPlayerHistory(player, {
                type: 'TRANSFER',
                fromName: '-',
                toClubId: userClub.id,
                toName: userClub.name,
                fee: cBonus,
                mode: 'FREE'
              });
            }
          }
          FGM.Audio.cash(); FGM.Career.save(); modal.classList.add('hidden');
          FGM.Utils.showToast(isBosman ? FGM.L('toastBosmanSigned', { date: bosmanJoinDate }) : FGM.L('toastSigned'), `${player.name} (${res.counterYears} ${FGM.L('yearsWord')})`);
          FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
        };
      };
      if (pend) showCounter(pend);

      document.getElementById('btnFbCancel').onclick = () => modal.classList.add('hidden');
      document.getElementById('btnFbSubmit').onclick = () => {
        const yrs = Number(document.getElementById('fbYears').value), w = this.euroInputToM('fbWage'), b = getBonusM(), role = getRole();
        const res = isBosman ? FGM.Transfer.signBosmanPreContract(userClub, player, yrs, w, s, b, role) : FGM.Transfer.signFreeAgent(userClub, player, yrs, w, s, b, role);
        FGM.Career.save();
        if (res.ok) {
          FGM.Audio.cash(); modal.classList.add('hidden');
          FGM.Utils.showToast(isBosman ? FGM.L('toastBosmanSigned', { date: bosmanJoinDate }) : FGM.L('toastSigned'), `${player.name} (${yrs} ${FGM.L('yearsWord')})`);
          FGM.UI.Hub.refreshHeaderAndTopBar(); this.render(); return;
        }
        if (res.counter) { showCounter(res); return; }
        if (res.locked) {
          modal.classList.add('hidden');
          FGM.Utils.showToast(FGM.L('toastNegFailed'), res.reason);
          this.render();
          return;
        }
        document.getElementById('fbFeedback').textContent = res.reason; this.render();
      };
    },

    openBuyContractModal(player, agreedFee) {
      const s = FGM.Career.state, userClub = FGM.Career.getUserClub(), seller = s.clubs[player.clubId];
      const pref = FGM.Rating.getContractPreference(player);
      const expRole = FGM.Rating.getExpectedSquadRole(player, userClub, 'BUY');
      const pend = FGM.Transfer.getPendingNegotiation(player, 'BUY_CONTRACT', s);
      const initYrs = pend ? pend.counterYears : pref.idealYears;
      const initRole = pend && pend.counterStatus ? pend.counterStatus : expRole;
      const expW = FGM.Rating.getExpectedWage(player, 'BUY', userClub, initRole);
      const initWageEuro = Math.round((pend ? pend.counterWage : expW) * 1000000);
      const isClosedNow = !FGM.Transfer.isWindowOpen(s);

      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');
      body.innerHTML = `
        <h2>${FGM.L('buyStep2Title')}</h2>
        ${isClosedNow ? `<div class="neg-box" style="border-color:var(--gold);font-weight:800;">${FGM.L('notePendingNextWindow')}</div>` : ''}
        <div class="neg-box"><strong>${player.name}</strong> (${player.pos}, ${player.age} ${FGM.L('ageWord')}, OVR <strong style="color:var(--gold);">${player.ovr}</strong>)<br>${FGM.L('lblAgreedFee')}: <strong style="color:var(--gold);">${fmtMoney(agreedFee)}</strong> • ${FGM.L('lblPref')}: <strong>${pref.minYears}–${pref.maxYears} ${FGM.L('yearsWord')}</strong></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0;">
          <div><label style="font-size:0.8rem;">${FGM.L('contractTermLbl')}</label><select id="bcYears" style="width:100%;margin-top:4px;">${[1, 2, 3, 4, 5].map(y => `<option value="${y}" ${y === initYrs ? 'selected' : ''}>${y} ${FGM.L('yearsWord')}</option>`).join('')}</select></div>
          <div><label style="font-size:0.8rem;">${FGM.L('lblOfferWageEuro')}</label><input type="text" inputmode="numeric" id="bcWage" value="${initWageEuro}" style="width:100%;margin-top:4px;font-weight:800;" /></div>
        </div>
        <div style="margin-bottom:10px;">
          <label style="font-size:0.8rem;">${FGM.L('squadRoleLbl')}</label>
          ${this.buildRoleSelectHtml('bcRole', initRole, player.age)}
        </div>
        <div id="bcChanceBox" class="neg-box"></div><div id="bcCounterBox" class="counter-box ${pend ? '' : 'hidden'}"></div>
        <div class="modal-actions"><button id="btnBcCancel">${FGM.L('cancel')}</button><button id="btnBcSubmit" class="success">${this.getOfferSubmitLabel(pend, 'btnSignPlayer')}</button></div>`;
      modal.classList.remove('hidden');

      const completeBuyDeal = (yrs, wageM, role) => {
        s.outgoingOffers = (s.outgoingOffers || []).filter(o => o.playerId !== player.id);
        if (!FGM.Transfer.isWindowOpen(s)) {
          userClub.budget = +(userClub.budget - agreedFee).toFixed(4);
          if (seller) seller.budget = +(seller.budget + agreedFee).toFixed(4);
          player.pendingJoinClubId = userClub.id;
          player.pendingJoinYears = yrs;
          player.pendingJoinWage = wageM;
          player.pendingJoinStatus = role;
          player.clubNegAgreed = null;
          player.negPending = null;
          s.financeLog.unshift({ week: s.week, season: s.season, text: `📜 Ön Protokol (${yrs}${FGM.L('yrShort')}): ${player.name}`, amount: -agreedFee });
          FGM.Transfer.addNews(s, 'TRANSFER', `${player.name}, bir sonraki transfer dönemi açılınca ${userClub.name} kadrosuna katılacak! (${fmtMoney(agreedFee)})`, [player.id]);
        } else {
          FGM.Transfer.executeBuy(userClub, seller, player, agreedFee, s, yrs, wageM, role);
        }
      };

      const getRole = () => Number(document.getElementById('bcRole').value);
      const upd = this.renderDynamicChanceWidget('bcChanceBox', userClub, player, 'BUY', () => Number(document.getElementById('bcYears').value), () => this.euroInputToM('bcWage'), null, getRole);
      document.getElementById('bcYears').onchange = upd;
      this.bindDotEuroInput('bcWage', upd);
      document.getElementById('bcRole').onchange = upd;
      upd();

      const showCounter = res => {
        const cRole = res.counterStatus || expRole;
        const cb = document.getElementById('bcCounterBox'); cb.classList.remove('hidden');
        cb.innerHTML = `<strong>${res.reason}</strong><br>${FGM.L('lblCounterOffer')}: <strong>${res.counterYears} ${FGM.L('yearsWord')}</strong> • ${FGM.L('tblWage')}: <strong>${fmtWage(res.counterWage)}</strong> • ${FGM.L('squadRoleLbl')}: <strong>${FGM.Rating.getRoleLabel(cRole, true)}</strong><br><button id="btnAccBcCounter" class="primary sm-btn" style="margin-top:8px;">${FGM.L('btnAcceptCounter')}</button>`;
        document.getElementById('btnBcSubmit').textContent = this.getOfferSubmitLabel(res, 'btnSignPlayer');
        document.getElementById('btnAccBcCounter').onclick = () => {
          if (userClub.budget < agreedFee) {
            FGM.Utils.showToast(FGM.L('errNoBudget'), '');
            return;
          }
          completeBuyDeal(res.counterYears, res.counterWage, cRole);
          FGM.Audio.cash(); FGM.Career.save(); modal.classList.add('hidden');
          FGM.Utils.showToast(FGM.L('toastTransferDone'), FGM.L('toastTransferSub', { player: player.name, club: userClub.name }));
          FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
        };
      };
      if (pend) showCounter(pend);

      document.getElementById('btnBcCancel').onclick = () => modal.classList.add('hidden');
      document.getElementById('btnBcSubmit').onclick = () => {
        if (userClub.budget < agreedFee) {
          modal.classList.add('hidden');
          FGM.Utils.showToast(FGM.L('errNoBudget'), '');
          return;
        }
        const yrs = Number(document.getElementById('bcYears').value), w = this.euroInputToM('bcWage'), role = getRole();
        const res = FGM.Transfer.evaluatePlayerBuyContract(userClub, player, yrs, w, s, role);
        FGM.Career.save();
        if (res.ok) {
          completeBuyDeal(res.years, res.wage, res.status);
          FGM.Audio.cash(); FGM.Career.save(); modal.classList.add('hidden');
          FGM.Utils.showToast(FGM.L('toastTransferDone'), FGM.L('toastTransferSub', { player: player.name, club: userClub.name }));
          FGM.UI.Hub.refreshHeaderAndTopBar(); this.render(); return;
        }
        if (res.counter) { showCounter(res); return; }
        modal.classList.add('hidden'); FGM.Utils.showToast(FGM.L('toastNegFailed'), res.reason); this.render();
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
      const initBuyEuro = Math.round((clubPend ? clubPend.counterFee : ask) * 1000000);
      const initLoanPol = FGM.Transfer.getLoanPolicy(seller, player, s, 0, 100, userClub);
      const initLoanEuro = Math.round((loanPend ? loanPend.counterFee : (initLoanPol.requiresFee ? (initLoanPol.suggestedFee || 0.15) : 0)) * 1000000);
      const initLoanWagePct = loanPend ? loanPend.counterWagePct : (initLoanPol.stance === 'DEVELOPMENT' ? 50 : 100);
      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');
      const swapOpts = FGM.Rating.getClubPlayers(userClub, s.players).filter(x => !x.loanFromClubId).map(x => `<option value="${x.id}">${x.name} (${x.pos}, OVR ${x.ovr}, ${fmtMoney(FGM.Rating.calcMarketValue(x))})</option>`).join('');

      body.innerHTML = `
        <h2>${FGM.L('negotiateTitle')}</h2>
        <div class="neg-box"><strong>${player.name}</strong> (${player.pos}, ${player.age} ${FGM.L('ageWord')}, OVR <strong style="color:var(--gold);">${player.ovr}</strong>)<br>${FGM.L('lblClub')}: <strong>${seller.name}</strong> (${FGM.L('repLbl')}: ${seller.reputation}) • ${FGM.L('lblRemaining')}: ${this.getRemainingMonths(player, s)} ${FGM.L('moShort')} • ${FGM.L('tblWage')}: ${fmtWage(pWage)} • ${FGM.L('lblYourBudget')}: <strong>${fmtMoney(userClub.budget)}</strong></div>
        <div class="pill-tabs" id="negTypeTabs" style="margin-bottom:10px;">
          <button class="tab-btn ${initialTab === 'BUY' ? 'active' : ''}" data-nt="BUY">${FGM.L('buyTab')}</button>
          <button class="tab-btn ${initialTab === 'LOAN' ? 'active' : ''}" data-nt="LOAN">${FGM.L('loanTab')}</button>
          <button class="tab-btn ${initialTab === 'SWAP' ? 'active' : ''}" data-nt="SWAP">${FGM.L('swapTab')}</button>
        </div>
        <div id="negBuyPane" class="${initialTab !== 'BUY' ? 'hidden' : ''}">
          <small style="color:#7dd3fc;display:block;margin-bottom:6px;">${FGM.L('buyStep1Hint')}</small>
          <label style="font-size:0.8rem;">${FGM.L('offerPrice')} (€) (${FGM.L('lblClubAsk')}: ~${fmtMoney(ask)})</label>
          <input type="text" inputmode="numeric" id="negBuyAmount" value="${initBuyEuro}" style="width:100%;margin-top:4px;margin-bottom:8px;font-weight:800;" />
          <div id="negBuyChanceBox" class="neg-box"></div><div id="negBuyCounterBox" class="counter-box ${clubPend ? '' : 'hidden'}"></div>
        </div>
        <div id="negLoanPane" class="${initialTab !== 'LOAN' ? 'hidden' : ''}">
          <div style="margin-bottom:10px;">
            <label style="font-size:0.8rem;color:var(--gold);font-weight:800;">${FGM.L('lblLoanDuration')}</label>
            <select id="negLoanDuration" style="width:100%;margin-top:4px;">
              <option value="6">${FGM.L('loanDur6Mo')}</option>
              <option value="12" selected>${FGM.L('loanDur1Yr')}</option>
            </select>
          </div>
          <label style="font-size:0.8rem;">${FGM.L('lblLoanFeeInput')} (€)</label>
          <input type="text" inputmode="numeric" id="negLoanAmount" value="${initLoanEuro}" style="width:100%;margin-top:4px;margin-bottom:10px;font-weight:800;" />
          <div style="margin-bottom:10px;"><div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:800;"><span>${FGM.L('lblWageCoverPct')}</span><strong id="negLoanWagePctLbl" style="color:var(--gold);">%${initLoanWagePct} (${fmtWage(pWage * (initLoanWagePct / 100))})</strong></div>
            <input type="range" id="negLoanWageSlider" min="0" max="100" step="5" value="${initLoanWagePct}" style="width:100%;margin-top:5px;" /></div>
          <div id="negLoanPolicyBox" class="neg-box"></div><div id="negLoanCounterBox" class="counter-box ${loanPend ? '' : 'hidden'}"></div>
        </div>
        <div id="negSwapPane" class="${initialTab !== 'SWAP' ? 'hidden' : ''}"><label style="font-size:0.8rem;">${FGM.L('swapPlayer')}</label><select id="negSwapSelect" style="width:100%;margin-top:5px;margin-bottom:8px;">${swapOpts}</select><label style="font-size:0.8rem;">${FGM.L('lblPlusCash')} (€)</label><input type="text" inputmode="numeric" id="negSwapCash" value="0" style="width:100%;margin-top:5px;margin-bottom:8px;font-weight:800;" /><div id="negSwapChanceBox" class="neg-box"></div></div>
        <div id="negFeedback" style="margin-top:10px;font-size:0.83rem;font-weight:800;color:#fca5a5;"></div>
        <div class="modal-actions"><button id="btnNegCancel">${FGM.L('cancel')}</button><button id="btnNegSubmit" class="success">${((initialTab === 'BUY' && clubPend) || (initialTab === 'LOAN' && loanPend)) ? FGM.L('btnSecondOffer') : FGM.L('sendOffer')}</button></div>`;

      modal.classList.remove('hidden');

      const updSwapChance = () => {
        const boxEl = document.getElementById('negSwapChanceBox');
        if (!boxEl) return;
        const sp = s.players[document.getElementById('negSwapSelect').value];
        const cash = this.euroInputToM('negSwapCash');
        if (!sp) { boxEl.innerHTML = ''; return; }
        const ev = FGM.Transfer.calcSwapAcceptanceChance(userClub, seller, player, sp, cash, s);
        const col = ev.chance >= 75 ? '#4ade80' : (ev.chance >= 40 ? '#facc15' : '#f87171');
        boxEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:900;margin-bottom:4px;"><span>${FGM.L('lblSwapChance')}</span><span style="color:${col};">%${ev.chance}</span></div>
          <div class="hold-bar-bg"><div style="width:${ev.chance}%;height:100%;background:${col};transition:width 0.15s;"></div></div>
          ${ev.reason ? `<small style="color:${ev.chance >= 40 ? '#7dd3fc' : '#fca5a5'};display:block;margin-top:5px;font-weight:700;">${ev.reason}</small>` : ''}`;
      };
      document.getElementById('negSwapSelect').onchange = updSwapChance;
      this.bindDotEuroInput('negSwapCash', updSwapChance);
      updSwapChance();

      const updBuyFee = () => {
        const amt = Math.max(0.01, this.euroInputToM('negBuyAmount'));
        const ev = FGM.Transfer.calcClubSellFeeChance(userClub, seller, player, amt, s);
        const col = ev.chance >= 75 ? '#4ade80' : (ev.chance >= 40 ? '#facc15' : '#f87171');
        document.getElementById('negBuyChanceBox').innerHTML = `
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:900;margin-bottom:4px;"><span>${FGM.L('lblClubAcceptChance')}</span><span style="color:${col};">%${ev.chance}</span></div>
          <div class="hold-bar-bg"><div style="width:${ev.chance}%;height:100%;background:${col};transition:width 0.15s;"></div></div>
          ${ev.reason ? `<small style="color:#fca5a5;display:block;margin-top:4px;">${ev.reason}</small>` : ''}`;
      };
      this.bindDotEuroInput('negBuyAmount', updBuyFee);
      updBuyFee();

      const showClubBuyCounter = ev => {
        const cb = document.getElementById('negBuyCounterBox'); cb.classList.remove('hidden');
        cb.innerHTML = `<strong>💬 ${ev.reason}</strong><br>${FGM.L('lblClubDemand')}: <strong>${fmtMoney(ev.counterFee)}</strong><br><button id="btnAccClubFee" class="primary sm-btn" style="margin-top:8px;">${FGM.L('btnAcceptFeeNext', { fee: fmtMoney(ev.counterFee) })}</button>`;
        document.getElementById('btnNegSubmit').textContent = FGM.L('btnSecondOffer');
        document.getElementById('btnAccClubFee').onclick = () => {
          if (userClub.budget < ev.counterFee) { document.getElementById('negFeedback').textContent = FGM.L('errNoBudget'); return; }
          player.clubNegPending = null; player.clubNegAgreed = { week: s.week, fee: ev.counterFee };
          FGM.Career.save(); this.openBuyContractModal(player, ev.counterFee);
        };
      };
      if (clubPend) showClubBuyCounter(clubPend);

      const updLoanPolicy = () => {
        const dur = Number(document.getElementById('negLoanDuration').value) || 12;
        const fee = this.euroInputToM('negLoanAmount');
        const wagePct = Number(document.getElementById('negLoanWageSlider').value);
        const periodWageCost = +(pWage * (wagePct / 100)).toFixed(4);
        const totalPeriodOrYear = dur === 6 ? +(fee + periodWageCost).toFixed(4) : +(fee + periodWageCost * 2).toFixed(4);
        document.getElementById('negLoanWagePctLbl').textContent = `%${wagePct} (${fmtWage(periodWageCost)})`;
        const pol = FGM.Transfer.getLoanPolicy(seller, player, s, fee, wagePct, userClub, dur);
        const col = pol.chance >= 65 ? '#4ade80' : (pol.chance >= 30 ? '#facc15' : '#f87171');
        const costDetail = dur === 6
          ? `${FGM.L('lblTotalPeriodCost')}: <strong>${fmtMoney(fee + periodWageCost)}</strong> (${FGM.L('loanShort6MoTag')})`
          : `${FGM.L('lblTotalPeriodCost')}: <strong>${fmtMoney(fee + periodWageCost)}</strong> (1 Yıl Toplam: ~${fmtMoney(totalPeriodOrYear)})`;
        document.getElementById('negLoanPolicyBox').innerHTML = `
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:900;margin-bottom:4px;"><span>${FGM.L('lblLoanChance')}</span><span style="color:${col};">%${pol.chance}</span></div>
          <div class="hold-bar-bg"><div style="width:${pol.chance}%;height:100%;background:${col};transition:width 0.15s;"></div></div>
          <small style="color:${col};display:block;margin-top:6px;font-weight:800;">${pol.msg}</small>
          <small style="color:var(--silver);display:block;margin-top:4px;">${costDetail}</small>`;
      };
      document.getElementById('negLoanDuration').onchange = updLoanPolicy;
      this.bindDotEuroInput('negLoanAmount', updLoanPolicy);
      document.getElementById('negLoanWageSlider').oninput = updLoanPolicy;
      updLoanPolicy();

      const showLoanCounter = ev => {
        const dur = Number(document.getElementById('negLoanDuration').value) || 12;
        const cb = document.getElementById('negLoanCounterBox'); cb.classList.remove('hidden');
        const cCost = +(ev.counterFee + pWage * (ev.counterWagePct / 100)).toFixed(4);
        cb.innerHTML = `<strong>💬 ${ev.reason}</strong><br>${FGM.L('lblCounterOffer')}: <strong>${FGM.L('lblFeeWord')} ${fmtMoney(ev.counterFee)}</strong> + <strong>%${ev.counterWagePct} ${FGM.L('tblWage')}</strong> (${FGM.L('totalWord')}: ${fmtMoney(cCost)})<br><button id="btnAccLoanCounter" class="primary sm-btn" style="margin-top:8px;">${FGM.L('btnAcceptCounter')}</button>`;
        document.getElementById('btnNegSubmit').textContent = FGM.L('btnSecondOffer');
        document.getElementById('btnAccLoanCounter').onclick = () => {
          if (userClub.budget < cCost) { document.getElementById('negFeedback').textContent = FGM.L('errNoBudget'); return; }
          FGM.Transfer.executeLoan(userClub, seller, player, ev.counterFee, s, ev.counterWagePct, dur);
          FGM.Audio.cash(); FGM.Career.save(); modal.classList.add('hidden');
          FGM.Utils.showToast(FGM.L('toastLoanDone'), `${player.name} (%${ev.counterWagePct} ${FGM.L('tblWage')})`);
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
          document.getElementById('btnNegSubmit').textContent = hasPend ? FGM.L('btnSecondOffer') : FGM.L('sendOffer');
        };
      });

      document.getElementById('btnNegCancel').onclick = () => modal.classList.add('hidden');
            document.getElementById('btnNegSubmit').onclick = () => {
        const fb = document.getElementById('negFeedback');
        if (curType === 'BUY') {
          const amt = Math.max(0.01, this.euroInputToM('negBuyAmount'));
          const ev = FGM.Transfer.calcClubSellFeeChance(userClub, seller, player, amt, s);
          if (ev.flatReject) { fb.textContent = ev.reason; return; }
          FGM.Transfer.submitOutgoingOffer(userClub, seller, player, { type: 'BUY', fee: amt }, s);
          FGM.Career.save(); modal.classList.add('hidden');
          FGM.Utils.showToast(FGM.L('toastOfferSentWeek'), FGM.L('toastOfferSentWeekSub', { club: seller.short, player: player.name }));
          FGM.UI.Hub.refreshHeaderAndTopBar(); this.render(); return;
        }
        if (curType === 'LOAN') {
          const dur = Number(document.getElementById('negLoanDuration').value) || 12;
          const fee = this.euroInputToM('negLoanAmount');
          const wagePct = Number(document.getElementById('negLoanWageSlider').value);
          const pol = FGM.Transfer.getLoanPolicy(seller, player, s, fee, wagePct, userClub, dur);
          if (pol.flatReject) { fb.textContent = pol.msg; return; }
          FGM.Transfer.submitOutgoingOffer(userClub, seller, player, { type: 'LOAN', fee, wagePct, loanMonths: dur }, s);
          FGM.Career.save(); modal.classList.add('hidden');
          FGM.Utils.showToast(FGM.L('toastOfferSentWeek'), FGM.L('toastOfferSentWeekSub', { club: seller.short, player: player.name }));
          FGM.UI.Hub.refreshHeaderAndTopBar(); this.render(); return;
        }
        const sp = s.players[document.getElementById('negSwapSelect').value], cash = this.euroInputToM('negSwapCash');
        if (!sp) return;
        const ev = FGM.Transfer.calcSwapAcceptanceChance(userClub, seller, player, sp, cash, s);
        if (ev.flatReject) { fb.textContent = ev.reason; return; }
        FGM.Transfer.submitOutgoingOffer(userClub, seller, player, { type: 'SWAP', swapPlayerId: sp.id, cash }, s);
        FGM.Career.save(); modal.classList.add('hidden');
        FGM.Utils.showToast(FGM.L('toastOfferSentWeek'), FGM.L('toastOfferSentWeekSub', { club: seller.short, player: player.name }));
        FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
      };
    }
  };
})(window.FGM);
