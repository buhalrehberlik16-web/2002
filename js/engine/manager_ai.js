window.FGM = window.FGM || {};

(function (FGM) {
  const { clamp } = FGM.Utils;

  const ATTR_KEYS = ['manMgt', 'tacKnow', 'motivating', 'discipline', 'youngsters', 'business'];

  function makeEmptyStats() {
    return { matches: 0, w: 0, d: 0, l: 0, trophies: 0 };
  }

  FGM.ManagerAI = {
    ATTR_KEYS,

    initManagers(state) {
      state.managers = {};
      const pool = Array.isArray(FGM.Registry?.getManagers?.())
        ? FGM.Registry.getManagers()
        : (Array.isArray(FGM.TEAM_MANAGERS) ? FGM.TEAM_MANAGERS : []);

      const sortedPool = pool.slice().sort((a, b) =>
        ((b.globalRep || 0) - (a.globalRep || 0)) || ((b.homeRep || 0) - (a.homeRep || 0))
      );

      const usedIds = new Set();
      const usedNames = new Set();
      const claimedClubs = new Set();
      const claimedNations = new Set();

      if (state.userClubId) claimedClubs.add(state.userClubId);
      if (Number(state.manager?.natTeamId) > 0) claimedNations.add(Number(state.manager.natTeamId));

      sortedPool.forEach(raw => {
        if (!raw || !raw.id) return;
        const id = Number(raw.id);
        if (usedIds.has(id)) return;
        usedIds.add(id);
        usedNames.add(String(raw.name || '').toLowerCase());

        let cId = (raw.clubId && state.clubs[raw.clubId]) ? raw.clubId : null;
        if (cId && claimedClubs.has(cId)) cId = null;
        if (cId) claimedClubs.add(cId);

        let nId = (raw.natTeamId && state.national?.teams?.[Number(raw.natTeamId)]) ? Number(raw.natTeamId) : null;
        if (nId && claimedNations.has(nId)) nId = null;
        if (nId) claimedNations.add(nId);

        const m = {
          id,
          name: raw.name || `Manager #${id}`,
          nat: Number(raw.nat) || 60,
          iso: raw.iso || 'ENG',
          dob: raw.dob || '1960-05-10',
          age: Number(raw.age) || 41,
          clubId: cId,
          natTeamId: nId,
          homeRep: clamp(Number(raw.homeRep) || 35, 1, 100),
          globalRep: clamp(Number(raw.globalRep) || 12, 1, 100),
          manMgt: clamp(Number(raw.manMgt) || 10, 1, 20),
          tacKnow: clamp(Number(raw.tacKnow) || 10, 1, 20),
          motivating: clamp(Number(raw.motivating) || 10, 1, 20),
          discipline: clamp(Number(raw.discipline) || 10, 1, 20),
          youngsters: clamp(Number(raw.youngsters) || 10, 1, 20),
          business: clamp(Number(raw.business) || 10, 1, 20),
          attrXp: { manMgt: 0, tacKnow: 0, motivating: 0, discipline: 0, youngsters: 0, business: 0 },
          confidence: 75,
          freeSeasons: 0,
          retiringEndOfSeason: false,
          stats: makeEmptyStats(),
          history: []
        };

        state.managers[id] = m;
        if (cId && state.clubs[cId]) state.clubs[cId].managerId = id;
        if (nId && state.national?.teams?.[nId]) state.national.teams[nId].managerId = id;
      });

      let genId = 950001;
      const nextGenId = () => { while (usedIds.has(genId)) genId++; usedIds.add(genId); return genId++; };

      Object.values(state.clubs || {}).forEach(c => {
        if (!c || c.isTempEuro || c.id === state.userClubId) return;
        if (c.managerId && state.managers[c.managerId]) return;
        if (Math.random() < 0.08) return; // Açık koltuk bırak

        const natIds = FGM.Career.getNationIdsByCountryCode(c.countryId);
        const domNat = natIds[0] || 60;
        const meta = FGM.National?.getNationMeta(domNat);
        const name = this.generateUniqueManagerName(c.countryId, domNat, usedNames);
        const id = nextGenId();
        const baseRep = clamp(Math.round((c.reputation || 50) * 0.72), 18, 65);

        state.managers[id] = {
          id, name, nat: domNat,
          iso: meta ? meta.iso : (c.countryId || 'ENG'),
          dob: `${1954 + (id % 15)}-06-15`,
          age: 47 - (id % 15),
          clubId: c.id,
          natTeamId: null,
          homeRep: baseRep,
          globalRep: Math.max(8, Math.round(baseRep * 0.35)),
          manMgt: 8 + (id % 6),
          tacKnow: 8 + ((id * 3) % 6),
          motivating: 8 + ((id * 5) % 6),
          discipline: 8 + ((id * 7) % 6),
          youngsters: 8 + ((id * 11) % 6),
          business: 8 + ((id * 13) % 6),
          attrXp: { manMgt: 0, tacKnow: 0, motivating: 0, discipline: 0, youngsters: 0, business: 0 },
          confidence: 75,
          freeSeasons: 0,
          retiringEndOfSeason: false,
          stats: makeEmptyStats(),
          history: []
        };
        c.managerId = id;
      });

      Object.values(state.national?.teams || {}).forEach(nt => {
        if (!nt || nt.natId === Number(state.manager?.natTeamId)) return;
        if (nt.managerId && state.managers[nt.managerId]) return;

        const meta = FGM.National?.getNationMeta(nt.natId);
        const iso = meta ? meta.iso : 'ENG';
        const name = this.generateUniqueManagerName(iso, nt.natId, usedNames);
        const id = nextGenId();
        const baseRep = clamp(Math.round((nt.rep || 50) * 0.75), 22, 72);

        state.managers[id] = {
          id, name, nat: nt.natId, iso,
          dob: `${1952 + (id % 16)}-04-12`,
          age: 49 - (id % 16),
          clubId: null,
          natTeamId: nt.natId,
          homeRep: baseRep,
          globalRep: Math.max(10, Math.round(baseRep * 0.45)),
          manMgt: 9 + (id % 5),
          tacKnow: 9 + ((id * 3) % 5),
          motivating: 9 + ((id * 5) % 5),
          discipline: 9 + ((id * 7) % 5),
          youngsters: 9 + ((id * 11) % 5),
          business: 9 + ((id * 13) % 5),
          attrXp: { manMgt: 0, tacKnow: 0, motivating: 0, discipline: 0, youngsters: 0, business: 0 },
          confidence: 75,
          freeSeasons: 0,
          retiringEndOfSeason: false,
          stats: makeEmptyStats(),
          history: []
        };
        nt.managerId = id;
      });

      if (state.manager) {
        state.manager.stats = state.manager.stats || makeEmptyStats();
        state.manager.history = state.manager.history || [];
        state.manager.attrXp = state.manager.attrXp || { manMgt: 0, tacKnow: 0, motivating: 0, discipline: 0, youngsters: 0, business: 0 };
      }
    },

    generateUniqueManagerName(countryIso, natId, usedNamesSet) {
      const pool = FGM.Career.getDynamicNamePool(countryIso, natId);
      for (let i = 0; i < 40; i++) {
        const fn = pool.first[Math.floor(Math.random() * pool.first.length)];
        const ln = pool.last[Math.floor(Math.random() * pool.last.length)];
        const full = `${fn} ${ln}`;
        if (!usedNamesSet.has(full.toLowerCase())) {
          usedNamesSet.add(full.toLowerCase());
          return full;
        }
      }
      return `${pool.first[0] || 'Alex'} ${pool.last[0] || 'Smith'} ${Math.floor(10 + Math.random() * 89)}`;
    },

    getManagerById(mgrId, state = FGM.Career.state) {
      if (!state) return null;
      if (mgrId === 'USER' && state.manager) {
        const m = state.manager;
        const n1 = Number(m.nat1) || 192;
        return {
          id: 'USER',
          name: m.name || 'Manager',
          nat: n1,
          nat2: Number(m.nat2) || 0,
          iso: FGM.National?.getNationMeta(n1)?.iso || 'TUR',
          dob: m.dob || '1968-06-15',
          age: m.dob ? Math.max(25, (2000 + (state.season || 1)) - Number(String(m.dob).slice(0, 4))) : (32 + (state.season || 1)),
          clubId: state.userClubId || null,
          natTeamId: Number(m.natTeamId) || null,
          homeRep: m.localReps?.[n1] ?? 30,
          localReps: m.localReps || {},
          globalRep: m.globalRep ?? 10,
          manMgt: m.manMgt ?? 10,
          tacKnow: m.tacKnow ?? 10,
          motivating: m.motivating ?? 10,
          discipline: m.discipline ?? 10,
          youngsters: m.youngsters ?? 10,
          business: m.business ?? 10,
          stats: m.stats || makeEmptyStats(),
          history: m.history || [],
          isUser: true
        };
      }
      return (mgrId && state.managers) ? (state.managers[mgrId] || null) : null;
    },

    getClubManager(club, state = FGM.Career.state) {
      if (!club || !state) return null;
      if (club.id === state.userClubId) return this.getManagerById('USER', state);
      return club.managerId ? this.getManagerById(club.managerId, state) : null;
    },

    getNationalManager(natId, state = FGM.Career.state) {
      const nid = Number(natId) || 0;
      if (!nid || !state) return null;
      if (nid === Number(state.manager?.natTeamId)) return this.getManagerById('USER', state);
      const nt = state.national?.teams?.[nid];
      return nt?.managerId ? this.getManagerById(nt.managerId, state) : null;
    },

    recordMatchOutcome(homeClubId, awayClubId, sHome, sAway, state = FGM.Career.state) {
      if (!state) return;
      const applySide = (cid, gf, ga) => {
        const cl = state.clubs[cid];
        if (!cl || cl.isTempEuro) return;
        const mgr = (cid === state.userClubId) ? state.manager : (cl.managerId ? state.managers?.[cl.managerId] : null);
        if (!mgr) return;
        mgr.stats = mgr.stats || makeEmptyStats();
        mgr.stats.matches++;
        if (gf > ga) mgr.stats.w++;
        else if (gf < ga) mgr.stats.l++;
        else mgr.stats.d++;
      };
      applySide(homeClubId, sHome, sAway);
      applySide(awayClubId, sAway, sHome);
    },

    gainManagerAttrXp(mgr, key, rawXp, isMajorHonor = false) {
      if (!mgr || !ATTR_KEYS.includes(key) || rawXp <= 0) return;
      const cur = clamp(Number(mgr[key]) || 10, 1, 20);
      if (cur >= 20) return;

      if (cur >= 15 && !isMajorHonor) {
        rawXp *= 0.12;
      }

      let mult = 1.0;
      if (cur <= 11) mult = 1.0;
      else if (cur <= 14) mult = 0.65;
      else if (cur <= 17) mult = 0.35;
      else mult = 0.18;

      const age = Number(mgr.age) || 45;
      const ageMult = age <= 45 ? 1.15 : (age >= 60 ? 0.35 : 0.90);

      mgr.attrXp = mgr.attrXp || {};
      mgr.attrXp[key] = (mgr.attrXp[key] || 0) + (rawXp * mult * ageMult);

      while (mgr.attrXp[key] >= 100 && (mgr[key] || 10) < 20) {
        mgr.attrXp[key] -= 100;
        mgr[key] = (mgr[key] || 10) + 1;
      }
    },

    decideSeasonalManagerRetirements(state) {
      if (!state || !state.managers) return;
      Object.values(state.managers).forEach(m => {
        if (!m || m.retiringEndOfSeason) return;
        const isActive = !!(m.clubId || m.natTeamId);
        if (!isActive || (m.age || 45) < 64) return;

        const chance = m.age >= 72 ? 0.95 : (m.age >= 69 ? 0.55 : (m.age >= 66 ? 0.30 : 0.15));
        if (Math.random() < chance) {
          m.retiringEndOfSeason = true;
          const teamName = m.clubId && state.clubs[m.clubId]
            ? state.clubs[m.clubId].name
            : (m.natTeamId ? FGM.Career.getNationName(m.natTeamId) : '');
          if (teamName) {
            FGM.Transfer.addNews(state, 'RETIRE', FGM.L('newsMgrRetiring', { mgr: m.name, team: teamName, age: m.age }));
          }
        }
      });
    },

    processWeeklyLifecycle(state) {
      if (!state || !state.managers) return;

      if (state.week >= 10) {
        Object.values(state.clubs || {}).forEach(c => {
          if (!c || c.isTempEuro || c.id === state.userClubId || !c.managerId) return;
          const mgr = state.managers[c.managerId];
          if (!mgr) { c.managerId = null; return; }

          const activeLid = FGM.Career.getClubActiveLeagueId(c);
          const baseLg = FGM.Registry.getLeague(c.leagueId);
          const splitSt = baseLg ? state.splitTiers?.[`${baseLg.countryId}_T${baseLg.tier}`] : null;
          const tbl = state.leagueTables?.[activeLid] || [];
          const rIdx = tbl.findIndex(r => r.clubId === c.id);
          if (rIdx === -1 || (tbl[rIdx].o || 0) < 7) return;

          const rank = rIdx + 1;
          const total = tbl.length;

          // 2 Aşamalı Lig Özel Kontrolü:
          if (splitSt && splitSt.phase === 1) {
            const qLimit = splitSt.qualifyPerGroup || 2;
            const wantsPromo = (c.reputation || 60) >= 52;
            if (wantsPromo && rank > qLimit) {
              mgr.confidence = clamp((mgr.confidence || 75) - (rank > qLimit + 2 ? 6 : 3), 0, 100);
            } else if (rank <= qLimit) {
              mgr.confidence = clamp((mgr.confidence || 75) + 2, 0, 100);
            }
          } else if (splitSt && splitSt.phase === 2 && activeLid === c.leagueId && (c.reputation || 60) >= 54) {
            // Yükselme Ligi'ne kalamayıp Klasman Grubu'na düşmüş güçlü takım -> hedef kaçırıldı!
            mgr.confidence = clamp((mgr.confidence || 75) - 9, 0, 100);
          } else {
            const expectedRank = Math.max(1, Math.round(total * (1 - ((c.reputation || 60) - 42) / 56)));
            if (rank <= expectedRank) {
              mgr.confidence = clamp((mgr.confidence || 75) + 2, 0, 100);
            } else if (rank <= expectedRank + 3) {
              mgr.confidence = clamp((mgr.confidence || 75) - 1, 0, 100);
            } else {
              const drop = rank > expectedRank + 6 ? 7 : 4;
              mgr.confidence = clamp((mgr.confidence || 75) - drop, 0, 100);
            }
          }

          if (mgr.confidence < 22 && Math.random() < 0.55) {
            this.sackClubManager(c, mgr, state);
          }
        });
      }

      const isUserUnemployed = !state.userClubId && !Number(state.manager?.natTeamId);

      Object.values(state.clubs || {}).forEach(c => {
        if (!c || c.isTempEuro || c.id === state.userClubId) return;
        if (c.managerId && state.managers[c.managerId]) return;
        c.managerId = null;

        const userHasOffer = (state.manager?.jobOffers || []).some(o => o.kind === 'CLUB' && o.targetId === c.id);
        if (userHasOffer && Math.random() < 0.75) return;
        if (Math.random() < (isUserUnemployed ? 0.30 : 0.65)) {
          this.hireManagerForClub(c, state);
        }
      });

      Object.values(state.national?.teams || {}).forEach(nt => {
        if (!nt || nt.natId === Number(state.manager?.natTeamId)) return;
        if (nt.managerId && state.managers[nt.managerId]) return;
        nt.managerId = null;

        const userHasOffer = (state.manager?.jobOffers || []).some(o => o.kind === 'NATIONAL' && o.targetId === nt.natId);
        if (userHasOffer && Math.random() < 0.75) return;
        if (Math.random() < 0.60) {
          this.hireManagerForNation(nt, state);
        }
      });
    },

    sackClubManager(club, mgr, state) {
      club.managerId = null;
      mgr.clubId = null;
      mgr.freeSeasons = 0;
      mgr.confidence = 75;
      mgr.homeRep = clamp(mgr.homeRep - 4, 10, 100);
      mgr.globalRep = clamp(mgr.globalRep - 2, 5, 100);
      mgr.history = mgr.history || [];
      mgr.history.push({ season: state.season, yearLabel: state.yearLabel, clubId: club.id, clubName: club.name, role: 'CLUB', reason: 'SACKED' });

      const lg = FGM.Registry.getLeague(club.leagueId);
      if ((lg && lg.tier === 1) || (club.reputation || 60) >= 74 || club.countryId === FGM.Career.getUserClub()?.countryId) {
        FGM.Transfer.addNews(state, 'TRANSFER', FGM.L('newsMgrSacked', { club: club.name, mgr: mgr.name }));
      }
    },

    hireManagerForClub(club, state) {
      if (club.managerId && state.managers[club.managerId]) return;
      const clubNats = new Set(FGM.Career.getNationIdsByCountryCode(club.countryId));
      const cRep = club.reputation || 60;

      const candidates = Object.values(state.managers || {}).filter(m => {
        if (!m || m.retiringEndOfSeason || m.age >= 71) return false;
        const isDom = clubNats.has(Number(m.nat));
        const effRep = isDom ? Math.max(m.homeRep, m.globalRep) : m.globalRep;
        if (effRep < cRep - 16 || effRep > cRep + 15) return false;

        if (!m.clubId) return true;
        const curClub = state.clubs[m.clubId];
        if (!curClub || curClub.id === state.userClubId) return false;
        return cRep >= (curClub.reputation || 60) + 14 && (m.confidence || 75) >= 65;
      });

      if (!candidates.length) return;

      candidates.sort((a, b) => {
        const aDom = clubNats.has(Number(a.nat)) ? 14 : 0;
        const bDom = clubNats.has(Number(b.nat)) ? 14 : 0;
        const aRep = aDom ? Math.max(a.homeRep, a.globalRep) : a.globalRep;
        const bRep = bDom ? Math.max(b.homeRep, b.globalRep) : b.globalRep;
        return ((30 - Math.abs(bRep - cRep)) + bDom + (b.clubId ? -10 : 5))
             - ((30 - Math.abs(aRep - cRep)) + aDom + (a.clubId ? -10 : 5));
      });

      const pick = candidates[Math.floor(Math.random() * Math.min(4, candidates.length))];
      if (!pick) return;

      if (pick.clubId && state.clubs[pick.clubId]) {
        const oldClub = state.clubs[pick.clubId];
        oldClub.managerId = null;
        pick.history = pick.history || [];
        pick.history.push({ season: state.season, yearLabel: state.yearLabel, clubId: oldClub.id, clubName: oldClub.name, role: 'CLUB', reason: 'RESIGNED' });
        FGM.Transfer.addNews(state, 'TRANSFER', FGM.L('newsMgrPoached', { mgr: pick.name, oldClub: oldClub.name, newClub: club.name }));
      } else {
        const lg = FGM.Registry.getLeague(club.leagueId);
        if ((lg && lg.tier === 1) || cRep >= 74 || club.countryId === FGM.Career.getUserClub()?.countryId) {
          FGM.Transfer.addNews(state, 'TRANSFER', FGM.L('newsMgrHired', { club: club.name, mgr: pick.name }));
        }
      }

      pick.clubId = club.id;
      pick.freeSeasons = 0;
      pick.confidence = 78;
      club.managerId = pick.id;
    },

    hireManagerForNation(nt, state) {
      if (nt.managerId && state.managers[nt.managerId]) return;
      const nRep = nt.rep || 60;
      const candidates = Object.values(state.managers || {}).filter(m => {
        if (!m || m.natTeamId || m.retiringEndOfSeason || m.age >= 72) return false;
        const isOwn = Number(m.nat) === Number(nt.natId);
        const effRep = isOwn ? Math.max(m.homeRep, m.globalRep) : m.globalRep;
        return effRep >= nRep - 18 && effRep <= nRep + 18;
      });
      if (!candidates.length) return;

      candidates.sort((a, b) => {
        const aOwn = Number(a.nat) === Number(nt.natId) ? 18 : 0;
        const bOwn = Number(b.nat) === Number(nt.natId) ? 18 : 0;
        return (bOwn + b.globalRep) - (aOwn + a.globalRep);
      });

      const pick = candidates[Math.floor(Math.random() * Math.min(3, candidates.length))];
      if (!pick) return;
      pick.natTeamId = nt.natId;
      pick.freeSeasons = 0;
      nt.managerId = pick.id;
      const nName = FGM.Career.getNationName(nt.natId);
      if (nRep >= 72 || nt.natId === Number(state.manager?.nat1)) {
        FGM.Transfer.addNews(state, 'TRANSFER', FGM.L('newsNatMgrHired', { nation: nName, mgr: pick.name }));
      }
    },

    processEndOfSeason(state, retiredPlayers = []) {
      if (!state || !state.managers) return;

      const euroSemiClubs = new Set();
      const cl = state.euro?.cl, uefa = state.euro?.uefa;
      (cl?.sf || []).forEach(m => { if (m.a) euroSemiClubs.add(m.a); if (m.b) euroSemiClubs.add(m.b); });
      (uefa?.sf || []).forEach(m => { if (m.a) euroSemiClubs.add(m.a); if (m.b) euroSemiClubs.add(m.b); });

      const getClubSeasonRank = (clObj) => {
		if (clObj._lastSeasonRank) return clObj._lastSeasonRank;
        if (!clObj) return null;
        const activeLid = FGM.Career.getClubActiveLeagueId(clObj);
        const tbl = state.leagueTables?.[activeLid] || state.leagueTables?.[clObj.leagueId] || [];
        const rIdx = tbl.findIndex(r => r.clubId === clObj.id);
        return rIdx >= 0 ? (rIdx + 1) : null;
      };

      const evaluateClubManagerSeason = (mgr, club) => {
        if (!mgr || !club) return;
        const activeLid = FGM.Career.getClubActiveLeagueId(club);
        const lg = FGM.Career.getLeagueMeta(activeLid) || FGM.Registry.getLeague(club.leagueId);
        const tbl = state.leagueTables?.[activeLid] || state.leagueTables?.[club.leagueId] || [];
        const rankIdx = tbl.findIndex(r => r.clubId === club.id);
        const isTier1Champ = !!(lg && lg.tier === 1 && rankIdx === 0);
        const isEuroSemi = euroSemiClubs.has(club.id);

        if (isTier1Champ || isEuroSemi) {
          const majorPool = isTier1Champ && isEuroSemi
            ? ['tacKnow', 'motivating', 'manMgt']
            : (isTier1Champ ? ['tacKnow', 'manMgt'] : ['motivating', 'tacKnow']);
          majorPool.sort((a, b) => (mgr[a] || 10) - (mgr[b] || 10));
          this.gainManagerAttrXp(mgr, majorPool[0], 100, true);
        }

        if (rankIdx >= 0) {
          const expectedRank = Math.max(1, Math.round(tbl.length * (1 - ((club.reputation || 60) - 42) / 56)));
          if (rankIdx + 1 <= expectedRank) {
            this.gainManagerAttrXp(mgr, 'tacKnow', 22, false);
            this.gainManagerAttrXp(mgr, 'manMgt', 20, false);
          }
          if (rankIdx === 0) {
            mgr.stats = mgr.stats || makeEmptyStats();
            mgr.stats.trophies++;
            if (mgr.homeRep !== undefined) mgr.homeRep = clamp(mgr.homeRep + 3, 1, 100);
            if (mgr.globalRep !== undefined) mgr.globalRep = clamp(mgr.globalRep + 2, 1, 100);
          }
        }

        const netTrProfit = (club.seasonTransferIncome || 0) - (club.seasonTransferSpend || 0);
        if (netTrProfit > 0.05) {
          this.gainManagerAttrXp(mgr, 'business', 28, false);
        }

        const youthPlayed = (club.roster || []).map(pid => state.players[pid]).filter(p =>
          p && (p.age || 25) <= 21 && (p.seasonApps || 0) >= 12
        ).length;
        if (youthPlayed >= 2) {
          this.gainManagerAttrXp(mgr, 'youngsters', 28, false);
        }

        const totalReds = (club.roster || []).reduce((s, pid) => s + (state.players[pid]?.seasonReds || 0), 0);
        if (totalReds === 0) {
          this.gainManagerAttrXp(mgr, 'discipline', 22, false);
        }

        club.seasonTransferIncome = 0;
        club.seasonTransferSpend = 0;
      };

      if (state.manager) {
        state.manager.history = state.manager.history || [];
        if (state.userClubId && state.clubs[state.userClubId]) {
          const uCl = state.clubs[state.userClubId];
          evaluateClubManagerSeason(state.manager, uCl);
          const uRank = getClubSeasonRank(uCl);
          state.manager.history.push({
            season: state.season,
            yearLabel: state.yearLabel,
            clubId: uCl.id,
            clubName: uCl.name,
            role: 'CLUB',
            rank: uRank,
            reason: 'SEASON'
          });
        } else if (Number(state.manager.natTeamId) > 0) {
          state.manager.history.push({
            season: state.season,
            yearLabel: state.yearLabel,
            natTeamId: Number(state.manager.natTeamId),
            clubName: FGM.Career.getNationName(state.manager.natTeamId),
            role: 'NATIONAL',
            rank: null,
            reason: 'SEASON'
          });
        } else {
          state.manager.history.push({
            season: state.season,
            yearLabel: state.yearLabel,
            clubId: null,
            clubName: null,
            role: 'NONE',
            rank: null,
            reason: 'UNEMPLOYED'
          });
        }
      }

      Object.values(state.managers).forEach(m => {
        if (m.clubId && state.clubs[m.clubId]) {
          const cl = state.clubs[m.clubId];
          evaluateClubManagerSeason(m, cl);
          m.freeSeasons = 0;
          const rankVal = getClubSeasonRank(cl);
          m.history = m.history || [];
          m.history.push({
            season: state.season,
            yearLabel: state.yearLabel,
            clubId: cl.id,
            clubName: cl.name,
            role: 'CLUB',
            rank: rankVal,
            reason: 'SEASON'
          });
        } else if (m.natTeamId) {
          m.freeSeasons = 0;
          m.history = m.history || [];
          m.history.push({
            season: state.season,
            yearLabel: state.yearLabel,
            natTeamId: m.natTeamId,
            clubName: FGM.Career.getNationName(m.natTeamId),
            role: 'NATIONAL',
            rank: null,
            reason: 'SEASON'
          });
        } else {
          m.freeSeasons = (m.freeSeasons || 0) + 1;
          m.history = m.history || [];
          m.history.push({
            season: state.season,
            yearLabel: state.yearLabel,
            clubId: null,
            clubName: null,
            role: 'NONE',
            rank: null,
            reason: 'UNEMPLOYED'
          });
        }

        m.age = (m.age || 45) + 1;

        // 3 sezon kulüp/milli takım çalıştırmayan hocalar haber düşmeden sessizce emekli olur
        if (!m.clubId && !m.natTeamId && m.freeSeasons >= 3) {
          delete state.managers[m.id];
          return;
        }

        // Aktifken emeklilik kararı alan veya 72+ yaşına ulaşan hocalar emekli olur
        if (m.retiringEndOfSeason || m.age >= 72) {
          if (m.clubId && state.clubs[m.clubId]) {
            m.history = m.history || [];
            m.history.push({ season: state.season, yearLabel: state.yearLabel, clubId: m.clubId, clubName: state.clubs[m.clubId].name, role: 'CLUB', reason: 'RETIRED' });
            state.clubs[m.clubId].managerId = null;
          }
          if (m.natTeamId && state.national?.teams?.[m.natTeamId]) {
            m.history = m.history || [];
            m.history.push({ season: state.season, yearLabel: state.yearLabel, natTeamId: m.natTeamId, clubName: FGM.Career.getNationName(m.natTeamId), role: 'NATIONAL', reason: 'RETIRED' });
            state.national.teams[m.natTeamId].managerId = null;
          }
          delete state.managers[m.id];
        }
      });

      // Emekli olan 74+ OVR futbolcuların %25'i yeni TD olarak havuza katılır
      const usedNames = new Set(Object.values(state.managers).map(m => m.name.toLowerCase()));
      let nextId = Math.max(960000, ...Object.keys(state.managers).map(Number).filter(n => !isNaN(n))) + 1;

      (retiredPlayers || []).forEach(p => {
        if (!p || (p.ovr || 50) < 74 || Math.random() > 0.25) return;
        if (usedNames.has(p.name.toLowerCase())) return;
        usedNames.add(p.name.toLowerCase());

        const natId = Number(p.nat) || 60;
        const meta = FGM.National?.getNationMeta(natId);
        const startRep = clamp(Math.round((p.rep || 65) * 0.65), 25, 62);
        const id = nextId++;

        state.managers[id] = {
          id,
          name: p.name,
          nat: natId,
          iso: meta ? meta.iso : 'ENG',
          dob: `${2000 + state.season - p.age}-05-15`,
          age: p.age,
          clubId: null,
          natTeamId: null,
          homeRep: startRep,
          globalRep: Math.max(12, Math.round(startRep * 0.55)),
          manMgt: 9 + Math.floor(Math.random() * 5),
          tacKnow: 8 + Math.floor(Math.random() * 5),
          motivating: 10 + Math.floor(Math.random() * 5),
          discipline: 9 + Math.floor(Math.random() * 5),
          youngsters: 9 + Math.floor(Math.random() * 5),
          business: 7 + Math.floor(Math.random() * 5),
          attrXp: { manMgt: 0, tacKnow: 0, motivating: 0, discipline: 0, youngsters: 0, business: 0 },
          confidence: 75,
          freeSeasons: 0,
          retiringEndOfSeason: false,
          stats: makeEmptyStats(),
          history: []
        };

        if ((p.ovr || 50) >= 80) {
          FGM.Transfer.addNews(state, 'TRANSFER', FGM.L('newsPlayerBecameMgr', { name: p.name }));
        }
      });
    },

    evaluateAndSyncNationalManagersAfterFinals(state, finalsObj) {
      if (!state || !state.managers || !state.national?.teams) return;

      const champId = Number(finalsObj?.championId) || 0;
      const reachedKo = new Set();
      ['r16', 'qf', 'sf'].forEach(k => {
        (finalsObj?.[k] || []).forEach(m => {
          if (m.a) reachedKo.add(Number(m.a));
          if (m.b) reachedKo.add(Number(m.b));
        });
      });
      if (finalsObj?.final) {
        if (finalsObj.final.a) reachedKo.add(Number(finalsObj.final.a));
        if (finalsObj.final.b) reachedKo.add(Number(finalsObj.final.b));
      }

      const reachedSf = new Set();
      (finalsObj?.sf || []).forEach(m => {
        if (m.a) reachedSf.add(Number(m.a));
        if (m.b) reachedSf.add(Number(m.b));
      });

      Object.values(state.managers).forEach(m => {
        const nid = Number(m.natTeamId) || 0;
        if (!nid) return;
        const nt = state.national.teams[nid];
        if (!nt) { m.natTeamId = null; return; }

        const target = nt.boardTarget || 'QUALIFY';
        let failed = false;

        if (nid === champId) {
          m.stats = m.stats || makeEmptyStats();
          m.stats.trophies++;
          m.homeRep = clamp((m.homeRep || 50) + 10, 1, 100);
          m.globalRep = clamp((m.globalRep || 30) + 12, 1, 100);
          this.gainManagerAttrXp(m, 'motivating', 100, true);
          failed = false;
        } else if (target === 'SF' && !reachedSf.has(nid)) {
          failed = Math.random() < 0.65;
        } else if (target === 'QUALIFY' && !reachedKo.has(nid)) {
          failed = Math.random() < 0.45;
        }

        if (failed) {
          m.history = m.history || [];
          m.history.push({
            season: state.season,
            yearLabel: state.yearLabel,
            natTeamId: nid,
            clubName: FGM.Career.getNationName(nid),
            role: 'NATIONAL',
            reason: 'SACKED'
          });
          m.natTeamId = null;
          nt.managerId = null;
        } else {
          nt.managerId = m.id;
        }
      });
    },
	    // Yaz Turnuvası (Dünya Kupası / Avrupa Şampiyonası) sonrası milli takım hocalarını değerlendir ve koru
    evaluateAndSyncNationalManagersAfterFinals(state, finalsObj) {
      if (!state || !state.managers || !state.national?.teams) return;

      const champId = Number(finalsObj?.championId) || 0;
      const reachedKo = new Set();
      ['r16', 'qf', 'sf'].forEach(k => {
        (finalsObj?.[k] || []).forEach(m => {
          if (m.a) reachedKo.add(Number(m.a));
          if (m.b) reachedKo.add(Number(m.b));
        });
      });
      if (finalsObj?.final) {
        if (finalsObj.final.a) reachedKo.add(Number(finalsObj.final.a));
        if (finalsObj.final.b) reachedKo.add(Number(finalsObj.final.b));
      }

      const reachedSf = new Set();
      (finalsObj?.sf || []).forEach(m => {
        if (m.a) reachedSf.add(Number(m.a));
        if (m.b) reachedSf.add(Number(m.b));
      });

      Object.values(state.managers).forEach(m => {
        const nid = Number(m.natTeamId) || 0;
        if (!nid) return;
        const nt = state.national.teams[nid];
        if (!nt) { m.natTeamId = null; return; }

        const target = nt.boardTarget || 'QUALIFY';
        let failed = false;

        if (nid === champId) {
          // Şampiyon olan milli takım hocası (örn. İrlanda) kupa ve büyük itibar kazanır, asla kovulmaz!
          m.stats = m.stats || makeEmptyStats();
          m.stats.trophies++;
          m.homeRep = clamp((m.homeRep || 50) + 10, 1, 100);
          m.globalRep = clamp((m.globalRep || 30) + 12, 1, 100);
          this.gainManagerAttrXp(m, 'motivating', 100, true);
          failed = false;
        } else if (target === 'SF' && !reachedSf.has(nid)) {
          failed = Math.random() < 0.65; // Büyük favori yarı finale kalamadıysa %65 ayrılık
        } else if (target === 'QUALIFY' && !reachedKo.has(nid)) {
          failed = Math.random() < 0.45; // Gruptan çıkamadıysa %45 ayrılık
        }

        if (failed) {
          m.history = m.history || [];
          m.history.push({
            season: state.season,
            yearLabel: state.yearLabel,
            natTeamId: nid,
            clubName: FGM.Career.getNationName(nid),
            role: 'NATIONAL',
            reason: 'SACKED'
          });
          m.natTeamId = null;
          nt.managerId = null;
        } else {
          // Başarılı hocaları yeni eleme döngüsündeki milli takım kaydına geri bağla
          nt.managerId = m.id;
        }
      });
    }
  };
})(window.FGM);
