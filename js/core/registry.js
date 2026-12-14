window.FGM = window.FGM || {};

(function (FGM) {
  const countries = {};
  const leagues = {};
  const clubsRaw = {};
  let euroTempPool = [];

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

    getCountries() { return Object.values(countries).sort((a, b) => a.uefaRank - b.uefaRank); },
    getLeaguesByCountry(countryId) { return Object.values(leagues).filter(l => l.countryId === countryId).sort((a, b) => a.tier - b.tier); },
    getAllLeagues() {
      return Object.values(leagues).sort((a, b) => {
        const cA = countries[a.countryId]?.uefaRank ?? 99, cB = countries[b.countryId]?.uefaRank ?? 99;
        return cA - cB || a.tier - b.tier;
      });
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

    // < 1M tutarları "100.000 €" şeklinde tam Euro, >= 1M tutarları "€12.50M" gösterir
    fmtMoney(millions) {
      const sign = millions < 0 ? '-' : '';
      const abs = Math.abs(millions || 0);
      if (abs < 1) {
        const exact = Math.round(abs * 1000000);
        return `${sign}${exact.toLocaleString('tr-TR')} €`;
      }
      return `${sign}€${abs.toFixed(2)}M`;
    },

    // Maaşları her zaman tam sayı Euro (ör. "100.000 €", "1.250.000 €") gösterir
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