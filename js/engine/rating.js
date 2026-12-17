window.FGM = window.FGM || {};

(function (FGM) {
  const { clamp } = FGM.Utils;

  const FORMATION_442 = ['KL', 'DEF', 'DEF', 'DEF', 'DEF', 'OS', 'OS', 'OS', 'OS', 'FV', 'FV'];

  FGM.Rating = {
    FORMATION_442,

    getTier(ovr) {
      if (ovr >= 82) return 'star';
      if (ovr >= 72) return 'starter';
      return 'squad';
    },

    getPositionPenalty(playerPos, slotPos) {
      if (!slotPos || playerPos === slotPos) return 0;
      if (playerPos === 'KL' || slotPos === 'KL') return 28;
      if ((playerPos === 'DEF' && slotPos === 'FV') || (playerPos === 'FV' && slotPos === 'DEF')) return 14;
      return 6;
    },

    getFitnessPenalty(player) {
      if (!player) return 0;
      const f = player.fitness !== undefined ? player.fitness : 100;
      if (f >= 75) return 0;
      if (f >= 55) return Math.round(((75 - f) / 20) * 4) + 1;
      return Math.round(((55 - f) / 10) * 3) + 6;
    },

    getEffectiveOvr(player, slotPos) {
      if (!player) return 40;
      const pen = this.getPositionPenalty(player.pos, slotPos);
      const fitPen = this.getFitnessPenalty(player);
      return clamp(player.ovr - pen - fitPen, 30, 99);
    },

    getPlayerPrestige(player, isDomestic = false) {
      if (!player) return 50;
      const rep = player.rep || player.ovr;
      const wrep = player.worldRep || Math.max(35, rep - 12);
      if (isDomestic) return Math.round(player.ovr * 0.40 + rep * 0.60);
      return Math.round(player.ovr * 0.55 + wrep * 0.45);
    },

    calcMarketValue(player) {
      const g = player.seasonGoals || 0, a = player.seasonAssists || 0, cs = player.seasonCleanSheets || 0;
      let perfBonus = 0;
      if (player.pos === 'KL') perfBonus = cs * 0.025 + a * 0.03;
      else if (player.pos === 'DEF') perfBonus = g * 0.032 + a * 0.028;
      else if (player.pos === 'OS') perfBonus = g * 0.022 + a * 0.032;
      else perfBonus = g * 0.020 + a * 0.025;
      const perfMult = clamp(1 + perfBonus, 1.0, 1.55);
      const trophyMult = clamp(1 + (player.trophyBoost || 0), 1.0, 1.35);

      if (player.baseMarketVal && player.baseMarketVal > 0) {
        const ovrDiff = clamp(player.ovr - (player.initOvr || player.ovr), -12, 12);
        const ovrMult = Math.pow(1.14, ovrDiff);
        const ageDecay = player.age >= 34 ? 0.72 : (player.age >= 32 ? 0.86 : 1.0);
        return +Math.max(0.05, player.baseMarketVal * ovrMult * ageDecay * perfMult * trophyMult).toFixed(2);
      }

      const base = Math.pow(Math.max(1, player.ovr - 53) / 10, 3.10) * 0.58;
      let ageMult = 1.0;
      if (player.age <= 21) ageMult = 1.28;
      else if (player.age <= 26) ageMult = 1.15;
      else if (player.age >= 33) ageMult = 0.35;
      else if (player.age >= 30) ageMult = 0.62;
      const potGap = Math.max(0, (player.pot || player.peakOvr || player.ovr) - player.ovr);
      const potMult = player.age <= 22 ? (1 + Math.min(0.45, potGap * 0.03)) : 1.0;

      return +Math.max(0.08, base * ageMult * potMult * perfMult * trophyMult).toFixed(2);
    },

    calcPeriodWage(player) {
      const ovrFactor = Math.pow(Math.max(1, player.ovr - 45) / 10, 2.35) * 0.015;
      const ageMult = player.age >= 33 ? 0.85 : (player.age <= 20 ? 0.72 : 1.0);
      return +Math.max(0.01, ovrFactor * ageMult).toFixed(2);
    },

    getExpectedWage(player, mode = 'RENEW', buyerClub = null) {
      const curWage = player.wage || this.calcPeriodWage(player);
      const ovrWage = this.calcPeriodWage(player);
      const base = ovrWage > curWage
        ? Math.min(ovrWage, Math.max(curWage * 2.4, curWage + 0.04), curWage + 0.16)
        : curWage;
      const g = player.seasonGoals || 0, a = player.seasonAssists || 0, cs = player.seasonCleanSheets || 0;
      const perfMult = clamp(1 + (player.pos === 'KL' ? cs * 0.014 : (g * 0.012 + a * 0.015)), 1.0, 1.35);
      const trophyMult = clamp(1 + (player.trophyBoost || 0) * 0.7, 1.0, 1.25);
      let modeMult = 1.0;
      if (mode === 'BOSMAN') {
        const st = (FGM.Career && FGM.Career.state) || null;
        const sellerClub = st && player.clubId ? st.clubs[player.clubId] : null;
        if (buyerClub && sellerClub && st) {
          const inSellerXI = (sellerClub.lineup || []).includes(player.id);
          const lowApps = !inSellerXI && ((player.seasonApps || 0) < Math.max(3, Math.floor(Math.max(0, (st.week || 1) - 5) * 0.30)));
          const willPlayAtBuyer = player.ovr >= (this.calcClubRating(buyerClub, st.players) - 3);
          const repDiff = (buyerClub.reputation || 65) - (sellerClub.reputation || 65);
          if (lowApps && (willPlayAtBuyer || repDiff >= -2)) modeMult = 1.06;
          else if (repDiff < 0) modeMult = 1.24 + Math.min(0.26, Math.abs(repDiff) * 0.02);
          else if (repDiff >= 5) modeMult = 1.08;
          else modeMult = 1.15;
        } else {
          modeMult = 1.15;
        }
      }
      return +Math.max(0.01, base * (player.wageDemandMult || 1.0) * perfMult * trophyMult * modeMult).toFixed(2);
    },

    calcSigningBonus(player, mode = 'FREE') {
      const val = this.calcMarketValue(player);
      if (mode === 'BOSMAN') return +Math.max(0.05, val * 0.20).toFixed(2);
      if (mode === 'FREE') return +Math.max(0.03, val * 0.10).toFixed(2);
      return 0;
    },

    calcWindowSponsorIncome(club) {
      const rep = clamp(club.reputation || 65, 42, 96);
      return +Math.max(0.18, Math.pow(Math.max(1, rep - 42) / 10, 2.15) * 0.23).toFixed(2);
    },

    getContractPreference(player) {
      const age = player.age || 25;
      if (age <= 24) return { minYears: 3, maxYears: 5, idealYears: 4 };
      if (age <= 28) return { minYears: 2, maxYears: 5, idealYears: 3 };
      if (age <= 31) return { minYears: 2, maxYears: 3, idealYears: 2 };
      return { minYears: 1, maxYears: 2, idealYears: 1 };
    },

    getEffectiveClubRep(club, state = null) {
      const st = state || (FGM.Career && FGM.Career.state) || null;
      const league = FGM.Registry.getLeague(club.leagueId);
      if (league && league.tier > 1) return (club.reputation || 65) - (league.tier - 1) * 7 - 2;
      let rank = 10;
      if (st && FGM.EuroCups && FGM.EuroCups.getCountryRank && club.countryId) {
        rank = FGM.EuroCups.getCountryRank(club.countryId, st);
      } else {
        const c = FGM.Registry.countries[club.countryId];
        if (c && c.uefaRank) rank = c.uefaRank;
      }
      const bonus = rank <= 5 ? 3 : (rank <= 10 ? -3 : -5);
      return (club.reputation || 65) + bonus;
    },

    calcContractAcceptanceChance(club, player, targetTotalYears, offeredWage, mode = 'RENEW', offeredBonus = null) {
      const reasons = [];
      if (player.retiringEndOfSeason) {
        return { chance: 0, flatReject: true, reasons: [FGM.L('errRetiringPlayer')] };
      }

      const st = (FGM.Career && FGM.Career.state) || null;
      const effRep = this.getEffectiveClubRep(club, st);
      const buyerRank = (st && FGM.EuroCups && FGM.EuroCups.getCountryRank && club.countryId)
        ? FGM.EuroCups.getCountryRank(club.countryId, st) : 10;
      const expectedWage = this.getExpectedWage(player, mode, club);
      const wageRatio = offeredWage / expectedWage;

      if (wageRatio < 0.45) {
        return { chance: 0, flatReject: true, reasons: [FGM.L('errWageTooLow')] };
      }

      let chance = 64;
      if (mode === 'BOSMAN') chance -= 8;

      if (wageRatio >= 1.0) {
        chance += 8 + Math.min(28, (wageRatio - 1.0) * 65);
      } else {
        const deficit = 1.0 - wageRatio;
        chance -= Math.pow(deficit * 10, 1.32) * 3.8;
        if (wageRatio < 0.90) reasons.push(FGM.L('reasonWageBelow', { wage: FGM.Utils.fmtWage(expectedWage) }));
      }

      let expectedBonus = 0, counterBonus = 0;
      if (mode === 'FREE' || mode === 'BOSMAN') {
        expectedBonus = this.calcSigningBonus(player, mode);
        const effBonus = offeredBonus !== null ? Math.max(0, offeredBonus) : expectedBonus;
        const bonusRatio = effBonus / Math.max(0.01, expectedBonus);
        if (bonusRatio >= 1.0) {
          chance += Math.min(18, (bonusRatio - 1.0) * 32);
        } else {
          const bDeficit = 1.0 - bonusRatio;
          chance -= Math.pow(bDeficit * 10, 1.25) * 2.2;
          if (bonusRatio < 0.88) reasons.push(FGM.L('reasonBonusBelow', { amt: FGM.Utils.fmtMoney(expectedBonus) }));
        }
        counterBonus = +Math.max(expectedBonus * 1.05, effBonus * 1.12).toFixed(2);
      }

      const pref = this.getContractPreference(player);
      if (targetTotalYears >= pref.minYears && targetTotalYears <= pref.maxYears) {
        chance += targetTotalYears === pref.idealYears ? 12 : 8;
      } else {
        const dist = targetTotalYears < pref.minYears ? (pref.minYears - targetTotalYears) : (targetTotalYears - pref.maxYears);
        chance -= dist * 9;
        reasons.push(FGM.L('reasonPrefYears', { min: pref.minYears, max: pref.maxYears }));
      }

      const sellerClub = st && player.clubId ? st.clubs[player.clubId] : null;
      const isDomestic = !!(sellerClub && sellerClub.countryId === club.countryId);
      const pPrestige = this.getPlayerPrestige(player, isDomestic);

      let flatReject = false;
      if (mode === 'FREE' || mode === 'BOSMAN') {
        const margin = pPrestige >= 84 ? 4 : (pPrestige >= 80 ? 6 : (pPrestige >= 76 ? 7 : 10));
        if (effRep < pPrestige - margin || (player.ovr >= 85 && (player.worldRep || 60) >= 75 && buyerRank > 5 && (club.reputation || 65) < 87)) {
          flatReject = true; chance = 0;
          reasons.push(FGM.L('reasonRepTooLow'));
        }
      } else if (mode === 'RENEW') {
        const gap = pPrestige - effRep;
        if (gap > 11) {
          chance -= (gap - 11) * 3.5;
          reasons.push(FGM.L('reasonWantsBiggerClub'));
        }
      }

      const counterYears = clamp(
        targetTotalYears < pref.minYears ? pref.minYears : (targetTotalYears > pref.maxYears ? pref.maxYears : targetTotalYears),
        1, 5
      );
      const counterWage = +Math.max(expectedWage * 1.08, offeredWage * 1.12).toFixed(2);

      return { chance: Math.round(clamp(chance, 0, 100)), flatReject, reasons, counterYears, counterWage, counterBonus };
    },

    getClubPlayers(club, playersMap) { return (club.roster || []).map(id => playersMap[id]).filter(Boolean); },
    isPlayerAvailable(p) {
      return p && (p.injuredWeeks || 0) <= 0 && (p.banMatches || 0) <= 0 && (p.fitness === undefined || p.fitness >= 50);
    },

    autoPickXI(club, playersMap) {
      const all = this.getClubPlayers(club, playersMap);
      const avail = all.filter(p => this.isPlayerAvailable(p));
      const pool = avail.length >= 11 ? avail : all;
      const used = new Set(), xi = new Array(11).fill(null);

      FORMATION_442.forEach((slotPos, idx) => {
        const cands = pool
          .filter(p => !used.has(p.id) && p.pos === slotPos)
          .sort((a, b) => (this.isPlayerAvailable(b) ? 1 : 0) - (this.isPlayerAvailable(a) ? 1 : 0) || (this.getEffectiveOvr(b, slotPos) - this.getEffectiveOvr(a, slotPos)));
        if (cands.length) { xi[idx] = cands[0].id; used.add(cands[0].id); }
      });

      FORMATION_442.forEach((slotPos, idx) => {
        if (xi[idx]) return;
        const cands = pool
          .filter(p => !used.has(p.id))
          .sort((a, b) => ((this.isPlayerAvailable(b) ? 1 : 0) - (this.isPlayerAvailable(a) ? 1 : 0)) || (this.getEffectiveOvr(b, slotPos) - this.getEffectiveOvr(a, slotPos)));
        if (cands.length) { xi[idx] = cands[0].id; used.add(cands[0].id); }
      });

      let improved = true;
      while (improved) {
        improved = false;
        for (let idx = 0; idx < FORMATION_442.length; idx++) {
          const slotPos = FORMATION_442[idx];
          const cur = playersMap[xi[idx]];
          const curAvail = this.isPlayerAvailable(cur) ? 1 : 0;
          const curEff = cur ? this.getEffectiveOvr(cur, slotPos) : 0;
          const bestBench = pool
            .filter(p => !used.has(p.id))
            .sort((a, b) => ((this.isPlayerAvailable(b) ? 1 : 0) - (this.isPlayerAvailable(a) ? 1 : 0)) || (this.getEffectiveOvr(b, slotPos) - this.getEffectiveOvr(a, slotPos)))[0];
          if (!bestBench) continue;
          const bAvail = this.isPlayerAvailable(bestBench) ? 1 : 0;
          const bEff = this.getEffectiveOvr(bestBench, slotPos);
          if (bAvail > curAvail || (bAvail === curAvail && bEff > curEff)) {
            if (cur) used.delete(cur.id);
            xi[idx] = bestBench.id;
            used.add(bestBench.id);
            improved = true;
          }
        }
      }

      club.lineup = xi.filter(Boolean);
      if (!club.captainId || !club.lineup.includes(club.captainId)) {
        const capCand = club.lineup.map(id => playersMap[id]).filter(Boolean).sort((a, b) => (b.ovr + b.age * 0.25) - (a.ovr + a.age * 0.25))[0];
        if (capCand) club.captainId = capCand.id;
      }
      return club.lineup;
    },

    isLineupValid(club, playersMap) {
      if (!club.lineup || club.lineup.length !== 11) return false;
      const seen = new Set();
      for (const pid of club.lineup) {
        if (!pid || seen.has(pid)) return false;
        seen.add(pid);
        const p = playersMap[pid];
        if (!p || !club.roster.includes(pid) || !this.isPlayerAvailable(p)) return false;
      }
      return true;
    },

    calcClubRating(club, playersMap) {
      const squad = this.getClubPlayers(club, playersMap);
      if (!squad.length) return 50;
      if (!club.lineup || club.lineup.length !== 11) this.autoPickXI(club, playersMap);
      const xiIds = new Set(club.lineup);
      let xiSum = 0, xiCount = 0;
      club.lineup.forEach((pid, idx) => {
        const p = playersMap[pid]; if (!p) return;
        let eff = this.getEffectiveOvr(p, FORMATION_442[idx]);
        if (!this.isPlayerAvailable(p)) eff = Math.max(30, eff - 18);
        xiSum += eff; xiCount++;
      });
      const xiAvg = xiCount > 0 ? xiSum / xiCount : 55;
      const topBench = squad.filter(p => !xiIds.has(p.id)).sort((a, b) => b.ovr - a.ovr).slice(0, 5);
      const benchAvg = topBench.length > 0 ? topBench.reduce((s, p) => s + p.ovr, 0) / topBench.length : xiAvg - 4;
      let capBonus = 0;
      if (club.captainId && xiIds.has(club.captainId)) {
        const cap = playersMap[club.captainId];
        if (cap && this.isPlayerAvailable(cap)) capBonus = cap.age >= 25 ? 1.0 : 0.6;
      }
      return Math.round(clamp(xiAvg * 0.88 + benchAvg * 0.12 + capBonus, 35, 99));
    },

    getLineupGkRating(club, playersMap) {
      if (!club.lineup || !club.lineup.length) return 60;
      const gk = playersMap[club.lineup[0]];
      return gk ? this.getEffectiveOvr(gk, 'KL') : 55;
    },

    calcClubWageBill(club, playersMap) {
      let total = 0;
      this.getClubPlayers(club, playersMap).forEach(p => {
        const w = p.wage || this.calcPeriodWage(p);
        if (p.loanFromClubId) {
          const pct = p.loanWagePct !== undefined ? p.loanWagePct : 100;
          total += w * (pct / 100);
        } else {
          total += w;
        }
      });
      Object.values(playersMap).forEach(p => {
        if (p.loanFromClubId === club.id) {
          const pct = p.loanWagePct !== undefined ? p.loanWagePct : 100;
          total += (p.wage || this.calcPeriodWage(p)) * ((100 - pct) / 100);
        }
      });
      return +total.toFixed(2);
    },

    pickGoalScorer(club, playersMap) {
      const xi = (club.lineup || []).map(id => playersMap[id]).filter(Boolean);
      const pool = xi.filter(p => p.pos !== 'KL');
      const source = pool.length ? pool : this.getClubPlayers(club, playersMap).filter(p => p.pos !== 'KL');
      if (!source.length) return this.getClubPlayers(club, playersMap)[0] || null;
      const weights = source.map(p => (p.pos === 'FV' ? 4.5 : (p.pos === 'OS' ? 2.2 : 0.9)) * (0.6 + p.ovr / 100));
      let r = Math.random() * weights.reduce((a, b) => a + b, 0);
      for (let i = 0; i < source.length; i++) { r -= weights[i]; if (r <= 0) return source[i]; }
      return source[0];
    }
  };
})(window.FGM);