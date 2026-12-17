window.FGM = window.FGM || {};
FGM.UI = FGM.UI || {};

(function (FGM) {
  const { fmtMoney } = FGM.Utils;

  FGM.UI.Select = {
    countryId: null,
    leagueId: null,
    selectedClubId: null,

    show() {
      FGM.UI.showView('viewSelect');
      const countries = FGM.Registry.getCountries();
      if (!this.countryId || !FGM.Registry.countries[this.countryId]) {
        this.countryId = countries[0] ? countries[0].id : null;
      }
      const leagues = this.countryId ? FGM.Registry.getLeaguesByCountry(this.countryId) : [];
      if (!this.leagueId || !leagues.some(l => l.id === this.leagueId)) {
        this.leagueId = leagues[0] ? leagues[0].id : null;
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
      const countries = FGM.Registry.getCountries();
      const cTabs = document.getElementById('selectCountryTabs');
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

      const lTabs = document.getElementById('selectLeagueTabs');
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

      const gWrap = document.getElementById('selectGroupWrap');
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
      const grid = document.getElementById('selectClubsGrid');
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