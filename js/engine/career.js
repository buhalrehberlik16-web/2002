window.FGM = window.FGM || {};

(function (FGM) {
  const { clamp, shuffle, deepClone } = FGM.Utils;
  const SAVE_KEY = 'fgm2002_career_v2';

  const INJURY_CATALOG = {
    LIGHT: { minWeeks: 1, maxWeeks: 2, severity: 'injSevLight', names: ['injNameL1', 'injNameL2', 'injNameL3', 'injNameL4'] },
    MEDIUM: { minWeeks: 3, maxWeeks: 5, severity: 'injSevMedium', names: ['injNameM1', 'injNameM2', 'injNameM3', 'injNameM4'] },
    SEVERE: { minWeeks: 6, maxWeeks: 10, severity: 'injSevSevere', names: ['injNameS1', 'injNameS2', 'injNameS3'] }
  };

  const ACAD_NAMES = {
    TUR: [['Emre','Kaya'],['Burak','Demir'],['Arda','Yılmaz'],['Oğuzhan','Çelik'],['Kerem','Şahin'],['Kaan','Aydın'],['Mert','Arslan'],['Caner','Öztürk']],
    ENG: [['Jack','Taylor'],['Harry','Smith'],['Ryan','Davies'],['Liam','Wilson'],['Sam','Wright'],['Tom','Evans'],['Ben','Walker'],['Luke','Clarke']],
    ESP: [['Carlos','Gómez'],['Javier','Ruiz'],['Pablo','Moreno'],['David','Torres'],['Álex','Navarro'],['Sergio','Sánchez'],['Iker','Molina']],
    ITA: [['Marco','Rossi'],['Luca','Bianchi'],['Matteo','Conti'],['Andrea','Esposito'],['Davide','Ricci'],['Lorenzo','Galli'],['Simone','Moretti']],
    GER: [['Lukas','Müller'],['Tobias','Weber'],['Felix','Meyer'],['Jonas','Wagner'],['Kevin','Becker'],['Stefan','Hoffmann'],['Tim','Schulz']],
    FRA: [['Lucas','Bernard'],['Julien','Moreau'],['Théo','Laurent'],['Hugo','Lefebvre'],['Antoine','Mercier'],['Kévin','Roux'],['Mathieu','Girard']]
  };

  function compactStateForSave(st) {
    const out = Object.assign({}, st), cClubs = {}, cPlayers = {};
    Object.keys(st.clubs).forEach(cid => {
      const cl = Object.assign({}, st.clubs[cid]);
      delete cl.kit1; delete cl.kit2; delete cl.pattern; delete cl.stadium;
      cClubs[cid] = cl;
    });
    out.clubs = cClubs;
    Object.keys(st.players).forEach(pid => {
      const p = st.players[pid], cp = { id: p.id, name: p.name, pos: p.pos, age: p.age, ovr: p.ovr, wage: p.wage };
      if (p.peakOvr && p.peakOvr !== p.ovr) cp.peakOvr = p.peakOvr;
      if (p.clubId) cp.clubId = p.clubId;
      if (p.contractYears) cp.contractYears = p.contractYears;
      if (p.loanFromClubId) cp.loanFromClubId = p.loanFromClubId;
      if (p.loanWagePct !== undefined && p.loanWagePct !== null && p.loanWagePct !== 100) cp.loanWagePct = p.loanWagePct;
      if (p.injuredWeeks) { cp.injuredWeeks = p.injuredWeeks; cp.injuryType = p.injuryType || ''; cp.injurySeverity = p.injurySeverity || ''; }
      if (p.banMatches) cp.banMatches = p.banMatches;
      if (p.seasonGoals) cp.seasonGoals = p.seasonGoals;
      if (p.seasonAssists) cp.seasonAssists = p.seasonAssists;
      if (p.seasonCleanSheets) cp.seasonCleanSheets = p.seasonCleanSheets;
      if (p.seasonApps) cp.seasonApps = p.seasonApps;
      if (p.seasonYellows) cp.seasonYellows = p.seasonYellows;
      if (p.seasonReds) cp.seasonReds = p.seasonReds;
      if (p.leagueYellowAccum) cp.leagueYellowAccum = p.leagueYellowAccum;
      if (p.compStats && Object.keys(p.compStats).length) cp.compStats = p.compStats;
      if (p.trophyBoost) cp.trophyBoost = p.trophyBoost;
      if (p.prevSeasonApps && p.prevSeasonApps !== 15) cp.prevSeasonApps = p.prevSeasonApps;
      if (p.retiringEndOfSeason) cp.retiringEndOfSeason = true;
      if (p.negotiateLockUntilWeek) cp.negotiateLockUntilWeek = p.negotiateLockUntilWeek;
      if (p.wageDemandMult && p.wageDemandMult !== 1) cp.wageDemandMult = p.wageDemandMult;
      if (p.preContractClubId) { cp.preContractClubId = p.preContractClubId; cp.preContractYears = p.preContractYears; cp.preContractWage = p.preContractWage; }
      if (p.isRegen) { cp.isRegen = true; cp.regenTargetOvr = p.regenTargetOvr; cp.regenSeasonsLeft = p.regenSeasonsLeft; }
      if (p.isAcademy) { cp.isAcademy = true; cp.regenTargetOvr = p.regenTargetOvr; cp.regenSeasonsLeft = p.regenSeasonsLeft; }
      if (p.isWildcard) cp.isWildcard = true;
      if (p.wantsTransfer) cp.wantsTransfer = true;
      if (p.renewFailCount) cp.renewFailCount = p.renewFailCount;
      if (p.listedFor) cp.listedFor = p.listedFor;
      if (p.negPending) cp.negPending = p.negPending;
      if (p.clubNegPending) cp.clubNegPending = p.clubNegPending;
      if (p.clubNegAgreed) cp.clubNegAgreed = p.clubNegAgreed;
      if (p.fitness !== undefined && p.fitness < 100) cp.fitness = Math.round(p.fitness);
      if (p.wantsRaise) { cp.wantsRaise = true; cp.raiseWeeks = p.raiseWeeks || 0; }
      cPlayers[pid] = cp;
    });
    out.players = cPlayers;
    return out;
  }

  function hydrateLoadedState(st) {
    const euroMap = {};
    (FGM.Registry.getEuroPool() || []).forEach(e => { euroMap[e.id] = e; });
    Object.values(st.clubs || {}).forEach(c => {
      const raw = FGM.Registry.clubsRaw[c.id] || euroMap[c.id];
      if (raw) {
        if (!c.kit1) c.kit1 = raw.kit1; if (!c.kit2) c.kit2 = raw.kit2;
        if (!c.pattern) c.pattern = raw.pattern; if (!c.stadium) c.stadium = raw.stadium;
      }
    });
    Object.values(st.players || {}).forEach(p => {
      p.peakOvr = p.peakOvr || p.ovr;
      p.injuredWeeks = p.injuredWeeks || 0; p.injuryType = p.injuryType || ''; p.injurySeverity = p.injurySeverity || '';
      p.banMatches = p.banMatches || 0; p.seasonGoals = p.seasonGoals || 0; p.seasonAssists = p.seasonAssists || 0;
      p.seasonCleanSheets = p.seasonCleanSheets || 0; p.seasonApps = p.seasonApps || 0;
      p.seasonYellows = p.seasonYellows || 0; p.seasonReds = p.seasonReds || 0; p.leagueYellowAccum = p.leagueYellowAccum || 0;
      p.contractYears = p.contractYears || 0; p.wageDemandMult = p.wageDemandMult || 1.0;
      p.trophyBoost = p.trophyBoost || 0; p.renewFailCount = p.renewFailCount || 0;
      p.fitness = p.fitness !== undefined ? p.fitness : 100;
      p.wantsRaise = !!p.wantsRaise; p.raiseWeeks = p.raiseWeeks || 0;
    });
    st.leagueHistory = st.leagueHistory || [];
    st.incomingOffers = st.incomingOffers || []; st.news = st.news || [];
    st.watchlist = st.watchlist || []; st.domesticCups = st.domesticCups || {};
    FGM.EuroCups.initUefaRanking(st);
    st.turfRemember = !!st.turfRemember; st.userTurfSelectedSeason = st.userTurfSelectedSeason || 0;
    return st;
  }

  FGM.Career = {
    state: null,

    hasSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch { return false; } },

    save() {
      if (!this.state) return;
      try { localStorage.setItem(SAVE_KEY, JSON.stringify(compactStateForSave(this.state))); }
      catch { FGM.Utils.showToast(FGM.L('toastSaveFailed'), FGM.L('toastSaveLimit')); }
    },

    load() {
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return false;
        this.state = hydrateLoadedState(JSON.parse(raw));
        return !!this.state;
      } catch { return false; }
    },

    getWeekDateObj(state = this.state) {
      if (!state) return null;
      if (state.seasonFinished || (state.calendar && state.week > state.calendar.length)) {
        return new Date(2001 + state.season, 5, 30);
      }
      const slot = state.calendar && state.calendar[Math.max(0, state.week - 1)];
      const offset = slot && slot.dayOffset !== undefined ? slot.dayOffset : (Math.max(1, state.week) - 1) * 7;
      const d = new Date(2000 + state.season, 6, 1);
      d.setDate(d.getDate() + offset);
      return d;
    },

    getWeekDateLabel(state = this.state) {
      const d = this.getWeekDateObj(state);
      if (!d) return '';
      const loc = (FGM.getLocale && FGM.getLocale()) || 'en-US';
      try {
        return new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
      } catch {
        return `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`;
      }
    },

    buildDoubleRoundRobin(clubIds) {
      const ids = shuffle(clubIds);
      if (ids.length % 2 !== 0) ids.push(null);
      const n = ids.length, halfRounds = [], fixed = ids[0];
      let rot = ids.slice(1);
      for (let r = 0; r < n - 1; r++) {
        const roundMatches = [], list = [fixed, ...rot];
        for (let i = 0; i < n / 2; i++) {
          const a = list[i], b = list[n - 1 - i];
          if (a && b) roundMatches.push(r % 2 === 0 ? [a, b] : [b, a]);
        }
        halfRounds.push(roundMatches);
        rot = [rot[rot.length - 1], ...rot.slice(0, rot.length - 1)];
      }
      return [...halfRounds, ...halfRounds.map(rm => rm.map(([a, b]) => [b, a]))];
    },

    createFreeAgentsPool(playersMap) {
      const freeList = [
        ['Maurizio Ganz', 'FV', 33, 73], ['Faustino Asprilla', 'FV', 32, 74], ['Robert Prosinečki', 'OS', 32, 76],
        ['Enzo Scifo', 'OS', 35, 73], ['Paul Gascoigne', 'OS', 34, 70], ['Dmitri Kharine', 'KL', 33, 70],
        ['Bernard Lama', 'KL', 38, 72], ['Stan Collymore', 'FV', 30, 70], ['Igor Shalimov', 'OS', 32, 71],
        ['Jean-Pierre Papin', 'FV', 37, 68], ['Tomas Brolin', 'FV', 31, 70], ['Ilie Dumitrescu', 'OS', 32, 72],
        ['Florin Răducioiu', 'FV', 31, 71], ['Thomas Doll', 'OS', 35, 69], ['Marc Rieper', 'DEF', 33, 71],
        ['John Scales', 'DEF', 35, 69], ['Andy Townsend', 'OS', 38, 68], ['Marco Branca', 'FV', 36, 70],
        ['Sergei Yuran', 'FV', 32, 71], ['Bülent Uygun', 'FV', 30, 65], ['Saffet Sancaklı', 'FV', 35, 66], ['Tuncay Akgün', 'DEF', 29, 64]
      ];
      const freeIds = [];
      freeList.forEach(([name, pos, age, ovr], idx) => {
        const id = `fa_${idx + 1}`;
        const p = {
          id, name, pos, age, ovr, peakOvr: ovr, clubId: null, loanFromClubId: null,
          injuredWeeks: 0, injuryType: '', injurySeverity: '', banMatches: 0,
          seasonGoals: 0, seasonAssists: 0, seasonCleanSheets: 0, seasonApps: 0,
          seasonYellows: 0, seasonReds: 0, leagueYellowAccum: 0,
          contractYears: 0, retiringEndOfSeason: false, negotiateLockUntilWeek: 0,
          wageDemandMult: 1.0, preContractClubId: null, isRegen: false, regenTargetOvr: 0, regenSeasonsLeft: 0
        };
        p.wage = FGM.Rating.calcPeriodWage(p); playersMap[id] = p; freeIds.push(id);
      });
      return freeIds;
    },

    buildSeasonCalendar(leagueSchedules, userLeagueId = null) {
      const weekendRounds = Array.from({ length: 35 }, () => ({}));
      const freeMidweeks = [2, 8, 10, 13, 14, 16, 17, 19, 22, 24, 25, 27, 29, 31, 33];
      const extraMap = {};

      Object.keys(leagueSchedules).forEach(lid => {
        const totalR = (leagueSchedules[lid] || []).length;
        if (!totalR) return;
        if (totalR <= 35) {
          let prevW = -1;
          for (let r = 0; r < totalR; r++) {
            let wIdx = totalR === 1 ? 0 : Math.round((r / (totalR - 1)) * 34);
            if (wIdx <= prevW) wIdx = prevW + 1;
            const maxAllow = 34 - (totalR - 1 - r);
            if (wIdx > maxAllow) wIdx = maxAllow;
            prevW = wIdx; weekendRounds[wIdx][lid] = r;
          }
        } else {
          for (let r = 0; r < 35; r++) weekendRounds[r][lid] = r;
          const extras = totalR - 35;
          for (let i = 0; i < extras; i++) {
            const hostW = freeMidweeks[Math.min(freeMidweeks.length - 1, Math.floor((i * freeMidweeks.length) / extras))];
            extraMap[hostW] = extraMap[hostW] || [];
            extraMap[hostW].push({ leagueId: lid, leagueRound: 35 + i });
          }
        }
      });

      const euroPlan = {
        3: { cl: true, uefa: true }, 6: { cl: true, uefa: false }, 9: { cl: true, uefa: true },
        12: { cl: true, uefa: false }, 15: { cl: true, uefa: false }, 18: { cl: true, uefa: false },
        23: { cl: true, uefa: true }, 26: { cl: true, uefa: true }, 30: { cl: true, uefa: true }, 32: { cl: false, uefa: true }
      };
      const cupPlan = { 1: 'PRELIM', 4: 'R64', 7: 'R32', 11: 'R16', 21: 'QF', 28: 'SF' };

      const calendar = [];
      let week = 1;
      calendar.push({ week: week++, type: 'PRESEASON', dayOffset: 0 });
      calendar.push({ week: week++, type: 'PRESEASON', dayOffset: 7 });
      calendar.push({ week: week++, type: 'EURO_Q', comp: 'CL_Q2', dayOffset: 14 });
      calendar.push({ week: week++, type: 'EURO_Q', comp: 'UEFA_Q', dayOffset: 21 });
      calendar.push({ week: week++, type: 'EURO_Q', comp: 'CL_Q3', dayOffset: 28 });

      for (let wIdx = 0; wIdx <= 34; wIdx++) {
        if (wIdx === 20) {
          calendar.push({ week: week++, type: 'WINTER_BREAK', dayOffset: 186 });
          calendar.push({ week: week++, type: 'WINTER_BREAK', dayOffset: 193 });
          calendar.push({ week: week++, type: 'WINTER_BREAK', dayOffset: 200 });
        }
        const dayOffset = wIdx < 20 ? (40 + wIdx * 7) : (wIdx === 20 ? 207 : 214 + (wIdx - 21) * 7);
        const extras = extraMap[wIdx] || [];
        const userExtras = extras.filter(ex => ex.leagueId === userLeagueId);
        const silentExtras = extras.filter(ex => ex.leagueId !== userLeagueId);

        const lSlot = { week: week++, type: 'LEAGUE', roundsByLeague: weekendRounds[wIdx], dayOffset };
        if (silentExtras.length) lSlot.silentExtraRounds = silentExtras;
        calendar.push(lSlot);

        userExtras.forEach(uex => calendar.push({ week: week++, type: 'LEAGUE_EXTRA', leagueId: uex.leagueId, leagueRound: uex.leagueRound, dayOffset: dayOffset + 3 }));
        if (euroPlan[wIdx]) calendar.push({ week: week++, type: 'EURO', cl: euroPlan[wIdx].cl, uefa: euroPlan[wIdx].uefa, dayOffset: dayOffset + 3 });
        if (cupPlan[wIdx]) calendar.push({ week: week++, type: 'CUP', cupPhase: cupPlan[wIdx], dayOffset: dayOffset + 3 });
      }

      calendar.push({ week: week++, type: 'CUP', cupPhase: 'FINAL', dayOffset: 311 });
      calendar.push({ week: week++, type: 'EURO', cl: true, uefa: true, dayOffset: 315 });
      return calendar;
    },

    assignBoardObjective() {
      const s = this.state, club = this.getUserClub();
      if (!club) return;
      const league = FGM.Registry.getLeague(club.leagueId), cids = s.leagueClubIds[club.leagueId] || [];
      const avgRep = cids.length ? cids.reduce((sum, id) => sum + (s.clubs[id]?.reputation || 65), 0) / cids.length : 65;
      const diff = (club.reputation || 65) - avgRep, len = cids.length || 18;
      const relN = league?.relegationCount !== undefined ? league.relegationCount : 3;
      const promN = league?.promotionCount !== undefined ? league.promotionCount : (league?.tier > 1 ? 3 : 0);

      let key = 'SURVIVE';
      let labelKey = relN > 0 ? 'boardObjSurvive' : 'boardObjAvoidBottom';
      let targetRank = relN > 0 ? Math.max(1, len - relN) : len;
      let maxSafeRank = relN > 0 ? Math.max(1, len - relN) : len;

      if (!league || league.tier === 1) {
        if (diff >= 6) { key = 'CHAMPION'; labelKey = 'boardObjChampion'; targetRank = 1; maxSafeRank = 3; }
        else if (diff >= 2) { key = 'EURO_CL'; labelKey = 'boardObjEuroCl'; targetRank = 3; maxSafeRank = 5; }
        else if (diff >= -2) { key = 'TOP_HALF'; labelKey = 'boardObjTopHalf'; targetRank = Math.min(8, Math.ceil(len / 2)); maxSafeRank = Math.min(Math.max(1, len - relN), 12); }
      } else {
        if (diff >= 4 && promN > 0) { key = 'PROMOTE'; labelKey = 'boardObjPromote'; targetRank = promN; maxSafeRank = promN + 2; }
        else if (diff >= -1) { key = 'TOP_HALF'; labelKey = 'boardObjTopHalfLow'; targetRank = Math.ceil(len / 2); maxSafeRank = Math.max(promN + 3, len - 4); }
      }

      const rep = club.reputation || 65;
      const cupLabelKey = rep >= 80 ? 'boardCupFinal' : (rep >= 72 ? 'boardCupSf' : (rep >= 65 ? 'boardCupQf' : 'boardCupEarly'));

      let euroLabelKey = null;
      const cl = s.euro?.cl, uefa = s.euro?.uefa;
      const inClDir = cl?.directGroup?.includes(club.id), inClQ = cl?.q3Direct?.includes(club.id) || cl?.q2?.some(m => m.a === club.id || m.b === club.id);
      const inUefa = uefa?.r1Direct?.includes(club.id) || uefa?.q?.some(m => m.a === club.id || m.b === club.id);
      if (inClDir) euroLabelKey = rep >= 85 ? 'boardEuroClQf' : (rep >= 78 ? 'boardEuroClR16' : 'boardEuroCl3rd');
      else if (inClQ) euroLabelKey = 'boardEuroClQual';
      else if (inUefa) euroLabelKey = rep >= 78 ? 'boardEuroUefaQf' : (rep >= 70 ? 'boardEuroUefaR16' : 'boardEuroUefaEarly');

      s.board = {
        key, labelKey, label: FGM.L(labelKey),
        targetRank, maxSafeRank,
        cupLabelKey, cupLabel: FGM.L(cupLabelKey),
        euroLabelKey, euroLabel: euroLabelKey ? FGM.L(euroLabelKey) : null,
        confidence: 75, warningIssued: false, sacked: false
      };
    },

    makeAcademyCandidate(club, xiAvg, isAi = false) {
      const clubRep = club.reputation || 65, pool = ACAD_NAMES[club.countryId] || ACAD_NAMES.ENG;
      const fn = pool[Math.floor(Math.random() * pool.length)][0], ln = pool[Math.floor(Math.random() * pool.length)][1];
      const pos = ['DEF', 'OS', 'FV', 'KL'][Math.floor(Math.random() * 4)];
      const isWildcard = Math.random() < 0.07, age = 16 + Math.floor(Math.random() * 2);
      const ovr = isWildcard ? clamp(Math.round(xiAvg - 2 + Math.random() * 4), 66, 78) : clamp(Math.round(clubRep * 0.72 + (Math.random() * 8 - 3)), 48, 66);
      const targetOvr = isWildcard ? clamp(Math.max(clubRep + 12, ovr + 10) + Math.floor(Math.random() * 7), 78, 92) : clamp(Math.round(clubRep + (Math.random() * 20 - 10)), 52, 88);
      const cand = { id: FGM.Utils.uid(isAi ? 'aiac' : 'acad'), name: `${fn} ${ln}`, pos, age, ovr, targetOvr, isWildcard };
      cand.wage = FGM.Rating.calcPeriodWage(cand);
      return cand;
    },

    generateAcademyTrial() {
      const s = this.state, club = this.getUserClub();
      if (!club) return;
      const xiAvg = FGM.Rating.calcClubRating(club, s.players), candidates = [];
      for (let i = 0; i < 3; i++) candidates.push(this.makeAcademyCandidate(club, xiAvg, false));
      s.academyTrial = { season: s.season, picksLeft: 1, candidates };
    },

    runAiAcademySelections() {
      const s = this.state;
      Object.values(s.clubs).forEach(c => {
        if (c.isTempEuro || c.id === s.userClubId || c.roster.length >= 23) return;
        const xiAvg = FGM.Rating.calcClubRating(c, s.players);
        const cands = [this.makeAcademyCandidate(c, xiAvg, true), this.makeAcademyCandidate(c, xiAvg, true), this.makeAcademyCandidate(c, xiAvg, true)];
        cands.sort((a, b) => b.targetOvr - a.targetOvr);
        const best = cands[0];
        s.players[best.id] = {
          id: best.id, name: best.name, pos: best.pos, age: best.age, ovr: best.ovr, peakOvr: best.targetOvr,
          clubId: c.id, loanFromClubId: null, injuredWeeks: 0, injuryType: '', injurySeverity: '', banMatches: 0,
          seasonGoals: 0, seasonAssists: 0, seasonCleanSheets: 0, seasonApps: 0, prevSeasonApps: 0,
          seasonYellows: 0, seasonReds: 0, leagueYellowAccum: 0,
          contractYears: 4, retiringEndOfSeason: false, negotiateLockUntilWeek: 0, wageDemandMult: 1.0,
          preContractClubId: null, isRegen: false, isAcademy: true, isWildcard: best.isWildcard,
          regenTargetOvr: best.targetOvr, regenSeasonsLeft: 4, wage: best.wage
        };
        c.roster.push(best.id);
      });
    },

    recruitAcademyCandidate(candId) {
      const s = this.state, club = this.getUserClub();
      if (!s.academyTrial || s.academyTrial.picksLeft <= 0) return { ok: false, reason: FGM.L('errNoAcadPicks') };
      const idx = s.academyTrial.candidates.findIndex(c => c.id === candId);
      if (idx === -1) return { ok: false, reason: FGM.L('errAcadNotFound') };
      const cand = s.academyTrial.candidates.splice(idx, 1)[0];
      s.academyTrial.picksLeft--;
      if (s.academyTrial.picksLeft <= 0) s.academyTrial.candidates = [];
      const p = {
        id: cand.id, name: cand.name, pos: cand.pos, age: cand.age, ovr: cand.ovr, peakOvr: cand.targetOvr,
        clubId: club.id, loanFromClubId: null, injuredWeeks: 0, injuryType: '', injurySeverity: '', banMatches: 0,
        seasonGoals: 0, seasonAssists: 0, seasonCleanSheets: 0, seasonApps: 0, prevSeasonApps: 0,
        seasonYellows: 0, seasonReds: 0, leagueYellowAccum: 0,
        contractYears: 4, retiringEndOfSeason: false, negotiateLockUntilWeek: 0, wageDemandMult: 1.0,
        preContractClubId: null, isRegen: false, isAcademy: true, isWildcard: cand.isWildcard,
        regenTargetOvr: cand.targetOvr, regenSeasonsLeft: 4, wage: cand.wage
      };
      s.players[p.id] = p; club.roster.push(p.id);
      FGM.Transfer.addNews(s, 'TRANSFER', FGM.L('newsAcadPromoted', { name: p.name, pos: p.pos, age: p.age, ovr: p.ovr, wc: cand.isWildcard ? ' 🌟 WILDCARD' : '', club: club.name }));
      this.save();
      return { ok: true, player: p, isWildcard: cand.isWildcard };
    },

    acceptJobOffer(newClubId) {
      const s = this.state, newClub = s.clubs[newClubId];
      if (!newClub) return false;
      s.userClubId = newClubId; s.incomingOffers = [];
      FGM.Rating.autoPickXI(newClub, s.players);
      this.assignBoardObjective();
      if (s.seasonFinished) this.finalizeSeasonAndAdvance(); else this.save();
      return true;
    },

    getJobOffersForSackedUser() {
      const s = this.state, oldClub = this.getUserClub(), refRep = (oldClub?.reputation || 68) - 4;
      return Object.values(s.clubs)
        .filter(c => c.id !== s.userClubId && !c.isTempEuro && (c.reputation || 60) <= refRep + 3 && (c.reputation || 60) >= refRep - 14)
        .sort((a, b) => Math.abs((a.reputation || 60) - refRep) - Math.abs((b.reputation || 60) - refRep))
        .slice(0, 4);
    },

    decideSeasonRetirements(isInitialSeason = false) {
      const s = this.state, announced = [];
      Object.values(s.players).forEach(p => {
        if (!p.clubId || s.clubs[p.clubId]?.isTempEuro || p.age < 34) { p.retiringEndOfSeason = false; return; }
        const baseChances = { 34: 0.15, 35: 0.28, 36: 0.42, 37: 0.58, 38: 0.75, 39: 0.90 };
        let chance = p.age >= 40 ? 1.0 : (baseChances[p.age] || 0.90);
        if (isInitialSeason) {
          const inXI = (s.clubs[p.clubId]?.lineup || []).includes(p.id);
          chance = p.age >= 39 ? 0.85 : (inXI ? chance * 0.55 : chance * 1.15);
        } else {
          if ((p.prevSeasonApps || 0) < 8) chance += 0.28; else if ((p.prevSeasonApps || 0) >= 22) chance -= 0.16;
        }
        p.retiringEndOfSeason = Math.random() < clamp(chance, 0.05, 1.0);
        if (p.retiringEndOfSeason) {
          if (p.clubId === s.userClubId) announced.push(p.name);
          if (p.ovr >= 75 || p.clubId === s.userClubId || (s.watchlist || []).includes(p.id)) {
            FGM.Transfer.addNews(s, 'RETIRE', FGM.L('newsRetiring', { player: p.name, club: s.clubs[p.clubId]?.name, age: p.age }), [p.id]);
          }
        }
      });
      if (announced.length) FGM.Utils.showToast(FGM.L('toastRetireTitle'), FGM.L('toastRetireSub', { names: announced.join(', ') }));
    },

    startNewCareer(userClubId) {
      const clubs = {}, players = {};
      FGM.Registry.getAllLeagues().forEach(league => {
        league.clubs.forEach(rawClub => {
          const c = deepClone(rawClub);
          c.leagueId = league.id; c.countryId = league.countryId; c.roster = []; c.lineup = [];
          const cReg = FGM.Registry.countries[league.countryId];
          if (cReg && cReg.uefaRank > 5 && (c.reputation || 65) >= 74) {
            c.reputation = clamp(c.reputation - (c.reputation >= 78 ? 4 : 2), 40, 97);
          }
          (rawClub.players || []).forEach((rp, idx) => {
            const pid = `${c.id}_p${idx + 1}`, maxInitYrs = rp.age >= 33 ? 2 : 4;
            const p = {
              id: pid, name: rp.name, pos: rp.pos, age: rp.age, ovr: rp.ovr, peakOvr: rp.ovr,
              clubId: c.id, loanFromClubId: null, injuredWeeks: 0, injuryType: '', injurySeverity: '', banMatches: 0,
              seasonGoals: 0, seasonAssists: 0, seasonCleanSheets: 0, seasonApps: 0, prevSeasonApps: 15,
              seasonYellows: 0, seasonReds: 0, leagueYellowAccum: 0,
              contractYears: 1 + Math.floor(Math.random() * maxInitYrs), retiringEndOfSeason: false,
              negotiateLockUntilWeek: 0, wageDemandMult: 1.0, preContractClubId: null, isRegen: false, regenTargetOvr: 0, regenSeasonsLeft: 0
            };
            p.wage = FGM.Rating.calcPeriodWage(p); players[pid] = p; c.roster.push(pid);
          });
          delete c.players; FGM.Rating.autoPickXI(c, players);
          const initWages = FGM.Rating.calcClubWageBill(c, players), initSponsor = FGM.Rating.calcWindowSponsorIncome(c);
          c.budget = +(Math.max(1.5, rawClub.budget || 5) + initWages - initSponsor).toFixed(2);
          clubs[c.id] = c;
        });
      });

      FGM.Registry.getEuroPool().forEach(rawClub => {
        if (FGM.Registry.getLeaguesByCountry(rawClub.countryId).length > 0) return;
        const c = deepClone(rawClub); c.isTempEuro = true; c.roster = []; c.lineup = [];
        (rawClub.players || []).forEach((rp, idx) => {
          const pid = `${c.id}_p${idx + 1}`;
          const p = { id: pid, name: rp.name, pos: rp.pos, age: rp.age, ovr: rp.ovr, peakOvr: rp.ovr, clubId: c.id, injuredWeeks: 0, injuryType: '', injurySeverity: '', banMatches: 0, seasonGoals: 0, seasonAssists: 0, seasonCleanSheets: 0, seasonApps: 0, seasonYellows: 0, seasonReds: 0, leagueYellowAccum: 0, contractYears: 3, retiringEndOfSeason: false };
          p.wage = FGM.Rating.calcPeriodWage(p); players[pid] = p; c.roster.push(pid);
        });
        delete c.players; FGM.Rating.autoPickXI(c, players); clubs[c.id] = c;
      });

      const freeAgents = this.createFreeAgentsPool(players);
      const state = {
        season: 1, yearLabel: '2001–2002', week: 1, userClubId, clubs, players, freeAgents,
        leagueTables: {}, leagueSchedules: {}, leagueClubIds: {}, calendar: [], winterWindowStart: 27,
        lastWageWindowProcessed: null, uefaRanking: null, euro: null, domesticCups: {},
        board: null, academyTrial: null, euroHistory: [], leagueHistory: [], financeLog: [],
        incomingOffers: [], news: [], watchlist: [], _assistGoalTick: 0, seasonFinished: false,
        turfRemember: false, userTurfSelectedSeason: 0
      };
      FGM.Registry.getAllLeagues().forEach(l => { state.leagueClubIds[l.id] = l.clubs.map(c => c.id); });
      this.state = state; FGM.EuroCups.initUefaRanking(this.state);
      this.setupSeasonData(null, true, null, null); this.save();
      return state;
    },

    assignSeasonTurfPatterns() {
      const s = this.state, patterns = ['STRIPE_H', 'CHECKER', 'CIRCLE', 'DIAG', 'STRIPE_V_SOFT'];
      Object.values(s.clubs).forEach(c => {
        if (c.isTempEuro) return;
        if (c.id === s.userClubId) {
          if (s.nextUserTurfPattern) {
            c.turfPattern = s.nextUserTurfPattern;
            s.nextUserTurfPattern = null;
            s.userTurfSelectedSeason = s.season;
          } else if (s.turfRemember && c.turfPattern) {
            s.userTurfSelectedSeason = s.season;
          }
        } else {
          c.turfPattern = patterns[Math.floor(Math.random() * patterns.length)];
        }
      });
    },

    setupSeasonData(prevStandings, isInitialSeason = false, prevCupResults = null, prevChampions = null) {
      const s = this.state;
      s.week = 1; s._injDayAccum = 0; s.seasonFinished = false; s.lastWageWindowProcessed = null;
      s.leagueTables = {}; s.leagueSchedules = {}; s.incomingOffers = [];
      if (!isInitialSeason) { s.news = []; s.financeLog = []; }

      Object.values(s.players).forEach(p => {
        p.prevSeasonApps = p.seasonApps || 0;
        p.seasonGoals = 0; p.seasonAssists = 0; p.seasonCleanSheets = 0; p.seasonApps = 0;
        p.seasonYellows = 0; p.seasonReds = 0; p.leagueYellowAccum = 0;
        p.compStats = {};
        p.trophyBoost = p.trophyBoost ? Math.max(0, +(p.trophyBoost * 0.45).toFixed(2)) : 0;
        p.negotiateLockUntilWeek = 0; p.wageDemandMult = 1.0; p.listedFor = null;
        p.fitness = 100; p.wantsRaise = false; p.raiseWeeks = 0;
      });

      FGM.Registry.getAllLeagues().forEach(l => {
        const cids = s.leagueClubIds[l.id] || [];
        s.leagueTables[l.id] = cids.map(cid => ({ clubId: cid, o: 0, g: 0, b: 0, m: 0, gf: 0, ga: 0, pts: 0 }));
        s.leagueSchedules[l.id] = this.buildDoubleRoundRobin(cids);
      });

      const uc = this.getUserClub();
      s.calendar = this.buildSeasonCalendar(s.leagueSchedules, uc?.leagueId);
      const janSlot = s.calendar.find(sl => new Date(2000 + s.season, 6, 1 + (sl.dayOffset || 0)).getMonth() === 0);
      s.winterWindowStart = janSlot ? janSlot.week : Math.max(10, Math.round(s.calendar.length * 0.52));

      s.euro = FGM.EuroCups.buildSeasonCups(s, prevStandings, prevCupResults, prevChampions);
      s.domesticCups = FGM.EuroCups.buildCountryCups(s);
      this.assignSeasonTurfPatterns();
      this.assignBoardObjective();
      this.generateAcademyTrial();
      this.runAiAcademySelections();
      this.decideSeasonRetirements(isInitialSeason);
      this.processWindowWagesIfNeeded();
    },

    processWindowWagesIfNeeded() {
      const s = this.state, win = FGM.Transfer.getWindowStatus(s);
      if (win === 'CLOSED') return;
      const tag = `${s.season}_${win}`;
      if (s.lastWageWindowProcessed === tag) return;
      s.lastWageWindowProcessed = tag;

      Object.values(s.clubs).forEach(c => {
        if (c.isTempEuro) return;
        const sponsor = FGM.Rating.calcWindowSponsorIncome(c), wageBill = FGM.Rating.calcClubWageBill(c, s.players);
        c.budget = +(c.budget + sponsor - wageBill).toFixed(2);
        if (c.id === s.userClubId) {
          const wLbl = win === 'SUMMER' ? FGM.L('winSummerLbl') : FGM.L('winWinterLbl');
          s.financeLog.unshift({ week: s.week, season: s.season, text: `${wLbl} ${FGM.L('finSponsor')}`, amount: +sponsor });
          s.financeLog.unshift({ week: s.week, season: s.season, text: `${wLbl} ${FGM.L('finWages')}`, amount: -wageBill });
        } else if (c.budget < 1.0) {
          c.budget = +(Math.max(1.5, sponsor * 0.85)).toFixed(2);
        }
      });

      const userClub = this.getUserClub();
      if (userClub.budget < 0) FGM.Utils.showToast(FGM.L('toastDebtAlert'), FGM.Utils.fmtMoney(userClub.budget));
      this.save();
    },

    quickFixLineup() {
      const s = this.state, club = this.getUserClub();
      if (!club || !club.lineup) return { fixed: 0, logs: [] };
      const slots = FGM.Rating.FORMATION_442, used = new Set(club.lineup), logs = [];
      const squad = FGM.Rating.getClubPlayers(club, s.players);
      club.lineup.forEach((pid, idx) => {
        const cur = s.players[pid];
        if (cur && FGM.Rating.isPlayerAvailable(cur)) return;
        const slotPos = slots[idx], avail = squad.filter(c => !used.has(c.id) && FGM.Rating.isPlayerAvailable(c));
        if (!avail.length) return;
        avail.sort((a, b) => ((b.pos === slotPos ? 1 : 0) - (a.pos === slotPos ? 1 : 0)) || FGM.Rating.getEffectiveOvr(b, slotPos) - FGM.Rating.getEffectiveOvr(a, slotPos));
        const rep = avail[0]; used.delete(pid); used.add(rep.id);
        club.lineup[idx] = rep.id; logs.push(`${cur ? cur.name : '-'} → ${rep.name} (${slotPos})`);
      });
      if (!club.captainId || !club.lineup.includes(club.captainId)) {
        const capCand = club.lineup.map(id => s.players[id]).filter(Boolean).sort((a, b) => (b.ovr + b.age * 0.25) - (a.ovr + a.age * 0.25))[0];
        if (capCand) club.captainId = capCand.id;
      }
      if (logs.length) this.save();
      return { fixed: logs.length, logs };
    },

    getUserClub() { return this.state ? this.state.clubs[this.state.userClubId] : null; },
    isUserInDebt() { const c = this.getUserClub(); return c ? c.budget < 0 : false; },
    getCurrentCalendarSlot() { const s = this.state; return (!s || s.week - 1 >= s.calendar.length) ? null : s.calendar[s.week - 1]; },

    getUserNextMatch() {
      const s = this.state, slot = this.getCurrentCalendarSlot();
      if (!slot || slot.type === 'PRESEASON' || slot.type === 'WINTER_BREAK') return null;
      const uid = s.userClubId;

      if (slot.type === 'LEAGUE_EXTRA') {
        const uc = this.getUserClub();
        if (uc.leagueId !== slot.leagueId) return null;
        const roundMatches = s.leagueSchedules[slot.leagueId]?.[slot.leagueRound];
        const pair = roundMatches ? roundMatches.find(m => m[0] === uid || m[1] === uid) : null;
        if (!pair) return null;
        return { comp: 'LEAGUE', leagueId: slot.leagueId, leagueRound: slot.leagueRound, homeId: pair[0], awayId: pair[1], oppId: pair[0] === uid ? pair[1] : pair[0], isHome: pair[0] === uid, knockout: false, stadium: `${s.clubs[pair[0]].stadium || s.clubs[pair[0]].name + ' Arena'}` };
      }

      if (slot.type === 'CUP') {
        const uc = this.getUserClub(), cup = s.domesticCups && s.domesticCups[uc.countryId];
        if (!cup || cup.phase !== slot.cupPhase) return null;
        const phaseKeyMap = { PRELIM: 'prelimRound', R64: 'round64', R32: 'round32', R16: 'round16', QF: 'qf', SF: 'sf', FINAL: 'finalWord' };
        const phaseLbl = phaseKeyMap[cup.phase] ? FGM.L(phaseKeyMap[cup.phase]) : cup.phase;
        const arr = cup.phase === 'PRELIM' ? cup.prelim : (cup.phase === 'R64' ? cup.r64 : (cup.phase === 'R32' ? cup.r32 : (cup.phase === 'R16' ? cup.r16 : (cup.phase === 'QF' ? cup.qf : (cup.phase === 'SF' ? cup.sf : (cup.phase === 'FINAL' && cup.final ? [cup.final] : []))))));
        const idx = arr.findIndex(m => m.a === uid || m.b === uid);
        if (idx === -1) return null;
        const m = arr[idx];
        return { comp: 'CUP', countryId: uc.countryId, stage: cup.phase, stageLabel: `🏆 ${cup.name} (${phaseLbl})`, matchIndex: idx, homeId: m.a, awayId: m.b, oppId: m.a === uid ? m.b : m.a, isHome: m.a === uid, knockout: true, stadium: cup.phase === 'FINAL' ? `${cup.name} ${FGM.L('finalStadiumWord')}` : `${s.clubs[m.a].stadium || s.clubs[m.a].name + ' Arena'}` };
      }

      if (slot.type === 'EURO_Q') {
        if (slot.comp === 'CL_Q2' && s.euro.cl.phase === 'Q2') {
          const idx = s.euro.cl.q2.findIndex(m => m.a === uid || m.b === uid);
          if (idx !== -1) { const m = s.euro.cl.q2[idx]; return { comp: 'CL', stage: 'Q2', stageLabel: FGM.L('clQ2Full'), matchIndex: idx, homeId: m.a, awayId: m.b, oppId: m.a === uid ? m.b : m.a, isHome: m.a === uid, knockout: true, stadium: `${s.clubs[m.a].stadium || s.clubs[m.a].name + ' Arena'}` }; }
        } else if (slot.comp === 'UEFA_Q' && s.euro.uefa.phase === 'Q') {
          const idx = s.euro.uefa.q.findIndex(m => m.a === uid || m.b === uid);
          if (idx !== -1) { const m = s.euro.uefa.q[idx]; return { comp: 'UEFA', stage: 'Q', stageLabel: FGM.L('uefaQFull'), matchIndex: idx, homeId: m.a, awayId: m.b, oppId: m.a === uid ? m.b : m.a, isHome: m.a === uid, knockout: true, stadium: `${s.clubs[m.a].stadium || s.clubs[m.a].name + ' Arena'}` }; }
        } else if (slot.comp === 'CL_Q3' && s.euro.cl.phase === 'Q3') {
          const idx = s.euro.cl.q3.findIndex(m => m.a === uid || m.b === uid);
          if (idx !== -1) { const m = s.euro.cl.q3[idx]; return { comp: 'CL', stage: 'Q3', stageLabel: FGM.L('clQ3Full'), matchIndex: idx, homeId: m.a, awayId: m.b, oppId: m.a === uid ? m.b : m.a, isHome: m.a === uid, knockout: true, stadium: `${s.clubs[m.a].stadium || s.clubs[m.a].name + ' Arena'}` }; }
        }
        return null;
      }

      if (slot.type === 'LEAGUE') {
        const uc = this.getUserClub(), lr = slot.roundsByLeague ? slot.roundsByLeague[uc.leagueId] : slot.leagueRound;
        if (lr === undefined) return null;
        const roundMatches = s.leagueSchedules[uc.leagueId]?.[lr];
        const pair = roundMatches ? roundMatches.find(m => m[0] === uid || m[1] === uid) : null;
        if (!pair) return null;
        return { comp: 'LEAGUE', leagueId: uc.leagueId, leagueRound: lr, homeId: pair[0], awayId: pair[1], oppId: pair[0] === uid ? pair[1] : pair[0], isHome: pair[0] === uid, knockout: false, stadium: `${s.clubs[pair[0]].stadium || s.clubs[pair[0]].name + ' Arena'}` };
      }

      const cl = s.euro.cl;
      if (slot.cl) {
        if (cl.phase === 'GROUP' && cl.round < 6) {
          for (const gKey of Object.keys(cl.fixtures)) {
            const pair = cl.fixtures[gKey][cl.round].find(m => m[0] === uid || m[1] === uid);
            if (pair) return { comp: 'CL', stage: 'GROUP', groupKey: gKey, homeId: pair[0], awayId: pair[1], oppId: pair[0] === uid ? pair[1] : pair[0], isHome: pair[0] === uid, knockout: false, stadium: `${s.clubs[pair[0]].stadium || s.clubs[pair[0]].name + ' Arena'}` };
          }
        } else {
          const arr = cl.phase === 'R16' ? cl.r16 : (cl.phase === 'QF' ? cl.qf : (cl.phase === 'SF' ? cl.sf : (cl.phase === 'FINAL' && cl.final ? [cl.final] : [])));
          const idx = arr.findIndex(m => m.a === uid || m.b === uid);
          if (idx !== -1) { const m = arr[idx]; return { comp: 'CL', stage: cl.phase, matchIndex: idx, homeId: m.a, awayId: m.b, oppId: m.a === uid ? m.b : m.a, isHome: m.a === uid, knockout: true, stadium: cl.phase === 'FINAL' ? 'Hampden Park, Glasgow (2002 Final)' : `${s.clubs[m.a].stadium || s.clubs[m.a].name + ' Arena'}` }; }
        }
      }

      const uefa = s.euro.uefa;
      if (slot.uefa) {
        const uKeyMap = { R1: 'uefaStageR1', R2: 'uefaStageR2', R32: 'uefaStageR32', R16: 'uefaStageR16', QF: 'uefaStageQf', SF: 'uefaStageSf', FINAL: 'uefaStageFinal' };
        const phaseLbl = uKeyMap[uefa.phase] ? FGM.L(uKeyMap[uefa.phase]) : uefa.phase;
        const arr = uefa.phase === 'R1' ? uefa.r1 : (uefa.phase === 'R2' ? uefa.r2 : (uefa.phase === 'R32' ? uefa.r32 : (uefa.phase === 'R16' ? uefa.r16 : (uefa.phase === 'QF' ? uefa.qf : (uefa.phase === 'SF' ? uefa.sf : (uefa.phase === 'FINAL' && uefa.final ? [uefa.final] : []))))));
        const idx = arr.findIndex(m => m.a === uid || m.b === uid);
        if (idx !== -1) { const m = arr[idx]; return { comp: 'UEFA', stage: uefa.phase, stageLabel: phaseLbl, matchIndex: idx, homeId: m.a, awayId: m.b, oppId: m.a === uid ? m.b : m.a, isHome: m.a === uid, knockout: true, stadium: uefa.phase === 'FINAL' ? 'De Kuip, Rotterdam (2002 Final)' : `${s.clubs[m.a].stadium || s.clubs[m.a].name + ' Arena'}` }; }
      }
      return null;
    },

    sortLeagueTable(leagueId) {
      const s = this.state;
      s.leagueTables[leagueId].sort((a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf || (s.clubs[b.clubId]?.reputation || 50) - (s.clubs[a.clubId]?.reputation || 50));
    },

    simSingleMatch(idA, idB, knockout = false) {
      const s = this.state, cA = s.clubs[idA], cB = s.clubs[idB];
      const rA = FGM.Rating.calcClubRating(cA, s.players) + 1.8, rB = FGM.Rating.calcClubRating(cB, s.players);
      const diff = (rA - rB) / 5.5;
      const sample = lam => { let g = 0, p = Math.exp(-lam), sum = p, u = Math.random(); while (u > sum && g < 7) { g++; p *= lam / g; sum += p; } return g; };
      let sA = sample(clamp(1.25 + diff * 0.56, 0.22, 3.6)), sB = sample(clamp(1.15 - diff * 0.52, 0.20, 3.5));
      if (!knockout) return { sA, sB, winnerId: sA > sB ? idA : (sB > sA ? idB : null), note: '' };
      if (sA !== sB) return { sA, sB, winnerId: sA > sB ? idA : idB, note: '' };
      const pA = clamp(0.5 + (rA - rB) * 0.022, 0.20, 0.80);
      if (Math.random() < 0.52) { if (Math.random() < pA) sA++; else sB++; return { sA, sB, winnerId: sA > sB ? idA : idB, note: 'GG' }; }
      return { sA, sB, winnerId: Math.random() < pA ? idA : idB, note: 'PEN' };
    },

    addCompStat(p, compType, field, inc = 1) {
      if (!p || !compType) return;
      p.compStats = p.compStats || {};
      p.compStats[compType] = p.compStats[compType] || { apps: 0, g: 0, a: 0, cs: 0, yc: 0, rc: 0 };
      p.compStats[compType][field] = (p.compStats[compType][field] || 0) + inc;
    },

    awardPlayerCard(p, isRed, compType, club) {
      if (!p) return;
      if (isRed) {
        p.seasonReds = (p.seasonReds || 0) + 1;
        this.addCompStat(p, compType, 'rc', 1);
        p.banMatches = (p.banMatches || 0) + 1;
        if (club && club.id === this.state.userClubId) {
          FGM.Transfer.addNews(this.state, 'RETIRE', FGM.L('newsRedCard', { player: p.name, club: club.short }), [p.id]);
          FGM.Utils.showToast(FGM.L('toastRedCardTitle'), FGM.L('toastRedCardSub', { player: p.name }));
        }
      } else {
        p.seasonYellows = (p.seasonYellows || 0) + 1;
        this.addCompStat(p, compType, 'yc', 1);
        if (compType === 'LEAGUE') {
          p.leagueYellowAccum = (p.leagueYellowAccum || 0) + 1;
          if (p.leagueYellowAccum >= 4) {
            p.leagueYellowAccum -= 4;
            p.banMatches = (p.banMatches || 0) + 1;
            if (club && club.id === this.state.userClubId) {
              FGM.Transfer.addNews(this.state, 'RETIRE', FGM.L('news4Yellows', { player: p.name, club: club.short }), [p.id]);
              FGM.Utils.showToast(FGM.L('toast4YellowsTitle'), FGM.L('toast4YellowsSub', { player: p.name }));
            }
          }
        }
      }
    },

    maybeAwardAssist(clubId, scorerId = null, compType = 'LEAGUE') {
      const s = this.state, c = s.clubs[clubId];
      if (!c) return;
      s._assistGoalTick = ((s._assistGoalTick || 0) + 1) % 3;
      if (s._assistGoalTick !== 0) return;
      const xi = (c.lineup || []).map(id => s.players[id]).filter(Boolean), pool = xi.length ? xi : FGM.Rating.getClubPlayers(c, s.players);
      if (!pool.length) return;
      const r = Math.random() * 100, targetPos = r < 70 ? 'OS' : (r < 90 ? 'FV' : (r < 99.8 ? 'DEF' : 'KL'));
      let cands = pool.filter(p => p.pos === targetPos && p.id !== scorerId);
      if (!cands.length) cands = pool.filter(p => p.id !== scorerId);
      if (!cands.length) cands = pool;
      const assister = cands[Math.floor(Math.random() * cands.length)];
      if (assister) { assister.seasonAssists = (assister.seasonAssists || 0) + 1; this.addCompStat(assister, compType, 'a', 1); }
    },

    recordClubMatchStats(clubId, goalsFor, goalsAgainst = 1, countScorers = true, compType = 'LEAGUE') {
      const s = this.state, c = s.clubs[clubId];
      if (!c) return;
      const xiSet = new Set(c.lineup || []), playedIds = [];
      c.roster.forEach(pid => {
        const p = s.players[pid]; if (!p) return;
        if (xiSet.has(pid) && FGM.Rating.isPlayerAvailable(p)) {
          p.seasonApps = (p.seasonApps || 0) + 1; this.addCompStat(p, compType, 'apps', 1);
          playedIds.push(pid);
          if (this._playedThisSlot) this._playedThisSlot.add(pid);
        } else {
          if (p.banMatches > 0) p.banMatches--;
        }
      });

      if (goalsAgainst === 0 && c.lineup && c.lineup[0]) {
        const gk = s.players[c.lineup[0]];
        if (gk && gk.pos === 'KL' && FGM.Rating.isPlayerAvailable(gk)) {
          gk.seasonCleanSheets = (gk.seasonCleanSheets || 0) + 1; this.addCompStat(gk, compType, 'cs', 1);
        }
      }

      if (!c.isTempEuro && playedIds.length) {
        const candId = playedIds[Math.floor(Math.random() * playedIds.length)], cand = s.players[candId];
        if (cand && cand.injuredWeeks === 0) {
          const preFit = cand.fitness !== undefined ? cand.fitness : 100;
          const fitMult = preFit < 55 ? 3.0 : (preFit < 75 ? 2.0 : 1.0);
          const baseRisk = (cand.age >= 32 ? 0.12 : (cand.age <= 23 ? 0.08 : 0.10)) * fitMult;
          if (Math.random() < baseRisk) {
            const roll = Math.random(), cat = roll < 0.60 ? INJURY_CATALOG.LIGHT : (roll < 0.90 ? INJURY_CATALOG.MEDIUM : INJURY_CATALOG.SEVERE);
            const dur = cat.minWeeks + Math.floor(Math.random() * (cat.maxWeeks - cat.minWeeks + 1));
            const injKey = cat.names[Math.floor(Math.random() * cat.names.length)];
            cand.injuredWeeks = dur; cand.injuryType = injKey; cand.injurySeverity = cat.severity;
            if (this._justInjuredThisSlot) this._justInjuredThisSlot.add(cand.id);
            const injLbl = FGM.L(injKey), sevLbl = FGM.L(cat.severity);
            if (c.id === s.userClubId) {
              FGM.Transfer.addNews(s, 'RETIRE', FGM.L('newsInjuryUser', { player: cand.name, club: c.short, inj: injLbl, sev: sevLbl, dur }), [cand.id]);
              FGM.Utils.showToast(FGM.L('toastInjuryTitle', { sev: sevLbl }), `${cand.name}: ${injLbl} (${dur}${FGM.L('wkShort')})`);
            } else if (cand.ovr >= 82 || (s.watchlist || []).includes(cand.id)) {
              FGM.Transfer.addNews(s, 'RETIRE', FGM.L('newsInjuryOther', { club: c.name, player: cand.name, inj: injLbl, dur }), [cand.id]);
            }
          }
        }
      }

      playedIds.forEach(pid => {
        const p = s.players[pid]; if (!p) return;
        let drain = 8;
        if (p.age <= 22) drain = 7 + Math.floor(Math.random() * 3);
        else if (p.age <= 26) drain = 8 + Math.floor(Math.random() * 3);
        else if (p.age <= 30) drain = 10 + Math.floor(Math.random() * 4);
        else if (p.age <= 33) drain = 13 + Math.floor(Math.random() * 5);
        else drain = 17 + Math.floor(Math.random() * 6);
        p.fitness = clamp((p.fitness !== undefined ? p.fitness : 100) - drain, 0, 100);
      });

      if (clubId !== this._skipCardsForClubId) {
        const activeXI = playedIds.map(id => s.players[id]).filter(Boolean);
        const pool = activeXI.length ? activeXI : FGM.Rating.getClubPlayers(c, s.players).filter(p => FGM.Rating.isPlayerAvailable(p));
        if (pool.length) {
          const pickCardTarget = usedSet => {
            const avail = pool.filter(p => !usedSet.has(p.id));
            if (!avail.length) return null;
            const weights = avail.map(p => p.pos === 'DEF' ? 1.7 : (p.pos === 'OS' ? 1.4 : (p.pos === 'FV' ? 0.7 : 0.15)));
            let r = Math.random() * weights.reduce((a, b) => a + b, 0);
            for (let i = 0; i < avail.length; i++) { r -= weights[i]; if (r <= 0) return avail[i]; }
            return avail[0];
          };
          const carded = new Set(), yRoll = Math.random();
          const yCount = yRoll < 0.22 ? 0 : (yRoll < 0.56 ? 1 : (yRoll < 0.84 ? 2 : (yRoll < 0.96 ? 3 : 4)));
          for (let y = 0; y < yCount; y++) {
            const yp = pickCardTarget(carded);
            if (yp) { carded.add(yp.id); this.awardPlayerCard(yp, false, compType, c); }
          }
          if (Math.random() < 0.045) {
            const rp = pickCardTarget(carded);
            if (rp) { carded.add(rp.id); this.awardPlayerCard(rp, true, compType, c); }
          }
        }
      }

      if (c.id !== s.userClubId) FGM.Rating.autoPickXI(c, s.players);
      if (countScorers) {
        for (let i = 0; i < goalsFor; i++) {
          const sc = FGM.Rating.pickGoalScorer(c, s.players);
          if (sc) { sc.seasonGoals = (sc.seasonGoals || 0) + 1; this.addCompStat(sc, compType, 'g', 1); this.maybeAwardAssist(clubId, sc.id, compType); }
        }
      }
    },

    recordLeagueResult(leagueId, idA, idB, sA, sB, countScorers = true, lr = null) {
      const s = this.state, tbl = s.leagueTables[leagueId];
      const rA = tbl.find(r => r.clubId === idA), rB = tbl.find(r => r.clubId === idB);
      if (rA && rB) {
        rA.o++; rB.o++; rA.gf += sA; rA.ga += sB; rB.gf += sB; rB.ga += sA;
        if (sA > sB) { rA.g++; rA.pts += 3; rB.m++; } else if (sB > sA) { rB.g++; rB.pts += 3; rA.m++; } else { rA.b++; rB.b++; rA.pts++; rB.pts++; }
        this.sortLeagueTable(leagueId);
      }
      if (lr !== null && s.leagueSchedules[leagueId]?.[lr]) {
        const pair = s.leagueSchedules[leagueId][lr].find(m => m[0] === idA && m[1] === idB);
        if (pair) { pair[2] = sA; pair[3] = sB; }
      }
      this.recordClubMatchStats(idA, sA, sB, countScorers, 'LEAGUE');
      this.recordClubMatchStats(idB, sB, sA, countScorers, 'LEAGUE');
    },

    awardUserLeagueMatchFinance(lid, a, b, sA, sB) {
      const s = this.state, uc = this.getUserClub();
      if (a !== s.userClubId && b !== s.userClubId) return;
      const rMult = FGM.EuroCups.getCountryEconMult(uc.countryId, s);
      const tier = FGM.Registry.getLeague(lid)?.tier || 1;
      const tMult = tier === 1 ? 1.0 : (tier === 2 ? 0.35 : (tier === 3 ? 0.16 : 0.08));
      const repFactor = Math.pow(Math.max(0.15, ((uc.reputation || 65) - 45) / 50), 1.6);
      const repScale = 0.55 + repFactor * 0.70;

      if (a === s.userClubId) {
        const gate = +Math.max(0.01, (0.015 + repFactor * 0.11) * rMult * tMult).toFixed(2);
        uc.budget = +(uc.budget + gate).toFixed(2);
        s.financeLog.unshift({ week: s.week, season: s.season, text: `${FGM.L('finHomeGate')} (${s.clubs[a].short}-${s.clubs[b].short})`, amount: +gate });
      }
      const uG = a === s.userClubId ? sA : sB, oG = a === s.userClubId ? sB : sA;
      if (uG > oG) {
        const wp = +Math.max(0.02, 0.09 * repScale * rMult * tMult).toFixed(2);
        uc.budget = +(uc.budget + wp).toFixed(2);
        s.financeLog.unshift({ week: s.week, season: s.season, text: `${FGM.L('finLeagueWin')} (${s.clubs[a].short} ${sA}-${sB} ${s.clubs[b].short})`, amount: +wp });
      } else if (uG === oG) {
        const dp = +Math.max(0.01, 0.035 * repScale * rMult * tMult).toFixed(2);
        uc.budget = +(uc.budget + dp).toFixed(2);
        s.financeLog.unshift({ week: s.week, season: s.season, text: `${FGM.L('finLeagueDraw')} (${s.clubs[a].short} ${sA}-${sB} ${s.clubs[b].short})`, amount: +dp });
      }
    },

    prepareConcurrentMatches(userMatch) {
      const s = this.state, slot = this.getCurrentCalendarSlot(), list = [], preSimMap = {};
      if (!slot || slot.type === 'PRESEASON' || slot.type === 'WINTER_BREAK') return { list, preSimMap };

      if (slot.type === 'CUP' && userMatch) {
        const cup = s.domesticCups && s.domesticCups[userMatch.countryId];
        if (cup && cup.phase === slot.cupPhase) {
          const arr = cup[cup.phase.toLowerCase()] || (cup.phase === 'FINAL' && cup.final ? [cup.final] : []);
          arr.forEach(m => {
            if (m.a === s.userClubId || m.b === s.userClubId) return;
            const res = this.simSingleMatch(m.a, m.b, true); preSimMap[`${m.a}_${m.b}`] = res;
            if (list.length < 5) list.push({ idA: m.a, idB: m.b, res, label: cup.name, events: this.makeGoalTimeline(res.sA, res.sB, res.note) });
          });
        }
        return { list, preSimMap };
      }

      if (slot.type === 'EURO_Q' && userMatch) {
        const arr = slot.comp === 'CL_Q2' ? s.euro.cl.q2 : (slot.comp === 'CL_Q3' ? s.euro.cl.q3 : s.euro.uefa.q);
        const lbl = slot.comp === 'CL_Q2' ? 'CL Q2' : (slot.comp === 'CL_Q3' ? 'CL Q3' : 'UEFA Q');
        (arr || []).forEach(m => {
          if (m.a === s.userClubId || m.b === s.userClubId) return;
          const res = this.simSingleMatch(m.a, m.b, true); preSimMap[`${m.a}_${m.b}`] = res;
          if (list.length < 5) list.push({ idA: m.a, idB: m.b, res, label: lbl, events: this.makeGoalTimeline(res.sA, res.sB, res.note) });
        });
        return { list, preSimMap };
      }

      if ((slot.type === 'LEAGUE' || slot.type === 'LEAGUE_EXTRA') && userMatch) {
        const lid = userMatch.leagueId;
        (s.leagueSchedules[lid][userMatch.leagueRound] || []).forEach(([a, b]) => {
          if (a === s.userClubId || b === s.userClubId) return;
          const res = this.simSingleMatch(a, b, false); preSimMap[`${a}_${b}`] = res;
          if (list.length < 5) list.push({ idA: a, idB: b, res, label: FGM.T(FGM.Registry.getLeague(lid).name), events: this.makeGoalTimeline(res.sA, res.sB, '') });
        });
      } else if (slot.type === 'EURO' && userMatch && userMatch.comp === 'CL' && s.euro.cl.phase === 'GROUP') {
        const gKey = userMatch.groupKey;
        s.euro.cl.fixtures[gKey][s.euro.cl.round].forEach(([a, b]) => {
          if (a === s.userClubId || b === s.userClubId) return;
          const res = this.simSingleMatch(a, b, false); preSimMap[`${a}_${b}`] = res;
          list.push({ idA: a, idB: b, res, label: `CL Gr.${gKey}`, events: this.makeGoalTimeline(res.sA, res.sB, '') });
        });
      }
      return { list, preSimMap };
    },

    makeGoalTimeline(sA, sB, note) {
      const ev = []; let rA = sA, rB = sB, ex = null;
      if (note === 'GG') { if (sA > sB) { rA--; ex = { min: 95, side: 'A' }; } else { rB--; ex = { min: 95, side: 'B' }; } }
      for (let i = 0; i < rA; i++) ev.push({ min: 4 + Math.floor(Math.random() * 85), side: 'A' });
      for (let i = 0; i < rB; i++) ev.push({ min: 4 + Math.floor(Math.random() * 85), side: 'B' });
      if (ex) ev.push(ex);
      return ev.sort((a, b) => a.min - b.min);
    },

    awardKnockoutOutcome(m, comp, phase, isQualifying) {
      const s = this.state, winPts = isQualifying ? 1.0 : 2.0, drawPts = isQualifying ? 0.5 : 1.0;
      if (m.note === 'PEN') { FGM.EuroCups.addCoeffPoints(s, m.a, drawPts); FGM.EuroCups.addCoeffPoints(s, m.b, drawPts); }
      else if (m.winner) FGM.EuroCups.addCoeffPoints(s, m.winner, winPts);
      if (!m.winner) return;
      const winner = s.clubs[m.winner], loser = s.clubs[m.winner === m.a ? m.b : m.a];
      if (!winner || !loser) return;

      const repDiff = (loser.reputation || 65) - (winner.reputation || 65);
      if (repDiff >= 12) { loser.reputation = clamp((loser.reputation || 65) - 3, 40, 97); winner.reputation = clamp((winner.reputation || 65) + 2, 40, 97); }
      else if (repDiff >= 7) { loser.reputation = clamp((loser.reputation || 65) - 2, 40, 97); winner.reputation = clamp((winner.reputation || 65) + 1, 40, 97); }
      else if (repDiff >= 3) { loser.reputation = clamp((loser.reputation || 65) - 1, 40, 97); }

      let repGain = 0, cashBonus = 0, stageKey = '';
      if (comp === 'CL') {
        if (phase === 'Q3') { repGain = 1; cashBonus = 3.5; stageKey = 'finClGroupBonus'; }
        else if (phase === 'R16') { repGain = 1; cashBonus = 2.5; stageKey = 'finClQfBonus'; }
        else if (phase === 'QF') { repGain = 2; cashBonus = 3.2; stageKey = 'finClSfBonus'; }
        else if (phase === 'SF') { repGain = 1; cashBonus = 4.0; stageKey = 'finClFinalBonus'; }
        else if (phase === 'FINAL') { repGain = 3; cashBonus = 6.5; stageKey = 'finClChampBonus'; }
      } else if (comp === 'UEFA') {
        if (phase === 'R2') { cashBonus = 0.5; stageKey = 'finUefaR32Bonus'; }
        else if (phase === 'R32') { cashBonus = 0.8; stageKey = 'finUefaR16Bonus'; }
        else if (phase === 'R16') { repGain = 1; cashBonus = 1.2; stageKey = 'finUefaQfBonus'; }
        else if (phase === 'QF') { repGain = 1; cashBonus = 1.6; stageKey = 'finUefaSfBonus'; }
        else if (phase === 'SF') { repGain = 1; cashBonus = 2.0; stageKey = 'finUefaFinalBonus'; }
        else if (phase === 'FINAL') { repGain = 2; cashBonus = 3.0; stageKey = 'finUefaChampBonus'; }
      }
      if (phase === 'FINAL') {
        (winner.roster || []).forEach(pid => { if (s.players[pid]) s.players[pid].trophyBoost = clamp((s.players[pid].trophyBoost || 0) + 0.10, 0, 0.35); });
      }
      if (repGain > 0) winner.reputation = clamp((winner.reputation || 65) + repGain, 40, 97);
      if (cashBonus > 0 && !winner.isTempEuro) {
        winner.budget = +(winner.budget + cashBonus).toFixed(2);
        if (winner.id === s.userClubId) s.financeLog.unshift({ week: s.week, season: s.season, text: FGM.L(stageKey), amount: +cashBonus });
      }
    },

    resolveQualifyingMatches(arr, userCompMatch, userCompName, phase, uG, oG, winnerId, note, preSimMap, rewardM) {
      const s = this.state;
      (arr || []).forEach(m => {
        if (userCompMatch && userCompMatch.comp === userCompName && (m.a === s.userClubId || m.b === s.userClubId)) {
          m.sA = m.a === s.userClubId ? uG : oG; m.sB = m.b === s.userClubId ? uG : oG; m.winner = winnerId; m.note = note;
          this.recordClubMatchStats(m.a, m.sA, m.sB, false, userCompName); this.recordClubMatchStats(m.b, m.sB, m.sA, false, userCompName);
          if (winnerId === s.userClubId) {
            s.clubs[s.userClubId].budget = +(s.clubs[s.userClubId].budget + rewardM).toFixed(2);
            s.financeLog.unshift({ week: s.week, season: s.season, text: `${FGM.L('finQualBonus')} (${userCompName})`, amount: +rewardM });
          }
        } else {
          const res = preSimMap[`${m.a}_${m.b}`] || this.simSingleMatch(m.a, m.b, true);
          m.sA = res.sA; m.sB = res.sB; m.winner = res.winnerId; m.note = res.note;
          this.recordClubMatchStats(m.a, m.sA, m.sB, true, userCompName); this.recordClubMatchStats(m.b, m.sB, m.sA, true, userCompName);
        }
        this.awardKnockoutOutcome(m, userCompName, phase, true);
      });
    },

    resolveCupRound(cupPhase, userMatch, uG, oG, winnerId, note, preSimMap) {
      const s = this.state;
      Object.values(s.domesticCups || {}).forEach(cup => {
        if (!cup || cup.phase !== cupPhase) return;
        const arr = cup.phase === 'PRELIM' ? cup.prelim : (cup.phase === 'R64' ? cup.r64 : (cup.phase === 'R32' ? cup.r32 : (cup.phase === 'R16' ? cup.r16 : (cup.phase === 'QF' ? cup.qf : (cup.phase === 'SF' ? cup.sf : (cup.phase === 'FINAL' && cup.final ? [cup.final] : []))))));
        arr.forEach(m => {
          if (userMatch && userMatch.comp === 'CUP' && userMatch.countryId === cup.countryId && (m.a === s.userClubId || m.b === s.userClubId)) {
            m.sA = m.a === s.userClubId ? uG : oG; m.sB = m.b === s.userClubId ? uG : oG; m.winner = winnerId; m.note = note;
            this.recordClubMatchStats(m.a, m.sA, m.sB, false, 'CUP'); this.recordClubMatchStats(m.b, m.sB, m.sA, false, 'CUP');
          } else {
            const res = preSimMap[`${m.a}_${m.b}`] || this.simSingleMatch(m.a, m.b, true);
            m.sA = res.sA; m.sB = res.sB; m.winner = res.winnerId; m.note = res.note;
            this.recordClubMatchStats(m.a, m.sA, m.sB, true, 'CUP'); this.recordClubMatchStats(m.b, m.sB, m.sA, true, 'CUP');
          }
        });
        FGM.EuroCups.advanceCountryCupIfNeeded(cup, s);
        if (cup.phase === 'DONE' && cup.championId && s.clubs[cup.championId]) {
          const champ = s.clubs[cup.championId], rUp = cup.runnerUpId ? s.clubs[cup.runnerUpId] : null;
          const mult = FGM.EuroCups.getCountryEconMult(cup.countryId, s), cPrize = +(1.4 * mult).toFixed(2), rPrize = +(0.6 * mult).toFixed(2);
          champ.budget = +(champ.budget + cPrize).toFixed(2);
          champ.reputation = clamp((champ.reputation || 65) + ((champ.reputation || 65) < 72 ? 2 : 1), 40, 97);
          (champ.roster || []).forEach(pid => { if (s.players[pid]) s.players[pid].trophyBoost = clamp((s.players[pid].trophyBoost || 0) + 0.06, 0, 0.35); });
          if (champ.id === s.userClubId) s.financeLog.unshift({ week: s.week, season: s.season, text: `🏆 ${cup.name} ${FGM.L('championWord')}`, amount: +cPrize });
          if (rUp) {
            rUp.budget = +(rUp.budget + rPrize).toFixed(2);
            if (rUp.id === s.userClubId) s.financeLog.unshift({ week: s.week, season: s.season, text: `🥈 ${cup.name} ${FGM.L('runnerUpWord')}`, amount: +rPrize });
          }
          FGM.Transfer.addNews(s, 'TRANSFER', FGM.L('newsCupChamp', { cup: cup.name, club: champ.name }));
        }
      });
    },

    updateBoardConfidenceAfterLeagueRound() {
      const s = this.state, club = this.getUserClub(), b = s.board;
      if (!club || !b || b.sacked) return;
      const tbl = s.leagueTables[club.leagueId] || [], rankIdx = tbl.findIndex(r => r.clubId === club.id);
      if (rankIdx === -1) return;
      const apps = tbl[rankIdx].o, rank = rankIdx + 1;
      if (apps < 8) return;

      if (rank <= b.targetRank) b.confidence = clamp(b.confidence + 3, 0, 100);
      else if (rank <= b.maxSafeRank) b.confidence = clamp(b.confidence + 1, 0, 92);
      else b.confidence = clamp(b.confidence - (rank > b.maxSafeRank + 4 ? 6 : 3), 0, 100);

      if (apps >= 14 && b.confidence <= 18 && !b.warningIssued) {
        b.warningIssued = true;
        const objTxt = b.labelKey ? FGM.L(b.labelKey) : b.label;
        FGM.Transfer.addNews(s, 'RETIRE', FGM.L('newsBoardUltimatum', { club: club.name, obj: objTxt }));
        FGM.Utils.showToast(FGM.L('toastUltimatumTitle'), FGM.L('toastUltimatumSub'));
      } else if (apps >= 17 && b.warningIssued && b.confidence <= 8) {
        b.sacked = true;
      }
    },

    applyWeeklyFitnessRecovery(slot) {
      const s = this.state, played = this._playedThisSlot || new Set();
      const isBreak = slot.type === 'PRESEASON' || slot.type === 'WINTER_BREAK';
      const isMidweek = slot.type === 'CUP' || slot.type === 'EURO' || slot.type === 'LEAGUE_EXTRA';
      Object.values(s.players).forEach(p => {
        if (!p.clubId || s.clubs[p.clubId]?.isTempEuro) return;
        const cur = p.fitness !== undefined ? p.fitness : 100;
        let rec = 0;
        if (isBreak) rec = 25;
        else if (played.has(p.id)) rec = isMidweek ? 0 : 6;
        else rec = isMidweek ? (p.age <= 24 ? 12 : (p.age <= 31 ? 10 : 8)) : (p.age <= 24 ? 26 : (p.age <= 31 ? 22 : 18));
        p.fitness = clamp(cur + rec, 0, 100);
      });
    },

    checkMidseasonWageRaises() {
      const s = this.state, uc = this.getUserClub();
      if (!uc) return;
      uc.roster.forEach(pid => {
        const p = s.players[pid];
        if (!p || p.loanFromClubId || p.retiringEndOfSeason || p.preContractClubId || p.wantsTransfer) return;
        if (p.wantsRaise) {
          p.raiseWeeks = (p.raiseWeeks || 0) + 1;
          if (p.raiseWeeks >= 8) {
            p.wantsRaise = false; p.wantsTransfer = true; p.listedFor = 'SELL';
            FGM.Transfer.addNews(s, 'INTEREST', FGM.L('newsRaiseCrisis', { player: p.name, club: uc.short }), [p.id]);
            FGM.Utils.showToast(FGM.L('toastRaiseCrisisTitle'), FGM.L('toastRaiseCrisisSub', { player: p.name }));
          }
          return;
        }
        const g = p.seasonGoals || 0, a = p.seasonAssists || 0, cs = p.seasonCleanSheets || 0;
        const hotPerf = (p.pos === 'FV' && g >= 12) || (p.pos === 'OS' && (g + a) >= 10) || (p.pos === 'KL' && cs >= 10) || (p.pos === 'DEF' && (g + a) >= 5);
        if (!hotPerf) return;
        const expW = FGM.Rating.getExpectedWage(p);
        if (expW >= (p.wage || 0.02) * 1.25) {
          p.wantsRaise = true; p.raiseWeeks = 0;
          FGM.Transfer.addNews(s, 'INTEREST', FGM.L('newsRaiseDemand', { player: p.name, club: uc.short }), [p.id]);
          FGM.Utils.showToast(FGM.L('toastRaiseDemandTitle'), FGM.L('toastRaiseDemandSub', { player: p.name }));
        }
      });
    },

    advanceCalendarInjuries(slot) {
      const s = this.state, nextSlot = s.calendar[s.week];
      const curDay = slot.dayOffset !== undefined ? slot.dayOffset : (s.week - 1) * 7;
      const nextDay = nextSlot && nextSlot.dayOffset !== undefined ? nextSlot.dayOffset : curDay + 7;
      const daysPassed = Math.max(0, nextDay - curDay);
      s._injDayAccum = (s._injDayAccum || 0) + daysPassed;
      const weeksPassed = Math.floor(s._injDayAccum / 7);
      s._injDayAccum = s._injDayAccum % 7;
      if (weeksPassed <= 0) return;

      const justInj = this._justInjuredThisSlot || new Set();
      Object.values(s.players).forEach(p => {
        if ((p.injuredWeeks || 0) > 0 && !justInj.has(p.id)) {
          p.injuredWeeks = Math.max(0, p.injuredWeeks - weeksPassed);
          if (p.injuredWeeks === 0) {
            p.injuryType = ''; p.injurySeverity = '';
            if (p.clubId === s.userClubId) {
              FGM.Utils.showToast(FGM.L('toastInjHealed'), FGM.L('toastInjHealedSub', { player: p.name }));
            }
          }
        }
      });
    },

    completeWeek(userMatch, userGoals, oppGoals, winnerId, extraNote, metrics = {}, preSimMap = {}) {
      this._playedThisSlot = new Set();
      this._justInjuredThisSlot = new Set();
      const s = this.state, slot = this.getCurrentCalendarSlot();
      if (!slot) return;
      this._skipCardsForClubId = (metrics && metrics.isLiveMatch) ? s.userClubId : null;

      const uComp = userMatch ? (slot.type === 'CUP' ? 'CUP' : (userMatch.comp === 'CL' ? 'CL' : (userMatch.comp === 'UEFA' ? 'UEFA' : 'LEAGUE'))) : 'LEAGUE';
      if (userMatch && metrics.userScorers) {
        const uCid = userMatch.isHome ? userMatch.homeId : userMatch.awayId;
        metrics.userScorers.forEach(pid => { if (s.players[pid]) { s.players[pid].seasonGoals = (s.players[pid].seasonGoals || 0) + 1; this.addCompStat(s.players[pid], uComp, 'g', 1); } this.maybeAwardAssist(uCid, pid, uComp); });
      }
      if (userMatch && metrics.oppScorers) {
        const oCid = userMatch.isHome ? userMatch.awayId : userMatch.homeId;
        metrics.oppScorers.forEach(pid => { if (s.players[pid]) { s.players[pid].seasonGoals = (s.players[pid].seasonGoals || 0) + 1; this.addCompStat(s.players[pid], uComp, 'g', 1); } this.maybeAwardAssist(oCid, pid, uComp); });
      }

      if (slot.type === 'CUP') {
        this.resolveCupRound(slot.cupPhase, userMatch, userGoals, oppGoals, winnerId, extraNote, preSimMap);
      } else if (slot.type === 'EURO_Q') {
        const cl = s.euro.cl, uefa = s.euro.uefa;
        if (slot.comp === 'CL_Q2') { this.resolveQualifyingMatches(cl.q2, userMatch, 'CL', 'Q2', userGoals, oppGoals, winnerId, extraNote, preSimMap, 0.35); FGM.EuroCups.advanceClIfNeeded(cl, s); }
        else if (slot.comp === 'UEFA_Q') { this.resolveQualifyingMatches(uefa.q, userMatch, 'UEFA', 'Q', userGoals, oppGoals, winnerId, extraNote, preSimMap, 0.25); FGM.EuroCups.advanceUefaIfNeeded(uefa, cl, s); }
        else if (slot.comp === 'CL_Q3') {
          this.resolveQualifyingMatches(cl.q3, userMatch, 'CL', 'Q3', userGoals, oppGoals, winnerId, extraNote, preSimMap, 0.8);
          FGM.EuroCups.advanceClIfNeeded(cl, s); FGM.EuroCups.tryBuildUefaR1(cl, uefa, s);
          (cl.directGroup || []).forEach(cid => {
            const dc = s.clubs[cid];
            if (dc && !dc.isTempEuro) { dc.budget = +(dc.budget + 3.5).toFixed(2); if (dc.id === s.userClubId) s.financeLog.unshift({ week: s.week, season: s.season, text: FGM.L('finClGroupBonus'), amount: +3.5 }); }
          });
        }
      } else if (slot.type === 'LEAGUE_EXTRA') {
        const roundMatches = s.leagueSchedules[slot.leagueId]?.[slot.leagueRound] || [];
        roundMatches.forEach(([a, b]) => {
          if (userMatch && slot.leagueId === userMatch.leagueId && (a === s.userClubId || b === s.userClubId)) {
            const sA = a === s.userClubId ? userGoals : oppGoals, sB = b === s.userClubId ? userGoals : oppGoals;
            this.recordLeagueResult(slot.leagueId, a, b, sA, sB, false, slot.leagueRound);
            this.awardUserLeagueMatchFinance(slot.leagueId, a, b, sA, sB);
          } else {
            const res = preSimMap[`${a}_${b}`] || this.simSingleMatch(a, b, false);
            this.recordLeagueResult(slot.leagueId, a, b, res.sA, res.sB, true, slot.leagueRound);
          }
        });
        this.updateBoardConfidenceAfterLeagueRound();
      } else if (slot.type === 'LEAGUE') {
        const rMap = slot.roundsByLeague || {};
        Object.keys(rMap).forEach(lid => {
          const lr = rMap[lid], roundMatches = s.leagueSchedules[lid]?.[lr];
          if (!roundMatches) return;
          roundMatches.forEach(([a, b]) => {
            if (userMatch && lid === userMatch.leagueId && (a === s.userClubId || b === s.userClubId)) {
              const sA = a === s.userClubId ? userGoals : oppGoals, sB = b === s.userClubId ? userGoals : oppGoals;
              this.recordLeagueResult(lid, a, b, sA, sB, false, lr);
              this.awardUserLeagueMatchFinance(lid, a, b, sA, sB);
            } else {
              const res = preSimMap[`${a}_${b}`] || this.simSingleMatch(a, b, false);
              this.recordLeagueResult(lid, a, b, res.sA, res.sB, true, lr);
            }
          });
        });
        (slot.silentExtraRounds || []).forEach(ex => {
          (s.leagueSchedules[ex.leagueId]?.[ex.leagueRound] || []).forEach(([a, b]) => {
            const res = this.simSingleMatch(a, b, false);
            this.recordLeagueResult(ex.leagueId, a, b, res.sA, res.sB, true, ex.leagueRound);
          });
        });
        this.updateBoardConfidenceAfterLeagueRound();
      } else if (slot.type === 'EURO') {
        if (slot.cl) this.resolveClRound(userMatch, userGoals, oppGoals, winnerId, extraNote, preSimMap);
        if (slot.uefa) this.resolveUefaRound(userMatch, userGoals, oppGoals, winnerId, extraNote);
      }

      if (userMatch && metrics.userYellowIds && metrics.userYellowIds.length) {
        const uClub = s.clubs[userMatch.isHome ? userMatch.homeId : userMatch.awayId];
        metrics.userYellowIds.forEach(pid => {
          if (s.players[pid]) this.awardPlayerCard(s.players[pid], false, uComp, uClub);
        });
      }
      if (metrics.bannedPlayerIds && metrics.bannedPlayerIds.length) {
        metrics.bannedPlayerIds.forEach(pid => {
          const pl = s.players[pid];
          if (pl) {
            pl.seasonReds = (pl.seasonReds || 0) + 1;
            this.addCompStat(pl, uComp, 'rc', 1);
            pl.banMatches = (pl.banMatches || 0) + 1;
          }
        });
      }
      if (userMatch && metrics.oppYellowIds && metrics.oppYellowIds.length) {
        const oClub = s.clubs[userMatch.isHome ? userMatch.awayId : userMatch.homeId];
        metrics.oppYellowIds.forEach(pid => {
          if (s.players[pid]) this.awardPlayerCard(s.players[pid], false, uComp, oClub);
        });
      }
      if (metrics.oppBannedPlayerIds && metrics.oppBannedPlayerIds.length) {
        metrics.oppBannedPlayerIds.forEach(pid => {
          const pl = s.players[pid];
          if (pl) {
            pl.seasonReds = (pl.seasonReds || 0) + 1;
            this.addCompStat(pl, uComp, 'rc', 1);
            pl.banMatches = (pl.banMatches || 0) + 1;
          }
        });
      }
      this._skipCardsForClubId = null;

      this.applyWeeklyFitnessRecovery(slot);
      this.advanceCalendarInjuries(slot);
      this.checkMidseasonWageRaises();
      Object.values(s.clubs).forEach(c => {
        if (!c.isTempEuro && c.id !== s.userClubId) FGM.Rating.autoPickXI(c, s.players);
      });
      this._playedThisSlot = null;
      this._justInjuredThisSlot = null;

      FGM.Transfer.runAiTransfers(s);
      s.week++;
      s.news = (s.news || []).filter(n => n.season === s.season && (s.week - n.week) <= 4);
      if (s.financeLog && s.financeLog.length > 60) s.financeLog.length = 60;

      if (!FGM.Transfer.isWindowOpen(s)) {
        Object.values(s.players).forEach(pl => { if (pl.listedFor) pl.listedFor = null; });
        if (s.incomingOffers && s.incomingOffers.length) {
          const droppedCount = s.incomingOffers.length;
          s.incomingOffers = [];
          FGM.Transfer.addNews(s, 'TRANSFER', FGM.L('newsWinClosed', { n: droppedCount }));
          FGM.Utils.showToast(FGM.L('toastWinClosedTitle'), FGM.L('toastWinClosedSub', { n: droppedCount }));
        }
      }

      if (s.week > s.calendar.length) s.seasonFinished = true;
      else this.processWindowWagesIfNeeded();
      this.save();
    },

    resolveClRound(userMatch, uG, oG, winnerId, note, preSimMap) {
      const s = this.state, cl = s.euro.cl;
      if (cl.phase === 'GROUP') {
        Object.keys(cl.fixtures).forEach(gKey => {
          cl.fixtures[gKey][cl.round].forEach(([a, b]) => {
            let sA, sB;
            if (userMatch && userMatch.comp === 'CL' && (a === s.userClubId || b === s.userClubId)) {
              sA = a === s.userClubId ? uG : oG; sB = b === s.userClubId ? uG : oG;
              FGM.EuroCups.recordClGroupMatch(cl, gKey, a, b, sA, sB, s);
              this.recordClubMatchStats(a, sA, sB, false, 'CL'); this.recordClubMatchStats(b, sB, sA, false, 'CL');
              if (winnerId === s.userClubId) {
                s.clubs[s.userClubId].budget = +(s.clubs[s.userClubId].budget + 0.45).toFixed(2);
                s.financeLog.unshift({ week: s.week, season: s.season, text: FGM.L('finClGroupWin'), amount: +0.45 });
              }
            } else {
              const res = preSimMap[`${a}_${b}`] || this.simSingleMatch(a, b, false);
              sA = res.sA; sB = res.sB;
              FGM.EuroCups.recordClGroupMatch(cl, gKey, a, b, sA, sB, s);
              this.recordClubMatchStats(a, sA, sB, true, 'CL'); this.recordClubMatchStats(b, sB, sA, true, 'CL');
            }
            if (sA !== sB) {
              const winC = s.clubs[sA > sB ? a : b], losC = s.clubs[sA > sB ? b : a];
              if (winC && losC && (losC.reputation - winC.reputation) >= 10) {
                losC.reputation = clamp((losC.reputation || 65) - 1, 40, 97); winC.reputation = clamp((winC.reputation || 65) + 1, 40, 97);
              }
            }
          });
        });
        cl.round++;
        if (cl.round >= 6) {
          Object.values(cl.groups).forEach(rows => {
            rows.forEach((r, idx) => {
              const c = s.clubs[r.clubId]; if (!c) return;
              if (idx < 2) c.reputation = clamp((c.reputation || 65) + 1, 40, 97);
              else if ((c.reputation || 65) >= 78) c.reputation = clamp(c.reputation - (idx === 3 ? 3 : 2), 40, 97);
            });
          });
        }
      } else {
        const phase = cl.phase, arr = phase === 'R16' ? cl.r16 : (phase === 'QF' ? cl.qf : (phase === 'SF' ? cl.sf : (phase === 'FINAL' && cl.final ? [cl.final] : [])));
        arr.forEach(m => {
          if (userMatch && userMatch.comp === 'CL' && (m.a === s.userClubId || m.b === s.userClubId)) {
            m.sA = m.a === s.userClubId ? uG : oG; m.sB = m.b === s.userClubId ? uG : oG; m.winner = winnerId; m.note = note;
            this.recordClubMatchStats(m.a, m.sA, m.sB, false, 'CL'); this.recordClubMatchStats(m.b, m.sB, m.sA, false, 'CL');
            if (winnerId === s.userClubId) {
              s.clubs[s.userClubId].budget = +(s.clubs[s.userClubId].budget + 0.65).toFixed(2);
              s.financeLog.unshift({ week: s.week, season: s.season, text: FGM.L('finClKoWin'), amount: +0.65 });
            }
          } else {
            const res = this.simSingleMatch(m.a, m.b, true); m.sA = res.sA; m.sB = res.sB; m.winner = res.winnerId; m.note = res.note;
            this.recordClubMatchStats(m.a, m.sA, m.sB, true, 'CL'); this.recordClubMatchStats(m.b, m.sB, m.sA, true, 'CL');
          }
          this.awardKnockoutOutcome(m, 'CL', phase, false);
        });
      }
      FGM.EuroCups.advanceClIfNeeded(cl, s);
      FGM.EuroCups.tryBuildUefaR32(cl, s.euro.uefa, s);
    },

    resolveUefaRound(userMatch, uG, oG, winnerId, note) {
      const s = this.state, uefa = s.euro.uefa, phase = uefa.phase;
      const arr = phase === 'R1' ? uefa.r1 : (phase === 'R2' ? uefa.r2 : (phase === 'R32' ? uefa.r32 : (phase === 'R16' ? uefa.r16 : (phase === 'QF' ? uefa.qf : (phase === 'SF' ? uefa.sf : (phase === 'FINAL' && uefa.final ? [uefa.final] : []))))));
      arr.forEach(m => {
        if (userMatch && userMatch.comp === 'UEFA' && (m.a === s.userClubId || m.b === s.userClubId)) {
          m.sA = m.a === s.userClubId ? uG : oG; m.sB = m.b === s.userClubId ? uG : oG; m.winner = winnerId; m.note = note;
          this.recordClubMatchStats(m.a, m.sA, m.sB, false, 'UEFA'); this.recordClubMatchStats(m.b, m.sB, m.sA, false, 'UEFA');
          if (winnerId === s.userClubId) {
            s.clubs[s.userClubId].budget = +(s.clubs[s.userClubId].budget + 0.40).toFixed(2);
            s.financeLog.unshift({ week: s.week, season: s.season, text: FGM.L('finUefaWin'), amount: +0.40 });
          }
        } else {
          const res = this.simSingleMatch(m.a, m.b, true); m.sA = res.sA; m.sB = res.sB; m.winner = res.winnerId; m.note = res.note;
          this.recordClubMatchStats(m.a, m.sA, m.sB, true, 'UEFA'); this.recordClubMatchStats(m.b, m.sB, m.sA, true, 'UEFA');
        }
        this.awardKnockoutOutcome(m, 'UEFA', phase, false);
      });
      FGM.EuroCups.advanceUefaIfNeeded(uefa, s.euro.cl, s);
    },

    quickSimWeek() {
      const um = this.getUserNextMatch();
      if (!um) { this.completeWeek(null, 0, 0, null, '', {}, {}); return { skipped: true }; }
      const prep = this.prepareConcurrentMatches(um);
      const res = this.simSingleMatch(um.homeId, um.awayId, um.knockout);
      const uG = um.isHome ? res.sA : res.sB, oG = um.isHome ? res.sB : res.sA;
      const userScorers = [], oppScorers = [];
      for (let i = 0; i < uG; i++) { const sc = FGM.Rating.pickGoalScorer(this.state.clubs[um.isHome ? um.homeId : um.awayId], this.state.players); if (sc) userScorers.push(sc.id); }
      for (let i = 0; i < oG; i++) { const sc = FGM.Rating.pickGoalScorer(this.state.clubs[um.isHome ? um.awayId : um.homeId], this.state.players); if (sc) oppScorers.push(sc.id); }
      this.completeWeek(um, uG, oG, res.winnerId, res.note, { userScorers, oppScorers }, prep.preSimMap);
      return { userMatch: um, uG, oG, winnerId: res.winnerId, note: res.note };
    },

    finalizeSeasonAndAdvance() {
      const s = this.state;
      const uc = this.getUserClub();
      const prevChampions = { cl: s.euro?.cl?.championId || null, uefa: s.euro?.uefa?.championId || null };
      const report = {
        userLeagueName: '', userLeagueWinner: null, userCupName: '', userCupWinner: null,
        season: s.season, yearLabel: s.yearLabel, leagueWinners: [], promotions: [],
        relegations: [], clWinner: s.euro.cl.championId, uefaWinner: s.euro.uefa.championId,
        userProgressed: [], retiredCount: 0, regensSpawned: [], bosmanMoves: [], expiredToFree: [],
        boardOutcome: '', sacked: false
      };
      const prevStandings = {}, clubRankRatio = {}, prevCupResults = {};

      Object.keys(s.domesticCups || {}).forEach(cid => {
        const cup = s.domesticCups[cid];
        if (cid === uc?.countryId && cup) { report.userCupName = cup.name; report.userCupWinner = cup.championId; }
        if (cup && cup.championId) prevCupResults[cid] = { winnerId: cup.championId, runnerUpId: cup.runnerUpId };
      });

      let userFinalRank = 1;
      FGM.Registry.getAllLeagues().forEach(l => {
        const tbl = s.leagueTables[l.id]; if (!tbl || !tbl.length) return;
        if (l.id === uc?.leagueId) { report.userLeagueName = FGM.T(l.name); report.userLeagueWinner = tbl[0].clubId; }
        prevStandings[l.id] = deepClone(tbl);
        report.leagueWinners.push({ leagueName: FGM.T(l.name), clubId: tbl[0].clubId });

        const rankMult = FGM.EuroCups.getCountryEconMult(l.countryId, s), tierMult = l.tier === 1 ? 1.0 : (l.tier === 2 ? 0.30 : (l.tier === 3 ? 0.14 : 0.07));
        const countryRank = FGM.EuroCups.getCountryRank(l.countryId, s);
        const q = l.tier === 1 ? FGM.EuroCups.getCountryQuota(countryRank) : { clDirect: 0, clQ3: 0, clQ2: 0, uefaR1: 0, uefaQ: 0 };
        const clSpots = q.clDirect + q.clQ3 + q.clQ2, euroSpots = clSpots + q.uefaR1 + q.uefaQ;

        tbl.forEach((row, idx) => {
          clubRankRatio[row.clubId] = idx / Math.max(1, tbl.length - 1);
          const club = s.clubs[row.clubId];
          const posFactor = Math.max(0.20, 1.80 * Math.pow(1 - idx / Math.max(1, tbl.length - 1), 1.8));
          let prize = +(3.5 * rankMult * tierMult * posFactor).toFixed(2), euroBonus = 0;

          if (idx === 0) {
            prize = +(prize + (l.tier === 1 ? 2.0 : 0.7) * rankMult).toFixed(2);
            club.reputation = clamp((club.reputation || 65) + (l.tier === 1 && countryRank <= 5 ? 3 : 2), 40, 97);
            (club.roster || []).forEach(pid => { if (s.players[pid]) s.players[pid].trophyBoost = clamp((s.players[pid].trophyBoost || 0) + 0.08, 0, 0.35); });
          } else if (l.tier === 1 && idx <= 2 && (club.reputation || 65) < (l.reputation || 75)) {
            club.reputation = clamp((club.reputation || 65) + 1, 40, 97);
          }
          if (l.tier === 1) {
            if (idx < clSpots) euroBonus = +(1.5 * rankMult).toFixed(2);
            else if (idx < euroSpots) euroBonus = +(0.7 * rankMult).toFixed(2);
          }
          club.budget = +(club.budget + prize + euroBonus).toFixed(2);
          if (club.id === s.userClubId) {
            userFinalRank = idx + 1;
            s.financeLog.unshift({ week: s.week, season: s.season, text: FGM.L('finLeaguePrize', { rank: idx + 1 }), amount: +prize });
            if (euroBonus > 0) s.financeLog.unshift({ week: s.week, season: s.season, text: FGM.L('finEuroTicket'), amount: +euroBonus });
          }
        });
      });

      s.euroHistory.unshift({ season: s.season, yearLabel: s.yearLabel, cl: s.euro.cl.championId, uefa: s.euro.uefa.championId });
      const allLeagueWinners = {};
      FGM.Registry.getAllLeagues().forEach(l => { const t = s.leagueTables[l.id]; if (t && t.length) allLeagueWinners[l.id] = t[0].clubId; });
      const uTopSc = uc ? FGM.Rating.getClubPlayers(uc, s.players).slice().sort((a, b) => (b.seasonGoals || 0) - (a.seasonGoals || 0))[0] : null;
      s.leagueHistory = s.leagueHistory || [];
      s.leagueHistory.unshift({
        season: s.season, yearLabel: s.yearLabel,
        userClubId: uc?.id || s.userClubId, userClubName: uc?.name || '',
        userLeagueId: uc?.leagueId || '', userLeagueName: report.userLeagueName,
        userRank: userFinalRank,
        userPts: (s.leagueTables[uc?.leagueId] || []).find(r => r.clubId === uc?.id)?.pts || 0,
        userLeagueWinner: report.userLeagueWinner,
        userCupName: report.userCupName, userCupWinner: report.userCupWinner,
        clWinner: s.euro.cl.championId, uefaWinner: s.euro.uefa.championId,
        topScorer: uTopSc && uTopSc.seasonGoals > 0 ? { name: uTopSc.name, g: uTopSc.seasonGoals, a: uTopSc.seasonAssists || 0 } : null,
        leagueWinners: allLeagueWinners
      });

      FGM.Registry.getCountries().forEach(c => {
        const tiers = FGM.Registry.getLeaguesByCountry(c.id);
        for (let i = 0; i < tiers.length - 1; i++) {
          const upper = tiers[i], lower = tiers[i + 1];
          const tblUp = s.leagueTables[upper.id], tblLow = s.leagueTables[lower.id];
          if (!tblUp || !tblLow || !tblUp.length || !tblLow.length) continue;
          const nSwap = Math.min(upper.relegationCount || 3, lower.promotionCount || 3, tblUp.length, tblLow.length);
          if (nSwap <= 0) continue;
          const down = tblUp.slice(-nSwap).map(r => r.clubId), up = tblLow.slice(0, nSwap).map(r => r.clubId);
          s.leagueClubIds[upper.id] = s.leagueClubIds[upper.id].filter(id => !down.includes(id)).concat(up);
          s.leagueClubIds[lower.id] = s.leagueClubIds[lower.id].filter(id => !up.includes(id)).concat(down);
          down.forEach(cid => {
            const cl = s.clubs[cid]; cl.leagueId = lower.id;
            const r = cl.reputation || 65, drop = r >= 80 ? 8 : (r >= 73 ? 5 : (r >= 66 ? 3 : 2));
            cl.reputation = clamp(r - drop, 40, 97); report.relegations.push(cid);
          });
          up.forEach(cid => {
            const cl = s.clubs[cid]; cl.leagueId = upper.id;
            const r = cl.reputation || 60, boost = r < 65 ? 4 : (r < 72 ? 3 : 2);
            cl.reputation = clamp(r + boost, 40, 97);
            const tierPromoMult = upper.tier === 1 ? 1.6 : (upper.tier === 2 ? 0.65 : 0.30);
            const promoBonus = +(tierPromoMult * FGM.EuroCups.getCountryEconMult(cl.countryId, s)).toFixed(2);
            cl.budget = +(cl.budget + promoBonus).toFixed(2);
            if (cl.id === s.userClubId) s.financeLog.unshift({ week: s.week, season: s.season, text: FGM.L('finPromoBonus'), amount: +promoBonus });
            report.promotions.push(cid);
          });
        }
      });

      const b = s.board;
      if (uc && b) {
        const wasRel = report.relegations.includes(uc.id);
        if (userFinalRank <= b.targetRank) {
          const bBonus = +(1.2 * FGM.EuroCups.getCountryEconMult(uc.countryId, s)).toFixed(2);
          uc.budget = +(uc.budget + bBonus).toFixed(2); uc.reputation = clamp((uc.reputation || 65) + 1, 40, 97);
          s.financeLog.unshift({ week: s.week, season: s.season, text: FGM.L('finBoardBonus'), amount: +bBonus });
          report.boardOutcome = FGM.L('boardOutMet', { rank: userFinalRank, bonus: FGM.Utils.fmtMoney(bBonus) });
        } else if (userFinalRank <= b.maxSafeRank && !wasRel) {
          report.boardOutcome = FGM.L('boardOutSafe', { rank: userFinalRank });
        } else {
          report.sacked = wasRel || userFinalRank > b.maxSafeRank + 3 || b.confidence <= 25;
          report.boardOutcome = report.sacked
            ? FGM.L('boardOutSacked', { rank: userFinalRank })
            : FGM.L('boardOutWarn', { rank: userFinalRank });
        }
      }

      Object.values(s.players).forEach(p => {
        if (p.loanFromClubId && s.clubs[p.loanFromClubId]) {
          const curClub = s.clubs[p.clubId], parent = s.clubs[p.loanFromClubId];
          if (curClub) { curClub.roster = curClub.roster.filter(id => id !== p.id); curClub.lineup = (curClub.lineup || []).filter(id => id !== p.id); }
          parent.roster.push(p.id); p.clubId = parent.id; p.loanFromClubId = null; p.loanWagePct = null;
        }
      });

      const retiredPool = [];
      Object.values(s.players).forEach(p => {
        p.age += 1; p.injuredWeeks = 0; p.injuryType = ''; p.injurySeverity = ''; p.banMatches = 0;
        const oldOvr = p.ovr, g = p.seasonGoals || 0, a = p.seasonAssists || 0, cs = p.seasonCleanSheets || 0, apps = p.seasonApps || 0;

        if (!p.clubId) {
          let decay = p.age >= 32 ? (1 + (Math.random() < 0.65 ? 1 : 0)) : (p.age >= 26 ? 1 : (Math.random() < 0.45 ? 1 : 0));
          p.ovr = clamp(p.ovr - decay, 42, 95); p.wage = FGM.Rating.calcPeriodWage(p);
          if (p.age >= 38 && Math.random() < 0.7) { s.freeAgents = s.freeAgents.filter(id => id !== p.id); delete s.players[p.id]; }
          return;
        }

        const strongPerf = (p.pos === 'FV' && g >= 10) || (p.pos === 'OS' && (g + a * 1.5) >= 10) || (p.pos === 'DEF' && (g + a) >= 4) || (p.pos === 'KL' && cs >= 11);
        const elitePerf = g >= 18 || a >= 10 || (p.pos === 'KL' && cs >= 17);
        const rankRatio = clubRankRatio[p.clubId] !== undefined ? clubRankRatio[p.clubId] : 0.5;

        if ((p.isRegen || p.isAcademy) && p.regenSeasonsLeft > 0) {
          const needed = Math.ceil((p.regenTargetOvr - p.ovr) / p.regenSeasonsLeft), perfBonus = (strongPerf || apps >= 18) ? 1 : 0;
          p.ovr = clamp(p.ovr + Math.max(1, needed + perfBonus), 45, Math.max(p.regenTargetOvr, p.ovr));
          p.regenSeasonsLeft--; if (p.regenSeasonsLeft === 0 && p.ovr < p.regenTargetOvr) p.ovr = p.regenTargetOvr;
        } else if (p.age <= 27) {
          let delta = Math.random() < (p.age <= 23 ? 0.72 : 0.42) ? 1 : 0;
          if (rankRatio <= 0.3) delta += 1; if (strongPerf || apps >= 22) delta += 1; if (elitePerf) delta += 1;
          if (rankRatio >= 0.78 && apps < 6 && !strongPerf && Math.random() < 0.35) delta -= 1;
          p.ovr = clamp(p.ovr + delta, 48, 95); if (p.ovr > (p.peakOvr || 0)) p.peakOvr = p.ovr;
        } else if (p.age <= 31) {
          if (elitePerf) p.ovr = clamp(p.ovr + 1, 48, 95);
          else if (strongPerf && Math.random() < 0.45) p.ovr = clamp(p.ovr + 1, 48, 95);
          else if (rankRatio >= 0.8 && apps < 8 && Math.random() < 0.35) p.ovr = clamp(p.ovr - 1, 48, 95);
        } else {
          const isGk = p.pos === 'KL';
          let drop = 0;
          if (isGk) {
            drop = p.age >= 37 ? (2 + Math.floor(Math.random() * 2)) : (p.age >= 35 ? (1 + (Math.random() < 0.5 ? 1 : 0)) : (Math.random() < 0.45 ? 1 : 0));
          } else {
            drop = p.age >= 35 ? (2 + Math.floor(Math.random() * 2)) : (p.age >= 33 ? (1 + (Math.random() < 0.75 ? 1 : 0)) : (Math.random() < 0.80 ? 1 : 0));
          }
          if (rankRatio >= 0.75) drop += 1;
          if ((strongPerf || apps >= 24) && drop >= 2) drop -= 1;
          p.ovr = clamp(p.ovr - drop, 45, 95);
        }

        if (p.clubId === s.userClubId) {
          report.userProgressed.push({ name: p.name, pos: p.pos, oldOvr, newOvr: p.ovr, delta: p.ovr - oldOvr, age: p.age });
          if (!p.loanFromClubId && !p.retiringEndOfSeason && !p.wantsTransfer && (p.ovr - oldOvr) >= 5) {
            const expW = FGM.Rating.getExpectedWage(p);
            if (expW > (p.wage || 0.02) * 1.15) {
              p.wantsRaise = true; p.raiseWeeks = 0;
              FGM.Transfer.addNews(s, 'INTEREST', FGM.L('newsDevRaise', { player: p.name, delta: p.ovr - oldOvr }), [p.id]);
            }
          }
        }
        if (p.retiringEndOfSeason && !s.clubs[p.clubId]?.isTempEuro) { retiredPool.push(p); return; }

        p.contractYears = (p.contractYears || 1) - 1;
        if (p.contractYears <= 0 && !s.clubs[p.clubId]?.isTempEuro) {
          if (p.preContractClubId && s.clubs[p.preContractClubId]) {
            const oldClub = s.clubs[p.clubId], newClub = s.clubs[p.preContractClubId];
            if (oldClub) { oldClub.roster = oldClub.roster.filter(id => id !== p.id); oldClub.lineup = (oldClub.lineup || []).filter(id => id !== p.id); }
            newClub.roster.push(p.id); p.clubId = newClub.id;
            p.contractYears = p.preContractYears || 3; p.wage = p.preContractWage || FGM.Rating.calcPeriodWage(p);
            p.preContractClubId = null; p.preContractYears = 0; p.preContractWage = 0;
            if (newClub.id === s.userClubId && s.watchlist) s.watchlist = s.watchlist.filter(id => id !== p.id);
            report.bosmanMoves.push({ name: p.name, to: newClub.name });
          } else if (p.clubId !== s.userClubId) {
            const club = s.clubs[p.clubId], mustKeep = club && club.roster.length <= FGM.Transfer.MIN_SQUAD;
            const inXI = club && (club.lineup || []).includes(p.id), clubRep = club ? (club.reputation || 65) : 65;
            const unhappyUnused = !inXI && apps < 6 && p.age >= 22;
            const unhappyUnderach = rankRatio >= 0.72 && p.ovr >= clubRep + 3;
            const clubDump = !inXI && ((club.budget < 0 && p.wage >= 0.12) || (p.ovr < clubRep - 12 && p.age >= 26));
            let leaveChance = 0;
            if (!mustKeep) {
              if (unhappyUnused) leaveChance = 0.40; else if (unhappyUnderach) leaveChance = 0.50; else if (clubDump) leaveChance = 0.45;
            }
            if (leaveChance > 0 && Math.random() < leaveChance) {
              club.roster = club.roster.filter(id => id !== p.id); club.lineup = (club.lineup || []).filter(id => id !== p.id);
              p.clubId = null; p.contractYears = 0; s.freeAgents.push(p.id); report.expiredToFree.push(p.name);
              if (p.ovr >= 75) {
                const why = unhappyUnderach ? FGM.L('whyCompClub') : (unhappyUnused ? FGM.L('whyLowApps') : FGM.L('whyNoDeal'));
                FGM.Transfer.addNews(s, 'TRANSFER', FGM.L('newsExpiredFree', { player: p.name, ovr: p.ovr, why, club: club.name }), [p.id]);
              }
            } else {
              p.contractYears = FGM.Rating.getContractPreference(p).idealYears; p.wage = FGM.Rating.calcPeriodWage(p);
            }
          } else {
            const uClub = s.clubs[p.clubId];
            uClub.roster = uClub.roster.filter(id => id !== p.id); uClub.lineup = (uClub.lineup || []).filter(id => id !== p.id);
            p.clubId = null; p.contractYears = 0; s.freeAgents.push(p.id); report.expiredToFree.push(p.name);
          }
        }
      });

      const activeClubList = Object.values(s.clubs).filter(c => !c.isTempEuro);
      retiredPool.forEach(oldP => {
        const oldClub = s.clubs[oldP.clubId];
        if (oldClub) { oldClub.roster = oldClub.roster.filter(id => id !== oldP.id); oldClub.lineup = (oldClub.lineup || []).filter(id => id !== oldP.id); }
        delete s.players[oldP.id]; report.retiredCount++;
        const needy = activeClubList.filter(c => c.roster.length < FGM.Transfer.MIN_SQUAD);
        const targetClub = needy.length ? needy[Math.floor(Math.random() * needy.length)] : activeClubList[Math.floor(Math.random() * activeClubList.length)];
        const targetOvr = Math.max(66, oldP.peakOvr || oldP.ovr), startOvr = clamp(targetOvr - 16, 54, 68), regenId = FGM.Utils.uid('reg');
        const regen = { id: regenId, name: oldP.name, pos: oldP.pos, age: 17, ovr: startOvr, peakOvr: targetOvr, clubId: targetClub.id, loanFromClubId: null, injuredWeeks: 0, injuryType: '', injurySeverity: '', banMatches: 0, seasonGoals: 0, seasonAssists: 0, seasonCleanSheets: 0, seasonApps: 0, prevSeasonApps: 0, seasonYellows: 0, seasonReds: 0, leagueYellowAccum: 0, contractYears: 4, retiringEndOfSeason: false, negotiateLockUntilWeek: 0, wageDemandMult: 1.0, preContractClubId: null, isRegen: true, regenTargetOvr: targetOvr, regenSeasonsLeft: 5 };
        regen.wage = FGM.Rating.calcPeriodWage(regen); s.players[regenId] = regen; targetClub.roster.push(regenId);
        report.regensSpawned.push({ name: regen.name, pos: regen.pos, ovr: regen.ovr, targetOvr, clubName: targetClub.name, clubId: targetClub.id });
      });

      activeClubList.forEach(c => {
        while (c.roster.length < FGM.Transfer.MIN_SQUAD) {
          const aid = FGM.Utils.uid('acad'), pos = ['KL', 'DEF', 'OS', 'FV'][c.roster.length % 4];
          const ap = { id: aid, name: `${FGM.L('acadWord')} #${c.roster.length + 1}`, pos, age: 18, ovr: 58, peakOvr: 70, clubId: c.id, injuredWeeks: 0, injuryType: '', injurySeverity: '', banMatches: 0, seasonGoals: 0, seasonAssists: 0, seasonCleanSheets: 0, seasonApps: 0, seasonYellows: 0, seasonReds: 0, leagueYellowAccum: 0, contractYears: 3, retiringEndOfSeason: false, negotiateLockUntilWeek: 0, wageDemandMult: 1.0, preContractClubId: null, isRegen: false, regenTargetOvr: 0, regenSeasonsLeft: 0 };
          ap.wage = FGM.Rating.calcPeriodWage(ap); s.players[aid] = ap; c.roster.push(aid);
        }
        FGM.Rating.autoPickXI(c, s.players);
      });

      s.season += 1; const startYr = 2000 + s.season; s.yearLabel = `${startYr}–${startYr + 1}`;
      FGM.EuroCups.rolloverUefaRanking(s);
      this.setupSeasonData(prevStandings, false, prevCupResults, prevChampions); this.save();
      return report;
    }
  };
})(window.FGM);