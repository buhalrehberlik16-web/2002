window.FGM = window.FGM || {};
FGM.UI = FGM.UI || {};

(function (FGM) {
  const { fmtMoney } = FGM.Utils;

  FGM.UI.Select = {
    selectMode: 'CLUB', // 'CLUB' | 'NATIONAL'
    managerDraft: null,
    countryId: null,
    leagueId: null,
    confId: 'UEFA',
    selectedClubId: null,

    show(mode = 'CLUB', managerDraft = null) {
      this.selectMode = mode || 'CLUB';
      if (managerDraft) this.managerDraft = managerDraft;
      this.selectedClubId = null;
      FGM.UI.showView('viewSelect');

      if (this.selectMode === 'NATIONAL') {
        this.confId = 'UEFA';
      } else {
        const countries = FGM.Registry.getCountries();
        if (!this.countryId || !FGM.Registry.countries[this.countryId]) {
          this.countryId = countries[0] ? countries[0].id : null;
        }
        const leagues = this.countryId ? FGM.Registry.getLeaguesByCountry(this.countryId) : [];
        if (!this.leagueId || !leagues.some(l => l.id === this.leagueId)) {
          this.leagueId = leagues[0] ? leagues[0].id : null;
        }
      }
      this.render();
    },

    previewClubOvr(rawClub) {
      const ps = (rawClub.players || []).slice().sort((a, b) => b.ovr - a.ovr);
      if (!ps.length) return 60;
      const top11 = ps.slice(0, 11);
      const topBench = ps.slice(11, 16);
      const avg11 = top11.reduce((s, p) => s + p.ovr, 0) / top11.length;
      const avgBench = topBench.length ? topBench.reduce((s, p) => s + p.ovr, 0) / topBench.length : avg11 - 4;
      return Math.round(avg11 * 0.88 + avgBench * 0.12);
    },

    render() {
      const titleEl = document.getElementById('selHeroTitle');
      const subEl = document.getElementById('selHeroSub');
      const cTabs = document.getElementById('selectCountryTabs');
      const lTabs = document.getElementById('selectLeagueTabs');
      const gWrap = document.getElementById('selectGroupWrap');
      const grid = document.getElementById('selectClubsGrid');

      // MİLLİ TAKIM SEÇİM MODU
      // MİLLİ TAKIM SEÇİM MODU
      if (this.selectMode === 'NATIONAL') {
        if (titleEl) titleEl.textContent = FGM.L('selNatTitle');
        if (subEl) subEl.textContent = FGM.L('selNatSub');
        document.getElementById('lblSelectCountry').textContent = FGM.L('confWord');
        document.getElementById('lblSelectLeague').textContent = '';
        lTabs.innerHTML = '';
        gWrap.classList.add('hidden');

        const confs = ['UEFA', 'CONMEBOL', 'CAF', 'AFC', 'CONCACAF', 'OFC'];
        cTabs.innerHTML = confs.map(cf => `
          <button class="tab-btn ${cf === this.confId ? 'active' : ''}" data-cf="${cf}">${cf}</button>
        `).join('');
        cTabs.querySelectorAll('button').forEach(b => {
          b.onclick = () => {
            this.confId = b.dataset.cf;
            this.selectedClubId = null;
            this.render();
          };
        });

        // Tüm yüklü ligler + serbest oyunculardan ülke bazlı OVR ve havuz sayısı önizlemesi çıkar
        const natStats = {};
        const addPreviewPlayer = (natId, ovr) => {
          const nid = Number(natId) || 0;
          if (!nid) return;
          if (!natStats[nid]) natStats[nid] = [];
          natStats[nid].push(Number(ovr) || 50);
        };
        (FGM.Registry.getAllLeagues() || []).forEach(lg => {
          (lg.clubs || []).forEach(cl => {
            (cl.players || []).forEach(rp => addPreviewPlayer(rp.nat, rp.ovr));
          });
        });
        (FGM.FREE_AGENTS_POOL || []).forEach(fa => addPreviewPlayer(fa[12], fa[3]));

        const nations = (FGM.National ? FGM.National.getAllNations() : [])
          .filter(n => n.conf === this.confId)
          .sort((a, b) => b.rep - a.rep);

        grid.innerHTML = nations.map(n => {
          const sel = String(this.selectedClubId) === String(n.id);
          const ovrs = [];
          (n.ids || [n.id]).forEach(id => { if (natStats[id]) ovrs.push(...natStats[id]); });
          ovrs.sort((a, b) => b - a);

          const poolCount = ovrs.length;
          let natOvr = Math.round(n.rep * 0.92);
          if (ovrs.length >= 11) {
            const top11 = ovrs.slice(0, 11);
            const bench = ovrs.slice(11, 16);
            const a11 = top11.reduce((s, v) => s + v, 0) / top11.length;
            const aB = bench.length ? bench.reduce((s, v) => s + v, 0) / bench.length : a11 - 3;
            natOvr = Math.round(a11 * 0.88 + aB * 0.12);
          }

          return `
            <button class="club-pick-card ${sel ? 'selected' : ''}" data-clubid="${n.id}">
              <div class="club-pick-head">
                <div class="club-pick-name">${FGM.SVG.flag(n.iso)} <span>${n.name}</span></div>
                <span class="hdr-pill">OVR ${natOvr}</span>
              </div>
              <div class="club-pick-stats">
                <div class="club-pick-stat"><span>${FGM.L('repLbl')}</span><strong>${n.rep}</strong></div>
                <div class="club-pick-stat"><span>${FGM.L('squadLbl')}</span><strong>${Math.max(25, poolCount)}</strong></div>
                <div class="club-pick-stat"><span>${FGM.L('natTargetLbl')}</span><strong>${n.rep >= 85 ? FGM.L('sf') : (n.rep >= 75 ? FGM.L('natTargetQual') : FGM.L('natTargetCompete'))}</strong></div>
              </div>
            </button>
          `;
        }).join('');

        grid.querySelectorAll('.club-pick-card').forEach(btn => {
          btn.onclick = () => {
            this.selectedClubId = Number(btn.dataset.clubid);
            this.render();
          };
        });

        document.getElementById('btnConfirmClub').disabled = !this.selectedClubId;
        return;
      }
      // KULÜP SEÇİM MODU (MEVCUT YAPI)
      if (titleEl) titleEl.textContent = FGM.L('selTitle');
      if (subEl) subEl.textContent = FGM.L('selSub');
      document.getElementById('lblSelectCountry').textContent = FGM.L('selCountry');
      document.getElementById('lblSelectLeague').textContent = FGM.L('selLeague');

      const countries = FGM.Registry.getCountries();
      cTabs.innerHTML = countries.map(c => `
        <button class="tab-btn ${c.id === this.countryId ? 'active' : ''}" data-cid="${c.id}">
          ${FGM.SVG.flag(c.id)} ${FGM.T(c.name)}
        </button>
      `).join('');
      cTabs.querySelectorAll('button').forEach(b => {
        b.onclick = () => {
          this.countryId = b.dataset.cid;
          const ls = FGM.Registry.getLeaguesByCountry(this.countryId);
          this.leagueId = ls[0] ? ls[0].id : null;
          this.selectedClubId = null;
          this.render();
        };
      });

      const tierBuckets = this.countryId ? FGM.Registry.getTierGroupsByCountry(this.countryId) : [];
      const curLeague = FGM.Registry.getLeague(this.leagueId);
      const activeTier = curLeague ? curLeague.tier : (tierBuckets[0]?.tier ?? 1);
      const activeBucket = tierBuckets.find(tb => tb.tier === activeTier) || tierBuckets[0] || null;
      if (activeBucket && !activeBucket.leagues.some(l => l.id === this.leagueId)) {
        this.leagueId = activeBucket.leagues[0].id;
      }

      lTabs.innerHTML = tierBuckets.map(tb => {
        const isActive = activeBucket && tb.tier === activeBucket.tier;
        const suffix = tb.isMulti ? ` (${FGM.L('tierWord')} ${tb.tier} • ${tb.leagues.length} ${FGM.L('groupsWord')}) ▾` : ` (${FGM.L('tierWord')} ${tb.tier})`;
        return `<button class="tab-btn ${isActive ? 'active' : ''}" data-tier="${tb.tier}">${tb.parentName}${suffix}</button>`;
      }).join('');

      lTabs.querySelectorAll('button').forEach(b => {
        b.onclick = () => {
          const t = Number(b.dataset.tier);
          const tb = tierBuckets.find(x => x.tier === t);
          if (!tb || !tb.leagues.length) return;
          if (!tb.leagues.some(l => l.id === this.leagueId)) {
            this.leagueId = tb.leagues[0].id;
            this.selectedClubId = null;
          }
          this.render();
        };
      });

      const gTabs = document.getElementById('selectGroupTabs');
      if (activeBucket && activeBucket.isMulti) {
        gWrap.classList.remove('hidden');
        gTabs.innerHTML = activeBucket.leagues.map(l => {
          const gLbl = FGM.Registry.getGroupLabel(l, activeBucket.parentName);
          return `<button class="tab-btn ${l.id === this.leagueId ? 'active' : ''}" data-lid="${l.id}">${gLbl}</button>`;
        }).join('');
        gTabs.querySelectorAll('button').forEach(b => {
          b.onclick = () => {
            this.leagueId = b.dataset.lid;
            this.selectedClubId = null;
            this.render();
          };
        });
      } else {
        gWrap.classList.add('hidden');
        gTabs.innerHTML = '';
      }

      const league = FGM.Registry.getLeague(this.leagueId);
      if (!league) {
        grid.innerHTML = `<div class="card">${FGM.L('noLeagueData')}</div>`;
        document.getElementById('btnConfirmClub').disabled = true;
        return;
      }

      grid.innerHTML = league.clubs.map(c => {
        const ovr = this.previewClubOvr(c);
        const sel = c.id === this.selectedClubId;
        return `
          <button class="club-pick-card ${sel ? 'selected' : ''}" data-clubid="${c.id}">
            <div class="club-pick-head">
              <div class="club-pick-name">${FGM.SVG.crest(c)} <span>${c.name}</span></div>
              <span class="hdr-pill">OVR ${ovr}</span>
            </div>
            <div class="club-pick-stats">
              <div class="club-pick-stat"><span>${FGM.L('budgetLbl')}</span><strong>${fmtMoney(c.budget || 5)}</strong></div>
              <div class="club-pick-stat"><span>${FGM.L('repLbl')}</span><strong>${c.reputation || 65}</strong></div>
              <div class="club-pick-stat"><span>${FGM.L('squadLbl')}</span><strong>${(c.players || []).length}</strong></div>
            </div>
          </button>
        `;
      }).join('');

      grid.querySelectorAll('.club-pick-card').forEach(btn => {
        btn.onclick = () => {
          this.selectedClubId = btn.dataset.clubid;
          this.render();
        };
      });

      document.getElementById('btnConfirmClub').disabled = !this.selectedClubId;
    }
  };
})(window.FGM);
