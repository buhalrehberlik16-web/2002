window.FGM = window.FGM || {};
FGM.UI = FGM.UI || {};

(function (FGM) {
  const { fmtMoney, fmtWage } = FGM.Utils;

  FGM.UI.Squad = {
    statsComp: 'ALL',
    selectedSlotIdx: null,
    selectedBenchPid: null,
    statsMode: false,

    toggleStatsMode() {
      this.statsMode = !this.statsMode;
      this.render();
    },

    render() {
      const s = FGM.Career.state, club = FGM.Career.getUserClub();
      if (!club) return;

      const modeBtn = document.getElementById('btnSquadStatsView');
      if (modeBtn) {
        modeBtn.textContent = this.statsMode ? FGM.L('squadHealthBtn') : FGM.L('btnSquadStats');
        modeBtn.classList.toggle('primary', this.statsMode);
      }

      const acadBtn = document.getElementById('btnSquadAcademy');
      if (acadBtn) {
        const acad = s.academyTrial;
        const hasAcad = acad && acad.picksLeft > 0 && acad.candidates && acad.candidates.length > 0;
        acadBtn.classList.toggle('hidden', !hasAcad);
        if (hasAcad) {
          acadBtn.textContent = FGM.L('squadAcadBtn', { n: acad.candidates.length });
          acadBtn.classList.add('primary');
        }
      }

      const slots = FGM.Rating.FORMATION_442, xi = club.lineup || [], xiSet = new Set(xi);
      if (!club.captainId || !xiSet.has(club.captainId)) {
        const capCand = xi.map(id => s.players[id]).filter(Boolean).sort((a, b) => (b.ovr + b.age * 0.25) - (a.ovr + a.age * 0.25))[0];
        if (capCand) club.captainId = capCand.id;
      }

      const nextM = FGM.Career.getUserNextMatch();
      const nextComp = nextM ? (nextM.comp === 'CUP' ? 'CUP' : (nextM.comp === 'CL' ? 'CL' : (nextM.comp === 'UEFA' ? 'UEFA' : 'LEAGUE'))) : null;

      const clubOvr = FGM.Rating.calcClubRating(club, s.players);
      const valid = FGM.Rating.isLineupValid(club, s.players, nextComp), squadList = FGM.Rating.getClubPlayers(club, s.players);
      const injCount = squadList.filter(p => (p.injuredWeeks || 0) > 0).length;
      const capObj = club.captainId ? s.players[club.captainId] : null;

      document.getElementById('squadOvrSummary').innerHTML = `
        <span class="hdr-pill">OVR: ${clubOvr}</span>
        <span class="hdr-pill">${FGM.L('squadLbl')}: ${club.roster.length}</span>
        ${capObj ? `<span class="hdr-pill" style="background:rgba(245,197,24,0.2);color:var(--gold);">©️ ${capObj.name}</span>` : ''}
        <span class="hdr-pill" style="background:${valid ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.28)'};color:${valid ? '#86efac' : '#fca5a5'};">${valid ? FGM.L('xiReady') : FGM.L('xiInvalid')}</span>
        ${injCount > 0 ? `<span class="hdr-pill" style="background:rgba(220,38,38,0.28);color:#fca5a5;">${FGM.L('injCountPill', { n: injCount })}</span>` : ''}
      `;

      const rows = [{ indices: [9, 10] }, { indices: [5, 6, 7, 8] }, { indices: [1, 2, 3, 4] }, { indices: [0] }];
      const pitchEl = document.getElementById('formationPitch');
      pitchEl.innerHTML = rows.map(r => `<div class="form-row">${r.indices.map(idx => {
        const slotPos = slots[idx], pid = xi[idx], p = s.players[pid];
        const eff = p ? FGM.Rating.getEffectiveOvr(p, slotPos) : 0;
        const posPen = p ? FGM.Rating.getPositionPenalty(p, slotPos) : 0;
        const fitPen = p ? FGM.Rating.getFitnessPenalty(p) : 0;
        const totPen = posPen + fitPen;
        const fit = p ? Math.round(p.fitness !== undefined ? p.fitness : 100) : 100;
        const fitCol = fit >= 75 ? '#22c55e' : (fit >= 55 ? '#eab308' : (fit >= 50 ? '#ef4444' : '#7f1d1d'));
        const avail = p ? FGM.Rating.isPlayerAvailable(p, nextComp) : false;
        const banCnt = p ? FGM.Rating.getCompBanCount(p, nextComp) : 0;
        const isCap = p && club.captainId === p.id;
        const cls = ['xi-slot', this.selectedSlotIdx === idx ? 'selected-slot' : '', posPen > 0 ? 'oop' : '', !avail ? 'invalid' : ''].join(' ');
        const injName = p && p.injuryType ? FGM.L(p.injuryType) : FGM.L('injuredTag');
        const tip = p ? `${FGM.L('fitnessWord')}: ${fit}/100${p.injuredWeeks > 0 ? ` • ${injName} (${p.injuredWeeks}${FGM.L('wkShort')})` : ''}${fit < 50 ? ` • ${FGM.L('tiredCantPlay')}` : ''}` : '';
        const warnTag = p ? (p.injuredWeeks > 0 ? ` <span style="color:#fca5a5;">🏥${p.injuredWeeks}${FGM.L('wkShort')}</span>` : (banCnt > 0 ? ` <span style="color:#fde047;">🟥${banCnt}${FGM.L('matchShort')}</span>` : (fit < 50 ? ` <span style="color:#fecaca;">🪫${fit}</span>` : ''))) : '';
        return `<div class="${cls}" data-slot="${idx}" title="${tip}">
          <div class="xi-pos">${isCap ? '©️ ' : ''}${slotPos} ${p && p.pos !== slotPos ? `(${p.pos})` : ''}${warnTag}</div>
          <div class="xi-name">${p ? p.name : '-'}</div>
          <div class="xi-ovr">${eff}${totPen > 0 ? ` <span class="pen">(-${totPen})</span>` : ''}</div>
          ${p ? `<div class="xi-fit-bg"><div class="xi-fit-fill" style="width:${fit}%;background:${fitCol};"></div></div>` : ''}
        </div>`;
      }).join('')}</div>`).join('');

      pitchEl.querySelectorAll('.xi-slot').forEach(el => { el.onclick = () => this.onPitchSlotClick(Number(el.dataset.slot)); el.ondblclick = e => { e.stopPropagation(); const pid = club.lineup[Number(el.dataset.slot)]; if (pid) this.openPlayerCardModal(pid); }; });

      const sorted = squadList.sort((a, b) => ((xiSet.has(a.id) ? 0 : 1) - (xiSet.has(b.id) ? 0 : 1)) || b.ovr - a.ovr);

      if (this.statsMode) {
        const csKey = this.statsComp || 'ALL';
        const getSt = p => csKey === 'ALL'
          ? { apps: p.seasonApps || 0, g: p.seasonGoals || 0, a: p.seasonAssists || 0, cs: p.seasonCleanSheets || 0, yc: p.seasonYellows || 0, rc: p.seasonReds || 0 }
          : ((p.compStats && p.compStats[csKey]) || { apps: 0, g: 0, a: 0, cs: 0, yc: 0, rc: 0 });
        const statRows = sorted.map(p => {
          const st = getSt(p), csTxt = p.pos === 'KL' ? st.cs : '-';
          const lgYel = (p.yellowAccum && p.yellowAccum.LEAGUE) || 0;
          const accBadge = (csKey === 'ALL' || csKey === 'LEAGUE') && lgYel > 0
            ? ` <small style="color:var(--muted);">(${lgYel}/4)</small>` : '';
          const dStat = p.ovr - (p.seasonStartOvr || p.ovr);
          const dStatTag = dStat > 0
            ? ` <span style="color:#4ade80;font-size:0.72rem;font-weight:900;white-space:nowrap;">▲${dStat}</span>`
            : (dStat < 0 ? ` <span style="color:#f87171;font-size:0.72rem;font-weight:900;white-space:nowrap;">▼${Math.abs(dStat)}</span>` : '');
          return `<tr class="${this.selectedBenchPid === p.id ? 'selected-row' : ''}" data-pid="${p.id}" style="cursor:pointer;">
            <td><strong>${p.name}</strong></td><td>${p.pos}</td><td>${p.age}</td><td style="white-space:nowrap;"><strong style="color:var(--gold);">${p.ovr}</strong>${dStatTag}</td>
            <td>${st.apps}</td><td><strong>${st.g}</strong></td><td style="color:#7dd3fc;"><strong>${st.a}</strong></td>
            <td style="color:#86efac;"><strong>${csTxt}</strong></td>
            <td style="color:#fde047;"><strong>${st.yc || 0}</strong>${accBadge}</td>
            <td style="color:#fca5a5;"><strong>${st.rc || 0}</strong></td></tr>`;
        }).join('');
        document.getElementById('squadTableWrap').innerHTML = `
          <div style="margin-bottom:8px;display:flex;justify-content:flex-end;">
            <select id="squadStatsCompSel" class="sm-btn">
              <option value="ALL" ${csKey === 'ALL' ? 'selected' : ''}>${FGM.L('compAll')}</option>
              <option value="LEAGUE" ${csKey === 'LEAGUE' ? 'selected' : ''}>${FGM.L('compLeagueOnly')}</option>
              <option value="CL" ${csKey === 'CL' ? 'selected' : ''}>${FGM.L('eCL')}</option>
              <option value="UEFA" ${csKey === 'UEFA' ? 'selected' : ''}>${FGM.L('eUEFA')}</option>
              <option value="CUP" ${csKey === 'CUP' ? 'selected' : ''}>${FGM.L('compDomesticCup')}</option>
            </select>
          </div>
          <table><thead><tr><th>${FGM.L('tblPlayer')}</th><th>${FGM.L('tblPos')}</th><th>${FGM.L('tblAge')}</th><th>${FGM.L('tblOvr')}</th><th>${FGM.L('colApps')}</th><th>${FGM.L('colGoals')}</th><th>${FGM.L('colAssists')}</th><th>${FGM.L('colCleanSheets')}</th><th>${FGM.L('colYellows')}</th><th>${FGM.L('colReds')}</th></tr></thead><tbody>${statRows}</tbody></table>`;
        document.getElementById('squadStatsCompSel').onchange = e => { this.statsComp = e.target.value; this.render(); };
      } else {
        const rowsHtml = sorted.map(p => {
          const inXI = xiSet.has(p.id), slotIdx = xi.indexOf(p.id), tier = FGM.Rating.getTier(p.ovr);
          const tierLbl = FGM.L(tier === 'star' ? 'tierStar' : (tier === 'starter' ? 'tierStarter' : 'tierSquad'));
          const isCap = club.captainId === p.id, val = FGM.Rating.calcMarketValue(p);
          let stHtml = inXI ? `<strong style="color:#86efac;">XI (${slots[slotIdx]})</strong>` : `<span style="color:var(--muted);">${FGM.L('reserveTag')}</span>`;
          if (inXI) stHtml += isCap ? ` <span class="status-badge" style="background:rgba(245,197,24,0.25);color:var(--gold);">©️</span>` : ` <button class="sm-btn" data-cap="${p.id}" style="padding:1px 5px;font-size:0.65rem;">${FGM.L('makeCaptainBtn')}</button>`;
          Object.entries(p.bans || {}).forEach(([cKey, cnt]) => {
            if (cnt > 0) {
              const cLbl = cKey === 'LEAGUE' ? FGM.L('leagueLabel') : (cKey === 'CUP' ? FGM.L('domCupWord') : cKey);
              stHtml += ` <span class="status-badge status-ban">🟥 ${cLbl}: ${cnt}${FGM.L('matchShort')}</span>`;
            }
          });
          if (p.retiringEndOfSeason) stHtml += ` <span class="status-badge status-inj">${FGM.L('retiringBadge')}</span>`;
          if (p.wantsTransfer) stHtml += ` <span class="status-badge status-ban">${FGM.L('wantsTransferBadge')}</span>`;
          if (p.wantsRaise) stHtml += ` <span class="status-badge status-ban">${FGM.L('wantsRaiseBadge')}</span>`;
          if (p.preContractClubId) stHtml += ` <span class="status-badge status-bosman">📝 ${s.clubs[p.preContractClubId]?.short}</span>`;
          if (p.isAcademy) stHtml += ` <span class="status-badge status-regen">${p.isWildcard ? FGM.L('acadWildBadge') : FGM.L('acadBadge')}</span>`;
          else if (p.isRegen) stHtml += ` <span class="status-badge status-regen">${FGM.L('regenTag')}</span>`;
          if (p.loanFromClubId) stHtml += ` <span class="status-badge tier-starter">${FGM.L('loanTag')}</span>`;
          if (s._onNationalDuty && s._onNationalDuty.has(p.id)) {
            stHtml += ` <span class="status-badge status-bosman">${FGM.L('onNatDutyBadge')}</span>`;
          }
		  
          const fit = Math.round(p.fitness !== undefined ? p.fitness : 100);
          const fitTxtCol = fit >= 75 ? '#86efac' : (fit >= 55 ? '#fde047' : (fit >= 50 ? '#fca5a5' : '#f87171'));
          const injName = p.injuryType ? FGM.L(p.injuryType) : FGM.L('injuredTag');
          const injSev = p.injurySeverity ? FGM.L(p.injurySeverity) : '';
          const injDet = `${injName}${injSev ? ' • ' + injSev : ''}`;
          let healthBadge = `<span class="status-badge status-regen">${FGM.L('healthyBadge')}</span>`;
          if ((p.injuredWeeks || 0) > 0) healthBadge = `<span class="status-badge status-inj" title="${injDet}">${FGM.L('injuredUpper')} (${p.injuredWeeks}${FGM.L('wkShort')})</span>`;
          else if (fit < 50) healthBadge = `<span class="status-badge" style="background:rgba(127,29,29,0.75);color:#fecaca;border:1px solid #991b1b;">${FGM.L('tiredBadge')}</span>`;
          const healthHtml = `${healthBadge} <small style="color:${fitTxtCol};font-weight:800;">| ${FGM.L('fitnessWord')}:${fit}/100</small>`;

          const yrs = p.contractYears || 1;
          const loanParent = p.loanFromClubId && s.clubs[p.loanFromClubId] ? s.clubs[p.loanFromClubId].short : '';
          const contractBadge = p.loanFromClubId
            ? `<span class="status-badge status-bosman">🤝 ${FGM.L('loanTag')}${loanParent ? ` (${loanParent})` : ''}</span>`
            : (p.retiringEndOfSeason ? FGM.L('retiringShort') : `${yrs}${FGM.L('yrShort')}`);
          const delta = p.ovr - (p.seasonStartOvr || p.ovr);
          const deltaTag = delta > 0
            ? ` <span style="color:#4ade80;font-size:0.72rem;font-weight:900;white-space:nowrap;">▲${delta}</span>`
            : (delta < 0 ? ` <span style="color:#f87171;font-size:0.72rem;font-weight:900;white-space:nowrap;">▼${Math.abs(delta)}</span>` : '');
          return `<tr class="${this.selectedBenchPid === p.id ? 'selected-row' : ''}" data-pid="${p.id}" style="cursor:pointer;">
            <td><strong>${p.name}</strong></td><td>${p.pos}</td><td>${p.age}</td><td style="white-space:nowrap;"><strong style="color:var(--gold);">${p.ovr}</strong>${deltaTag}</td>
            <td><span class="tier-tag tier-${tier}">${tierLbl}</span></td><td>${stHtml}</td>
            <td style="color:${yrs <= 1 && !p.retiringEndOfSeason && !p.loanFromClubId ? '#fca5a5' : 'var(--silver)'};font-weight:800;">${contractBadge}</td>
            <td>${healthHtml}</td><td style="color:var(--gold);"><strong>${fmtMoney(val)}</strong></td><td>${fmtWage(p.wage)}</td></tr>`;
        }).join('');
        document.getElementById('squadTableWrap').innerHTML = `<table><thead><tr><th>${FGM.L('tblPlayer')}</th><th>${FGM.L('tblPos')}</th><th>${FGM.L('tblAge')}</th><th>${FGM.L('tblOvr')}</th><th>${FGM.L('tblTier')}</th><th>${FGM.L('colStatus')}</th><th>${FGM.L('colContract')}</th><th>${FGM.L('colHealthFitness')}</th><th>${FGM.L('tblVal')}</th><th>${FGM.L('tblWage')}</th></tr></thead><tbody>${rowsHtml}</tbody></table>`;
      }

      document.querySelectorAll('#squadTableWrap button[data-cap]').forEach(btn => {
        btn.onclick = e => {
          e.stopPropagation();
          club.captainId = btn.dataset.cap;
          FGM.Career.save(); FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
        };
      });
      document.querySelectorAll('#squadTableWrap tbody tr').forEach(tr => {
        tr.onclick = () => this.onSquadRowClick(tr.dataset.pid);
        tr.ondblclick = e => {
          e.stopPropagation();
          this.openPlayerCardModal(tr.dataset.pid);
        };
      });

      const sb = FGM.Rating.getLineupStarBonuses(club, s.players);
      const bonusItems = [];
      if (sb.gkRetreatPct > 0) bonusItems.push(FGM.L('starBonusGk', { pct: sb.gkRetreatPct }));
      if (sb.defHoldPct > 0) bonusItems.push(FGM.L('starBonusDef', { n: sb.defStars, pct: sb.defHoldPct }));
      if (sb.midCurvePct > 0) bonusItems.push(FGM.L('starBonusMid', { n: sb.midStars, pct: sb.midCurvePct }));
      if (sb.fwdAccelPct > 0) bonusItems.push(FGM.L('starBonusFwd', { n: sb.fwdStars, pct: sb.fwdAccelPct }));

      const starBox = document.getElementById('squadStarBonusBox');
      if (starBox) {
        starBox.innerHTML = `<strong style="color:var(--gold);display:block;margin-bottom:4px;">${FGM.L('starBonusTitle')}</strong>` +
          (bonusItems.length
            ? `<div style="display:flex;gap:10px;flex-wrap:wrap;font-size:0.82rem;color:#fde047;font-weight:700;">${bonusItems.map(x => `<span>${x}</span>`).join(' • ')}</div>`
            : `<span style="font-size:0.8rem;color:var(--muted);">${FGM.L('starBonusNone')}</span>`);
      }
    },
    onPitchSlotClick(slotIdx) {
      const club = FGM.Career.getUserClub();
      if (this.selectedBenchPid) { this.swapWithBench(slotIdx, this.selectedBenchPid); return; }
      if (this.selectedSlotIdx === null) this.selectedSlotIdx = slotIdx;
      else if (this.selectedSlotIdx === slotIdx) this.selectedSlotIdx = null;
      else { const tmp = club.lineup[this.selectedSlotIdx]; club.lineup[this.selectedSlotIdx] = club.lineup[slotIdx]; club.lineup[slotIdx] = tmp; this.selectedSlotIdx = null; FGM.Career.save(); FGM.UI.Hub.refreshHeaderAndTopBar(); }
      this.render();
    },

    onSquadRowClick(pid) {
      const club = FGM.Career.getUserClub();
      if (this.selectedSlotIdx !== null) { this.swapWithBench(this.selectedSlotIdx, pid); return; }
      const inIdx = club.lineup.indexOf(pid);
      if (inIdx !== -1) { this.selectedSlotIdx = inIdx; this.selectedBenchPid = null; }
      else this.selectedBenchPid = this.selectedBenchPid === pid ? null : pid;
      this.render();
    },

    swapWithBench(slotIdx, pid) {
      const club = FGM.Career.getUserClub(), existingIdx = club.lineup.indexOf(pid);
      if (existingIdx !== -1) { const tmp = club.lineup[slotIdx]; club.lineup[slotIdx] = pid; club.lineup[existingIdx] = tmp; }
      else club.lineup[slotIdx] = pid;
      this.selectedSlotIdx = null; this.selectedBenchPid = null;
      FGM.Career.save(); FGM.UI.Hub.refreshHeaderAndTopBar(); this.render();
    },

    openPlayerCardModal(pid, activeCardTab = 'OVERVIEW') {
      const s = FGM.Career.state;
      const p = s?.players?.[pid];
      if (!p) return;

      const userClub = FGM.Career.getUserClub();
      const isOwnPlayer = !!(userClub && p.clubId === userClub.id);
      const club = p.clubId ? s.clubs[p.clubId] : null;
      const modal = document.getElementById('transferModal');
      const body = document.getElementById('transferModalBody');

      const nationName = (FGM.Career.getNationName && FGM.Career.getNationName(p.nat)) || '-';
      const val = FGM.Rating.calcMarketValue(p);
      const roleLbl = FGM.Rating.getRoleLabel(p.status, false);
      const fit = Math.round(p.fitness !== undefined ? p.fitness : 100);
      const fitCol = fit >= 75 ? '#86efac' : (fit >= 55 ? '#fde047' : '#fca5a5');

      const posParts = FGM.Rating.parsePosParts(p.pos);
      const posDesc = posParts.secondary
        ? `${posParts.primary} (${FGM.L('pCardSecondaryPos')}: ${posParts.secondary})`
        : posParts.primary;

      const compDefs = [
        { key: 'ALL', label: FGM.L('compAll') },
        { key: 'LEAGUE', label: FGM.L('compLeagueOnly') },
        { key: 'CUP', label: FGM.L('compDomesticCup') },
        { key: 'CL', label: FGM.L('eCL') },
        { key: 'UEFA', label: FGM.L('eUEFA') },
        { key: 'NATIONAL', label: FGM.L('pCardNationalRow') }
      ];

      const statsRows = compDefs.map(cd => {
        const st = cd.key === 'NATIONAL'
          ? { apps: p.natCaps || 0, g: p.natGoals || 0, a: p.natAssists || 0, cs: p.natCleanSheets || 0, yc: 0, rc: 0 }
          : (cd.key === 'ALL'
            ? { apps: p.seasonApps || 0, g: p.seasonGoals || 0, a: p.seasonAssists || 0, cs: p.seasonCleanSheets || 0, yc: p.seasonYellows || 0, rc: p.seasonReds || 0 }
            : ((p.compStats && p.compStats[cd.key]) || { apps: 0, g: 0, a: 0, cs: 0, yc: 0, rc: 0 }));
        const isTotal = cd.key === 'ALL';
        return `<tr style="${isTotal ? 'background:rgba(245,197,24,0.12);font-weight:800;' : ''}">
          <td style="text-align:left;">${cd.label}</td>
          <td>${st.apps || 0}</td>
          <td style="color:var(--gold);">${st.g || 0}</td>
          <td style="color:#7dd3fc;">${st.a || 0}</td>
          <td style="color:#86efac;">${posParts.primary === 'KL' ? (st.cs || 0) : '-'}</td>
          <td style="color:#fde047;">${st.yc || 0}</td>
          <td style="color:#fca5a5;">${st.rc || 0}</td>
        </tr>`;
      }).join('');

      let statusLine = `<span style="color:#86efac;">✅ ${FGM.L('healthyBadge')}</span>`;
      const activeBans = Object.entries(p.bans || {}).filter(([, cnt]) => cnt > 0);
      if ((p.injuredWeeks || 0) > 0) {
        const injName = p.injuryType ? FGM.L(p.injuryType) : FGM.L('injuredTag');
        statusLine = `<span style="color:#fca5a5;">🏥 ${injName} (${p.injuredWeeks}${FGM.L('wkShort')})</span>`;
      } else if (activeBans.length > 0) {
        const banDesc = activeBans.map(([cKey, cnt]) => `${cKey === 'LEAGUE' ? FGM.L('leagueLabel') : (cKey === 'CUP' ? FGM.L('domCupWord') : cKey)} (${cnt}${FGM.L('matchShort')})`).join(', ');
        statusLine = `<span style="color:#fde047;">🟥 ${FGM.L('pCardBannedTag')}: ${banDesc}</span>`;
      }

      const contractTxt = p.loanFromClubId
        ? `${FGM.L('loanTag')} (${s.clubs[p.loanFromClubId]?.short || 'EXT'})`
        : (p.retiringEndOfSeason ? FGM.L('retiringBadge') : `${p.contractYears || 1} ${FGM.L('yearsWord')}`);

      const ownEditHtml = isOwnPlayer ? `
        <div class="neg-box" style="margin-bottom:10px;">
          <label style="display:block;font-size:0.76rem;color:var(--gold);font-weight:800;margin-bottom:4px;">${FGM.L('pCardEditNameLbl')}</label>
          <div style="display:flex;gap:8px;">
            <input type="text" id="inpEditPlayerName" value="${p.name.replace(/"/g, '&quot;')}" maxlength="36" style="flex:1;" />
            <button id="btnSavePlayerName" class="success sm-btn">${FGM.L('pCardSaveBtn')}</button>
          </div>
        </div>` : '';

      const overviewHtml = `
        ${ownEditHtml}
        <div class="stats-grid" style="grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;margin-bottom:12px;">
          <div class="stat-box"><div class="val" style="font-size:0.95rem;">${posDesc}</div><div class="lbl">${FGM.L('tblPos')}</div></div>
          <div class="stat-box"><div class="val" style="font-size:0.95rem;color:var(--gold);">${fmtMoney(val)}</div><div class="lbl">${FGM.L('tblVal')}</div></div>
          <div class="stat-box"><div class="val" style="font-size:0.95rem;color:#fca5a5;">${fmtWage(p.wage)}</div><div class="lbl">${FGM.L('tblWage')}</div></div>
          <div class="stat-box"><div class="val" style="font-size:0.95rem;">${contractTxt}</div><div class="lbl">${FGM.L('colContract')}</div></div>
          <div class="stat-box"><div class="val" style="font-size:0.9rem;color:#7dd3fc;">${roleLbl}</div><div class="lbl">${FGM.L('colSquadRole')}</div></div>
          <div class="stat-box"><div class="val" style="font-size:0.9rem;color:${fitCol};">%${fit}</div><div class="lbl">${FGM.L('fitnessWord')}</div></div>
        </div>
        <div class="neg-box" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
          <span style="font-size:0.82rem;"><strong>${FGM.L('pCardStatusLbl')}:</strong> ${statusLine}</span>
          <span style="font-size:0.78rem;color:var(--silver);">${FGM.L('pCardPrevSeason', { apps: p.prevSeasonApps || 0, g: p.prevSeasonGoals || 0, a: p.prevSeasonAssists || 0 })}</span>
        </div>
        <h4 style="color:var(--gold);margin:8px 0 6px 0;">${FGM.L('pCardSeasonStatsTitle')}</h4>
        <div style="overflow-x:auto;">
          <table>
            <thead>
              <tr>
                <th style="text-align:left;">${FGM.L('pCardCompCol')}</th>
                <th>${FGM.L('colApps')}</th>
                <th>${FGM.L('colGoals')}</th>
                <th>${FGM.L('colAssists')}</th>
                <th>${FGM.L('colCleanSheets')}</th>
                <th>${FGM.L('colYellows')}</th>
                <th>${FGM.L('colReds')}</th>
              </tr>
            </thead>
            <tbody>${statsRows}</tbody>
          </table>
        </div>`;

      const hist = Array.isArray(p.history) ? p.history : [];
      const renderHistClub = (cObj, fallbackName) => {
        if (cObj && !cObj.isTempEuro) {
          return `<span data-inspect-club="${cObj.id}" style="display:inline-flex;align-items:center;gap:5px;">${FGM.SVG.crest(cObj, 'sm')} <strong>${fallbackName || cObj.name}</strong></span>`;
        }
        return `${cObj ? FGM.SVG.crest(cObj, 'sm') + ' ' : ''}<strong>${fallbackName || '-'}</strong>`;
      };

      let historyHtml = '';
      if (!hist.length && (p.seasonApps || 0) === 0) {
        historyHtml = `<div class="neg-box" style="color:var(--muted);font-size:0.84rem;">${FGM.L('pCardHistEmpty')}</div>`;
      } else {
        let totApps = 0, totG = 0, totA = 0, totCs = 0;
        const hRows = hist.map(h => {
          if (h.type === 'TRANSFER') {
            let feeStr = h.fee > 0 ? fmtMoney(h.fee) : FGM.L('pCardHistFree');
            if (h.mode === 'LOAN') feeStr = `${FGM.L('pCardHistLoan')}${h.fee > 0 ? ` (${fmtMoney(h.fee)})` : ''}`;
            else if (h.mode === 'SWAP') feeStr = `${FGM.L('pCardHistSwap')}${h.fee > 0 ? ` + ${fmtMoney(h.fee)}` : ''}`;
            const toCl = h.toClubId ? s.clubs[h.toClubId] : null;
            return `<tr style="background:rgba(56,189,248,0.08);">
              <td><strong>${h.yearLabel}</strong></td>
              <td colspan="2" style="text-align:left;color:#7dd3fc;">
                🔄 ${h.fromName || '-'} → ${renderHistClub(toCl, h.toName)}
              </td>
              <td colspan="4" style="text-align:right;color:var(--gold);font-weight:800;">${FGM.L('pCardHistFee')}: ${feeStr}</td>
            </tr>`;
          }
          totApps += (h.apps || 0);
          totG += (h.g || 0);
          totA += (h.a || 0);
          totCs += (h.cs || 0);
          const cObj = h.clubId ? s.clubs[h.clubId] : null;
          return `<tr>
            <td><strong>${h.yearLabel}</strong></td>
            <td style="text-align:left;">${renderHistClub(cObj, h.clubName)}${h.isLoan ? ` <small style="color:#7dd3fc;">(${FGM.L('loanTag')})</small>` : ''}</td>
            <td><strong>${h.ovr || '-'}</strong></td>
            <td>${h.apps || 0}</td>
            <td style="color:var(--gold);"><strong>${h.g || 0}</strong></td>
            <td style="color:#7dd3fc;"><strong>${h.a || 0}</strong></td>
            <td style="color:#86efac;">${posParts.primary === 'KL' ? (h.cs || 0) : '-'}</td>
          </tr>`;
        }).join('');

        let curSeasonRow = '';
        if (club && !club.isTempEuro) {
          totApps += (p.seasonApps || 0);
          totG += (p.seasonGoals || 0);
          totA += (p.seasonAssists || 0);
          totCs += (p.seasonCleanSheets || 0);
          curSeasonRow = `<tr class="player-row">
            <td><strong>${s.yearLabel}*</strong></td>
            <td style="text-align:left;">${renderHistClub(club, club.name)}${p.loanFromClubId ? ` <small style="color:#7dd3fc;">(${FGM.L('loanTag')})</small>` : ''}</td>
            <td><strong style="color:var(--gold);">${p.ovr}</strong></td>
            <td>${p.seasonApps || 0}</td>
            <td style="color:var(--gold);"><strong>${p.seasonGoals || 0}</strong></td>
            <td style="color:#7dd3fc;"><strong>${p.seasonAssists || 0}</strong></td>
            <td style="color:#86efac;">${posParts.primary === 'KL' ? (p.seasonCleanSheets || 0) : '-'}</td>
          </tr>`;
        }

        historyHtml = `
          <div style="max-height:46vh;overflow-y:auto;">
            <table>
              <thead>
                <tr>
                  <th>${FGM.L('seasonWord')}</th>
                  <th style="text-align:left;">${FGM.L('tblTeam')}</th>
                  <th>OVR</th>
                  <th>${FGM.L('colApps')}</th>
                  <th>${FGM.L('colGoals')}</th>
                  <th>${FGM.L('colAssists')}</th>
                  <th>${FGM.L('colCleanSheets')}</th>
                </tr>
              </thead>
              <tbody>
                ${hRows}
                ${curSeasonRow}
                <tr style="background:rgba(245,197,24,0.16);font-weight:900;">
                  <td colspan="3" style="text-align:left;color:var(--gold);">${FGM.L('pCardHistTotal')}</td>
                  <td>${totApps}</td>
                  <td style="color:var(--gold);">${totG}</td>
                  <td style="color:#7dd3fc;">${totA}</td>
                  <td style="color:#86efac;">${posParts.primary === 'KL' ? totCs : '-'}</td>
                </tr>
              </tbody>
            </table>
          </div>`;
      }
	  
      let marketActionsHtml = '';
      if (!isOwnPlayer && userClub && !p.isNatOnly && FGM.Transfer && FGM.UI.Transfer) {
        const watched = FGM.Transfer.isWatched(p.id, s);
        const open = FGM.Transfer.isWindowOpen(s);
        const locked = FGM.Transfer.isNegotiationLocked(p, s);
        const bosman = FGM.Transfer.isBosmanEligible(p, s);
        const isMyBosman = userClub && p.preContractClubId === userClub.id;
        const lockedMin = club && FGM.Transfer.getOwnedPlayerCount(club, s) <= FGM.Transfer.MIN_SQUAD;

        let dealBtnHtml = '';
        if (!p.retiringEndOfSeason && !locked && !isMyBosman && !p.loanFromClubId) {
          if (!p.clubId) {
            dealBtnHtml = `<button id="btnCardSignFree" class="success">${FGM.L('signFreeBtn')}</button>`;
          } else {
            if (bosman) dealBtnHtml += `<button id="btnCardBosman" class="success">${FGM.L('btnBosmanZero')}</button>`;
            if (open && !lockedMin) dealBtnHtml += `<button id="btnCardNegotiate" class="primary">${FGM.L('offerBtn')} (${FGM.L('buyTab')} / ${FGM.L('loanTab')})</button>`;
          }
        }
        marketActionsHtml = `
          <button id="btnCardWatch" style="${watched ? 'border-color:var(--gold);color:var(--gold);' : ''}">
            ${watched ? FGM.L('btnWatched') : FGM.L('btnWatch')}
          </button>
          ${dealBtnHtml}`;
      }

      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
          <div style="display:flex;align-items:center;gap:10px;">
            ${club ? FGM.SVG.crest(club, 'lg') : ''}
            <div>
              <h2 style="margin:0;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span id="pCardTitleName">${p.name}</span>
                ${club && club.captainId === p.id ? `<span class="status-badge" style="background:rgba(245,197,24,0.25);color:var(--gold);">${FGM.L('pCardCaptainTag')}</span>` : ''}
              </h2>
              <div style="font-size:0.82rem;color:var(--silver);margin-top:3px;">
                ${club && !club.isTempEuro ? `<span data-inspect-club="${club.id}" style="font-weight:700;">${club.name}</span>` : (club ? club.name : (p.isNatOnly ? FGM.L('natDomesticLeague') : FGM.L('freeWord')))} • 🌍 <strong>${nationName}</strong> • ${p.age} ${FGM.L('ageWord')}
              </div>
            </div>
          </div>
          <div style="text-align:center;background:rgba(245,197,24,0.16);border:1px solid var(--gold);border-radius:10px;padding:6px 14px;">
            <div style="font-size:0.68rem;color:var(--silver);font-weight:800;">${FGM.L('tblOvr')}</div>
            <div style="font-size:1.45rem;font-weight:900;color:var(--gold);line-height:1.1;">${p.ovr}</div>
            ${(() => {
              const d = p.ovr - (p.seasonStartOvr || p.ovr);
              if (!d) return '';
              const col = d > 0 ? '#4ade80' : '#f87171';
              const arrow = d > 0 ? '▲' : '▼';
              return `<div style="font-size:0.72rem;font-weight:900;color:${col};margin-top:2px;white-space:nowrap;">${arrow} ${Math.abs(d)}</div>`;
            })()}
          </div>
        </div>

        <div class="pill-tabs" style="margin-bottom:10px;">
          <button type="button" class="tab-btn ${activeCardTab === 'OVERVIEW' ? 'active' : ''}" data-pcardtab="OVERVIEW">${FGM.L('pCardTabOverview')}</button>
          <button type="button" class="tab-btn ${activeCardTab === 'HISTORY' ? 'active' : ''}" data-pcardtab="HISTORY">${FGM.L('pCardTabHistory')} (${hist.length})</button>
        </div>

        ${activeCardTab === 'HISTORY' ? historyHtml : overviewHtml}

        <div class="modal-actions">
          ${marketActionsHtml}
          <button id="btnClosePlayerCard" class="primary">${FGM.L('btnClose')}</button>
        </div>
      `;

      modal.classList.remove('hidden');

      body.querySelectorAll('button[data-pcardtab]').forEach(btn => {
        btn.onclick = () => this.openPlayerCardModal(pid, btn.dataset.pcardtab);
      });

      if (isOwnPlayer && activeCardTab === 'OVERVIEW') {
        const saveName = () => {
          const raw = (document.getElementById('inpEditPlayerName').value || '').trim();
          if (!raw || raw === p.name) return;
          p.name = raw;
          document.getElementById('pCardTitleName').textContent = raw;
          FGM.Career.save();
          this.render();
          if (FGM.UI.Hub && FGM.UI.Hub.refreshHeaderAndTopBar) FGM.UI.Hub.refreshHeaderAndTopBar();
          FGM.Utils.showToast(FGM.L('pCardSavedTitle'), raw);
        };
        document.getElementById('btnSavePlayerName').onclick = saveName;
        document.getElementById('inpEditPlayerName').onkeydown = e => { if (e.key === 'Enter') saveName(); };
      } else if (!isOwnPlayer) {
        const wBtn = document.getElementById('btnCardWatch');
        if (wBtn) {
          wBtn.onclick = () => {
            const added = FGM.Transfer.toggleWatch(p.id, s);
            FGM.Career.save();
            FGM.Utils.showToast(added ? FGM.L('toastWatchAdded') : FGM.L('toastWatchRemoved'), p.name);
            if (FGM.UI.Hub && FGM.UI.Hub.activeTab === 'transfer') FGM.UI.Transfer.render();
            this.openPlayerCardModal(pid, activeCardTab);
          };
        }
        const freeBtn = document.getElementById('btnCardSignFree');
        if (freeBtn) freeBtn.onclick = () => FGM.UI.Transfer.openFreeOrBosmanModal(p, 'FREE');
        const bosBtn = document.getElementById('btnCardBosman');
        if (bosBtn) bosBtn.onclick = () => FGM.UI.Transfer.openFreeOrBosmanModal(p, 'BOSMAN');
        const negBtn = document.getElementById('btnCardNegotiate');
        if (negBtn) negBtn.onclick = () => FGM.UI.Transfer.openNegotiationModal(p, 'BUY');
      }
      body.querySelectorAll('[data-inspect-club]').forEach(el => {
        el.onclick = e => {
          e.stopPropagation();
          const cid = el.dataset.inspectClub;
          if (!cid) return;
          modal.classList.add('hidden');
          if (cid === s.userClubId) {
            FGM.UI.Hub?.switchTab?.('squad');
          } else {
            FGM.UI.Hub?.openClubSquadModal?.(cid);
          }
        };
      });

      document.getElementById('btnClosePlayerCard').onclick = () => modal.classList.add('hidden');
    }
  };
})(window.FGM);
