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
      FGM.National.ensureLocalPool(userNatId, s);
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
        const selCls = this.selectedSlotIdx === idx ? 'selected-slot' : '';
        return `<div class="xi-slot ${posPen > 0 ? 'oop' : ''} ${selCls}" data-natslot="${idx}">
          <div class="xi-pos">${slotPos} ${p && p.pos !== slotPos ? `(${p.pos})` : ''}</div>
          <div class="xi-name">${p ? p.name : '-'}</div>
          <div class="xi-ovr">${eff}${posPen > 0 ? ` <span class="pen">(-${posPen})</span>` : ''}</div>
        </div>`;
      }).join('')}</div>`).join('');

      const squadObjs = natObj.squad.map(id => s.players[id]).filter(Boolean)
        .sort((a, b) => ((xiSet.has(a.id) ? 0 : 1) - (xiSet.has(b.id) ? 0 : 1)) || (b.ovr || 50) - (a.ovr || 50));

      const squadRows = squadObjs.map(p => {
        const inXI = xiSet.has(p.id);
        const slotIdx = xi.indexOf(p.id);
        const cl = p.clubId ? s.clubs[p.clubId] : null;
        const swapBtn = (!inXI && this.selectedSlotIdx !== null)
          ? `<button class="primary sm-btn" data-nat-putxi="${p.id}">⬆ XI</button>`
          : (inXI ? `<strong style="color:#86efac;">XI (${slots[slotIdx]})</strong>` : `<span style="color:var(--muted);">${FGM.L('reserveTag')}</span>`);
        return `<tr class="${inXI ? 'player-row' : ''}">
          <td style="text-align:left;"><strong data-pcard="${p.id}">${p.name}</strong></td>
          <td>${cl ? cl.short : FGM.L('natDomesticLeague')}</td>
          <td>${p.pos}</td>
          <td>${p.age}</td>
          <td><strong style="color:var(--gold);">${p.ovr}</strong></td>
          <td>${p.natCaps || 0} / ${p.natGoals || 0}</td>
          <td>${swapBtn}</td>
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
      if (!natObj.squad || !natObj.squad.length) {
        natObj.squad = FGM.National.autoSelectSquad(userNatId, s);
      }
      if (!natObj.lineup || natObj.lineup.length !== 11 || natObj.lineup.some(id => !natObj.squad.includes(id))) {
        const fake = { roster: natObj.squad, lineup: natObj.lineup || [], captainId: natObj.captainId, reputation: natObj.rep };
        FGM.Rating.autoPickXI(fake, s.players);
        natObj.lineup = fake.lineup;
        natObj.captainId = fake.captainId;
      }

      const selectedSet = new Set(natObj.squad);
      const xiSet = new Set(natObj.lineup || []);

      // Sıradaki milli maç kontrolü (Milli ara haftası veya Yaz Turnuvası)
      const nextNatMatch = FGM.National.getUserNextNationalMatch(s);
      const natBreakWIdxs = new Set([3, 7, 11, 24, 30]);
      const curSlot = FGM.Career.getCurrentCalendarSlot();
      const canPlayNow = nextNatMatch && (s.national?.phase === 'FINALS' || (curSlot && curSlot.type === 'LEAGUE' && natBreakWIdxs.has(curSlot.wIdx)));
      const oppName = nextNatMatch ? FGM.Career.getNationName(nextNatMatch.oppNatId) : '';
      const oppMeta = nextNatMatch ? FGM.National.getNationMeta(nextNatMatch.oppNatId) : null;

      // 4-4-2 Milli İlk 11 Saha Görünümü
      const slots = FGM.Rating.FORMATION_442;
      const xi = natObj.lineup || [];
      const rows442 = [{ indices: [9, 10] }, { indices: [5, 6, 7, 8] }, { indices: [1, 2, 3, 4] }, { indices: [0] }];
      const pitchHtml = rows442.map(r => `<div class="form-row">${r.indices.map(idx => {
        const slotPos = slots[idx], pid = xi[idx], p = s.players[pid];
        const eff = p ? FGM.Rating.getEffectiveOvr(p, slotPos) : 0;
        const posPen = p ? FGM.Rating.getPositionPenalty(p, slotPos) : 0;
        const selCls = this.selectedSlotIdx === idx ? 'selected-slot' : '';
        return `<div class="xi-slot ${posPen > 0 ? 'oop' : ''} ${selCls}" data-natslot="${idx}">
          <div class="xi-pos">${slotPos} ${p && p.pos !== slotPos ? `(${p.pos})` : ''}</div>
          <div class="xi-name">${p ? p.name : '-'}</div>
          <div class="xi-ovr">${eff}${posPen > 0 ? ` <span class="pen">(-${posPen})</span>` : ''}</div>
        </div>`;
      }).join('')}</div>`).join('');

      // Geniş havuzu getir ve Transfer.sortRules ile sırala
      let pool = FGM.National.getEligiblePool(userNatId, s).filter(p => {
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
        const inXI = xiSet.has(p.id);
        const cl = p.clubId ? s.clubs[p.clubId] : null;
        const inj = (p.injuredWeeks || 0) > 0;
        const val = FGM.Rating.calcMarketValue(p);
        const xiSwapBtn = (isIn && !inXI && this.selectedSlotIdx !== null)
          ? `<button class="primary sm-btn" data-nat-putxi="${p.id}">⬆ XI</button> `
          : '';
        const actBtn = inj
          ? `<span class="status-badge status-inj">🏥 ${p.injuredWeeks}${FGM.L('wkShort')}</span>`
          : (isIn
            ? `${xiSwapBtn}<button class="danger sm-btn" data-nat-rem="${p.id}">${FGM.L('natRemoveBtn')}</button>`
            : `<button class="success sm-btn" data-nat-add="${p.id}" ${natObj.squad.length >= FGM.National.MAX_SQUAD ? 'disabled' : ''}>${FGM.L('natCallBtn')}</button>`);

        return `<tr class="${isIn ? 'player-row' : ''}">
          <td style="text-align:left;"><strong data-pcard="${p.id}">${p.name}</strong>${inXI ? ' <span class="status-badge tier-star">XI</span>' : ''}</td>
          <td>${cl ? `${FGM.SVG.crest(cl, 'sm')} ${cl.short}` : (p.isNatOnly ? FGM.L('natDomesticLeague') : FGM.L('freeWord'))}</td>
          <td>${p.pos}</td>
          <td>${p.age}</td>
          <td><strong style="color:var(--gold);">${p.ovr}</strong></td>
          <td>${p.natCaps || 0} / ${p.natGoals || 0}</td>
          <td>${fmtMoney(val)}</td>
          <td>${actBtn}</td>
        </tr>`;
      }).join('');

      const matchBannerHtml = canPlayNow ? `
        <div class="neg-box" style="border-color:#22c55e;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div style="display:flex;align-items:center;gap:8px;">
            ${oppMeta ? FGM.SVG.flag(oppMeta.iso) : '⚽'}
            <div>
              <strong style="color:#86efac;">${nextNatMatch.isHome ? FGM.L('homeShort') : FGM.L('awayShort')} vs ${oppName}</strong>
              <div style="font-size:0.76rem;color:var(--silver);">${nextNatMatch.stadium}</div>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="btnPlayNatMatch" class="success">⚽ ${FGM.L('playMatch')}</button>
            <button id="btnSimNatMatch" class="primary">⏩ ${FGM.L('simMatch')}</button>
          </div>
        </div>` : '';

      return `
        ${matchBannerHtml}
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
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <div>
                <strong>${FGM.L('natPoolTitle')}</strong> •
                <span style="color:var(--gold);font-weight:900;">${natObj.squad.length} / ${FGM.National.MAX_SQUAD}</span>
              </div>
              <button id="btnNatAutoCall" class="primary sm-btn">⚡ ${FGM.L('natAutoCallBtn')}</button>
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
            </div>
          </div>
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
      const userNatId = s.manager?.natTeamId || 0;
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

      return `
        <div class="neg-box" style="display:flex;justify-content:space-between;align-items:center;border-color:var(--gold);">
          <strong>🏆 ${s.national.tourneyType === 'EURO' ? FGM.L('euroChampName') : FGM.L('worldCupName')} ${s.national.tourneyYear} • ${FGM.L('stageWord')}: ${f.stage}</strong>
          ${f.stage !== 'DONE' ? `<button id="btnAdvanceFinalsRound" class="success sm-btn">⏩ ${FGM.L('natAdvanceTourneyBtn')}</button>` : ''}
        </div>
        <div class="tables-grid">${grids}</div>`;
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

      if (!nt.squad || nt.squad.length < 11) {
        nt.squad = FGM.National.autoSelectSquad(natId, s);
      }
      const natOvr = FGM.National.calcNationalRating(natId, s);
      const players = nt.squad.map(id => s.players[id]).filter(Boolean).sort((a, b) => (b.ovr || 50) - (a.ovr || 50));

      const modal = document.getElementById('transferModal');
      const body = document.getElementById('transferModalBody');
      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
          <div style="display:flex;align-items:center;gap:10px;">
            ${FGM.SVG.flag(meta.iso)}
            <div>
              <h2 style="margin:0;">${FGM.Career.getNationName(natId)}</h2>
              <div style="font-size:0.8rem;color:var(--silver);">${meta.conf} • ${FGM.L('repLbl')}: <strong>${meta.rep}</strong></div>
            </div>
          </div>
          <span class="hdr-pill">OVR ${natOvr}</span>
        </div>
        <div style="max-height:52vh;overflow-y:auto;">
          <table>
            <thead>
              <tr>
                <th style="text-align:left;">${FGM.L('tblPlayer')}</th>
                <th>${FGM.L('tblTeam')}</th>
                <th>${FGM.L('tblPos')}</th>
                <th>${FGM.L('tblAge')}</th>
                <th>${FGM.L('tblOvr')}</th>
                <th>${FGM.L('natCapsGoalsCol')}</th>
              </tr>
            </thead>
            <tbody>
              ${players.map(p => {
                const cl = p.clubId ? s.clubs[p.clubId] : null;
                return `<tr>
                  <td style="text-align:left;"><strong data-pcard="${p.id}" style="cursor:pointer;">${p.name}</strong></td>
                  <td>${cl ? cl.short : FGM.L('natDomesticLeague')}</td>
                  <td>${p.pos}</td>
                  <td>${p.age}</td>
                  <td><strong style="color:var(--gold);">${p.ovr}</strong></td>
                  <td>${p.natCaps || 0} / ${p.natGoals || 0}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
        <div class="modal-actions"><button id="btnCloseNatInspect" class="primary">${FGM.L('btnClose')}</button></div>`;

      modal.classList.remove('hidden');
      body.querySelectorAll('[data-pcard]').forEach(el => {
        el.onclick = () => FGM.UI.Squad?.openPlayerCardModal?.(el.dataset.pcard);
      });
      document.getElementById('btnCloseNatInspect').onclick = () => modal.classList.add('hidden');
    }
  };
})(window.FGM);
