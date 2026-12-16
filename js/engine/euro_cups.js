window.FGM = window.FGM || {};

(function (FGM) {
  const { shuffle } = FGM.Utils;

  const INITIAL_COEFFS_2001 = {
    ESP: { name: { tr: 'İspanya', en: 'Spain' }, years: [11.600, 10.600, 14.375, 18.571, 10.064] },
    ITA: { name: { tr: 'İtalya', en: 'Italy' }, years: [10.142, 12.285, 12.000, 12.000, 9.812] },
    ENG: { name: { tr: 'İngiltere', en: 'England' }, years: [7.750, 7.750, 7.428, 14.285, 14.075] },
    GER: { name: { tr: 'Almanya', en: 'Germany' }, years: [9.142, 11.000, 6.357, 11.071, 11.064] },
    FRA: { name: { tr: 'Fransa', en: 'France' }, years: [7.125, 6.800, 8.642, 10.285, 9.500] },
    NED: { name: { tr: 'Hollanda', en: 'Netherlands' }, years: [6.250, 6.833, 4.833, 6.250, 6.083] },
    TUR: { name: { tr: 'Türkiye', en: 'Turkey' }, years: [4.250, 4.400, 3.200, 10.375, 7.750] },
    GRE: { name: { tr: 'Yunanistan', en: 'Greece' }, years: [3.250, 6.500, 6.250, 6.083, 6.750] },
    POR: { name: { tr: 'Portekiz', en: 'Portugal' }, years: [6.750, 3.600, 3.500, 7.800, 6.141] },
    RUS: { name: { tr: 'Rusya', en: 'Russia' }, years: [2.750, 9.875, 7.000, 4.250, 3.833] },
    CZE: { name: { tr: 'Çekya', en: 'Czechia' }, years: [6.000, 4.833, 2.250, 8.000, 5.167] },
    BEL: { name: { tr: 'Belçika', en: 'Belgium' }, years: [4.500, 5.100, 5.500, 3.250, 5.775] },
    UKR: { name: { tr: 'Ukrayna', en: 'Ukraine' }, years: [1.500, 5.625, 7.333, 5.333, 3.125] },
    SCO: { name: { tr: 'İskoçya', en: 'Scotland' }, years: [2.500, 3.125, 5.625, 5.750, 5.625] },
    DEN: { name: { tr: 'Danimarka', en: 'Denmark' }, years: [3.250, 3.500, 4.125, 5.050, 3.750] },
    AUT: { name: { tr: 'Avusturya', en: 'Austria' }, years: [3.875, 3.875, 4.375, 2.875, 3.375] },
    NOR: { name: { tr: 'Norveç', en: 'Norway' }, years: [3.125, 4.125, 3.875, 4.625, 2.175] },
    SUI: { name: { tr: 'İsviçre', en: 'Switzerland' }, years: [5.375, 2.250, 4.125, 2.750, 3.125] },
    CRO: { name: { tr: 'Hırvatistan', en: 'Croatia' }, years: [2.000, 5.125, 4.875, 2.500, 2.375] },
    POL: { name: { tr: 'Polonya', en: 'Poland' }, years: [2.750, 2.500, 4.000, 3.250, 3.750] },
    SWE: { name: { tr: 'İsveç', en: 'Sweden' }, years: [2.750, 2.250, 3.200, 4.325, 2.575] }
  };

  const CUP_NAMES = {
    TUR: 'Türkiye Kupası', ENG: 'FA Cup', ESP: 'Copa del Rey', ITA: 'Coppa Italia',
    GER: 'DFB-Pokal', FRA: 'Coupe de France', NED: 'KNVB Cup', POR: 'Taça de Portugal',
    SCO: 'Scottish Cup', BEL: 'Belgian Cup', RUS: 'Russian Cup', UKR: 'Ukrainian Cup',
    GRE: 'Greek Cup', CZE: 'Czech Cup', DEN: 'Danish Cup'
  };

  const sumArr = arr => +(arr.reduce((a, b) => a + b, 0)).toFixed(3);

  FGM.EuroCups = {
    initUefaRanking(state) {
      if (state.uefaRanking && state.uefaRanking.countries) return state.uefaRanking;
      const countries = {};
      Object.keys(INITIAL_COEFFS_2001).forEach(cid => {
        const ref = INITIAL_COEFFS_2001[cid];
        countries[cid] = { countryId: cid, name: ref.name, years: ref.years.slice(), quotaTotal: sumArr(ref.years), currentRaw: 0, entrants: 1 };
      });
      FGM.Registry.getCountries().forEach(c => {
        if (c.isEuropean && !countries[c.id]) {
          countries[c.id] = { countryId: c.id, name: c.name, years: [2, 2, 2, 2, 2], quotaTotal: 10, currentRaw: 0, entrants: 1 };
        }
      });
      state.uefaRanking = { yearLabels: ['96/97', '97/98', '98/99', '99/00', '00/01'], currentYearLabel: '01/02', countries };
      return state.uefaRanking;
    },

    getCountryQuota(rank) {
      if (rank <= 3) return { clDirect: 2, clQ3: 2, clQ2: 0, uefaR1: 4, uefaQ: 0 };
      if (rank <= 6) return { clDirect: 2, clQ3: 1, clQ2: 0, uefaR1: 3, uefaQ: 1 };
      if (rank <= 9) return { clDirect: 1, clQ3: 1, clQ2: 0, uefaR1: 2, uefaQ: 2 };
      if (rank <= 12) return { clDirect: 0, clQ3: 1, clQ2: 1, uefaR1: 2, uefaQ: 2 };
      if (rank <= 15) return { clDirect: 0, clQ3: 0, clQ2: 2, uefaR1: 1, uefaQ: 2 };
      return { clDirect: 0, clQ3: 0, clQ2: 1, uefaR1: 0, uefaQ: 2 };
    },

    getQuotaRankedCountries(state) {
      const ur = this.initUefaRanking(state);
      return Object.values(ur.countries).slice().sort((a, b) => b.quotaTotal - a.quotaTotal);
    },

    getCountryRank(countryId, state) {
      const list = this.getQuotaRankedCountries(state), idx = list.findIndex(c => c.countryId === countryId);
      return idx >= 0 ? idx + 1 : list.length + 1;
    },

    getCountryEconMult(countryId, state) {
      const rank = this.getCountryRank(countryId, state);
      if (rank <= 5) return +(1.65 - (rank - 1) * 0.13).toFixed(2);
      return +Math.max(0.38, 1.00 - (rank - 5) * 0.055).toFixed(2);
    },

    getLiveRankedCountries(state) {
      const ur = this.initUefaRanking(state);
      return Object.values(ur.countries).map(row => {
        const curSeason = +(row.currentRaw / Math.max(1, row.entrants)).toFixed(3);
        const live5Yr = +(sumArr(row.years.slice(1)) + curSeason).toFixed(3);
        return Object.assign({}, row, { curSeason, live5Yr });
      }).sort((a, b) => b.live5Yr - a.live5Yr);
    },

    addCoeffPoints(state, clubId, pts) {
      if (!pts || !clubId || !state.clubs[clubId]) return;
      const ur = this.initUefaRanking(state), cid = state.clubs[clubId].countryId;
      if (cid && ur.countries[cid]) ur.countries[cid].currentRaw = +(ur.countries[cid].currentRaw + pts).toFixed(3);
    },

    rolloverUefaRanking(state) {
      const ur = this.initUefaRanking(state);
      Object.values(ur.countries).forEach(row => {
        const curSeason = +(row.currentRaw / Math.max(1, row.entrants)).toFixed(3);
        row.years.shift(); row.years.push(curSeason);
        row.quotaTotal = sumArr(row.years); row.currentRaw = 0; row.entrants = 1;
      });
      ur.yearLabels.shift(); ur.yearLabels.push(ur.currentYearLabel);
      const nextStart = 2000 + state.season;
      ur.currentYearLabel = `${String(nextStart).slice(-2)}/${String(nextStart + 1).slice(-2)}`;
    },

    makeSeededTies(clubIds, state) {
      const sorted = clubIds.slice().sort((a, b) => (state.clubs[b]?.reputation || 50) - (state.clubs[a]?.reputation || 50));
      const half = Math.floor(sorted.length / 2);
      const seeded = shuffle(sorted.slice(0, half)), unseeded = shuffle(sorted.slice(half));
      const ties = [];
      for (let i = 0; i < half; i++) {
        if (!seeded[i] || !unseeded[i]) continue;
        ties.push(Math.random() < 0.5 ? { a: seeded[i], b: unseeded[i] } : { a: unseeded[i], b: seeded[i] });
      }
      return ties;
    },

    // Yüklü tüm ligleri (Tier 1 + gelecekteki Tier 2+) otomatik kapsayan Ulusal Kupa ağacı
    buildCountryCups(state) {
      const cups = {};
      FGM.Registry.getCountries().forEach(c => {
        const leagues = FGM.Registry.getLeaguesByCountry(c.id);
        if (!leagues.length) return;
        const entries = [];
        leagues.forEach(l => {
          const cids = (state.leagueClubIds && state.leagueClubIds[l.id]) || l.clubs.map(cl => cl.id);
          cids.forEach(cid => entries.push({ cid, tier: l.tier, rep: state.clubs[cid]?.reputation || 60 }));
        });
        const N = entries.length;
        if (N < 2) return;

        entries.sort((a, b) => a.tier - b.tier || b.rep - a.rep);
        let targetPow = 2;
        while (targetPow * 2 <= N && targetPow < 64) targetPow *= 2;
        const excess = Math.max(0, N - targetPow);
        const prelimClubs = excess > 0 ? entries.slice(N - 2 * excess).map(e => e.cid) : [];
        const byeClubs = entries.slice(0, N - 2 * excess).map(e => e.cid);

        const cName = CUP_NAMES[c.id] || `${FGM.T(c.name)} Kupası`;
        const cup = {
          countryId: c.id, name: cName, targetPow, byeClubs,
          phase: excess > 0 ? 'PRELIM' : `R${targetPow}`,
          prelim: excess > 0 ? this.makeSeededTies(prelimClubs, state) : [],
          r64: [], r32: [], r16: [], qf: [], sf: [], final: null, championId: null, runnerUpId: null
        };
        if (excess === 0) cup[`r${targetPow}`] = this.makeSeededTies(byeClubs, state);
        cups[c.id] = cup;
      });
      return cups;
    },

    advanceCountryCupIfNeeded(cup, state) {
      const pairUp = arr => {
        const out = [];
        for (let i = 0; i < arr.length; i += 2) {
          if (arr[i + 1]) out.push({ a: arr[i].winner, b: arr[i + 1].winner });
        }
        return out;
      };
      if (cup.phase === 'PRELIM' && cup.prelim.every(m => m.winner)) {
        const pool = [...cup.byeClubs, ...cup.prelim.map(m => m.winner)];
        cup[`r${cup.targetPow}`] = this.makeSeededTies(pool, state);
        cup.phase = `R${cup.targetPow}`;
      } else if (cup.phase === 'R64' && cup.r64.every(m => m.winner)) {
        cup.r32 = pairUp(cup.r64); cup.phase = 'R32';
      } else if (cup.phase === 'R32' && cup.r32.every(m => m.winner)) {
        cup.r16 = pairUp(cup.r32); cup.phase = 'R16';
      } else if (cup.phase === 'R16' && cup.r16.every(m => m.winner)) {
        cup.qf = pairUp(cup.r16); cup.phase = 'QF';
      } else if (cup.phase === 'QF' && cup.qf.every(m => m.winner)) {
        cup.sf = pairUp(cup.qf); cup.phase = 'SF';
      } else if (cup.phase === 'SF' && cup.sf.every(m => m.winner)) {
        if (cup.sf.length >= 2) { cup.final = { a: cup.sf[0].winner, b: cup.sf[1].winner }; cup.phase = 'FINAL'; }
        else if (cup.sf.length === 1) { cup.championId = cup.sf[0].winner; cup.phase = 'DONE'; }
      } else if (cup.phase === 'FINAL' && cup.final && cup.final.winner) {
        cup.championId = cup.final.winner;
        cup.runnerUpId = cup.final.winner === cup.final.a ? cup.final.b : cup.final.a;
        cup.phase = 'DONE';
      }
    },

    buildSeasonCups(state, prevStandings = null, prevCupResults = null, prevChampions = null) {
      const ur = this.initUefaRanking(state), rankedCountries = this.getQuotaRankedCountries(state);
      const clDirectList = [], clQ3DirectList = [], clQ2List = [], uefaR1DirectList = [], uefaQList = [];
      const used = new Set(), countryEntrantCounts = {};

      // Bir önceki sezonun Şampiyonlar Ligi Şampiyonu her koşulda doğrudan Grup Aşamasına katılır
      const clChampId = prevChampions && prevChampions.cl && state.clubs[prevChampions.cl] ? prevChampions.cl : null;
      if (clChampId) {
        clDirectList.push(clChampId);
        used.add(clChampId);
        const chC = state.clubs[clChampId];
        if (chC && chC.countryId) countryEntrantCounts[chC.countryId] = (countryEntrantCounts[chC.countryId] || 0) + 1;
      }

      rankedCountries.forEach((cRow, idx) => {
        const rank = idx + 1, cReg = FGM.Registry.countries[cRow.countryId];
        if (!cReg || !cReg.isEuropean) return;
        const tier1 = FGM.Registry.getLeaguesByCountry(cReg.id).find(l => l.tier === 1);
        if (!tier1) return;

        const orderedIds = (prevStandings && prevStandings[tier1.id])
          ? prevStandings[tier1.id].map(r => r.clubId)
          : tier1.clubs.slice().sort((a, b) => (state.clubs[b.id]?.reputation || b.reputation) - (state.clubs[a.id]?.reputation || a.reputation)).map(cl => cl.id);

        const q = this.getCountryQuota(rank);
        let ptr = 0;
        const takeNext = dest => {
          while (ptr < orderedIds.length) {
            const cid = orderedIds[ptr++];
            if (cid && !used.has(cid)) {
              dest.push(cid); used.add(cid);
              countryEntrantCounts[cReg.id] = (countryEntrantCounts[cReg.id] || 0) + 1;
              return true;
            }
          }
          return false;
        };

        let nClDirect = q.clDirect, nClQ3 = q.clQ3, nClQ2 = q.clQ2;
        if (clChampId && state.clubs[clChampId]?.countryId === cReg.id) {
          const champPos = orderedIds.indexOf(clChampId);
          if (champPos >= 0 && champPos < nClDirect) nClDirect--;
          else if (nClQ3 > 0) nClQ3--;
          else if (nClQ2 > 0) nClQ2--;
        }

        for (let k = 0; k < nClDirect; k++) takeNext(clDirectList);
        for (let k = 0; k < nClQ3; k++) takeNext(clQ3DirectList);
        for (let k = 0; k < nClQ2; k++) takeNext(clQ2List);

        // Ulusal Kupa Şampiyonu (ŞL'de ise finalist) UEFA biletini alır; ikisi de ŞL'de ise ligde aşağı kayar
        let uefaR1Slots = q.uefaR1, uefaQSlots = q.uefaQ;
        if (prevCupResults && prevCupResults[cReg.id]) {
          const cupRes = prevCupResults[cReg.id];
          const cupCand = [cupRes.winnerId, cupRes.runnerUpId].find(cid => cid && state.clubs[cid] && !used.has(cid));
          if (cupCand) {
            if (uefaR1Slots > 0) {
              uefaR1DirectList.push(cupCand); used.add(cupCand);
              countryEntrantCounts[cReg.id] = (countryEntrantCounts[cReg.id] || 0) + 1;
              uefaR1Slots--;
            } else if (uefaQSlots > 0) {
              uefaQList.push(cupCand); used.add(cupCand);
              countryEntrantCounts[cReg.id] = (countryEntrantCounts[cReg.id] || 0) + 1;
              uefaQSlots--;
            }
          }
        }
        for (let k = 0; k < uefaR1Slots; k++) takeNext(uefaR1DirectList);
        for (let k = 0; k < uefaQSlots; k++) takeNext(uefaQList);
      });

      // ŞL Şampiyonu zaten ligden direkt gittiyse, 16. direkt grup biletini Q3 sırasının en üstündeki ülke şampiyonuna kaydır
      while (clDirectList.length < 16 && clQ3DirectList.length > 0) {
        clDirectList.push(clQ3DirectList.shift());
      }

      const tempPool = Object.values(state.clubs).filter(c => c.isTempEuro && !used.has(c.id)).sort((a, b) => b.reputation - a.reputation);
      let tIdx = 0;
      const takeTemp = (dest, limit) => {
        while (dest.length < limit && tIdx < tempPool.length) {
          const c = tempPool[tIdx++]; dest.push(c.id); used.add(c.id);
          if (c.countryId) countryEntrantCounts[c.countryId] = (countryEntrantCounts[c.countryId] || 0) + 1;
        }
      };
      takeTemp(clDirectList, 16); takeTemp(clQ3DirectList, 16); takeTemp(clQ2List, 32);
      takeTemp(uefaR1DirectList, 64); takeTemp(uefaQList, 32);

      if (clDirectList.length < 16 || clQ3DirectList.length < 16 || clQ2List.length < 32 || uefaR1DirectList.length < 64 || uefaQList.length < 32) {
        const extra = Object.values(state.clubs).filter(c => !used.has(c.id)).sort((a, b) => b.reputation - a.reputation);
        extra.forEach(c => {
          let added = false;
          if (clDirectList.length < 16) { clDirectList.push(c.id); added = true; }
          else if (clQ3DirectList.length < 16) { clQ3DirectList.push(c.id); added = true; }
          else if (clQ2List.length < 32) { clQ2List.push(c.id); added = true; }
          else if (uefaR1DirectList.length < 64) { uefaR1DirectList.push(c.id); added = true; }
          else if (uefaQList.length < 32) { uefaQList.push(c.id); added = true; }
          if (added) { used.add(c.id); if (c.countryId) countryEntrantCounts[c.countryId] = (countryEntrantCounts[c.countryId] || 0) + 1; }
        });
      }

      Object.values(ur.countries).forEach(row => {
        row.currentRaw = 0;
        row.entrants = Math.max(1, countryEntrantCounts[row.countryId] || 1);
      });

      return {
        cl: {
          phase: 'Q2', round: 0,
          directGroup: clDirectList.slice(0, 16), q3Direct: clQ3DirectList.slice(0, 16),
          q2: this.makeSeededTies(clQ2List.slice(0, 32), state),
          q3: [], q3Losers: [], group3rdDropouts: [],
          groups: {}, fixtures: {}, r16: [], qf: [], sf: [], final: null, championId: null
        },
        uefa: {
          phase: 'Q',
          r1Direct: uefaR1DirectList.slice(0, 64),
          q: this.makeSeededTies(uefaQList.slice(0, 32), state),
          qWinners: [], r1: [], r2: [], r2Winners: [],
          r32: [], r16: [], qf: [], sf: [], final: null, championId: null
        }
      };
    },

    buildClGroupStage(cl, groupTeamIds) {
      const clShuffled = shuffle(groupTeamIds.slice(0, 32)), clGroups = {}, clFixtures = {};
      ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].forEach((g, idx) => {
        const ids = clShuffled.slice(idx * 4, (idx + 1) * 4);
        clGroups[g] = ids.map(cid => ({ clubId: cid, o: 0, g: 0, b: 0, m: 0, gf: 0, ga: 0, pts: 0 }));
        clFixtures[g] = [
          [[ids[0], ids[1]], [ids[2], ids[3]]], [[ids[0], ids[2]], [ids[1], ids[3]]], [[ids[0], ids[3]], [ids[1], ids[2]]],
          [[ids[1], ids[0]], [ids[3], ids[2]]], [[ids[2], ids[0]], [ids[3], ids[1]]], [[ids[3], ids[0]], [ids[2], ids[1]]]
        ];
      });
      cl.groups = clGroups; cl.fixtures = clFixtures; cl.round = 0;
    },

    sortGroup(rows, state) {
      rows.sort((a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf || (state.clubs[b.clubId]?.reputation || 50) - (state.clubs[a.clubId]?.reputation || 50));
    },

    recordClGroupMatch(cl, gKey, idA, idB, sA, sB, state) {
      const rA = cl.groups[gKey].find(r => r.clubId === idA), rB = cl.groups[gKey].find(r => r.clubId === idB);
      if (!rA || !rB) return;
      rA.o++; rB.o++; rA.gf += sA; rA.ga += sB; rB.gf += sB; rB.ga += sA;
      if (sA > sB) { rA.g++; rA.pts += 3; rB.m++; this.addCoeffPoints(state, idA, 2); }
      else if (sB > sA) { rB.g++; rB.pts += 3; rA.m++; this.addCoeffPoints(state, idB, 2); }
      else { rA.b++; rB.b++; rA.pts++; rB.pts++; this.addCoeffPoints(state, idA, 1); this.addCoeffPoints(state, idB, 1); }
      this.sortGroup(cl.groups[gKey], state);
    },

    advanceClIfNeeded(cl, state) {
      if (cl.phase === 'Q2' && cl.q2.length && cl.q2.every(m => m.winner)) {
        cl.q3 = this.makeSeededTies([...cl.q3Direct, ...cl.q2.map(m => m.winner)], state);
        cl.phase = 'Q3';
      } else if (cl.phase === 'Q3' && cl.q3.length && cl.q3.every(m => m.winner)) {
        const winners = cl.q3.map(m => m.winner);
        cl.q3Losers = cl.q3.map(m => (m.winner === m.a ? m.b : m.a));
        const all32 = [...cl.directGroup, ...winners];
        all32.forEach(cid => this.addCoeffPoints(state, cid, 1));
        this.buildClGroupStage(cl, all32);
        cl.phase = 'GROUP';
      } else if (cl.phase === 'GROUP' && cl.round >= 6) {
        const g = k => cl.groups[k];
        cl.group3rdDropouts = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map(k => g(k)?.[2]?.clubId).filter(Boolean);
        cl.r16 = [
          { a: g('A')[0].clubId, b: g('B')[1].clubId }, { a: g('C')[0].clubId, b: g('D')[1].clubId },
          { a: g('E')[0].clubId, b: g('F')[1].clubId }, { a: g('G')[0].clubId, b: g('H')[1].clubId },
          { a: g('B')[0].clubId, b: g('A')[1].clubId }, { a: g('D')[0].clubId, b: g('C')[1].clubId },
          { a: g('F')[0].clubId, b: g('E')[1].clubId }, { a: g('H')[0].clubId, b: g('G')[1].clubId }
        ];
        cl.r16.forEach(m => { this.addCoeffPoints(state, m.a, 1); this.addCoeffPoints(state, m.b, 1); });
        cl.phase = 'R16';
      } else if (cl.phase === 'R16' && cl.r16.every(m => m.winner)) {
        const r = cl.r16;
        cl.qf = [{ a: r[0].winner, b: r[1].winner }, { a: r[2].winner, b: r[3].winner }, { a: r[4].winner, b: r[5].winner }, { a: r[6].winner, b: r[7].winner }];
        cl.qf.forEach(m => { this.addCoeffPoints(state, m.a, 1); this.addCoeffPoints(state, m.b, 1); });
        cl.phase = 'QF';
      } else if (cl.phase === 'QF' && cl.qf.every(m => m.winner)) {
        const q = cl.qf;
        cl.sf = [{ a: q[0].winner, b: q[1].winner }, { a: q[2].winner, b: q[3].winner }];
        cl.sf.forEach(m => { this.addCoeffPoints(state, m.a, 1); this.addCoeffPoints(state, m.b, 1); });
        cl.phase = 'SF';
      } else if (cl.phase === 'SF' && cl.sf.every(m => m.winner)) {
        cl.final = { a: cl.sf[0].winner, b: cl.sf[1].winner };
        this.addCoeffPoints(state, cl.final.a, 1); this.addCoeffPoints(state, cl.final.b, 1);
        cl.phase = 'FINAL';
      } else if (cl.phase === 'FINAL' && cl.final && cl.final.winner) {
        cl.championId = cl.final.winner; cl.phase = 'DONE';
      }
    },

    tryBuildUefaR1(cl, uefa, state) {
      if (uefa.phase === 'WAIT_CL_Q3' && cl.q3Losers && cl.q3Losers.length > 0) {
        const all96 = [...uefa.r1Direct, ...uefa.qWinners, ...cl.q3Losers];
        uefa.r1 = this.makeSeededTies(all96, state);
        uefa.phase = 'R1';
      }
    },

    tryBuildUefaR32(cl, uefa, state) {
      if (uefa.phase === 'WAIT_CL_GROUPS' && cl.group3rdDropouts && cl.group3rdDropouts.length > 0) {
        const all32 = [...uefa.r2Winners, ...cl.group3rdDropouts];
        uefa.r32 = this.makeSeededTies(all32, state);
        uefa.phase = 'R32';
      }
    },

    advanceUefaIfNeeded(uefa, cl, state) {
      const pairUp = arr => {
        const out = [];
        for (let i = 0; i < arr.length; i += 2) {
          if (arr[i + 1]) out.push({ a: arr[i].winner, b: arr[i + 1].winner });
        }
        return out;
      };
      if (uefa.phase === 'Q' && uefa.q.length && uefa.q.every(m => m.winner)) {
        uefa.qWinners = uefa.q.map(m => m.winner);
        uefa.phase = 'WAIT_CL_Q3';
        this.tryBuildUefaR1(cl, uefa, state);
      } else if (uefa.phase === 'R1' && uefa.r1.length && uefa.r1.every(m => m.winner)) {
        uefa.r2 = pairUp(uefa.r1);
        uefa.phase = 'R2';
      } else if (uefa.phase === 'R2' && uefa.r2.length && uefa.r2.every(m => m.winner)) {
        uefa.r2Winners = uefa.r2.map(m => m.winner);
        uefa.phase = 'WAIT_CL_GROUPS';
        this.tryBuildUefaR32(cl, uefa, state);
      } else if (uefa.phase === 'R32' && uefa.r32.length && uefa.r32.every(m => m.winner)) {
        uefa.r16 = pairUp(uefa.r32); uefa.phase = 'R16';
      } else if (uefa.phase === 'R16' && uefa.r16.length && uefa.r16.every(m => m.winner)) {
        uefa.qf = pairUp(uefa.r16);
        uefa.qf.forEach(m => { this.addCoeffPoints(state, m.a, 1); this.addCoeffPoints(state, m.b, 1); });
        uefa.phase = 'QF';
      } else if (uefa.phase === 'QF' && uefa.qf.length && uefa.qf.every(m => m.winner)) {
        uefa.sf = pairUp(uefa.qf);
        uefa.sf.forEach(m => { this.addCoeffPoints(state, m.a, 1); this.addCoeffPoints(state, m.b, 1); });
        uefa.phase = 'SF';
      } else if (uefa.phase === 'SF' && uefa.sf.length && uefa.sf.every(m => m.winner)) {
        uefa.final = { a: uefa.sf[0].winner, b: uefa.sf[1].winner };
        this.addCoeffPoints(state, uefa.final.a, 1); this.addCoeffPoints(state, uefa.final.b, 1);
        uefa.phase = 'FINAL';
      } else if (uefa.phase === 'FINAL' && uefa.final && uefa.final.winner) {
        uefa.championId = uefa.final.winner; uefa.phase = 'DONE';
      }
    }
  };
})(window.FGM);