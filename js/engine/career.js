window.FGM = window.FGM || {};

(function (FGM) {
  const { clamp, shuffle, deepClone } = FGM.Utils;
  const SAVE_KEY = 'fgm2002_career_v2';
  const IDB_NAME = 'fgm2002_db';
  const IDB_STORE = 'saves';

  function idbWriteSave(key, jsonStr) {
    return new Promise((resolve) => {
      try {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains(IDB_STORE)) {
            req.result.createObjectStore(IDB_STORE);
          }
        };
        req.onsuccess = () => {
          const db = req.result;
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).put(jsonStr, key);
          tx.oncomplete = () => { db.close(); resolve(true); };
          tx.onerror = () => { db.close(); resolve(false); };
        };
        req.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  }

  function idbReadSave(key) {
    return new Promise((resolve) => {
      try {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains(IDB_STORE)) {
            req.result.createObjectStore(IDB_STORE);
          }
        };
        req.onsuccess = () => {
          const db = req.result;
          const tx = db.transaction(IDB_STORE, 'readonly');
          const getReq = tx.objectStore(IDB_STORE).get(key);
          getReq.onsuccess = () => { db.close(); resolve(getReq.result || null); };
          getReq.onerror = () => { db.close(); resolve(null); };
        };
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  const ISO_TO_NAT_IDS = {
    TUR: [192], ENG: [60], ESP: [171], ITA: [94], GER: [73], FRA: [69],
    NED: [83], POR: [149], BEL: [19], SCO: [160], RUS: [154], UKR: [200],
    GRE: [75], AUT: [12], SUI: [180], DEN: [52], SWE: [179], NOR: [138],
    POL: [148], CZE: [50], CRO: [47], SRB: [209], ROU: [153], BUL: [30],
    HUN: [86], BRA: [27], ARG: [8], URU: [201], COL: [43], CHI: [41],
    MEX: [121], USA: [196], JPN: [97], KOR: [170], IRL: [92], NIR: [128], WAL: [207],
    SVK: [165], SVN: [166], BIH: [25], MKD: [65], ALB: [1], FIN: [68], ISL: [87],
    MAR: [125], NGA: [136], CMR: [35], SEN: [161], GHA: [74], CIV: [95], EGY: [58], TUN: [191], ALG: [2], RSA: [169]
  };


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
    out._pv = 2;
    delete out._onNationalDuty;
    Object.keys(st.clubs).forEach(cid => {
      const cl = Object.assign({}, st.clubs[cid]);
      delete cl.kit1; delete cl.kit2; delete cl.pattern; delete cl.stadium;
      cClubs[cid] = cl;
    });
    out.clubs = cClubs;
    Object.keys(st.players).forEach(pid => {
      const p = st.players[pid];
      if (!p || p.isNatOnly) return; // Sadece milli takım için üretilen geçici yerel havuz save dosyasını şişirmez
      const ex = {};
      if (p.peakOvr && p.peakOvr !== p.ovr) ex.po = p.peakOvr;
      if (p.loanFromClubId) ex.lf = p.loanFromClubId;
      if (p.loanWagePct !== undefined && p.loanWagePct !== null && p.loanWagePct !== 100) ex.lw = p.loanWagePct;
      if (p.injuredWeeks) {
        ex.iw = p.injuredWeeks;
        if (p.injuredDays) ex.id = p.injuredDays;
        if (p.injuryType) ex.it = p.injuryType;
        if (p.injurySeverity) ex.is = p.injurySeverity;
      }
      if (p.bans && Object.values(p.bans).some(v => v > 0)) ex.bn = p.bans;
      if (p.yellowAccum && Object.values(p.yellowAccum).some(v => v > 0)) ex.ya = p.yellowAccum;
      if (p.seasonGoals) ex.sg = p.seasonGoals;
      if (p.seasonAssists) ex.sa = p.seasonAssists;
      if (p.seasonCleanSheets) ex.sc = p.seasonCleanSheets;
      if (p.seasonApps) ex.sp = p.seasonApps;
      if (p.seasonYellows) ex.sy = p.seasonYellows;
      if (p.seasonReds) ex.sr = p.seasonReds;
      if (p.leagueYellowAccum) ex.ly = p.leagueYellowAccum;
      if (p.compStats && Object.keys(p.compStats).length) ex.cs = p.compStats;
      if (p.trophyBoost) ex.tb = p.trophyBoost;
      if (p.prevSeasonApps !== undefined && p.prevSeasonApps !== 15) ex.pa = p.prevSeasonApps;
      if (p.retiringEndOfSeason) ex.rt = 1;
      if (p.negotiateLockUntilWeek) ex.nl = p.negotiateLockUntilWeek;
      if (p.wageDemandMult && p.wageDemandMult !== 1) ex.wm = p.wageDemandMult;
      if (p.preContractClubId) { ex.pc = p.preContractClubId; ex.py = p.preContractYears; ex.pw = p.preContractWage; }
      if (p.isRegen) { ex.rg = 1; ex.rto = p.regenTargetOvr; ex.rsl = p.regenSeasonsLeft; }
      if (p.isAcademy) { ex.ac = 1; ex.rto = p.regenTargetOvr; ex.rsl = p.regenSeasonsLeft; }
      if (p.isWildcard) ex.wc = 1;
      if (p.wantsTransfer) ex.wt = 1;
      if (p.renewFailCount) ex.rf = p.renewFailCount;
      if (p.listedFor) ex.ls = p.listedFor;
      if (p.negPending) ex.np = p.negPending;
      if (p.clubNegPending) ex.cnp = p.clubNegPending;
      if (p.clubNegAgreed) ex.cna = p.clubNegAgreed;
      if (p.fitness !== undefined && p.fitness < 100) ex.ft = Math.round(p.fitness);
      if (p.wantsRaise) { ex.wr = 1; ex.rw = p.raiseWeeks || 0; }
      if (p.pot && p.pot !== p.ovr) ex.pt = p.pot;
      if (p.initOvr && p.initOvr !== p.ovr) ex.io = p.initOvr;
      if (p.baseMarketVal) ex.bv = p.baseMarketVal;
      if (p.rep && p.rep !== 45) ex.rp = p.rep;
      if (p.worldRep && p.worldRep !== 40) ex.wrp = p.worldRep;
      if (p.extAwaySeasons) ex.exa = p.extAwaySeasons;
      if (p.status !== undefined && p.status !== 4) ex.st = p.status;
      if (p.secPen) ex.spn = p.secPen;
      if (p.unsettledRoleWeeks) ex.urw = p.unsettledRoleWeeks;
      if (p.nat && Number(p.nat) > 0) ex.nt = Number(p.nat);
      if (p.secNat && Number(p.secNat) > 0) ex.sn = Number(p.secNat);
      if (p.cmId && Number(p.cmId) > 0) ex.cid = Number(p.cmId);
      if (p.raiseResolvedSeason) ex.rrs = p.raiseResolvedSeason;
      if (p.loanReturnWindow === 'WINTER') ex.lrw = 1;
      if (p.freeSeasons) ex.fs = p.freeSeasons;
      if (p.basePot && p.basePot !== p.pot) ex.bp = p.basePot;
      if (p.seasonStartOvr && p.seasonStartOvr !== p.ovr) ex.so = p.seasonStartOvr;
      if (p.devXp) ex.dx = +p.devXp.toFixed(1);
      if (p.btCount) ex.btc = p.btCount;
      if (p.natCaps) ex.nc = p.natCaps;
      if (p.natGoals) ex.ng = p.natGoals;
      if (p.natAssists) ex.na = p.natAssists;
      if (p.natCleanSheets) ex.ncs = p.natCleanSheets;
      if (p.seasonNatApps) ex.sna = p.seasonNatApps;
      if (p.seasonNatGoals) ex.sng = p.seasonNatGoals;
      if (p.seasonNatAssists) ex.sna2 = p.seasonNatAssists;
      if (Array.isArray(p.history) && p.history.length) ex.hs = p.history;
      const arr = [p.name, p.pos, p.age, p.ovr, p.wage, p.contractYears || 0];
      if (Object.keys(ex).length) arr.push(ex);
      cPlayers[pid] = arr;
    });
    out.players = cPlayers;
    out.managers = st.managers || {};
    return out;
  }

  function hydrateLoadedState(st) {
    const euroMap = {};
    (FGM.Registry.getEuroPool() || []).forEach(e => { euroMap[e.id] = e; });
    const unpackedPlayers = {};
    Object.keys(st.players || {}).forEach(pid => {
      const rawP = st.players[pid];
      let p;
      if (Array.isArray(rawP)) {
        const ex = rawP[6] || {};
        p = {
          id: pid, name: rawP[0], pos: rawP[1], age: rawP[2], ovr: rawP[3], wage: rawP[4],
          contractYears: rawP[5] || 0, clubId: null,
          peakOvr: ex.po || rawP[3],
          pot: ex.pt || ex.po || rawP[3],
          initOvr: ex.io || rawP[3],
          baseMarketVal: ex.bv || 0,
          rep: ex.rp || 45,
          worldRep: ex.wrp || 40,
          loanFromClubId: ex.lf || null,
          loanWagePct: ex.lw !== undefined ? ex.lw : null,
          injuredWeeks: ex.iw || 0,
          injuredDays: ex.id !== undefined ? ex.id : ((ex.iw || 0) * 7),
          injuryType: ex.it || '',
          injurySeverity: ex.is || '',
          banMatches: ex.bm || 0,
          bans: ex.bn || (ex.bm ? { LEAGUE: ex.bm } : {}),
          yellowAccum: ex.ya || (ex.ly ? { LEAGUE: ex.ly } : {}),
          seasonGoals: ex.sg || 0, seasonAssists: ex.sa || 0, seasonCleanSheets: ex.sc || 0, seasonApps: ex.sp || 0,
          seasonYellows: ex.sy || 0, seasonReds: ex.sr || 0, leagueYellowAccum: ex.ly || 0,
          compStats: ex.cs || undefined, trophyBoost: ex.tb || 0,
          prevSeasonApps: ex.pa !== undefined ? ex.pa : 15,
          retiringEndOfSeason: !!ex.rt, negotiateLockUntilWeek: ex.nl || 0,
          wageDemandMult: ex.wm || 1.0,
          preContractClubId: ex.pc || null, preContractYears: ex.py || 0, preContractWage: ex.pw || 0,
          isRegen: !!ex.rg, isAcademy: !!ex.ac, isWildcard: !!ex.wc,
          regenTargetOvr: ex.rto || 0, regenSeasonsLeft: ex.rsl || 0,
          wantsTransfer: !!ex.wt, renewFailCount: ex.rf || 0, listedFor: ex.ls || null,
          negPending: ex.np || null, clubNegPending: ex.cnp || null, clubNegAgreed: ex.cna || null,
          fitness: ex.ft !== undefined ? ex.ft : 100,
          wantsRaise: !!ex.wr, raiseWeeks: ex.rw || 0,
          extAwaySeasons: ex.exa || 0,
          status: ex.st !== undefined ? ex.st : 4,
          secPen: ex.spn || 0,
          unsettledRoleWeeks: ex.urw || 0,
          nat: ex.nt || 0, secNat: ex.sn || 0, cmId: ex.cid || 0,
          raiseResolvedSeason: ex.rrs || 0,
          loanReturnWindow: ex.lrw ? 'WINTER' : null,
          freeSeasons: ex.fs || 0,
          basePot: ex.bp || ex.pt || ex.po || rawP[3],
          seasonStartOvr: ex.so || rawP[3],
          devXp: ex.dx || 0,
          btCount: ex.btc || 0,
          natCaps: ex.nc || 0, natGoals: ex.ng || 0, natAssists: ex.na || 0, natCleanSheets: ex.ncs || 0,
          seasonNatApps: ex.sna || 0, seasonNatGoals: ex.sng || 0, seasonNatAssists: ex.sna2 || 0,
          history: Array.isArray(ex.hs) ? ex.hs : [],
        };
      } else {
        p = rawP;
        p.peakOvr = p.peakOvr || p.ovr;
        p.injuredWeeks = p.injuredWeeks || 0;
        p.injuredDays = p.injuredDays !== undefined ? p.injuredDays : (p.injuredWeeks * 7);
        p.injuryType = p.injuryType || '';
        p.injurySeverity = p.injurySeverity || '';
        p.banMatches = p.banMatches || 0; p.seasonGoals = p.seasonGoals || 0; p.seasonAssists = p.seasonAssists || 0;
        p.bans = p.bans || (p.banMatches ? { LEAGUE: p.banMatches } : {});
        p.yellowAccum = p.yellowAccum || (p.leagueYellowAccum ? { LEAGUE: p.leagueYellowAccum } : {});
        p.seasonCleanSheets = p.seasonCleanSheets || 0; p.seasonApps = p.seasonApps || 0;
        p.seasonYellows = p.seasonYellows || 0; p.seasonReds = p.seasonReds || 0; p.leagueYellowAccum = p.leagueYellowAccum || 0;
        p.contractYears = p.contractYears || 0; p.wageDemandMult = p.wageDemandMult || 1.0;
        p.trophyBoost = p.trophyBoost || 0; p.renewFailCount = p.renewFailCount || 0;
        p.fitness = p.fitness !== undefined ? p.fitness : 100;
        p.wantsRaise = !!p.wantsRaise; p.raiseWeeks = p.raiseWeeks || 0;
        p.pot = p.pot || p.peakOvr || p.ovr; p.initOvr = p.initOvr || p.ovr; p.baseMarketVal = p.baseMarketVal || 0; p.rep = p.rep || 45; p.worldRep = p.worldRep || 40;
        if (p.status === undefined || p.status === null) p.status = 4;
        if (p.secPen === undefined || p.secPen === null) p.secPen = 0;
        p.unsettledRoleWeeks = p.unsettledRoleWeeks || 0;
        p.nat = p.nat || 0; p.secNat = p.secNat || 0; p.cmId = p.cmId || 0;
        p.basePot = p.basePot || p.pot || p.ovr; p.seasonStartOvr = p.seasonStartOvr || p.ovr; p.devXp = p.devXp || 0; p.btCount = p.btCount || 0;
        p.natCaps = p.natCaps || 0; p.natGoals = p.natGoals || 0; p.natAssists = p.natAssists || 0; p.natCleanSheets = p.natCleanSheets || 0;
        p.seasonNatApps = p.seasonNatApps || 0; p.seasonNatGoals = p.seasonNatGoals || 0; p.seasonNatAssists = p.seasonNatAssists || 0;
        p.history = Array.isArray(p.history) ? p.history : [];
      }
      unpackedPlayers[pid] = p;
    });
    st.players = unpackedPlayers;
    Object.values(st.clubs || {}).forEach(c => {
      const raw = FGM.Registry.clubsRaw[c.id] || euroMap[c.id];
      if (raw) {
        if (!c.kit1) c.kit1 = raw.kit1; if (!c.kit2) c.kit2 = raw.kit2;
        if (!c.pattern) c.pattern = raw.pattern; if (!c.stadium) c.stadium = raw.stadium;
      }
      (c.roster || []).forEach(pid => { if (st.players[pid]) st.players[pid].clubId = c.id; });
    });
    st.leagueHistory = st.leagueHistory || [];
    st.incomingOffers = st.incomingOffers || []; st.news = st.news || [];
    st.watchlist = st.watchlist || []; st.domesticCups = st.domesticCups || {};
    st.splitTiers = st.splitTiers || {};
    st.clubPhase2League = st.clubPhase2League || {};
    st.clubBaseLeagueId = st.clubBaseLeagueId || {};
    st.virtualLeagues = st.virtualLeagues || {};
    FGM.EuroCups.initUefaRanking(st);
    st.turfRemember = !!st.turfRemember; st.userTurfSelectedSeason = st.userTurfSelectedSeason || 0;
    if (!st.manager) {
      const uCl = st.userClubId ? st.clubs[st.userClubId] : null;
      const defNat = uCl && FGM.Career.getNationIdsByCountryCode ? (FGM.Career.getNationIdsByCountryCode(uCl.countryId)[0] || 192) : 192;
      st.manager = { name: 'Manager', dob: '1968-06-15', nat1: defNat, nat2: 0, mode: 'CLUB_ONLY', allowClubOffers: true, natTeamId: 0, localReps: { [defNat]: 30 }, globalRep: 10, jobOffers: [] };
    }
    if (FGM.National && !st.national) FGM.National.initCycle(st);
	st.managers = st.managers || {};
    if (!Object.keys(st.managers).length && FGM.ManagerAI) {
      FGM.ManagerAI.initManagers(st);
    }
    return st;
  }

  FGM.Career = {
    state: null,

    getNationName(natId) {
      const id = Number(natId) || 0;
      if (!id) return '';
      const key = `nat_${id}`;
      const lbl = FGM.L ? FGM.L(key) : '';
      return (lbl && lbl !== key) ? lbl : '';
    },

 logPlayerHistory(player, entry) {
   if (!player || !this.state) return;
   player.history = player.history || [];
   player.history.push(Object.assign({
     season: this.state.season,
     yearLabel: this.state.yearLabel
   }, entry));
 },

 getNationIdsByCountryCode(countryId) {
   return ISO_TO_NAT_IDS[String(countryId || '').toUpperCase().trim()] || [];
 },

 getPlayersByNation(natIdOrIso) {
   if (!this.state || !this.state.players) return [];
   const ids = typeof natIdOrIso === 'number'
     ? [natIdOrIso]
     : (/^\d+$/.test(String(natIdOrIso)) ? [Number(natIdOrIso)] : this.getNationIdsByCountryCode(natIdOrIso));
   if (!ids.length) return [];
   const idSet = new Set(ids);
   return Object.values(this.state.players)
     .filter(p => idSet.has(Number(p.nat)) && !p.retiringEndOfSeason)
     .sort((a, b) => b.ovr - a.ovr);
 },

 getPlayerByCmId(cmId) {
   const target = Number(cmId) || 0;
   if (!target || !this.state || !this.state.players) return null;
   return Object.values(this.state.players).find(p => Number(p.cmId) === target) || null;
 },
 
     getManagerEffectiveRep(targetCountryIsoOrNatId) {
      const m = this.state?.manager;
      if (!m) return 50;
      let targetNatId = Number(targetCountryIsoOrNatId) || 0;
      if (!targetNatId && typeof targetCountryIsoOrNatId === 'string' && this.getNationIdsByCountryCode) {
        targetNatId = (this.getNationIdsByCountryCode(targetCountryIsoOrNatId) || [])[0] || 0;
      }
      const meta = FGM.National ? FGM.National.getNationMeta(targetNatId) : null;
      const checkIds = meta ? meta.ids : [targetNatId];
      for (const id of checkIds) {
        if (m.localReps && m.localReps[id] !== undefined) {
          return Math.max(m.localReps[id], m.globalRep || 10);
        }
      }
      return m.globalRep || 10;
    },

    awardManagerRep(localDelta, globalDelta, countryIsoOrNatId = null) {
      const m = this.state?.manager;
      if (!m) return;
      if (globalDelta) {
        m.globalRep = clamp((m.globalRep || 10) + globalDelta, 0, 100);
      }
      if (localDelta) {
        let targetIds = [];
        if (typeof countryIsoOrNatId === 'number' && countryIsoOrNatId > 0) {
          const meta = FGM.National?.getNationMeta(countryIsoOrNatId);
          targetIds = meta ? meta.ids : [countryIsoOrNatId];
        } else if (typeof countryIsoOrNatId === 'string' && this.getNationIdsByCountryCode) {
          targetIds = this.getNationIdsByCountryCode(countryIsoOrNatId) || [];
        }
        targetIds.forEach(id => {
          if (m.localReps && m.localReps[id] !== undefined) {
            m.localReps[id] = clamp(m.localReps[id] + localDelta, 0, 100);
          }
        });
      }
    },

    hasSave() {
      try {
        return !!localStorage.getItem(SAVE_KEY) || localStorage.getItem(SAVE_KEY + '_idb') === '1';
      } catch {
        return false;
      }
    },

    save() {
      if (!this.state) return;
      const jsonStr = JSON.stringify(compactStateForSave(this.state));
      // 1. Sınırsız IndexedDB'ye yaz (45 liglik dev save burada asla dolmaz)
      idbWriteSave(SAVE_KEY, jsonStr).then(ok => {
        if (ok) {
          try { localStorage.setItem(SAVE_KEY + '_idb', '1'); } catch {}
        }
      });
      // 2. Sığarsa localStorage'a da yedekle; sığmazsa artık hata tostu gösterme çünkü IndexedDB'ye yazıldı
      try {
        localStorage.setItem(SAVE_KEY, jsonStr);
      } catch {
        try { localStorage.removeItem(SAVE_KEY); } catch {}
      }
    },

    async loadAsync() {
      try {
        const idbRaw = await idbReadSave(SAVE_KEY);
        if (idbRaw) {
          this.state = hydrateLoadedState(JSON.parse(idbRaw));
          return !!this.state;
        }
      } catch {}
      return this.load();
    },

    load() {
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return false;
        this.state = hydrateLoadedState(JSON.parse(raw));
        return !!this.state;
      } catch {
        return false;
      }
    },

    // Doğrudan o anki canlı hafızadan (RAM) tam save dosyası indirir
    _saveFileHandle: null,

    async saveToPickedFile(forceNewDialog = false) {
      if (!this.state) return false;
      const jsonStr = JSON.stringify(compactStateForSave(this.state));

      // Arka planda IndexedDB otomatik kaydını da her zaman güncelle
      this.save();

      // 1. Modern Tarayıcılar (Chrome / Edge): Gerçek "Farklı Kaydet" & "Üzerine Yaz" desteği
      if (window.showSaveFilePicker) {
        try {
          if (!this._saveFileHandle || forceNewDialog) {
            const club = this.getUserClub();
            const defaultName = `FGM_${(club?.short || 'Kariyer').replace(/[^a-zA-Z0-9_-]/g, '')}_S${this.state.season}.json`;
            this._saveFileHandle = await window.showSaveFilePicker({
              suggestedName: defaultName,
              types: [{
                description: 'FGM Kayıt Dosyası (.json)',
                accept: { 'application/json': ['.json'] }
              }]
            });
          }

          const writable = await this._saveFileHandle.createWritable();
          await writable.write(jsonStr);
          await writable.close();
          return true;
        } catch (err) {
          // Kullanıcı pencereden "İptal"e bastıysa hata verme
          if (err && err.name === 'AbortError') return false;
          this._saveFileHandle = null;
        }
      }

      // 2. Yedek Yöntem (showSaveFilePicker desteklemeyen tarayıcılar için isim sorarak indirme)
      const club = this.getUserClub();
      const suggested = `FGM_${(club?.short || 'Kariyer').replace(/[^a-zA-Z0-9_-]/g, '')}_S${this.state.season}_W${this.state.week}`;
      const asked = prompt('Kayıt dosyası adını girin:', suggested);
      if (!asked) return false;
      const fileName = asked.endsWith('.json') ? asked : (asked + '.json');

      const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(a.href);
      return true;
    },


    // İndirilen .json dosyasını hem hafızaya hem IndexedDB'ye yükler
    importSaveFromJson(jsonStr) {
      const parsed = JSON.parse(jsonStr);
      this.state = hydrateLoadedState(parsed);
      this.save();
      return !!this.state;
    },


    getClubActiveLeagueId(club, state = this.state) {
      if (!club || !state) return club?.leagueId || '';
      return (state.clubPhase2League && state.clubPhase2League[club.id]) || club.leagueId;
    },

    getLeagueMeta(lid, state = this.state) {
      const reg = FGM.Registry.getLeague(lid);
      if (reg) return reg;
      return (state && state.virtualLeagues && state.virtualLeagues[lid]) || null;
    },

    getAllViewableLeagues(state = this.state) {
      const list = FGM.Registry.getAllLeagues().slice();
      if (state && state.virtualLeagues) {
        Object.values(state.virtualLeagues).forEach(vl => list.push(vl));
      }
      return list;
    },

    getWeekDateObj(state = this.state) {
      if (!state) return null;
      if (state.national && (state.national.phase === 'FINALS' || state.national.phase === 'DONE')) {
        const yr = state.national.tourneyYear || (2000 + (state.season || 1) + 1);
        const f = state.national.finals;
        const stageDays = { GROUP: [0, 5, 10, 14], R16: [18], QF: [23], SF: [28], FINAL: [33], DONE: [33] };
        const st = f?.stage || 'GROUP';
        const rIdx = Math.min(3, Math.max(0, f?.round || 0));
        const addDays = (stageDays[st] && stageDays[st][rIdx] !== undefined) ? stageDays[st][rIdx] : (stageDays[st]?.[0] || 0);
        return new Date(yr, 5, 1 + addDays);
      }
      if (state.seasonFinished || (state.calendar && state.week > state.calendar.length)) {
        const nextStartYr = 2001 + state.season;
        const isTourneyYr = state.national && state.national.tourneyYear === nextStartYr;
        return new Date(nextStartYr, 4, isTourneyYr ? 31 : 30);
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

    buildSingleRoundRobin(clubIds) {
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
      return halfRounds;
    },

    buildDoubleRoundRobin(clubIds) {
      const halfRounds = this.buildSingleRoundRobin(clubIds);
      return [...halfRounds, ...halfRounds.map(rm => rm.map(([a, b]) => [b, a]))];
    },
	
	    processWeeklyPlayerDevelopment(slot) {
      const s = this.state;
      if (!s || !s.players) return;
      const played = this._playedThisSlot || new Set();
      const isBreak = slot && (slot.type === 'PRESEASON' || slot.type === 'WINTER_BREAK');
      const isEuro = slot && (slot.type === 'EURO' || slot.type === 'EURO_Q');

      Object.values(s.players).forEach(p => {
        if (!p || !p.clubId) return;
        const club = s.clubs[p.clubId];
        if (!club || club.isTempEuro) return;

        if (!p.basePot) p.basePot = Math.max(p.ovr, p.pot || p.peakOvr || p.ovr);
        if (!p.pot) p.pot = p.basePot;
        if (!p.seasonStartOvr) p.seasonStartOvr = p.ovr;
        p.devXp = p.devXp || 0;
        p.btCount = p.btCount || 0;

        const age = Number(p.age) || 25;
        const primPos = FGM.Rating.parsePosParts(p.pos).primary;
        const didPlay = played.has(p.id);
        const isInjured = (p.injuredWeeks || 0) > 0;
        const maxBtCap = Math.min(94, p.basePot + 5);

        // 1. Breakthrough (Tavan Aşımı) Kontrolü
        if (age <= 28 && p.ovr >= p.pot && p.pot < maxBtCap && (p.btCount || 0) < 2) {
          const g = p.seasonGoals || 0;
          const a = p.seasonAssists || 0;
          const cs = p.seasonCleanSheets || 0;
          let hitBt = false;
          if (primPos === 'FV' && (g + a) >= 18) hitBt = true;
          else if (primPos === 'OS' && (g + a) >= 14) hitBt = true;
          else if (primPos === 'DEF' && (g + a + cs) >= 12) hitBt = true;
          else if (primPos === 'KL' && cs >= 8) hitBt = true;

          if (hitBt) {
            const roomToMax = maxBtCap - p.pot;
            const boost = Math.min(roomToMax, roomToMax >= 3 ? 3 : roomToMax);
            p.pot = Math.min(94, p.pot + boost);
            p.peakOvr = Math.max(p.peakOvr || 0, p.pot);
            p.btCount = (p.btCount || 0) + 1;
            p.devXp += 68;
            if (club.id === s.userClubId) {
              FGM.Utils.showToast(
                FGM.L('toastBreakthrough', { player: p.name }),
                FGM.L('toastBreakthroughSub', { ovr: p.pot })
              );
            }
          }
        }

        const gap = Math.min(94, p.pot) - p.ovr;
        let deltaXp = 0;

        // 2. Gelişim Dönemi (gap > 0 ve yaş <= 29)
        if (!isInjured && gap > 0 && age <= 29) {
          // Antrenman baz puanı
          if (age <= 20) deltaXp += 2.6;
          else if (age <= 24) deltaXp += 1.7;
          else deltaXp += 0.9;

          // Maç oynama ivmesi (85+ OVR freni yok; gap büyüklüğüne göre tam hız)
          if (didPlay) {
            let matchGain = gap >= 10 ? 7.2 : (gap >= 5 ? 5.0 : 3.2);
            const lg = FGM.Career.getLeagueMeta(FGM.Career.getClubActiveLeagueId(club)) || FGM.Registry.getLeague(club.leagueId);
            const tier = lg ? lg.tier : 1;
            // Çok yüksek potansiyelli oyuncu 4. ligde oynuyorsa ivme biraz düşer, Avrupa kupalarında artar
            if (tier >= 4 && p.ovr >= 66) matchGain *= 0.70;
            if (isEuro) matchGain *= 1.25;
            const cMgr = FGM.ManagerAI?.getClubManager?.(club, s);
            if (cMgr && age <= 21 && (cMgr.youngsters || 10) >= 13) {
              deltaXp += (cMgr.youngsters - 12) * 0.35;
            }
            deltaXp += matchGain;

            // Gol / Asist / Clean Sheet anlık katkı bonusu
            const gNow = p.seasonGoals || 0, aNow = p.seasonAssists || 0, csNow = p.seasonCleanSheets || 0;
            const prevG = p._xpLastG || 0, prevA = p._xpLastA || 0, prevCs = p._xpLastCs || 0;
            if (gNow > prevG) deltaXp += (gNow - prevG) * 2.5;
            if (aNow > prevA) deltaXp += (aNow - prevA) * 2.0;
            if (csNow > prevCs) deltaXp += (csNow - prevCs) * 1.8;
          }
        } else if (isInjured && (p.injuredWeeks || 0) >= 5 && age >= 27) {
          deltaXp -= 2.2;
        }

        // 3. Breakthrough Dinamik Form Koruması: basePot üzerine çıkmış oyuncu oynamazsa basePot'a geri çekilir
        if (p.ovr > p.basePot && !isBreak && !didPlay && s.week >= 10) {
          const expectedApps = Math.max(3, Math.floor((s.week - 4) * 0.35));
          if ((p.seasonApps || 0) < expectedApps) {
            deltaXp -= 3.8;
          }
        }

        // 4. Yaşlanma Düşüşü (32+ yaş, Kalecilerde 35+ yaş)
        const declineStart = primPos === 'KL' ? 35 : 32;
        if (age >= declineStart && !isBreak) {
          const overAge = age - declineStart;
          let decay = 2.4 + overAge * 1.15;
          if (didPlay && (p.fitness ?? 100) >= 65) decay *= 0.68; // Düzenli oynayan fit veteranda düşüş yavaşlar
          deltaXp -= decay;
        }

        p._xpLastG = p.seasonGoals || 0;
        p._xpLastA = p.seasonAssists || 0;
        p._xpLastCs = p.seasonCleanSheets || 0;

        p.devXp += deltaXp;

        // 5. Seviye Atlama (+1 OVR) veya Düşüş (-1 OVR) Uygula
        if (p.devXp >= 100 && p.ovr < Math.min(94, p.pot)) {
          p.devXp -= 100;
          p.ovr = clamp(p.ovr + 1, 42, Math.min(94, p.pot));
          if (p.ovr > (p.peakOvr || 0)) p.peakOvr = p.ovr;

          if (club.id === s.userClubId) {
            if (this._simProgressedMap) {
              this._simProgressedMap[p.id] = { id: p.id, name: p.name, pos: p.pos, ovr: p.ovr, delta: p.ovr - (p.seasonStartOvr || p.ovr) };
            } else {
              FGM.Utils.showToast(FGM.L('toastOvrUp', { player: p.name, ovr: p.ovr }), FGM.L('toastOvrUpSub'));
            }
          }
        } else if (p.devXp <= -100) {
          const minFloor = (p.ovr > p.basePot && age < declineStart) ? p.basePot : 42;
          if (p.ovr > minFloor) {
            p.devXp += 100;
            p.ovr = clamp(p.ovr - 1, minFloor, 94);
            if (club.id === s.userClubId) {
              if (this._simProgressedMap) {
                this._simProgressedMap[p.id] = { id: p.id, name: p.name, pos: p.pos, ovr: p.ovr, delta: p.ovr - (p.seasonStartOvr || p.ovr) };
              } else {
                FGM.Utils.showToast(FGM.L('toastOvrDown', { player: p.name, ovr: p.ovr }), FGM.L('toastOvrDownSub'));
              }
            }
          } else {
            p.devXp = 0;
          }
        }
      });
    },

	createFreeAgentsPool(playersMap, clubNames = null) {
      const baseList = [
        ['Maurizio Ganz', 'FV', 33, 73, 73, 0, 0, 0, 72, 68],
        ['Faustino Asprilla', 'FV', 32, 74, 74, 0, 0, 0, 74, 72],
        ['Robert Prosinečki', 'OS', 32, 76, 76, 0, 0, 0, 76, 75],
        ['Enzo Scifo', 'OS', 35, 73, 73, 0, 0, 0, 73, 72],
        ['Paul Gascoigne', 'OS', 34, 70, 70, 0, 0, 0, 74, 72],
        ['Dmitri Kharine', 'KL', 33, 70, 70, 0, 0, 0, 68, 65],
        ['Bernard Lama', 'KL', 38, 72, 72, 0, 0, 0, 72, 70],
        ['Stan Collymore', 'FV', 30, 70, 70, 0, 0, 0, 70, 66],
        ['Igor Shalimov', 'OS', 32, 71, 71, 0, 0, 0, 70, 68],
        ['Jean-Pierre Papin', 'FV', 37, 68, 68, 0, 0, 0, 74, 74],
        ['Tomas Brolin', 'FV', 31, 70, 70, 0, 0, 0, 72, 70],
        ['Ilie Dumitrescu', 'OS', 32, 72, 72, 0, 0, 0, 72, 70],
        ['Florin Răducioiu', 'FV', 31, 71, 71, 0, 0, 0, 70, 68],
        ['Thomas Doll', 'OS', 35, 69, 69, 0, 0, 0, 68, 65],
        ['Marc Rieper', 'DEF', 33, 71, 71, 0, 0, 0, 70, 67],
        ['John Scales', 'DEF', 35, 69, 69, 0, 0, 0, 68, 64],
        ['Andy Townsend', 'OS', 38, 68, 68, 0, 0, 0, 68, 65],
        ['Marco Branca', 'FV', 36, 70, 70, 0, 0, 0, 70, 67],
        ['Sergei Yuran', 'FV', 32, 71, 71, 0, 0, 0, 70, 67],
        ['Bülent Uygun', 'FV', 30, 65, 65, 0, 0, 0, 64, 52],
        ['Saffet Sancaklı', 'FV', 35, 66, 66, 0, 0, 0, 65, 54],
        ['Tuncay Akgün', 'DEF', 29, 64, 64, 0, 0, 0, 60, 48]
      ];

      const seen = new Set(baseList.map(x => x[0].toLowerCase()));
      const extraList = (window.FGM && Array.isArray(window.FGM.FREE_AGENTS_POOL))
        ? window.FGM.FREE_AGENTS_POOL.filter(x => {
            const k = x[0].toLowerCase();
            if (seen.has(k)) return false;
            seen.add(k);
            return true;
          })
        : [];

      const freeList = [...baseList, ...extraList].filter(x => !clubNames || !clubNames.has(x[0].toLowerCase()));
      const freeIds = [];

      freeList.forEach(([name, pos, age, ovr, pot, wage, val, loan, rep, wrep, status, secPen, nat, cmId], idx) => {
        const id = `fa_${idx + 1}`;
        const p = {
          id, name, pos, age, ovr,
          pot: pot || ovr,
          peakOvr: Math.max(ovr, pot || ovr),
          initOvr: ovr,
          baseMarketVal: val > 0 ? +Math.max(0.05, val / 1000000).toFixed(2) : 0,
          rep: rep || 50,
          worldRep: wrep || 45,
		  status: (status !== undefined && status !== null) ? Number(status) : 0,
          secPen: (secPen !== undefined && secPen !== null) ? Number(secPen) : 0,
		  nat: (nat !== undefined && nat !== null) ? Number(nat) : 0,
		  cmId: (cmId !== undefined && cmId !== null) ? Number(cmId) : 0,
          clubId: null,
          loanFromClubId: null,
          loanWagePct: 100,
          injuredWeeks: 0, injuryType: '', injurySeverity: '', banMatches: 0,
          seasonGoals: 0, seasonAssists: 0, seasonCleanSheets: 0, seasonApps: 0,
          seasonYellows: 0, seasonReds: 0, leagueYellowAccum: 0,
          contractYears: 0, retiringEndOfSeason: false, negotiateLockUntilWeek: 0,
          wageDemandMult: 1.0, preContractClubId: null, isRegen: false, regenTargetOvr: 0, regenSeasonsLeft: 0,
        };
        p.wage = wage > 0 ? +Math.max(0.01, (wage * 26) / 1000000).toFixed(2) : FGM.Rating.calcPeriodWage(p);
        playersMap[id] = p;
        freeIds.push(id);
      });

      return freeIds;
    },
	
    buildSeasonCalendar(leagueSchedules, userLeagueId = null, splitLeagueIds = null) {
      const weekendRounds = Array.from({ length: 35 }, () => ({}));
      const freeMidweeks = [2, 8, 10, 13, 14, 16, 17, 19, 22, 24, 25, 27, 29, 31, 33];
      const splitMidweeks = [4, 10];
      const extraMap = {};
      const splitSet = splitLeagueIds instanceof Set ? splitLeagueIds : new Set();

      Object.keys(leagueSchedules).forEach(lid => {
        const totalR = (leagueSchedules[lid] || []).length;
        if (!totalR) return;

        if (splitSet.has(lid)) {
          // 1. Devre maçlarını kış tatilinden önce (wIdx 0..19) bitir
          if (totalR <= 20) {
            let prevW = -1;
            for (let r = 0; r < totalR; r++) {
              let wIdx = totalR === 1 ? 0 : Math.round((r / (totalR - 1)) * 19);
              if (wIdx <= prevW) wIdx = prevW + 1;
              const maxAllow = 19 - (totalR - 1 - r);
              if (wIdx > maxAllow) wIdx = maxAllow;
              prevW = wIdx; weekendRounds[wIdx][lid] = r;
            }
          } else {
            for (let r = 0; r < 20; r++) weekendRounds[r][lid] = r;
            const extras = totalR - 20;
            for (let i = 0; i < extras; i++) {
              const hostW = splitMidweeks[Math.min(splitMidweeks.length - 1, i)];
              extraMap[hostW] = extraMap[hostW] || [];
              extraMap[hostW].push({ leagueId: lid, leagueRound: 20 + i });
            }
          }
          return;
        }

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

        const lSlot = { week: week++, type: 'LEAGUE', wIdx, roundsByLeague: weekendRounds[wIdx], dayOffset };
        if (silentExtras.length) lSlot.silentExtraRounds = silentExtras;
        calendar.push(lSlot);

        userExtras.forEach(uex => calendar.push({ week: week++, type: 'LEAGUE_EXTRA', wIdx, leagueId: uex.leagueId, leagueRound: uex.leagueRound, dayOffset: dayOffset + 3 }));
        if (euroPlan[wIdx]) calendar.push({ week: week++, type: 'EURO', cl: euroPlan[wIdx].cl, uefa: euroPlan[wIdx].uefa, dayOffset: dayOffset + 3 });
        if (cupPlan[wIdx]) calendar.push({ week: week++, type: 'CUP', cupPhase: cupPlan[wIdx], dayOffset: dayOffset + 3 });
      }

      calendar.push({ week: week++, type: 'CUP', cupPhase: 'FINAL', dayOffset: 311 });
      calendar.push({ week: week++, type: 'EURO', cl: true, uefa: true, dayOffset: 315 });
      return calendar;
    },

    setupSplitTiers() {
      const s = this.state;
      s.splitTiers = {};
      s.clubPhase2League = {};
      s.clubBaseLeagueId = {};
      s.virtualLeagues = {};

      FGM.Registry.getCountries().forEach(c => {
        const byTier = {};
        FGM.Registry.getLeaguesByCountry(c.id).forEach(l => {
          byTier[l.tier] = byTier[l.tier] || [];
          byTier[l.tier].push(l);
        });
        Object.keys(byTier).forEach(tStr => {
          const tier = Number(tStr), groups = byTier[tier];
          if (groups.length < 2) return;
          const isSplit = groups.some(g => g.splitPhase === true) || groups.every(g => (s.leagueClubIds[g.id] || g.clubs).length <= 12);
          if (!isSplit) return;

          const tierKey = `${c.id}_T${tier}`;
          const promoId = `${tierKey}_PROMO`;
          const G = groups.length;
          const explicitQ = groups.find(g => g.promoQualifyCount)?.promoQualifyCount;
          // 4. Liglerde (tier >= 4) ve 4+ gruplu kademelerde ilk 4 takımı al; TUR_3 gibi üstünden 3 takım düşen 3. liglerde 2 takımla (10'lu tek Yükselme Ligi) devam et
          const qualifyPerGroup = (tier >= 4 && G >= 4)
            ? 4
            : (explicitQ || (G >= 4 ? 4 : (G === 3 ? 3 : (G === 2 ? 4 : Math.max(2, Math.floor(12 / G))))));
			
          const groupIds = groups.map(g => g.id);
          groupIds.forEach(lid => {
            (s.leagueClubIds[lid] || []).forEach(cid => { s.clubBaseLeagueId[cid] = lid; });
          });

          const phase1Rounds = (s.leagueSchedules[groupIds[0]] || []).length;
          const baseName = FGM.T(groups[0].splitPromoName) || `${FGM.T(c.name)} ${tier}. ${FGM.L('leagueLabel')}`;
          s.splitTiers[tierKey] = {
            tierKey, countryId: c.id, tier, groupIds, promoId, promoIds: [promoId],
            promoName: { tr: `${baseName} — Yükselme Ligi`, en: `${baseName} — Promotion Group` },
            qualifyPerGroup, phase: 1, phase1Rounds, phase1Standings: {}
          };
        });
      });
    },

    schedulePhase2IntoSpring(lid, totalR, userActiveLid) {
      const s = this.state;
      const springSlots = s.calendar.filter(sl => sl.type === 'LEAGUE' && sl.wIdx >= 20);
      if (!springSlots.length || totalR <= 0) return;

      const baseCount = Math.min(totalR, springSlots.length);
      let prevIdx = -1;
      for (let r = 0; r < baseCount; r++) {
        let idx = baseCount === 1 ? 0 : Math.round((r / (baseCount - 1)) * (springSlots.length - 1));
        if (idx <= prevIdx) idx = prevIdx + 1;
        const maxAllow = springSlots.length - 1 - (baseCount - 1 - r);
        if (idx > maxAllow) idx = maxAllow;
        prevIdx = idx;
        springSlots[idx].roundsByLeague[lid] = r;
      }

      if (totalR > springSlots.length) {
        const extras = totalR - springSlots.length;
        const extraWIdxs = [22, 25, 29, 24, 27, 31];
        for (let i = 0; i < extras; i++) {
          const hostW = extraWIdxs[i % extraWIdxs.length];
          const hostSlot = s.calendar.find(sl => sl.type === 'LEAGUE' && sl.wIdx === hostW);
          if (!hostSlot) continue;
          const roundIdx = springSlots.length + i;
          if (lid === userActiveLid) {
            const insertAt = s.calendar.indexOf(hostSlot) + 1;
            s.calendar.splice(insertAt, 0, {
              week: 0, type: 'LEAGUE_EXTRA', wIdx: hostW,
              leagueId: lid, leagueRound: roundIdx, dayOffset: hostSlot.dayOffset + 3
            });
          } else {
            hostSlot.silentExtraRounds = hostSlot.silentExtraRounds || [];
            hostSlot.silentExtraRounds.push({ leagueId: lid, leagueRound: roundIdx });
          }
        }
        s.calendar.forEach((sl, idx) => { sl.week = idx + 1; });
      }
    },

    initSplitTierPhase2(st) {
      const s = this.state;
      if (!st || st.phase !== 1) return;
      st.phase = 2;

      const promoClubIds = [];
      st.groupIds.forEach(lid => {
        const tbl = s.leagueTables[lid] || [];
        st.phase1Standings[lid] = deepClone(tbl);
        const qCount = Math.min(st.qualifyPerGroup, Math.max(1, tbl.length - 2));
        const topRows = tbl.slice(0, qCount);
        const remRows = tbl.slice(qCount);

        topRows.forEach(r => promoClubIds.push(r.clubId));
        // Klasman grubu ilk devre puanını taşır
        s.leagueTables[lid] = remRows;
        this.sortLeagueTable(lid);
      });

      const uc = this.getUserClub();

      // 14 veya daha fazla takım yükselme aşamasına kaldıysa (örn. 5x4 = 20 takım), 2 ayrı dengeli Yükselme Ligi kur
      if (promoClubIds.length >= 14) {
        const shuffledPromo = shuffle(promoClubIds.slice());
        const half = Math.ceil(shuffledPromo.length / 2);
        const buckets = [shuffledPromo.slice(0, half), shuffledPromo.slice(half)];
        const groupLetters = ['A', 'B'];
        st.promoIds = [];

        buckets.forEach((bIds, bIdx) => {
          const pid = `${st.tierKey}_PROMO_${groupLetters[bIdx]}`;
          st.promoIds.push(pid);
          bIds.forEach(cid => { s.clubPhase2League[cid] = pid; });

          s.virtualLeagues[pid] = {
            id: pid,
            countryId: st.countryId,
            tier: st.tier,
            name: {
              tr: `${st.promoName.tr} (${groupLetters[bIdx]})`,
              en: `${st.promoName.en} (${groupLetters[bIdx]})`
            },
            isPromoLeague: true,
            promotionCount: 0,
            relegationCount: 0
          };

          s.leagueTables[pid] = bIds.map(cid => ({ clubId: cid, o: 0, g: 0, b: 0, m: 0, gf: 0, ga: 0, pts: 0 }));
          s.leagueSchedules[pid] = bIds.length <= 12
            ? this.buildDoubleRoundRobin(bIds)
            : this.buildSingleRoundRobin(bIds);
        });

        const userActiveLid = uc ? this.getClubActiveLeagueId(uc) : null;
        st.promoIds.forEach(pid => {
          this.schedulePhase2IntoSpring(pid, s.leagueSchedules[pid].length, userActiveLid);
        });
      } else {
        st.promoIds = [st.promoId];
        promoClubIds.forEach(cid => { s.clubPhase2League[cid] = st.promoId; });

        s.virtualLeagues[st.promoId] = {
          id: st.promoId,
          countryId: st.countryId,
          tier: st.tier,
          name: st.promoName,
          isPromoLeague: true,
          promotionCount: 0,
          relegationCount: 0
        };

        s.leagueTables[st.promoId] = promoClubIds.map(cid => ({ clubId: cid, o: 0, g: 0, b: 0, m: 0, gf: 0, ga: 0, pts: 0 }));
        s.leagueSchedules[st.promoId] = promoClubIds.length <= 12
          ? this.buildDoubleRoundRobin(promoClubIds)
          : this.buildSingleRoundRobin(promoClubIds);

        const userActiveLid = uc ? this.getClubActiveLeagueId(uc) : null;
        this.schedulePhase2IntoSpring(st.promoId, s.leagueSchedules[st.promoId].length, userActiveLid);
      }

      const userActiveLid = uc ? this.getClubActiveLeagueId(uc) : null;
      st.groupIds.forEach(lid => {
        const remIds = (s.leagueTables[lid] || []).map(r => r.clubId);
        s.leagueSchedules[lid] = remIds.length >= 2
          ? (remIds.length <= 10 ? this.buildDoubleRoundRobin(remIds) : this.buildSingleRoundRobin(remIds))
          : [];
        this.schedulePhase2IntoSpring(lid, s.leagueSchedules[lid].length, userActiveLid);
      });

      if (uc && st.groupIds.includes(uc.leagueId)) {
        const uPhase2Id = s.clubPhase2League[uc.id];
        const madePromo = !!(uPhase2Id && s.virtualLeagues[uPhase2Id]?.isPromoLeague);
        if (madePromo) {
          const pTitle = FGM.T(s.virtualLeagues[uPhase2Id].name);
          if (s.board && s.board.labelKey === 'boardObjPromoGroup') {
            s.board.labelKey = 'boardObjPromote';
            s.board.label = FGM.L('boardObjPromote');
            s.board.targetRank = 2;
            s.board.maxSafeRank = 4;
            s.board.confidence = clamp((s.board.confidence || 75) + 12, 0, 100);
          }
          FGM.Transfer.addNews(s, 'TRANSFER', FGM.L('newsPromoQualified', { club: uc.name, league: pTitle }));
          FGM.Utils.showToast(FGM.L('toastPromoQualifiedTitle'), FGM.L('toastPromoQualifiedSub', { league: pTitle }));
        } else {
          if (s.board && s.board.labelKey === 'boardObjPromoGroup') {
            s.board.confidence = clamp((s.board.confidence || 75) - 28, 0, 100);
            s.board.warningIssued = true;
          }
          FGM.Transfer.addNews(s, 'TRANSFER', FGM.L('newsKlasmanBound', { club: uc.name }));
          FGM.Utils.showToast(FGM.L('toastKlasmanTitle'), FGM.L('toastKlasmanSub'));
        }
      } else {
        FGM.Transfer.addNews(s, 'TRANSFER', FGM.L('newsPromoGroupSet', { league: FGM.T(st.promoName), n: promoClubIds.length }));
      }
    },

    checkSplitTiersPhaseTransition() {
      const s = this.state;
      Object.values(s.splitTiers || {}).forEach(st => {
        if (st.phase !== 1) return;
        const sampleLid = st.groupIds[0];
        const sampleTbl = s.leagueTables[sampleLid];
        const played = sampleTbl && sampleTbl[0] ? sampleTbl[0].o : 0;
        if (played >= st.phase1Rounds) {
          this.initSplitTierPhase2(st);
        }
      });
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
        const splitSt = Object.values(s.splitTiers || {}).find(st => st.groupIds.includes(club.leagueId));
        if (splitSt) {
          if (diff >= 2) { key = 'PROMOTE'; labelKey = 'boardObjPromoGroup'; targetRank = splitSt.qualifyPerGroup; maxSafeRank = splitSt.qualifyPerGroup + 2; }
          else { key = 'TOP_HALF'; labelKey = 'boardObjTopHalfLow'; targetRank = Math.ceil(len / 2); maxSafeRank = Math.max(splitSt.qualifyPerGroup + 2, len - 2); }
        } else {
          if (diff >= 4 && promN > 0) { key = 'PROMOTE'; labelKey = 'boardObjPromote'; targetRank = promN; maxSafeRank = promN + 2; }
          else if (diff >= -1) { key = 'TOP_HALF'; labelKey = 'boardObjTopHalfLow'; targetRank = Math.ceil(len / 2); maxSafeRank = Math.max(promN + 3, len - 4); }
        }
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
	
	 getDynamicNamePool(countryId, natId = 0) {
	  if (natId && FGM.NATIONAL_NAMES && FGM.NATIONAL_NAMES.getPool(natId)) {
        return FGM.NATIONAL_NAMES.getPool(natId);
      }
      const s = this.state;
      this._namePoolCache = this._namePoolCache || {};
      const cacheKey = `${countryId || 'UNK'}_${natId || 0}`;
      if (this._namePoolCache[cacheKey]) return this._namePoolCache[cacheKey];

      const targetNats = new Set();
      if (natId) targetNats.add(Number(natId));
      if (countryId && this.getNationIdsByCountryCode) {
        (this.getNationIdsByCountryCode(countryId) || []).forEach(id => targetNats.add(Number(id)));
      }

      const firstNames = new Set();
      const lastNames = new Set();

      // 1. Önce veritabanındaki gerçek oyunculardan o ülkeye ait ad ve soyadları topla
      Object.values(s.players || {}).forEach(p => {
        if (!p || !p.name || p.isAcademy || p.isRegen) return;
        const pNat = Number(p.nat) || 0;
        const pCountry = p.clubId && s.clubs[p.clubId] ? s.clubs[p.clubId].countryId : null;
        const match = (targetNats.size > 0 && targetNats.has(pNat)) || (countryId && pCountry === countryId);
        if (!match) return;

        const parts = String(p.name).trim().split(/\s+/);
        if (parts.length >= 2) {
          const fn = parts[0];
          const ln = parts[parts.length - 1];
          if (fn.length >= 2 && !fn.includes('.')) firstNames.add(fn);
          if (ln.length >= 2 && !ln.includes('.')) lastNames.add(ln);
        }
      });

      // 2. Havuz çok küçükse (küçük ülkeler için) yedek ACAD_NAMES listesini de ekle
      const fallback = ACAD_NAMES[countryId] || ACAD_NAMES.ENG || [['Alex', 'Smith']];
      if (firstNames.size < 8 || lastNames.size < 8) {
        fallback.forEach(([fn, ln]) => {
          firstNames.add(fn);
          lastNames.add(ln);
        });
      }

      const poolObj = { first: Array.from(firstNames), last: Array.from(lastNames) };
      this._namePoolCache[cacheKey] = poolObj;
      return poolObj;
    },

    generateUniqueYouthName(countryId, natId = 0) {
      const pool = this.getDynamicNamePool(countryId, natId);
      const existingNames = new Set(Object.values(this.state?.players || {}).map(p => p.name));

      for (let attempt = 0; attempt < 15; attempt++) {
        const fn = pool.first[Math.floor(Math.random() * pool.first.length)];
        const ln = pool.last[Math.floor(Math.random() * pool.last.length)];
        const full = `${fn} ${ln}`;
        if (!existingNames.has(full)) return full;
      }
      const fn = pool.first[Math.floor(Math.random() * pool.first.length)];
      const ln = pool.last[Math.floor(Math.random() * pool.last.length)];
      return `${fn} ${ln}`;
    },

    makeAcademyCandidate(club, xiAvg, isAi = false) {
      const clubRep = club.reputation || 65;
      const pos = ['DEF', 'OS', 'FV', 'KL'][Math.floor(Math.random() * 4)];
      const wcChance = isAi ? 0.015 : 0.07;
      const isWildcard = Math.random() < wcChance, age = 16 + Math.floor(Math.random() * 2);

      const refLevel = Math.max(clubRep, Math.round((xiAvg || clubRep) * 0.90));
      const maxPotCap = clamp(clubRep + 20, 62, 91);

      const ovr = isWildcard
        ? clamp(Math.round(Math.max(xiAvg - 1, refLevel + 3) + Math.random() * 3), 60, Math.min(78, maxPotCap - 10))
        : clamp(Math.round(refLevel * 0.84 + (Math.random() * 6 - 2)), 48, 68);

      const targetOvr = isWildcard
        ? clamp(Math.max(refLevel + 12, ovr + 10) + Math.floor(Math.random() * 5), ovr + 8, maxPotCap)
        : clamp(Math.round(refLevel + 4 + Math.random() * 11), ovr + 6, Math.min(86, maxPotCap));

      const natIds = this.getNationIdsByCountryCode(club.countryId);
      const domNat = natIds.length ? natIds[0] : 0;
      const secNat = (FGM.National && FGM.National.rollAcademyHeritage)
        ? FGM.National.rollAcademyHeritage(club.countryId, domNat)
        : 0;

      let fullName = '';
      if (secNat > 0) {
        const secMeta = FGM.National.getNationMeta(secNat);
        const secIso = secMeta ? secMeta.iso : club.countryId;
        if (Math.random() < 0.5) {
          fullName = this.generateUniqueYouthName(secIso, secNat);
        } else {
          const domPool = this.getDynamicNamePool(club.countryId, domNat);
          const secPool = this.getDynamicNamePool(secIso, secNat);
          const fn = domPool.first[Math.floor(Math.random() * domPool.first.length)];
          const ln = secPool.last[Math.floor(Math.random() * secPool.last.length)];
          fullName = `${fn} ${ln}`;
        }
      } else {
        fullName = this.generateUniqueYouthName(club.countryId, domNat);
      }

      const cand = { id: FGM.Utils.uid(isAi ? 'aiac' : 'acad'), name: fullName, pos, age, ovr, targetOvr, isWildcard, nat: domNat, secNat };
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
          pot: best.targetOvr, basePot: best.targetOvr, seasonStartOvr: best.ovr, devXp: 0, btCount: 0,
          clubId: c.id, loanFromClubId: null, injuredWeeks: 0, injuryType: '', injurySeverity: '', banMatches: 0,
          seasonGoals: 0, seasonAssists: 0, seasonCleanSheets: 0, seasonApps: 0, prevSeasonApps: 0,
          seasonYellows: 0, seasonReds: 0, leagueYellowAccum: 0,
          contractYears: 4, retiringEndOfSeason: false, negotiateLockUntilWeek: 0, wageDemandMult: 1.0,
          preContractClubId: null, isRegen: false, isAcademy: true, isWildcard: best.isWildcard,
          regenTargetOvr: best.targetOvr, regenSeasonsLeft: 4, wage: best.wage,
          status: 5, secPen: 0, nat: best.nat || (this.getNationIdsByCountryCode(c.countryId)[0] || 0),
          secNat: best.secNat || 0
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
        pot: cand.targetOvr, basePot: cand.targetOvr, seasonStartOvr: cand.ovr, devXp: 0, btCount: 0,
        clubId: club.id, loanFromClubId: null, injuredWeeks: 0, injuryType: '', injurySeverity: '', banMatches: 0,
        seasonGoals: 0, seasonAssists: 0, seasonCleanSheets: 0, seasonApps: 0, prevSeasonApps: 0,
        seasonYellows: 0, seasonReds: 0, leagueYellowAccum: 0,
        contractYears: 4, retiringEndOfSeason: false, negotiateLockUntilWeek: 0, wageDemandMult: 1.0,
        preContractClubId: null, isRegen: false, isAcademy: true, isWildcard: cand.isWildcard,
        regenTargetOvr: cand.targetOvr, regenSeasonsLeft: 4, wage: cand.wage,
        status: 5, secPen: 0, nat: cand.nat || (this.getNationIdsByCountryCode(club.countryId)[0] || 0),
        secNat: cand.secNat || 0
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
      newClub.seasonStartBudget = Math.max(0.5, Number(newClub.budget) || 0.5);
      FGM.Rating.autoPickXI(newClub, s.players);
      this.assignBoardObjective();
      if (s.seasonFinished) this.finalizeSeasonAndAdvance(); else this.save();
      return true;
    },

    acceptManagerJobOffer(offerId) {
      const s = this.state, m = s?.manager;
      if (!m || !Array.isArray(m.jobOffers)) return false;
      const idx = m.jobOffers.findIndex(o => o.id === offerId);
      if (idx === -1) return false;
      const off = m.jobOffers.splice(idx, 1)[0];

      if (off.kind === 'CLUB') {
        return this.acceptJobOffer(off.targetId);
      }
      if (off.kind === 'NATIONAL') {
        m.natTeamId = Number(off.targetId);
        if (m.mode === 'CLUB_ONLY') m.mode = 'BOTH';
        this.save();
        return true;
      }
      return false;
    },

    getJobOffersForSackedUser() {
      const s = this.state;
      const list = Object.values(s.clubs)
        .filter(c => {
          if (c.id === s.userClubId || c.isTempEuro) return false;
          const effRep = this.getManagerEffectiveRep(c.countryId);
          return (c.reputation || 50) <= effRep + 12;
        })
        .sort((a, b) => Math.abs((a.reputation || 50) - this.getManagerEffectiveRep(a.countryId)) - Math.abs((b.reputation || 50) - this.getManagerEffectiveRep(b.countryId)))
        .slice(0, 4);

      if (list.length) return list;
      return Object.values(s.clubs)
        .filter(c => c.id !== s.userClubId && !c.isTempEuro)
        .sort((a, b) => (a.reputation || 50) - (b.reputation || 50))
        .slice(0, 4);
    },

        decideSeasonRetirements(isInitialSeason = false) {
      const s = this.state, announced = [];
      Object.values(s.players).forEach(p => {
        if (!p.clubId || s.clubs[p.clubId]?.isTempEuro || p.age < 34) {
          p.retiringEndOfSeason = false;
          p.refusesExitThisSeason = false;
          return;
        }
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
          p.refusesExitThisSeason = true;
          if (p.clubId === s.userClubId) announced.push(p.name);
          if (p.ovr >= 75 || p.clubId === s.userClubId || (s.watchlist || []).includes(p.id)) {
            FGM.Transfer.addNews(s, 'RETIRE', FGM.L('newsRetiring', { player: p.name, club: s.clubs[p.clubId]?.name, age: p.age }), [p.id]);
          }
        } else {
          const refuseChance = p.age >= 36 ? 0.55 : (p.age >= 34 ? 0.35 : 0.20);
          p.refusesExitThisSeason = Math.random() < refuseChance;
        }
      });
      if (announced.length) FGM.Utils.showToast(FGM.L('toastRetireTitle'), FGM.L('toastRetireSub', { names: announced.join(', ') }));
    },


startNewCareer(selectedId, managerDraft = null) {
   const mgr = managerDraft || { name: 'Manager', dob: '1968-06-15', nat1: 192, nat2: 0, mode: 'CLUB_ONLY', allowClubOffers: true };
   const isNatOnlyStart = mgr.mode === 'NATIONAL_ONLY';
   const isUnemployedStart = mgr.mode === 'UNEMPLOYED';
   const userClubId = (isNatOnlyStart || isUnemployedStart) ? null : selectedId;
   
      const clubs = {}, players = {}, clubNames = new Set();
      FGM.Registry.getAllLeagues().forEach(league => {
        league.clubs.forEach(rawClub => {
          const c = deepClone(rawClub);
          c.leagueId = league.id; c.countryId = league.countryId; c.roster = []; c.lineup = [];
          (rawClub.players || []).forEach((rp, idx) => {
            const isInitLoan = typeof rp.loan === 'string' && !!rp.loan;
            const pid = `${c.id}_p${idx + 1}`, maxInitYrs = rp.age >= 33 ? 2 : 4;
            clubNames.add(String(rp.name || '').toLowerCase());
            const p = {
              id: pid, name: rp.name, pos: rp.pos, age: rp.age, ovr: rp.ovr,
              pot: rp.pot || rp.ovr,
              basePot: rp.pot || rp.ovr,
              seasonStartOvr: rp.ovr,
              devXp: 0, btCount: 0,
              peakOvr: Math.max(rp.ovr, rp.pot || rp.ovr),
              initOvr: rp.ovr,
              baseMarketVal: rp.val > 0 ? +Math.max(0.05, rp.val / 1000000).toFixed(2) : 0,
              rep: rp.rep || 45,
              worldRep: rp.wrep || 40,
              clubId: c.id,
              status: (rp.status !== undefined && rp.status !== null) ? Number(rp.status) : 4,
              secPen: (rp.secPen !== undefined && rp.secPen !== null) ? Number(rp.secPen) : 0,
              unsettledRoleWeeks: 0,
              loanFromClubId: (typeof rp.loan === 'string' && rp.loan) ? rp.loan : null,
              loanWagePct: 100,
              injuredWeeks: 0, injuryType: '', injurySeverity: '', banMatches: 0,
              seasonGoals: 0, seasonAssists: 0, seasonCleanSheets: 0, seasonApps: 0, prevSeasonApps: 15,
              seasonYellows: 0, seasonReds: 0, leagueYellowAccum: 0,
              contractYears: isInitLoan ? (2 + Math.floor(Math.random() * 2)) : (1 + Math.floor(Math.random() * maxInitYrs)), retiringEndOfSeason: false,
              negotiateLockUntilWeek: 0, wageDemandMult: 1.0, preContractClubId: null, isRegen: false, regenTargetOvr: 0, regenSeasonsLeft: 0,
              nat: (rp.nat !== undefined && rp.nat !== null) ? Number(rp.nat) : 0,
              secNat: 0,
              cmId: (rp.cmId !== undefined && rp.cmId !== null) ? Number(rp.cmId) : 0,
            };
            p.wage = rp.wage > 0 ? +Math.max(0.01, (rp.wage * 26) / 1000000).toFixed(2) : FGM.Rating.calcPeriodWage(p, c);
            players[pid] = p; c.roster.push(pid);
          });
          delete c.players; FGM.Rating.autoPickXI(c, players);
          const initWages = FGM.Rating.calcClubWageBill(c, players), initSponsor = FGM.Rating.calcWindowSponsorIncome(c);
          c.budget = +(Math.max(0.1, rawClub.budget !== undefined ? rawClub.budget : 5) + initWages - initSponsor).toFixed(2);
          clubs[c.id] = c;
        });
      });

      FGM.Registry.getEuroPool().forEach(rawClub => {
        if (FGM.Registry.getLeaguesByCountry(rawClub.countryId).length > 0) return;
        const c = deepClone(rawClub); c.isTempEuro = true; c.roster = []; c.lineup = [];
        (rawClub.players || []).forEach((rp, idx) => {
          const pid = `${c.id}_p${idx + 1}`;
          const p = {
            id: pid, name: rp.name, pos: rp.pos, age: rp.age, ovr: rp.ovr,
            pot: rp.pot || rp.ovr, basePot: rp.pot || rp.ovr, seasonStartOvr: rp.ovr,
            peakOvr: Math.max(rp.ovr, rp.pot || rp.ovr), initOvr: rp.ovr,
            baseMarketVal: rp.val > 0 ? +Math.max(0.05, rp.val / 1000000).toFixed(2) : 0,
            rep: rp.rep || 55, worldRep: rp.wrep || 50,
            clubId: c.id, injuredWeeks: 0, injuryType: '', injurySeverity: '', banMatches: 0,
            seasonGoals: 0, seasonAssists: 0, seasonCleanSheets: 0, seasonApps: 0, seasonYellows: 0, seasonReds: 0, leagueYellowAccum: 0,
            contractYears: 3, retiringEndOfSeason: false
          };
          p.wage = rp.wage > 0 ? +Math.max(0.01, (rp.wage * 26) / 1000000).toFixed(2) : FGM.Rating.calcPeriodWage(p);
          players[pid] = p; c.roster.push(pid);
        });
        delete c.players; FGM.Rating.autoPickXI(c, players); clubs[c.id] = c;
      });

      const localReps = {};
      if (mgr.nat1) localReps[Number(mgr.nat1)] = 30;
      if (mgr.nat2 && Number(mgr.nat2) !== Number(mgr.nat1)) localReps[Number(mgr.nat2)] = 20;

      const freeAgents = this.createFreeAgentsPool(players, clubNames);
      const state = {
        season: 1, yearLabel: '2001–2002', week: 1, userClubId, clubs, players, freeAgents,
        manager: {
          name: mgr.name || 'Manager',
          dob: mgr.dob || '1968-06-15',
          nat1: Number(mgr.nat1) || 192,
          nat2: Number(mgr.nat2) || 0,
          mode: mgr.mode || 'CLUB_ONLY',
          allowClubOffers: isNatOnlyStart ? !!mgr.allowClubOffers : true,
          natTeamId: isNatOnlyStart ? Number(selectedId) : 0,
          localReps,
          globalRep: 10,
          manMgt: clamp(Number(mgr.manMgt) || 10, 1, 20),
          tacKnow: clamp(Number(mgr.tacKnow) || 10, 1, 20),
          motivating: clamp(Number(mgr.motivating) || 10, 1, 20),
          discipline: clamp(Number(mgr.discipline) || 10, 1, 20),
          youngsters: clamp(Number(mgr.youngsters) || 10, 1, 20),
          business: clamp(Number(mgr.business) || 10, 1, 20),
          attrXp: { manMgt: 0, tacKnow: 0, motivating: 0, discipline: 0, youngsters: 0, business: 0 },
          stats: { matches: 0, w: 0, d: 0, l: 0, trophies: 0 },
          history: [],
          jobOffers: []
        },
        national: null,
        leagueTables: {}, leagueSchedules: {}, leagueClubIds: {}, calendar: [], winterWindowStart: 27,
        lastWageWindowProcessed: null, uefaRanking: null, euro: null, domesticCups: {},
        splitTiers: {}, clubPhase2League: {}, clubBaseLeagueId: {}, virtualLeagues: {},
        board: null, academyTrial: null, euroHistory: [], leagueHistory: [], financeLog: [],
        incomingOffers: [], news: [], watchlist: [], _assistGoalTick: 0, seasonFinished: false,
        turfRemember: false, userTurfSelectedSeason: 0
      };
      FGM.Registry.getAllLeagues().forEach(l => { state.leagueClubIds[l.id] = l.clubs.map(c => c.id); });
      this.state = state;
      FGM.EuroCups.initUefaRanking(this.state);
      if (FGM.National) FGM.National.initCycle(this.state);
      if (FGM.ManagerAI) FGM.ManagerAI.initManagers(this.state);
      this.setupSeasonData(null, true, null, null);
   if (this.tickManagerJobOffers) {
     this.tickManagerJobOffers();
   }
   this.save();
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
        p.prevSeasonGoals = p.seasonGoals || 0;
        p.prevSeasonAssists = p.seasonAssists || 0;
        p.seasonGoals = 0; p.seasonAssists = 0; p.seasonCleanSheets = 0; p.seasonApps = 0; p.seasonStartOvr = p.ovr;
        p.seasonYellows = 0; p.seasonReds = 0; p.leagueYellowAccum = 0;
        p.banMatches = 0; p.bans = {}; p.yellowAccum = {};
        p.compStats = {};
        p.trophyBoost = p.trophyBoost ? Math.max(0, +(p.trophyBoost * 0.45).toFixed(2)) : 0;
        p.negotiateLockUntilWeek = 0; p.termLockUntilWeek = 0; p.termPending = null;
        p.wageDemandMult = 1.0; p.listedFor = null;
        p.fitness = 100; p.wantsRaise = false; p.raiseWeeks = 0;
     if (p.wantsTransfer && p.clubId === s.userClubId) {
       p.listedFor = 'SELL';
       p.forcedList = true;
     } else {
       p.listedFor = null;
       p.forcedList = false;
     }
     p.wantsTransfer = false; p.renewFailCount = 0; p.unsettledRoleWeeks = 0; p.rejectedOffersCount = 0; p.negPatiencePenalty = 0;
      });

      const splitCandidates = new Set();
      FGM.Registry.getCountries().forEach(c => {
        const byTier = {};
        FGM.Registry.getLeaguesByCountry(c.id).forEach(l => { (byTier[l.tier] = byTier[l.tier] || []).push(l); });
        Object.values(byTier).forEach(groups => {
          if (groups.length < 2) return;
          const isSplit = groups.some(g => g.splitPhase === true) || groups.every(g => (s.leagueClubIds[g.id] || g.clubs).length <= 12);
          if (isSplit) groups.forEach(g => splitCandidates.add(g.id));
        });
      });

      FGM.Registry.getAllLeagues().forEach(l => {
        const cids = s.leagueClubIds[l.id] || [];
        s.leagueTables[l.id] = cids.map(cid => ({ clubId: cid, o: 0, g: 0, b: 0, m: 0, gf: 0, ga: 0, pts: 0 }));
        if (splitCandidates.has(l.id)) {
          s.leagueSchedules[l.id] = cids.length <= 12
            ? this.buildDoubleRoundRobin(cids)
            : this.buildSingleRoundRobin(cids);
        } else {
          s.leagueSchedules[l.id] = this.buildDoubleRoundRobin(cids);
        }
      });

      this.setupSplitTiers();

      const uc = this.getUserClub();
      s.calendar = this.buildSeasonCalendar(s.leagueSchedules, uc?.leagueId, splitCandidates);
	        if (s._postFinalsStartDayOffset && s.calendar && s.calendar.length) {
        const shift = s._postFinalsStartDayOffset;
        s.calendar.forEach(sl => {
          if (sl.dayOffset !== undefined && sl.dayOffset < 20) {
            sl.dayOffset = Math.max(sl.dayOffset, shift);
          }
        });
        s._postFinalsStartDayOffset = 0;
      }
      const janSlot = s.calendar.find(sl => new Date(2000 + s.season, 6, 1 + (sl.dayOffset || 0)).getMonth() === 0);
      s.winterWindowStart = janSlot ? janSlot.week : Math.max(10, Math.round(s.calendar.length * 0.52));

      s.euro = FGM.EuroCups.buildSeasonCups(s, prevStandings, prevCupResults, prevChampions);
      s.domesticCups = FGM.EuroCups.buildCountryCups(s);
      this.assignSeasonTurfPatterns();
      if (uc) {
        this.assignBoardObjective();
        this.generateAcademyTrial();
      }
      this.runAiAcademySelections();
      this.decideSeasonRetirements(isInitialSeason);
      if (FGM.ManagerAI) FGM.ManagerAI.decideSeasonalManagerRetirements(this.state);
      this.processWindowWagesIfNeeded();

      Object.values(s.clubs).forEach(c => {
        if (!c.isTempEuro) c.seasonStartBudget = Math.max(0.5, Number(c.budget) || 0.5);
      });
    },

    processWindowWagesIfNeeded() {
      const s = this.state, win = FGM.Transfer.getWindowStatus(s);
      if (win === 'CLOSED') return;
      const tag = `${s.season}_${win}`;
      if (s.lastWageWindowProcessed === tag) return;
      s.lastWageWindowProcessed = tag;
	     Object.values(s.players).forEach(p => {
     if (p.pendingJoinClubId && s.clubs[p.pendingJoinClubId]) {
       const targetCl = s.clubs[p.pendingJoinClubId];
       const oldCl = p.clubId ? s.clubs[p.clubId] : null;
       if (oldCl) {
         oldCl.roster = oldCl.roster.filter(id => id !== p.id);
         oldCl.lineup = (oldCl.lineup || []).filter(id => id !== p.id);
         FGM.Rating.autoPickXI(oldCl, s.players);
       }
       targetCl.roster.push(p.id);
       p.clubId = targetCl.id;
       p.freeSeasons = 0;
       p.contractYears = p.pendingJoinYears || 3;
       p.wage = p.pendingJoinWage || p.wage;
       if (p.pendingJoinStatus) p.status = p.pendingJoinStatus;
       p.pendingJoinClubId = null;
       if (targetCl.id === s.userClubId) {
         const msg = FGM.L('newsPendingJoinDone', { player: p.name, club: targetCl.name });
         FGM.Transfer.addNews(s, 'TRANSFER', msg, [p.id]);
         FGM.Utils.showToast(FGM.L('toastPendingJoinTitle'), msg);
       }
     }
   });

      // 6 aylık kiralık süresi dolan oyuncuları Kış Tatili başında asıl kulüplerine döndür
      if (win === 'WINTER') {
        Object.values(s.players).forEach(p => {
          if (p.loanFromClubId && p.loanReturnWindow === 'WINTER') {
            const curCl = p.clubId ? s.clubs[p.clubId] : null;
            const parentCl = s.clubs[p.loanFromClubId];
            if (curCl) {
              curCl.roster = curCl.roster.filter(id => id !== p.id);
              curCl.lineup = (curCl.lineup || []).filter(id => id !== p.id);
              FGM.Rating.autoPickXI(curCl, s.players);
            }
            if (parentCl) {
              parentCl.roster.push(p.id);
              p.clubId = parentCl.id;
              FGM.Rating.autoPickXI(parentCl, s.players);
            } else {
              p.clubId = null;
              s.freeAgents.push(p.id);
            }
            const wasUser = (curCl && curCl.id === s.userClubId) || (parentCl && parentCl.id === s.userClubId);
            p.loanFromClubId = null;
            p.loanWagePct = null;
            p.loanMonths = null;
            p.loanReturnWindow = null;
            if (wasUser) {
              FGM.Transfer.addNews(s, 'TRANSFER', FGM.L('newsLoanReturnedWinter', { player: p.name, toClub: parentCl ? parentCl.name : FGM.L('freeWord') }), [p.id]);
            }
          }
        });
      }

      Object.values(s.clubs).forEach(c => {
        if (c.isTempEuro) return;
        const sponsor = FGM.Rating.calcWindowSponsorIncome(c), wageBill = FGM.Rating.calcClubWageBill(c, s.players);
        c.budget = +(c.budget + sponsor - wageBill).toFixed(2);
        if (c.id === s.userClubId) {
          const wLbl = win === 'SUMMER' ? FGM.L('winSummerLbl') : FGM.L('winWinterLbl');
          s.financeLog.unshift({ week: s.week, season: s.season, text: `${wLbl} ${FGM.L('finSponsor')}`, amount: +sponsor });
          s.financeLog.unshift({ week: s.week, season: s.season, text: `${wLbl} ${FGM.L('finWages')}`, amount: -wageBill });
        } else if (c.budget < sponsor * 0.6) {
          c.budget = +(Math.max(0.12, sponsor * 0.75)).toFixed(3);
        }
      });

      const userClub = this.getUserClub();
      if (userClub && userClub.budget < 0) FGM.Utils.showToast(FGM.L('toastDebtAlert'), FGM.Utils.fmtMoney(userClub.budget));
      this.save();
    },

    quickFixLineup() {
      const s = this.state, club = this.getUserClub();
      if (!club || !club.lineup) return { fixed: 0, logs: [] };
      const next = this.getUserNextMatch();
      const nextComp = next ? (next.comp === 'CUP' ? 'CUP' : (next.comp === 'CL' ? 'CL' : (next.comp === 'UEFA' ? 'UEFA' : 'LEAGUE'))) : null;

      const slots = FGM.Rating.FORMATION_442, used = new Set(club.lineup), logs = [];
      const squad = FGM.Rating.getClubPlayers(club, s.players);
      club.lineup.forEach((pid, idx) => {
        const cur = s.players[pid];
        if (cur && FGM.Rating.isPlayerAvailable(cur, nextComp)) return;
        const slotPos = slots[idx], avail = squad.filter(c => !used.has(c.id) && FGM.Rating.isPlayerAvailable(c, nextComp));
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

	   rotateTiredLineup(threshold = 68) {
      const s = this.state, club = this.getUserClub();
      if (!club || !club.lineup) return { rotated: 0, logs: [] };
      const slots = FGM.Rating.FORMATION_442, used = new Set(club.lineup), logs = [];
      const squad = FGM.Rating.getClubPlayers(club, s.players);

      club.lineup.forEach((pid, idx) => {
        const cur = s.players[pid];
        const curFit = cur && cur.fitness !== undefined ? cur.fitness : 100;
        if (!cur || !FGM.Rating.isPlayerAvailable(cur) || curFit >= threshold) return;

        const slotPos = slots[idx];
        const cands = squad.filter(c => {
          if (used.has(c.id) || !FGM.Rating.isPlayerAvailable(c)) return false;
          const cFit = c.fitness !== undefined ? c.fitness : 100;
          if (cFit < Math.max(75, curFit + 12)) return false;
          if (slotPos === 'KL') return c.pos === 'KL';
          return c.pos !== 'KL';
        });
        if (!cands.length) return;

        cands.sort((a, b) =>
          ((b.pos === slotPos ? 1 : 0) - (a.pos === slotPos ? 1 : 0)) ||
          (FGM.Rating.getEffectiveOvr(b, slotPos) - FGM.Rating.getEffectiveOvr(a, slotPos)) ||
          ((b.fitness ?? 100) - (a.fitness ?? 100))
        );

        const rep = cands[0];
        used.delete(pid);
        used.add(rep.id);
        club.lineup[idx] = rep.id;
        logs.push(`${cur.name} (%${Math.round(curFit)}) → ${rep.name} (%${Math.round(rep.fitness ?? 100)})`);
      });

      if (!club.captainId || !club.lineup.includes(club.captainId)) {
        const capCand = club.lineup.map(id => s.players[id]).filter(Boolean).sort((a, b) => (b.ovr + b.age * 0.25) - (a.ovr + a.age * 0.25))[0];
        if (capCand) club.captainId = capCand.id;
      }
      if (logs.length) this.save();
      return { rotated: logs.length, logs };
    },
	

    getUserClub() { return this.state ? this.state.clubs[this.state.userClubId] : null; },
    isUserInDebt() { const c = this.getUserClub(); return c ? c.budget < 0 : false; },
    getCurrentCalendarSlot() { const s = this.state; return (!s || s.week - 1 >= s.calendar.length) ? null : s.calendar[s.week - 1]; },

    getUserNextMatch() {
      const s = this.state, slot = this.getCurrentCalendarSlot();
      if (!slot || slot.type === 'PRESEASON' || slot.type === 'WINTER_BREAK') return null;
      const uid = s.userClubId;
	  if (!uid) return null;

      if (slot.type === 'LEAGUE_EXTRA') {
        const uc = this.getUserClub(), activeLid = this.getClubActiveLeagueId(uc);
        if (activeLid !== slot.leagueId) return null;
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
        const uc = this.getUserClub(), activeLid = this.getClubActiveLeagueId(uc);
        const lr = slot.roundsByLeague ? slot.roundsByLeague[activeLid] : slot.leagueRound;
        if (lr === undefined) return null;
        const roundMatches = s.leagueSchedules[activeLid]?.[lr];
        const pair = roundMatches ? roundMatches.find(m => m[0] === uid || m[1] === uid) : null;
        if (!pair) return null;
        return { comp: 'LEAGUE', leagueId: activeLid, leagueRound: lr, homeId: pair[0], awayId: pair[1], oppId: pair[0] === uid ? pair[1] : pair[0], isHome: pair[0] === uid, knockout: false, stadium: `${s.clubs[pair[0]].stadium || s.clubs[pair[0]].name + ' Arena'}` };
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
      if (!s.leagueTables[leagueId]) return;
      s.leagueTables[leagueId].sort((a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf || (s.clubs[b.clubId]?.reputation || 50) - (s.clubs[a.clubId]?.reputation || 50));
    },

    simSingleMatch(idA, idB, knockout = false) {
      const s = this.state, cA = s.clubs[idA], cB = s.clubs[idB];
      const getUnitRatings = (club) => {
        if (!club.lineup || club.lineup.length !== 11) FGM.Rating.autoPickXI(club, s.players);
        const slots = FGM.Rating.FORMATION_442;
        let gk = 55, defSum = 0, defN = 0, attSum = 0, attN = 0, fitSum = 0, fitN = 0;
        (club.lineup || []).forEach((pid, idx) => {
          const p = s.players[pid];
          if (!p) return;
          const slot = slots[idx];
          let eff = FGM.Rating.getEffectiveOvr(p, slot);
          if (!FGM.Rating.isPlayerAvailable(p)) eff = Math.max(30, eff - 22);
          fitSum += (p.fitness !== undefined ? p.fitness : 100);
          fitN++;
          if (slot === 'KL') gk = eff;
          else if (slot === 'DEF') { defSum += eff; defN++; }
          else { attSum += eff; attN++; }
        });
        const defAvg = defN ? defSum / defN : 55;
        const attAvg = attN ? attSum / attN : 55;
        const fitAvg = fitN ? fitSum / fitN : 100;
        const overall = FGM.Rating.calcClubRating(club, s.players);
        // Hücum gücü (OS+FV ağırlıklı), Savunma gücü (DEF + Kaleci ağırlıklı)
        const sb = FGM.Rating.getLineupStarBonuses(club, s.players);
        const starAttBonus = (sb.midStars || 0) * 0.65 + (sb.fwdStars || 0) * 1.15;
        const starDefBonus = (sb.gkStars || 0) * 1.40 + (sb.defStars || 0) * 0.75;
        const attack = overall * 0.45 + attAvg * 0.55 + starAttBonus;
        const defense = overall * 0.40 + defAvg * 0.40 + gk * 0.20 + starDefBonus;
        const fitPenalty = fitAvg < 72 ? ((72 - fitAvg) * 0.12) : 0;
        const mgr = FGM.ManagerAI?.getClubManager?.(club, s);
        const tacBonus = mgr ? ((mgr.tacKnow - 10) * 0.25) : 0;
        const motiBonus = (mgr && knockout) ? ((mgr.motivating - 10) * 0.20) : 0;
        return {
          attack: attack - fitPenalty + tacBonus + motiBonus,
          defense: defense - fitPenalty + tacBonus + motiBonus
        };
      };

      const uA = getUnitRatings(cA);
      const uB = getUnitRatings(cB);

      // Ev sahibi avantajı (+1.8 hücum, +1.2 savunma)
      const diffA = ((uA.attack + 1.8) - (uB.defense)) / 8.5;
      const diffB = ((uB.attack) - (uA.defense + 1.2)) / 8.5;

      // Üstel gol beklentisi: Dengeli maçlarda ~1.35 vs 1.15, büyük farklarda ~2.9 vs 0.45
      const lamA = clamp(1.32 * Math.exp(diffA * 0.52), 0.32, 3.8);
      const lamB = clamp(1.14 * Math.exp(diffB * 0.52), 0.28, 3.5);

      const sample = lam => {
        let g = 0, p = Math.exp(-lam), sum = p, u = Math.random();
        while (u > sum && g < 8) { g++; p *= lam / g; sum += p; }
        return g;
      };

      let sA = sample(lamA), sB = sample(lamB);
      if (!knockout) return { sA, sB, winnerId: sA > sB ? idA : (sB > sA ? idB : null), note: '' };
      if (sA !== sB) return { sA, sB, winnerId: sA > sB ? idA : idB, note: '' };

      // Uzatma (30 dk): Gol olma ihtimali iki takımın toplam hücum gücüne bağlı (~%58)
      const pA = clamp(0.5 + (lamA - lamB) * 0.14, 0.22, 0.78);
      if (Math.random() < 0.58) {
        if (Math.random() < pA) sA++; else sB++;
        return { sA, sB, winnerId: sA > sB ? idA : idB, note: 'GG' };
      }
      return { sA, sB, winnerId: Math.random() < pA ? idA : idB, note: 'PEN' };
    },

    addCompStat(p, compType, field, inc = 1) {
      if (!p || !compType) return;
      p.compStats = p.compStats || {};
      p.compStats[compType] = p.compStats[compType] || { apps: 0, g: 0, a: 0, cs: 0, yc: 0, rc: 0 };
      p.compStats[compType][field] = (p.compStats[compType][field] || 0) + inc;
    },

  awardPlayerCard(p, isRed, compType, club) {
    if (!p || !compType) return;
    p.bans = p.bans || {};
    p.yellowAccum = p.yellowAccum || {};

    if (isRed) {
      p.seasonReds = (p.seasonReds || 0) + 1;
      this.addCompStat(p, compType, 'rc', 1);
      p.bans[compType] = (p.bans[compType] || 0) + 1;
      if (club && club.id === this.state.userClubId) {
        FGM.Transfer.addNews(this.state, 'RETIRE', FGM.L('newsRedCard', { player: p.name, club: club.short }), [p.id]);
        FGM.Utils.showToast(FGM.L('toastRedCardTitle'), FGM.L('toastRedCardSub', { player: p.name }));
      }
    } else {
      p.seasonYellows = (p.seasonYellows || 0) + 1;
      this.addCompStat(p, compType, 'yc', 1);
      p.yellowAccum[compType] = (p.yellowAccum[compType] || 0) + 1;
      const limit = compType === 'LEAGUE' ? 4 : 3;
      if (p.yellowAccum[compType] >= limit) {
        p.yellowAccum[compType] -= limit;
        p.bans[compType] = (p.bans[compType] || 0) + 1;
        if (club && club.id === this.state.userClubId) {
          FGM.Transfer.addNews(this.state, 'RETIRE', FGM.L('news4Yellows', { player: p.name, club: club.short }), [p.id]);
          FGM.Utils.showToast(FGM.L('toast4YellowsTitle'), FGM.L('toast4YellowsSub', { player: p.name }));
        }
      }
    }
  },

    maybeAwardAssist(clubId, scorerId = null, compType = 'LEAGUE') {
      const s = this.state, c = s.clubs[clubId];
      if (!c) return;
      s._assistGoalTick = ((s._assistGoalTick || 0) + 1) % 3;
      if (s._assistGoalTick !== 0) return;
      const excl = this._liveExcludedIds || new Set();
	  const xi = (c.lineup || []).map(id => s.players[id]).filter(p => p && !excl.has(p.id)), pool = xi.length ? xi : FGM.Rating.getClubPlayers(c, s.players).filter(p => !excl.has(p.id));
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
      p.bans = p.bans || {};
      if (xiSet.has(pid) && FGM.Rating.isPlayerAvailable(p, compType)) {
        p.seasonApps = (p.seasonApps || 0) + 1; this.addCompStat(p, compType, 'apps', 1);
        playedIds.push(pid);
        if (this._playedThisSlot) this._playedThisSlot.add(pid);
      } else if ((p.bans[compType] || 0) > 0) {
        p.bans[compType] = Math.max(0, p.bans[compType] - 1);
      }
    });

    if (goalsAgainst === 0) {
      (c.lineup || []).forEach((pid, idx) => {
        const pl = s.players[pid];
        if (!pl || !FGM.Rating.isPlayerAvailable(pl)) return;
        const prim = FGM.Rating.parsePosParts(pl.pos).primary;
        if (idx === 0 && prim === 'KL') {
          pl.seasonCleanSheets = (pl.seasonCleanSheets || 0) + 1;
          this.addCompStat(pl, compType, 'cs', 1);
        } else if (prim === 'DEF') {
          pl.seasonCleanSheets = (pl.seasonCleanSheets || 0) + 1;
        }
      });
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
            cand.injuredWeeks = dur; cand.injuredDays = dur * 7; cand.injuryOrigWeeks = dur; cand.injuryType = injKey; cand.injurySeverity = cat.severity;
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
      if (!tbl) return;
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
      this.awardMatchFinance('LEAGUE', idA, idB, sA, sB, leagueId, null);
      FGM.ManagerAI?.recordMatchOutcome?.(idA, idB, sA, sB, s);
    },

    awardMatchFinance(comp, homeId, awayId, sHome, sAway, lid = null, winnerId = null) {
      const s = this.state;
      const cHome = s.clubs[homeId], cAway = s.clubs[awayId];
      if (!cHome || !cAway) return;

      const calcSideEconomy = (club) => {
        const rMult = FGM.EuroCups.getCountryEconMult(club.countryId, s);
        const meta = lid ? this.getLeagueMeta(lid) : FGM.Registry.getLeague(club.leagueId);
        const tier = meta?.tier || 1;
        const tMult = tier === 1 ? 1.0 : (tier === 2 ? 0.36 : (tier === 3 ? 0.15 : 0.07));
        const repFactor = Math.pow(Math.max(0.10, ((club.reputation || 50) - 40) / 55), 1.45);
        const repScale = 0.55 + repFactor * 0.75;
        return { rMult, tier, tMult, repFactor, repScale };
      };

      // 1. İç Saha Gişe / Stadyum Geliri (Ev sahibi her kulüp alır)
      if (!cHome.isTempEuro) {
        const eh = calcSideEconomy(cHome);
        let gate = 0;
        if (comp === 'CL') {
          gate = +(0.24 + eh.repFactor * 0.40).toFixed(3); // 240k € - 640k €
        } else if (comp === 'UEFA') {
          gate = +(0.09 + eh.repFactor * 0.18).toFixed(3); // 90k € - 270k €
        } else if (comp === 'CUP') {
          const minCupG = eh.tier === 1 ? 0.015 : (eh.tier === 2 ? 0.008 : (eh.tier === 3 ? 0.005 : 0.003));
          gate = +Math.max(minCupG, (0.014 + eh.repFactor * 0.09) * eh.rMult * eh.tMult).toFixed(3);
        } else {
          const minLgG = eh.tier === 1 ? 0.018 : (eh.tier === 2 ? 0.009 : (eh.tier === 3 ? 0.005 : 0.003));
          gate = +Math.max(minLgG, (0.018 + eh.repFactor * 0.11) * eh.rMult * eh.tMult).toFixed(3);
        }
        cHome.budget = +(cHome.budget + gate).toFixed(3);
        if (cHome.id === s.userClubId) {
          s.financeLog.unshift({ week: s.week, season: s.season, text: `${FGM.L('finHomeGate')} (${cHome.short}-${cAway.short})`, amount: +gate });
        }
      }

      // 2. Galibiyet & Beraberlik Primleri (Hem ev sahibi hem deplasman, hem AI hem kullanıcı)
      const creditResult = (club, opp, gf, ga, isWinner) => {
        if (!club || club.isTempEuro) return;
        const ec = calcSideEconomy(club);
        const won = isWinner !== null ? isWinner : (gf > ga);
        const draw = !won && gf === ga;
        if (!won && !draw) return;

        let prize = 0;
        let logText = '';

        if (comp === 'CL') {
          prize = won ? 0.50 : 0.20;
          logText = won ? FGM.L('finClGroupWin') : `${FGM.L('clLabel')} (${cHome.short} ${sHome}-${sAway} ${cAway.short})`;
        } else if (comp === 'UEFA') {
          prize = won ? 0.25 : 0.10;
          logText = won ? FGM.L('finUefaWin') : `${FGM.L('uefaLabel')} (${cHome.short} ${sHome}-${sAway} ${cAway.short})`;
        } else if (comp === 'CUP') {
          if (!won) return;
          const minCupW = ec.tier === 1 ? 0.045 : (ec.tier === 2 ? 0.025 : (ec.tier === 3 ? 0.014 : 0.008));
          prize = +Math.max(minCupW, 0.11 * ec.repScale * ec.rMult * ec.tMult).toFixed(3);
          logText = `🏆 ${FGM.L('domCupWord')} (${cHome.short} ${sHome}-${sAway} ${cAway.short})`;
        } else {
          const minW = ec.tier === 1 ? 0.030 : (ec.tier === 2 ? 0.016 : (ec.tier === 3 ? 0.009 : 0.005));
          const minD = ec.tier === 1 ? 0.012 : (ec.tier === 2 ? 0.006 : (ec.tier === 3 ? 0.0035 : 0.002));
          prize = won
            ? +Math.max(minW, 0.095 * ec.repScale * ec.rMult * ec.tMult).toFixed(3)
            : +Math.max(minD, 0.038 * ec.repScale * ec.rMult * ec.tMult).toFixed(3);
          logText = won
            ? `${FGM.L('finLeagueWin')} (${cHome.short} ${sHome}-${sAway} ${cAway.short})`
            : `${FGM.L('finLeagueDraw')} (${cHome.short} ${sHome}-${sAway} ${cAway.short})`;
        }

        if (prize > 0) {
          club.budget = +(club.budget + prize).toFixed(3);
          if (club.id === s.userClubId) {
            s.financeLog.unshift({ week: s.week, season: s.season, text: logText, amount: +prize });
          }
        }
      };

      const homeWon = winnerId ? (winnerId === homeId) : (sHome > sAway);
      const awayWon = winnerId ? (winnerId === awayId) : (sAway > sHome);
      creditResult(cHome, cAway, sHome, sAway, winnerId ? homeWon : null);
      creditResult(cAway, cHome, sAway, sHome, winnerId ? awayWon : null);
    },

    prepareConcurrentMatches(userMatch) {
      const s = this.state, slot = this.getCurrentCalendarSlot(), list = [], preSimMap = {};
      if (!slot || slot.type === 'PRESEASON' || slot.type === 'WINTER_BREAK') return { list, preSimMap };

      if (slot.type === 'CUP' && userMatch) {
        const cup = s.domesticCups && s.domesticCups[userMatch.countryId];
        if (cup && cup.phase === slot.cupPhase) {
          const arr = cup.phase === 'FINAL' ? (cup.final ? [cup.final] : []) : (cup[cup.phase.toLowerCase()] || []);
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
        const lgMeta = this.getLeagueMeta(lid);
        (s.leagueSchedules[lid]?.[userMatch.leagueRound] || []).forEach(([a, b]) => {
          if (a === s.userClubId || b === s.userClubId) return;
          const res = this.simSingleMatch(a, b, false); preSimMap[`${a}_${b}`] = res;
          if (list.length < 5) list.push({ idA: a, idB: b, res, label: lgMeta ? FGM.T(lgMeta.name) : lid, events: this.makeGoalTimeline(res.sA, res.sB, '') });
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
      const s = this.state;
      if (!m.winner) return;
      const winner = s.clubs[m.winner], loser = s.clubs[m.winner === m.a ? m.b : m.a];
      if (!winner || !loser) return;

      const isQualPhase = isQualifying || (comp === 'CL' && (phase === 'Q2' || phase === 'Q3')) || (comp === 'UEFA' && phase === 'Q');
      if (isQualPhase) {
        FGM.EuroCups.addCoeffPoints(s, winner.id, 2.0);
        FGM.EuroCups.addCoeffPoints(s, loser.id, 0.5);
      } else {
        FGM.EuroCups.addCoeffPoints(s, winner.id, 3.5);
        FGM.EuroCups.addCoeffPoints(s, loser.id, 1.0);
      }

      const repDiff = (loser.reputation || 65) - (winner.reputation || 65);
      if (repDiff >= 12 && (winner.reputation || 65) < 83) {
        loser.reputation = clamp((loser.reputation || 65) - 3, 40, 97);
        winner.reputation = clamp((winner.reputation || 65) + 2, 40, 83);
      } else if (repDiff >= 7 && (winner.reputation || 65) < 83) {
        loser.reputation = clamp((loser.reputation || 65) - 2, 40, 97);
        winner.reputation = clamp((winner.reputation || 65) + 1, 40, 83);
      } else if (repDiff >= 3) {
        loser.reputation = clamp((loser.reputation || 65) - 1, 40, 97);
      }

      let repGain = 0, cashBonus = 0, stageKey = '';
      if (comp === 'CL') {
        if (phase === 'Q3') { repGain = 1; cashBonus = 3.5; stageKey = 'finClGroupBonus'; }
        else if (phase === 'R16') { repGain = 1; cashBonus = 2.5; stageKey = 'finClQfBonus'; }
        else if (phase === 'QF') { repGain = 1; cashBonus = 3.2; stageKey = 'finClSfBonus'; }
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
      if (repGain > 0) {
        const maxCap = phase === 'FINAL' ? 97 : 83;
        if ((winner.reputation || 65) < maxCap) {
          winner.reputation = clamp((winner.reputation || 65) + repGain, 40, maxCap);
        }
      }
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
          this.awardMatchFinance('CUP', m.a, m.b, m.sA, m.sB, null, m.winner);
        });
        FGM.EuroCups.advanceCountryCupIfNeeded(cup, s);
        if (cup.phase === 'DONE' && cup.championId && s.clubs[cup.championId]) {
          const champ = s.clubs[cup.championId], rUp = cup.runnerUpId ? s.clubs[cup.runnerUpId] : null;
          const mult = FGM.EuroCups.getCountryEconMult(cup.countryId, s), cPrize = +(1.4 * mult).toFixed(2), rPrize = +(0.6 * mult).toFixed(2);
          champ.budget = +(champ.budget + cPrize).toFixed(2);
          if ((champ.reputation || 65) < 80) {
            champ.reputation = clamp((champ.reputation || 65) + ((champ.reputation || 65) < 72 ? 2 : 1), 40, 80);
          }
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
      const activeLid = this.getClubActiveLeagueId(club);
      const baseLg = FGM.Registry.getLeague(club.leagueId);
      const splitSt = baseLg ? s.splitTiers?.[`${baseLg.countryId}_T${baseLg.tier}`] : null;
      const isInPromoGroup = activeLid !== club.leagueId && s.virtualLeagues?.[activeLid]?.isPromoLeague;

      if (isInPromoGroup) {
        b.confidence = clamp(Math.max(70, b.confidence + 2), 0, 100);
        b.warningIssued = false;
        return;
      }

      // 2 aşamalı ligde 2. devreye geçilmiş ama kullanıcı Yükselme Ligi'ne kalamamışsa
      if (splitSt && splitSt.phase === 2 && b.labelKey === 'boardObjPromoGroup') {
        b.confidence = clamp(b.confidence - 2, 0, 100);
        if (b.confidence <= 10 && b.warningIssued) b.sacked = true;
        return;
      }

      const tbl = s.leagueTables[activeLid] || [], rankIdx = tbl.findIndex(r => r.clubId === club.id);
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
      const s = this.state;
      if (!s || !s.clubs) return;

      Object.values(s.clubs).forEach(club => {
        if (!club || club.isTempEuro || !club.roster) return;
        const isUser = club.id === s.userClubId;
        const cMgr = FGM.ManagerAI?.getClubManager?.(club, s);
        const manBonus = cMgr ? Math.max(0, (cMgr.manMgt || 10) - 10) : 0;
        const busBonus = cMgr ? Math.max(0, (cMgr.business || 10) - 10) : 0;
        const crisisWeeksLimit = 8 + Math.floor(manBonus * 0.4);
        const demandMultLimit = 1.25 + manBonus * 0.015;
        const xiSet = new Set(club.lineup || []);

        club.roster.forEach(pid => {
          const p = s.players[pid];
          if (!p || p.loanFromClubId || p.retiringEndOfSeason || p.preContractClubId || p.wantsTransfer) return;
          if (p.raiseResolvedSeason === s.season) return;

          if (p.wantsRaise) {
            p.raiseWeeks = (p.raiseWeeks || 0) + 1;

            // AI Kulüp: Kriz büyümeden önce oyuncuyla masaya oturup anlaşmayı dener
            if (!isUser && p.raiseWeeks === 2) {
              const expW = FGM.Rating.getExpectedWage(p, 'RENEW', club);
              const wageBill = FGM.Rating.calcClubWageBill(club, s.players);
              const isValued = xiSet.has(p.id) || (p.seasonApps || 0) >= 8 || (p.ovr || 50) >= (club.reputation || 65) - 4;
              const canAfford = club.budget > wageBill * 0.65 && expW <= wageBill * 0.22;

              if (isValued && canAfford) {
                const agreeChance = clamp(65 + manBonus * 2 + busBonus * 1.5, 50, 92);
                if (Math.random() * 100 < agreeChance) {
                  p.wage = expW;
                  if ((p.contractYears || 1) <= 1) {
                    p.contractYears = FGM.Rating.getContractPreference(p).idealYears;
                  }
                  p.wantsRaise = false;
                  p.raiseWeeks = 0;
                  p.raiseResolvedSeason = s.season;
                  return;
                }
              }
            }

            if (p.raiseWeeks >= crisisWeeksLimit) {
              p.wantsRaise = false;
              p.wantsTransfer = true;
              p.listedFor = 'SELL';
              if (isUser || p.ovr >= 78 || (s.watchlist || []).includes(p.id)) {
                FGM.Transfer.addNews(s, 'INTEREST', FGM.L('newsRaiseCrisis', { player: p.name, club: club.short }), [p.id]);
              }
              if (isUser) {
                FGM.Utils.showToast(FGM.L('toastRaiseCrisisTitle'), FGM.L('toastRaiseCrisisSub', { player: p.name }));
              }
            }
            return;
          }

          const g = p.seasonGoals || 0, a = p.seasonAssists || 0, cs = p.seasonCleanSheets || 0;
          const hotPerf = (p.pos === 'FV' && g >= 12) || (p.pos === 'OS' && (g + a) >= 10) || (p.pos === 'KL' && cs >= 10) || (p.pos === 'DEF' && (g + a) >= 5);
          if (!hotPerf) return;

          const expW = FGM.Rating.getExpectedWage(p);
          if (expW >= (p.wage || 0.02) * demandMultLimit) {
            p.wantsRaise = true;
            p.raiseWeeks = 0;
            if (isUser) {
              FGM.Transfer.addNews(s, 'INTEREST', FGM.L('newsRaiseDemand', { player: p.name, club: club.short }), [p.id]);
              FGM.Utils.showToast(FGM.L('toastRaiseDemandTitle'), FGM.L('toastRaiseDemandSub', { player: p.name }));
            }
          }
        });
      });
    },

    checkSquadRoleHappiness() {
      const s = this.state;
      if (!s || !s.clubs || s.week < 14) return;

      Object.values(s.clubs).forEach(club => {
        if (!club || club.isTempEuro || !club.roster) return;
        const isUser = club.id === s.userClubId;
        const cMgr = FGM.ManagerAI?.getClubManager?.(club, s);
        const manBonus = cMgr ? Math.max(0, (cMgr.manMgt || 10) - 10) : 0;
        const calmBonus = cMgr ? Math.max(0, Math.round(((cMgr.manMgt || 10) + (cMgr.discipline || 10)) / 2) - 10) : 0;
        const warnWeek = 5 + Math.floor(calmBonus * 0.3);
        const exitWeek = 10 + Math.floor(calmBonus * 0.5);

        const xiSet = new Set(club.lineup || []);
        const clubOvr = FGM.Rating.calcClubRating(club, s.players);

        club.roster.forEach(pid => {
          const p = s.players[pid];
          if (!p || p.loanFromClubId || p.retiringEndOfSeason || p.preContractClubId || p.wantsTransfer) return;

          // İlk 11'de oynuyorsa veya sakat/cezalıysa rol huzursuzluğu oluşmaz
          if ((p.injuredWeeks || 0) > 0 || (p.banMatches || 0) > 0 || xiSet.has(pid)) {
            p.unsettledRoleWeeks = 0;
            return;
          }

          const st = Number(p.status) || 4;
          const age = Number(p.age) || 25;
          const pot = Number(p.pot || p.peakOvr || p.ovr) || 50;
          const wantsPlayToGrow = age < 30 && pot > (p.ovr || 50) && (p.ovr || 50) >= (clubOvr - 6);

          if (st !== 1 && st !== 2 && !wantsPlayToGrow) {
            p.unsettledRoleWeeks = 0;
            return;
          }

          const minApps = st === 1
            ? Math.floor((s.week - 5) * 0.45)
            : (st === 2 ? Math.floor((s.week - 5) * 0.30) : Math.floor((s.week - 6) * 0.22));

          // Düzenli forma şansı buluyorsa huzursuzluk sıfırlanır
          if ((p.seasonApps || 0) >= Math.max(3, minApps)) {
            p.unsettledRoleWeeks = 0;
            return;
          }

          p.unsettledRoleWeeks = (p.unsettledRoleWeeks || 0) + 1;

          if (isUser) {
            if (p.unsettledRoleWeeks === warnWeek) {
              const roleLbl = FGM.Rating.getRoleLabel(st, false);
              FGM.Transfer.addNews(s, 'INTEREST', FGM.L('roleUnsettledMsg', { name: p.name, role: roleLbl }), [p.id]);
              FGM.Utils.showToast(FGM.L('roleUnsettledTitle'), `${p.name} (${roleLbl})`);
            } else if (p.unsettledRoleWeeks >= exitWeek) {
              p.wantsTransfer = true;
              p.listedFor = 'SELL';
              FGM.Transfer.addNews(s, 'INTEREST', FGM.L('newsWantsTransfer', { player: p.name, club: club.short }), [p.id]);
            }
            return;
          }

          // AI Kulüp: Oyuncu oynamıyorsa önce kulüp planlarında tutulup tutulmayacağına bakar ve uzlaşmayı dener
          if (p.unsettledRoleWeeks === warnWeek) {
            const clubWantsToKeep = (age <= 24 && pot >= clubOvr) || (p.ovr >= clubOvr - 2);
            if (clubWantsToKeep) {
              const talkChance = clamp(52 + manBonus * 3, 45, 85);
              if (Math.random() * 100 < talkChance) {
                p.status = age <= 23 ? 5 : 3; // Genç Yetenek veya Rotasyon rolüne ikna edildi
                p.unsettledRoleWeeks = 0;
                return;
              }
            }
          }

          if (p.unsettledRoleWeeks >= exitWeek) {
            // Kulüp gerekli görmüyorsa veya ikna edemediyse devre arasında satmaya / kiralamaya açık hale gelir
            p.wantsTransfer = true;
            p.listedFor = (age <= 23 && pot >= clubOvr) ? 'LOAN' : 'SELL';
            if (p.ovr >= 78 || (s.watchlist || []).includes(p.id)) {
              FGM.Transfer.addNews(s, 'INTEREST', FGM.L('newsWantsTransfer', { player: p.name, club: club.short }), [p.id]);
            }
          }
        });
      });
    },
	
		 advanceCalendarInjuries(slot) {
	   const s = this.state, nextSlot = s.calendar[s.week];
	   const curDay = slot.dayOffset !== undefined ? slot.dayOffset : (s.week - 1) * 7;
	   const nextDay = nextSlot && nextSlot.dayOffset !== undefined ? nextSlot.dayOffset : curDay + 7;
	   const daysPassed = Math.max(1, nextDay - curDay);

	   const justInj = this._justInjuredThisSlot || new Set();
	   Object.values(s.players).forEach(p => {
		 if ((p.injuredWeeks || 0) <= 0 || justInj.has(p.id)) return;

		 // Eski kayıtlarla tam uyumluluk için injuredDays yoksa injuredWeeks * 7'den başlat
		 if (p.injuredDays === undefined || p.injuredDays === null) {
		   p.injuredDays = p.injuredWeeks * 7;
		 }

		 p.injuredDays = Math.max(0, p.injuredDays - daysPassed);
		 p.injuredWeeks = p.injuredDays > 0 ? Math.ceil(p.injuredDays / 7) : 0;

      if (p.injuredWeeks === 0) {
        const origW = p.injuryOrigWeeks || (p.injurySeverity === 'injSevLight' ? 2 : 4);
        const returnFit = origW >= 3
          ? (60 + Math.floor(Math.random() * 11)) // 3 hafta ve üzeri -> %60 - %70 arası
          : (75 + Math.floor(Math.random() * 11)); // 3 haftadan az -> %75 - %85 arası
        p.fitness = Math.min(p.fitness !== undefined ? p.fitness : 100, returnFit);

        p.injuredDays = 0;
        p.injuryOrigWeeks = 0;
        p.injuryType = '';
        p.injurySeverity = '';
        if (p.clubId === s.userClubId) {
          FGM.Utils.showToast(FGM.L('toastInjHealed'), FGM.L('toastInjHealedSub', { player: p.name }));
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
      this._liveExcludedIds = new Set([...(metrics.bannedPlayerIds || []), ...(metrics.oppBannedPlayerIds || [])]);
      const slotComp = slot.type === 'CUP' ? 'CUP' : (slot.type === 'EURO' || slot.type === 'EURO_Q' ? 'CL' : 'LEAGUE');
      Object.values(s.clubs).forEach(c => {
        if (!c.isTempEuro && c.id !== s.userClubId) FGM.Rating.autoPickXI(c, s.players, slotComp);
      });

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
        const userActiveLid = this.getClubActiveLeagueId(this.getUserClub());
        roundMatches.forEach(([a, b]) => {
          if (userMatch && slot.leagueId === userMatch.leagueId && (a === s.userClubId || b === s.userClubId)) {
            const sA = a === s.userClubId ? userGoals : oppGoals, sB = b === s.userClubId ? userGoals : oppGoals;
            this.recordLeagueResult(slot.leagueId, a, b, sA, sB, false, slot.leagueRound);
          } else {
            const res = preSimMap[`${a}_${b}`] || this.simSingleMatch(a, b, false);
            this.recordLeagueResult(slot.leagueId, a, b, res.sA, res.sB, true, slot.leagueRound);
          }
        });
        if (slot.leagueId === userActiveLid) this.updateBoardConfidenceAfterLeagueRound();
      } else if (slot.type === 'LEAGUE') {
        const rMap = slot.roundsByLeague || {};
        const userActiveLid = this.getClubActiveLeagueId(this.getUserClub());
        Object.keys(rMap).forEach(lid => {
          const lr = rMap[lid], roundMatches = s.leagueSchedules[lid]?.[lr];
          if (!roundMatches) return;
          roundMatches.forEach(([a, b]) => {
            if (userMatch && lid === userMatch.leagueId && (a === s.userClubId || b === s.userClubId)) {
              const sA = a === s.userClubId ? userGoals : oppGoals, sB = b === s.userClubId ? userGoals : oppGoals;
              this.recordLeagueResult(lid, a, b, sA, sB, false, lr);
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
        if (rMap[userActiveLid] !== undefined || (slot.silentExtraRounds || []).some(ex => ex.leagueId === userActiveLid)) {
          this.updateBoardConfidenceAfterLeagueRound();
        }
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
            pl.bans = pl.bans || {};
            pl.bans[uComp] = (pl.bans[uComp] || 0) + 1;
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
            pl.bans = pl.bans || {};
            pl.bans[uComp] = (pl.bans[uComp] || 0) + 1;
          }
        });
      }

      this._skipCardsForClubId = null;
      this._liveExcludedIds = null;
      this.applyWeeklyFitnessRecovery(slot);
      this.advanceCalendarInjuries(slot);
      this.processWeeklyPlayerDevelopment(slot);
      this.checkMidseasonWageRaises();
      this.checkSquadRoleHappiness();
      this.checkSplitTiersPhaseTransition();
      Object.values(s.clubs).forEach(c => {
        if (!c.isTempEuro && c.id !== s.userClubId) FGM.Rating.autoPickXI(c, s.players);
      });
      this._playedThisSlot = null;
      this._justInjuredThisSlot = null;

// Kış (Bosman) dönemi açılmadan önce AI kulüpler kilit/süperstar oyuncularıyla sözleşme yeniler
      const preBosmanWeek = Math.max(8, (s.winterWindowStart || 27) - 2);
      if (s.week === preBosmanWeek) {
        Object.values(s.players).forEach(pl => {
          if (!pl.clubId || pl.clubId === s.userClubId || pl.loanFromClubId || pl.retiringEndOfSeason || pl.preContractClubId || pl.wantsTransfer) return;
          if ((pl.contractYears || 1) > 1) return;
          const aiCl = s.clubs[pl.clubId];
          if (!aiCl || aiCl.isTempEuro) return;
          const cRep = aiCl.reputation || 65;
          const cBud = Math.max(0.1, Number(aiCl.budget) || 0.1);
          const pWage = pl.wage || FGM.Rating.calcPeriodWage(pl);
          if ((pl.ovr || 50) >= cRep + 11 || pWage > cBud * 0.35) return;

          const isSuperstar = (pl.ovr || 50) >= 82;
          const inXI = (aiCl.lineup || []).includes(pl.id);
          const renewChance = isSuperstar ? 0.94 : (inXI ? 0.78 : 0.35);
          if (Math.random() < renewChance) {
            const pref = FGM.Rating.getContractPreference(pl);
            pl.contractYears = pref.idealYears;
            pl.wage = FGM.Rating.getExpectedWage(pl, 'RENEW', aiCl);
          }
        });
      }

      // Milli Takım Ara Haftaları (Eylül, Ekim, Kasım, Mart, Mayıs)
      const natBreakWIdxs = new Set([3, 7, 11, 24, 30]);
      if (slot.type === 'LEAGUE' && natBreakWIdxs.has(slot.wIdx) && FGM.National && s.national?.phase === 'QUALIFIERS') {
        FGM.National.simulateQualifierWindow(s, null);
      } else {
        s._onNationalDuty = new Set();
      }

      if (FGM.ManagerAI) FGM.ManagerAI.processWeeklyLifecycle(s);

      FGM.Transfer.runAiTransfers(s);
      s.week++;
      FGM.Transfer.processOutgoingOffers(s);
      FGM.Transfer.generateAgentOffers(s);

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

        if (this.isUserInDebt()) {
          const uc = this.getUserClub();
          const debtAmt = Math.abs(uc.budget);
          const startBud = Math.max(0.5, Number(uc.seasonStartBudget) || 1.0);
          const debtRatio = debtAmt / startBud;

          uc.budget = 0;
          uc.reputation = clamp((uc.reputation || 65) - 3, 40, 97);

          const activeLid = this.getClubActiveLeagueId(uc);
          const tbl = s.leagueTables[activeLid] || [];
          const row = tbl.find(r => r.clubId === uc.id);
          if (row) {
            row.pts = Math.max(0, row.pts - 3);
            this.sortLeagueTable(activeLid);
          }

          s.financeLog.unshift({ week: s.week, season: s.season, text: FGM.L('bailoutLogText'), amount: +debtAmt });
          FGM.Transfer.addNews(s, 'RETIRE', FGM.L('bailoutNewsText', { club: uc.name }));
          FGM.Utils.showToast(FGM.L('bailoutToastTitle'), FGM.L('bailoutToastSub'));

          if (s.board) {
            if (debtRatio >= 1.0) {
              s.board.confidence = 0;
              s.board.sacked = true;
              FGM.Transfer.addNews(s, 'RETIRE', FGM.L('bailoutSackedNews', { club: uc.name }));
            } else if (debtRatio >= 0.50) {
              s.board.confidence = Math.min(s.board.confidence, 10);
              s.board.warningIssued = true;
              if (s.board.confidence <= 5) {
                s.board.sacked = true;
                FGM.Transfer.addNews(s, 'RETIRE', FGM.L('bailoutSackedNews', { club: uc.name }));
              }
            } else {
              const drop = Math.max(12, Math.round(debtRatio * 100));
              s.board.confidence = clamp((s.board.confidence || 50) - drop, 0, 100);
              if (s.board.confidence <= 18) s.board.warningIssued = true;
              if (s.board.confidence <= 5) {
                s.board.sacked = true;
                FGM.Transfer.addNews(s, 'RETIRE', FGM.L('bailoutSackedNews', { club: uc.name }));
              }
            }
          }
        }
      }
      if (this.tickManagerJobOffers) {
        this.tickManagerJobOffers();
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
            } else {
              const res = preSimMap[`${a}_${b}`] || this.simSingleMatch(a, b, false);
              sA = res.sA; sB = res.sB;
              FGM.EuroCups.recordClGroupMatch(cl, gKey, a, b, sA, sB, s);
              this.recordClubMatchStats(a, sA, sB, true, 'CL'); this.recordClubMatchStats(b, sB, sA, true, 'CL');
            }
            this.awardMatchFinance('CL', a, b, sA, sB, null, sA > sB ? a : (sB > sA ? b : null));
            if (sA !== sB) {
              const winC = s.clubs[sA > sB ? a : b], losC = s.clubs[sA > sB ? b : a];
              if (winC && losC && (losC.reputation - winC.reputation) >= 10) {
                losC.reputation = clamp((losC.reputation || 65) - 1, 40, 97);
                if ((winC.reputation || 65) < 83) winC.reputation = clamp((winC.reputation || 65) + 1, 40, 83);
              }
            }
          });
        });
        cl.round++;
        if (cl.round >= 6) {
          Object.values(cl.groups).forEach(rows => {
            rows.forEach((r, idx) => {
              const c = s.clubs[r.clubId]; if (!c) return;
              if (idx < 2) {
                if ((c.reputation || 65) < 83) c.reputation = clamp((c.reputation || 65) + 1, 40, 83);
              } else if ((c.reputation || 65) >= 78) c.reputation = clamp(c.reputation - (idx === 3 ? 3 : 2), 40, 97);
            });
          });
        }
      } else {
        const phase = cl.phase, arr = phase === 'R16' ? cl.r16 : (phase === 'QF' ? cl.qf : (phase === 'SF' ? cl.sf : (phase === 'FINAL' && cl.final ? [cl.final] : [])));
        arr.forEach(m => {
          if (userMatch && userMatch.comp === 'CL' && (m.a === s.userClubId || m.b === s.userClubId)) {
            m.sA = m.a === s.userClubId ? uG : oG; m.sB = m.b === s.userClubId ? uG : oG; m.winner = winnerId; m.note = note;
            this.recordClubMatchStats(m.a, m.sA, m.sB, false, 'CL'); this.recordClubMatchStats(m.b, m.sB, m.sA, false, 'CL');
          } else {
            const res = this.simSingleMatch(m.a, m.b, true); m.sA = res.sA; m.sB = res.sB; m.winner = res.winnerId; m.note = res.note;
            this.recordClubMatchStats(m.a, m.sA, m.sB, true, 'CL'); this.recordClubMatchStats(m.b, m.sB, m.sA, true, 'CL');
          }
          this.awardMatchFinance('CL', m.a, m.b, m.sA, m.sB, null, m.winner);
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
        } else {
          const res = this.simSingleMatch(m.a, m.b, true); m.sA = res.sA; m.sB = res.sB; m.winner = res.winnerId; m.note = res.note;
          this.recordClubMatchStats(m.a, m.sA, m.sB, true, 'UEFA'); this.recordClubMatchStats(m.b, m.sB, m.sA, true, 'UEFA');
        }
        this.awardMatchFinance('UEFA', m.a, m.b, m.sA, m.sB, null, m.winner);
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
	
    getCalendarFutureSlots() {
      const s = this.state;
      if (!s || !s.calendar) return [];
      const list = [];
      const natBreakWIdxs = new Set([3, 7, 11, 24, 30]);
      const userNatId = Number(s.manager?.natTeamId) || 0;
      const natMeta = (userNatId && FGM.National) ? FGM.National.getNationMeta(userNatId) : null;
      const natFixList = [];
      if (natMeta && s.national?.qualifiers?.[natMeta.conf]) {
        const q = s.national.qualifiers[natMeta.conf];
        Object.keys(q.fixtures || {}).forEach(gk => {
          (q.fixtures[gk] || []).forEach(rnd => {
            const pair = rnd.find(m => m[0] === userNatId || m[1] === userNatId);
            if (pair && pair[2] === undefined) natFixList.push(pair);
          });
        });
      }
      let natMatchCursor = 0;

      for (let w = s.week; w <= s.calendar.length; w++) {
        const slot = s.calendar[w - 1];
        if (!slot) continue;
        const d = new Date(2000 + s.season, 6, 1 + (slot.dayOffset || (w - 1) * 7));
        const dateStr = `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
        const isoStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

        let matchDesc = slot.type === 'PRESEASON'
          ? FGM.L('calSlotPreseason')
          : (slot.type === 'WINTER_BREAK' ? FGM.L('calSlotWinter') : FGM.L('calSlotBye'));

        const savedWeek = s.week;
        s.week = w;
        const um = this.getUserNextMatch();
        s.week = savedWeek;
        if (um) {
          const opp = s.clubs[um.oppId];
          const compTag = um.comp === 'LEAGUE' ? FGM.L('calCompLeague') : (um.comp === 'CUP' ? FGM.L('calCompCup') : um.comp);
          matchDesc = `[${compTag}] ${um.isHome ? 'vs' : '@'} ${opp ? opp.name : um.oppId}`;
        } else if (userNatId && slot.type === 'LEAGUE' && natBreakWIdxs.has(slot.wIdx) && s.national?.phase === 'QUALIFIERS') {
          const pair = natFixList[natMatchCursor++];
          if (pair) {
            const isH = pair[0] === userNatId;
            const oppId = isH ? pair[1] : pair[0];
            matchDesc = `[${FGM.L('natTabQual')}] ${isH ? 'vs' : '@'} ${this.getNationName(oppId)}`;
          } else {
            matchDesc = `🌍 ${FGM.L('natTabQual')}`;
          }
        }
        list.push({ week: w, dateStr, isoStr, type: slot.type, matchDesc });
      }
      return list;
    },

    simulateUntilWeek(targetWeek, autoRotate = true) {
      const s = this.state;
      if (!s || s.seasonFinished) return null;
      this._simProgressedMap = {};

      const targetIdx = Math.min(s.calendar.length - 1, Math.max(0, (Number(targetWeek) || s.week) - 1));
      const targetDayOffset = s.calendar[targetIdx]?.dayOffset ?? (targetIdx * 7);
      const natBreakWIdxs = new Set([3, 7, 11, 24, 30]);

      const summary = {
        weeksSimulated: 0,
        matches: [],
        injuries: [],
        cards: [],
        raiseRequests: [],
        transferRequests: [],
        offersCount: 0,
        stoppedReason: ''
      };

      const seenRaise = new Set();
      const seenTransfer = new Set();

      while (s.week <= s.calendar.length && !s.seasonFinished) {
        const curSlot = s.calendar[s.week - 1];
        if (!curSlot || (curSlot.dayOffset !== undefined && curSlot.dayOffset > targetDayOffset && summary.weeksSimulated > 0)) {
          break;
        }
        if (s.board && s.board.sacked) {
          summary.stoppedReason = FGM.L('calStopSacked');
          break;
        }
        if (this.isUserInDebt() && FGM.Transfer.isWindowOpen(s)) {
          summary.stoppedReason = FGM.L('simDebtStopReason');
          break;
        }
		        if (FGM.National && FGM.National.isSquadDeadlineDue(s)) {
          summary.stoppedReason = FGM.L('natDeadlineStopMsg');
          break;
        }
        // Sadece Milli Takım modundaysa ve kendi eleme maçı haftasına gelindiyse simülasyonu durdur
        if (!s.userClubId && s.manager?.natTeamId && curSlot.type === 'LEAGUE' && natBreakWIdxs.has(curSlot.wIdx) && FGM.National?.getUserNextNationalMatch(s)) {
          summary.stoppedReason = FGM.L('natTabQual');
          break;
        }

        const uc = this.getUserClub();
        if (uc) {
          this.quickFixLineup();
          if (autoRotate) this.rotateTiredLineup(72);
        }

        const prevInj = {}, prevYel = {}, prevRed = {}, prevRaise = {}, prevTr = {};
        if (uc) {
          (uc.roster || []).forEach(pid => {
            const p = s.players[pid];
            if (!p) return;
            prevInj[pid] = p.injuredWeeks || 0;
            prevYel[pid] = p.seasonYellows || 0;
            prevRed[pid] = p.seasonReds || 0;
            prevRaise[pid] = !!p.wantsRaise;
            prevTr[pid] = !!p.wantsTransfer;
          });
        }

        const simWeekNum = s.week;
        const prevJobCount = (s.manager?.jobOffers || []).length;
        const res = this.quickSimWeek();
        summary.weeksSimulated++;

        if (!s.userClubId && !s.manager?.natTeamId && (s.manager?.jobOffers || []).length > prevJobCount) {
          summary.stoppedReason = FGM.L('simNewOfferStopReason');
          break;
        }

        if (res && res.userMatch) {
          const opp = s.clubs[res.userMatch.oppId];
          summary.matches.push({
            week: simWeekNum,
            oppName: opp ? opp.name : res.userMatch.oppId,
            isHome: res.userMatch.isHome,
            uG: res.uG,
            oG: res.oG,
            note: res.note || ''
          });
        }

        if (uc) {
          (uc.roster || []).forEach(pid => {
            const p = s.players[pid];
            if (!p) return;
            if ((p.injuredWeeks || 0) > (prevInj[pid] || 0)) {
              summary.injuries.push(`${p.name} (${p.injuredWeeks} ${FGM.L('wkShort')})`);
            }
            if ((p.seasonReds || 0) > (prevRed[pid] || 0)) {
              summary.cards.push(FGM.L('simCardRed', { name: p.name }));
            } else if ((p.seasonYellows || 0) > (prevYel[pid] || 0)) {
              summary.cards.push((p.banMatches || 0) > 0
                ? FGM.L('simCardYellowBan', { name: p.name })
                : FGM.L('simCardYellow', { name: p.name }));
            }
            if (p.wantsRaise && !prevRaise[pid] && !seenRaise.has(pid)) {
              seenRaise.add(pid);
              summary.raiseRequests.push(`${p.name} (OVR ${p.ovr})`);
            }
            if (p.wantsTransfer && !prevTr[pid] && !seenTransfer.has(pid)) {
              seenTransfer.add(pid);
              const why = p.unsettledRoleWeeks >= 8 ? FGM.L('simWhyUnhappyRole') : FGM.L('simWhyRaiseFailed');
              summary.transferRequests.push(`${p.name} (${why})`);
            }
          });
        }
      }

      summary.offersCount = (s.incomingOffers || []).length;
      summary.progressed = Object.values(this._simProgressedMap || {}).filter(x => x.delta !== 0);
      this._simProgressedMap = null;
      if (s.seasonFinished && !summary.stoppedReason) {
        summary.stoppedReason = FGM.L('calStopSeasonDone');
      }
      this.save();
      return summary;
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
      const userActiveLid = uc ? this.getClubActiveLeagueId(uc) : '';

      // Ödül ve puan tablosu değerlendirmesi (Klasman + Yükselme Ligleri dahil)
      const allSeasonLeagues = this.getAllViewableLeagues(s);
      allSeasonLeagues.forEach(l => {
        const tbl = s.leagueTables[l.id]; if (!tbl || !tbl.length) return;
        if (l.id === userActiveLid) {
          report.userLeagueName = FGM.T(l.name);
          report.userLeagueWinner = tbl[0].clubId;
        }
        if (!l.isPromoLeague) {
          prevStandings[l.id] = deepClone(tbl);
          report.leagueWinners.push({ leagueName: FGM.T(l.name), clubId: tbl[0].clubId });
        }

        const rankMult = FGM.EuroCups.getCountryEconMult(l.countryId, s);
        const tierMult = l.tier === 1 ? 1.0 : (l.tier === 2 ? 0.22 : (l.tier === 3 ? 0.08 : 0.04));
        const countryRank = FGM.EuroCups.getCountryRank(l.countryId, s);
        const q = l.tier === 1 ? FGM.EuroCups.getCountryQuota(countryRank) : { clDirect: 0, clQ3: 0, clQ2: 0, uefaR1: 0, uefaQ: 0 };
        const clSpots = q.clDirect + q.clQ3 + q.clQ2, euroSpots = clSpots + q.uefaR1 + q.uefaQ;

        const splitInfo = Object.values(s.splitTiers || {}).find(st => st.groupIds && st.groupIds.includes(l.id));
        const isKlasmanGroup = !!(splitInfo && splitInfo.phase === 2 && !l.isPromoLeague);

        tbl.forEach((row, idx) => {
          clubRankRatio[row.clubId] = l.isPromoLeague
            ? (idx / Math.max(2, tbl.length * 2))
            : (isKlasmanGroup ? Math.min(1, 0.55 + (idx / Math.max(1, tbl.length - 1)) * 0.45) : (idx / Math.max(1, tbl.length - 1)));

          const club = s.clubs[row.clubId];
          const posFactor = isKlasmanGroup
            ? Math.max(0.25, 0.85 * (1 - idx / Math.max(1, tbl.length - 1))) // Klasman grubu üst sıraları ~90.000 - 100.000 €
            : Math.max(0.25, 1.80 * Math.pow(1 - idx / Math.max(1, tbl.length - 1), 1.8));

          let prize = +(3.4 * rankMult * tierMult * posFactor).toFixed(3), euroBonus = 0;

          if (idx === 0 && !isKlasmanGroup) {
            const champExtra = l.tier === 1 ? 2.0 : (l.tier === 2 ? 0.45 : (l.tier === 3 ? 0.16 : 0.08));
            prize = +(prize + champExtra * rankMult).toFixed(3);
            if ((club.reputation || 65) < 80) {
              const gain = (l.tier === 1 && countryRank <= 5) ? 2 : 1;
              club.reputation = clamp((club.reputation || 65) + gain, 40, 80);
            }
            (club.roster || []).forEach(pid => { if (s.players[pid]) s.players[pid].trophyBoost = clamp((s.players[pid].trophyBoost || 0) + 0.08, 0, 0.35); });
          } else if (l.tier === 1 && idx <= 2 && (club.reputation || 65) < Math.min(80, l.reputation || 75)) {
            club.reputation = clamp((club.reputation || 65) + 1, 40, 80);
          }

          if (l.tier === 1) {
            if (idx < clSpots) euroBonus = +(1.5 * rankMult).toFixed(2);
            else if (idx < euroSpots) euroBonus = +(0.7 * rankMult).toFixed(2);
          }
          club.budget = +(club.budget + prize + euroBonus).toFixed(3);
          if (club.id === s.userClubId) {
            userFinalRank = idx + 1;
            s.financeLog.unshift({ week: s.week, season: s.season, text: FGM.L('finLeaguePrize', { rank: idx + 1 }), amount: +prize });
            if (euroBonus > 0) s.financeLog.unshift({ week: s.week, season: s.season, text: FGM.L('finEuroTicket'), amount: +euroBonus });
          }
        });
      });

      s.euroHistory.unshift({ season: s.season, yearLabel: s.yearLabel, cl: s.euro.cl.championId, uefa: s.euro.uefa.championId });
      const allLeagueWinners = {};
      allSeasonLeagues.forEach(l => { const t = s.leagueTables[l.id]; if (t && t.length) allLeagueWinners[l.id] = t[0].clubId; });
      const uTopSc = uc ? FGM.Rating.getClubPlayers(uc, s.players).slice().sort((a, b) => (b.seasonGoals || 0) - (a.seasonGoals || 0))[0] : null;
      s.leagueHistory = s.leagueHistory || [];
      s.leagueHistory.unshift({
        season: s.season, yearLabel: s.yearLabel,
        userClubId: uc?.id || s.userClubId, userClubName: uc?.name || '',
        userLeagueId: userActiveLid, userLeagueName: report.userLeagueName,
        userRank: userFinalRank,
        userPts: (s.leagueTables[userActiveLid] || []).find(r => r.clubId === uc?.id)?.pts || 0,
        userLeagueWinner: report.userLeagueWinner,
        userCupName: report.userCupName, userCupWinner: report.userCupWinner,
        clWinner: s.euro.cl.championId, uefaWinner: s.euro.uefa.championId,
        topScorer: uTopSc && uTopSc.seasonGoals > 0 ? { name: uTopSc.name, g: uTopSc.seasonGoals, a: uTopSc.seasonAssists || 0 } : null,
        leagueWinners: allLeagueWinners
      });

	  if (FGM.ManagerAI) FGM.ManagerAI.processEndOfSeason(s, retiredPool);
      // Dondurulmuş sezon sonu tablo anlık görüntüsü ile kademe bazlı (çoklu grup & Yükselme Ligi destekli) düşme/çıkma
      const frozenTables = deepClone(s.leagueTables);
	   Object.values(s.clubs).forEach(cl => {
        if (!cl || cl.isTempEuro) return;
        const activeLid = this.getClubActiveLeagueId(cl);
        const fTbl = frozenTables[activeLid] || frozenTables[cl.leagueId] || [];
        const rIdx = fTbl.findIndex(r => r.clubId === cl.id);
        cl._lastSeasonRank = rIdx >= 0 ? (rIdx + 1) : null;
      });
      const userQualifiedPromo = !!(uc && s.clubPhase2League?.[uc.id] && s.virtualLeagues?.[s.clubPhase2League[uc.id]]?.isPromoLeague);

      FGM.Registry.getCountries().forEach(c => {
        const byTier = {};
        FGM.Registry.getLeaguesByCountry(c.id).forEach(l => { (byTier[l.tier] = byTier[l.tier] || []).push(l); });
        const tierNums = Object.keys(byTier).map(Number).sort((a, b) => a - b);

        for (let i = 0; i < tierNums.length - 1; i++) {
          const upLeagues = byTier[tierNums[i]];
          const lowLeagues = byTier[tierNums[i + 1]];
          const upTierNum = tierNums[i], lowTierNum = tierNums[i + 1];

          const upSplit = s.splitTiers?.[`${c.id}_T${upTierNum}`];
          const lowSplit = s.splitTiers?.[`${c.id}_T${lowTierNum}`];

          // 1) Üst kademeden toplam kaç takım düşecek?
          let relegateCount = upLeagues.reduce((sum, l) => sum + (l.relegationCount !== undefined ? l.relegationCount : 3), 0);
          if (relegateCount <= 0) continue;

          // Üst kademeden düşenleri seç
          let down = [];
          if (upLeagues.length === 1) {
            const tbl = frozenTables[upLeagues[0].id] || [];
            relegateCount = Math.min(relegateCount, Math.max(0, tbl.length - 2));
            down = tbl.slice(-relegateCount).map(r => ({ cid: r.clubId, fromLid: upLeagues[0].id }));
          } else {
            const perG = Math.floor(relegateCount / upLeagues.length);
            const rem = relegateCount % upLeagues.length;
            const poolRem = [];
            upLeagues.forEach(ul => {
              const tbl = (frozenTables[ul.id] || []).slice();
              const take = Math.min(perG, Math.max(0, tbl.length - 1));
              for (let k = 0; k < take; k++) {
                const row = tbl.pop();
                if (row) down.push({ cid: row.clubId, fromLid: ul.id });
              }
              if (tbl.length) {
                const nxt = tbl[tbl.length - 1];
                const ppg = nxt.o > 0 ? nxt.pts / nxt.o : 0;
                const gdpg = nxt.o > 0 ? (nxt.gf - nxt.ga) / nxt.o : 0;
                poolRem.push({ cid: nxt.clubId, fromLid: ul.id, ppg, gdpg, gf: nxt.gf });
              }
            });
            poolRem.sort((a, b) => a.ppg - b.ppg || a.gdpg - b.gdpg || a.gf - b.gf);
            for (let k = 0; k < rem && k < poolRem.length; k++) {
              down.push({ cid: poolRem[k].cid, fromLid: poolRem[k].fromLid });
            }
          }
          if (!down.length) continue;

          // 2) Alt kademeden tam olarak düşen sayı (down.length) kadar takım yükselt!
          const upCount = down.length;
          let up = [];
          const activePromoIds = (lowSplit && lowSplit.phase === 2)
            ? (lowSplit.promoIds || [lowSplit.promoId]).filter(pid => !!frozenTables[pid])
            : [];

          if (activePromoIds.length > 0) {
            const pCount = activePromoIds.length;
            const perP = Math.floor(upCount / pCount);
            const remP = upCount % pCount;
            const extraCands = [];

            activePromoIds.forEach(pid => {
              const pTbl = frozenTables[pid] || [];
              const take = Math.min(perP, pTbl.length);
              for (let k = 0; k < take; k++) {
                up.push({
                  cid: pTbl[k].clubId,
                  fromBaseLid: s.clubBaseLeagueId[pTbl[k].clubId] || lowLeagues[0].id
                });
              }
              if (pTbl.length > take) {
                const nxt = pTbl[take];
                const ppg = nxt.o > 0 ? nxt.pts / nxt.o : 0;
                const gdpg = nxt.o > 0 ? (nxt.gf - nxt.ga) / nxt.o : 0;
                extraCands.push({
                  cid: nxt.clubId,
                  fromBaseLid: s.clubBaseLeagueId[nxt.clubId] || lowLeagues[0].id,
                  ppg, gdpg, gf: nxt.gf
                });
              }
            });

            extraCands.sort((a, b) => b.ppg - a.ppg || b.gdpg - a.gdpg || b.gf - a.gf);
            for (let k = 0; k < remP && k < extraCands.length; k++) {
              up.push({ cid: extraCands[k].cid, fromBaseLid: extraCands[k].fromBaseLid });
            }
          } else if (lowLeagues.length === 1) {
            const tbl = frozenTables[lowLeagues[0].id] || [];
            up = tbl.slice(0, Math.min(upCount, tbl.length)).map(r => ({
              cid: r.clubId,
              fromBaseLid: lowLeagues[0].id
            }));
          } else {
            const G = lowLeagues.length;
            const perG = Math.floor(upCount / G);
            const rem = upCount % G;
            const remCands = [];
            lowLeagues.forEach(ll => {
              const tbl = frozenTables[ll.id] || [];
              const take = Math.min(perG, tbl.length);
              for (let k = 0; k < take; k++) {
                up.push({ cid: tbl[k].clubId, fromBaseLid: ll.id });
              }
              if (tbl.length > take) {
                const nxt = tbl[take];
                const ppg = nxt.o > 0 ? nxt.pts / nxt.o : 0;
                const gdpg = nxt.o > 0 ? (nxt.gf - nxt.ga) / nxt.o : 0;
                remCands.push({ cid: nxt.clubId, fromBaseLid: ll.id, ppg, gdpg, gf: nxt.gf });
              }
            });
            remCands.sort((a, b) => b.ppg - a.ppg || b.gdpg - a.gdpg || b.gf - a.gf);
            for (let k = 0; k < rem && k < remCands.length; k++) {
              up.push({ cid: remCands[k].cid, fromBaseLid: remCands[k].fromBaseLid });
            }
          }

          // 3) Grupların takım sayısını koruyarak değişimi uygula
          const actualN = Math.min(down.length, up.length);
          down = down.slice(0, actualN);
          up = up.slice(0, actualN);

          const upLostSlots = [];
          down.forEach(d => {
            s.leagueClubIds[d.fromLid] = s.leagueClubIds[d.fromLid].filter(id => id !== d.cid);
            upLostSlots.push(d.fromLid);
          });

          const lowLostSlots = [];
          up.forEach(u => {
            s.leagueClubIds[u.fromBaseLid] = s.leagueClubIds[u.fromBaseLid].filter(id => id !== u.cid);
            lowLostSlots.push(u.fromBaseLid);
          });

          up.forEach((u, idx) => {
            const targetLid = upLostSlots[idx] || upLeagues[idx % upLeagues.length].id;
            s.leagueClubIds[targetLid].push(u.cid);
            const cl = s.clubs[u.cid];
            cl.leagueId = targetLid;
            const r = cl.reputation || 60, boost = r < 65 ? 4 : (r < 72 ? 3 : 2);
            cl.reputation = clamp(r + boost, 40, 97);
            const tierPromoMult = upTierNum === 1 ? 1.6 : (upTierNum === 2 ? 0.55 : (upTierNum === 3 ? 0.12 : 0.06));
            const promoBonus = +(tierPromoMult * FGM.EuroCups.getCountryEconMult(cl.countryId, s)).toFixed(2);
            cl.budget = +(cl.budget + promoBonus).toFixed(2);
            if (cl.id === s.userClubId) s.financeLog.unshift({ week: s.week, season: s.season, text: FGM.L('finPromoBonus'), amount: +promoBonus });
            report.promotions.push(u.cid);
          });

          down.forEach((d, idx) => {
            const targetLid = lowLostSlots[idx] || lowLeagues[idx % lowLeagues.length].id;
            s.leagueClubIds[targetLid].push(d.cid);
            const cl = s.clubs[d.cid];
            cl.leagueId = targetLid;
            const r = cl.reputation || 65, drop = r >= 80 ? 8 : (r >= 73 ? 5 : (r >= 66 ? 3 : 2));
            cl.reputation = clamp(r - drop, 40, 97);
            report.relegations.push(d.cid);
          });

          if (upSplit) { /* Üst grup baz idleri yeni takımlarla setupSeasonData'da tazelenir */ }
        }
      });

      // Bir sonraki sezon için Phase 2 geçici lig atamalarını temizle
      s.clubPhase2League = {};
      s.clubBaseLeagueId = {};
      s.virtualLeagues = {};

      const b = s.board;
      if (uc && b) {
        const wasRel = report.relegations.includes(uc.id);
        const wasPromo = report.promotions.includes(uc.id);
        if (wasPromo || (!userQualifiedPromo && userFinalRank <= b.targetRank)) {
          const ucLg = this.getLeagueMeta(userActiveLid) || FGM.Registry.getLeague(uc.leagueId);
          const ucTier = ucLg ? ucLg.tier : 1;
          const bTierMult = ucTier === 1 ? 1.0 : (ucTier === 2 ? 0.25 : (ucTier === 3 ? 0.10 : 0.05));
          const bBonus = +(1.2 * bTierMult * FGM.EuroCups.getCountryEconMult(uc.countryId, s)).toFixed(3);
          uc.budget = +(uc.budget + bBonus).toFixed(3); uc.reputation = clamp((uc.reputation || 65) + 1, 40, 80);
          s.financeLog.unshift({ week: s.week, season: s.season, text: FGM.L('finBoardBonus'), amount: +bBonus });
          report.boardOutcome = FGM.L('boardOutMet', { rank: userFinalRank, bonus: FGM.Utils.fmtMoney(bBonus) });
        } else if (userQualifiedPromo) {
          report.sacked = false;
          report.boardOutcome = FGM.L('boardOutPromoGroupMade', { rank: userFinalRank });
        } else if (userFinalRank <= b.maxSafeRank && !wasRel) {
          report.boardOutcome = FGM.L('boardOutSafe', { rank: userFinalRank });
        } else {
          report.sacked = wasRel || userFinalRank > b.maxSafeRank + 3 || b.confidence <= 25;
          report.boardOutcome = report.sacked
            ? FGM.L('boardOutSacked', { rank: userFinalRank })
            : FGM.L('boardOutWarn', { rank: userFinalRank });
        }
      }

      // 1. ÖNCE sezon sonu kariyer geçmişini (kiralık oynadığı takım ve isLoan bilgisiyle) kaydet
      Object.values(s.players).forEach(p => {
        if (p.clubId && !s.clubs[p.clubId]?.isTempEuro) {
          const cObj = s.clubs[p.clubId];
          this.logPlayerHistory(p, {
            type: 'SEASON',
            clubId: p.clubId,
            clubName: cObj ? cObj.name : '-',
            isLoan: !!p.loanFromClubId,
            ovr: p.ovr,
            apps: p.seasonApps || 0,
            g: p.seasonGoals || 0,
            a: p.seasonAssists || 0,
            cs: p.seasonCleanSheets || 0
          });
        }
      });

      // 2. SONRA kiralık oyuncuları asıl kulüplerine geri döndür
      Object.values(s.players).forEach(p => {
        if (p.loanFromClubId) {
          const curClub = s.clubs[p.clubId], parent = s.clubs[p.loanFromClubId];
          if (curClub) {
            curClub.roster = curClub.roster.filter(id => id !== p.id);
            curClub.lineup = (curClub.lineup || []).filter(id => id !== p.id);
          }
          if (parent) {
            parent.roster.push(p.id);
            p.clubId = parent.id;
          } else {
            // Asıl kulübü oyunda yoksa ('EXT'): 1 sezon dış ligde oynayıp sonraki sezon serbeste düşecek
            p.clubId = null;
            p.extAwaySeasons = 1;
            if (s.watchlist) s.watchlist = s.watchlist.filter(id => id !== p.id);
          }
          p.loanFromClubId = null;
          p.loanWagePct = null;
        }
      });

      const retiredPool = [];
      Object.values(s.players).forEach(p => {
        p.age += 1; p.injuredWeeks = 0; p.injuryType = ''; p.injurySeverity = ''; p.banMatches = 0; p.bans = {}; p.yellowAccum = {};
        const oldOvr = p.ovr, g = p.seasonGoals || 0, a = p.seasonAssists || 0, cs = p.seasonCleanSheets || 0, apps = p.seasonApps || 0;

        if (!p.clubId) {
          // Dış kulüpte 1 sezon geçiren ('EXT') kiralık oyuncu
          if ((p.extAwaySeasons || 0) > 0) {
            p.extAwaySeasons -= 1;
            const extStrong = p.age <= 27;
            if (p.age <= 27) {
              const potMax = Math.max(p.ovr, p.pot || p.peakOvr || p.ovr);
              const room = potMax - p.ovr;
              let delta = room > 0 ? (Math.random() < (p.age <= 23 ? 0.85 : 0.60) ? 1 : 0) : 0;
              if (room >= 5 && extStrong) delta = Math.min(room, delta + 1);
              p.ovr = clamp(p.ovr + delta, 48, 95);
              if (p.ovr > (p.peakOvr || 0)) p.peakOvr = p.ovr;
            } else if (p.age <= 31) {
              if (Math.random() < 0.35) p.ovr = clamp(p.ovr + 1, 48, 95);
            } else {
              const drop = p.age >= 35 ? 2 : (p.age >= 33 ? 1 : (Math.random() < 0.5 ? 1 : 0));
              p.ovr = clamp(p.ovr - drop, 45, 95);
            }
            p.wage = FGM.Rating.calcPeriodWage(p);
            if (p.extAwaySeasons === 0) {
              p.contractYears = 0;
              s.freeAgents.push(p.id);
              report.expiredToFree.push(p.name);
            }
            return;
          }

          // Normal serbest oyuncular: 2 sezon kulüpsüz kalanlar emekli olur
          p.freeSeasons = (p.freeSeasons || 0) + 1;
          if (p.freeSeasons >= 2 || (p.age >= 37 && Math.random() < 0.75)) {
            s.freeAgents = s.freeAgents.filter(id => id !== p.id);
            delete s.players[p.id];
            return;
          }
          let decay = p.age >= 32 ? (1 + (Math.random() < 0.65 ? 1 : 0)) : (p.age >= 26 ? 1 : (Math.random() < 0.45 ? 1 : 0));
          p.ovr = clamp(p.ovr - decay, 42, 95); p.wage = FGM.Rating.calcPeriodWage(p);
          return;
        }

        const startOvr = p.seasonStartOvr || oldOvr;
        if (p.clubId === s.userClubId) {
          report.userProgressed.push({ name: p.name, pos: p.pos, oldOvr: startOvr, newOvr: p.ovr, delta: p.ovr - startOvr, age: p.age });
          if (!p.loanFromClubId && !p.retiringEndOfSeason && !p.wantsTransfer && (p.ovr - startOvr) >= 4) {
            const expW = FGM.Rating.getExpectedWage(p);
            if (expW > (p.wage || 0.02) * 1.15) {
              p.wantsRaise = true; p.raiseWeeks = 0;
              FGM.Transfer.addNews(s, 'INTEREST', FGM.L('newsDevRaise', { player: p.name, delta: p.ovr - startOvr }), [p.id]);
            }
          }
        }
        p._xpLastG = 0; p._xpLastA = 0; p._xpLastCs = 0;
		
        if (p.retiringEndOfSeason && !s.clubs[p.clubId]?.isTempEuro) { retiredPool.push(p); return; }

        // AI kulüpler için alt lig parlayan yıldız satışı & süperstar (%96) sadakati
        if (p.clubId && p.clubId !== s.userClubId && !p.loanFromClubId && !p.retiringEndOfSeason && !p.preContractClubId && !p.wantsTransfer && (p.contractYears || 1) <= 1) {
          const aiClub = s.clubs[p.clubId];
          if (aiClub && !aiClub.isTempEuro) {
            const cRep = aiClub.reputation || 65;
            const cBud = Math.max(0.1, Number(aiClub.budget) || 0.1);
            const pWage = p.wage || FGM.Rating.calcPeriodWage(p);
            const outgrewClub = (p.ovr || 50) >= cRep + 11 || pWage > cBud * 0.35;

            if (outgrewClub) {
              p.listedFor = 'SELL';
              p.wantsTransfer = true;
            } else {
              const isSuperstar = (p.ovr || 50) >= 83;
              const inXI = (aiClub.lineup || []).includes(p.id);
              const highPerf = (p.seasonApps || 0) >= 18 || (p.seasonGoals || 0) >= 10 || (p.seasonAssists || 0) >= 8 || (p.seasonCleanSheets || 0) >= 10;
              const renewChance = isSuperstar ? 0.96 : ((inXI || highPerf || (p.ovr || 50) >= cRep - 3) ? 0.88 : 0.50);
              if (Math.random() < renewChance) {
                const pref = FGM.Rating.getContractPreference(p);
                p.contractYears = pref.idealYears + 1;
                p.wage = FGM.Rating.getExpectedWage(p, 'RENEW', aiClub);
              }
            }
          }
        }

        p.contractYears = (p.contractYears || 1) - 1;
        if (p.contractYears <= 0 && !s.clubs[p.clubId]?.isTempEuro) {
          if (p.preContractClubId && s.clubs[p.preContractClubId]) {
            const oldClub = s.clubs[p.clubId], newClub = s.clubs[p.preContractClubId];
            if (oldClub) { oldClub.roster = oldClub.roster.filter(id => id !== p.id); oldClub.lineup = (oldClub.lineup || []).filter(id => id !== p.id); }
            newClub.roster.push(p.id); p.clubId = newClub.id; p.freeSeasons = 0;
            p.contractYears = p.preContractYears || 3; p.wage = p.preContractWage || FGM.Rating.calcPeriodWage(p);
            if (p.preContractStatus) { p.status = p.preContractStatus; p.preContractStatus = 0; p.unsettledRoleWeeks = 0; }
            p.preContractClubId = null; p.preContractYears = 0; p.preContractWage = 0;
            if (newClub.id === s.userClubId && s.watchlist) s.watchlist = s.watchlist.filter(id => id !== p.id);
            report.bosmanMoves.push({ name: p.name, to: newClub.name });
            this.logPlayerHistory(p, {
              type: 'TRANSFER',
              fromName: oldClub ? oldClub.name : '-',
              toClubId: newClub.id,
              toName: newClub.name,
              fee: 0,
              mode: 'FREE'
            });
          } else if (p.clubId !== s.userClubId) {
            const club = s.clubs[p.clubId], mustKeep = club && club.roster.length <= FGM.Transfer.MIN_SQUAD;
            const inXI = club && (club.lineup || []).includes(p.id), clubRep = club ? (club.reputation || 65) : 65;
            const rankRatio = clubRankRatio[p.clubId] !== undefined ? clubRankRatio[p.clubId] : 0.5;
            const unhappyUnused = !inXI && apps < 6 && p.age >= 22;
            const unhappyUnderach = rankRatio >= 0.72 && p.ovr >= clubRep + 3;
            const clubDump = !inXI && ((club.budget < 0 && p.wage >= 0.12) || (p.ovr < clubRep - 12 && p.age >= 26));
            let leaveChance = 0;
            if (!mustKeep) {
              if (unhappyUnused) leaveChance = 0.40; else if (unhappyUnderach) leaveChance = 0.50; else if (clubDump) leaveChance = 0.45;
            }
            if (leaveChance > 0 && Math.random() < leaveChance) {
              club.roster = club.roster.filter(id => id !== p.id); club.lineup = (club.lineup || []).filter(id => id !== p.id);
              p.clubId = null; p.contractYears = 0; p.freeSeasons = 0; s.freeAgents.push(p.id); report.expiredToFree.push(p.name);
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
            p.clubId = null; p.contractYears = 0; p.freeSeasons = 0; s.freeAgents.push(p.id); report.expiredToFree.push(p.name);
          }
        }
      });

      const activeClubList = Object.values(s.clubs).filter(c => !c.isTempEuro);
      retiredPool.forEach(oldP => {
        const oldClub = s.clubs[oldP.clubId];
        const oldLg = oldClub ? FGM.Registry.getLeague(oldClub.leagueId) : null;
        const oldTier = oldLg ? oldLg.tier : 1;
        const oldCountryId = oldClub ? oldClub.countryId : null;

        if (oldClub) {
          oldClub.roster = oldClub.roster.filter(id => id !== oldP.id);
          oldClub.lineup = (oldClub.lineup || []).filter(id => id !== oldP.id);
        }
        delete s.players[oldP.id];
        report.retiredCount++;

        const targetOvr = Math.max(54, oldP.peakOvr || oldP.ovr);
        const startOvr = clamp(targetOvr - 16, 46, 68);

        const isDomesticForClub = (c) => {
          const cNats = this.getNationIdsByCountryCode(c.countryId);
          return !oldP.nat || !cNats.length || cNats.includes(Number(oldP.nat));
        };

        // 1. Kural: 3. ve 4. liglerde yabancı regen yasaktır; oyuncu kendi ülkesinin aynı kademesinde doğar
        let pool = activeClubList.filter(c => {
          const cLg = FGM.Registry.getLeague(c.leagueId);
          const cTier = cLg ? cLg.tier : 1;
          if (cTier !== oldTier) return false;
          if (oldTier >= 3) {
            return (!oldCountryId || c.countryId === oldCountryId) && isDomesticForClub(c);
          }
          return isDomesticForClub(c) || cTier <= 2;
        });

        // Yedek havuz: aynı kademede uygun kulüp bulunamazsa yabancı kuralını koruyarak genişlet
        if (!pool.length) {
          pool = activeClubList.filter(c => {
            const cLg = FGM.Registry.getLeague(c.leagueId);
            const cTier = cLg ? cLg.tier : 1;
            if (cTier >= 3 && !isDomesticForClub(c)) return false;
            return Math.abs(cTier - oldTier) <= 1;
          });
        }
        if (!pool.length) pool = activeClubList;

        // 2. Kural: Regenin potansiyeli (targetOvr) ile kulübün itibarı (reputation) aynı seviyede olmalı
        const repMatched = pool.filter(c => Math.abs((c.reputation || 65) - targetOvr) <= 12);
        const finalPool = repMatched.length ? repMatched : pool;

        const needy = finalPool.filter(c => c.roster.length < FGM.Transfer.MIN_SQUAD);
        const targetClub = needy.length
          ? needy[Math.floor(Math.random() * needy.length)]
          : finalPool[Math.floor(Math.random() * finalPool.length)];

        const regenId = FGM.Utils.uid('reg');
        const regen = {
          id: regenId, name: oldP.name, pos: oldP.pos, age: 17, ovr: startOvr, peakOvr: targetOvr,
          nat: oldP.nat || 0, cmId: oldP.cmId || 0,
          status: 5, secPen: 0, clubId: targetClub.id, loanFromClubId: null,
          injuredWeeks: 0, injuryType: '', injurySeverity: '', banMatches: 0,
          seasonGoals: 0, seasonAssists: 0, seasonCleanSheets: 0, seasonApps: 0, prevSeasonApps: 0,
          seasonYellows: 0, seasonReds: 0, leagueYellowAccum: 0,
          contractYears: 4, retiringEndOfSeason: false, negotiateLockUntilWeek: 0, wageDemandMult: 1.0,
          preContractClubId: null, isRegen: true, regenTargetOvr: targetOvr, regenSeasonsLeft: 5
        };
        regen.wage = FGM.Rating.calcPeriodWage(regen);
        s.players[regenId] = regen;
        targetClub.roster.push(regenId);
        report.regensSpawned.push({ name: regen.name, pos: regen.pos, ovr: regen.ovr, targetOvr, clubName: targetClub.name, clubId: targetClub.id });
      });
      activeClubList.forEach(c => {
        const cNats = this.getNationIdsByCountryCode(c.countryId);
        const domNat = cNats.length ? cNats[0] : 0;

        while (c.roster.length < FGM.Transfer.MIN_SQUAD) {
          const aid = FGM.Utils.uid('acad'), pos = ['KL', 'DEF', 'OS', 'FV'][c.roster.length % 4];
          const fullName = this.generateUniqueYouthName(c.countryId, domNat);
          const ap = {
            id: aid, name: fullName, pos, age: 18, ovr: 58, peakOvr: 70,
            nat: domNat, status: 6, secPen: 0, clubId: c.id,
            injuredWeeks: 0, injuryType: '', injurySeverity: '', banMatches: 0,
            seasonGoals: 0, seasonAssists: 0, seasonCleanSheets: 0, seasonApps: 0,
            seasonYellows: 0, seasonReds: 0, leagueYellowAccum: 0,
            contractYears: 3, retiringEndOfSeason: false, negotiateLockUntilWeek: 0,
            wageDemandMult: 1.0, preContractClubId: null, isRegen: false, regenTargetOvr: 0, regenSeasonsLeft: 0
          };
          ap.wage = FGM.Rating.calcPeriodWage(ap); s.players[aid] = ap; c.roster.push(aid);
        }
        FGM.Rating.autoPickXI(c, s.players);
      });


      // 1. Menajer Yerel & Global Repütasyon Güncellemesi (Şampiyonluk, 2./3. Sıra, Hedef Başarısı & Kupalar)
      if (uc && s.manager) {
        const wasPromo = report.promotions.includes(uc.id);
        const wasRel = report.relegations.includes(uc.id);
        const metBoardTarget = !!(s.board && userFinalRank <= s.board.targetRank);

        if (report.userLeagueWinner === uc.id) {
          this.awardManagerRep(4, 2, uc.countryId);
        } else if (wasPromo) {
          this.awardManagerRep(3, 1, uc.countryId);
        } else if (userFinalRank === 2) {
          this.awardManagerRep(3, 1, uc.countryId);
        } else if (userFinalRank === 3) {
          this.awardManagerRep(2, 1, uc.countryId);
        } else if (metBoardTarget) {
          this.awardManagerRep(2, 0, uc.countryId);
        } else if (wasRel || report.sacked) {
          this.awardManagerRep(-4, -2, uc.countryId);
        }

        if (report.userCupWinner === uc.id) this.awardManagerRep(3, 1, uc.countryId);
        if (report.clWinner === uc.id) this.awardManagerRep(5, 8, uc.countryId);
        else if (report.uefaWinner === uc.id) this.awardManagerRep(3, 5, uc.countryId);
      }

      // 2. 23 Yaşına Gelip Ana Ülkesinde Oynamayan Çift Uyruklu Oyuncuların Milli Tercih Değişimi
      if (FGM.National && FGM.National.processDualNationalitySwitches) {
        FGM.National.processDualNationalitySwitches(s);
      }

      // 3. Yerel Milli Havuz (isNatOnly) Yaşlanma ve Yenilenme
      Object.values(s.players).forEach(p => {
        if (!p || !p.isNatOnly) return;
        p.age = (p.age || 22) + 1;
        if (p.age <= 23 && p.ovr < (p.pot || p.ovr)) p.ovr += 1;
        else if (p.age >= 33) p.ovr = Math.max(40, p.ovr - 1);
        if (p.age >= 36) delete s.players[p.id];
      });

      // 4. Dünya Kupası veya Avrupa Şampiyonası Yılıysa Hemen Yaz Turnuvası (Finaller) Aşamasına Geç
      // (Final oynanıp bitene kadar transfer penceresi kapalı kalır; kontrol geri geçince yeni sezon açılır)
      const nextStartYr = 2001 + s.season;
      const isTourneySummer = s.national && s.national.tourneyYear === nextStartYr && s.national.phase === 'QUALIFIERS';
      if (isTourneySummer && FGM.National) {
        FGM.National.buildFinalsTournament(s);
        report.startedFinals = true;
      }

      s.season += 1; const startYr = 2000 + s.season; s.yearLabel = `${startYr}–${startYr + 1}`;
      FGM.EuroCups.rolloverUefaRanking(s);
      this.setupSeasonData(prevStandings, false, prevCupResults, prevChampions); this.save();
      return report;
    },
	
    finishFinalsAndAdvanceSeason() {
      const s = this.state;
      if (!s || !s.national || s.national.phase !== 'DONE') return;
      const completedFinals = s.national.finals ? deepClone(s.national.finals) : null;
      s.season += 1;
      const startYr = 2000 + s.season;
      s.yearLabel = `${startYr}–${startYr + 1}`;
      s.national.phase = 'IDLE';
      s._postFinalsStartDayOffset = 4;
      FGM.EuroCups.rolloverUefaRanking(s);
      FGM.National.initCycle(s);
      if (FGM.ManagerAI && FGM.ManagerAI.evaluateAndSyncNationalManagersAfterFinals) {
        FGM.ManagerAI.evaluateAndSyncNationalManagersAfterFinals(s, completedFinals);
      }
      this.setupSeasonData(null, false, null, null);
      this.save();
    },
    tickManagerJobOffers() {
      const s = this.state;
      const mgr = s?.manager;
      if (!mgr) return;
      const prevIds = new Set((mgr.jobOffers || []).map(o => o.targetId));
      mgr.jobOffers = (mgr.jobOffers || []).filter(o => (o.expiresWeek || 999) >= s.week);

      // Mevcut teklif yapılan kulüp veya milli takım başka hoca ile anlaştıysa teklifi düşür
      mgr.jobOffers = mgr.jobOffers.filter(o => {
        if (o.kind === 'CLUB') {
          const cl = s.clubs?.[o.targetId];
          return cl && !(cl.managerId && s.managers?.[cl.managerId]);
        }
        if (o.kind === 'NATIONAL') {
          const nt = s.national?.teams?.[o.targetId];
          return nt && !(nt.managerId && s.managers?.[nt.managerId]);
        }
        return true;
      });

      const isUnemployed = !s.userClubId && !Number(mgr.natTeamId);
      // İşsizken 2 haftada bir, çalışırken 3 haftada bir teklif kontrolü yap
      const interval = isUnemployed ? 2 : 3;
      if (s.week > 1 && s.week % interval !== 1) return;

      const mode = mgr.mode || 'CLUB_AND_NATIONAL';
      const globRep = mgr.globalRep ?? 10;
      const r1 = mgr.localReps?.[mgr.nat1] ?? 30;
      const r2 = mgr.nat2 ? (mgr.localReps?.[mgr.nat2] ?? 20) : 0;

      // Uyruğunun oyunda ligi olup olmadığını kontrol et (İrlanda vb. ligi olmayan ülkeler için)
      const allCountries = new Set(FGM.Registry.getCountries().map(c => c.id));
      const nat1Meta = FGM.National?.getNationMeta(mgr.nat1);
      const nat2Meta = mgr.nat2 ? FGM.National?.getNationMeta(mgr.nat2) : null;
      const hasHomeLeague = (nat1Meta && allCountries.has(nat1Meta.iso)) || (nat2Meta && allCountries.has(nat2Meta.iso));
      const foreignBaseRep = hasHomeLeague ? globRep : Math.max(globRep, 26);

      const canClub = mode !== 'NATIONAL_ONLY';
      const canNat = mode !== 'CLUB_ONLY';
      const newlyAdded = [];
      const maxClubOffers = isUnemployed ? 3 : 2;
      const maxNatOffers = isUnemployed ? 2 : 1;

      // 1. Kulüp Teklifleri (Yalnızca hocası BOŞTA olan kulüpler)
      if (canClub && mgr.jobOffers.filter(x => x.kind === 'CLUB').length < maxClubOffers) {
        const cands = Object.values(s.clubs || {}).filter(c => {
          if (!c || c.isTempEuro || c.id === s.userClubId) return false;
          if (c.managerId && s.managers?.[c.managerId]) return false; // Hocası varken teklif götüremez!
          if (mgr.jobOffers.some(o => o.targetId === c.id)) return false;

          const cNats = this.getNationIdsByCountryCode(c.countryId);
          const isNat1 = cNats.includes(Number(mgr.nat1));
          const isNat2 = mgr.nat2 && cNats.includes(Number(mgr.nat2));
          const effRep = isNat1 ? Math.max(r1, globRep) : (isNat2 ? Math.max(r2, globRep) : foreignBaseRep);

          const minAllowedRep = isUnemployed ? 20 : Math.max(30, effRep - 24);
          const maxAllowedRep = effRep + 22;
          if ((c.reputation || 60) > maxAllowedRep || (c.reputation || 60) < minAllowedRep) return false;

          return true;
        });

        for (let i = cands.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [cands[i], cands[j]] = [cands[j], cands[i]];
        }

        // Yerel ülke kulüplerine öncelik ver, yoksa yabancı alt lig kulüplerini al
        cands.sort((a, b) => {
          const aDom = this.getNationIdsByCountryCode(a.countryId).includes(Number(mgr.nat1)) ? 1 : 0;
          const bDom = this.getNationIdsByCountryCode(b.countryId).includes(Number(mgr.nat1)) ? 1 : 0;
          return bDom - aDom;
        });

        const slotsLeft = maxClubOffers - mgr.jobOffers.filter(x => x.kind === 'CLUB').length;
        const maxTake = Math.min(slotsLeft, s.week === 1 ? 2 : 1);
        cands.slice(0, maxTake).forEach(pick => {
          const activeLid = this.getClubActiveLeagueId(pick);
          const lg = this.getLeagueMeta(activeLid) || FGM.Registry.getLeague(pick.leagueId);
          const tbl = s.leagueTables?.[activeLid] || [];
          const total = tbl.length || 18;
          const expRank = Math.max(1, Math.min(total - 2, Math.round(total * (1 - ((pick.reputation || 60) - 42) / 56))));
          const expLabel = expRank === 1 ? FGM.L('championWord') : (expRank <= 4 ? `Top ${expRank}` : `#${expRank}+`);

          const off = {
            id: `job_cl_${pick.id}_${s.week}_${Math.floor(Math.random() * 999)}`,
            kind: 'CLUB',
            targetId: pick.id,
            name: pick.name,
            leagueName: lg ? FGM.T(lg.name) : pick.countryId,
            rep: pick.reputation || 60,
            targetDesc: expLabel,
            expiresWeek: s.week + 3
          };
          mgr.jobOffers.push(off);
          if (!prevIds.has(pick.id)) newlyAdded.push(off);
        });
      }

      // 2. Milli Takım Teklifleri (Yalnızca hocası BOŞTA olan milli takımlar)
      if (canNat && FGM.National && mgr.jobOffers.filter(x => x.kind === 'NATIONAL').length < maxNatOffers) {
        const natCands = Object.values(s.national?.teams || {}).filter(nt => {
          if (!nt || nt.natId === Number(mgr.natTeamId)) return false;
          if (nt.managerId && s.managers?.[nt.managerId]) return false; // Hocası varken teklif götüremez!
          if (mgr.jobOffers.some(o => o.targetId === nt.natId)) return false;
          const isOwn = nt.natId === Number(mgr.nat1) || nt.natId === Number(mgr.nat2);
          const effRep = isOwn ? Math.max(r1, r2, globRep) : foreignBaseRep;
          const minNatRep = isUnemployed ? 15 : Math.max(25, effRep - 24);
          return (nt.rep || 60) <= effRep + 22 && (nt.rep || 60) >= minNatRep;
        });
        for (let i = natCands.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [natCands[i], natCands[j]] = [natCands[j], natCands[i]];
        }
        const tMap = { SF: FGM.L('sf'), QUALIFY: FGM.L('natTabQual'), COMPETE: FGM.L('groupWord') };
        natCands.slice(0, 1).forEach(pick => {
          const off = {
            id: `job_nat_${pick.natId}_${s.week}_${Math.floor(Math.random() * 999)}`,
            kind: 'NATIONAL',
            targetId: pick.natId,
            name: this.getNationName(pick.natId),
            rep: pick.rep || 60,
            targetDesc: tMap[pick.boardTarget] || FGM.L('natTabQual'),
            expiresWeek: s.week + 3
          };
          mgr.jobOffers.push(off);
          if (!prevIds.has(pick.natId)) newlyAdded.push(off);
        });
      }

      if (newlyAdded.length && FGM.Utils?.showToast) {
        FGM.Utils.showToast(FGM.L('mgrJobOffersTitle'), newlyAdded.map(x => x.name).join(' • '));
      }
    },

    // Teklifi reddetme
    rejectManagerJobOffer(offerId) {
      const s = this.state;
      if (!s?.manager?.jobOffers) return;
      s.manager.jobOffers = s.manager.jobOffers.filter(o => o.id !== offerId);
      this.save();
    },

    // Mevcut kulüp veya milli takım görevinden istifa etme
    resignFromJob(kind) {
      const s = this.state;
      const mgr = s?.manager;
      if (!mgr) return false;
      if (kind === 'CLUB' && s.userClubId) {
        const oldClub = s.clubs[s.userClubId];
        if (oldClub) {
          FGM.Transfer?.addNews?.(s, 'TRANSFER', `👔 ${mgr.name} — ${oldClub.name} (${FGM.L('btnResignJob')})`);
        }
        s.userClubId = null;
        s.board = null;
        s.incomingOffers = [];
        // Kulüpten ayrılınca hafif yerel itibar kaybı (-2)
        if (oldClub) this.awardManagerRep(-2, 0, oldClub.countryId);
        this.save();
        return true;
      }
      if (kind === 'NATIONAL' && mgr.natTeamId) {
        const oldNat = this.getNationName(mgr.natTeamId);
        FGM.Transfer?.addNews?.(s, 'TRANSFER', `🌍 ${mgr.name} — ${oldNat} (${FGM.L('btnResignJob')})`);
        mgr.natTeamId = 0;
        this.save();
        return true;
      }
      return false;
    },
  };
})(window.FGM);