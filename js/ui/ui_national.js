window.FGM = window.FGM || {};
FGM.UI = FGM.UI || {};

(function (FGM) {
  const { fmtMoney, fmtWage } = FGM.Utils;

  FGM.UI.National = {
    subTab: 'LINEUP', // LINEUP | SQUAD | QUALIFIERS | FINALS | OFFERS
    selectedConf: 'UEFA',
    posFilter: 'ALL',
    ageFilter: 'ALL',
    ovrFilter: 'ALL',
    searchQ: '',

    render() {
      const box = document.getElementById('tabNational');
      const s = FGM.Career.state;
      if (!box || !s) return;
      if (!s.national && FGM.National) FGM.National.initCycle(s);

      const m = s.manager || {};
      const userNatId = Number(m.natTeamId) || 0;
      const natObj = userNatId ? s.national?.teams?.[userNatId] : null;
      const natMeta = userNatId && FGM.National ? FGM.National.getNationMeta(userNatId) : null;
      const offers = m.jobOffers || [];

      if (!userNatId && (this.subTab === 'LINEUP' || this.subTab === 'SQUAD')) {
        this.subTab = s.national?.phase === 'FINALS' ? 'FINALS' : 'QUALIFIERS';
      }

      // Menajer Repütasyon Özet Şeridi
      const n1Name = FGM.Career.getNationName(m.nat1);
      const n2Name = m.nat2 ? FGM.Career.getNationName(m.nat2) : '';
      const r1 = m.localReps?.[m.nat1] ?? 30;
      const r2 = m.nat2 ? (m.localReps?.[m.nat2] ?? 20) : 0;

      const mgrHeaderHtml = `
        <div class="neg-box" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;border-color:var(--gold);margin-bottom:12px;">
          <div>
            <strong style="color:var(--gold);font-size:0.95rem;">👔 ${m.name || 'Manager'}</strong>
            <div style="font-size:0.78rem;color:var(--silver);margin-top:2px;">
              ${FGM.L('localRepCountry', { country: n1Name })}: <strong style="color:#86efac;">${r1}</strong>
              ${n2Name ? ` • ${FGM.L('localRepCountry', { country: n2Name })}: <strong style="color:#7dd3fc;">${r2}</strong>` : ''}
              • ${FGM.L('mgrGlobalRepLbl')}: <strong style="color:var(--gold);">${m.globalRep ?? 10}</strong>
            </div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            ${natMeta ? `<span class="hdr-pill" style="background:rgba(34,197,94,0.2);color:#86efac;">${FGM.SVG.flag(natMeta.iso)} ${FGM.Career.getNationName(userNatId)} (OVR ${FGM.National.calcNationalRating(userNatId, s)})</span>` : `<span class="hdr-pill">${FGM.L('natNoJobTag')}</span>`}
           <span class="hdr-pill">${s.national?.tourneyType === 'EURO' ? FGM.L('euroChampName') : FGM.L('worldCupName')} ${s.national?.tourneyYear || 2002}</span>
          </div>
        </div>`;

      const navHtml = `
        <div class="pill-tabs" style="margin-bottom:12px;">
          ${userNatId ? `<button class="tab-btn ${this.subTab === 'LINEUP' ? 'active' : ''}" data-nsub="LINEUP">⚽ ${FGM.L('tabSquad')}</button>` : ''}
          ${userNatId ? `<button class="tab-btn ${this.subTab === 'SQUAD' ? 'active' : ''}" data-nsub="SQUAD">${FGM.L('natTabSquad')}</button>` : ''}
          <button class="tab-btn ${this.subTab === 'QUALIFIERS' ? 'active' : ''}" data-nsub="QUALIFIERS">${FGM.L('natTabQual')}</button>
          ${s.national?.phase === 'FINALS' ? `<button class="tab-btn ${this.subTab === 'FINALS' ? 'active' : ''}" data-nsub="FINALS">🏆 ${FGM.L('natTabFinals')}</button>` : ''}
          <button class="tab-btn ${this.subTab === 'OFFERS' ? 'active' : ''}" data-nsub="OFFERS">${FGM.L('natTabOffers')}${offers.length ? ` (${offers.length})` : ''}</button>
        </div>`;

      let contentHtml = '';
      if (this.subTab === 'LINEUP' && userNatId && natObj) {
        contentHtml = this.renderLineupHtml(userNatId, natObj, natMeta, s);
      } else if (this.subTab === 'SQUAD' && userNatId && natObj) {
        contentHtml = this.renderSquadSelectionHtml(userNatId, natObj, natMeta, s);
      } else if (this.subTab === 'FINALS' && s.national?.finals) {
        contentHtml = this.renderFinalsHtml(s);
      } else if (this.subTab === 'OFFERS') {
        contentHtml = this.renderOffersHtml(offers, s);
      } else {
        contentHtml = this.renderQualifiersHtml(s);
      }

      box.innerHTML = `<div class="card">${mgrHeaderHtml}${navHtml}${contentHtml}</div>`;
      this.bindEvents(box, userNatId, natObj, s);
    },
	
    renderLineupHtml(userNatId, natObj, natMeta, s) {
      FGM.National.ensureLocalPool(userNatId, s, true);
      if (!natObj.squad || !natObj.squad.length) {
        natObj.squad = FGM.National.autoSelectSquad(userNatId, s);
      }
      if (!natObj.lineup || natObj.lineup.length !== 11 || natObj.lineup.some(id => !natObj.squad.includes(id))) {
        const fake = { roster: natObj.squad, lineup: natObj.lineup || [], captainId: natObj.captainId, reputation: natObj.rep };
        FGM.Rating.autoPickXI(fake, s.players);
        natObj.lineup = fake.lineup;
        natObj.captainId = fake.captainId;
      }

      const slots = FGM.Rating.FORMATION_442;
      const xi = natObj.lineup || [];
      const xiSet = new Set(xi);
      const rows442 = [{ indices: [9, 10] }, { indices: [5, 6, 7, 8] }, { indices: [1, 2, 3, 4] }, { indices: [0] }];
      const pitchHtml = rows442.map(r => `<div class="form-row">${r.indices.map(idx => {
        const slotPos = slots[idx], pid = xi[idx], p = s.players[pid];
        const eff = p ? FGM.Rating.getEffectiveOvr(p, slotPos) : 0;
        const posPen = p ? FGM.Rating.getPositionPenalty(p, slotPos) : 0;
        const inj = p && (p.injuredWeeks || 0) > 0;
        const fit = p ? Math.round(p.fitness !== undefined ? p.fitness : 100) : 100;
        const fitCol = fit >= 75 ? '#22c55e' : (fit >= 55 ? '#eab308' : '#ef4444');
        const selCls = this.selectedSlotIdx === idx ? 'selected-slot' : '';
        const warnTag = inj ? ` <span style="color:#fca5a5;">🏥${p.injuredWeeks}${FGM.L('wkShort')}</span>` : '';
        return `<div class="xi-slot ${posPen > 0 ? 'oop' : ''} ${inj ? 'invalid' : ''} ${selCls}" data-natslot="${idx}">
          <div class="xi-pos">${slotPos} ${p && p.pos !== slotPos ? `(${p.pos})` : ''}${warnTag}</div>
          <div class="xi-name">${p ? p.name : '-'}</div>
          <div class="xi-ovr">${eff}${posPen > 0 ? ` <span class="pen">(-${posPen})</span>` : ''}</div>
          ${p ? `<div class="xi-fit-bg"><div class="xi-fit-fill" style="width:${fit}%;background:${fitCol};"></div></div>` : ''}
        </div>`;
      }).join('')}</div>`).join('');

      const squadObjs = natObj.squad.map(id => s.players[id]).filter(Boolean)
        .sort((a, b) => ((xiSet.has(a.id) ? 0 : 1) - (xiSet.has(b.id) ? 0 : 1)) || (b.ovr || 50) - (a.ovr || 50));

      const squadRows = squadObjs.map(p => {
        const inXI = xiSet.has(p.id);
        const slotIdx = xi.indexOf(p.id);
        const cl = p.clubId ? s.clubs[p.clubId] : null;
        const inj = (p.injuredWeeks || 0) > 0;
        const injName = p.injuryType ? FGM.L(p.injuryType) : FGM.L('injuredTag');
        const injBadge = inj ? ` <span class="status-badge status-inj" title="${injName}">🏥 ${p.injuredWeeks}${FGM.L('wkShort')}</span>` : '';
        const isRowSelected = this.selectedSlotIdx !== null && xi[this.selectedSlotIdx] === p.id;

        const statusCell = inXI
          ? `<strong style="color:#86efac;">XI (${slots[slotIdx]})</strong>${injBadge}`
          : `${injBadge || `<span style="color:var(--muted);">${FGM.L('reserveTag')}</span>`}`;

        return `<tr class="player-row-click ${inXI ? 'player-row' : ''}" data-nat-row="${p.id}" style="cursor:pointer;${isRowSelected ? 'outline:2px solid var(--gold);' : ''}">
          <td style="text-align:left;"><strong data-pcard="${p.id}">${p.name}</strong></td>
          <td style="white-space:nowrap;">${cl ? `<span style="display:inline-flex;align-items:center;gap:5px;white-space:nowrap;">${FGM.SVG.crest(cl, 'sm')} <span>${cl.short}</span></span>` : FGM.L('natDomesticLeague')}</td>
          <td>${p.pos}</td>
          <td>${p.age}</td>
          <td><strong style="color:var(--gold);">${p.ovr}</strong></td>
          <td>${p.natCaps || 0} / ${p.natGoals || 0}</td>
          <td>${statusCell}</td>
        </tr>`;
      }).join('');

      return `
        <div class="squad-layout">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <h3 style="margin:0;border:none;padding:0;">${FGM.L('formationTitle')}</h3>
              <button id="btnNatAutoXI" class="success sm-btn">${FGM.L('autoPickXI')}</button>
            </div>
            <div class="formation-pitch">${pitchHtml}</div>
            <p class="hint-text">${FGM.L('lineupHint')}</p>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <h3 style="margin:0;border:none;padding:0;">${FGM.L('fullSquad')} (${squadObjs.length}/${FGM.National.MAX_SQUAD})</h3>
              <button class="primary sm-btn" data-nsub="SQUAD">${FGM.L('natTabSquad')} ➡️</button>
            </div>
            <div style="max-height:54vh;overflow-y:auto;">
              <table>
                <thead><tr><th style="text-align:left;">${FGM.L('tblPlayer')}</th><th>${FGM.L('tblTeam')}</th><th>${FGM.L('tblPos')}</th><th>${FGM.L('tblAge')}</th><th>${FGM.L('tblOvr')}</th><th>${FGM.L('natCapsGoalsCol')}</th><th>${FGM.L('colStatus')}</th></tr></thead>
                <tbody>${squadRows}</tbody>
              </table>
            </div>
          </div>
        </div>`;
    },
	
    selectedSlotIdx: null,

    renderSquadSelectionHtml(userNatId, natObj, natMeta, s) {
	   FGM.National.ensureLocalPool(userNatId, s);
	   if (!Array.isArray(natObj.squad)) {
		 natObj.squad = [];
	   }
      const selectedSet = new Set(natObj.squad);
      const natBreakWIdxs = new Set([3, 7, 11, 24, 30]);
      const curSlot = FGM.Career.getCurrentCalendarSlot();
      const isFinals = s.national?.phase === 'FINALS';
      const isMatchWeek = isFinals || (curSlot && curSlot.type === 'LEAGUE' && natBreakWIdxs.has(curSlot.wIdx));
      if (isMatchWeek && !natObj.squadLocked) natObj.squadLocked = true;

      const injuredInSquad = (natObj.squad || []).filter(id => (s.players[id]?.injuredWeeks || 0) > 0);
      const isLocked = !!natObj.squadLocked;
      // Yaz turnuvasında sakatlık değişimi YOK; sadece eleme maçı öncesi sakatlık varsa değişime izin ver
      const canQualInjurySwap = isLocked && !isFinals && (injuredInSquad.length > 0 || (natObj.squad || []).length < FGM.National.MAX_SQUAD);

      // Mevki başına en iyi 10 KL, 16 DEF, 16 OS, 10 FV (max 52) havuzunu getir ve sortRules ile sırala
      let pool = FGM.National.getSelectablePool(userNatId, s).filter(p => {
        if (this.posFilter !== 'ALL' && FGM.Rating.parsePosParts(p.pos).primary !== this.posFilter) return false;
        if (this.searchQ && !p.name.toLowerCase().includes(this.searchQ)) return false;
        const age = Number(p.age) || 0;
        if (this.ageFilter === 'U21' && age > 20) return false;
        if (this.ageFilter === '21-25' && (age < 21 || age > 25)) return false;
        if (this.ageFilter === '26-30' && (age < 26 || age > 30)) return false;
        if (this.ageFilter === '31+' && age < 31) return false;
        const ovr = Number(p.ovr) || 0;
        if (this.ovrFilter === '80+' && ovr < 80) return false;
        if (this.ovrFilter === '70-79' && (ovr < 70 || ovr > 79)) return false;
        if (this.ovrFilter === '60-69' && (ovr < 60 || ovr > 69)) return false;
        if (this.ovrFilter === 'U60' && ovr >= 60) return false;
        return true;
      });

      if (FGM.UI.Transfer && FGM.UI.Transfer.sortList) {
        pool = FGM.UI.Transfer.sortList(pool, 'MARKET', null);
      } else {
        pool.sort((a, b) => (b.ovr || 50) - (a.ovr || 50));
      }

      const sortRules = FGM.UI.Transfer?.sortRules || [{ key: 'ovr', dir: 'desc' }];
      const thSort = (key, label) => {
        const idx = sortRules.findIndex(r => r.key === key);
        const active = idx !== -1;
        const arrow = active ? (sortRules[idx].dir === 'asc' ? ' ▲' : ' ▼') : '';
        const pri = active ? `<sup data-npri="${key}" style="margin-left:3px;padding:0 4px;border-radius:3px;background:rgba(245,197,24,0.22);color:var(--gold);cursor:pointer;">${idx + 1}</sup>` : '';
        return `<th class="nsort-th" data-nsort="${key}" style="cursor:pointer;color:${active ? 'var(--gold)' : 'var(--muted)'};">${label}${arrow}${pri}</th>`;
      };

      const rows = pool.map(p => {
        const isIn = selectedSet.has(p.id);
        const cl = p.clubId ? s.clubs[p.clubId] : null;
        const inj = (p.injuredWeeks || 0) > 0;
        const val = FGM.Rating.calcMarketValue(p);

        let actBtn = '';
        if (isIn) {
          if (inj && isFinals) {
            actBtn = `<span class="status-badge status-inj">🏥 ${p.injuredWeeks}${FGM.L('wkShort')} 🔒</span>`;
          } else if (inj && canQualInjurySwap) {
            actBtn = `<button class="danger sm-btn" data-nat-rem="${p.id}">🏥 ${FGM.L('natRemoveBtn')}</button>`;
          } else if (isLocked) {
            actBtn = `<span class="status-badge tier-starter">🔒</span>`;
          } else {
            actBtn = `<button class="danger sm-btn" data-nat-rem="${p.id}">${FGM.L('natRemoveBtn')}</button>`;
          }
        } else {
          if (inj) {
            actBtn = `<span class="status-badge status-inj">🏥 ${p.injuredWeeks}${FGM.L('wkShort')}</span>`;
          } else if (isLocked && !canQualInjurySwap) {
            actBtn = `<span style="color:var(--muted);font-size:0.75rem;">🔒</span>`;
          } else {
            const canAdd = natObj.squad.length < FGM.National.MAX_SQUAD;
            actBtn = `<button class="success sm-btn" data-nat-add="${p.id}" ${!canAdd ? 'disabled' : ''}>${FGM.L('natCallBtn')}</button>`;
          }
        }

        return `<tr class="${isIn ? 'player-row' : ''}">
          <td style="text-align:left;"><strong data-pcard="${p.id}">${p.name}</strong></td>
          <td style="white-space:nowrap;">${cl ? `<span style="display:inline-flex;align-items:center;gap:5px;white-space:nowrap;">${FGM.SVG.crest(cl, 'sm')} <span>${cl.short}</span></span>` : (p.isNatOnly ? FGM.L('natDomesticLeague') : FGM.L('freeWord'))}</td>
          <td>${p.pos}</td>
          <td>${p.age}</td>
          <td><strong style="color:var(--gold);">${p.ovr}</strong></td>
          <td>${p.natCaps || 0} / ${p.natGoals || 0}</td>
          <td>${fmtMoney(val)}</td>
          <td>${actBtn}</td>
        </tr>`;
      }).join('');

   const lockStatusHtml = isLocked
     ? `<span class="status-badge status-ban">🔒 ${isFinals ? FGM.L('natTabFinals') : FGM.L('natTabQual')}</span>`
     : `<button id="btnNatLockSquad" class="success sm-btn" ${natObj.squad.length < 18 ? 'disabled' : ''}>📋 ${FGM.L('btnSubmitNatSquad')}</button>
        <button id="btnNatAutoCall" class="primary sm-btn">⚡ ${FGM.L('natAutoCallBtn')}</button>`;

      return `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
         <div>
           <strong>${FGM.L('natPoolTitle')}</strong> •
           <span style="color:var(--gold);font-weight:900;">${natObj.squad.length} / ${FGM.National.MAX_SQUAD}</span>
         </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            ${lockStatusHtml}
          </div>
        </div>
        <div class="transfer-filters">
          <select id="natPosSel">
            <option value="ALL">${FGM.L('allPos')}</option>
            <option value="KL" ${this.posFilter === 'KL' ? 'selected' : ''}>KL</option>
            <option value="DEF" ${this.posFilter === 'DEF' ? 'selected' : ''}>DEF</option>
            <option value="OS" ${this.posFilter === 'OS' ? 'selected' : ''}>OS</option>
            <option value="FV" ${this.posFilter === 'FV' ? 'selected' : ''}>FV</option>
          </select>
          <select id="natAgeSel">
            <option value="ALL">${FGM.L('trAgeAll')}</option>
            <option value="U21" ${this.ageFilter === 'U21' ? 'selected' : ''}>U21</option>
            <option value="21-25" ${this.ageFilter === '21-25' ? 'selected' : ''}>21-25</option>
            <option value="26-30" ${this.ageFilter === '26-30' ? 'selected' : ''}>26-30</option>
            <option value="31+" ${this.ageFilter === '31+' ? 'selected' : ''}>31+</option>
          </select>
          <select id="natOvrSel">
            <option value="ALL">${FGM.L('trOvrAll')}</option>
            <option value="80+" ${this.ovrFilter === '80+' ? 'selected' : ''}>80+</option>
            <option value="70-79" ${this.ovrFilter === '70-79' ? 'selected' : ''}>70-79</option>
            <option value="60-69" ${this.ovrFilter === '60-69' ? 'selected' : ''}>60-69</option>
            <option value="U60" ${this.ovrFilter === 'U60' ? 'selected' : ''}>&lt;60</option>
          </select>
          <input type="text" id="natSearchInp" value="${this.searchQ}" placeholder="${FGM.L('searchPlaceholder')}" />
        </div>
        <div style="max-height:54vh;overflow-y:auto;">
          <table>
            <thead>
              <tr>
                <th style="text-align:left;">${FGM.L('tblPlayer')}</th>
                <th>${FGM.L('tblTeam')}</th>
                <th>${FGM.L('tblPos')}</th>
                ${thSort('age', FGM.L('tblAge'))}
                ${thSort('ovr', FGM.L('tblOvr'))}
                <th>${FGM.L('natCapsGoalsCol')}</th>
                ${thSort('value', FGM.L('tblVal'))}
                <th>${FGM.L('tblAction')}</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    },
	
    renderQualifiersHtml(s) {
      const qs = s.national?.qualifiers || {};
      const confs = Object.keys(qs);
      if (!confs.length) return `<p style="color:var(--muted);">-</p>`;
      if (!qs[this.selectedConf]) this.selectedConf = confs[0];
      const curQ = qs[this.selectedConf];

      const tabs = `<div class="pill-tabs" style="margin-bottom:10px;">
        ${confs.map(c => `<button class="tab-btn ${c === this.selectedConf ? 'active' : ''}" data-qconf="${c}">${c}</button>`).join('')}
      </div>`;

      const grids = Object.keys(curQ.groups || {}).map(gk => {
        const rows = curQ.groups[gk].map((r, i) => {
          const meta = FGM.National.getNationMeta(r.natId);
          const isUser = r.natId === s.manager?.natTeamId;
          return `<tr class="${i === 0 ? 'zone-cl' : (i === 1 ? 'zone-uefa' : '')} ${isUser ? 'player-row' : ''}">
            <td style="text-align:left;white-space:nowrap;"><span data-inspect-nat="${r.natId}" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><span>${i + 1}.</span>${meta ? FGM.SVG.flag(meta.iso) : ''}<strong>${FGM.Career.getNationName(r.natId)}</strong></span></td>
            <td>${r.o}</td><td>${r.g}</td><td>${r.b}</td><td>${r.m}</td><td>${r.gf - r.ga}</td><td><strong>${r.pts}</strong></td>
          </tr>`;
        }).join('');
        return `<div class="group-card"><h4>${FGM.L('groupWord')} ${gk}</h4>
          <table><thead><tr><th>${FGM.L('tblTeam')}</th><th>${FGM.L('tblP')}</th><th>${FGM.L('tblW')}</th><th>${FGM.L('tblD')}</th><th>${FGM.L('tblL')}</th><th>${FGM.L('tblGD')}</th><th>${FGM.L('tblPts')}</th></tr></thead>
          <tbody>${rows}</tbody></table></div>`;
      }).join('');

      return `${tabs}<div class="tables-grid">${grids}</div>`;
    },

    renderFinalsHtml(s) {
      const f = s.national?.finals;
      if (!f) return '';
      const userNatId = Number(s.manager?.natTeamId) || 0;
      const tourneyTitle = `${s.national.tourneyType === 'EURO' ? FGM.L('euroChampName') : FGM.L('worldCupName')} ${s.national.tourneyYear}`;

      const natLabel = id => {
        if (!id) return '-';
        const m = FGM.National.getNationMeta(id);
        return `<span data-inspect-nat="${id}" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">${m ? FGM.SVG.flag(m.iso) : ''} <span>${FGM.Career.getNationName(id)}</span></span>`;
      };

      const renderKoStage = (title, arr) => {
        if (!arr || !arr.length) return '';
        return `<h4 style="color:var(--gold);margin:14px 0 6px 0;">${title}</h4>
          <div class="ko-grid">${arr.map(m => `
            <div class="ko-card ${(m.a === userNatId || m.b === userNatId) ? 'player-in' : ''}">
              <div class="ko-line ${m.winner === m.a ? 'win' : ''}">${natLabel(m.a)}<strong>${m.sA ?? '-'}</strong></div>
              <div class="ko-line ${m.winner === m.b ? 'win' : ''}">${natLabel(m.b)}<strong>${m.sB ?? '-'}</strong></div>
              ${m.note ? `<div style="font-size:0.68rem;color:#7dd3fc;text-align:center;">${m.note}</div>` : ''}
            </div>`).join('')}
          </div>`;
      };

      const grids = Object.keys(f.groups || {}).map(gk => {
        const rows = f.groups[gk].map((r, i) => {
          const meta = FGM.National.getNationMeta(r.natId);
          return `<tr class="${i < 2 ? 'zone-cl' : ''} ${r.natId === userNatId ? 'player-row' : ''}">
            <td style="text-align:left;white-space:nowrap;"><span data-inspect-nat="${r.natId}" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><span>${i + 1}.</span>${meta ? FGM.SVG.flag(meta.iso) : ''}<strong>${FGM.Career.getNationName(r.natId)}</strong></span></td>
            <td>${r.o}</td><td>${r.gf - r.ga}</td><td><strong>${r.pts}</strong></td>
          </tr>`;
        }).join('');
        return `<div class="group-card"><h4>${FGM.L('groupWord')} ${gk}</h4>
          <table><thead><tr><th>${FGM.L('tblTeam')}</th><th>${FGM.L('tblP')}</th><th>${FGM.L('tblGD')}</th><th>${FGM.L('tblPts')}</th></tr></thead>
          <tbody>${rows}</tbody></table></div>`;
      }).join('');

      const champBanner = f.championId
        ? `<div class="neg-box" style="border-color:var(--gold);text-align:center;font-size:1rem;">🏆 <strong>${tourneyTitle} ${FGM.L('championWord')}:</strong> ${natLabel(f.championId)}</div>`
        : '';

      return `
        <div class="neg-box" style="display:flex;justify-content:space-between;align-items:center;border-color:var(--gold);flex-wrap:wrap;gap:8px;">
          <strong>🏆 ${tourneyTitle} • ${FGM.L('stageWord')}: ${this.formatFinalsStage(f.stage)}</strong>
          ${f.stage !== 'DONE'
            ? `<button id="btnAdvanceFinalsRound" class="success sm-btn">⏩ ${FGM.L('natAdvanceTourneyBtn')}</button>`
            : `<button id="btnFinishFinalsSeason" class="primary sm-btn">▶️ ${FGM.L('startNextSeason')}</button>`}
        </div>
        ${champBanner}
        ${renderKoStage(FGM.L('finalWord'), f.final ? [f.final] : [])}
        ${renderKoStage(FGM.L('sf'), f.sf)}
        ${renderKoStage(FGM.L('qf'), f.qf)}
        ${renderKoStage(FGM.L('round16'), f.r16)}
        <h4 style="color:var(--gold);margin:14px 0 6px 0;">${FGM.L('groupWord')}</h4>
        <div class="tables-grid">${grids}</div>`;
    },

    formatFinalsStage(st) {
      const map = { GROUP: 'groupWord', R16: 'round16', QF: 'qf', SF: 'sf', FINAL: 'finalWord', DONE: 'championWord' };
      return map[st] ? FGM.L(map[st]) : st;
    },

    renderOffersHtml(offers, s) {
      if (!offers.length) return `<p style="color:var(--muted);">${FGM.L('natNoOffersMsg')}</p>`;
      return offers.map(o => `
        <div class="neg-box" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div>
            <strong>${o.kind === 'NATIONAL' ? '🌍' : '🏟️'} ${o.name}</strong> (${FGM.L('repLbl')}: ${o.rep})
            ${o.targetDesc ? `<br><small style="color:var(--gold);">${FGM.L('natTargetLbl')}: ${o.targetDesc}</small>` : ''}
          </div>
          <button class="success sm-btn" data-acc-job="${o.id}">${FGM.L('btnAcceptJob')}</button>
        </div>`).join('');
    },

    bindEvents(box, userNatId, natObj, s) {
      box.querySelectorAll('[data-nsub]').forEach(b => {
        b.onclick = () => { this.subTab = b.dataset.nsub; this.render(); };
      });
      box.querySelectorAll('[data-qconf]').forEach(b => {
        b.onclick = () => { this.selectedConf = b.dataset.qconf; this.render(); };
      });

      // 4-4-2 Milli İlk 11 Slot Seçimi & Yer Değiştirme
      box.querySelectorAll('[data-natslot]').forEach(el => {
        el.onclick = () => {
          const idx = Number(el.dataset.natslot);
          if (this.selectedSlotIdx === null) {
            this.selectedSlotIdx = idx;
          } else if (this.selectedSlotIdx === idx) {
            this.selectedSlotIdx = null;
          } else {
            const tmp = natObj.lineup[this.selectedSlotIdx];
            natObj.lineup[this.selectedSlotIdx] = natObj.lineup[idx];
            natObj.lineup[idx] = tmp;
            this.selectedSlotIdx = null;
            FGM.Career.save();
          }
          this.render();
        };
      });
	  
	        // Sağdaki listeden bir oyuncuya tek tıklamayla ilk 11 değişimi
      box.querySelectorAll('tr[data-nat-row]').forEach(tr => {
        tr.onclick = () => {
          if (!natObj) return;
          const pid = tr.dataset.natRow;
          const inSlotIdx = natObj.lineup.indexOf(pid);
          if (this.selectedSlotIdx !== null) {
            if (inSlotIdx !== -1) {
              const tmp = natObj.lineup[this.selectedSlotIdx];
              natObj.lineup[this.selectedSlotIdx] = pid;
              natObj.lineup[inSlotIdx] = tmp;
            } else {
              natObj.lineup[this.selectedSlotIdx] = pid;
            }
            this.selectedSlotIdx = null;
            FGM.Career.save();
            this.render();
          } else if (inSlotIdx !== -1) {
            this.selectedSlotIdx = inSlotIdx;
            this.render();
          }
        };
      });

      box.querySelectorAll('[data-nat-putxi]').forEach(btn => {
        btn.onclick = () => {
          if (natObj && this.selectedSlotIdx !== null) {
            natObj.lineup[this.selectedSlotIdx] = btn.dataset.natPutxi;
            this.selectedSlotIdx = null;
            FGM.Career.save();
            this.render();
          }
        };
      });

      const autoXiBtn = document.getElementById('btnNatAutoXI');
      if (autoXiBtn && natObj) {
        autoXiBtn.onclick = () => {
          const fake = { roster: natObj.squad, lineup: [], captainId: null, reputation: natObj.rep };
          FGM.Rating.autoPickXI(fake, s.players);
          natObj.lineup = fake.lineup;
          natObj.captainId = fake.captainId;
          this.selectedSlotIdx = null;
          FGM.Career.save();
          this.render();
        };
      }

      // Milli Maçı Air Hockey Sahasında Oyna veya Simüle Et
      const nextNatMatch = FGM.National.getUserNextNationalMatch(s);
      const playNatBtn = document.getElementById('btnPlayNatMatch');
      if (playNatBtn && nextNatMatch) {
        playNatBtn.onclick = () => {
          FGM.Audio.init();
          FGM.UI.showView('viewMatch');
          FGM.MatchEngine.startMatch(nextNatMatch);
        };
      }
      const simNatBtn = document.getElementById('btnSimNatMatch');
      if (simNatBtn && nextNatMatch) {
        simNatBtn.onclick = () => {
          const res = FGM.National.simNationalMatch(userNatId, nextNatMatch.oppNatId, nextNatMatch.knockout, s);
          if (nextNatMatch.phase === 'FINALS') {
            FGM.National.advanceFinalsStep(s, { uG: res.sA, oG: res.sB, winnerNatId: res.winnerId, note: res.note });
          } else {
            FGM.Career.completeWeek(nextNatMatch, res.sA, res.sB, null, res.note);
          }
          FGM.UI.Hub.refreshHeaderAndTopBar();
          this.render();
        };
      }

      const advFinalsBtn = document.getElementById('btnAdvanceFinalsRound');
      if (advFinalsBtn) {
        advFinalsBtn.onclick = () => {
          FGM.National.advanceFinalsStep(s, null);
          FGM.Career.save();
          FGM.UI.Hub.refreshHeaderAndTopBar();
          this.render();
        };
      }
	  
      const finSeasonBtn = document.getElementById('btnFinishFinalsSeason');
      if (finSeasonBtn) {
        finSeasonBtn.onclick = () => {
          FGM.Career.finishFinalsAndAdvanceSeason();
          FGM.UI.Hub.refreshHeaderAndTopBar();
          FGM.UI.Hub.switchTab('overview');
        };
      }

      box.querySelectorAll('[data-nat-add]').forEach(b => {
        b.onclick = () => {
          if (natObj && natObj.squad.length < FGM.National.MAX_SQUAD && !natObj.squad.includes(b.dataset.natAdd)) {
            natObj.squad.push(b.dataset.natAdd);
            FGM.Career.save(); this.render();
          }
        };
      });
      box.querySelectorAll('[data-nat-rem]').forEach(b => {
        b.onclick = () => {
          if (natObj) {
            const remId = b.dataset.natRem;
            natObj.squad = natObj.squad.filter(id => id !== remId);
            if (natObj.lineup && natObj.lineup.includes(remId)) {
              const fake = { roster: natObj.squad, lineup: [], captainId: null, reputation: natObj.rep };
              FGM.Rating.autoPickXI(fake, s.players);
              natObj.lineup = fake.lineup;
            }
            FGM.Career.save(); this.render();
          }
        };
      });
      const autoBtn = document.getElementById('btnNatAutoCall');
      if (autoBtn && natObj) {
        autoBtn.onclick = () => {
          natObj.squad = FGM.National.autoSelectSquad(userNatId, s);
          const fake = { roster: natObj.squad, lineup: [], captainId: null, reputation: natObj.rep };
          FGM.Rating.autoPickXI(fake, s.players);
          natObj.lineup = fake.lineup;
          FGM.Career.save(); this.render();
        };
      }
	  const lockBtn = document.getElementById('btnNatLockSquad');
      if (lockBtn && natObj) {
        lockBtn.onclick = () => {
          natObj.squadLocked = true;
          FGM.Career.save();
          this.render();
        };
      }
      box.querySelectorAll('[data-pcard]').forEach(el => {
        el.onclick = e => {
          e.stopPropagation();
          FGM.UI.Squad?.openPlayerCardModal?.(el.dataset.pcard);
        };
      });
      box.querySelectorAll('[data-acc-job]').forEach(btn => {
        btn.onclick = () => {
          if (FGM.Career.acceptManagerJobOffer(btn.dataset.accJob)) {
            FGM.UI.Hub.refreshHeaderAndTopBar();
            this.render();
          }
        };
      });

      box.querySelectorAll('th.nsort-th').forEach(th => {
        th.onclick = () => {
          const k = th.dataset.nsort;
          const rules = FGM.UI.Transfer.sortRules;
          const existing = rules.find(r => r.key === k);
          if (existing) existing.dir = existing.dir === 'asc' ? 'desc' : 'asc';
          else rules.unshift({ key: k, dir: k === 'age' ? 'asc' : 'desc' });
          this.render();
        };
      });
      box.querySelectorAll('sup[data-npri]').forEach(sup => {
        sup.onclick = e => {
          e.stopPropagation();
          const idx = FGM.UI.Transfer.sortRules.findIndex(r => r.key === sup.dataset.npri);
          if (idx > 0) {
            const [it] = FGM.UI.Transfer.sortRules.splice(idx, 1);
            FGM.UI.Transfer.sortRules.unshift(it);
            this.render();
          }
        };
      });

      const posS = document.getElementById('natPosSel');
      if (posS) posS.onchange = () => { this.posFilter = posS.value; this.render(); };
      const ageS = document.getElementById('natAgeSel');
      if (ageS) ageS.onchange = () => { this.ageFilter = ageS.value; this.render(); };
      const ovrS = document.getElementById('natOvrSel');
      if (ovrS) ovrS.onchange = () => { this.ovrFilter = ovrS.value; this.render(); };
      const srch = document.getElementById('natSearchInp');
      if (srch) srch.oninput = () => { this.searchQ = srch.value.trim().toLowerCase(); this.render(); };

      box.querySelectorAll('[data-inspect-nat]').forEach(el => {
        el.onclick = e => {
          e.stopPropagation();
          this.openNationInspectModal(Number(el.dataset.inspectNat));
        };
      });
    },
    openNationInspectModal(natId) {
      const s = FGM.Career.state;
      const meta = FGM.National?.getNationMeta(natId);
      const nt = s?.national?.teams?.[natId];
      if (!meta || !nt) return;

      if (natId === Number(s.manager?.natTeamId)) {
        FGM.UI.Hub?.switchTab?.('national');
        this.subTab = 'LINEUP';
        this.render();
        return;
      }

      FGM.National.ensureLocalPool(natId, s, false);
      if (!nt.squad || nt.squad.length < 11) {
        nt.squad = FGM.National.autoSelectSquad(natId, s);
      }
      if (!nt.lineup || nt.lineup.length !== 11) {
        const fake = { roster: nt.squad, lineup: [], captainId: null, reputation: nt.rep };
        FGM.Rating.autoPickXI(fake, s.players);
        nt.lineup = fake.lineup;
        nt.captainId = fake.captainId;
      }

      const allTabs = ['overview', 'squad', 'transfer', 'finances', 'leagues', 'cup', 'euro', 'coeff', 'board', 'museum', 'national', 'news'];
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
        if (anchor && anchor.parentNode) anchor.parentNode.appendChild(viewEl);
      }
      viewEl.classList.remove('hidden');

      const natOvr = FGM.National.calcNationalRating(natId, s);
      const slots = FGM.Rating.FORMATION_442;
      const xi = nt.lineup || [];
      const xiSet = new Set(xi);

      const rows442 = [{ indices: [9, 10] }, { indices: [5, 6, 7, 8] }, { indices: [1, 2, 3, 4] }, { indices: [0] }];
      const pitchHtml = rows442.map(r => `<div class="form-row">${r.indices.map(idx => {
        const slotPos = slots[idx], pid = xi[idx], p = s.players[pid];
        const eff = p ? FGM.Rating.getEffectiveOvr(p, slotPos) : 0;
        const posPen = p ? FGM.Rating.getPositionPenalty(p, slotPos) : 0;
        const fit = p ? Math.round(p.fitness !== undefined ? p.fitness : 100) : 100;
        const fitCol = fit >= 75 ? '#22c55e' : (fit >= 55 ? '#eab308' : '#ef4444');
        const isCap = p && nt.captainId === p.id;
        return `<div class="xi-slot ${posPen > 0 ? 'oop' : ''}" ${p ? `data-pcard="${p.id}"` : ''} style="cursor:${p ? 'pointer' : 'default'};">
          <div class="xi-pos">${isCap ? '©️ ' : ''}${slotPos} ${p && p.pos !== slotPos ? `(${p.pos})` : ''}</div>
          <div class="xi-name">${p ? p.name : '-'}</div>
          <div class="xi-ovr">${eff}${posPen > 0 ? ` <span class="pen">(-${posPen})</span>` : ''}</div>
          ${p ? `<div class="xi-fit-bg"><div class="xi-fit-fill" style="width:${fit}%;background:${fitCol};"></div></div>` : ''}
        </div>`;
      }).join('')}</div>`).join('');

      // Eleme / Turnuva grubu puan özeti & maçları
      let grpRow = { o: 0, g: 0, b: 0, m: 0, gf: 0, ga: 0, pts: 0 }, rankIdx = -1, grpName = meta.conf;
      const playedList = [], upcomingList = [];
      const q = s.national?.qualifiers?.[meta.conf];
      if (q) {
        for (const gk of Object.keys(q.groups || {})) {
          const idx = q.groups[gk].findIndex(r => r.natId === natId);
          if (idx !== -1) {
            rankIdx = idx; grpRow = q.groups[gk][idx]; grpName = `${meta.conf} • ${FGM.L('groupWord')} ${gk}`;
            (q.fixtures?.[gk] || []).forEach((rnd, rIdx) => {
              const pair = rnd.find(m => m[0] === natId || m[1] === natId);
              if (!pair) return;
              const isH = pair[0] === natId, oppId = isH ? pair[1] : pair[0];
              const om = FGM.National.getNationMeta(oppId);
              if (pair[2] !== undefined) {
                const gf = isH ? pair[2] : pair[3], ga = isH ? pair[3] : pair[2];
                const col = gf > ga ? '#86efac' : (gf === ga ? '#fde047' : '#fca5a5');
                playedList.push(`<div class="finance-log-row"><span data-inspect-nat="${oppId}" style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">${rIdx + 1}. ${isH ? FGM.L('homeShort') : FGM.L('awayShort')} ${om ? FGM.SVG.flag(om.iso) : ''} <strong>${FGM.Career.getNationName(oppId)}</strong></span><strong style="color:${col};">${gf} - ${ga}</strong></div>`);
              } else {
                upcomingList.push(`<div class="finance-log-row"><span data-inspect-nat="${oppId}" style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">${rIdx + 1}. ${isH ? FGM.L('homeShort') : FGM.L('awayShort')} ${om ? FGM.SVG.flag(om.iso) : ''} <strong>${FGM.Career.getNationName(oppId)}</strong></span><span style="color:var(--muted);">OVR ${FGM.National.calcNationalRating(oppId, s)}</span></div>`);
              }
            });
            break;
          }
        }
      }

      const squad = nt.squad.map(id => s.players[id]).filter(Boolean)
        .sort((a, b) => ((xiSet.has(a.id) ? 0 : 1) - (xiSet.has(b.id) ? 0 : 1)) || (b.ovr || 50) - (a.ovr || 50));

      const rowsHtml = squad.map(p => {
        const inXI = xiSet.has(p.id), slotIdx = xi.indexOf(p.id), isCap = nt.captainId === p.id;
        const cl = p.clubId ? s.clubs[p.clubId] : null;
        const stHtml = inXI
          ? `<strong style="color:#86efac;">XI (${slots[slotIdx]})</strong>${isCap ? ' <span class="status-badge" style="background:rgba(245,197,24,0.25);color:var(--gold);">©️</span>' : ''}`
          : `<span style="color:var(--muted);">${FGM.L('reserveTag')}</span>`;
        return `<tr>
          <td style="text-align:left;"><strong data-pcard="${p.id}" style="cursor:pointer;">${p.name}</strong></td>
          <td style="white-space:nowrap;">${cl ? `<span data-inspect-club="${cl.id}" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">${FGM.SVG.crest(cl, 'sm')} <span>${cl.short}</span></span>` : FGM.L('natDomesticLeague')}</td>
          <td>${p.pos}</td>
          <td>${p.age}</td>
          <td><strong style="color:var(--gold);">${p.ovr}</strong></td>
          <td>${stHtml}</td>
          <td>${p.natCaps || 0} / ${p.natGoals || 0}</td>
        </tr>`;
      }).join('');

      viewEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid var(--border);">
          <div style="display:flex;align-items:center;gap:12px;">
            ${FGM.SVG.flag(meta.iso)}
            <div>
              <h2 style="margin:0;border:none;padding:0;font-size:1.2rem;">${FGM.Career.getNationName(natId)}</h2>
              <div style="font-size:0.8rem;color:var(--silver);margin-top:3px;">${grpName}</div>
            </div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <div class="ctb-pill"><span>${FGM.L('stRank')}</span><strong>${rankIdx >= 0 ? `#${rankIdx + 1} (${grpRow.pts} P)` : '-'}</strong></div>
            <div class="ctb-pill"><span>OVR</span><strong>${natOvr}</strong></div>
            <div class="ctb-pill"><span>${FGM.L('repLbl')}</span><strong>${meta.rep}</strong></div>
            <button id="btnCloseNatPageInspect" class="primary" style="margin-left:6px;">← ${FGM.L('btnClose')}</button>
          </div>
        </div>
        <div class="squad-layout">
          <div>
            <h3 style="margin-top:0;">4-4-2</h3>
            <div class="formation-pitch">${pitchHtml}</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
              <div class="neg-box" style="margin:0;"><strong style="color:#86efac;display:block;margin-bottom:6px;font-size:0.78rem;">${FGM.L('matchdayResults', { w: grpRow.o })}</strong><div class="finance-log" style="max-height:175px;">${playedList.slice(-5).reverse().join('') || '-'}</div></div>
              <div class="neg-box" style="margin:0;"><strong style="color:#7dd3fc;display:block;margin-bottom:6px;font-size:0.78rem;">${FGM.L('matchWord')} (+)</strong><div class="finance-log" style="max-height:175px;">${upcomingList.slice(0, 5).join('') || '-'}</div></div>
            </div>
          </div>
          <div style="overflow-x:auto;">
            <h3 style="margin-top:0;">${FGM.L('squadLbl')} (${squad.length})</h3>
            <table>
              <thead><tr><th style="text-align:left;">${FGM.L('tblPlayer')}</th><th>${FGM.L('tblTeam')}</th><th>${FGM.L('tblPos')}</th><th>${FGM.L('tblAge')}</th><th>${FGM.L('tblOvr')}</th><th>${FGM.L('colStatus')}</th><th>${FGM.L('natCapsGoalsCol')}</th></tr></thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </div>`;

      viewEl.querySelectorAll('[data-pcard]').forEach(el => {
        el.onclick = e => { e.stopPropagation(); FGM.UI.Squad?.openPlayerCardModal?.(el.dataset.pcard); };
      });
      viewEl.querySelectorAll('[data-inspect-nat]').forEach(el => {
        el.onclick = e => { e.stopPropagation(); this.openNationInspectModal(Number(el.dataset.inspectNat)); };
      });
      FGM.UI.Hub?.bindClubInspectLinks?.(viewEl);
      document.getElementById('btnCloseNatPageInspect').onclick = () => {
        viewEl.classList.add('hidden');
        FGM.UI.Hub?.switchTab?.(FGM.UI.Hub.activeTab || 'national');
      };
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
})(window.FGM);
