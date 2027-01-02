window.FGM = window.FGM || {};

(function (FGM) {
  const countries = {};
  const leagues = {};
  const clubsRaw = {};
  let euroTempPool = [];
  let managersPool = [];

  FGM.Registry = {
    countries,
    leagues,
    clubsRaw,

    registerCountry(c) {
      countries[c.id] = Object.assign({ isEuropean: true, uefaRank: 20, clSpots: 1, uefaSpots: 2 }, c);
    },

    registerLeague(league) {
      const copy = Object.assign({ tier: 1, reputation: 65, promotionCount: league.tier > 1 ? 3 : 0, relegationCount: 3, clubs: [] }, league);
      leagues[copy.id] = copy;
      copy.clubs.forEach(club => {
        club.leagueId = copy.id;
        club.countryId = copy.countryId;
        clubsRaw[club.id] = club;
      });
    },

    registerEuroPool(list) {
      euroTempPool = list.map(c => Object.assign({ isTempEuro: true }, c));
    },

    registerManagers(list) {
      managersPool = Array.isArray(list) ? list.slice() : [];
    },

    getManagers() {
      return managersPool;
    },

    getCountries() { return Object.values(countries).sort((a, b) => a.uefaRank - b.uefaRank); },
    getLeaguesByCountry(countryId) { return Object.values(leagues).filter(l => l.countryId === countryId).sort((a, b) => a.tier - b.tier); },
    getAllLeagues() {
      return Object.values(leagues).sort((a, b) => {
        const cA = countries[a.countryId]?.uefaRank ?? 99, cB = countries[b.countryId]?.uefaRank ?? 99;
        return cA - cB || a.tier - b.tier;
      });
    },

    getTierGroupsByCountry(countryId) {
      const listAll = this.getLeaguesByCountry(countryId);
      const byTier = {};
      listAll.forEach(l => { (byTier[l.tier] = byTier[l.tier] || []).push(l); });
      return Object.keys(byTier).map(Number).sort((a, b) => a - b).map(tier => {
        const list = byTier[tier];
        let parentName = '';
        if (list.length === 1) {
          parentName = FGM.T(list[0].name);
        } else if (list[0].splitPromoName) {
          parentName = FGM.T(list[0].splitPromoName);
        } else {
          const names = list.map(l => FGM.T(l.name));
          if (names.every(n => n.includes(' — '))) {
            parentName = names[0].split(' — ')[0].trim();
          } else {
            const w0 = names[0].split(/\s+/);
            const common = [];
            for (let i = 0; i < w0.length; i++) {
              if (names.every(n => n.split(/\s+/)[i] === w0[i])) common.push(w0[i]);
              else break;
            }
            parentName = common.length ? common.join(' ') : `${FGM.T(countries[countryId]?.name)} ${FGM.L('tierWord')} ${tier}`;
          }
        }
        const totalClubs = list.reduce((s, l) => s + (l.clubs ? l.clubs.length : 0), 0);
        return { tier, parentName, isMulti: list.length > 1, leagues: list, totalClubs };
      });
    },

    getGroupLabel(league, parentName = '') {
      const full = FGM.T(league.name);
      if (full.includes(' — ')) return full.split(' — ').slice(1).join(' — ').trim();
      if (parentName && full.startsWith(parentName) && full.length > parentName.length) {
        return full.slice(parentName.length).replace(/^[\s\-–—:]+/, '').trim();
      }
      return full;
    },

    getLeague(id) { return leagues[id] || null; },
    getEuroPool() { return euroTempPool; }
  };

  let _uidCounter = 1;
  FGM.Utils = {
    clamp(v, min, max) { return Math.max(min, Math.min(max, v)); },
    shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      return a;
    },
    deepClone(obj) { return JSON.parse(JSON.stringify(obj)); },
    uid(prefix = 'id') { return `${prefix}_${Date.now().toString(36)}_${_uidCounter++}`; },

    fmtMoney(millions) {
      const sign = millions < 0 ? '-' : '';
      const abs = Math.abs(millions || 0);
      if (abs < 1) {
        const exact = Math.round(abs * 1000000);
        return `${sign}${exact.toLocaleString('tr-TR')} €`;
      }
      return `${sign}${abs.toFixed(2)}M €`;
    },

    fmtWage(millions) {
      const sign = millions < 0 ? '-' : '';
      const exact = Math.round(Math.abs(millions || 0) * 1000000);
      return `${sign}${exact.toLocaleString('tr-TR')} €`;
    },

    showToast(title, sub = '') {
      const box = document.getElementById('toastContainer');
      if (!box) return;
      const el = document.createElement('div');
      el.className = 'toast-item';
      el.innerHTML = `<strong>${title}</strong>${sub ? `<span>${sub}</span>` : ''}`;
      box.appendChild(el);
      setTimeout(() => el.remove(), 4200);
    }
  };
})(window.FGM);
