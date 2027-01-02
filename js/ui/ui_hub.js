window.FGM = window.FGM || {};
FGM.UI = FGM.UI || {};

(function (FGM) {
  const { fmtMoney, fmtWage } = FGM.Utils;

  FGM.UI.Hub = {
    activeTab: 'overview',
    leagueTab: 'table',
    euroTab: 'cl',
    cupTab: 'bracket',
    clSubTab: 'bracket',
    uefaSubTab: 'bracket',
    compStatCat: 'ALL',
    newsFilter: 'ALL',
    expandedCoeffCid: null,

    show() {
      FGM.MatchEngine.active = false;
      FGM.UI.showView('viewClub');
      document.getElementById('btnSaveCareer').classList.remove('hidden');
      this.refreshHeaderAndTopBar();
      if (!FGM.Career.getUserClub() && FGM.Career.state?.manager?.natTeamId) {
        this.switchTab('national');
      } else {
        this.renderActiveTab();
      }
      if (FGM.Career.state?.board?.sacked) this.openSackedModal();
    },

    buildTurfPreviewSvg(pat) {
      let turf = '';
      if (pat === 'CHECKER') {
        for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) {
          turf += `<rect x="${c * 15}" y="${r * 14}" width="15" height="14" fill="${(r + c) % 2 === 0 ? '#15803d' : '#166534'}"/>`;
        }
      } else if (pat === 'CIRCLE') {
        turf = `<rect width="60" height="84" fill="#166534"/>` +
          [54, 45, 36, 27, 18, 9].map((rad, i) => `<circle cx="30" cy="42" r="${rad}" fill="${i % 2 === 0 ? '#15803d' : '#166534'}"/>`).join('');
      } else if (pat === 'DIAG') {
        const cid = `td_${pat}_${Math.random().toString(36).slice(2, 6)}`;
        let lines = '';
        for (let x = -80; x < 120; x += 20) lines += `<rect x="${x}" y="-40" width="10" height="170" fill="#15803d"/>`;
        turf = `<defs><clipPath id="${cid}"><rect width="60" height="84"/></clipPath></defs><rect width="60" height="84" fill="#166534"/><g clip-path="url(#${cid})"><g transform="translate(30,42) rotate(-45) translate(-30,-42)">${lines}</g></g>`;
      } else if (pat === 'STRIPE_V_SOFT') {
        for (let i = 0; i < 6; i++) turf += `<rect x="${i * 10}" y="0" width="10" height="84" fill="${i % 2 === 0 ? '#15803d' : '#167439'}"/>`;
       } else if (pat === 'DIAMOND') {
        const cid = `td_${pat}_${Math.random().toString(36).slice(2, 6)}`;
        let lines = '';
        for (let x = -80; x < 120; x += 20) {
          lines += `<rect x="${x}" y="-40" width="10" height="170" fill="rgba(21,128,61,0.55)"/>`;
        }
        turf = `<defs><clipPath id="${cid}"><rect width="60" height="84"/></clipPath></defs>
          <rect width="60" height="84" fill="#166534"/>
          <g clip-path="url(#${cid})">
            <g transform="translate(30,42) rotate(-45) translate(-30,-42)">${lines}</g>
            <g transform="translate(30,42) rotate(45) translate(-30,-42)">${lines}</g>
          </g>`;
      } else if (pat === 'CHEVRON') {
        let chev = '';
        for (let y = -14; y < 98; y += 14) {
          chev += `<polygon points="0,${y} 30,${y + 10} 60,${y} 60,${y + 7} 30,${y + 17} 0,${y + 7}" fill="#15803d"/>`;
        }
        turf = `<rect width="60" height="84" fill="#166534"/>${chev}`;
      } else if (pat === 'ZEBRA_BOLD') {
        for (let i = 0; i < 6; i++) turf += `<rect x="${i * 10}" y="0" width="10" height="84" fill="${i % 2 === 0 ? '#16a34a' : '#14532d'}"/>`;
      } else if (pat === 'BORDER_FRAME') {
        turf = `<rect width="60" height="84" fill="#166534"/>
          <rect x="6" y="7" width="48" height="70" fill="#15803d"/>
          <rect x="12" y="14" width="36" height="56" fill="#166534"/>
          <rect x="18" y="21" width="24" height="42" fill="#15803d"/>`;
      } else if (pat === 'SUNBURST') {
        const cid = `td_${pat}_${Math.random().toString(36).slice(2, 6)}`;
        let rays = '';
        for (let a = 0; a < 360; a += 30) {
          rays += `<polygon points="30,42 30,-30 55,-30" fill="#15803d" transform="rotate(${a} 30 42)"/>`;
        }
        turf = `<defs><clipPath id="${cid}"><rect width="60" height="84"/></clipPath></defs>
          <rect width="60" height="84" fill="#166534"/><g clip-path="url(#${cid})">${rays}</g>`;
      } else if (pat === 'PLAIN_VELVET') {
        turf = `<rect width="60" height="84" fill="#15803d"/>`;
	  } else {
        for (let i = 0; i < 8; i++) turf += `<rect x="0" y="${i * 10.5}" width="60" height="10.5" fill="${i % 2 === 0 ? '#15803d' : '#166534'}"/>`;
      }
      return `<svg viewBox="0 0 60 84" style="width:100%;height:auto;aspect-ratio:60/84;display:block;border-radius:4px;">
        ${turf}
        <rect x="2" y="3" width="56" height="78" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="1.4"/>
        <line x1="2" y1="42" x2="58" y2="42" stroke="rgba(255,255,255,0.75)" stroke-width="1.2"/>
        <circle cx="30" cy="42" r="8" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="1.2"/>
        <rect x="16" y="3" width="28" height="12" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="1.2"/>
        <rect x="16" y="69" width="28" height="12" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="1.2"/>
      </svg>`;
    },

    openTurfModal(forNextSeason = false) {
      const s = FGM.Career.state, club = FGM.Career.getUserClub();
      if (!club) return;
      const turfKeys = [
        'STRIPE_H', 'CHECKER', 'CIRCLE', 'DIAG', 'STRIPE_V_SOFT',
        'DIAMOND', 'CHEVRON', 'ZEBRA_BOLD', 'BORDER_FRAME', 'SUNBURST', 'PLAIN_VELVET'
      ];
      let pickedTurf = (forNextSeason && s.nextUserTurfPattern) ? s.nextUserTurfPattern : (club.turfPattern || 'STRIPE_H');
      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');

      body.innerHTML = `
        <h2>${forNextSeason ? FGM.L('turfModalNextTitle') : FGM.L('turfModalCurTitle')}</h2>
        ${forNextSeason ? `<p style="font-size:0.8rem;color:var(--silver);margin-top:0;">${FGM.L('turfModalNextDesc')}</p>` : ''}
        <div id="turfModalGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(86px,1fr));gap:10px;margin:12px 0;">
          ${turfKeys.map(k => `
            <button type="button" class="turf-pick-btn" data-turf="${k}" style="padding:6px;border-radius:8px;background:rgba(4,11,18,0.85);border:2px solid ${pickedTurf === k ? 'var(--gold)' : 'var(--border)'};box-shadow:${pickedTurf === k ? '0 0 12px rgba(245,197,24,0.4)' : 'none'};">
              ${this.buildTurfPreviewSvg(k)}
            </button>`).join('')}
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:0.83rem;color:var(--silver);margin-top:10px;cursor:pointer;">
          <input type="checkbox" id="chkRememberTurfModal" ${s.turfRemember ? 'checked' : ''} /> ${FGM.L('turfRememberChk')}
        </label>
        <div class="modal-actions">
          <button id="btnCancelTurfModal">${FGM.L('cancel')}</button>
          <button id="btnConfirmTurfModal" class="success">${FGM.L('turfConfirmBtn')}</button>
        </div>`;
      modal.classList.remove('hidden');

      body.querySelectorAll('#turfModalGrid .turf-pick-btn').forEach(btn => {
        btn.onclick = () => {
          pickedTurf = btn.dataset.turf;
          body.querySelectorAll('#turfModalGrid .turf-pick-btn').forEach(b => {
            const on = b.dataset.turf === pickedTurf;
            b.style.borderColor = on ? 'var(--gold)' : 'var(--border)';
            b.style.boxShadow = on ? '0 0 12px rgba(245,197,24,0.4)' : 'none';
          });
        };
      });
      document.getElementById('btnCancelTurfModal').onclick = () => modal.classList.add('hidden');
      document.getElementById('btnConfirmTurfModal').onclick = () => {
        s.turfRemember = document.getElementById('chkRememberTurfModal').checked;
        if (forNextSeason) {
          s.nextUserTurfPattern = pickedTurf;
          FGM.Career.save();
          modal.classList.add('hidden');
          FGM.Utils.showToast(FGM.L('toastTurfNextTitle'), FGM.L('toastTurfNextSub'));
          this.renderBoardTab();
        } else {
          club.turfPattern = pickedTurf;
          s.userTurfSelectedSeason = s.season;
          FGM.Career.save();
          modal.classList.add('hidden');
          FGM.Utils.showToast(FGM.L('toastTurfCurTitle'), FGM.L('toastTurfCurSub'));
          this.renderOverview();
        }
      };
    },
	
    openCalendarSimModal() {
      const s = FGM.Career.state;
      const slots = FGM.Career.getCalendarFutureSlots();
      if (!slots.length || s.seasonFinished) return;

      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');
      const minIso = slots[0].isoStr;
      const maxIso = slots[slots.length - 1].isoStr;
      const defaultTargetWeek = slots[Math.min(3, slots.length - 1)].week;

      body.innerHTML = `
        <h2>${FGM.L('calSimModalTitle')}</h2>
        <p style="font-size:0.83rem;color:var(--silver);margin-top:0;">${FGM.L('calSimModalDesc')}</p>
        <div class="neg-box" style="margin-bottom:10px;">
          <label style="display:block;font-size:0.8rem;color:var(--gold);margin-bottom:6px;font-weight:800;">${FGM.L('calSimDateLbl', { min: slots[0].dateStr, max: slots[slots.length - 1].dateStr })}</label>
          <input type="date" id="calSimDateInput" min="${minIso}" max="${maxIso}" value="${slots[Math.min(3, slots.length - 1)].isoStr}" style="width:100%;margin-bottom:10px;" />

          <label style="display:block;font-size:0.8rem;color:var(--gold);margin-bottom:6px;font-weight:800;">${FGM.L('calSimWeekLbl')}</label>
          <select id="calSimWeekSelect" style="width:100%;">
            ${slots.map(sl => `<option value="${sl.week}" ${sl.week === defaultTargetWeek ? 'selected' : ''}>${sl.dateStr} (${FGM.L('weekWord')} ${sl.week}) — ${sl.matchDesc}</option>`).join('')}
          </select>

          <label style="display:flex;align-items:center;gap:8px;font-size:0.82rem;color:var(--silver);margin-top:10px;cursor:pointer;">
            <input type="checkbox" id="chkCalAutoRotate" checked /> ${FGM.L('calSimAutoRotate')}
          </label>
        </div>
        <div class="modal-actions">
          <button id="btnCancelCalSim">${FGM.L('cancel')}</button>
          <button id="btnStartCalSim" class="success">${FGM.L('btnStartCalSim')}</button>
        </div>`;
      modal.classList.remove('hidden');

      const dateInp = document.getElementById('calSimDateInput');
      const weekSel = document.getElementById('calSimWeekSelect');

      dateInp.onchange = () => {
        const picked = dateInp.value;
        if (!picked) return;
        const found = slots.find(sl => sl.isoStr >= picked) || slots[slots.length - 1];
        if (found) weekSel.value = String(found.week);
      };

      weekSel.onchange = () => {
        const w = Number(weekSel.value);
        const found = slots.find(sl => sl.week === w);
        if (found) dateInp.value = found.isoStr;
      };

      document.getElementById('btnCancelCalSim').onclick = () => modal.classList.add('hidden');
      document.getElementById('btnStartCalSim').onclick = () => {
        const targetW = Number(weekSel.value);
        const autoRot = document.getElementById('chkCalAutoRotate').checked;
        modal.classList.add('hidden');
        const summary = FGM.Career.simulateUntilWeek(targetW, autoRot);
        this.refreshHeaderAndTopBar();
        this.renderActiveTab();
        if (summary) this.openSimSummaryModal(summary);
      };
    },

    openSimSummaryModal(sum) {
      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');
      const matchRows = sum.matches.length
        ? sum.matches.map(m => {
            const win = m.uG > m.oG, draw = m.uG === m.oG;
            const col = win ? '#86efac' : (draw ? '#fde047' : '#fca5a5');
            return `<div class="finance-log-row"><span>${FGM.L('weekWord')} ${m.week}: ${m.isHome ? FGM.L('homeShort') : FGM.L('awayShort')} <strong>${m.oppName}</strong></span><strong style="color:${col};">${m.uG} - ${m.oG} ${m.note ? `(${m.note})` : ''}</strong></div>`;
          }).join('')
        : `<span style="color:var(--muted);font-size:0.82rem;">${FGM.L('simNoMatches')}</span>`;

      const listHtml = (arr, emptyTxt, color) => arr.length
        ? arr.map(x => `<div style="color:${color};font-size:0.82rem;padding:2px 0;">• ${x}</div>`).join('')
        : `<span style="color:var(--muted);font-size:0.8rem;">${emptyTxt}</span>`;

      const progItems = (sum.progressed || []).filter(x => x.delta !== 0);
      const progBoxHtml = progItems.length ? `
        <div class="neg-box" style="border-color:#4ade80;margin-bottom:10px;">
          <strong style="color:#86efac;display:block;margin-bottom:6px;">${FGM.L('simProgTitle', { n: progItems.length })}</strong>
          <div style="display:flex;flex-wrap:wrap;gap:6px;font-size:0.82rem;">
            ${progItems.map(x => {
              const col = x.delta > 0 ? '#4ade80' : '#f87171';
              const arrow = x.delta > 0 ? '▲' : '▼';
              return `<span style="background:rgba(4,11,18,0.75);border:1px solid var(--border);padding:3px 8px;border-radius:5px;">
                <strong>${x.name}</strong> (${x.pos}) <strong style="color:var(--gold);">${x.ovr}</strong> <strong style="color:${col};">${arrow} ${Math.abs(x.delta)}</strong>
              </span>`;
            }).join('')}
          </div>
        </div>` : '';

      body.innerHTML = `
        <h2>${FGM.L('simSummaryTitle', { w: sum.weeksSimulated })}</h2>
        ${sum.stoppedReason ? `<div class="neg-box" style="border-color:var(--gold);font-weight:800;">ℹ️ ${sum.stoppedReason}</div>` : ''}
        <div class="neg-box">
          <strong style="color:var(--gold);display:block;margin-bottom:6px;">${FGM.L('simMatchesTitle', { n: sum.matches.length })}</strong>
          <div class="finance-log" style="max-height:140px;">${matchRows}</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">
          <div class="neg-box" style="margin-bottom:10px;">
          <strong style="color:#fca5a5;display:block;margin-bottom:4px;">${FGM.L('simInjuriesTitle', { n: sum.injuries.length })}</strong>
          ${listHtml(sum.injuries, FGM.L('simNoInjuries'), '#fca5a5')}
        </div>

        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">
          <div class="neg-box" style="margin:0;">
            <strong style="color:#38bdf8;display:block;margin-bottom:4px;">${FGM.L('simRaisesTitle', { n: sum.raiseRequests.length })}</strong>
            ${listHtml(sum.raiseRequests, FGM.L('simNoRaises'), '#7dd3fc')}
          </div>
          <div class="neg-box" style="margin:0;">
            <strong style="color:#f87171;display:block;margin-bottom:4px;">${FGM.L('simTransfersTitle', { n: sum.transferRequests.length })}</strong>
            ${listHtml(sum.transferRequests, FGM.L('simNoTransfers'), '#fca5a5')}
          </div>
        </div>
        ${progBoxHtml}
        ${sum.offersCount > 0 ? `<div class="neg-box" style="border-color:#4ade80;color:#86efac;font-weight:700;">${FGM.L('simOffersBanner', { n: sum.offersCount })}</div>` : ''}
        <div class="modal-actions"><button id="btnCloseSimSummary" class="primary">${FGM.L('btnClose')}</button></div>`;
      modal.classList.remove('hidden');
      document.getElementById('btnCloseSimSummary').onclick = () => {
        modal.classList.add('hidden');
        if (FGM.Career.state?.board?.sacked) this.openSackedModal();
      };
    },

    switchTab(tabName) {
      this.activeTab = tabName;
      const inspEl = document.getElementById('tabClubInspect');
      if (inspEl) inspEl.classList.add('hidden');	  
      if (tabName === 'leagues') {
        const sel = document.getElementById('viewLeagueSelect');
        const gSel = document.getElementById('viewLeagueGroupSelect');
        const uc = FGM.Career.getUserClub();
        if (sel && uc) {
          const uActive = FGM.Career.getClubActiveLeagueId(uc);
          const uMeta = FGM.Career.getLeagueMeta(uActive) || FGM.Registry.getLeague(uc.leagueId);
          if (uMeta) {
            sel.value = `${uMeta.countryId}::${uMeta.tier}`;
            if (gSel) gSel.value = uActive;
          }
        }
      }
      document.querySelectorAll('#hubNavTabs .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
	  ['overview', 'squad', 'transfer', 'finances', 'leagues', 'cup', 'euro', 'coeff', 'board', 'museum', 'national', 'manager','news'].forEach(t => {
        const id = 'tab' + t.charAt(0).toUpperCase() + t.slice(1);
        document.getElementById(id).classList.toggle('hidden', t !== tabName);
      });
      this.renderActiveTab();
    },
	
    refreshHeaderAndTopBar() {
      const s = FGM.Career.state, club = FGM.Career.getUserClub();
      const mgr = s?.manager || {};
      const mOffers = mgr.jobOffers || [];
      const mgrTabBtn = document.getElementById('tabBtnManager');
      if (mgrTabBtn) mgrTabBtn.textContent = FGM.L('tabManager') + (mOffers.length > 0 ? ` (${mOffers.length})` : '');

      const n1Name = FGM.Career.getNationName(mgr.nat1);
      const n2Id = Number(mgr.nat2) || 0;
      const n2Name = n2Id ? FGM.Career.getNationName(n2Id) : '';
      const r1 = mgr.localReps?.[mgr.nat1] ?? 30;
      const r2 = n2Id ? (mgr.localReps?.[n2Id] ?? 20) : 0;
      const natTask = mgr.natTeamId ? `🌍 ${FGM.Career.getNationName(mgr.natTeamId)}` : FGM.L('natNoJob');
      const mgrStripHtml = `
        <div style="width:100%;margin-top:8px;padding-top:7px;border-top:1px solid rgba(255,255,255,0.08);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:0.78rem;color:var(--silver);">
          <span>👔 <strong style="color:#fff;">${mgr.name || 'Manager'}</strong> • ${natTask}</span>
          <span>
            ${FGM.L('localRepCountry', { country: n1Name })}: <strong style="color:#86efac;">${r1}</strong>
            ${n2Id ? ` • ${FGM.L('localRepCountry', { country: n2Name })}: <strong style="color:#7dd3fc;">${r2}</strong>` : ''}
            • ${FGM.L('mgrGlobalRepLbl')}: <strong style="color:var(--gold);">${mgr.globalRep ?? 10}</strong>
          </span>
        </div>`;

      if (!club) {
        const nid = Number(mgr.natTeamId) || 0;
        const meta = nid && FGM.National ? FGM.National.getNationMeta(nid) : null;
        const natName = nid ? FGM.Career.getNationName(nid) : (mgr.name || 'Manager');
        const natOvr = (nid && FGM.National) ? FGM.National.calcNationalRating(nid, s) : '-';
        const dateStr = FGM.Career.getWeekDateLabel(s);
        const globRep = mgr.globalRep ?? 10;

        document.getElementById('hdrClubStatus').classList.remove('hidden');
        document.getElementById('btnSaveCareer').classList.remove('hidden');
        document.getElementById('hdrClubCrest').innerHTML = meta ? FGM.SVG.flag(meta.iso) : '👔';
        document.getElementById('hdrClubName').textContent = meta ? meta.iso : (mgr.name || 'Manager');
        document.getElementById('hdrOvrPill').textContent = `OVR ${natOvr}`;
        document.getElementById('hdrBudgetPill').textContent = `REP ${globRep}`;
        document.getElementById('hdrWeekPill').textContent = `${dateStr} • ${FGM.L('weekWord')} ${Math.min(s.week, s.calendar.length)}/${s.calendar.length}`;

        const topBar = document.getElementById('clubTopBar');
        if (topBar) {
          const subLine = nid
            ? `${meta ? meta.conf : ''} • 📅 <strong>${dateStr}</strong> (${s.yearLabel}) • ${s.national?.tourneyType === 'EURO' ? FGM.L('euroChampName') : FGM.L('worldCupName')} ${s.national?.tourneyYear || 2002}`
            : `${FGM.L('unemployedStatusTitle')} • 📅 <strong>${dateStr}</strong> (${s.yearLabel})`;

          topBar.innerHTML = `
            <div class="ctb-left">${meta ? FGM.SVG.flag(meta.iso) : '<span style="font-size:1.8rem;">👔</span>'}<div>
              <div class="ctb-title">${natName}</div>
              <div class="ctb-sub">${subLine}</div>
            </div></div>
            <div class="ctb-pills">
              <div class="ctb-pill"><span>OVR</span><strong>${natOvr}</strong></div>
              <div class="ctb-pill"><span>${FGM.L('localRepCountry', { country: n1Name })}</span><strong style="color:#86efac;">${r1}</strong></div>
              ${n2Id ? `<div class="ctb-pill"><span>${FGM.L('localRepCountry', { country: n2Name })}</span><strong style="color:#7dd3fc;">${r2}</strong></div>` : ''}
              <div class="ctb-pill"><span>${FGM.L('mgrGlobalRepLbl')}</span><strong style="color:var(--gold);">${globRep}</strong></div>
            </div>${nid ? mgrStripHtml : ''}`;
        }

        const debtEl = document.getElementById('debtLockBanner');
        if (debtEl) debtEl.classList.add('hidden');

        ['tabBtnSquad', 'tabBtnTransfer', 'tabBtnFinances', 'tabBtnBoard', 'tabBtnMuseum'].forEach(bid => {
          const el = document.getElementById(bid);
          if (el) el.classList.add('hidden');
        });
        return;
      }

      // Kulüp varsa gizlenen sekmeleri geri aç
      ['tabBtnSquad', 'tabBtnTransfer', 'tabBtnFinances', 'tabBtnBoard', 'tabBtnMuseum'].forEach(bid => {
        const el = document.getElementById(bid);
        if (el) el.classList.remove('hidden');
      });

      const ovr = FGM.Rating.calcClubRating(club, s.players), wageBill = FGM.Rating.calcClubWageBill(club, s.players);
      const activeLid = FGM.Career.getClubActiveLeagueId(club);
      const league = FGM.Career.getLeagueMeta(activeLid) || FGM.Registry.getLeague(club.leagueId);
      const win = FGM.Transfer.getWindowStatus(s);
      const winLbl = win === 'SUMMER' ? FGM.L('winSummer') : (win === 'WINTER' ? FGM.L('winWinter') : FGM.L('winClosed'));
      const dateStr = FGM.Career.getWeekDateLabel(s);
      const bosmanStr = FGM.Transfer.isBosmanActive(s) ? ` • ${FGM.L('bosmanActiveShort')}` : '';

      document.getElementById('hdrClubStatus').classList.remove('hidden');
      document.getElementById('hdrClubCrest').innerHTML = FGM.SVG.crest(club, 'sm');
      document.getElementById('hdrClubName').textContent = club.short;
      document.getElementById('hdrOvrPill').textContent = `OVR ${ovr}`;
      const bp = document.getElementById('hdrBudgetPill');
      bp.textContent = fmtMoney(club.budget); bp.classList.toggle('debt', club.budget < 0);
      document.getElementById('hdrWeekPill').textContent = `${dateStr} • ${FGM.L('weekWord')} ${Math.min(s.week, s.calendar.length)}/${s.calendar.length}`;

      const offCount = (s.incomingOffers || []).length;
      document.getElementById('tabBtnTransfer').textContent = FGM.L('tabTransfer') + (offCount > 0 ? ` (${offCount})` : '');
      const nCount = (s.news || []).filter(n => n.week >= s.week - 1 && n.season === s.season).length;
      document.getElementById('tabBtnNews').textContent = FGM.L('tabNews') + (nCount > 0 ? ` (${nCount})` : '');

      document.getElementById('clubTopBar').innerHTML = `
        <div class="ctb-left">${FGM.SVG.crest(club, 'lg')}<div>
          <div class="ctb-title">${club.name}</div>
          <div class="ctb-sub">${FGM.SVG.flag(club.countryId)} ${league ? FGM.T(league.name) : ''} • 📅 <strong>${dateStr}</strong> (${s.yearLabel}) • ${winLbl}${bosmanStr}</div>
        </div></div>
        <div class="ctb-pills">
          <div class="ctb-pill"><span>OVR</span><strong>${ovr}</strong></div>
          <div class="ctb-pill"><span>${FGM.L('repLbl')}</span><strong>${club.reputation}</strong></div>
          <div class="ctb-pill"><span>${FGM.L('budgetLbl')}</span><strong style="color:${club.budget < 0 ? '#fca5a5' : '#86efac'}">${fmtMoney(club.budget)}</strong></div>
          <div class="ctb-pill"><span>${FGM.L('stWageBill')}</span><strong>${fmtMoney(wageBill)}</strong></div>
        </div>${mgrStripHtml}`;

      const debtEl = document.getElementById('debtLockBanner');
      if (club.budget < 0) {
        debtEl.classList.remove('hidden');
        debtEl.innerHTML = `<span>${FGM.L('debtBanner', { amt: fmtMoney(club.budget) })}</span><button id="btnGoSellDebt" class="danger sm-btn">${FGM.L('goTransfer')}</button>`;
        document.getElementById('btnGoSellDebt').onclick = () => { FGM.UI.Transfer.mode = 'SELL'; this.switchTab('transfer'); };
      } else debtEl.classList.add('hidden');
    },

    renderActiveTab() {
      if (this.activeTab === 'overview') this.renderOverview();
      else if (this.activeTab === 'squad') FGM.UI.Squad.render();
      else if (this.activeTab === 'transfer') FGM.UI.Transfer.render();
      else if (this.activeTab === 'finances') this.renderFinances();
      else if (this.activeTab === 'leagues') this.renderLeaguesTab();
      else if (this.activeTab === 'cup') this.renderCupTab();
      else if (this.activeTab === 'euro') this.renderEuroTab();
      else if (this.activeTab === 'coeff') this.renderCoeffTab();
      else if (this.activeTab === 'board') this.renderBoardTab();
      else if (this.activeTab === 'museum') this.renderMuseumTab();
	  else if (this.activeTab === 'national' && FGM.UI.National) FGM.UI.National.render();
	  else if (this.activeTab === 'manager') this.renderManagerTab();
      else if (this.activeTab === 'news') this.renderNewsTab();
    },

    confirmBeforeAdvance(onProceed) {
      const s = FGM.Career.state;
	  if (FGM.National && FGM.National.isSquadDeadlineDue(FGM.Career.state)) {
        this.openNationalDeadlineModal();
        return;
      }
      const offCount = (s.incomingOffers || []).length;
      const acad = s.academyTrial, hasAcad = acad && acad.picksLeft > 0 && acad.candidates && acad.candidates.length > 0;
      if (offCount === 0 && !hasAcad) { onProceed(); return; }

      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');
      body.innerHTML = `
        <h2>${FGM.L('pendingWarnTitle')}</h2>
        <div class="neg-box" style="border-color:var(--gold);">
          ${offCount > 0 ? `${FGM.L('pendingOffersMsg', { n: offCount })}<br>` : ''}
          ${hasAcad ? FGM.L('pendingAcadMsg', { n: acad.candidates.length }) : ''}
        </div>
        <div class="modal-actions">
          ${offCount > 0 ? `<button id="btnWarnGoTransfer" class="primary">${FGM.L('btnGoOffers')}</button>` : ''}
          ${hasAcad ? `<button id="btnWarnGoAcademy" class="primary">${FGM.L('btnGoAcademy')}</button>` : ''}
          <button id="btnWarnProceed" class="success">${FGM.L('btnProceedAnyway')}</button>
        </div>`;
      modal.classList.remove('hidden');

      const goTr = document.getElementById('btnWarnGoTransfer');
      if (goTr) goTr.onclick = () => { modal.classList.add('hidden'); this.switchTab('transfer'); };
      const goAc = document.getElementById('btnWarnGoAcademy');
      if (goAc) goAc.onclick = () => { modal.classList.add('hidden'); this.switchTab('squad'); this.openAcademyModal(); };
      document.getElementById('btnWarnProceed').onclick = () => { modal.classList.add('hidden'); onProceed(); };
    },

    renderOverview() {
	  const schedCard = document.getElementById('clubScheduleBox')?.closest('.card');
      if (schedCard) schedCard.classList.remove('hidden');
      const s = FGM.Career.state, club = FGM.Career.getUserClub(), box = document.getElementById('nextMatchContainer');

      // 1. YAZ TURNUVASI (DÜNYA KUPASI / AVRUPA ŞAMPİYONASI) AKTİFSE
      if (s.national && (s.national.phase === 'FINALS' || s.national.phase === 'DONE') && s.manager?.mode !== 'CLUB_ONLY') {
        const nid = Number(s.manager?.natTeamId) || 0;
        const f = s.national.finals;
        const dateStr = FGM.Career.getWeekDateLabel(s);
        const tourneyTitle = `${s.national.tourneyType === 'EURO' ? FGM.L('euroChampName') : FGM.L('worldCupName')} ${s.national.tourneyYear}`;
        const nextNat = nid && FGM.National ? FGM.National.getUserNextNationalMatch(s) : null;

        // Odak ülke sıralaması: 1) Yönetilen milli takım -> 2) 1. Uyruk -> 3) 2. Uyruk -> 4) Kulüp ülkesi -> 5) Grup A 1. takımı
        const allTourneyNats = new Set();
        Object.values(f?.groups || {}).forEach(arr => arr.forEach(r => allTourneyNats.add(r.natId)));
        let focusNid = allTourneyNats.has(nid) ? nid : 0;
        if (!focusNid) {
          const n1 = Number(s.manager?.nat1) || 0;
          const n2 = Number(s.manager?.nat2) || 0;
          if (allTourneyNats.has(n1)) focusNid = n1;
          else if (allTourneyNats.has(n2)) focusNid = n2;
        }
        if (!focusNid && club && FGM.Career.getNationIdsByCountryCode) {
          const clubNats = FGM.Career.getNationIdsByCountryCode(club.countryId);
          const matchedClubNat = clubNats.find(id => allTourneyNats.has(id));
          if (matchedClubNat) focusNid = matchedClubNat;
        }
        if (!focusNid && f?.groups?.A?.[0]) {
          focusNid = f.groups.A[0].natId;
        }

        if (s.national.phase === 'DONE' || f?.stage === 'DONE') {
          const champId = f?.championId;
          const cm = champId ? FGM.National.getNationMeta(champId) : null;
          box.innerHTML = `
            <div class="stage-label">🏆 ${tourneyTitle} • ${dateStr}</div>
            <div class="neg-box" style="border-color:var(--gold);display:flex;align-items:center;justify-content:center;gap:8px;margin:10px 0;">
              ${cm ? FGM.SVG.flag(cm.iso) : '🏆'} <strong>${FGM.L('championWord')}: ${champId ? FGM.Career.getNationName(champId) : '-'}</strong>
            </div>
            <button id="btnEndTourneyStartSeason" class="primary" style="width:100%;padding:12px;">▶️ ${FGM.L('startNextSeason')}</button>`;
          document.getElementById('btnEndTourneyStartSeason').onclick = () => {
            FGM.Career.finishFinalsAndAdvanceSeason();
            this.refreshHeaderAndTopBar();
            this.renderOverview();
          };
        } else if (nextNat) {
          const hMeta = FGM.National.getNationMeta(nextNat.homeNatId), aMeta = FGM.National.getNationMeta(nextNat.awayNatId);
          box.innerHTML = `
            <div class="stage-label">🏆 ${tourneyTitle} (${FGM.UI.National?.formatFinalsStage(f.stage) || f.stage}) • ${dateStr}</div>
            <div style="font-size:0.75rem;color:var(--silver);margin-bottom:8px;">${nextNat.stadium}</div>
            <div class="versus-row">
              <div class="team-chip">${hMeta ? FGM.SVG.flag(hMeta.iso) : ''}<div class="name">${FGM.Career.getNationName(nextNat.homeNatId)}</div><div class="ovr">OVR ${FGM.National.calcNationalRating(nextNat.homeNatId, s)}</div></div>
              <div style="font-weight:900;color:var(--gold);font-size:1.15rem;">VS</div>
              <div class="team-chip">${aMeta ? FGM.SVG.flag(aMeta.iso) : ''}<div class="name">${FGM.Career.getNationName(nextNat.awayNatId)}</div><div class="ovr">OVR ${FGM.National.calcNationalRating(nextNat.awayNatId, s)}</div></div>
            </div>
            <div class="match-btn-row">
              <button id="btnPlayNextMatch" class="success">${FGM.L('playMatch')}</button>
              <button id="btnSimNextMatch" class="primary">${FGM.L('simMatch')}</button>
            </div>`;
          document.getElementById('btnPlayNextMatch').onclick = () => {
            FGM.Audio.init(); FGM.UI.showView('viewMatch'); FGM.MatchEngine.startMatch(nextNat);
          };
          document.getElementById('btnSimNextMatch').onclick = () => {
            const res = FGM.National.simNationalMatch(nid, nextNat.oppNatId, nextNat.knockout, s);
            FGM.National.advanceFinalsStep(s, { uG: res.sA, oG: res.sB, winnerNatId: res.winnerId, note: res.note });
            FGM.Career.save();
            this.refreshHeaderAndTopBar(); this.renderOverview();
          };
        } else {
          box.innerHTML = `
            <div class="stage-label">🏆 ${tourneyTitle} (${FGM.UI.National?.formatFinalsStage(f.stage) || f.stage}) • ${dateStr}</div>
            <p style="color:var(--silver);font-size:0.85rem;">${FGM.L('noMatchThisWeek')}</p>
            <div class="match-btn-row">
              <button id="btnSimTourneyStep" class="success">⏩ ${FGM.L('natAdvanceTourneyBtn')}</button>
              <button id="btnSimTourneyAll" class="primary">⏩ ${FGM.L('btnOpenCalSim')}</button>
            </div>`;
          document.getElementById('btnSimTourneyStep').onclick = () => {
            FGM.National.advanceFinalsStep(s, null);
            FGM.Career.save();
            this.refreshHeaderAndTopBar(); this.renderOverview();
          };
          document.getElementById('btnSimTourneyAll').onclick = () => {
            let guard = 0;
            while (s.national.phase === 'FINALS' && f.stage !== 'DONE' && guard++ < 12) {
              if (nid && FGM.National.getUserNextNationalMatch(s)) break;
              FGM.National.advanceFinalsStep(s, null);
            }
            FGM.Career.save();
            this.refreshHeaderAndTopBar(); this.renderOverview();
          };
        }

        let grpRows = [], grpTitle = tourneyTitle;
        if (focusNid && f?.groups) {
          for (const gk of Object.keys(f.groups)) {
            if (f.groups[gk].some(r => r.natId === focusNid)) {
              grpRows = f.groups[gk];
              grpTitle = `${tourneyTitle} • ${FGM.L('groupWord')} ${gk}`;
              break;
            }
          }
        }
        const rankIdx = grpRows.findIndex(r => r.natId === focusNid);
        const myRow = rankIdx >= 0 ? grpRows[rankIdx] : { o: 0, g: 0, b: 0, m: 0, gf: 0, ga: 0, pts: 0 };
        const n1Name = FGM.Career.getNationName(s.manager?.nat1);
        const n2Id = Number(s.manager?.nat2) || 0;
        const n2Name = n2Id ? FGM.Career.getNationName(n2Id) : '';

        document.getElementById('clubStatsSummary').innerHTML = `
          <div class="stat-box"><div class="val">${rankIdx >= 0 ? '#' + (rankIdx + 1) : '-'}</div><div class="lbl">${FGM.L('stRank')}</div></div>
          <div class="stat-box"><div class="val">${myRow.pts}</div><div class="lbl">${FGM.L('tblPts')}</div></div>
          <div class="stat-box"><div class="val">${myRow.g}/${myRow.b}/${myRow.m}</div><div class="lbl">${FGM.L('stRecord')}</div></div>
          <div class="stat-box"><div class="val">${focusNid && FGM.National ? FGM.National.calcNationalRating(focusNid, s) : '-'}</div><div class="lbl">OVR</div></div>
          <div class="stat-box"><div class="val" style="color:#86efac;">${s.manager?.localReps?.[s.manager?.nat1] ?? 30}</div><div class="lbl">${FGM.L('localRepCountry', { country: n1Name })}</div></div>
          ${n2Id ? `<div class="stat-box"><div class="val" style="color:#7dd3fc;">${s.manager?.localReps?.[n2Id] ?? 20}</div><div class="lbl">${FGM.L('localRepCountry', { country: n2Name })}</div></div>` : ''}
          <div class="stat-box"><div class="val" style="color:var(--gold);">${s.manager?.globalRep ?? 10}</div><div class="lbl">${FGM.L('mgrGlobalRepLbl')}</div></div>`;

        document.getElementById('lblMiniStandings').textContent = f.stage === 'GROUP' ? grpTitle : `${tourneyTitle} • ${FGM.UI.National?.formatFinalsStage(f.stage) || f.stage}`;
        if (f.stage === 'GROUP' && grpRows.length) {
          document.getElementById('miniStandingsBox').innerHTML = `
            <table><thead><tr><th>${FGM.L('tblTeam')}</th><th>${FGM.L('tblP')}</th><th>${FGM.L('tblW')}</th><th>${FGM.L('tblD')}</th><th>${FGM.L('tblL')}</th><th>${FGM.L('tblGD')}</th><th>${FGM.L('tblPts')}</th></tr></thead><tbody>
              ${grpRows.map((r, i) => {
                const rm = FGM.National.getNationMeta(r.natId);
                return `<tr class="${i < 2 ? 'zone-cl' : ''} ${r.natId === focusNid ? 'player-row' : ''}">
                  <td style="text-align:left;white-space:nowrap;"><span data-inspect-nat="${r.natId}" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">${i + 1}. ${rm ? FGM.SVG.flag(rm.iso) : ''} <strong>${FGM.Career.getNationName(r.natId)}</strong></span></td>
                  <td>${r.o}</td><td>${r.g}</td><td>${r.b}</td><td>${r.m}</td><td>${r.gf - r.ga}</td><td><strong>${r.pts}</strong></td>
                </tr>`;
              }).join('')}
            </tbody></table>`;
        } else {
          const koList = f.stage === 'FINAL' || f.stage === 'DONE' ? (f.final ? [f.final] : []) : (f[f.stage.toLowerCase()] || []);
          document.getElementById('miniStandingsBox').innerHTML = `<div class="ko-grid">${koList.map(m => {
            const ma = FGM.National.getNationMeta(m.a), mb = FGM.National.getNationMeta(m.b);
            return `<div class="ko-card ${(m.a === focusNid || m.b === focusNid) ? 'player-in' : ''}">
              <div class="ko-line ${m.winner === m.a ? 'win' : ''}"><span data-inspect-nat="${m.a}" style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">${ma ? FGM.SVG.flag(ma.iso) : ''} ${FGM.Career.getNationName(m.a)}</span><strong>${m.sA ?? '-'}</strong></div>
              <div class="ko-line ${m.winner === m.b ? 'win' : ''}"><span data-inspect-nat="${m.b}" style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">${mb ? FGM.SVG.flag(mb.iso) : ''} ${FGM.Career.getNationName(m.b)}</span><strong>${m.sB ?? '-'}</strong></div>
            </div>`;
          }).join('')}</div>`;
        }

        const tFix = [];
        if (focusNid && f?.fixtures) {
          Object.keys(f.fixtures).forEach(gk => {
            (f.fixtures[gk] || []).forEach((rnd, rIdx) => {
              const pair = rnd.find(m => m[0] === focusNid || m[1] === focusNid);
              if (pair) {
                const isH = pair[0] === focusNid, oppId = isH ? pair[1] : pair[0];
                const om = FGM.National.getNationMeta(oppId);
                const done = pair[2] !== undefined;
                const sc = done ? `<strong>${isH ? pair[2] : pair[3]} - ${isH ? pair[3] : pair[2]}</strong>` : `OVR ${FGM.National.calcNationalRating(oppId, s)}`;
                tFix.push(`<div class="finance-log-row"><span data-inspect-nat="${oppId}" style="display:inline-flex;align-items:center;gap:5px;white-space:nowrap;cursor:pointer;">${rIdx + 1}. ${om ? FGM.SVG.flag(om.iso) : ''} <strong>${FGM.Career.getNationName(oppId)}</strong></span><span>${sc}</span></div>`);
              }
            });
          });
        }
        ['r16', 'qf', 'sf'].forEach(stK => {
          (f?.[stK] || []).forEach(m => {
            if (m.a === focusNid || m.b === focusNid) {
              const isH = m.a === focusNid, oppId = isH ? m.b : m.a;
              const om = FGM.National.getNationMeta(oppId);
              const sc = m.winner ? `<strong>${isH ? m.sA : m.sB} - ${isH ? m.sB : m.sA}</strong>` : stK.toUpperCase();
              tFix.push(`<div class="finance-log-row"><span data-inspect-nat="${oppId}" style="display:inline-flex;align-items:center;gap:5px;white-space:nowrap;cursor:pointer;">${stK.toUpperCase()}: ${om ? FGM.SVG.flag(om.iso) : ''} <strong>${FGM.Career.getNationName(oppId)}</strong></span><span>${sc}</span></div>`);
            }
          });
        });
        if (f?.final && (f.final.a === focusNid || f.final.b === focusNid)) {
          const isH = f.final.a === focusNid, oppId = isH ? f.final.b : f.final.a;
          const om = FGM.National.getNationMeta(oppId);
          const sc = f.final.winner ? `<strong>${isH ? f.final.sA : f.final.sB} - ${isH ? f.final.sB : f.final.sA}</strong>` : 'FINAL';
          tFix.push(`<div class="finance-log-row"><span data-inspect-nat="${oppId}" style="display:inline-flex;align-items:center;gap:5px;white-space:nowrap;cursor:pointer;">FINAL: ${om ? FGM.SVG.flag(om.iso) : ''} <strong>${FGM.Career.getNationName(oppId)}</strong></span><span>${sc}</span></div>`);
        }
        document.getElementById('clubScheduleBox').innerHTML = `<div class="finance-log">${tFix.join('') || '-'}</div>`;

        const bindNatLinks = root => {
          if (!root) return;
          root.querySelectorAll('[data-inspect-nat]').forEach(el => {
            el.onclick = e => {
              e.stopPropagation();
              const targetNid = Number(el.dataset.inspectNat);
              if (targetNid && FGM.UI.National?.openNationInspectModal) {
                FGM.UI.National.openNationInspectModal(targetNid);
              }
            };
          });
        };
        bindNatLinks(document.getElementById('miniStandingsBox'));
        bindNatLinks(document.getElementById('clubScheduleBox'));
        return;
      }

      // 2. NORMAL SEZONDA KULÜBÜ YOKSA (SADECE MİLLİ TAKIM VEYA TAMAMEN İŞSİZ)
      if (!club) {
        const nid = Number(s.manager?.natTeamId) || 0;
        const dateStr = FGM.Career.getWeekDateLabel(s);
        const offersCount = (s.manager?.jobOffers || []).length;
        const n1Name = FGM.Career.getNationName(s.manager?.nat1);
        const n2Id = Number(s.manager?.nat2) || 0;
        const n2Name = n2Id ? FGM.Career.getNationName(n2Id) : '';

        // Tamamen işsiz (ne kulüp ne milli takım var)
        if (!nid) {
          if (s.seasonFinished) {
            box.innerHTML = `<div class="stage-label">${s.yearLabel} • ${dateStr}</div><p style="color:var(--silver);font-size:0.9rem;">${FGM.L('noMatchLeft')}</p><button id="btnFinishSeason" class="primary" style="width:100%;padding:12px;">${FGM.L('finishSeasonBtn')}</button>`;
            document.getElementById('btnFinishSeason').onclick = () => this.triggerSeasonEnd();
          } else {
            box.innerHTML = `
              <div class="stage-label">${FGM.L('unemployedStatusTitle')} • ${dateStr} (${FGM.L('weekWord')} ${s.week}/${s.calendar.length})</div>
              <p style="color:var(--silver);font-size:0.85rem;margin:8px 0 12px 0;">${FGM.L('unemployedStatusDesc')}</p>
              <div class="match-btn-row">
                <button id="btnUnempNextWeek" class="success">⏩ ${FGM.L('btnAdvanceWeek')}</button>
                <button id="btnUnempOffers" class="primary">👔 ${FGM.L('btnGoManagerOffers')}${offersCount ? ` (${offersCount})` : ''}</button>
              </div>
              <div style="margin-top:8px;">
                <button id="btnOpenCalSim" class="primary" style="width:100%;background:linear-gradient(180deg,#1e293b,#0f172a);border-color:var(--gold);color:var(--gold);">${FGM.L('btnOpenCalSim')}</button>
              </div>`;
            document.getElementById('btnUnempNextWeek').onclick = () => {
              FGM.Career.completeWeek(null, 0, 0, null, '');
              this.refreshHeaderAndTopBar();
              this.renderOverview();
            };
            document.getElementById('btnUnempOffers').onclick = () => this.switchTab('manager');
            document.getElementById('btnOpenCalSim').onclick = () => this.openCalendarSimModal();
          }

          document.getElementById('clubStatsSummary').innerHTML = `
            <div class="stat-box"><div class="val" style="color:#86efac;">${s.manager?.localReps?.[s.manager?.nat1] ?? 30}</div><div class="lbl">${FGM.L('localRepCountry', { country: n1Name })}</div></div>
            ${n2Id ? `<div class="stat-box"><div class="val" style="color:#7dd3fc;">${s.manager?.localReps?.[n2Id] ?? 20}</div><div class="lbl">${FGM.L('localRepCountry', { country: n2Name })}</div></div>` : ''}
            <div class="stat-box"><div class="val" style="color:var(--gold);">${s.manager?.globalRep ?? 10}</div><div class="lbl">${FGM.L('mgrGlobalRepLbl')}</div></div>
            <div class="stat-box"><div class="val">${offersCount}</div><div class="lbl">${FGM.L('mgrJobOffersTitle')}</div></div>`;

          const homeMeta = FGM.National ? FGM.National.getNationMeta(s.manager?.nat1) : null;
          const homeLeagues = homeMeta ? FGM.Registry.getLeaguesByCountry(homeMeta.iso) : [];
          const showLid = homeLeagues[0]?.id || FGM.Registry.getAllLeagues()[0]?.id;
          const showLg = showLid ? FGM.Career.getLeagueMeta(showLid) : null;
          document.getElementById('lblMiniStandings').textContent = showLg ? FGM.T(showLg.name) : FGM.L('miniStandings');
          document.getElementById('miniStandingsBox').innerHTML = showLid ? this.buildStandingsTableHtml(showLid, true) : '-';
          this.bindClubInspectLinks(document.getElementById('miniStandingsBox'));

          if (schedCard) schedCard.classList.add('hidden');
          return;
        }

        // Sadece Milli Takım yönetiyorsa (kulüpsüz + milli takım)
        const meta = FGM.National ? FGM.National.getNationMeta(nid) : null;
        const nextNat = FGM.National ? FGM.National.getUserNextNationalMatch(s) : null;
        const natBreakWIdxs = new Set([3, 7, 11, 24, 30]);
        const slot = FGM.Career.getCurrentCalendarSlot();
        const isNatMatchWeek = nextNat && (s.national?.phase === 'FINALS' || (slot && slot.type === 'LEAGUE' && natBreakWIdxs.has(slot.wIdx)));

        if (s.seasonFinished) {
          box.innerHTML = `<div class="stage-label">${s.yearLabel} • ${dateStr}</div><p style="color:var(--silver);font-size:0.9rem;">${FGM.L('noMatchLeft')}</p><button id="btnFinishSeason" class="primary" style="width:100%;padding:12px;">${FGM.L('finishSeasonBtn')}</button>`;
          document.getElementById('btnFinishSeason').onclick = () => this.triggerSeasonEnd();
        } else if (isNatMatchWeek) {
          const homeId = nextNat.homeNatId, awayId = nextNat.awayNatId;
          const hMeta = FGM.National.getNationMeta(homeId), aMeta = FGM.National.getNationMeta(awayId);
          const compTitle = `${meta?.conf || ''} ${FGM.L('natTabQual')}`;
          box.innerHTML = `
            <div class="stage-label">${compTitle} • ${dateStr} (${FGM.L('weekWord')} ${s.week})</div>
            <div style="font-size:0.75rem;color:var(--silver);margin-bottom:8px;">${nextNat.stadium}</div>
            <div class="versus-row">
              <div class="team-chip">${hMeta ? FGM.SVG.flag(hMeta.iso) : ''}<div class="name">${FGM.Career.getNationName(homeId)}</div><div class="ovr">OVR ${FGM.National.calcNationalRating(homeId, s)}</div></div>
              <div style="font-weight:900;color:var(--gold);font-size:1.15rem;">VS</div>
              <div class="team-chip">${aMeta ? FGM.SVG.flag(aMeta.iso) : ''}<div class="name">${FGM.Career.getNationName(awayId)}</div><div class="ovr">OVR ${FGM.National.calcNationalRating(awayId, s)}</div></div>
            </div>
            <div class="match-btn-row">
              <button id="btnPlayNextMatch" class="success">${FGM.L('playMatch')}</button>
              <button id="btnSimNextMatch" class="primary">${FGM.L('simMatch')}</button>
            </div>`;
          document.getElementById('btnPlayNextMatch').onclick = () => {
            FGM.Audio.init(); FGM.UI.showView('viewMatch'); FGM.MatchEngine.startMatch(nextNat);
          };
          document.getElementById('btnSimNextMatch').onclick = () => {
            const res = FGM.National.simNationalMatch(nid, nextNat.oppNatId, nextNat.knockout, s);
            FGM.Career.completeWeek(nextNat, res.sA, res.sB, null, res.note);
            this.refreshHeaderAndTopBar(); this.renderOverview();
          };
        } else {
          box.innerHTML = `
            <div class="stage-label">${s.yearLabel} • ${dateStr} (${FGM.L('weekWord')} ${s.week}/${s.calendar.length})</div>
            <p style="color:var(--silver);font-size:0.85rem;">${FGM.L('noMatchThisWeek')}</p>
            <div class="match-btn-row">
              <button id="btnNatQuickWeek" class="success">${FGM.L('btnAdvanceWeek')}</button>
              <button id="btnNatOpenHub" class="primary">${FGM.L('tabNational')}</button>
            </div>`;
          document.getElementById('btnNatQuickWeek').onclick = () => {
            if (FGM.National && FGM.National.isSquadDeadlineDue(s)) {
              this.openNationalDeadlineModal();
              return;
            }
            FGM.Career.completeWeek(null, 0, 0, null, '');
            this.refreshHeaderAndTopBar(); this.renderOverview();
          };
          document.getElementById('btnNatOpenHub').onclick = () => this.switchTab('national');
        }

        if (!s.seasonFinished) {
          const calBtnWrap = document.createElement('div');
          calBtnWrap.style.marginTop = '8px';
          calBtnWrap.innerHTML = `<button id="btnOpenCalSim" class="primary" style="width:100%;background:linear-gradient(180deg,#1e293b,#0f172a);border-color:var(--gold);color:var(--gold);">${FGM.L('btnOpenCalSim')}</button>`;
          box.appendChild(calBtnWrap);
          document.getElementById('btnOpenCalSim').onclick = () => this.openCalendarSimModal();
        }

        let grpRows = [], grpTitle = FGM.L('miniStandings');
        if (nid && meta && s.national?.qualifiers?.[meta.conf]?.groups) {
          const qg = s.national.qualifiers[meta.conf].groups;
          for (const gk of Object.keys(qg)) {
            if (qg[gk].some(r => r.natId === nid)) {
              grpRows = qg[gk];
              grpTitle = `${meta.conf} • ${FGM.L('groupWord')} ${gk}`;
              break;
            }
          }
        }
        const rankIdx = grpRows.findIndex(r => r.natId === nid);
        const myRow = rankIdx >= 0 ? grpRows[rankIdx] : { o: 0, g: 0, b: 0, m: 0, gf: 0, ga: 0, pts: 0 };

        document.getElementById('clubStatsSummary').innerHTML = `
          <div class="stat-box"><div class="val">${rankIdx >= 0 ? '#' + (rankIdx + 1) : '-'}</div><div class="lbl">${FGM.L('stRank')}</div></div>
          <div class="stat-box"><div class="val">${myRow.pts}</div><div class="lbl">${FGM.L('tblPts')}</div></div>
          <div class="stat-box"><div class="val">${myRow.g}/${myRow.b}/${myRow.m}</div><div class="lbl">${FGM.L('stRecord')}</div></div>
          <div class="stat-box"><div class="val">${nid && FGM.National ? FGM.National.calcNationalRating(nid, s) : '-'}</div><div class="lbl">OVR</div></div>
          <div class="stat-box"><div class="val" style="color:#86efac;">${s.manager?.localReps?.[s.manager?.nat1] ?? 30}</div><div class="lbl">${FGM.L('localRepCountry', { country: n1Name })}</div></div>
          ${n2Id ? `<div class="stat-box"><div class="val" style="color:#7dd3fc;">${s.manager?.localReps?.[n2Id] ?? 20}</div><div class="lbl">${FGM.L('localRepCountry', { country: n2Name })}</div></div>` : ''}
          <div class="stat-box"><div class="val" style="color:var(--gold);">${s.manager?.globalRep ?? 10}</div><div class="lbl">${FGM.L('mgrGlobalRepLbl')}</div></div>`;

        document.getElementById('lblMiniStandings').textContent = grpTitle;
        document.getElementById('miniStandingsBox').innerHTML = grpRows.length
          ? `<table><thead><tr><th>${FGM.L('tblTeam')}</th><th>${FGM.L('tblP')}</th><th>${FGM.L('tblW')}</th><th>${FGM.L('tblD')}</th><th>${FGM.L('tblL')}</th><th>${FGM.L('tblGD')}</th><th>${FGM.L('tblPts')}</th></tr></thead><tbody>
              ${grpRows.map((r, i) => {
                const rm = FGM.National.getNationMeta(r.natId);
                return `<tr class="${i === 0 ? 'zone-cl' : (i === 1 ? 'zone-uefa' : '')} ${r.natId === nid ? 'player-row' : ''}">
                  <td style="text-align:left;white-space:nowrap;"><span data-inspect-nat="${r.natId}" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">${i + 1}. ${rm ? FGM.SVG.flag(rm.iso) : ''} <strong>${FGM.Career.getNationName(r.natId)}</strong></span></td>
                  <td>${r.o}</td><td>${r.g}</td><td>${r.b}</td><td>${r.m}</td><td>${r.gf - r.ga}</td><td><strong>${r.pts}</strong></td>
                </tr>`;
              }).join('')}
            </tbody></table>`
          : `<p style="color:var(--muted);font-size:0.82rem;">-</p>`;

        const fixList = [];
        if (nid && meta && s.national?.qualifiers?.[meta.conf]) {
          const q = s.national.qualifiers[meta.conf];
          Object.keys(q.fixtures || {}).forEach(gk => {
            (q.fixtures[gk] || []).forEach((rnd, rIdx) => {
              const pair = rnd.find(m => m[0] === nid || m[1] === nid);
              if (pair) {
                const isH = pair[0] === nid, oppId = isH ? pair[1] : pair[0];
                const om = FGM.National.getNationMeta(oppId);
                const done = pair[2] !== undefined;
                const sc = done ? `<strong>${isH ? pair[2] : pair[3]} - ${isH ? pair[3] : pair[2]}</strong>` : `OVR ${FGM.National.calcNationalRating(oppId, s)}`;
                fixList.push(`<div class="finance-log-row"><span data-inspect-nat="${oppId}" style="display:inline-flex;align-items:center;gap:5px;white-space:nowrap;cursor:pointer;">${rIdx + 1}. ${isH ? FGM.L('homeShort') : FGM.L('awayShort')} ${om ? FGM.SVG.flag(om.iso) : ''} <strong>${FGM.Career.getNationName(oppId)}</strong></span><span>${sc}</span></div>`);
              }
            });
          });
        }
        document.getElementById('clubScheduleBox').innerHTML = `<div class="finance-log">${fixList.join('') || '-'}</div>`;

        const bindNatLinks = root => {
          if (!root) return;
          root.querySelectorAll('[data-inspect-nat]').forEach(el => {
            el.onclick = e => {
              e.stopPropagation();
              const targetNid = Number(el.dataset.inspectNat);
              if (targetNid && FGM.UI.National?.openNationInspectModal) {
                FGM.UI.National.openNationInspectModal(targetNid);
              }
            };
          });
        };
        bindNatLinks(document.getElementById('miniStandingsBox'));
        bindNatLinks(document.getElementById('clubScheduleBox'));
        return;
      }
	  if (s.board && s.board.sacked) { this.openSackedModal(); return; }
      const next = FGM.Career.getUserNextMatch();
      const nextComp = next ? (next.comp === 'CUP' ? 'CUP' : (next.comp === 'CL' ? 'CL' : (next.comp === 'UEFA' ? 'UEFA' : 'LEAGUE'))) : null;
      const inDebt = FGM.Career.isUserInDebt(), xiValid = FGM.Rating.isLineupValid(club, s.players, nextComp), dateStr = FGM.Career.getWeekDateLabel(s);
      const slot = FGM.Career.getCurrentCalendarSlot();
      const quickFixBtnHtml = !xiValid ? `<button id="btnQuickFixXI" class="primary" style="width:100%;margin-top:8px;background:linear-gradient(180deg,#38bdf8,#0284c7);color:#04111d;border-color:#7dd3fc;">${FGM.L('btnQuickFixXI')}</button>` : '';
	  const tiredXI = (club.lineup || []).map(id => s.players[id]).filter(p => p && FGM.Rating.isPlayerAvailable(p) && (p.fitness !== undefined ? p.fitness : 100) < 68);
      const lowestFit = tiredXI.length ? Math.min(...tiredXI.map(p => Math.round(p.fitness ?? 100))) : 100;
      const rotateBtnHtml = (xiValid && tiredXI.length > 0)
        ? `<div style="margin-top:8px;padding:7px 9px;border-radius:6px;background:rgba(234,179,8,0.14);border:1px solid rgba(250,204,21,0.45);font-size:0.78rem;color:#fde047;">
            ${FGM.L('tiredXiWarn', { n: tiredXI.length, min: lowestFit })}
            <button id="btnRotateTiredXI" class="primary sm-btn" style="width:100%;margin-top:6px;">${FGM.L('btnRotateTiredXI')}</button>
           </div>`
        : '';

      if (s.seasonFinished) {
        box.innerHTML = `<div class="stage-label">${s.yearLabel} • ${dateStr}</div><p style="color:var(--silver);font-size:0.9rem;">${FGM.L('noMatchLeft')}</p><button id="btnFinishSeason" class="primary" style="width:100%;padding:12px;">${FGM.L('finishSeasonBtn')}</button>`;
        document.getElementById('btnFinishSeason').onclick = () => this.triggerSeasonEnd();
      } else if (slot && (slot.type === 'PRESEASON' || slot.type === 'WINTER_BREAK')) {
        const isWinBreak = slot.type === 'WINTER_BREAK';
        const firstLeagueSlot = s.calendar.find(c => c.type === 'LEAGUE'), weeksLeft = firstLeagueSlot ? Math.max(1, firstLeagueSlot.week - s.week) : 1;
        const offCount = (s.incomingOffers || []).length;
        box.innerHTML = `
          <div class="stage-label">${isWinBreak ? FGM.L('winterBreakTitle') : FGM.L('preseasonTitle')} • ${dateStr}</div>
          <p style="color:var(--silver);font-size:0.86rem;margin:8px 0 12px 0;">
            ${isWinBreak ? FGM.L('winterBreakDesc') : FGM.L('preseasonDesc', { w: weeksLeft })}
            ${offCount > 0 ? `<br><span style="color:var(--gold);font-weight:800;">${FGM.L('pendingOffersInline', { n: offCount })}</span>` : ''}
          </p>
          <div class="match-btn-row"><button id="btnGoTransferPre" class="primary">${FGM.L('btnOpenTransfer')}</button><button id="btnAdvancePreseason" class="success">${FGM.L('btnNextWeek')}</button></div>${quickFixBtnHtml}${rotateBtnHtml}`;
        document.getElementById('btnGoTransferPre').onclick = () => this.switchTab('transfer');
        document.getElementById('btnAdvancePreseason').onclick = () => this.confirmBeforeAdvance(() => { FGM.Career.quickSimWeek(); this.refreshHeaderAndTopBar(); this.renderOverview(); });
      } else {
        if (!next) {
          const isCup = slot && slot.type === 'CUP';
          const cupObj = isCup && s.domesticCups ? s.domesticCups[club.countryId] : null;
          const qLbl = slot?.comp === 'CL_Q2' ? FGM.L('clQ2Short') : (slot?.comp === 'CL_Q3' ? FGM.L('clQ3Short') : (slot?.comp === 'UEFA_Q' ? FGM.L('uefaQShort') : (isCup ? (cupObj?.name || FGM.L('domCupWord')) : FGM.L('euroCupWord'))));
          box.innerHTML = `<div class="stage-label">${isCup ? '🏆 ' : '🌍 '}${qLbl} • ${dateStr}</div>
            <p style="color:var(--silver);font-size:0.85rem;">${FGM.L('noMatchThisWeek')}</p>
            <button id="btnSimEmptyWeek" class="primary" style="width:100%;">${FGM.L('btnAdvanceWeek')}</button>${quickFixBtnHtml}${rotateBtnHtml}`;
          document.getElementById('btnSimEmptyWeek').onclick = () => this.confirmBeforeAdvance(() => { FGM.Career.quickSimWeek(); this.refreshHeaderAndTopBar(); this.renderOverview(); });
        } else {
          const home = s.clubs[next.homeId], away = s.clubs[next.awayId];
          const lgMeta = next.comp === 'LEAGUE' ? FGM.Career.getLeagueMeta(next.leagueId) : null;
          const compName = next.stageLabel ? FGM.L(next.stageLabel) : (next.comp === 'LEAGUE' ? (lgMeta ? FGM.T(lgMeta.name) : FGM.L('leagueLabel')) : (next.comp === 'CL' ? FGM.L('clLabel') : FGM.L('uefaLabel')));
          const blockMsg = inDebt ? FGM.L('errDebtBlock') : (!xiValid ? FGM.L('errXiBlock') : '');

          box.innerHTML = `<div class="stage-label">${compName} • ${dateStr} (${FGM.L('weekWord')} ${s.week})</div><div style="font-size:0.75rem;color:var(--silver);margin-bottom:8px;">${next.stadium}</div>
            <div class="versus-row"><div class="team-chip">${FGM.SVG.crest(home, 'lg')}<div class="name">${home.name}</div><div class="ovr">OVR ${FGM.Rating.calcClubRating(home, s.players)}</div></div>
            <div style="font-weight:900;color:var(--gold);font-size:1.15rem;">VS</div>
            <div class="team-chip">${FGM.SVG.crest(away, 'lg')}<div class="name">${away.name}</div><div class="ovr">OVR ${FGM.Rating.calcClubRating(away, s.players)}</div></div></div>
            ${blockMsg ? `<div style="color:#fca5a5;font-size:0.8rem;font-weight:800;margin-bottom:6px;">${blockMsg}</div>` : ''}
            <div class="match-btn-row"><button id="btnPlayNextMatch" class="success" ${(inDebt || !xiValid) ? 'disabled' : ''}>${FGM.L('playMatch')}</button><button id="btnSimNextMatch" class="primary" ${(inDebt || !xiValid) ? 'disabled' : ''}>${FGM.L('simMatch')}</button></div>${quickFixBtnHtml}`;
          if (!inDebt && xiValid) {
            document.getElementById('btnPlayNextMatch').onclick = () => this.confirmBeforeAdvance(() => { FGM.Audio.init(); FGM.UI.showView('viewMatch'); FGM.MatchEngine.startMatch(next); });
            document.getElementById('btnSimNextMatch').onclick = () => this.confirmBeforeAdvance(() => {
              const r = FGM.Career.quickSimWeek();
              if (r && r.userMatch) FGM.Utils.showToast(`${home.short} ${r.userMatch.isHome ? r.uG : r.oG} - ${r.userMatch.isHome ? r.oG : r.uG} ${away.short}`, r.note || compName);
              this.refreshHeaderAndTopBar(); this.renderOverview();
            });
          }
        }
      }

      const qfBtn = document.getElementById('btnQuickFixXI');
      if (qfBtn) {
        qfBtn.onclick = () => {
          const res = FGM.Career.quickFixLineup();
          FGM.Utils.showToast(FGM.L('toastXiFixed'), res.logs.join(', ') || FGM.L('updatedWord'));
          this.refreshHeaderAndTopBar(); this.renderOverview();
        };
      }
	  
	  const rotBtn = document.getElementById('btnRotateTiredXI');
      if (rotBtn) {
        rotBtn.onclick = () => {
          const res = FGM.Career.rotateTiredLineup(68);
          if (res.rotated > 0) {
            FGM.Utils.showToast(FGM.L('toastRotatedXI'), res.logs.join(', '));
          } else {
            FGM.Utils.showToast(FGM.L('toastNoFitSubTitle'), FGM.L('toastNoFitSubDesc'));
          }
          this.refreshHeaderAndTopBar();
          this.renderOverview();
        };
      }

      const turfNeedPick = s.userTurfSelectedSeason !== s.season;
      const turfPickHtml = turfNeedPick ? `
        <div class="neg-box" style="border-color:var(--turf-bright);margin:0 0 10px 0;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <strong style="color:#86efac;display:block;">${FGM.L('turfCardTitle')}</strong>
            <small style="color:var(--silver);">${FGM.L('turfCardDesc')}</small>
          </div>
          <button id="btnOpenTurfModal" class="success sm-btn">${FGM.L('btnPickTurf')}</button>
        </div>` : '';

      const infCard = document.getElementById('overviewInfirmaryCard');
      const unavail = FGM.Rating.getClubPlayers(club, s.players).filter(p => (p.injuredWeeks || 0) > 0 || (p.banMatches || 0) > 0 || (p.fitness !== undefined && p.fitness < 50));
      infCard.classList.remove('hidden');
      const unavailRowsHtml = unavail.map(p => {
        const injName = p.injuryType ? FGM.L(p.injuryType) : FGM.L('injuredTag');
        const injSev = p.injurySeverity ? FGM.L(p.injurySeverity) : '';
        const injTxt = p.injuredWeeks > 0 ? `🏥 ${injName} (${injSev ? injSev + ' ' : ''}${p.injuredWeeks}${FGM.L('wkShort')})` : '';
        const banTxt = p.banMatches > 0 ? ` 🟥 ${p.banMatches}${FGM.L('matchShort')}` : '';
        const tiredTxt = (p.injuredWeeks === 0 && p.banMatches === 0 && (p.fitness ?? 100) < 50) ? ` 🪫 ${FGM.L('tiredBadge')} (${Math.round(p.fitness)}/100)` : '';
        return `<div class="finance-log-row"><span><strong>${p.name}</strong> (${p.pos}, ${p.ovr})</span><span class="neg">${injTxt}${banTxt}${tiredTxt}</span></div>`;
      }).join('');
      infCard.innerHTML = `${turfPickHtml}<h3>${FGM.L('infirmaryTitle')}</h3>` + (unavail.length
        ? `<div class="finance-log" style="max-height:130px;">${unavailRowsHtml}</div>`
        : `<span style="color:#86efac;font-size:0.82rem;font-weight:700;">${FGM.L('squadAllFit')}</span>`);

      const btnOpenTurf = document.getElementById('btnOpenTurfModal');
      if (btnOpenTurf) btnOpenTurf.onclick = () => this.openTurfModal();
      if (!s.seasonFinished && !inDebt) {
        const calBtnWrap = document.createElement('div');
        calBtnWrap.style.marginTop = '8px';
        calBtnWrap.innerHTML = `<button id="btnOpenCalSim" class="primary" style="width:100%;background:linear-gradient(180deg,#1e293b,#0f172a);border-color:var(--gold);color:var(--gold);">${FGM.L('btnOpenCalSim')}</button>`;
        box.appendChild(calBtnWrap);
        document.getElementById('btnOpenCalSim').onclick = () => this.openCalendarSimModal();
      }


      const activeLid = FGM.Career.getClubActiveLeagueId(club);
      const tbl = s.leagueTables[activeLid] || [], rankIdx = tbl.findIndex(r => r.clubId === club.id);
      const row = tbl[rankIdx] || { o: 0, g: 0, b: 0, m: 0, gf: 0, ga: 0, pts: 0 }, wageBill = FGM.Rating.calcClubWageBill(club, s.players);
      document.getElementById('clubStatsSummary').innerHTML = `
        <div class="stat-box"><div class="val">${rankIdx >= 0 ? '#' + (rankIdx + 1) : '-'}</div><div class="lbl">${FGM.L('stRank')}</div></div>
        <div class="stat-box"><div class="val">${row.pts}</div><div class="lbl">${FGM.L('tblPts')}</div></div>
        <div class="stat-box"><div class="val">${row.g}/${row.b}/${row.m}</div><div class="lbl">${FGM.L('stRecord')}</div></div>
        <div class="stat-box"><div class="val">${row.gf}:${row.ga}</div><div class="lbl">${FGM.L('stGoals')}</div></div>
        <div class="stat-box"><div class="val">${club.reputation}</div><div class="lbl">${FGM.L('stRep')}</div></div>
        <div class="stat-box"><div class="val">${fmtMoney(wageBill)}</div><div class="lbl">${FGM.L('stWageBill')}</div></div>`;

      const activeLgMeta = FGM.Career.getLeagueMeta(activeLid) || FGM.Registry.getLeague(club.leagueId);
      document.getElementById('lblMiniStandings').textContent = activeLgMeta ? FGM.T(activeLgMeta.name) : FGM.L('miniStandings');
	  document.getElementById('miniStandingsBox').innerHTML = this.buildStandingsTableHtml(activeLid, true);
	  this.bindClubInspectLinks(document.getElementById('miniStandingsBox'));
      const sched = s.leagueSchedules[activeLid] || [];
      let playedInSched = 0;
      for (let i = 0; i < sched.length; i++) {
        const pair = sched[i].find(m => m[0] === club.id || m[1] === club.id);
        if (pair && pair[2] !== undefined) playedInSched++;
      }
      const upcoming = [];
      for (let i = playedInSched; i < Math.min(sched.length, playedInSched + 6); i++) {
        const pair = sched[i].find(m => m[0] === club.id || m[1] === club.id);
        if (pair) {
          const opp = s.clubs[pair[0] === club.id ? pair[1] : pair[0]];
          upcoming.push(`<div class="finance-log-row"><span>${i + 1}. ${FGM.L('matchWord')}: ${pair[0] === club.id ? FGM.L('homeShort') : FGM.L('awayShort')} <span data-inspect-club="${opp.id}" style="display:inline-flex;align-items:center;gap:4px;">${FGM.SVG.crest(opp, 'sm')} <strong>${opp.name}</strong></span></span><span>OVR ${FGM.Rating.calcClubRating(opp, s.players)}</span></div>`);
        }
      }
      const schedBox = document.getElementById('clubScheduleBox');
      schedBox.innerHTML = `<div class="finance-log">${upcoming.join('') || `<span style="color:var(--muted);">${FGM.L('leagueSchedDone')}</span>`}</div>`;
      this.bindClubInspectLinks(schedBox);
    },

    renderBoardTab() {
      const s = FGM.Career.state, club = FGM.Career.getUserClub(), b = s.board;
      if (!b) return;
      const activeLid = FGM.Career.getClubActiveLeagueId(club);
      const tbl = s.leagueTables[activeLid] || [], rankIdx = tbl.findIndex(r => r.clubId === club.id);
      const curRank = rankIdx >= 0 ? `#${rankIdx + 1}` : '-';
      const cup = s.domesticCups && s.domesticCups[club.countryId];
      const cupSt = cup ? (cup.championId === club.id ? FGM.L('cupChampTag') : `${FGM.L('stageWord')}: ${this.formatStageName(cup.phase)}`) : '-';
      const col = b.confidence >= 60 ? '#4ade80' : (b.confidence >= 30 ? '#facc15' : '#f87171');
      const statusTxt = b.confidence >= 60 ? FGM.L('boardSafe') : (b.confidence >= 30 ? FGM.L('boardPressure') : FGM.L('boardDanger'));
      const objLabel = b.labelKey ? FGM.L(b.labelKey) : FGM.L(b.label);
      const cupLabel = b.cupLabelKey ? FGM.L(b.cupLabelKey) : (b.cupLabel ? FGM.L(b.cupLabel) : FGM.L('qf'));
      const euroLabel = b.euroLabelKey ? FGM.L(b.euroLabelKey) : (b.euroLabel ? FGM.L(b.euroLabel) : FGM.L('noParticipation'));

      document.getElementById('boardContentBox').innerHTML = `
        <h2>${FGM.L('boardTitle')}</h2>
        <div class="neg-box" style="border-color:${col};margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-weight:900;margin-bottom:6px;">
            <span>${FGM.L('boardConfidence', { status: statusTxt })}</span>
            <span style="color:${col};font-size:1.1rem;">%${b.confidence}</span>
          </div>
          <input type="range" min="0" max="100" value="${b.confidence}" disabled style="width:100%;accent-color:${col};cursor:default;" />
          ${b.warningIssued ? `<small style="color:#fca5a5;display:block;margin-top:6px;font-weight:800;">${FGM.L('boardUltimatumMsg')}</small>` : ''}
        </div>
        <div class="stats-grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));">
          <div class="neg-box" style="margin:0;">
            <strong style="color:var(--gold);display:block;margin-bottom:4px;">${FGM.L('boardLeagueExp')}</strong>
            <div style="font-size:0.95rem;font-weight:900;">${objLabel}</div>
            <small style="color:var(--silver);">${FGM.L('boardRankSub', { rank: curRank, max: b.maxSafeRank })}</small>
          </div>
          <div class="neg-box" style="margin:0;">
            <strong style="color:var(--gold);display:block;margin-bottom:4px;">${FGM.L('boardCupExp')}</strong>
            <div style="font-size:0.95rem;font-weight:900;">${cupLabel}</div>
            <small style="color:var(--silver);">${cup?.name || FGM.L('domCupWord')} • ${cupSt}</small>
          </div>
          <div class="neg-box" style="margin:0;">
            <strong style="color:var(--gold);display:block;margin-bottom:4px;">${FGM.L('boardEuroExp')}</strong>
            <div style="font-size:0.95rem;font-weight:900;">${euroLabel}</div>
            <small style="color:var(--silver);">${(b.euroLabelKey || b.euroLabel) ? FGM.L('boardEuroHintYes') : FGM.L('boardEuroHintNo')}</small>
          </div>
        </div>`;

      const activePat = club.turfPattern || 'STRIPE_H', queuedPat = s.nextUserTurfPattern || null;
      document.getElementById('boardContentBox').innerHTML += `
        <div class="neg-box" style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;border-color:var(--turf-bright);">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:44px;flex-shrink:0;">${this.buildTurfPreviewSvg(queuedPat || activePat)}</div>
            <div>
              <strong style="color:#86efac;display:block;">${FGM.L('boardTurfTitle')} (${queuedPat ? FGM.L('turfQueuedTag') : FGM.L('turfCurrentTag')})</strong>
              <small style="color:var(--silver);">${FGM.L('turfRememberLbl')}: <strong>${s.turfRemember ? FGM.L('onWord') : FGM.L('offWord')}</strong>${queuedPat ? ` • ${FGM.L('turfQueuedNote')}` : ''}</small>
            </div>
          </div>
          <button id="btnBoardTurfSelect" class="success sm-btn">${FGM.L('btnBoardTurf')}</button>
        </div>`;
      document.getElementById('btnBoardTurfSelect').onclick = () => this.openTurfModal(true);

      document.getElementById('financeLogList').innerHTML = s.financeLog.slice(0, 60).map(l => `
        <div class="finance-log-row"><span>S${l.season} ${FGM.L('wkShort').toUpperCase()}${l.week} • ${l.text}</span><span class="${l.amount >= 0 ? 'pos' : 'neg'}">${l.amount >= 0 ? '+' : ''}${fmtMoney(l.amount)}</span></div>`).join('') || `<span style="color:var(--muted);">${FGM.L('noFinanceLog')}</span>`;
    },

    openAcademyModal() {
      const s = FGM.Career.state, acad = s.academyTrial;
      if (!acad || acad.picksLeft <= 0 || !acad.candidates.length) { FGM.Utils.showToast(FGM.L('acadWord'), FGM.L('acadNoPicks')); return; }
      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');
      const renderBody = () => {
        if (acad.picksLeft <= 0 || !acad.candidates.length) {
          modal.classList.add('hidden'); this.refreshHeaderAndTopBar();
          if (this.activeTab === 'squad') FGM.UI.Squad.render();
          else if (this.activeTab === 'overview') this.renderOverview();
          return;
        }
        body.innerHTML = `
          <h2>${FGM.L('acadModalTitle')}</h2>
          <p style="font-size:0.84rem;color:var(--silver);margin-top:0;">${FGM.L('acadModalDesc')}</p>
          ${acad.candidates.map(c => `
            <div class="neg-box" style="${c.isWildcard ? 'border-color:var(--gold);background:rgba(120,53,15,0.22);' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <div><strong>${c.name}</strong> (${c.pos}, ${c.age} ${FGM.L('ageWord')}) ${c.isWildcard ? `<span class="status-badge" style="background:var(--gold);color:#000;">🌟 WILDCARD</span>` : ''}<br>
                  <small style="color:var(--silver);">${FGM.L('acadCandStats', { ovr: c.ovr, pot: `${c.targetOvr - 3}–${c.targetOvr + 2}`, wage: fmtWage(c.wage) })}</small></div>
                <button class="success sm-btn" data-acad-pick="${c.id}">${FGM.L('btnSignAcad')}</button>
              </div>
            </div>`).join('')}
          <div class="modal-actions"><button id="btnCloseAcad">${FGM.L('btnClose')}</button></div>`;
        body.querySelectorAll('button[data-acad-pick]').forEach(btn => {
          btn.onclick = () => {
            const res = FGM.Career.recruitAcademyCandidate(btn.dataset.acadPick);
            if (res.ok) { FGM.Audio.cash(); FGM.Utils.showToast(FGM.L('toastAcadSigned'), `${res.player.name} (${res.player.ovr} OVR)`); }
            renderBody();
          };
        });
        document.getElementById('btnCloseAcad').onclick = () => { modal.classList.add('hidden'); };
      };
      modal.classList.remove('hidden'); renderBody();
    },

    openSackedModal() {
      const s = FGM.Career.state, club = FGM.Career.getUserClub();
      let offers = FGM.Career.getJobOffersForSackedUser();
      if (!offers.length) {
        offers = Object.values(s.clubs).filter(c => c.id !== s.userClubId && !c.isTempEuro).slice(0, 4);
      }
      const objLabel = s.board?.labelKey ? FGM.L(s.board.labelKey) : (s.board?.label ? FGM.L(s.board.label) : '-');
      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');
      body.innerHTML = `
        <h2>${FGM.L('sackedTitle')}</h2>
        <div class="neg-box" style="border-color:#ef4444;">${FGM.L('sackedDesc', { club: club.name, obj: objLabel })}</div>
        <p style="font-size:0.84rem;color:var(--silver);">${FGM.L('sackedPickDesc')}</p>
        ${offers.map(oc => {
          const lg = FGM.Registry.getLeague(oc.leagueId);
          return `<div class="neg-box" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span>${FGM.SVG.crest(oc, 'sm')} <strong>${oc.name}</strong> <small style="color:var(--muted);">(${lg ? FGM.T(lg.name) : ''})</small><br><small style="color:var(--silver);">${FGM.L('repLbl')}: ${oc.reputation} • ${FGM.L('budgetLbl')}: ${fmtMoney(oc.budget)}</small></span>
            <button class="primary sm-btn" data-job="${oc.id}">${FGM.L('btnAcceptJob')}</button></div>`;
        }).join('')}
        <div class="modal-actions"><button id="btnSackMenu" class="danger">${FGM.L('btnBackMainMenu')}</button></div>`;
      modal.classList.remove('hidden');
      body.querySelectorAll('button[data-job]').forEach(btn => {
        btn.onclick = () => {
          FGM.Career.acceptJobOffer(btn.dataset.job); modal.classList.add('hidden');
          FGM.Utils.showToast(FGM.L('toastNewJob'), FGM.L('toastNewJobSub', { club: FGM.Career.getUserClub().name }));
          this.refreshHeaderAndTopBar(); this.renderActiveTab();
        };
      });
      document.getElementById('btnSackMenu').onclick = () => { modal.classList.add('hidden'); FGM.UI.showView('viewMenu'); };
    },

    buildStandingsTableHtml(leagueId, compact = false) {
      const s = FGM.Career.state, league = FGM.Career.getLeagueMeta(leagueId), tbl = s.leagueTables[leagueId] || [];
      if (!league) return '';
      const rank = FGM.EuroCups.getCountryRank(league.countryId, s), q = FGM.EuroCups.getCountryQuota(rank);
      const clN = league.tier === 1 ? (q.clDirect + q.clQ3 + q.clQ2) : 0;
      const uefaN = league.tier === 1 ? (q.uefaR1 + q.uefaQ) : 0;

      const countryLeagues = FGM.Registry.getLeaguesByCountry(league.countryId);
      const upperLeagues = countryLeagues.filter(l => l.tier === league.tier - 1);
      const lowerLeagues = countryLeagues.filter(l => l.tier === league.tier + 1);
      const splitSt = s.splitTiers?.[`${league.countryId}_T${league.tier}`];

      let topBlue = clN;
      let relN = league.relegationCount !== undefined ? league.relegationCount : (lowerLeagues.length ? 3 : 0);

      if (league.isPromoLeague) {
        const upperTotalRel = upperLeagues.reduce((sum, l) => sum + (l.relegationCount !== undefined ? l.relegationCount : 3), 0);
        const promoGroupCount = (splitSt && splitSt.promoIds) ? Math.max(1, splitSt.promoIds.length) : 1;
        topBlue = Math.max(1, Math.floor(upperTotalRel / promoGroupCount));
        relN = 0;
      } else if (splitSt) {
        if (splitSt.phase === 1) {
          topBlue = splitSt.qualifyPerGroup;
          relN = 0;
        } else {
          topBlue = 0;
          relN = lowerLeagues.length ? (league.relegationCount !== undefined ? league.relegationCount : 1) : 0;
        }
      } else if (league.tier > 1) {
        const sameTierCount = countryLeagues.filter(l => l.tier === league.tier).length || 1;
        const upperTotalRel = upperLeagues.reduce((sum, l) => sum + (l.relegationCount !== undefined ? l.relegationCount : 3), 0);
        topBlue = upperLeagues.length ? Math.max(1, Math.floor(upperTotalRel / sameTierCount)) : (league.promotionCount !== undefined ? league.promotionCount : 3);
        relN = lowerLeagues.length ? (league.relegationCount !== undefined ? league.relegationCount : 3) : 0;
      }

        const rows = (compact ? tbl.slice(0, 10) : tbl).map((r, i) => {
        const c = s.clubs[r.clubId];
        const isUser = r.clubId === s.userClubId;
        const zCls = i < topBlue ? 'zone-cl' : (i < topBlue + uefaN ? 'zone-uefa' : (relN > 0 && i >= tbl.length - relN ? 'zone-rel' : ''));
        const clickAttr = !isUser ? `data-inspect-club="${r.clubId}" style="cursor:pointer;"` : '';
        const nameStyle =  '';
        return `<tr class="${zCls} ${isUser ? 'player-row' : ''}" ${clickAttr}><td><span style="display:inline-flex;align-items:center;gap:5px;">${i + 1}. ${FGM.SVG.crest(c, 'sm')} <span style="${nameStyle}">${c.name}</span></span></td><td>${r.o}</td><td>${r.g}</td><td>${r.b}</td><td>${r.m}</td><td>${r.gf - r.ga}</td><td><strong>${r.pts}</strong></td></tr>`;
      }).join('');

      return `<table><thead><tr><th>${FGM.L('tblTeam')}</th><th>${FGM.L('tblP')}</th><th>${FGM.L('tblW')}</th><th>${FGM.L('tblD')}</th><th>${FGM.L('tblL')}</th><th>${FGM.L('tblGD')}</th><th>${FGM.L('tblPts')}</th></tr></thead><tbody>${rows}</tbody></table>`;
    },
	
    formatStageName(phase) {
      const map = {
        PRELIM: 'prelimRound',
        R64: 'round64',
        R32: 'round32',
        R16: 'round16',
        QF: 'qf',
        SF: 'sf',
        FINAL: 'finalWord',
        DONE: 'championWord',
        GROUP: 'groupWord',
        R1: 'uefaStageR1',
        R2: 'uefaStageR2',
        Q: 'uefaQTitle',
        Q2: 'clQ2Title',
        Q3: 'clQ3Title'
      };
      const k = map[String(phase || '').toUpperCase()];
      return k ? FGM.L(k) : (phase || '-');
    },

    bindClubInspectLinks(rootEl) {
      if (!rootEl) return;
      rootEl.querySelectorAll('[data-inspect-club]').forEach(el => {
        el.onclick = e => {
          e.stopPropagation();
          const cid = el.dataset.inspectClub;
          if (!cid) return;
          if (cid === FGM.Career.state?.userClubId) {
            this.switchTab('squad');
          } else {
            this.openClubSquadModal(cid);
          }
        };
      });
      rootEl.querySelectorAll('[data-inspect-mgr]').forEach(el => {
        el.onclick = e => {
          e.stopPropagation();
          const rawId = el.dataset.inspectMgr;
          if (!rawId) return;
          const mgrId = rawId === 'USER' ? 'USER' : Number(rawId);
          this.openManagerCardModal(mgrId);
        };
      });
    },

    openManagerCardModal(mgrId, activeCardTab = 'OVERVIEW') {
      const s = FGM.Career.state;
      const mgr = FGM.ManagerAI?.getManagerById?.(mgrId, s);
      if (!mgr) return;

      const modal = document.getElementById('transferModal');
      const body = document.getElementById('transferModalBody');
      if (!modal || !body) return;

      const natName = FGM.Career.getNationName(mgr.nat) || mgr.iso || '-';
      const curClub = mgr.clubId ? s.clubs[mgr.clubId] : null;
      const curNatName = mgr.natTeamId ? FGM.Career.getNationName(mgr.natTeamId) : '';
      const jobLabel = curClub
        ? `<span data-inspect-club="${curClub.id}" style="cursor:pointer;color:#7dd3fc;font-weight:800;">${curClub.name}</span>`
        : (curNatName ? `🌍 <strong>${curNatName}</strong>` : `<span style="color:#fbbf24;">${FGM.L('mgrFreeAgentLbl')}</span>`);

      const st = mgr.stats || { matches: 0, w: 0, d: 0, l: 0, trophies: 0 };
      const winRate = st.matches > 0 ? Math.round((st.w / st.matches) * 100) : 0;

      const attrs = [
        { lbl: FGM.L('attrManMgt'), val: mgr.manMgt ?? 10 },
        { lbl: FGM.L('attrTacKnow'), val: mgr.tacKnow ?? 10 },
        { lbl: FGM.L('attrMotivating'), val: mgr.motivating ?? 10 },
        { lbl: FGM.L('attrDiscipline'), val: mgr.discipline ?? 10 },
        { lbl: FGM.L('attrYoungsters'), val: mgr.youngsters ?? 10 },
        { lbl: FGM.L('attrBusiness'), val: mgr.business ?? 10 }
      ];

      const attrColor = v => v >= 17 ? '#4ade80' : (v >= 13 ? '#facc15' : (v >= 9 ? '#7dd3fc' : '#fca5a5'));

      const hist = Array.isArray(mgr.history) ? mgr.history.slice().reverse() : [];
      const reasonMap = {
        SEASON: FGM.L('mgrHistSeason'),
        SACKED: FGM.L('mgrHistSacked'),
        RESIGNED: FGM.L('mgrHistResigned'),
        RETIRED: FGM.L('mgrHistRetired'),
        UNEMPLOYED: FGM.L('mgrHistUnemployed')
      };

      const overviewHtml = `
        <div class="stats-grid" style="grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:12px;">
          <div class="stat-box" style="padding:7px;"><div class="val" style="font-size:1rem;">${st.matches}</div><div class="lbl">${FGM.L('colApps')}</div></div>
          <div class="stat-box" style="padding:7px;"><div class="val" style="font-size:1rem;color:#86efac;">${st.w}</div><div class="lbl">${FGM.L('tblW')}</div></div>
          <div class="stat-box" style="padding:7px;"><div class="val" style="font-size:1rem;color:#fde047;">${st.d}</div><div class="lbl">${FGM.L('tblD')}</div></div>
          <div class="stat-box" style="padding:7px;"><div class="val" style="font-size:1rem;color:#fca5a5;">${st.l}</div><div class="lbl">${FGM.L('tblL')}</div></div>
          <div class="stat-box" style="padding:7px;"><div class="val" style="font-size:1rem;color:var(--gold);">🏆 ${st.trophies}</div><div class="lbl">%${winRate}</div></div>
        </div>
        <h4 style="color:var(--gold);margin:0 0 8px 0;">${FGM.L('mgrAttrsTitle')}</h4>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;">
          ${attrs.map(a => `
            <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(4,11,18,0.68);border:1px solid var(--border);padding:6px 10px;border-radius:6px;font-size:0.81rem;">
              <span>${a.lbl}</span>
              <strong style="color:${attrColor(a.val)};font-size:0.95rem;">${a.val} / 20</strong>
            </div>`).join('')}
        </div>`;

      const historyHtml = hist.length
        ? `<div style="max-height:44vh;overflow-y:auto;">
            <table>
              <thead>
                <tr>
                  <th>${FGM.L('seasonWord')}</th>
                  <th style="text-align:left;">${FGM.L('tblTeam')}</th>
                  <th>${FGM.L('colRank')}</th>
                  <th>${FGM.L('colStatus')}</th>
                </tr>
              </thead>
              <tbody>
                ${hist.map(h => {
                  const isUnemp = h.reason === 'UNEMPLOYED' || !h.clubName;
                  const teamCell = isUnemp
                    ? `<span style="color:var(--muted);font-style:italic;">${FGM.L('mgrHistUnemployed')}</span>`
                    : (h.clubId && s.clubs[h.clubId] ? `<span data-inspect-club="${h.clubId}" style="cursor:pointer;">${h.clubName}</span>` : h.clubName);
                  return `<tr>
                    <td><strong>${h.yearLabel || ('S' + h.season)}</strong></td>
                    <td style="text-align:left;">${teamCell}</td>
                    <td>${h.rank ? `#${h.rank}` : '-'}</td>
                    <td>${reasonMap[h.reason] || h.reason || '-'}</td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>`
        : `<p style="color:var(--muted);font-size:0.82rem;margin:6px 0;">${FGM.L('mgrNoHistoryMsg')}</p>`;

      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <h2 style="margin:0;border:none;padding:0;display:flex;align-items:center;gap:8px;">
              <span>👔 ${mgr.name}</span>
              ${mgr.retiringEndOfSeason ? `<span class="status-badge status-inj">${FGM.L('retiringBadge')}</span>` : ''}
            </h2>
            <div style="font-size:0.82rem;color:var(--silver);margin-top:4px;">
              ${mgr.iso ? FGM.SVG.flag(mgr.iso) : ''} <strong>${natName}</strong> • ${mgr.age} ${FGM.L('ageWord')} • ${jobLabel}
            </div>
          </div>
          <div style="display:flex;gap:8px;">
            <div class="ctb-pill"><span>${FGM.L('mgrHomeRepLbl')}</span><strong style="color:#86efac;">${mgr.homeRep ?? 30}</strong></div>
            <div class="ctb-pill"><span>${FGM.L('mgrGlobalRepLbl')}</span><strong style="color:var(--gold);">${mgr.globalRep ?? 10}</strong></div>
          </div>
        </div>

        <div class="pill-tabs" style="margin-bottom:12px;">
          <button type="button" class="tab-btn ${activeCardTab === 'OVERVIEW' ? 'active' : ''}" data-mgrctab="OVERVIEW">${FGM.L('pCardTabOverview')}</button>
          <button type="button" class="tab-btn ${activeCardTab === 'HISTORY' ? 'active' : ''}" data-mgrctab="HISTORY">${FGM.L('mgrHistoryTitle')} (${hist.length})</button>
        </div>

        ${activeCardTab === 'HISTORY' ? historyHtml : overviewHtml}

        <div class="modal-actions">
          <button id="btnCloseMgrCard" class="primary">${FGM.L('btnClose')}</button>
        </div>
      `;

      modal.classList.remove('hidden');
      body.querySelectorAll('[data-mgrctab]').forEach(btn => {
        btn.onclick = () => this.openManagerCardModal(mgrId, btn.dataset.mgrctab);
      });
      this.bindClubInspectLinks(body);
      document.getElementById('btnCloseMgrCard').onclick = () => modal.classList.add('hidden');
    },

    openClubSquadModal(clubId) {
      const s = FGM.Career.state;
      const club = s?.clubs?.[clubId];
      if (!club) return;

      const allTabs = ['overview', 'squad', 'transfer', 'finances', 'leagues', 'cup', 'euro', 'coeff', 'board', 'museum', 'news'];
      allTabs.forEach(t => {
        const el = document.getElementById('tab' + t.charAt(0).toUpperCase() + t.slice(1));
        if (el) el.classList.add('hidden');
      });

      let viewEl = document.getElementById('tabClubInspect');
      if (!viewEl) {
        viewEl = document.createElement('section');
        viewEl.id = 'tabClubInspect';
        viewEl.className = 'card';
        const anchor = document.getElementById('tabOverview') || document.querySelector('#viewClub main') || document.getElementById('viewClub');
        if (anchor && anchor.parentNode) {
          anchor.parentNode.appendChild(viewEl);
        }
      }
      viewEl.classList.remove('hidden');

      const activeLid = FGM.Career.getClubActiveLeagueId(club);
      const league = FGM.Career.getLeagueMeta(activeLid) || FGM.Registry.getLeague(club.leagueId);
      const ovr = FGM.Rating.calcClubRating(club, s.players);
      const wageBill = FGM.Rating.calcClubWageBill(club, s.players);

      if (!club.lineup || club.lineup.length !== 11) {
        FGM.Rating.autoPickXI(club, s.players);
      }
      const slots = FGM.Rating.FORMATION_442;
      const xi = club.lineup || [];
      const xiSet = new Set(xi);

      const rows = [{ indices: [9, 10] }, { indices: [5, 6, 7, 8] }, { indices: [1, 2, 3, 4] }, { indices: [0] }];
      const pitchHtml = rows.map(r => `<div class="form-row">${r.indices.map(idx => {
        const slotPos = slots[idx], pid = xi[idx], p = s.players[pid];
        const eff = p ? FGM.Rating.getEffectiveOvr(p, slotPos) : 0;
        const posPen = p ? FGM.Rating.getPositionPenalty(p, slotPos) : 0;
        const fit = p ? Math.round(p.fitness !== undefined ? p.fitness : 100) : 100;
        const fitCol = fit >= 75 ? '#22c55e' : (fit >= 55 ? '#eab308' : (fit >= 50 ? '#ef4444' : '#7f1d1d'));
        const avail = p ? FGM.Rating.isPlayerAvailable(p) : false;
        const banCnt = p ? FGM.Rating.getCompBanCount(p) : 0;
        const isCap = p && club.captainId === p.id;
        const cls = ['xi-slot', posPen > 0 ? 'oop' : '', !avail ? 'invalid' : ''].join(' ');
        const warnTag = p ? (p.injuredWeeks > 0 ? ` <span style="color:#fca5a5;">🏥${p.injuredWeeks}${FGM.L('wkShort')}</span>` : (banCnt > 0 ? ` <span style="color:#fde047;">🟥${banCnt}${FGM.L('matchShort')}</span>` : (fit < 50 ? ` <span style="color:#fecaca;">🪫${fit}</span>` : ''))) : '';
        return `<div class="${cls}" ${p ? `data-pcard="${p.id}"` : ''} style="cursor:${p ? 'pointer' : 'default'};">
          <div class="xi-pos">${isCap ? '©️ ' : ''}${slotPos} ${p && p.pos !== slotPos ? `(${p.pos})` : ''}${warnTag}</div>
          <div class="xi-name">${p ? p.name : '-'}</div>
          <div class="xi-ovr">${eff}${posPen > 0 ? ` <span class="pen">(-${posPen})</span>` : ''}</div>
          ${p ? `<div class="xi-fit-bg"><div class="xi-fit-fill" style="width:${fit}%;background:${fitCol};"></div></div>` : ''}
        </div>`;
      }).join('')}</div>`).join('');

      const tbl = s.leagueTables[activeLid] || [];
      const rankIdx = tbl.findIndex(r => r.clubId === club.id);
      const tRow = rankIdx >= 0 ? tbl[rankIdx] : { o: 0, g: 0, b: 0, m: 0, gf: 0, ga: 0, pts: 0 };

      const sched = s.leagueSchedules[activeLid] || [];
      const playedList = [];
      const upcomingList = [];
      sched.forEach((roundMatches, rIdx) => {
        const pair = (roundMatches || []).find(m => m[0] === club.id || m[1] === club.id);
        if (!pair) return;
        const isHome = pair[0] === club.id;
        const oppId = isHome ? pair[1] : pair[0];
        const opp = s.clubs[oppId];
        if (!opp) return;

        if (pair[2] !== undefined && pair[3] !== undefined) {
          const gf = isHome ? pair[2] : pair[3];
          const ga = isHome ? pair[3] : pair[2];
          const resCol = gf > ga ? '#86efac' : (gf === ga ? '#fde047' : '#fca5a5');
          playedList.push(`<div class="finance-log-row">
            <span>${rIdx + 1}. ${isHome ? FGM.L('homeShort') : FGM.L('awayShort')} <span data-inspect-club="${opp.id}" style="display:inline-flex;align-items:center;gap:4px;">${FGM.SVG.crest(opp, 'sm')} <strong>${opp.short}</strong></span></span>
            <strong style="color:${resCol};">${gf} - ${ga}</strong>
          </div>`);
        } else {
          upcomingList.push(`<div class="finance-log-row">
            <span>${rIdx + 1}. ${isHome ? FGM.L('homeShort') : FGM.L('awayShort')} <span data-inspect-club="${opp.id}" style="display:inline-flex;align-items:center;gap:4px;">${FGM.SVG.crest(opp, 'sm')} <strong>${opp.short}</strong></span></span>
            <span style="color:var(--muted);">OVR ${FGM.Rating.calcClubRating(opp, s.players)}</span>
          </div>`);
        }
      });

      const recentHtml = playedList.slice(-5).reverse().join('') || `<span style="color:var(--muted);font-size:0.78rem;">-</span>`;
      const nextFixHtml = upcomingList.slice(0, 5).join('') || `<span style="color:var(--muted);font-size:0.78rem;">${FGM.L('leagueSchedDone')}</span>`;

      const squad = FGM.Rating.getClubPlayers(club, s.players)
        .slice()
        .sort((a, b) => ((xiSet.has(a.id) ? 0 : 1) - (xiSet.has(b.id) ? 0 : 1)) || b.ovr - a.ovr);

      const rowsHtml = squad.map(p => {
        const inXI = xiSet.has(p.id);
        const slotIdx = xi.indexOf(p.id);
        const isCap = club.captainId === p.id;
        const val = FGM.Rating.calcMarketValue(p);
        const roleLbl = FGM.Rating.getRoleLabel(p.status, true);
        const yrs = p.contractYears || 1;
        const nationName = (FGM.Career.getNationName && FGM.Career.getNationName(p.nat)) || '';

        let stHtml = inXI
          ? `<strong style="color:#86efac;">XI (${slots[slotIdx]})</strong>${isCap ? ' <span class="status-badge" style="background:rgba(245,197,24,0.25);color:var(--gold);">©️</span>' : ''}`
          : `<span style="color:var(--muted);">${FGM.L('reserveTag')}</span>`;

        Object.entries(p.bans || {}).forEach(([cKey, cnt]) => {
          if (cnt > 0) {
            const cLbl = cKey === 'LEAGUE' ? FGM.L('leagueLabel') : (cKey === 'CUP' ? FGM.L('domCupWord') : cKey);
            stHtml += ` <span class="status-badge status-ban">🟥 ${cLbl}: ${cnt}${FGM.L('matchShort')}</span>`;
          }
        });
        if (p.retiringEndOfSeason) stHtml += ` <span class="status-badge status-inj">${FGM.L('retiringBadge')}</span>`;
        if (p.wantsTransfer) stHtml += ` <span class="status-badge status-ban">${FGM.L('wantsTransferBadge')}</span>`;
        if (p.preContractClubId) stHtml += ` <span class="status-badge status-bosman">📝 ${s.clubs[p.preContractClubId]?.short}</span>`;
        if (p.isAcademy) stHtml += ` <span class="status-badge status-regen">${p.isWildcard ? FGM.L('acadWildBadge') : FGM.L('acadBadge')}</span>`;
        else if (p.isRegen) stHtml += ` <span class="status-badge status-regen">${FGM.L('regenTag')}</span>`;

        const fit = Math.round(p.fitness !== undefined ? p.fitness : 100);
        const fitTxtCol = fit >= 75 ? '#86efac' : (fit >= 55 ? '#fde047' : '#fca5a5');
        const injName = p.injuryType ? FGM.L(p.injuryType) : FGM.L('injuredTag');
        let healthBadge = `<span class="status-badge status-regen">${FGM.L('healthyBadge')}</span>`;
        if ((p.injuredWeeks || 0) > 0) healthBadge = `<span class="status-badge status-inj" title="${injName}">${FGM.L('injuredUpper')} (${p.injuredWeeks}${FGM.L('wkShort')})</span>`;
        else if (fit < 50) healthBadge = `<span class="status-badge" style="background:rgba(127,29,29,0.75);color:#fecaca;border:1px solid #991b1b;">${FGM.L('tiredBadge')}</span>`;
        const healthHtml = `${healthBadge} <small style="color:${fitTxtCol};font-weight:800;">| %${fit}</small>`;

        const conTxt = p.loanFromClubId
          ? `<span class="status-badge status-bosman">🤝 ${FGM.L('loanTag')}${s.clubs[p.loanFromClubId] ? ` (${s.clubs[p.loanFromClubId].short})` : ''}</span>`
          : (p.retiringEndOfSeason ? FGM.L('retiringShort') : `${yrs}${FGM.L('yrShort')}`);

        return `<tr>
          <td style="text-align:left;">
            <strong data-pcard="${p.id}">${p.name}</strong>
            ${nationName ? `<br><small style="color:var(--muted);font-size:0.68rem;">${nationName}</small>` : ''}
          </td>
          <td>${p.pos}</td>
          <td>${p.age}</td>
          <td><strong style="color:var(--gold);">${p.ovr}</strong></td>
          <td>${stHtml}</td>
          <td><span class="status-badge tier-starter">${roleLbl}</span></td>
          <td>${conTxt}</td>
          <td>${healthHtml}</td>
          <td style="color:var(--gold);"><strong>${fmtMoney(val)}</strong></td>
          <td>${fmtWage(p.wage)}</td>
        </tr>`;
      }).join('');

      const clubMgr = FGM.ManagerAI?.getClubManager?.(club, s);
      const mgrBadgeHtml = clubMgr
        ? ` • 👔 <span data-inspect-mgr="${clubMgr.id}" style="cursor:pointer;color:var(--gold);font-weight:800;text-decoration:underline dotted;">${clubMgr.name}</span>${clubMgr.retiringEndOfSeason ? ` <span class="status-badge status-inj">${FGM.L('retiringBadge')}</span>` : ''}`
        : ` • 👔 <span style="color:var(--muted);">${FGM.L('mgrCaretakerLbl')}</span>`;

      viewEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid var(--border);">
          <div style="display:flex;align-items:center;gap:12px;">
            ${FGM.SVG.crest(club, 'lg')}
            <div>
              <h2 style="margin:0;border:none;padding:0;font-size:1.2rem;">${club.name}</h2>
              <div style="font-size:0.8rem;color:var(--silver);margin-top:3px;">
                ${FGM.SVG.flag(club.countryId)} ${league ? `<span data-inspect-league="${activeLid}" style="cursor:pointer;font-weight:700;">${FGM.T(league.name)}</span>` : ''} • ${FGM.L('clubInspectStadium')}: <strong>${club.stadium || '-'}</strong>${mgrBadgeHtml}
              </div>
            </div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <div class="ctb-pill"><span>${FGM.L('stRank')}</span><strong>${rankIdx >= 0 ? `#${rankIdx + 1} (${tRow.pts} P)` : '-'}</strong></div>
            <div class="ctb-pill"><span>OVR</span><strong>${ovr}</strong></div>
            <div class="ctb-pill"><span>${FGM.L('repLbl')}</span><strong>${club.reputation}</strong></div>
            <div class="ctb-pill"><span>${FGM.L('budgetLbl')}</span><strong>${fmtMoney(club.budget)}</strong></div>
            <div class="ctb-pill"><span>${FGM.L('stWageBill')}</span><strong>${fmtMoney(wageBill)}</strong></div>
            <button id="btnCloseClubInspect" class="primary" style="margin-left:6px;">← ${FGM.L('btnClose')}</button>
          </div>
        </div>

        <div class="squad-layout">
          <div>
            <h3 style="margin-top:0;">4-4-2</h3>
            <div class="formation-pitch">${pitchHtml}</div>

            <div class="neg-box" style="margin-top:12px;">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">${league ? FGM.T(league.name) : FGM.L('leagueLabel')}</strong>
              <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);gap:6px;">
                <div class="stat-box" style="padding:6px;"><div class="val" style="font-size:0.95rem;">${rankIdx >= 0 ? '#' + (rankIdx + 1) : '-'}</div><div class="lbl">${FGM.L('stRank')}</div></div>
                <div class="stat-box" style="padding:6px;"><div class="val" style="font-size:0.95rem;">${tRow.pts}</div><div class="lbl">${FGM.L('tblPts')}</div></div>
                <div class="stat-box" style="padding:6px;"><div class="val" style="font-size:0.95rem;">${tRow.g}/${tRow.b}/${tRow.m}</div><div class="lbl">${FGM.L('stRecord')}</div></div>
                <div class="stat-box" style="padding:6px;"><div class="val" style="font-size:0.95rem;">${tRow.gf}:${tRow.ga}</div><div class="lbl">${FGM.L('stGoals')}</div></div>
              </div>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
              <div class="neg-box" style="margin:0;">
                <strong style="color:#86efac;display:block;margin-bottom:6px;font-size:0.78rem;">${FGM.L('matchdayResults', { w: tRow.o })}</strong>
                <div class="finance-log" style="max-height:175px;">${recentHtml}</div>
              </div>
              <div class="neg-box" style="margin:0;">
                <strong style="color:#7dd3fc;display:block;margin-bottom:6px;font-size:0.78rem;">${FGM.L('matchWord')} (+)</strong>
                <div class="finance-log" style="max-height:175px;">${nextFixHtml}</div>
              </div>
            </div>
          </div>

          <div style="overflow-x:auto;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
              <h3 style="margin:0;border:none;padding:0;">${FGM.L('squadLbl')} (${squad.length})</h3>
              <span style="font-size:0.76rem;color:#7dd3fc;">ℹ️ ${FGM.L('clubInspectClickPlayerHint')}</span>
            </div>
            <table>
              <thead>
                <tr>
                  <th style="text-align:left;">${FGM.L('tblPlayer')}</th>
                  <th>${FGM.L('tblPos')}</th>
                  <th>${FGM.L('tblAge')}</th>
                  <th>${FGM.L('tblOvr')}</th>
                  <th>${FGM.L('colStatus')}</th>
                  <th>${FGM.L('colSquadRole')}</th>
                  <th>${FGM.L('colContract')}</th>
                  <th>${FGM.L('colHealthFitness')}</th>
                  <th>${FGM.L('tblVal')}</th>
                  <th>${FGM.L('tblWage')}</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </div>
      `;

      viewEl.querySelectorAll('[data-pcard]').forEach(el => {
        el.onclick = e => {
          e.stopPropagation();
          if (FGM.UI.Squad && FGM.UI.Squad.openPlayerCardModal) {
            FGM.UI.Squad.openPlayerCardModal(el.dataset.pcard);
          }
        };
      });

      this.bindClubInspectLinks(viewEl);
	        viewEl.querySelectorAll('[data-inspect-league]').forEach(el => {
        el.onclick = e => {
          e.stopPropagation();
          const targetLid = el.dataset.inspectLeague;
          const targetMeta = FGM.Career.getLeagueMeta(targetLid) || FGM.Registry.getLeague(targetLid);
          if (!targetMeta) return;

          // Takım inceleme ekranını kapat ve Ligler sekmesine geç
          viewEl.classList.add('hidden');
          this.activeTab = 'leagues';
          this.leagueTab = 'table';

          document.querySelectorAll('#hubNavTabs .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === 'leagues'));
          document.querySelectorAll('#leagueSubTabs .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.ltab === 'table'));
          ['overview', 'squad', 'transfer', 'finances', 'leagues', 'cup', 'euro', 'coeff', 'board', 'museum', 'news'].forEach(t => {
            const id = 'tab' + t.charAt(0).toUpperCase() + t.slice(1);
            const tabEl = document.getElementById(id);
            if (tabEl) tabEl.classList.toggle('hidden', t !== 'leagues');
          });

          // Önce ülkeyi ve kademeyi render et, ardından alt grup varsa seçip puan durumunu aç
          const sel = document.getElementById('viewLeagueSelect');
          const gSel = document.getElementById('viewLeagueGroupSelect');
          this.renderLeaguesTab();
          if (sel) sel.value = `${targetMeta.countryId}::${targetMeta.tier}`;
          this.renderLeaguesTab();
          if (gSel && !gSel.classList.contains('hidden')) {
            gSel.value = targetLid;
            this.renderLeaguesTab();
          }
        };
      });
	  
      document.getElementById('btnCloseClubInspect').onclick = () => {
        viewEl.classList.add('hidden');
        this.switchTab(this.activeTab || 'leagues');
      };

      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
	
    renderFinances() {
      const s = FGM.Career.state, club = FGM.Career.getUserClub(), wageBill = FGM.Rating.calcClubWageBill(club, s.players), sponsorEst = FGM.Rating.calcWindowSponsorIncome(club);
      const proj = +(club.budget + sponsorEst - wageBill).toFixed(2), squadVal = +FGM.Rating.getClubPlayers(club, s.players).reduce((sum, p) => sum + FGM.Rating.calcMarketValue(p), 0).toFixed(2);
      document.getElementById('financeSummaryBar').innerHTML = `
        <div class="wallet-chip ${club.budget < 0 ? 'danger' : ''}"><div class="w-val">${fmtMoney(club.budget)}</div><div class="w-lbl">${FGM.L('curCash')}</div></div>
        <div class="wallet-chip"><div class="w-val">${fmtWage(wageBill)}</div><div class="w-lbl">${FGM.L('periodWage')}</div></div>
        <div class="wallet-chip ${proj < 0 ? 'danger' : ''}"><div class="w-val">${fmtMoney(proj)}</div><div class="w-lbl">${FGM.L('projWithTv', { amt: fmtMoney(sponsorEst) })}</div></div>
        <div class="wallet-chip"><div class="w-val">${fmtMoney(squadVal)}</div><div class="w-lbl">${FGM.L('squadVal')}</div></div>`;

      const canTerminate = FGM.Transfer.getOwnedPlayerCount(club, s) > FGM.Transfer.MIN_SQUAD;
      const ps = FGM.Rating.getClubPlayers(club, s.players).sort((a, b) =>
        ((b.wantsRaise || (b.unsettledRoleWeeks || 0) >= 4) ? 1 : 0) - ((a.wantsRaise || (a.unsettledRoleWeeks || 0) >= 4) ? 1 : 0) ||
        (a.contractYears || 1) - (b.contractYears || 1) ||
        b.wage - a.wage
      );

      document.getElementById('financeWageTable').innerHTML = `
        <table><thead><tr><th>${FGM.L('tblPlayer')}</th><th>${FGM.L('tblPos')}</th><th>OVR</th><th>${FGM.L('colSquadRole')}</th><th>${FGM.L('colContractLong')}</th><th>${FGM.L('tblWage')}</th><th>${FGM.L('tblVal')}</th><th>${FGM.L('tblAction')}</th></tr></thead><tbody>
          ${ps.map(p => {
            const yrs = p.contractYears || 1, locked = FGM.Transfer.isNegotiationLocked(p, s), val = FGM.Rating.calcMarketValue(p);
            const rSt = Number(p.status) || 0;
            const roleLbl = FGM.Rating.getRoleLabel(rSt, true);
            const roleCls = rSt === 1 ? 'tier-star' : (rSt === 2 ? 'tier-starter' : (rSt === 7 ? 'status-ban' : 'status-bosman'));
            const roleHtml = `<span class="status-badge ${roleCls}">${roleLbl}</span>`;

            let conHtml = `<strong style="color:${yrs <= 1 ? '#fca5a5' : '#86efac'};">${yrs} ${FGM.L('yearsWord')}</strong>`;
            if (p.retiringEndOfSeason) conHtml = `<span class="status-badge status-inj">${FGM.L('retiringBadge')}</span>`;
            else if (p.preContractClubId) conHtml += ` <span class="status-badge status-bosman">📝 ${s.clubs[p.preContractClubId]?.short}</span>`;
            else if (p.loanFromClubId) {
              const lp = s.clubs[p.loanFromClubId] ? ` (${s.clubs[p.loanFromClubId].short})` : '';
              conHtml = `<span class="status-badge status-bosman">🤝 ${FGM.L('loanTag')}${lp} (%${p.loanWagePct ?? 100})</span>`;
            }
            const isRoleUnhappy = (p.unsettledRoleWeeks || 0) >= 4 && !p.wantsTransfer;
            if (p.wantsRaise) conHtml += ` <span class="status-badge status-ban">${FGM.L('wantsRaiseBadge')}</span>`;
            if (isRoleUnhappy) conHtml += ` <span class="status-badge status-ban">${FGM.L('unsettledRoleBadge')}</span>`;
			
            const termLocked = FGM.Transfer.isTerminationLocked ? FGM.Transfer.isTerminationLocked(p, s) : false;
            let termBtnHtml = '';
            if (!p.loanFromClubId) {
              if (p.refusesExitThisSeason) {
                termBtnHtml = `<span class="status-badge status-ban" title="${FGM.L('termRefusesSeason', { player: p.name })}">🚫</span>`;
              } else if (termLocked) {
                termBtnHtml = `<span class="status-badge status-ban">${FGM.L('termLockedBadge', { w: p.termLockUntilWeek - s.week })}</span>`;
              } else if (canTerminate) {
                termBtnHtml = `<button type="button" class="danger sm-btn" data-term="${p.id}">${FGM.L('btnTerminateContract')}</button>`;
              }
            }

            let actHtml = `<span style="color:var(--muted);font-size:0.72rem;">-</span>`;
            if (p.wantsTransfer) {
              actHtml = `<span style="display:inline-flex;gap:5px;flex-wrap:wrap;justify-content:center;"><span class="status-badge status-ban">${FGM.L('wantsTransferBadge')}</span> ${termBtnHtml}</span>`;
            } else if (!p.retiringEndOfSeason && !p.loanFromClubId && !p.preContractClubId) {
              const renPart = locked
                ? `<span class="status-badge status-ban">🔒 ${p.negotiateLockUntilWeek - s.week}${FGM.L('wkShort')}</span>`
                : `<button type="button" class="${(yrs <= 1 || p.wantsRaise) ? 'primary' : ''} sm-btn" data-renew="${p.id}">${FGM.L('btnRenewContract')}</button>`;
              actHtml = `<span style="display:inline-flex;gap:5px;flex-wrap:wrap;justify-content:center;">${renPart} ${termBtnHtml}</span>`;
            } else if (termBtnHtml) {
              actHtml = termBtnHtml;
            }

            return `<tr class="${(p.wantsRaise || isRoleUnhappy) ? 'player-row' : ''}"><td><strong data-pcard="${p.id}">${p.name}</strong> <small style="color:var(--muted);">(${p.age})</small></td><td>${p.pos}</td><td>${p.ovr}</td><td>${roleHtml}</td><td>${conHtml}</td><td style="color:#fca5a5;"><strong>${fmtWage(p.wage)}</strong></td><td style="color:var(--gold);"><strong>${fmtMoney(val)}</strong></td><td>${actHtml}</td></tr>`;
          }).join('')}
        </tbody></table>`;

      document.querySelectorAll('#financeWageTable button[data-renew]').forEach(btn => {
        btn.onclick = () => {
          const p = s.players[btn.dataset.renew];
          if (p && FGM.UI.Transfer && FGM.UI.Transfer.openContractRenewalModal) {
            FGM.UI.Transfer.openContractRenewalModal(p, () => { this.refreshHeaderAndTopBar(); this.renderFinances(); });
          }
        };
      });

      document.querySelectorAll('#financeWageTable button[data-term]').forEach(btn => {
        btn.onclick = () => {
          const p = s.players[btn.dataset.term];
          if (p && FGM.UI.Transfer && FGM.UI.Transfer.openTerminationModal) {
            FGM.UI.Transfer.openTerminationModal(p, () => { this.refreshHeaderAndTopBar(); this.renderFinances(); });
          }
        };
      });

      document.querySelectorAll('#financeWageTable [data-pcard]').forEach(el => {
        el.onclick = e => {
          e.stopPropagation();
          if (FGM.UI.Squad && FGM.UI.Squad.openPlayerCardModal) {
            FGM.UI.Squad.openPlayerCardModal(el.dataset.pcard);
          }
        };
      });
    },


    renderNewsTab() {
      const s = FGM.Career.state, list = (s.news || []).filter(n => this.newsFilter === 'ALL' || n.type === this.newsFilter);
      document.getElementById('newsFeedList').innerHTML = list.length ? list.map(n => `
        <div class="news-item type-${n.type}"><span>${n.text}</span><span class="news-meta">${n.date} • S${n.season} ${FGM.L('wkShort').toUpperCase()}${n.week}</span></div>`).join('')
        : `<p style="color:var(--muted);">${FGM.L('noNewsMsg')}</p>`;
    },

    renderCompStatsHtml(compKey, title, filterOpts = {}) {
      const s = FGM.Career.state, cat = this.compStatCat || 'ALL';
      let leagueSet = null;
      if (filterOpts.leagueId) {
        const tblIds = (s.leagueTables[filterOpts.leagueId] || []).map(r => r.clubId);
        leagueSet = new Set(tblIds.length ? tblIds : (s.leagueClubIds[filterOpts.leagueId] || []));
      }
      const ps = Object.values(s.players).filter(p => {
        if (!p.compStats || !p.compStats[compKey]) return false;
        if (leagueSet && !leagueSet.has(p.clubId)) return false;
        if (filterOpts.countryId) {
          const cl = p.clubId ? s.clubs[p.clubId] : null;
          if (!cl || cl.countryId !== filterOpts.countryId) return false;
        }
        return true;
      });
      const cats = [
        { k: 'g', lbl: FGM.L('statGoalsCat'), col: 'var(--gold)', gkOnly: false },
        { k: 'a', lbl: FGM.L('statAssistsCat'), col: '#7dd3fc', gkOnly: false },
        { k: 'cs', lbl: FGM.L('statCsCat'), col: '#86efac', gkOnly: true },
        { k: 'yc', lbl: FGM.L('statYellowsCat'), col: '#fde047', gkOnly: false },
        { k: 'rc', lbl: FGM.L('statRedsCat'), col: '#fca5a5', gkOnly: false }
      ];
      const nav = `<div class="pill-tabs" id="compStatsCatTabs" style="margin-bottom:12px;">
        <button class="tab-btn ${cat === 'ALL' ? 'active' : ''}" data-cscat="ALL">📊 ${FGM.L('nfAll')}</button>
        ${cats.map(c => `<button class="tab-btn ${cat === c.k ? 'active' : ''}" data-cscat="${c.k}">${c.lbl}</button>`).join('')}
      </div>`;

      const buildTable = (cObj, limit) => {
        const rows = ps.filter(p => (!cObj.gkOnly || p.pos === 'KL') && (p.compStats[compKey][cObj.k] || 0) > 0)
          .sort((a, b) => b.compStats[compKey][cObj.k] - a.compStats[compKey][cObj.k] || (a.compStats[compKey].apps || 0) - (b.compStats[compKey].apps || 0))
          .slice(0, limit);
        if (!rows.length) return `<p style="color:var(--muted);font-size:0.8rem;">${FGM.L('noStatsData')}</p>`;
        const showLim = compKey === 'LEAGUE' && cObj.k === 'yc';
        return `<table><thead><tr><th>#</th><th>${FGM.L('tblPlayer')}</th><th>${FGM.L('tblTeam')}</th><th>${FGM.L('colApps')}</th><th>${cObj.lbl.split(' ')[0]}</th>${showLim ? `<th>${FGM.L('colLimit')}</th>` : ''}</tr></thead><tbody>
          ${rows.map((p, i) => {
            const cl = s.clubs[p.clubId];
            const limCell = showLim ? `<td>${p.banMatches > 0 ? `<span class="status-badge status-ban">${FGM.L('bannedTag')}</span>` : `${p.leagueYellowAccum || 0}/4`}</td>` : '';
            return `<tr class="${p.clubId === s.userClubId ? 'player-row' : ''}"><td>${i + 1}</td><td><strong data-pcard="${p.id}">${p.name}</strong> <small style="color:var(--muted);">(${p.pos})</small></td><td>${cl ? `${FGM.SVG.crest(cl, 'sm')} ${cl.short}` : '-'}</td><td>${p.compStats[compKey].apps || 0}</td><td><strong style="color:${cObj.col};">${p.compStats[compKey][cObj.k]}</strong></td>${limCell}</tr>`;
          }).join('')}
        </tbody></table>`;
      };

      const body = cat === 'ALL'
        ? `<div class="tables-grid">${cats.map(c => `<div class="group-card"><h4>${c.lbl}</h4>${buildTable(c, 10)}</div>`).join('')}</div>`
        : buildTable(cats.find(c => c.k === cat), 25);

      return `<h4 style="color:var(--gold);margin:0 0 10px 0;">📊 ${title} — ${FGM.L('statsWord')}</h4>${nav}${body}`;
    },

    bindCompStatsCat(rerenderFn) {
      document.querySelectorAll('#compStatsCatTabs .tab-btn').forEach(b => {
        b.onclick = () => { this.compStatCat = b.dataset.cscat; rerenderFn(); };
      });
      document.querySelectorAll('[data-pcard]').forEach(el => {
        el.onclick = e => {
          e.stopPropagation();
          if (FGM.UI.Squad && FGM.UI.Squad.openPlayerCardModal) {
            FGM.UI.Squad.openPlayerCardModal(el.dataset.pcard);
          }
        };
      });
    },


    renderCupTab() {
      const s = FGM.Career.state, sel = document.getElementById('viewCupCountrySelect');
      if (!sel.options.length) {
        const countries = FGM.Registry.getCountries().filter(c => s.domesticCups && s.domesticCups[c.id]);
        sel.innerHTML = countries.map(c => `<option value="${c.id}">${FGM.T(c.name)}</option>`).join('');
        const uCl = FGM.Career.getUserClub();
        const natIso = s.manager?.natTeamId && FGM.National ? FGM.National.getNationMeta(s.manager.natTeamId)?.iso : null;
        const defCid = uCl ? uCl.countryId : (countries.some(c => c.id === natIso) ? natIso : (countries[0]?.id || ''));
        if (defCid) sel.value = defCid;
        sel.onchange = () => this.renderCupTab();
      }
      const cid = sel.value, cup = s.domesticCups ? s.domesticCups[cid] : null, box = document.getElementById('cupTabContent');
      if (!cup) { box.innerHTML = `<p style="color:var(--muted);">${FGM.L('noCupData')}</p>`; return; }
      if (this.cupTab === 'stats') {
        box.innerHTML = this.renderCompStatsHtml('CUP', cup.name, { countryId: cid });
        this.bindCompStatsCat(() => this.renderCupTab());
        return;
      }
      const clubName = id => s.clubs[id]
        ? `<span data-inspect-club="${id}" style="display:inline-flex;align-items:center;gap:5px;">${FGM.SVG.crest(s.clubs[id], 'sm')} <span>${s.clubs[id].name}</span></span>`
        : '-';
      const renderCupRound = (title, arr) => !arr || !arr.length ? '' : `<h4 style="color:var(--gold);margin:12px 0 6px 0;">${title}</h4><div class="ko-grid">${arr.map(m => `<div class="ko-card ${(m.a === s.userClubId || m.b === s.userClubId) ? 'player-in' : ''}"><div class="ko-line ${m.winner === m.a ? 'win' : ''}"><span>${clubName(m.a)}</span><strong>${m.sA ?? '-'}</strong></div><div class="ko-line ${m.winner === m.b ? 'win' : ''}"><span>${clubName(m.b)}</span><strong>${m.sB ?? '-'}</strong></div>${m.note ? `<div style="font-size:0.68rem;color:#7dd3fc;text-align:center;">${m.note}</div>` : ''}</div>`).join('')}</div>`;
      const champHdr = cup.championId
        ? `<div class="neg-box" style="border-color:var(--gold);">${FGM.L('cupChampHdr', { cup: cup.name })} ${clubName(cup.championId)}</div>`
        : `<div class="neg-box">🏆 <strong>${cup.name}</strong> • ${FGM.L('stageWord')}: <strong>${this.formatStageName(cup.phase)}</strong></div>`;
      box.innerHTML = champHdr + renderCupRound(FGM.L('finalWord'), cup.final ? [cup.final] : []) + renderCupRound(FGM.L('sf'), cup.sf) + renderCupRound(FGM.L('qf'), cup.qf) + renderCupRound(FGM.L('round16'), cup.r16) + renderCupRound(FGM.L('round32'), cup.r32) + renderCupRound(FGM.L('round64'), cup.r64) + renderCupRound(FGM.L('prelimRound'), cup.prelim);
      this.bindClubInspectLinks(box);
    },

    renderLeaguesTab() {
      const s = FGM.Career.state;
      const sel = document.getElementById('viewLeagueSelect');
      const gSel = document.getElementById('viewLeagueGroupSelect');

      // Ülke & Kademe bazlı tek ana başlık listesi oluştur
      const tierEntries = [];
      FGM.Registry.getCountries().forEach(c => {
        FGM.Registry.getTierGroupsByCountry(c.id).forEach(tb => {
          tierEntries.push({ key: `${c.id}::${tb.tier}`, country: c, tb });
        });
      });

      const sig = tierEntries.map(e => e.key).join('|');
      if (sel.dataset.sig !== sig) {
        sel.dataset.sig = sig;
        const byCountry = {};
        tierEntries.forEach(e => { (byCountry[e.country.id] = byCountry[e.country.id] || []).push(e); });
        sel.innerHTML = Object.values(byCountry).map(arr => {
          const c = arr[0].country;
          const opts = arr.map(e => `<option value="${e.key}">${e.tb.parentName}${e.tb.isMulti ? ` (${e.tb.leagues.length} ${FGM.L('groupsWord')})` : ''}</option>`).join('');
          return `<optgroup label="${FGM.T(c.name)}">${opts}</optgroup>`;
        }).join('');

        const uCl = FGM.Career.getUserClub();
        const uActive = uCl ? FGM.Career.getClubActiveLeagueId(uCl) : null;
        const uMeta = uCl ? (FGM.Career.getLeagueMeta(uActive) || FGM.Registry.getLeague(uCl.leagueId)) : null;
        if (uMeta) {
          sel.value = `${uMeta.countryId}::${uMeta.tier}`;
        } else {
          const natIso = s.manager?.natTeamId && FGM.National ? FGM.National.getNationMeta(s.manager.natTeamId)?.iso : null;
          const matchEnt = tierEntries.find(e => e.country.id === natIso) || tierEntries[0];
          if (matchEnt) sel.value = matchEnt.key;
        }
        sel.onchange = () => { gSel.value = ''; this.renderLeaguesTab(); };
      }

      const [cid, tStr] = (sel.value || '').split('::');
      const tier = Number(tStr);
      const entry = tierEntries.find(e => e.country.id === cid && e.tb.tier === tier) || tierEntries[0];
      const tb = entry.tb;

      const splitSt = s.splitTiers?.[`${cid}_T${tier}`];
      const activePromoIds = (splitSt && splitSt.phase === 2)
        ? (splitSt.promoIds || [splitSt.promoId]).filter(pid => !!s.virtualLeagues?.[pid])
        : [];
      const hasPromo = activePromoIds.length > 0;

      let lid = tb.leagues[0].id;
      if (tb.isMulti || hasPromo) {
        const gOpts = [];
        activePromoIds.forEach((pid, idx) => {
          const suffix = activePromoIds.length > 1 ? ` (${String.fromCharCode(65 + idx)})` : '';
          gOpts.push({ id: pid, label: `🏆 ${FGM.L('promoGroupWord')}${suffix}` });
        });
        tb.leagues.forEach(l => gOpts.push({ id: l.id, label: FGM.Registry.getGroupLabel(l, tb.parentName) }));
		
        const gSig = gOpts.map(o => o.id).join('|');
        const prevG = gSel.value;
        if (gSel.dataset.sig !== gSig) {
          gSel.dataset.sig = gSig;
          gSel.innerHTML = gOpts.map(o => `<option value="${o.id}">${o.label}</option>`).join('');
          const uActive = FGM.Career.getClubActiveLeagueId(FGM.Career.getUserClub());
          gSel.value = gOpts.some(o => o.id === prevG) ? prevG : (gOpts.some(o => o.id === uActive) ? uActive : gOpts[0].id);
          gSel.onchange = () => this.renderLeaguesTab();
        }
        gSel.classList.remove('hidden');
        lid = gSel.value || gOpts[0].id;
      } else {
        gSel.classList.add('hidden');
        gSel.dataset.sig = '';
      }

      const box = document.getElementById('leagueViewContent');
      if (this.leagueTab === 'table') {
        box.innerHTML = this.buildStandingsTableHtml(lid, false);
        this.bindClubInspectLinks(box);
	  }
		else if (this.leagueTab === 'stats') {
        const lg = FGM.Career.getLeagueMeta(lid);
        box.innerHTML = this.renderCompStatsHtml('LEAGUE', lg ? FGM.T(lg.name) : FGM.L('leagueLabel'), { leagueId: lid });
        this.bindCompStatsCat(() => this.renderLeaguesTab());
      } else {
        const sched = s.leagueSchedules[lid] || [];
        let lastPlayedIdx = -1;
        for (let i = 0; i < sched.length; i++) {
          if (sched[i] && sched[i].some(m => m[2] !== undefined)) lastPlayedIdx = i;
        }
        const lr = Math.max(0, lastPlayedIdx);
        const matches = sched[lr] || [];
        box.innerHTML = `<div style="font-size:0.78rem;color:var(--silver);margin-bottom:8px;">${lastPlayedIdx >= 0 ? FGM.L('matchdayResults', { w: lr + 1 }) : FGM.L('matchdayNotPlayed')}</div><div class="ko-grid">${matches.map(m => {
          const hasSc = m[2] !== undefined && m[3] !== undefined;
          return `<div class="ko-card"><div class="ko-line"><span data-inspect-club="${m[0]}">${s.clubs[m[0]].name}</span><strong>${hasSc ? `${m[2]} - ${m[3]}` : 'vs'}</strong><span data-inspect-club="${m[1]}">${s.clubs[m[1]].name}</span></div></div>`;
        }).join('')}</div>`;
        this.bindClubInspectLinks(box);
      }
    },

    renderEuroTab() {
      const s = FGM.Career.state, box = document.getElementById('euroViewContent');
      const clubName = id => s.clubs[id]
        ? `<span data-inspect-club="${id}" style="display:inline-flex;align-items:center;gap:5px;">${FGM.SVG.crest(s.clubs[id], 'sm')} <span>${s.clubs[id].name}</span></span>`
        : '-';
      const koClubName = id => {
        const c = s.clubs[id];
        if (!c) return '-';
        const flagHtml = c.countryId ? `${FGM.SVG.flag(c.countryId)}<span style="color:var(--muted);">|</span>` : '';
        return `<span data-inspect-club="${id}" style="display:inline-flex;align-items:center;gap:5px;flex-wrap:nowrap;">${flagHtml}${FGM.SVG.crest(c, 'sm')}<span>${c.name}</span></span>`;
      };
      const renderKo = (title, arr) => !arr || !arr.length ? '' : `<h4 style="color:var(--gold);margin:12px 0 6px 0;">${title}</h4><div class="ko-grid">${arr.map(m => `<div class="ko-card ${(m.a === s.userClubId || m.b === s.userClubId) ? 'player-in' : ''}"><div class="ko-line ${m.winner === m.a ? 'win' : ''}">${koClubName(m.a)}<strong>${m.sA ?? '-'}</strong></div><div class="ko-line ${m.winner === m.b ? 'win' : ''}">${koClubName(m.b)}<strong>${m.sB ?? '-'}</strong></div>${m.note ? `<div style="font-size:0.68rem;color:#7dd3fc;text-align:center;">${m.note}</div>` : ''}</div>`).join('')}</div>`;

      if (this.euroTab === 'cl') {
        const subNav = `<div class="pill-tabs" id="clInnerSubTabs" style="margin-bottom:12px;">
          <button class="tab-btn ${this.clSubTab === 'bracket' ? 'active' : ''}" data-clsub="bracket">${FGM.L('clBracketTab')}</button>
          <button class="tab-btn ${this.clSubTab === 'stats' ? 'active' : ''}" data-clsub="stats">${FGM.L('clStatsTab')}</button>
        </div>`;
        if (this.clSubTab === 'stats') {
          box.innerHTML = subNav + this.renderCompStatsHtml('CL', FGM.L('clLabel'));
          this.bindCompStatsCat(() => this.renderEuroTab());
        } else {
          const cl = s.euro.cl, gKeys = Object.keys(cl.groups || {});
          const grpHtml = gKeys.length
            ? `<div class="tables-grid">` + gKeys.map(g => `<div class="group-card"><h4>${FGM.L('groupWord')} ${g}</h4><table><thead><tr><th>${FGM.L('tblTeam')}</th><th>${FGM.L('tblP')}</th><th>${FGM.L('tblGD')}</th><th>${FGM.L('tblPts')}</th></tr></thead><tbody>${cl.groups[g].map((r, i) => `<tr class="${i < 2 ? 'zone-cl' : (i === 2 ? 'zone-uefa' : '')} ${r.clubId === s.userClubId ? 'player-row' : ''}"><td>${clubName(r.clubId)}</td><td>${r.o}</td><td>${r.gf - r.ga}</td><td><strong>${r.pts}</strong></td></tr>`).join('')}</tbody></table></div>`).join('') + `</div>`
            : `<div class="neg-box">${FGM.L('clWaitGroupsMsg')} <strong>${FGM.L('clDirectLabel')}</strong> ${cl.directGroup.map(id => s.clubs[id] ? `<span data-inspect-club="${id}">${s.clubs[id].short}</span>` : '').join(', ')}</div>`;
          box.innerHTML = subNav + grpHtml
            + renderKo(FGM.L('finalWord'), cl.final ? [cl.final] : [])
            + renderKo(FGM.L('sf'), cl.sf)
            + renderKo(FGM.L('qf'), cl.qf)
            + renderKo(FGM.L('round16'), cl.r16)
            + renderKo(FGM.L('clQ3Title'), cl.q3)
            + renderKo(FGM.L('clQ2Title'), cl.q2);
        }
        box.querySelectorAll('#clInnerSubTabs .tab-btn').forEach(b => {
          b.onclick = () => { this.clSubTab = b.dataset.clsub; this.renderEuroTab(); };
        });
      } else if (this.euroTab === 'uefa') {
        const subNav = `<div class="pill-tabs" id="uefaInnerSubTabs" style="margin-bottom:12px;">
          <button class="tab-btn ${this.uefaSubTab === 'bracket' ? 'active' : ''}" data-uefasub="bracket">${FGM.L('uefaBracketTab')}</button>
          <button class="tab-btn ${this.uefaSubTab === 'stats' ? 'active' : ''}" data-uefasub="stats">${FGM.L('uefaStatsTab')}</button>
        </div>`;
        if (this.uefaSubTab === 'stats') {
          box.innerHTML = subNav + this.renderCompStatsHtml('UEFA', FGM.L('uefaLabel'));
          this.bindCompStatsCat(() => this.renderEuroTab());
        } else {
          const u = s.euro.uefa;
          const info = u.phase === 'WAIT_CL_GROUPS'
            ? `<div class="neg-box">${FGM.L('uefaWaitClGrpMsg')}</div>`
            : (u.phase === 'Q' || u.phase === 'WAIT_CL_Q3' ? `<div class="neg-box">${FGM.L('uefaWaitQualMsg')}</div>` : '');
          box.innerHTML = subNav + info
            + renderKo(FGM.L('finalWord'), u.final ? [u.final] : [])
            + renderKo(FGM.L('sf'), u.sf)
            + renderKo(FGM.L('qf'), u.qf)
            + renderKo(FGM.L('round16'), u.r16)
            + renderKo(FGM.L('uefaR32Title'), u.r32)
            + renderKo(FGM.L('uefaR2Title'), u.r2)
            + renderKo(FGM.L('uefaR1Title'), u.r1)
            + renderKo(FGM.L('uefaQTitle'), u.q);
        }
        box.querySelectorAll('#uefaInnerSubTabs .tab-btn').forEach(b => {
          b.onclick = () => { this.uefaSubTab = b.dataset.uefasub; this.renderEuroTab(); };
        });
      } else {
        box.innerHTML = s.euroHistory.length ? `<table><thead><tr><th>${FGM.L('seasonWord')}</th><th>${FGM.L('clLabel')}</th><th>${FGM.L('uefaLabel')}</th></tr></thead><tbody>${s.euroHistory.map(h => `<tr><td>${h.yearLabel}</td><td>🏆 <span data-inspect-club="${h.cl}">${s.clubs[h.cl]?.name || '-'}</span></td><td>🥈 <span data-inspect-club="${h.uefa}">${s.clubs[h.uefa]?.name || '-'}</span></td></tr>`).join('')}</tbody></table>` : `<p style="color:var(--muted);">${FGM.L('noEuroHist')}</p>`;
      }
      this.bindClubInspectLinks(box);
    },
	
    renderMuseumTab() {
      const s = FGM.Career.state, club = FGM.Career.getUserClub(), hist = s.leagueHistory || [];
      const trophies = { league: [], cup: [], cl: [], uefa: [] };
      hist.forEach(h => {
        if (h.userLeagueWinner === club.id) trophies.league.push(h.yearLabel);
        if (h.userCupWinner === club.id) trophies.cup.push(h.yearLabel);
        if (h.clWinner === club.id) trophies.cl.push(h.yearLabel);
        if (h.uefaWinner === club.id) trophies.uefa.push(h.yearLabel);
      });

      const trophyCard = (icon, title, yrs) => `
        <div class="neg-box" style="margin:0;text-align:center;border-color:${yrs.length ? 'var(--gold)' : 'var(--border)'};">
          <div style="font-size:1.7rem;">${icon}</div>
          <div style="font-weight:900;color:var(--gold);font-size:1.25rem;">${yrs.length}</div>
          <div style="font-size:0.8rem;font-weight:800;">${title}</div>
          <small style="color:var(--silver);display:block;margin-top:4px;">${yrs.length ? yrs.join(', ') : FGM.L('notWonYet')}</small>
        </div>`;

      const histRows = hist.map(h => {
        const wonAny = h.userLeagueWinner === h.userClubId || h.userCupWinner === h.userClubId || h.clWinner === h.userClubId || h.uefaWinner === h.userClubId;
        const scTxt = h.topScorer ? `${h.topScorer.name} (${h.topScorer.g}G)` : '-';
        return `<tr class="${wonAny ? 'player-row' : ''}">
          <td><strong>${h.yearLabel}</strong></td>
          <td>${h.userClubName}</td>
          <td>${h.userLeagueName}</td>
          <td><strong>#${h.userRank}</strong></td>
          <td>${h.userPts}</td>
          <td>${s.clubs[h.userLeagueWinner]?.short || '-'}</td>
          <td>${s.clubs[h.userCupWinner]?.short || '-'}</td>
          <td>${s.clubs[h.clWinner]?.short || '-'}</td>
          <td>${s.clubs[h.uefaWinner]?.short || '-'}</td>
          <td>${scTxt}</td>
        </tr>`;
      }).join('');

      const leagues = FGM.Registry.getAllLeagues(), selLid = this._museumLid || club.leagueId;
      const leagueHistRows = hist.map(h => {
        const cid = h.leagueWinners && h.leagueWinners[selLid], ch = cid ? s.clubs[cid] : null;
        return `<tr><td><strong>${h.yearLabel}</strong></td><td>${ch ? `${FGM.SVG.crest(ch, 'sm')} <strong>${ch.name}</strong>` : '-'}</td></tr>`;
      }).join('');

      document.getElementById('museumContentBox').innerHTML = `
        <h2>${FGM.L('museumTitle', { club: club.name })}</h2>
        <div class="stats-grid" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr));margin-bottom:16px;">
          ${trophyCard('🥇', FGM.L('trophyLeague'), trophies.league)}
          ${trophyCard('🏆', FGM.L('trophyCup'), trophies.cup)}
          ${trophyCard('🌟', FGM.L('clLabel'), trophies.cl)}
          ${trophyCard('🥈', FGM.L('uefaLabel'), trophies.uefa)}
        </div>
        <h3>${FGM.L('careerArchiveTitle')}</h3>
        <div style="overflow-x:auto;margin-bottom:16px;">
          ${hist.length ? `<table><thead><tr><th>${FGM.L('seasonWord')}</th><th>${FGM.L('tblTeam')}</th><th>${FGM.L('leagueLabel')}</th><th>${FGM.L('colRank')}</th><th>${FGM.L('tblPts')}</th><th>${FGM.L('colLeagueChamp')}</th><th>${FGM.L('colCup')}</th><th>CL</th><th>UEFA</th><th>${FGM.L('colOurTopScorer')}</th></tr></thead><tbody>${histRows}</tbody></table>`
            : `<p style="color:var(--muted);">${FGM.L('noSeasonHist')}</p>`}
        </div>
        <div class="league-select-row">
          <h3 style="margin:0;border:none;padding:0;">${FGM.L('leagueChampsHistTitle')}</h3>
          <select id="museumLeagueSel">${leagues.map(l => `<option value="${l.id}" ${l.id === selLid ? 'selected' : ''}>${FGM.T(l.name)}</option>`).join('')}</select>
        </div>
        <div style="overflow-x:auto;">
          ${hist.length ? `<table><thead><tr><th>${FGM.L('seasonWord')}</th><th>${FGM.L('championWord')}</th></tr></thead><tbody>${leagueHistRows}</tbody></table>` : `<p style="color:var(--muted);">${FGM.L('noRecords')}</p>`}
        </div>`;

      document.getElementById('museumLeagueSel').onchange = e => {
        this._museumLid = e.target.value;
        this.renderMuseumTab();
      };
    },

    renderCoeffTab() {
      const s = FGM.Career.state, club = FGM.Career.getUserClub(), ur = FGM.EuroCups.initUefaRanking(s);
      const liveRows = FGM.EuroCups.getLiveRankedCountries(s), yCols = ur.yearLabels.slice(1);
      const rowsHtml = liveRows.map((r, idx) => {
        const rank = idx + 1, q = FGM.EuroCups.getCountryQuota(rank), isUser = club && r.countryId === club.countryId;
        const clTot = q.clDirect + q.clQ3 + q.clQ2, uefaTot = q.uefaR1 + q.uefaQ, isOpen = this.expandedCoeffCid === r.countryId;
        const mainRow = `<tr class="${isUser ? 'player-row' : ''} ${rank <= 3 ? 'zone-cl' : (rank <= 10 ? 'zone-uefa' : '')}" data-coeff-cid="${r.countryId}" style="cursor:pointer;">
          <td><strong>${rank}.</strong> ${FGM.SVG.flag(r.countryId)} ${FGM.T(r.name)} <small style="color:var(--muted);">${isOpen ? '▴' : '▾'}</small></td>
          ${r.years.slice(1).map(v => `<td>${v.toFixed(3)}</td>`).join('')}
          <td style="color:#7dd3fc;"><strong>${r.curSeason.toFixed(3)}</strong></td>
          <td><strong style="color:var(--gold);">${r.live5Yr.toFixed(3)}</strong></td>
          <td><strong>CL ${clTot} • UEFA ${uefaTot}</strong></td></tr>`;
        const detRow = isOpen ? `<tr class="coeff-detail-row"><td colspan="${yCols.length + 4}" style="background:rgba(4,11,18,0.85);text-align:left;padding:8px 12px;color:var(--silver);font-size:0.79rem;">
          ${FGM.L('coeffDetailRow', { clD: q.clDirect, clQ3: q.clQ3, clQ2: q.clQ2, uR1: q.uefaR1, uQ: q.uefaQ })}
        </td></tr>` : '';
        return mainRow + detRow;
      }).join('');

      document.getElementById('coeffContentBox').innerHTML = `
        <h2>${FGM.L('coeffTitle')}</h2>
        <div style="overflow-x:auto;"><table><thead><tr>
          <th>${FGM.L('selCountry')}</th>${yCols.map(y => `<th>${y}</th>`).join('')}<th>${ur.currentYearLabel} (${FGM.L('liveWord')})</th><th>${FGM.L('col5YrTotal')}</th><th>${FGM.L('colNextQuota')}</th>
        </tr></thead><tbody>${rowsHtml}</tbody></table></div>`;

      document.querySelectorAll('#coeffContentBox tr[data-coeff-cid]').forEach(tr => {
        tr.onclick = () => {
          const cid = tr.dataset.coeffCid;
          this.expandedCoeffCid = this.expandedCoeffCid === cid ? null : cid;
          this.renderCoeffTab();
        };
      });
    },

    triggerSeasonEnd() {
      const rep = FGM.Career.finalizeSeasonAndAdvance(), s = FGM.Career.state, modal = document.getElementById('seasonEndModal'), body = document.getElementById('seasonEndModalBody');
      const nextLbl = rep.sacked ? FGM.L('btnViewJobOffers') : FGM.L('startNextSeason');

      const showPage2 = () => {
        const sorted = (rep.userProgressed || []).slice().sort((a, b) => b.delta - a.delta || b.newOvr - a.newOvr);
        body.innerHTML = `
          <h2>${FGM.L('seasonProgTitle', { yr: rep.yearLabel })}</h2>
          <div style="max-height:58vh;overflow-y:auto;">
            <table><thead><tr><th>${FGM.L('tblPlayer')}</th><th>${FGM.L('tblPos')}</th><th>${FGM.L('tblAge')}</th><th>${FGM.L('colOldOvr')}</th><th>${FGM.L('colNewOvr')}</th><th>${FGM.L('colChange')}</th></tr></thead><tbody>
              ${sorted.map(u => {
                const col = u.delta > 0 ? '#86efac' : (u.delta < 0 ? '#fca5a5' : 'var(--silver)');
                const dTxt = u.delta > 0 ? `+${u.delta}` : `${u.delta}`;
                return `<tr><td><strong>${u.name}</strong></td><td>${u.pos}</td><td>${u.age}</td><td>${u.oldOvr}</td><td><strong style="color:var(--gold);">${u.newOvr}</strong></td><td><strong style="color:${col};">${dTxt}</strong></td></tr>`;
              }).join('')}
            </tbody></table>
          </div>
          <div class="modal-actions">
            <button id="btnSeasonP1">${FGM.L('btnBackSummary')}</button>
            <button id="btnConfirmNextSeason" class="primary">${nextLbl}</button>
          </div>`;
        document.getElementById('btnSeasonP1').onclick = showPage1;
        document.getElementById('btnConfirmNextSeason').onclick = () => {
          modal.classList.add('hidden');
          if (rep.sacked) {
            this.openSackedModal();
          } else if (rep.startedFinals && FGM.UI.National && Number(s.manager?.natTeamId) > 0) {
            this.refreshHeaderAndTopBar();
            FGM.UI.National.subTab = 'FINALS';
            this.switchTab('national');     
          } else {
            this.refreshHeaderAndTopBar();
            this.renderActiveTab();
          }
        };
      };

      const showPage1 = () => {
        body.innerHTML = `
          <h2>${FGM.L('seasonEndTitle')} (${rep.yearLabel})</h2>
          ${rep.boardOutcome ? `<div class="neg-box" style="border-color:${rep.sacked ? '#ef4444' : 'var(--gold)'};"><strong>${FGM.L('boardEvalLbl')}</strong> ${rep.boardOutcome}</div>` : ''}
          <div class="neg-box">
            <strong>🥇 ${rep.userLeagueName || FGM.L('leagueLabel')} ${FGM.L('championWord')}:</strong> ${s.clubs[rep.userLeagueWinner]?.name || '-'}<br>
            <strong>🏆 ${rep.userCupName || FGM.L('domCupWord')} ${FGM.L('championWord')}:</strong> ${s.clubs[rep.userCupWinner]?.name || '-'}<br>
            <strong>🏆 ${FGM.L('clLabel')}:</strong> ${s.clubs[rep.clWinner]?.name || '-'}<br>
            <strong>🥈 ${FGM.L('uefaLabel')}:</strong> ${s.clubs[rep.uefaWinner]?.name || '-'}
          </div>
          <div class="neg-box"><strong>${FGM.L('bosmanExpiriesTitle')}</strong><br>${FGM.L('bosmanMovesLbl')} ${rep.bosmanMoves.slice(0, 6).map(b => `${b.name} → ${b.to}`).join(' • ') || FGM.L('noneWord')}<br>${FGM.L('releasedPlayersLbl', { n: rep.expiredToFree.length })}</div>
          <div class="neg-box">${FGM.L('retiredRegenSummary', { ret: rep.retiredCount, reg: rep.regensSpawned.length })}</div>
          <div class="modal-actions"><button id="btnGoSeasonP2" class="primary">${FGM.L('btnSeeSquadProg')}</button></div>`;
        document.getElementById('btnGoSeasonP2').onclick = showPage2;
      };

      modal.classList.remove('hidden');
      showPage1();
    },
	    openNationalDeadlineModal() {
      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');
      body.innerHTML = `
        <h2>📋 ${FGM.L('natDeadlineTitle')}</h2>
        <div class="neg-box" style="border-color:var(--gold);">
          ${FGM.L('natDeadlineDesc')}
        </div>
        <div class="modal-actions">
          <button id="btnGoNatDeadline" class="success">📋 ${FGM.L('btnGoNatSquadSelect')}</button>
        </div>`;
      modal.classList.remove('hidden');
      document.getElementById('btnGoNatDeadline').onclick = () => {
        modal.classList.add('hidden');
        this.switchTab('national');
        if (FGM.UI.National) {
          FGM.UI.National.subTab = 'SQUAD';
          FGM.UI.National.render();
        }
      };
    },
    renderManagerTab() {
      const s = FGM.Career.state, mgr = s.manager || {};
      const club = FGM.Career.getUserClub();
      const nid = Number(mgr.natTeamId) || 0;
      const n1Name = FGM.Career.getNationName(mgr.nat1);
      const n2Id = Number(mgr.nat2) || 0;
      const n2Name = n2Id ? FGM.Career.getNationName(n2Id) : '';
      const offers = mgr.jobOffers || [];
      const subTab = this.managerSubTab || 'OVERVIEW';

      const st = mgr.stats || { matches: 0, w: 0, d: 0, l: 0, trophies: 0 };
      const winRate = st.matches > 0 ? Math.round((st.w / st.matches) * 100) : 0;

      const attrDefs = [
        { key: 'manMgt', lbl: FGM.L('attrManMgt') },
        { key: 'tacKnow', lbl: FGM.L('attrTacKnow') },
        { key: 'motivating', lbl: FGM.L('attrMotivating') },
        { key: 'discipline', lbl: FGM.L('attrDiscipline') },
        { key: 'youngsters', lbl: FGM.L('attrYoungsters') },
        { key: 'business', lbl: FGM.L('attrBusiness') }
      ];

      const attrsHtml = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:9px;margin-bottom:16px;">
          ${attrDefs.map(a => {
            const val = mgr[a.key] ?? 10;
            const xp = Math.min(99, Math.round(mgr.attrXp?.[a.key] || 0));
            const col = val >= 17 ? '#4ade80' : (val >= 13 ? '#facc15' : '#7dd3fc');
            return `<div class="neg-box" style="margin:0;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
                <strong style="font-size:0.83rem;">${a.lbl}</strong>
                <strong style="color:${col};font-size:1rem;">${val} / 20</strong>
              </div>
              <div class="hold-bar-bg" title="XP: %${xp}"><div style="width:${xp}%;height:100%;background:${col};"></div></div>
            </div>`;
          }).join('')}
        </div>`;

      const hist = Array.isArray(mgr.history) ? mgr.history.slice().reverse() : [];
      const reasonMap = {
        SEASON: FGM.L('mgrHistSeason'),
        SACKED: FGM.L('mgrHistSacked'),
        RESIGNED: FGM.L('mgrHistResigned'),
        RETIRED: FGM.L('mgrHistRetired'),
        UNEMPLOYED: FGM.L('mgrHistUnemployed')
      };

      const histHtml = hist.length
        ? `<div style="overflow-x:auto;">
            <table>
              <thead>
                <tr>
                  <th>${FGM.L('seasonWord')}</th>
                  <th style="text-align:left;">${FGM.L('tblTeam')}</th>
                  <th>${FGM.L('colRank')}</th>
                  <th>${FGM.L('colStatus')}</th>
                </tr>
              </thead>
              <tbody>
                ${hist.map(h => {
                  const isUnemp = h.reason === 'UNEMPLOYED' || !h.clubName;
                  const teamCell = isUnemp
                    ? `<span style="color:var(--muted);font-style:italic;">${FGM.L('mgrHistUnemployed')}</span>`
                    : (h.clubId && s.clubs[h.clubId] ? `<span data-inspect-club="${h.clubId}" style="cursor:pointer;">${h.clubName}</span>` : h.clubName);
                  return `<tr>
                    <td><strong>${h.yearLabel || ('S' + h.season)}</strong></td>
                    <td style="text-align:left;">${teamCell}</td>
                    <td>${h.rank ? `#${h.rank}` : '-'}</td>
                    <td>${reasonMap[h.reason] || h.reason || '-'}</td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>`
        : `<p style="color:var(--muted);font-size:0.82rem;">${FGM.L('mgrNoHistoryMsg')}</p>`;

      const offersHtml = offers.length
        ? offers.map(o => {
            if (o.kind === 'CLUB') {
              const oc = s.clubs[o.targetId];
              const oOvr = oc ? FGM.Rating.calcClubRating(oc, s.players) : '-';
              const oBud = oc ? fmtMoney(oc.budget) : '-';
              const oSq = oc ? (oc.roster || []).length : '-';
              const lg = oc ? (FGM.Career.getLeagueMeta(oc.leagueId) || FGM.Registry.getLeague(oc.leagueId)) : null;
              return `
                <div class="neg-box" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    ${oc ? FGM.SVG.crest(oc, 'md') : '🏟️'}
                    <div>
                      <strong>${o.name}</strong> <small style="color:var(--silver);">(${lg ? FGM.T(lg.name) : (o.leagueName || '')})</small><br>
                      <small style="color:var(--gold);">OVR: <strong>${oOvr}</strong> • ${FGM.L('repLbl')}: <strong>${o.rep}</strong> • ${FGM.L('budgetLbl')}: <strong>${oBud}</strong> • ${FGM.L('squadLbl')}: <strong>${oSq}</strong> • ${FGM.L('natTargetLbl')}: <strong>${o.targetDesc || '-'}</strong></small>
                    </div>
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <button class="primary sm-btn" data-inspect-club="${o.targetId}">🔍 ${FGM.L('squadLbl')}</button>
                    <button class="success sm-btn" data-acc-mgr-job="${o.id}">${FGM.L('btnAcceptJob')}</button>
                    <button class="danger sm-btn" data-rej-mgr-job="${o.id}">${FGM.L('btnRejectOffer')}</button>
                  </div>
                </div>`;
            } else {
              const nm = FGM.National?.getNationMeta(o.targetId);
              const nOvr = FGM.National ? FGM.National.calcNationalRating(o.targetId, s) : '-';
              return `
                <div class="neg-box" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    ${nm ? FGM.SVG.flag(nm.iso) : '🌍'}
                    <div>
                      <strong>${o.name}</strong> <small style="color:var(--silver);">(${nm?.conf || 'FIFA'})</small><br>
                      <small style="color:var(--gold);">OVR: <strong>${nOvr}</strong> • ${FGM.L('repLbl')}: <strong>${o.rep}</strong> • ${FGM.L('natTargetLbl')}: <strong>${o.targetDesc || '-'}</strong></small>
                    </div>
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <button class="primary sm-btn" data-inspect-nat="${o.targetId}">🔍 ${FGM.L('squadLbl')}</button>
                    <button class="success sm-btn" data-acc-mgr-job="${o.id}">${FGM.L('btnAcceptJob')}</button>
                    <button class="danger sm-btn" data-rej-mgr-job="${o.id}">${FGM.L('btnRejectOffer')}</button>
                  </div>
                </div>`;
            }
          }).join('')
        : `<p style="color:var(--muted);">${FGM.L('natNoOffersMsg')}</p>`;

      const subNavHtml = `
        <div class="pill-tabs" style="margin-bottom:14px;">
          <button type="button" class="tab-btn ${subTab === 'OVERVIEW' ? 'active' : ''}" data-mgrsub="OVERVIEW">${FGM.L('pCardTabOverview')}</button>
          <button type="button" class="tab-btn ${subTab === 'HISTORY' ? 'active' : ''}" data-mgrsub="HISTORY">${FGM.L('mgrHistoryTitle')} (${hist.length})</button>
        </div>`;

      const overviewBodyHtml = `
        <div class="stats-grid" style="grid-template-columns:repeat(auto-fit,minmax(165px,1fr));margin-bottom:14px;">
          <div class="stat-box"><div class="val" style="font-size:1rem;">👔 ${mgr.name || 'Manager'}</div><div class="lbl">${mgr.dob || '-'}</div></div>
          <div class="stat-box"><div class="val" style="color:#86efac;">${mgr.localReps?.[mgr.nat1] ?? 30}</div><div class="lbl">${FGM.L('localRepCountry', { country: n1Name })}</div></div>
          ${n2Id ? `<div class="stat-box"><div class="val" style="color:#7dd3fc;">${mgr.localReps?.[n2Id] ?? 20}</div><div class="lbl">${FGM.L('localRepCountry', { country: n2Name })}</div></div>` : ''}
          <div class="stat-box"><div class="val" style="color:var(--gold);">${mgr.globalRep ?? 10}</div><div class="lbl">${FGM.L('mgrGlobalRepLbl')}</div></div>
          <div class="stat-box">
            <div class="val" style="font-size:0.95rem;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;">${club ? `${FGM.SVG.crest(club, 'sm')} <span>${club.short}</span>` : '-'}</div>
            <div class="lbl">${FGM.L('tblTeam')}</div>
            ${club ? `<button id="btnResignClub" class="danger sm-btn" style="margin-top:6px;">${FGM.L('btnResignJob')}</button>` : ''}
          </div>
          <div class="stat-box">
            <div class="val" style="font-size:0.95rem;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;">${(() => { const nm = nid && FGM.National ? FGM.National.getNationMeta(nid) : null; return nid ? `${nm ? FGM.SVG.flag(nm.iso) : '🌍'} <span>${FGM.Career.getNationName(nid)}</span>` : FGM.L('natNoJob'); })()}</div>
            <div class="lbl">${FGM.L('tabNational')}</div>
            ${nid ? `<button id="btnResignNat" class="danger sm-btn" style="margin-top:6px;">${FGM.L('btnResignJob')}</button>` : ''}
          </div>
        </div>

        <div class="stats-grid" style="grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:14px;">
          <div class="stat-box"><div class="val">${st.matches}</div><div class="lbl">${FGM.L('colApps')}</div></div>
          <div class="stat-box"><div class="val" style="color:#86efac;">${st.w}</div><div class="lbl">${FGM.L('tblW')}</div></div>
          <div class="stat-box"><div class="val" style="color:#fde047;">${st.d}</div><div class="lbl">${FGM.L('tblD')}</div></div>
          <div class="stat-box"><div class="val" style="color:#fca5a5;">${st.l}</div><div class="lbl">${FGM.L('tblL')}</div></div>
          <div class="stat-box"><div class="val" style="color:var(--gold);">🏆 ${st.trophies}</div><div class="lbl">${FGM.L('mgrWinRateLbl')}: %${winRate}</div></div>
        </div>

        <h3>${FGM.L('mgrAttrsTitle')}</h3>
        ${attrsHtml}

        <h3>${FGM.L('mgrJobOffersTitle')} (${offers.length})</h3>
        ${offersHtml}`;

      document.getElementById('managerContentBox').innerHTML = `
        <h2>${FGM.L('mgrProfileTitle')}</h2>
        ${subNavHtml}
        ${subTab === 'HISTORY' ? histHtml : overviewBodyHtml}`;

      document.querySelectorAll('#managerContentBox [data-mgrsub]').forEach(btn => {
        btn.onclick = () => {
          this.managerSubTab = btn.dataset.mgrsub;
          this.renderManagerTab();
        };
      });

      this.bindClubInspectLinks(document.getElementById('managerContentBox'));
      document.querySelectorAll('#managerContentBox [data-inspect-nat]').forEach(el => {
        el.onclick = () => FGM.UI.National?.openNationInspectModal?.(Number(el.dataset.inspectNat));
      });
      document.querySelectorAll('#managerContentBox [data-acc-mgr-job]').forEach(btn => {
        btn.onclick = () => {
          const offer = (s.manager?.jobOffers || []).find(x => x.id === btn.dataset.accMgrJob);
          if (offer) this.openJobOfferPreviewModal(offer);
        };
      });
      document.querySelectorAll('#managerContentBox [data-rej-mgr-job]').forEach(btn => {
        btn.onclick = () => {
          FGM.Career.rejectManagerJobOffer(btn.dataset.rejMgrJob);
          this.refreshHeaderAndTopBar();
          this.renderManagerTab();
        };
      });

      const askResign = kind => {
        const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');
        body.innerHTML = `
          <h2>⚠️ ${FGM.L('btnResignJob')}</h2>
          <div class="neg-box" style="border-color:#ef4444;">${FGM.L('resignConfirmMsg')}</div>
          <div class="modal-actions">
            <button id="btnCancelResign">${FGM.L('cancel')}</button>
            <button id="btnConfirmResign" class="danger">${FGM.L('btnResignJob')}</button>
          </div>`;
        modal.classList.remove('hidden');
        document.getElementById('btnCancelResign').onclick = () => modal.classList.add('hidden');
        document.getElementById('btnConfirmResign').onclick = () => {
          if (FGM.Career.resignFromJob(kind)) {
            modal.classList.add('hidden');
            this.refreshHeaderAndTopBar();
            this.switchTab('overview');
          }
        };
      };

      const resClBtn = document.getElementById('btnResignClub');
      if (resClBtn) resClBtn.onclick = () => askResign('CLUB');
      const resNatBtn = document.getElementById('btnResignNat');
      if (resNatBtn) resNatBtn.onclick = () => askResign('NATIONAL');
    },

    openJobOfferPreviewModal(offer) {
      const s = FGM.Career.state;
      const modal = document.getElementById('transferModal'), body = document.getElementById('transferModalBody');

      if (offer.kind === 'CLUB') {
        const oc = s.clubs[offer.targetId];
        if (!oc) return;
        const activeLid = FGM.Career.getClubActiveLeagueId(oc);
        const lg = FGM.Career.getLeagueMeta(activeLid) || FGM.Registry.getLeague(oc.leagueId);
        const tbl = s.leagueTables[activeLid] || [];
        const rIdx = tbl.findIndex(r => r.clubId === oc.id);
        const ovr = FGM.Rating.calcClubRating(oc, s.players);
        const wageBill = FGM.Rating.calcClubWageBill(oc, s.players);
        const sqList = FGM.Rating.getClubPlayers(oc, s.players).slice().sort((a, b) => b.ovr - a.ovr);

        // Mevcut kulüp hedeflerini önizle
        const totalTeams = tbl.length || 18;
        const repRankEst = Math.max(1, Math.min(totalTeams, Math.round(totalTeams * (1 - ((oc.reputation || 60) - 45) / 55))));
        const expText = repRankEst <= 2 ? FGM.L('championWord') : (repRankEst <= 5 ? `Top ${repRankEst}` : `#${Math.min(totalTeams - 2, repRankEst + 2)}`);

        body.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
            ${FGM.SVG.crest(oc, 'lg')}
            <div>
              <h2 style="margin:0;border:none;padding:0;">${oc.name}</h2>
              <div style="font-size:0.82rem;color:var(--silver);">${FGM.SVG.flag(oc.countryId)} ${lg ? FGM.T(lg.name) : ''} • ${FGM.L('stRank')}: <strong>${rIdx >= 0 ? `#${rIdx + 1}` : '-'}</strong></div>
            </div>
          </div>
          <div class="stats-grid" style="grid-template-columns:repeat(auto-fit,minmax(125px,1fr));margin-bottom:10px;">
            <div class="stat-box"><div class="val">OVR ${ovr}</div><div class="lbl">${FGM.L('repLbl')}: ${oc.reputation}</div></div>
            <div class="stat-box"><div class="val" style="color:#86efac;">${fmtMoney(oc.budget)}</div><div class="lbl">${FGM.L('budgetLbl')}</div></div>
            <div class="stat-box"><div class="val" style="color:#fca5a5;">${fmtWage(wageBill)}</div><div class="lbl">${FGM.L('stWageBill')}</div></div>
            <div class="stat-box"><div class="val">${sqList.length}</div><div class="lbl">${FGM.L('squadLbl')}</div></div>
          </div>
          <div class="neg-box" style="border-color:var(--gold);margin-bottom:10px;">
            <strong style="color:var(--gold);display:block;margin-bottom:4px;">${FGM.L('boardLeagueExp')}: ${expText}</strong>
            <small style="color:var(--silver);">${FGM.L('clubInspectStadium')}: ${oc.stadium || '-'}</small>
          </div>
          <div style="max-height:30vh;overflow-y:auto;margin-bottom:10px;">
            <table><thead><tr><th style="text-align:left;">${FGM.L('tblPlayer')}</th><th>${FGM.L('tblPos')}</th><th>${FGM.L('tblAge')}</th><th>${FGM.L('tblOvr')}</th><th>${FGM.L('tblWage')}</th></tr></thead><tbody>
              ${sqList.slice(0, 14).map(p => `<tr><td style="text-align:left;"><strong>${p.name}</strong></td><td>${p.pos}</td><td>${p.age}</td><td><strong style="color:var(--gold);">${p.ovr}</strong></td><td>${fmtWage(p.wage)}</td></tr>`).join('')}
            </tbody></table>
          </div>
          <div class="modal-actions">
            <button id="btnCancelJobPrev">${FGM.L('cancel')}</button>
            <button id="btnConfirmJobPrev" class="success">✅ ${FGM.L('btnAcceptJob')}</button>
          </div>`;
      } else {
        const nm = FGM.National?.getNationMeta(offer.targetId);
        const nt = s.national?.teams?.[offer.targetId];
        const nOvr = FGM.National ? FGM.National.calcNationalRating(offer.targetId, s) : '-';
        FGM.National?.ensureLocalPool?.(offer.targetId, s, false);
        const pool = FGM.National ? FGM.National.getEligiblePool(offer.targetId, s).slice().sort((a, b) => (b.ovr || 50) - (a.ovr || 50)) : [];

        body.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
            ${nm ? FGM.SVG.flag(nm.iso) : '🌍'}
            <div>
              <h2 style="margin:0;border:none;padding:0;">${offer.name}</h2>
              <div style="font-size:0.82rem;color:var(--silver);">${nm?.conf || 'FIFA'} • ${FGM.L('repLbl')}: <strong>${offer.rep}</strong></div>
            </div>
          </div>
          <div class="stats-grid" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr));margin-bottom:10px;">
            <div class="stat-box"><div class="val">OVR ${nOvr}</div><div class="lbl">${FGM.L('tblOvr')}</div></div>
            <div class="stat-box"><div class="val" style="font-size:0.95rem;color:var(--gold);">${offer.targetDesc || '-'}</div><div class="lbl">${FGM.L('natTargetLbl')}</div></div>
            <div class="stat-box"><div class="val">${pool.length}</div><div class="lbl">${FGM.L('natPoolTitle')}</div></div>
          </div>
          <div style="max-height:30vh;overflow-y:auto;margin-bottom:10px;">
            <table><thead><tr><th style="text-align:left;">${FGM.L('tblPlayer')}</th><th>${FGM.L('tblPos')}</th><th>${FGM.L('tblAge')}</th><th>${FGM.L('tblOvr')}</th></tr></thead><tbody>
              ${pool.slice(0, 14).map(p => `<tr><td style="text-align:left;"><strong>${p.name}</strong></td><td>${p.pos}</td><td>${p.age}</td><td><strong style="color:var(--gold);">${p.ovr}</strong></td></tr>`).join('')}
            </tbody></table>
          </div>
          <div class="modal-actions">
            <button id="btnCancelJobPrev">${FGM.L('cancel')}</button>
            <button id="btnConfirmJobPrev" class="success">✅ ${FGM.L('btnAcceptJob')}</button>
          </div>`;
      }

      modal.classList.remove('hidden');
      document.getElementById('btnCancelJobPrev').onclick = () => modal.classList.add('hidden');
      document.getElementById('btnConfirmJobPrev').onclick = () => {
        if (FGM.Career.acceptManagerJobOffer(offer.id)) {
          modal.classList.add('hidden');
          this.refreshHeaderAndTopBar();
          this.switchTab('overview');
        }
      };
    },
  };
})(window.FGM);