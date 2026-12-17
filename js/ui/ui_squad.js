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

      const clubOvr = FGM.Rating.calcClubRating(club, s.players);
      const valid = FGM.Rating.isLineupValid(club, s.players), squadList = FGM.Rating.getClubPlayers(club, s.players);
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
        const posPen = p ? FGM.Rating.getPositionPenalty(p.pos, slotPos) : 0;
        const fitPen = p ? FGM.Rating.getFitnessPenalty(p) : 0;
        const totPen = posPen + fitPen;
        const fit = p ? Math.round(p.fitness !== undefined ? p.fitness : 100) : 100;
        const fitCol = fit >= 75 ? '#22c55e' : (fit >= 55 ? '#eab308' : (fit >= 50 ? '#ef4444' : '#7f1d1d'));
        const avail = p ? FGM.Rating.isPlayerAvailable(p) : false;
        const isCap = p && club.captainId === p.id;
        const cls = ['xi-slot', this.selectedSlotIdx === idx ? 'selected-slot' : '', posPen > 0 ? 'oop' : '', !avail ? 'invalid' : ''].join(' ');
        const injName = p && p.injuryType ? FGM.L(p.injuryType) : FGM.L('injuredTag');
        const tip = p ? `${FGM.L('fitnessWord')}: ${fit}/100${p.injuredWeeks > 0 ? ` • ${injName} (${p.injuredWeeks}${FGM.L('wkShort')})` : ''}${fit < 50 ? ` • ${FGM.L('tiredCantPlay')}` : ''}` : '';
        const warnTag = p ? (p.injuredWeeks > 0 ? ` <span style="color:#fca5a5;">🏥${p.injuredWeeks}${FGM.L('wkShort')}</span>` : (p.banMatches > 0 ? ` <span style="color:#fde047;">🟥${p.banMatches}${FGM.L('matchShort')}</span>` : (fit < 50 ? ` <span style="color:#fecaca;">🪫${fit}</span>` : ''))) : '';
        return `<div class="${cls}" data-slot="${idx}" title="${tip}">
          <div class="xi-pos">${isCap ? '©️ ' : ''}${slotPos} ${p && p.pos !== slotPos ? `(${p.pos})` : ''}${warnTag}</div>
          <div class="xi-name">${p ? p.name : '-'}</div>
          <div class="xi-ovr">${eff}${totPen > 0 ? ` <span class="pen">(-${totPen})</span>` : ''}</div>
          ${p ? `<div class="xi-fit-bg"><div class="xi-fit-fill" style="width:${fit}%;background:${fitCol};"></div></div>` : ''}
        </div>`;
      }).join('')}</div>`).join('');

      pitchEl.querySelectorAll('.xi-slot').forEach(el => { el.onclick = () => this.onPitchSlotClick(Number(el.dataset.slot)); });

      const sorted = squadList.sort((a, b) => ((xiSet.has(a.id) ? 0 : 1) - (xiSet.has(b.id) ? 0 : 1)) || b.ovr - a.ovr);

      if (this.statsMode) {
        const csKey = this.statsComp || 'ALL';
        const getSt = p => csKey === 'ALL'
          ? { apps: p.seasonApps || 0, g: p.seasonGoals || 0, a: p.seasonAssists || 0, cs: p.seasonCleanSheets || 0, yc: p.seasonYellows || 0, rc: p.seasonReds || 0 }
          : ((p.compStats && p.compStats[csKey]) || { apps: 0, g: 0, a: 0, cs: 0, yc: 0, rc: 0 });
        const statRows = sorted.map(p => {
          const st = getSt(p), csTxt = p.pos === 'KL' ? st.cs : '-';
          const accBadge = (csKey === 'ALL' || csKey === 'LEAGUE') && (p.leagueYellowAccum || 0) > 0
            ? ` <small style="color:var(--muted);">(${p.leagueYellowAccum}/4)</small>` : '';
          return `<tr class="${this.selectedBenchPid === p.id ? 'selected-row' : ''}" data-pid="${p.id}" style="cursor:pointer;">
            <td><strong>${p.name}</strong></td><td>${p.pos}</td><td>${p.age}</td><td><strong style="color:var(--gold);">${p.ovr}</strong></td>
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
          if (p.banMatches > 0) stHtml += ` <span class="status-badge status-ban">🟥 ${p.banMatches}${FGM.L('matchShort')}</span>`;
          if (p.retiringEndOfSeason) stHtml += ` <span class="status-badge status-inj">${FGM.L('retiringBadge')}</span>`;
          if (p.wantsTransfer) stHtml += ` <span class="status-badge status-ban">${FGM.L('wantsTransferBadge')}</span>`;
          if (p.wantsRaise) stHtml += ` <span class="status-badge status-ban">${FGM.L('wantsRaiseBadge')}</span>`;
          if (p.preContractClubId) stHtml += ` <span class="status-badge status-bosman">📝 ${s.clubs[p.preContractClubId]?.short}</span>`;
          if (p.isAcademy) stHtml += ` <span class="status-badge status-regen">${p.isWildcard ? FGM.L('acadWildBadge') : FGM.L('acadBadge')}</span>`;
          else if (p.isRegen) stHtml += ` <span class="status-badge status-regen">${FGM.L('regenTag')}</span>`;
          if (p.loanFromClubId) stHtml += ` <span class="status-badge tier-starter">${FGM.L('loanTag')}</span>`;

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
          return `<tr class="${this.selectedBenchPid === p.id ? 'selected-row' : ''}" data-pid="${p.id}" style="cursor:pointer;">
            <td><strong>${p.name}</strong></td><td>${p.pos}</td><td>${p.age}</td><td><strong style="color:var(--gold);">${p.ovr}</strong></td>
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
      document.querySelectorAll('#squadTableWrap tbody tr').forEach(tr => { tr.onclick = () => this.onSquadRowClick(tr.dataset.pid); });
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
    }
  };
})(window.FGM);