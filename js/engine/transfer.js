window.FGM = window.FGM || {};

(function (FGM) {
  const { fmtMoney, uid, clamp } = FGM.Utils;

  FGM.Transfer = {
    MIN_SQUAD: 16,
    MAX_LOANED_IN: 5,
	
	 isTerminationLocked(player, state) {
   return (player.termLockUntilWeek || 0) > state.week;
 },

 getTerminationCalc(player) {
   const yrs = Math.max(1, Number(player.contractYears) || 1);
   const periods = yrs * 2; // 1 yıl = 2 (6 aylık) maaş dönemi
   const pWage = player.wage || FGM.Rating.calcPeriodWage(player);
   const totalRemainingWage = +(periods * pWage).toFixed(4);

   const age = Number(player.age) || 25;
   let basePct = 0.25;
   if (age >= 33) basePct = 0.50;
   else if (age >= 30) basePct = 1 / 3;

   // Oyuncunun gizli minimum kabul eşiği (baz talep ile onun %72'si arasında)
   const initialDemand = +(Math.max(0.002, totalRemainingWage * basePct)).toFixed(4);
   const hiddenMinAccept = +(Math.max(0.001, initialDemand * 0.72)).toFixed(4);

   return {
     yrs,
     periods,
     pWage,
     totalRemainingWage,
     basePct: Math.round(basePct * 100),
     initialDemand,
     hiddenMinAccept
   };
 },

 evaluateContractTermination(club, player, offeredFeeM, state) {
   if (player.loanFromClubId) return { ok: false, flatReject: true, reason: FGM.L('errCantListLoan') };
   if (player.refusesExitThisSeason) return { ok: false, flatReject: true, reason: FGM.L('termRefusesSeason', { player: player.name }) };
   if (this.getOwnedPlayerCount(club, state) <= this.MIN_SQUAD) return { ok: false, flatReject: true, reason: FGM.L('errMinOwnedSquad', { min: this.MIN_SQUAD }) };
   if (this.isTerminationLocked(player, state)) return { ok: false, flatReject: true, reason: FGM.L('termLocked1Mo', { player: player.name }) };

   const calc = this.getTerminationCalc(player);
   const pend = player.termPending && player.termPending.week === state.week
     ? player.termPending
     : { week: state.week, attemptsLeft: 3, currentDemand: calc.initialDemand };

   // Arka planda gizli kabul ihtimali hesabı (oyuncuya gösterilmez)
   const ratio = offeredFeeM / Math.max(0.001, pend.currentDemand);
   let acceptChance = 0;
   if (ratio >= 1.0) acceptChance = 100;
   else if (offeredFeeM >= calc.hiddenMinAccept) {
     const span = Math.max(0.0005, pend.currentDemand - calc.hiddenMinAccept);
     const pos = clamp((offeredFeeM - calc.hiddenMinAccept) / span, 0, 1);
     acceptChance = 25 + pos * 65; // %25 ile %90 arası gizli ihtimal
   } else {
     acceptChance = 0;
   }

   if (Math.random() * 100 < acceptChance) {
     // Anlaşma sağlandı -> Sözleşme feshedilir, tazminat kasadan düşer, oyuncu serbest kalır
     player.termPending = null;
     club.budget = +(club.budget - offeredFeeM).toFixed(4);
     club.roster = club.roster.filter(id => id !== player.id);
     club.lineup = (club.lineup || []).filter(id => id !== player.id);

     const oldClubName = club.name;
     player.clubId = null;
     player.contractYears = 0;
     player.listedFor = null;
     player.wantsTransfer = false;
     player.wantsRaise = false;
     player.preContractClubId = null;
     state.freeAgents.push(player.id);

     FGM.Rating.autoPickXI(club, state.players);
     if (club.id === state.userClubId) {
       state.financeLog.unshift({ week: state.week, season: state.season, text: `✂️ Fesih: ${player.name}`, amount: -offeredFeeM });
     }
     this.addNews(state, 'TRANSFER', FGM.L('termNewsDone', { club: oldClubName, player: player.name, amt: fmtMoney(offeredFeeM) }), [player.id]);
     if (FGM.Career.logPlayerHistory) {
       FGM.Career.logPlayerHistory(player, { type: 'TRANSFER', fromName: oldClubName, toClubId: null, toName: FGM.L('freeWord'), fee: offeredFeeM, mode: 'FREE' });
     }
     return { ok: true, fee: offeredFeeM };
   }

   // Reddedildi -> Deneme hakkını 1 düşür
   pend.attemptsLeft -= 1;
   if (pend.attemptsLeft <= 0) {
     player.termPending = null;
     player.termLockUntilWeek = state.week + 4; // 1 ay (4 hafta) fesih kilidi
     return { ok: false, locked: true, reason: FGM.L('termLocked1Mo', { player: player.name }) };
   }

   // Oyuncu talebini biraz daha yükseltebilir (ya da orta noktaya çekebilir)
   const bump = ratio < 0.55 ? 1.08 : 1.02;
   const maxCap = +(calc.totalRemainingWage * 0.85).toFixed(4);
   pend.currentDemand = +Math.min(maxCap, Math.max(offeredFeeM + 0.001, pend.currentDemand * bump)).toFixed(4);
   player.termPending = pend;

   return {
     ok: false,
     counter: true,
     attemptsLeft: pend.attemptsLeft,
     currentDemand: pend.currentDemand,
     reason: FGM.L('termCounterMsg', { player: player.name, amt: fmtMoney(pend.currentDemand) })
   };
 },


    getOwnedPlayerCount(club, state) {
      if (!club || !club.roster) return 0;
      return club.roster.filter(id => {
        const p = state.players[id];
        return p && !p.loanFromClubId;
      }).length;
    },

    getLoanedInCount(club, state) {
      if (!club || !club.roster) return 0;
      return club.roster.filter(id => {
        const p = state.players[id];
        return p && !!p.loanFromClubId;
      }).length;
    },

    getWindowStatus(state) {
      if (state && state.national && state.national.phase === 'FINALS') {
        return 'CLOSED';
      }
      if (FGM.Career && FGM.Career.getWeekDateObj) {
        const d = FGM.Career.getWeekDateObj(state);
        if (d) {
          const m = d.getMonth();
          if (m === 6 || m === 7) return 'SUMMER';
          if (m === 0) return 'WINTER';
          return 'CLOSED';
        }
      }
      const w = state.week, mid = state.winterWindowStart || 27;
      if (w >= 1 && w <= 8) return 'SUMMER';
      if (w >= mid && w <= mid + 3) return 'WINTER';
      return 'CLOSED';
    },


    isWindowOpen(state) { return this.getWindowStatus(state) !== 'CLOSED'; },
    isBosmanActive(state) {
      if (FGM.Career && FGM.Career.getWeekDateObj) {
        const d = FGM.Career.getWeekDateObj(state);
        if (d) return d.getMonth() <= 5;
      }
      return state.week >= (state.winterWindowStart || 27);
    },

    isBosmanEligible(player, state) {
      return this.isBosmanActive(state) && player.clubId && !player.loanFromClubId
        && (player.contractYears || 1) <= 1 && !player.retiringEndOfSeason && !player.preContractClubId;
    },

    isNegotiationLocked() { return false; },

    getPendingNegotiation(player, mode, state) {
      const pend = player.negPending;
      if (!pend || pend.mode !== mode || this.isNegotiationLocked(player, state)) return null;
      return pend;
    },

    getPendingClubNegotiation(player, mode, state) {
      const pend = player.clubNegPending;
      if (!pend || pend.mode !== mode || this.isNegotiationLocked(player, state)) return null;
      return pend;
    },

    isWatched(playerId, state) { return (state.watchlist || []).includes(playerId); },

    toggleWatch(playerId, state) {
      state.watchlist = state.watchlist || [];
      const idx = state.watchlist.indexOf(playerId);
      if (idx === -1) { state.watchlist.push(playerId); return true; }
      state.watchlist.splice(idx, 1);
      return false;
    },

    addNews(state, type, text, playerIds = []) {
      state.news = state.news || [];
      state.news.unshift({ id: uid('n'), season: state.season, week: state.week, date: FGM.Career.getWeekDateLabel(state), type, text });
      if (state.news.length > 100) state.news.length = 100;
      if ((playerIds || []).some(pid => (state.watchlist || []).includes(pid))) {
        FGM.Utils.showToast(FGM.L('toastWatchNews'), text);
      }
    },

    isTop5CoeffCountry(countryId, state) {
      if (!countryId || !FGM.EuroCups || !FGM.EuroCups.getQuotaRankedCountries) return false;
      const top5 = FGM.EuroCups.getQuotaRankedCountries(state).slice(0, 5).map(c => c.countryId);
      return top5.includes(countryId);
    },

getLoanPolicy(sellerClub, player, state, offeredFee = 0, wageSharePct = 100, buyerClub = null, loanMonths = 12) {
      if (player.refusesExitThisSeason) {
        return { willing: false, chance: 0, flatReject: true, minFee: 0, msg: FGM.L('termRefusesSeason', { player: player.name }) };
      }
      if (!sellerClub) return { willing: false, chance: 0, flatReject: true, minFee: 0, msg: FGM.L('errClubNotFound') };
      if (this.getOwnedPlayerCount(sellerClub, state) <= this.MIN_SQUAD) return { willing: false, chance: 0, flatReject: true, minFee: 0, msg: FGM.L('errMinSquadLoan', { club: sellerClub.name, min: this.MIN_SQUAD }) };
      if (player.loanFromClubId) return { willing: false, chance: 0, flatReject: true, minFee: 0, msg: FGM.L('errAlreadyLoaned') };

      const buyer = buyerClub || state.clubs[state.userClubId];
      const inXI = (sellerClub.lineup || []).includes(player.id);
      const playedGames = player.seasonApps || 0;
      const expectedStarterApps = Math.max(2, Math.floor(Math.max(0, state.week - 6) * 0.45));
      const isRegularStarter = inXI || (state.week > 7 && playedGames >= expectedStarterApps);
      const isStar = player.ovr >= 82;
      const durMult = Number(loanMonths) === 6 ? 0.55 : 1.0;
      const suggestedFee = +(FGM.Rating.calcMarketValue(player) * 0.14 * durMult).toFixed(2);
      const pWage = player.wage || FGM.Rating.calcPeriodWage(player);
      const feeRatio = offeredFee / Math.max(0.03, suggestedFee);
      const wageNorm = clamp(wageSharePct, 0, 100) / 100;

      if (isStar && isRegularStarter) {
        return { willing: false, isStarterBlocked: true, flatReject: true, requiresFee: true, chance: 0, minFee: suggestedFee, suggestedFee, msg: FGM.L('loanBlockStar', { player: player.name }) };
      }
      if (isRegularStarter) {
        const ch = (wageNorm >= 0.7 && feeRatio >= 0.9) ? clamp(Math.round(4 + feeRatio * 5 + wageNorm * 4), 2, 14) : 0;
        return { willing: false, isStarterBlocked: true, flatReject: ch === 0, requiresFee: true, chance: ch, minFee: suggestedFee, suggestedFee, counterFee: +(suggestedFee * 1.4).toFixed(2), counterWagePct: 100, msg: FGM.L('loanBlockStarter', { ch }) };
      }

      const isLowUsage = state.week >= 10 ? (playedGames < Math.floor(state.week * 0.22)) : ((player.prevSeasonApps || 15) < 10);
      const clubWageBill = FGM.Rating.calcClubWageBill(sellerClub, state.players);
      const tightBudget = sellerClub.budget < Math.max(3.5, clubWageBill * 1.4);
      const isYouthDev = player.age <= 23 || player.isRegen;

      let stance = 'ASSET_FEE';
      if (isYouthDev) stance = 'DEVELOPMENT';
      else if (isLowUsage || tightBudget || pWage >= 0.16) stance = 'WAGE_DUMP';

      let chance = 0, counterFee = 0, counterWagePct = 100, msg = '';

      if (stance === 'DEVELOPMENT') {
        const wageScore = wageNorm <= 0.5
          ? (15 + (wageNorm / 0.5) * 53)
          : (68 + ((wageNorm - 0.5) / 0.5) * 32);
        chance = wageScore + feeRatio * 58;
        counterFee = 0;
        counterWagePct = clamp(Math.max(60, Math.ceil((wageSharePct + 20) / 5) * 5), 60, 100);
        msg = FGM.L('loanStanceDev');
      } else if (stance === 'WAGE_DUMP') {
        const wageScore = wageNorm <= 0.5
          ? (wageNorm * 30)
          : (15 + Math.pow((wageNorm - 0.5) * 2, 1.2) * 75);
        chance = 5 + wageScore + feeRatio * 65;
        counterFee = offeredFee > 0 ? +(Math.max(offeredFee, suggestedFee * 0.4)).toFixed(2) : 0;
        counterWagePct = clamp(Math.max(85, Math.ceil((wageSharePct + 25) / 5) * 5), 85, 100);
        msg = FGM.L('loanStanceWage');
      } else {
        const pkgOffered = offeredFee + pWage * wageNorm;
        const pkgExpected = suggestedFee + pWage * 0.80;
        const pkgRatio = pkgOffered / Math.max(0.03, pkgExpected);
        const feeMult = Math.min(1, 0.45 + feeRatio * 0.55);
        chance = (pkgRatio >= 1.0 ? (82 + (pkgRatio - 1.0) * 55) : (Math.pow(pkgRatio, 1.35) * 82)) * feeMult;
        counterFee = +(Math.max(offeredFee, suggestedFee * 0.95)).toFixed(2);
        counterWagePct = clamp(Math.max(75, Math.ceil(wageSharePct / 5) * 5), 75, 100);
        msg = FGM.L('loanStanceFee', { fee: fmtMoney(suggestedFee) });
      }

      const sellerTop5 = this.isTop5CoeffCountry(sellerClub.countryId, state);
      const buyerTop5 = buyer ? this.isTop5CoeffCountry(buyer.countryId, state) : false;
      if (sellerTop5 && buyer && !buyerTop5) {
        chance -= 40;
        msg += FGM.L('loanOutTop5Warn');
      }

      const finalChance = Math.round(clamp(chance, 0, 100));
      if (counterWagePct <= wageSharePct && counterFee <= offeredFee) {
        if (wageSharePct < 100) {
          counterWagePct = clamp(Math.ceil((wageSharePct + 20) / 5) * 5, 0, 100);
        } else {
          counterFee = +(Math.max(offeredFee + 0.15, offeredFee * 1.35, suggestedFee * 0.65)).toFixed(2);
        }
      }
      return {
        willing: finalChance >= 45, isStarterBlocked: false, flatReject: false, stance,
        requiresFee: stance === 'ASSET_FEE', chance: finalChance,
        minFee: stance === 'ASSET_FEE' ? suggestedFee : 0, suggestedFee,
        counterFee, counterWagePct, msg: `${msg} (%${finalChance})`
      };
    },

    isLoanListed(sellerClub, player, state) {
      if (!sellerClub || sellerClub.isTempEuro || player.loanFromClubId || player.retiringEndOfSeason) return false;
      if (sellerClub.roster.length <= this.MIN_SQUAD || (sellerClub.lineup || []).includes(player.id)) return false;
      return (player.age <= 24 || player.isRegen || player.ovr < 74);
    },

            checkPlayerAcceptance(buyerClub, sellerClub, player, state, isLoan = false) {
      if (sellerClub && player.refusesExitThisSeason) {
        return { ok: false, reason: FGM.L('termRefusesSeason', { player: player.name }) };
      }
      // 3. ve 4. Liglerde (tier >= 3) yabancı oyuncu transferi/kiralaması yasaktır
      const buyerLgCheck = FGM.Registry.getLeague(buyerClub.leagueId);
      if (buyerLgCheck && buyerLgCheck.tier >= 3) {
        const domNats = (FGM.Career && FGM.Career.getNationIdsByCountryCode)
          ? FGM.Career.getNationIdsByCountryCode(buyerClub.countryId)
          : [];
        const pNat = Number(player.nat) || 0;
        if (domNats.length > 0 && pNat > 0 && !domNats.includes(pNat)) {
          return { ok: false, reason: FGM.L('errForeignTierBan') };
        }
      }
      const buyerEffectiveRep = FGM.Rating.getEffectiveClubRep(buyerClub, state);
      const buyerRank = (FGM.EuroCups && FGM.EuroCups.getCountryRank && buyerClub.countryId)
        ? FGM.EuroCups.getCountryRank(buyerClub.countryId, state) : 10;
      const sellerRank = (sellerClub && FGM.EuroCups && FGM.EuroCups.getCountryRank && sellerClub.countryId)
        ? FGM.EuroCups.getCountryRank(sellerClub.countryId, state) : 10;
      const isDomestic = !!(sellerClub && sellerClub.countryId === buyerClub.countryId);
      const pPrestige = FGM.Rating.getPlayerPrestige(player, isDomestic);

      if (isLoan) {
        if (player.ovr >= 82 && buyerEffectiveRep < pPrestige - 7) {
          return { ok: false, reason: FGM.L('accLoanStarLowRep', { player: player.name, ovr: player.ovr }) };
        }
        if (sellerClub && sellerRank <= 5 && buyerRank > 5 && pPrestige >= buyerEffectiveRep + 11) {
          return { ok: false, reason: FGM.L('accLoanTop5Reject', { player: player.name, ovr: player.ovr }) };
        }

        // Kiralıkta alt lig oyuncuları gelişim/oynama süresi için alt lig kulüplerine gitmeye daha açıktır
        const rawRep = buyerClub.reputation || 40;
        const league = FGM.Registry.getLeague(buyerClub.leagueId);
        const tierPen = (league && league.tier > 1) ? (league.tier - 1) * 7 + 2 : 0;
        const loanMargin = player.age <= 24 ? 18 : 13;

        if (
          buyerEffectiveRep >= pPrestige - loanMargin ||
          player.ovr <= rawRep + 14 ||
          (player.ovr <= 66 && rawRep >= 38)
        ) {
          return { ok: true };
        }

        const displayReqRep = Math.min(95, Math.max(rawRep + 2, Math.round(pPrestige - loanMargin + tierPen)));
        return { ok: false, reason: FGM.L('accLoanNeedHigherRep', { player: player.name, ovr: player.ovr, req: displayReqRep }) };
      }

      if (player.ovr >= 85 && (player.worldRep || 60) >= 75 && buyerRank > 5 && (buyerClub.reputation || 65) < 87) {
        return { ok: false, reason: FGM.L('accSuperstarTop5', { player: player.name, ovr: player.ovr }) };
      }

    if (!sellerClub) {
      const margin = pPrestige >= 85 ? 7 : 12;
      if (buyerEffectiveRep >= pPrestige - margin || (player.ovr <= 68 && player.ovr <= (buyerClub.reputation || 45) + 6)) return { ok: true };
      return { ok: false, reason: FGM.L('accFreeLowRep', { player: player.name, ovr: player.ovr, rep: buyerClub.reputation }) };
    }

      if (sellerRank <= 5 && buyerRank > 5 && pPrestige >= 78 && (buyerClub.reputation || 65) < (sellerClub.reputation || 65) - 2) {
        return { ok: false, reason: FGM.L('accTop5Reluctant', { player: player.name, ovr: player.ovr }) };
      }

      const buyerLeague = FGM.Registry.getLeague(buyerClub.leagueId);
      const sellerLeague = FGM.Registry.getLeague(sellerClub.leagueId);
      const buyerTier = buyerLeague ? buyerLeague.tier : 1;
      const sellerTier = sellerLeague ? sellerLeague.tier : 1;
      const pStatus = Number(player.status) || 0;
      const age = Number(player.age) || 25;

      // 1. Üst ligdeki Kilit (1) veya As Takım (2) oyuncuları alt lige inmeyi kabul etmez
      if (sellerTier < buyerTier && (pStatus === 1 || pStatus === 2)) {
        return { ok: false, reason: FGM.L('accNeedPrestige', { player: player.name, req: Math.round(pPrestige) }) };
      }

      // 2. "Asansör Yaşlı Kurt" Kuralı (30+ yaş): 1 üst ligde yedek/rotasyondaysa ve alıcı kulüp alt ligde zirveye oynuyorsa kabul eder
      if (isDomestic && age >= 30 && sellerTier === buyerTier - 1 && pStatus >= 3 && player.ovr <= 74) {
        const leagueCids = (state.leagueClubIds && state.leagueClubIds[buyerClub.leagueId]) || [];
        const avgLeagueRep = leagueCids.length
          ? leagueCids.reduce((sum, id) => sum + (state.clubs[id]?.reputation || 50), 0) / leagueCids.length
          : 50;
        const tbl = (state.leagueTables && state.leagueTables[buyerClub.leagueId]) || [];
        const buyerRankIdx = tbl.findIndex(r => r.clubId === buyerClub.id);
        const isTitleContender = (buyerClub.reputation || 50) >= avgLeagueRep + 2 || (buyerRankIdx >= 0 && buyerRankIdx <= 3);

        if (isTitleContender && (buyerClub.reputation || 45) >= (sellerClub.reputation || 55) - 16) {
          return { ok: true };
        }
      }

      // 3. Aynı lig seviyesindeki yerel transfer esnekliği (4. Lig <-> 4. Lig, 3. Lig <-> 3. Lig)
      if (isDomestic && buyerTier === sellerTier && player.ovr <= 64 && pStatus !== 1) {
        if ((buyerClub.reputation || 40) >= (sellerClub.reputation || 40) - 6) {
          return { ok: true };
        }
      }

      // Alt lig ve yerel transfer esnekliği: Oyuncunun OVR'si kulüp itibarının en fazla +6 üzerindeyse yerel/alt lig transferine açık olur
      if (player.ovr <= 66 && isDomestic && player.ovr <= (buyerClub.reputation || 45) + 6) {
        return { ok: true };
      }

      const minNeeded = Math.max(pPrestige - 11, (sellerClub.reputation || 65) - 12);
      if (player.ovr >= 85 && buyerEffectiveRep < pPrestige - 4) {
        return { ok: false, reason: FGM.L('accWorldStarLowRep', { player: player.name, ovr: player.ovr }) };
      }
      if (player.ovr >= 82 && buyerEffectiveRep < pPrestige - 6) {
        return { ok: false, reason: FGM.L('accStarLowRep', { player: player.name, ovr: player.ovr, rep: buyerClub.reputation }) };
      }
      if (buyerEffectiveRep < minNeeded) {
        return { ok: false, reason: FGM.L('accNeedPrestige', { player: player.name, req: Math.round(minNeeded) }) };
      }
      return { ok: true };
    },



    getAskingPrice(sellerClub, player) {
      const baseVal = FGM.Rating.calcMarketValue(player);
      const st = Number(player.status) || 0;
      let statusMult = 1.0;
      if (st === 1) statusMult = 1.50;
      else if (st === 2) statusMult = 1.22;
      else if (st === 3) statusMult = 1.02;
      else if (st === 4) statusMult = 0.96;
      else if (st === 5 || st === 6) statusMult = 1.20;
      else if (st === 7) statusMult = 0.72;
      else statusMult = player.ovr >= 82 ? 1.25 : 1.02;

      const s = (FGM.Career && FGM.Career.state) || null;
      let situationMult = 1.0;
      let busMult = 1.0;
      if (sellerClub && s && s.players) {
        const wageBill = FGM.Rating.calcClubWageBill(sellerClub, s.players);
        const inXI = (sellerClub.lineup || []).includes(player.id);
        if (sellerClub.budget < 0) situationMult = 0.80;
        else if (sellerClub.budget < wageBill) situationMult = 0.85;
        else if ((sellerClub.roster || []).length >= 25 && !inXI) situationMult = 0.85;

        if (inXI && s.leagueTables && s.leagueTables[sellerClub.leagueId]) {
          const rankIdx = s.leagueTables[sellerClub.leagueId].findIndex(r => r.clubId === sellerClub.id);
          if (rankIdx >= 0 && rankIdx <= 1) situationMult *= 1.25;
        }

        const sMgr = FGM.ManagerAI?.getClubManager?.(sellerClub, s);
        if (sMgr && sMgr.business !== undefined) {
          busMult = 1 + ((sMgr.business - 10) * 0.008);
        }
      }

      const contractMult = (player.contractYears || 2) <= 1 ? 0.72 : 1.05;
      return +(Math.max(0.08, baseVal * statusMult * situationMult * contractMult * busMult)).toFixed(2);
    },

    calcClubSellFeeChance(buyerClub, sellerClub, player, offerM, state) {
      if (player.loanFromClubId) return { chance: 0, flatReject: true, reason: FGM.L('errAlreadyLoaned') };
      if (this.getOwnedPlayerCount(sellerClub, state) <= this.MIN_SQUAD) return { chance: 0, flatReject: true, reason: FGM.L('errMinSquadSell', { club: sellerClub.name, min: this.MIN_SQUAD }) };
      if (buyerClub.budget < offerM) return { chance: 0, flatReject: true, reason: FGM.L('errBudgetInsufficient') };
      const repCheck = this.checkPlayerAcceptance(buyerClub, sellerClub, player, state, false);
      if (!repCheck.ok) return { chance: 0, flatReject: true, reason: repCheck.reason };

      const ask = this.getAskingPrice(sellerClub, player);
      const ratio = offerM / Math.max(0.02, ask);
      if (ratio < 0.55) return { chance: 0, flatReject: true, reason: FGM.L('errFeeTooLow', { club: sellerClub.name, ask: fmtMoney(ask) }) };

      let chance = 0;
      if (ratio >= 1.15) chance = 100;
      else if (ratio >= 1.0) chance = 82 + (ratio - 1.0) * 120;
      else chance = Math.pow((ratio - 0.55) / 0.45, 1.45) * 82;

      let counterFee = +(Math.max(ask * 0.96, (ask + offerM) / 2)).toFixed(2);
      if (counterFee <= offerM) {
        counterFee = +(offerM + 0.01).toFixed(2); // Asla aynı rakamı geri yollamasın (en az +10.000 € fark)
      }
      return { chance: Math.round(clamp(chance, 0, 100)), flatReject: false, ask, counterFee, reason: ratio < 0.95 ? FGM.L('lblClubExpectation', { ask: fmtMoney(ask) }) : '' };
    },

    submitOutgoingOffer(buyerClub, sellerClub, player, offerObj, state) {
      if (!this.isWindowOpen(state)) return { ok: false, reason: FGM.L('winClosed') };
      state.outgoingOffers = state.outgoingOffers || [];

      // Önceki teklif varsa deneme sayacını ve son karşı teklif şartlarını devral
      const prev = state.outgoingOffers.find(o => o.playerId === player.id && o.sellerClubId === sellerClub.id && o.type === offerObj.type);
      const counterCount = prev ? (prev.counterCount || (prev.status === 'COUNTER' ? 1 : 0)) : 0;
      const lastCounterFee = prev && prev.status === 'COUNTER' ? prev.counterFee : null;
      const lastCounterWagePct = prev && prev.status === 'COUNTER' ? prev.counterWagePct : null;

      state.outgoingOffers = state.outgoingOffers.filter(o => o.playerId !== player.id);

      const entry = Object.assign({
        id: uid('out'),
        playerId: player.id,
        sellerClubId: sellerClub.id,
        submittedWeek: state.week,
        resolveWeek: state.week + 1,
        status: 'PENDING', // PENDING | ACCEPTED | COUNTER
        counterCount,
        lastCounterFee,
        lastCounterWagePct,
        counterFee: 0,
        counterWagePct: 100,
        reason: ''
      }, offerObj);

      state.outgoingOffers.push(entry);
      return { ok: true, offer: entry };
    },

    processOutgoingOffers(state) {
      state.outgoingOffers = state.outgoingOffers || [];
      const userClub = state.clubs[state.userClubId];
      if (!userClub || !state.outgoingOffers.length) return;

      const remaining = [];
      state.outgoingOffers.forEach(off => {
        const player = state.players[off.playerId];
        const seller = state.clubs[off.sellerClubId];
        if (!player || !seller || player.clubId !== seller.id || player.loanFromClubId) return;
        if (off.status !== 'PENDING' || state.week < off.resolveWeek) {
          remaining.push(off);
          return;
        }

        const cCount = off.counterCount || 0;
        const rejectOffer = () => {
          this.addNews(state, 'TRANSFER', FGM.L('newsOutOfferRejected', { club: seller.name, player: player.name }), [player.id]);
        };

        // 1. BONSERVİS TEKLİFİ (BUY)
        if (off.type === 'BUY') {
          const ev = this.calcClubSellFeeChance(userClub, seller, player, off.fee, state);
          if (ev.flatReject) { rejectOffer(); return; }

          const inXI = (seller.lineup || []).includes(player.id);
          const isKey = Number(player.status) === 1 || player.ovr >= 82;
          let acceptChance = ev.chance;

          // İlk 11 / kilit oyuncu ise ve teklif beklentinin altındaysa kabul ihtimali düşer
          if (inXI && off.fee < ev.ask) acceptChance -= 18;
          if (isKey && off.fee < ev.ask) acceptChance -= 14;

          // Kulübün önceki karşı teklifinden daha düşük rakam verildiyse ağır ceza uygula
          if (off.lastCounterFee !== null && off.fee < off.lastCounterFee) {
            const gapRatio = off.fee / Math.max(0.05, off.lastCounterFee);
            if (gapRatio < 0.88) { rejectOffer(); return; }
            acceptChance = Math.min(acceptChance, Math.round(gapRatio * 48));
          }
          acceptChance = clamp(acceptChance, 0, 100);

          if (Math.random() * 100 < acceptChance) {
            off.status = 'ACCEPTED';
            off.agreedFee = off.fee;
            player.clubNegAgreed = { week: state.week, fee: off.fee, allowNextWindow: true };
            this.addNews(state, 'TRANSFER', FGM.L('newsOutOfferAccepted', { club: seller.name, player: player.name }), [player.id]);
            FGM.Utils.showToast(FGM.L('statusClubAccepted'), `${seller.short}: ${player.name}`);
            remaining.push(off);
            return;
          }

          // En fazla 2 karşı teklif hakkı: 2. kez yükselttikten sonra artık 3. kez yükseltmez -> doğrudan reddeder!
          if (cCount >= 2) { rejectOffer(); return; }

          // İlk teklifte bile beklentinin %70'inin altındaysa ve oyuncu kilitse doğrudan reddedebilir
          if (off.fee < ev.ask * 0.72 && (inXI || isKey) && Math.random() < 0.65) {
            rejectOffer();
            return;
          }

          // Karşı teklif fiyatını hesapla (2. karşı teklifte hafif esneme veya sabit duruş)
          let nextCounter = ev.counterFee;
          if (off.lastCounterFee !== null) {
            nextCounter = +(Math.max(off.fee + 0.05, (off.lastCounterFee + off.fee) / 2)).toFixed(2);
            if (nextCounter > off.lastCounterFee) nextCounter = off.lastCounterFee;
          }

          off.status = 'COUNTER';
          off.counterCount = cCount + 1;
          off.counterFee = nextCounter;
          off.reason = FGM.L('newsOutOfferCounter', { club: seller.name, player: player.name, amt: fmtMoney(nextCounter) });
          this.addNews(state, 'INTEREST', off.reason, [player.id]);
          remaining.push(off);
          return;
        }

        // 2. KİRALAMA TEKLİFİ (LOAN)
        if (off.type === 'LOAN') {
          const pol = this.getLoanPolicy(seller, player, state, off.fee, off.wagePct, userClub, off.loanMonths || 12);
          if (pol.flatReject) { rejectOffer(); return; }

          // İlk 11 oyuncusunu kiralamak istemiyorsa doğrudan reddetmeye çok yakın olmalı
          if (pol.isStarterBlocked) {
            if (Math.random() * 100 < pol.chance) {
              off.status = 'ACCEPTED';
              const durLbl = (off.loanMonths || 12) === 6 ? FGM.L('loanShort6MoTag') : FGM.L('loanShort1YrTag');
              off.reason = `${durLbl} • ${FGM.L('lblFeeWord')}: ${fmtMoney(off.fee)} • %${off.wagePct ?? 100} ${FGM.L('tblWage')}`;
              this.addNews(state, 'TRANSFER', FGM.L('newsOutOfferAccepted', { club: seller.name, player: player.name }), [player.id]);
              FGM.Utils.showToast(FGM.L('statusClubAccepted'), `${seller.short}: ${player.name}`);
              remaining.push(off);
            } else {
              rejectOffer(); // İlk 11 oyuncusunda sonsuz karşı teklif yok -> doğrudan reddeder
            }
            return;
          }

          let acceptChance = pol.chance;

          // Kulübün istediği karşı teklif ücretinin veya maaş payının altında teklif verildiyse reddetmeye çok yakın ol
          if (off.lastCounterFee !== null || off.lastCounterWagePct !== null) {
            const underFee = off.lastCounterFee !== null && off.fee < off.lastCounterFee;
            const underWage = off.lastCounterWagePct !== null && (off.wagePct ?? 100) < off.lastCounterWagePct;
            if (underFee || underWage) {
              acceptChance = Math.min(acceptChance, 22);
            }
          }

          if (Math.random() * 100 < acceptChance) {
            off.status = 'ACCEPTED';
            const durLbl = (off.loanMonths || 12) === 6 ? FGM.L('loanShort6MoTag') : FGM.L('loanShort1YrTag');
            off.reason = `${durLbl} • ${FGM.L('lblFeeWord')}: ${fmtMoney(off.fee)} • %${off.wagePct ?? 100} ${FGM.L('tblWage')}`;
            this.addNews(state, 'TRANSFER', FGM.L('newsOutOfferAccepted', { club: seller.name, player: player.name }), [player.id]);
            FGM.Utils.showToast(FGM.L('statusClubAccepted'), `${seller.short}: ${player.name}`);
            remaining.push(off);
            return;
          }

          // En fazla 2 karşı teklif hakkı: 2. yükseltmeden sonra 3. kez yükseltmez -> reddeder
          if (cCount >= 2 || acceptChance < 18) {
            rejectOffer();
            return;
          }

          off.status = 'COUNTER';
          off.counterCount = cCount + 1;
          off.counterFee = pol.counterFee;
          off.counterWagePct = pol.counterWagePct;
          off.reason = pol.msg;
          this.addNews(state, 'INTEREST', FGM.L('newsOutOfferCounter', { club: seller.name, player: player.name, amt: fmtMoney(pol.counterFee) }), [player.id]);
          remaining.push(off);
          return;
        }

        // 3. TAKAS TEKLİFİ (SWAP)
        if (off.type === 'SWAP') {
          const sp = state.players[off.swapPlayerId];
          const ev = this.calcSwapAcceptanceChance(userClub, seller, player, sp, off.cash, state);
          if (!ev.flatReject && Math.random() * 100 < ev.chance) {
            off.status = 'ACCEPTED';
            this.addNews(state, 'TRANSFER', FGM.L('newsOutOfferAccepted', { club: seller.name, player: player.name }), [player.id]);
            remaining.push(off);
          } else {
            rejectOffer();
          }
        }
      });
      state.outgoingOffers = remaining;
    },

        processOutgoingOffers(state) {
      state.outgoingOffers = state.outgoingOffers || [];
      const userClub = state.clubs[state.userClubId];
      if (!userClub || !state.outgoingOffers.length) return;

      const remaining = [];
      state.outgoingOffers.forEach(off => {
		const player = state.players[off.playerId];
        const seller = state.clubs[off.sellerClubId];
        if (!player || !seller || player.clubId !== seller.id || player.loanFromClubId) return;
        if (off.status !== 'PENDING' || state.week < off.resolveWeek) {
          remaining.push(off);
          return;
        }

        // Bu hafta aynı oyuncuya başka bir AI kulüp de teklif verdi mi? (Bidding War)
        const rivalAi = Object.values(state.clubs).find(c =>
          !c.isTempEuro && c.id !== userClub.id && c.id !== seller.id &&
          c.budget >= (off.fee || 0) * 1.05 && Math.abs((c.reputation || 65) - (player.ovr || 60)) <= 8 &&
          Math.random() < 0.22
        );

        if (off.type === 'BUY') {
          const ev = this.calcClubSellFeeChance(userClub, seller, player, off.fee, state);
          if (ev.flatReject) {
            this.addNews(state, 'TRANSFER', FGM.L('newsOutOfferRejected', { club: seller.name, player: player.name }), [player.id]);
            return;
          }
          if (rivalAi && Math.random() < 0.55) {
            const rivalBid = +(Math.max(ev.counterFee, off.fee * 1.15)).toFixed(2);
            off.status = 'COUNTER';
            off.counterFee = rivalBid;
            off.reason = FGM.L('newsOutOfferCounter', { club: seller.name, player: player.name, amt: fmtMoney(rivalBid) });
            this.addNews(state, 'INTEREST', off.reason, [player.id]);
            remaining.push(off);
            return;
          }
          if (Math.random() * 100 < ev.chance) {
            off.status = 'ACCEPTED';
            off.agreedFee = off.fee;
            player.clubNegAgreed = { week: state.week, fee: off.fee, allowNextWindow: true };
            this.addNews(state, 'TRANSFER', FGM.L('newsOutOfferAccepted', { club: seller.name, player: player.name }), [player.id]);
            FGM.Utils.showToast(FGM.L('statusClubAccepted'), `${seller.short}: ${player.name}`);
            remaining.push(off);
          } else {
            off.status = 'COUNTER';
            off.counterFee = ev.counterFee;
            off.reason = FGM.L('newsOutOfferCounter', { club: seller.name, player: player.name, amt: fmtMoney(ev.counterFee) });
            this.addNews(state, 'INTEREST', off.reason, [player.id]);
            remaining.push(off);
          }
        } else if (off.type === 'LOAN') {
          const pol = this.getLoanPolicy(seller, player, state, off.fee, off.wagePct, userClub, off.loanMonths || 12);
          if (pol.flatReject) {
            this.addNews(state, 'TRANSFER', FGM.L('newsOutOfferRejected', { club: seller.name, player: player.name }), [player.id]);
            return;
          }
          if (Math.random() * 100 < pol.chance) {
            off.status = 'ACCEPTED';
            const durLbl = (off.loanMonths || 12) === 6 ? FGM.L('loanShort6MoTag') : FGM.L('loanShort1YrTag');
            off.reason = `${durLbl} • ${FGM.L('lblFeeWord')}: ${fmtMoney(off.fee)} • %${off.wagePct ?? 100} ${FGM.L('tblWage')}`;
            this.addNews(state, 'TRANSFER', FGM.L('newsOutOfferAccepted', { club: seller.name, player: player.name }), [player.id]);
            FGM.Utils.showToast(FGM.L('statusClubAccepted'), `${seller.short}: ${player.name}`);
            remaining.push(off);
          } else {
            off.status = 'COUNTER';
            off.counterFee = pol.counterFee;
            off.counterWagePct = pol.counterWagePct;
            off.reason = pol.msg;
            this.addNews(state, 'INTEREST', FGM.L('newsOutOfferCounter', { club: seller.name, player: player.name, amt: fmtMoney(pol.counterFee) }), [player.id]);
            remaining.push(off);
          }
        } else if (off.type === 'SWAP') {
          const sp = state.players[off.swapPlayerId];
          const ev = this.calcSwapAcceptanceChance(userClub, seller, player, sp, off.cash, state);
          if (!ev.flatReject && Math.random() * 100 < ev.chance) {
            off.status = 'ACCEPTED';
            this.addNews(state, 'TRANSFER', FGM.L('newsOutOfferAccepted', { club: seller.name, player: player.name }), [player.id]);
            remaining.push(off);
          } else {
            this.addNews(state, 'TRANSFER', FGM.L('newsOutOfferRejected', { club: seller.name, player: player.name }), [player.id]);
          }
        }
      });
      state.outgoingOffers = remaining;
    },

    generateAgentOffers(state) {
      state.agentOffers = [];
      if (!this.isWindowOpen(state)) return;
      const userClub = state.clubs[state.userClubId];
      if (!userClub) return;

      const need = this.analyzeClubTransferNeed(userClub, state.players);
      const userRep = userClub.reputation || 60;
      const userLg = FGM.Registry.getLeague(userClub.leagueId);
      const userTier = userLg ? userLg.tier : 1;
      const domNats = (FGM.Career && FGM.Career.getNationIdsByCountryCode) ? FGM.Career.getNationIdsByCountryCode(userClub.countryId) : [];

      // 2. sezonundaki serbest oyuncular (freeSeasons >= 1) beklentilerini düşürüp menajer önerisiyle gelir
      const cands = (state.freeAgents || [])
        .map(id => state.players[id])
        .filter(p => {
          if (!p || p.retiringEndOfSeason || (p.freeSeasons || 0) < 1) return false;
          if (userTier >= 3 && domNats.length > 0 && Number(p.nat) > 0 && !domNats.includes(Number(p.nat))) return false;
          if ((p.ovr || 50) < userRep - 8 || (p.ovr || 50) > userRep + 9) return false;
          return this.checkPlayerAcceptance(userClub, null, p, state, false).ok;
        })
        .sort((a, b) => {
          const aMatch = FGM.Rating.parsePosParts(a.pos).primary === need.pos ? 10 : 0;
          const bMatch = FGM.Rating.parsePosParts(b.pos).primary === need.pos ? 10 : 0;
          return (b.ovr + bMatch) - (a.ovr + aMatch);
        });

      state.agentOffers = cands.slice(0, 8).map(p => p.id);
    },

    evaluateClubBuyOffer(buyerClub, sellerClub, player, offerM, state) {
      if (!this.isWindowOpen(state)) return { ok: false, flatReject: true, reason: FGM.L('winClosed') };
      if (this.isNegotiationLocked(player, state)) return { ok: false, flatReject: true, reason: FGM.L('errNegLocked', { w: player.negotiateLockUntilWeek - state.week }) };

      const ev = this.calcClubSellFeeChance(buyerClub, sellerClub, player, offerM, state);
      if (ev.flatReject) return { ok: false, flatReject: true, reason: ev.reason };

      if (Math.random() * 100 < ev.chance) {
        player.clubNegPending = null;
        player.clubNegAgreed = { week: state.week, fee: +offerM.toFixed(2) };
        return { ok: true, fee: +offerM.toFixed(2) };
      }

      const existing = this.getPendingClubNegotiation(player, 'BUY_CLUB', state);
      if (!existing) {
        const pend = { mode: 'BUY_CLUB', week: state.week, counterFee: ev.counterFee, reason: FGM.L('clubFeeCounter', { club: sellerClub.name, ch: ev.chance }) };
        player.clubNegPending = pend;
        return { ok: false, counter: true, ...pend };
      }
      player.clubNegPending = null; player.clubNegAgreed = null;
      player.negotiateLockUntilWeek = state.week + 2;
      return { ok: false, locked: true, reason: FGM.L('clubFeeLocked', { club: sellerClub.name }) };
    },

buildCounterDislikeReason(player, evalRes, offeredWage, offeredYears, offeredStatus, offeredBonus = null, expectedBonus = 0) {
      const issues = [];
      if (offeredWage < evalRes.counterWage * 0.98) issues.push(FGM.L('negDislikeWage'));
      const chosenR = (offeredStatus !== null && Number(offeredStatus) > 0) ? Number(offeredStatus) : evalRes.expectedRole;
      if (chosenR > evalRes.expectedRole) issues.push(FGM.L('negDislikeRole'));
      if (offeredYears !== evalRes.counterYears) issues.push(FGM.L('negDislikeYears'));
      if (offeredBonus !== null && expectedBonus > 0 && offeredBonus < expectedBonus * 0.98) issues.push(FGM.L('negDislikeBonus'));
      const issueText = issues.length ? issues.join(', ') : FGM.L('negDislikeGeneral');
      return FGM.L('negSpecificCounterMsg', { player: player.name, issues: issueText, ch: evalRes.chance });
    },

    evaluatePlayerBuyContract(buyerClub, player, years, offeredWage, state, offeredStatus = null) {
      const evalRes = FGM.Rating.calcContractAcceptanceChance(buyerClub, player, years, offeredWage, 'BUY', null, offeredStatus);
      if (evalRes.flatReject) return { ok: false, flatReject: true, reason: evalRes.reasons[0] || FGM.L('errPlayerRejected') };

      const finalRole = (offeredStatus !== null && Number(offeredStatus) > 0) ? Number(offeredStatus) : evalRes.expectedRole;
      if (Math.random() * 100 < evalRes.chance) {
        player.negPending = null;
        player.negPatiencePenalty = 0;
        return { ok: true, years, wage: +offeredWage.toFixed(4), status: finalRole };
      }

      player.negPatiencePenalty = (player.negPatiencePenalty || 0) + 12;
      if (player.negPatiencePenalty >= 48) {
        player.negPending = null;
        player.clubNegAgreed = null;
        player.negPatiencePenalty = 0;
        return { ok: false, locked: true, reason: FGM.L('playerContractLocked', { player: player.name }) };
      }

      const attemptNum = Math.round((player.negPatiencePenalty || 12) / 12) + 1;
      const pend = {
        mode: 'BUY_CONTRACT', week: state.week, attemptNum,
        counterYears: evalRes.counterYears, counterWage: evalRes.counterWage, counterStatus: evalRes.expectedRole,
        reason: this.buildCounterDislikeReason(player, evalRes, offeredWage, years, offeredStatus)
      };
      player.negPending = pend;
      return { ok: false, counter: true, ...pend };
    },

    findRealisticBuyer(target, sellerClub, isLoan, offerAmt, state) {
      const pool = Object.values(state.clubs).filter(c =>
        c.id !== sellerClub.id && !c.isTempEuro && c.budget >= offerAmt && c.roster.length < 28 &&
        this.checkPlayerAcceptance(c, sellerClub, target, state, isLoan).ok
      );
      if (!pool.length) return null;

      const minGap = isLoan ? -7 : -9, maxGap = isLoan ? 10 : 12;
      let fit = pool.filter(c => { const rep = c.reputation || 65; return target.ovr >= rep + minGap && target.ovr <= rep + maxGap; });
      if (!fit.length) fit = pool.filter(c => { const rep = c.reputation || 65; return target.ovr >= rep - 13 && target.ovr <= rep + 14; });
      if (!fit.length) return null;

      fit.sort((a, b) => {
        const sA = Math.abs((a.reputation || 65) - target.ovr) - (a.countryId === sellerClub.countryId ? 3 : 0);
        const sB = Math.abs((b.reputation || 65) - target.ovr) - (b.countryId === sellerClub.countryId ? 3 : 0);
        return sA - sB;
      });
      const topN = fit.slice(0, Math.min(6, fit.length));
      return topN[Math.floor(Math.random() * topN.length)];
    },

	  setPlayerListing(userClub, player, listType, state) {
		if (listType && !this.isWindowOpen(state)) return { ok: false, reason: FGM.L('winClosed') };
		if (listType && this.getOwnedPlayerCount(userClub, state) <= this.MIN_SQUAD) return { ok: false, reason: FGM.L('errMinOwnedSquad', { min: this.MIN_SQUAD }) };
		if (listType && player.loanFromClubId) return { ok: false, reason: FGM.L('errCantListLoan') };
		if (listType && player.retiringEndOfSeason) return { ok: false, reason: FGM.L('errCantListRetiring') };
		if (!listType && player.forcedList) {
		return { ok: false, reason: FGM.L('errLockedForcedList') };
		}
		if (listType && player.refusesExitThisSeason) {
		return { ok: false, reason: FGM.L('termRefusesSeason', { player: player.name }) };
		}
		player.listedFor = listType || null;
		return { ok: true, listedFor: player.listedFor };
	  },

    calcAiBuyAcceptanceChance(buyerClub, player, counterAmountM, isLoan, initialOfferM, counterWagePct = 100, initialWagePct = 100) {
      const pWage = player.wage || FGM.Rating.calcPeriodWage(player);
      const wageCost = isLoan ? +(pWage * (counterWagePct / 100)).toFixed(4) : 0;
      const totalNeed = +(counterAmountM + wageCost).toFixed(4);
      if (totalNeed > buyerClub.budget) return { chance: 0, reason: FGM.L('errBuyerBudgetShort', { club: buyerClub.name, budget: fmtMoney(buyerClub.budget), cost: fmtMoney(totalNeed) }) };

      if (!isLoan) {
        const refVal = FGM.Rating.calcMarketValue(player);
        if (counterAmountM <= initialOfferM) return { chance: 100, reason: '' };
        const ratio = counterAmountM / Math.max(0.05, refVal);
        if (ratio <= 0.96) return { chance: 96, reason: '' };
        const chance = Math.round(clamp(95 - Math.pow((ratio - 0.96) * 10, 1.35) * 9.2, 0, 96));
        return { chance, reason: chance < 35 ? FGM.L('errBuyerOverVal', { club: buyerClub.short }) : '' };
      }

      const initPkg = initialOfferM + pWage * (initialWagePct / 100);
      const newPkg = counterAmountM + wageCost;
      if (newPkg <= initPkg) return { chance: 100, reason: '' };
      const refPkg = Math.max(0.05, FGM.Rating.calcMarketValue(player) * 0.16 + pWage);
      const ratio = newPkg / refPkg;
      if (ratio <= 1.0) return { chance: 95, reason: '' };
      const chance = Math.round(clamp(94 - Math.pow((ratio - 1.0) * 10, 1.32) * 10.5, 0, 95));
      return { chance, reason: chance < 35 ? FGM.L('errBuyerLoanCostHigh', { club: buyerClub.short, cost: fmtMoney(newPkg) }) : '' };
    },

    respondIncomingCounter(offerId, counterAmountM, state, counterWagePct = 100) {
      state.incomingOffers = state.incomingOffers || [];
      const idx = state.incomingOffers.findIndex(o => o.id === offerId);
      if (idx === -1) return { ok: false, reason: FGM.L('errOfferNotFound') };
      const off = state.incomingOffers[idx]; state.incomingOffers.splice(idx, 1);

		const userClub = state.clubs[state.userClubId], buyer = state.clubs[off.buyerClubId], p = state.players[off.playerId];
		if (!p || p.clubId !== userClub.id || this.getOwnedPlayerCount(userClub, state) <= this.MIN_SQUAD) {
		  return { ok: false, reason: FGM.L('errMinOwnedSquad', { min: this.MIN_SQUAD }) };
		}
      const isLoan = off.type === 'LOAN';
      const evalRes = this.calcAiBuyAcceptanceChance(buyer, p, counterAmountM, isLoan, off.amount, counterWagePct, off.wagePct ?? 100);
      if (Math.random() * 100 < evalRes.chance) {
        if (isLoan) this.executeLoan(buyer, userClub, p, counterAmountM, state, counterWagePct);
        else this.executeBuy(buyer, userClub, p, counterAmountM, state, 3, p.wage);
        return { ok: true, accepted: true, buyerName: buyer.name, playerName: p.name, amount: counterAmountM, wagePct: counterWagePct, isLoan };
      }
      this.addNews(state, 'INTEREST', FGM.L('newsBuyerWalkedAway', { club: buyer.name, player: p.name }), [p.id]);
      return { ok: false, walkedAway: true, reason: FGM.L('errBuyerWalkedAway', { club: buyer.name, ch: evalRes.chance }) };
    },

    executeBuy(buyerClub, sellerClub, player, fee, state, years = 3, wage = null, newStatus = null) {
      buyerClub.budget = +(buyerClub.budget - fee).toFixed(4);
      buyerClub.seasonTransferSpend = +((buyerClub.seasonTransferSpend || 0) + fee).toFixed(4);
      sellerClub.seasonTransferIncome = +((sellerClub.seasonTransferIncome || 0) + fee).toFixed(4);
      sellerClub.budget = +(sellerClub.budget + fee).toFixed(4);
      sellerClub.roster = sellerClub.roster.filter(id => id !== player.id);
      sellerClub.lineup = (sellerClub.lineup || []).filter(id => id !== player.id);
      buyerClub.roster.push(player.id);
      player.clubId = buyerClub.id; player.freeSeasons = 0; player.loanFromClubId = null; player.loanWagePct = null;
      player.preContractClubId = null; player.listedFor = null; player.wantsTransfer = false; player.renewFailCount = 0;
      player.contractYears = years || 3; player.wageDemandMult = 1.0;
      player.wantsRaise = false; player.raiseWeeks = 0;
      player.negPending = null; player.clubNegPending = null; player.clubNegAgreed = null;
      if (wage) player.wage = +wage.toFixed(4);
	  if (newStatus !== null && Number(newStatus) > 0) player.status = Number(newStatus);
      else player.status = FGM.Rating.getExpectedSquadRole(player, buyerClub, 'BUY');
      player.unsettledRoleWeeks = 0;

      FGM.Rating.autoPickXI(sellerClub, state.players);
      if (buyerClub.id !== state.userClubId) FGM.Rating.autoPickXI(buyerClub, state.players);

      if (buyerClub.id === state.userClubId) state.financeLog.unshift({ week: state.week, season: state.season, text: `Transfer (${years}${FGM.L('yrShort')}): ${player.name}`, amount: -fee });
      else if (sellerClub.id === state.userClubId) state.financeLog.unshift({ week: state.week, season: state.season, text: `${FGM.L('finSale')}: ${player.name} → ${buyerClub.short}`, amount: +fee });

      if (player.ovr >= 72 || fee >= 2.0 || buyerClub.id === state.userClubId || sellerClub.id === state.userClubId || this.isWatched(player.id, state)) {
        this.addNews(state, 'TRANSFER', FGM.L('newsTransferDone', { buyer: buyerClub.name, seller: sellerClub.name, player: player.name, ovr: player.ovr, fee: fmtMoney(fee) }), [player.id]);
      }
	  if (FGM.Career.logPlayerHistory) FGM.Career.logPlayerHistory(player, { type: 'TRANSFER', fromName: sellerClub.name, toClubId: buyerClub.id, toName: buyerClub.name, fee: fee, mode: 'BUY' });
    },

    evaluateLoanOffer(buyerClub, sellerClub, player, loanFeeM, wageSharePct, state, loanMonths = 12) {
      if (!this.isWindowOpen(state)) return { ok: false, flatReject: true, reason: FGM.L('winClosed') };
      if (this.getLoanedInCount(buyerClub, state) >= this.MAX_LOANED_IN) return { ok: false, flatReject: true, reason: FGM.L('errMaxLoanedIn', { max: this.MAX_LOANED_IN }) };
      if (this.isNegotiationLocked(player, state)) return { ok: false, flatReject: true, reason: FGM.L('errNegLocked', { w: player.negotiateLockUntilWeek - state.week }) };

      const dur = Number(loanMonths) === 6 ? 6 : 12;
      const w = player.wage || FGM.Rating.calcPeriodWage(player);
      const immediateWageShare = +(w * (wageSharePct / 100)).toFixed(4);
      const totalCost = +(loanFeeM + immediateWageShare).toFixed(4);
      if (buyerClub.budget < totalCost) return { ok: false, flatReject: true, reason: FGM.L('errLoanBudget', { cost: fmtMoney(totalCost) }) };

      const repCheck = this.checkPlayerAcceptance(buyerClub, sellerClub, player, state, true);
      if (!repCheck.ok) return { ok: false, flatReject: true, reason: repCheck.reason };

      const policy = this.getLoanPolicy(sellerClub, player, state, loanFeeM, wageSharePct, buyerClub, dur);
      if (policy.flatReject || policy.chance <= 0) return { ok: false, flatReject: true, reason: policy.msg };

      if (Math.random() * 100 < policy.chance) {
        player.clubNegPending = null;
        return { ok: true, fee: +loanFeeM.toFixed(2), wagePct: wageSharePct, loanMonths: dur };
      }

      const existing = this.getPendingClubNegotiation(player, 'LOAN', state);
      if (!existing && !policy.isStarterBlocked) {
        const pend = {
          mode: 'LOAN', week: state.week,
          counterFee: policy.counterFee, counterWagePct: policy.counterWagePct,
          loanMonths: dur,
          reason: FGM.L('loanCounterReason', { club: sellerClub.name, ch: policy.chance })
        };
        player.clubNegPending = pend;
        return { ok: false, counter: true, ...pend };
      }

      player.clubNegPending = null;
      player.negotiateLockUntilWeek = state.week + 2;
      return { ok: false, locked: true, reason: FGM.L('loanLocked', { club: sellerClub.name }) };
    },

    executeLoan(buyerClub, sellerClub, player, fee, state, wagePct = 100, loanMonths = 12) {
      const dur = Number(loanMonths) === 6 ? 6 : 12;
      const win = this.getWindowStatus(state);
      const w = player.wage || FGM.Rating.calcPeriodWage(player);
      const wageShare = +(w * (wagePct / 100)).toFixed(4);
      const totalCost = +(fee + wageShare).toFixed(4);

      buyerClub.budget = +(buyerClub.budget - totalCost).toFixed(4);
      if (fee > 0) {
        buyerClub.seasonTransferSpend = +((buyerClub.seasonTransferSpend || 0) + fee).toFixed(4);
        sellerClub.seasonTransferIncome = +((sellerClub.seasonTransferIncome || 0) + fee).toFixed(4);
      }
      sellerClub.budget = +(sellerClub.budget + totalCost).toFixed(4);
      sellerClub.roster = sellerClub.roster.filter(id => id !== player.id);
      sellerClub.lineup = (sellerClub.lineup || []).filter(id => id !== player.id);
      buyerClub.roster.push(player.id);

      player.loanFromClubId = sellerClub.id;
      player.loanWagePct = wagePct;
      player.loanMonths = dur;
      // Yaz penceresinde 6 aylık kiralandıysa Kış penceresi başında (WINTER) geri döner; aksi halde sezon sonu döner
      player.loanReturnWindow = (dur === 6 && win === 'SUMMER') ? 'WINTER' : 'SUMMER';
      player.clubId = buyerClub.id;
      player.listedFor = null;
      player.clubNegPending = null;
      player.clubNegAgreed = null;

      FGM.Rating.autoPickXI(sellerClub, state.players);
      if (buyerClub.id !== state.userClubId) FGM.Rating.autoPickXI(buyerClub, state.players);

      const durTag = dur === 6 ? FGM.L('loanShort6MoTag') : FGM.L('loanShort1YrTag');
      if (buyerClub.id === state.userClubId) state.financeLog.unshift({ week: state.week, season: state.season, text: `${FGM.L('loanTag')} (${durTag}, %${wagePct}): ${player.name}`, amount: -totalCost });
      else if (sellerClub.id === state.userClubId) state.financeLog.unshift({ week: state.week, season: state.season, text: `${FGM.L('finLoanedOut')} (${durTag}, %${wagePct}): ${player.name} → ${buyerClub.short}`, amount: +totalCost });
      this.addNews(state, 'TRANSFER', FGM.L('newsLoanDone', { buyer: buyerClub.name, seller: sellerClub.name, player: player.name, pct: wagePct }), [player.id]);
      if (FGM.Career.logPlayerHistory) FGM.Career.logPlayerHistory(player, { type: 'TRANSFER', fromName: sellerClub.name, toClubId: buyerClub.id, toName: buyerClub.name, fee: fee, mode: 'LOAN' });
    },

     calcSwapAcceptanceChance(buyerClub, sellerClub, targetPlayer, swapPlayer, cashM, state) {
      if (!this.isWindowOpen(state)) return { chance: 0, flatReject: true, reason: FGM.L('winClosed') };
      if (buyerClub.budget < cashM) return { chance: 0, flatReject: true, reason: FGM.L('errCashBudget') };
      if (!swapPlayer || swapPlayer.loanFromClubId) return { chance: 0, flatReject: true, reason: FGM.L('errCantSwapLoan') };
      if (swapPlayer.refusesExitThisSeason) return { chance: 0, flatReject: true, reason: FGM.L('errSwapOwnRefuses', { player: swapPlayer.name }) };
      if (targetPlayer.refusesExitThisSeason) return { chance: 0, flatReject: true, reason: FGM.L('termRefusesSeason', { player: targetPlayer.name }) };

      // 1. Almak istediğimiz oyuncu bize gelmeyi kabul ediyor mu?
      const targetAccept = this.checkPlayerAcceptance(buyerClub, sellerClub, targetPlayer, state, false);
      if (!targetAccept.ok) return { chance: 0, flatReject: true, reason: targetAccept.reason };

      // 2. Gönderdiğimiz oyuncu karşı kulübe gitmeyi kabul ediyor mu?
      const swapAccept = this.checkPlayerAcceptance(sellerClub, buyerClub, swapPlayer, state, false);
      if (!swapAccept.ok) {
        return { chance: 0, flatReject: true, reason: FGM.L('errSwapPlayerRejectsDest', { player: swapPlayer.name, club: sellerClub.name }) };
      }

      // 3. Kalite eşiği: Gönderilen oyuncu karşı takım seviyesinin çok altındaysa reddet
      const sellerOvr = FGM.Rating.calcClubRating(sellerClub, state.players);
      const ovrGap = (swapPlayer.ovr || 50) - sellerOvr;
      if (ovrGap < -11) {
        return { chance: 0, flatReject: true, reason: FGM.L('errSwapBelowQuality', { club: sellerClub.short, player: swapPlayer.name, ovr: swapPlayer.ovr }) };
      }

      // 4. Paket değeri oranı (Takas oyuncusu değeri + nakit) / İstenen bonservis
      const ask = this.getAskingPrice(sellerClub, targetPlayer);
      const swapVal = FGM.Rating.calcMarketValue(swapPlayer);
      const pkgVal = +(swapVal + cashM).toFixed(3);
      const ratio = pkgVal / Math.max(0.08, ask);

      if (ratio < 0.65) {
        return { chance: 0, flatReject: true, reason: FGM.L('errSwapInsufficient', { pkg: fmtMoney(pkgVal), ask: fmtMoney(ask) }) };
      }

      let chance = ratio >= 1.15
        ? 96
        : (ratio >= 1.0 ? (74 + (ratio - 1.0) * 145) : (Math.pow((ratio - 0.65) / 0.35, 1.35) * 74));

      const hints = [];
      if (ratio < 0.96) {
        hints.push(FGM.L('swapHintValueLow', { pkg: fmtMoney(pkgVal), ask: fmtMoney(ask) }));
      }

      // 5. Mevki ihtiyacı ve kadro derinliği analizi
      const tPos = FGM.Rating.parsePosParts(targetPlayer.pos).primary;
      const sPos = FGM.Rating.parsePosParts(swapPlayer.pos).primary;
      const sellerSquad = FGM.Rating.getClubPlayers(sellerClub, state.players);
      const samePosCount = sellerSquad.filter(x => FGM.Rating.parsePosParts(x.pos).primary === sPos).length;
      const need = this.analyzeClubTransferNeed(sellerClub, state.players);

      if (tPos === sPos) {
        chance += 18;
        hints.push(FGM.L('swapHintSamePos'));
      } else if (need.pos === sPos) {
        chance += 12;
        hints.push(FGM.L('swapHintPosNeed', { club: sellerClub.short }));
      } else {
        const posCap = sPos === 'KL' ? 3 : (sPos === 'FV' ? 4 : 7);
        if (samePosCount >= posCap && ovrGap < 0) {
          chance -= 22;
          hints.push(FGM.L('swapHintPosFull', { club: sellerClub.short }));
        }
      }

      if (ovrGap < -6) {
        chance -= Math.abs(ovrGap + 6) * 5;
      }

      // Karşı kulüp nakit sıkıntısındaysa nakit ağırlıklı takası daha çok sever
      if (sellerClub.budget < 1.0 && cashM >= ask * 0.45) {
        chance += 8;
      }

      return {
        chance: Math.round(clamp(chance, 0, 100)),
        flatReject: false,
        ask,
        pkgVal,
        reason: hints.join(' • ')
      };
    },

    evaluateSwapOffer(buyerClub, sellerClub, targetPlayer, swapPlayer, cashM, state) {
      if (this.isNegotiationLocked(targetPlayer, state)) {
        return { ok: false, flatReject: true, reason: FGM.L('errNegLocked', { w: targetPlayer.negotiateLockUntilWeek - state.week }) };
      }
      const ev = this.calcSwapAcceptanceChance(buyerClub, sellerClub, targetPlayer, swapPlayer, cashM, state);
      if (ev.flatReject) return { ok: false, flatReject: true, reason: ev.reason };

      if (Math.random() * 100 < ev.chance) {
        return { ok: true };
      }

      targetPlayer.negotiateLockUntilWeek = state.week + 2;
      return { ok: false, locked: true, reason: FGM.L('clubFeeLocked', { club: sellerClub.name }) };
    },

    executeSwap(buyerClub, sellerClub, targetPlayer, swapPlayer, cashM, state) {
      buyerClub.budget = +(buyerClub.budget - cashM).toFixed(4);
	  if (cashM > 0) {
        buyerClub.seasonTransferSpend = +((buyerClub.seasonTransferSpend || 0) + cashM).toFixed(4);
        sellerClub.seasonTransferIncome = +((sellerClub.seasonTransferIncome || 0) + cashM).toFixed(4);
      }
      sellerClub.budget = +(sellerClub.budget + cashM).toFixed(4);
      sellerClub.roster = sellerClub.roster.filter(id => id !== targetPlayer.id);
      sellerClub.lineup = (sellerClub.lineup || []).filter(id => id !== targetPlayer.id);
      buyerClub.roster = buyerClub.roster.filter(id => id !== swapPlayer.id);
      buyerClub.lineup = (buyerClub.lineup || []).filter(id => id !== swapPlayer.id);
      buyerClub.roster.push(targetPlayer.id);
      sellerClub.roster.push(swapPlayer.id);

      targetPlayer.clubId = buyerClub.id;
      swapPlayer.clubId = sellerClub.id;
      targetPlayer.listedFor = null;
      swapPlayer.listedFor = null;
      targetPlayer.wantsTransfer = false;
      swapPlayer.wantsTransfer = false;
      targetPlayer.contractYears = Math.max(2, targetPlayer.contractYears || 2);
      swapPlayer.contractYears = Math.max(2, swapPlayer.contractYears || 2);
      targetPlayer.status = FGM.Rating.getExpectedSquadRole(targetPlayer, buyerClub, 'BUY');
      swapPlayer.status = FGM.Rating.getExpectedSquadRole(swapPlayer, sellerClub, 'BUY');

      FGM.Rating.autoPickXI(sellerClub, state.players);
      if (buyerClub.id === state.userClubId) {
        state.financeLog.unshift({ week: state.week, season: state.season, text: `${FGM.L('finSwap')}: ${swapPlayer.name} ↔ ${targetPlayer.name}`, amount: -cashM });
        this.addNews(state, 'TRANSFER', FGM.L('newsSwapDone', { buyer: buyerClub.name, seller: sellerClub.name, p1: targetPlayer.name, p2: swapPlayer.name }), [targetPlayer.id, swapPlayer.id]);
      }
      if (FGM.Career.logPlayerHistory) {
        FGM.Career.logPlayerHistory(targetPlayer, { type: 'TRANSFER', fromName: sellerClub.name, toClubId: buyerClub.id, toName: buyerClub.name, fee: cashM, mode: 'SWAP' });
        FGM.Career.logPlayerHistory(swapPlayer, { type: 'TRANSFER', fromName: buyerClub.name, toClubId: sellerClub.id, toName: sellerClub.name, fee: 0, mode: 'SWAP' });
      }
    },


signFreeAgent(buyerClub, player, years, offeredWage, state, offeredBonus = null, offeredStatus = null) {
      const repCheck = this.checkPlayerAcceptance(buyerClub, null, player, state, false);
      if (!repCheck.ok) return { ok: false, flatReject: true, reason: repCheck.reason };
      const bonus = offeredBonus !== null ? Math.max(0, offeredBonus) : FGM.Rating.calcSigningBonus(player, 'FREE');
      if (buyerClub.budget < bonus) return { ok: false, flatReject: true, reason: FGM.L('errBonusBudget', { amt: fmtMoney(bonus) }) };

      const evalRes = FGM.Rating.calcContractAcceptanceChance(buyerClub, player, years, offeredWage, 'FREE', bonus, offeredStatus);
      if (evalRes.flatReject) return { ok: false, flatReject: true, reason: evalRes.reasons[0] || FGM.L('errPlayerRejected') };

      if (Math.random() * 100 < evalRes.chance) {
        player.negPending = null;
        player.negPatiencePenalty = 0;
        player.freeSeasons = 0;
        buyerClub.budget = +(buyerClub.budget - bonus).toFixed(4);
        if (bonus > 0) {
          buyerClub.seasonTransferSpend = +((buyerClub.seasonTransferSpend || 0) + bonus).toFixed(4);
        }
        state.freeAgents = state.freeAgents.filter(id => id !== player.id);
        buyerClub.roster.push(player.id);
        player.clubId = buyerClub.id; player.contractYears = years; player.listedFor = null;
        player.wage = +offeredWage.toFixed(4); player.wageDemandMult = 1.0;
        player.status = (offeredStatus !== null && Number(offeredStatus) > 0) ? Number(offeredStatus) : evalRes.expectedRole;
        player.unsettledRoleWeeks = 0;
        if (buyerClub.id === state.userClubId) state.financeLog.unshift({ week: state.week, season: state.season, text: `${FGM.L('finFreeSign')} (${years}${FGM.L('yrShort')}): ${player.name}`, amount: -bonus });
        this.addNews(state, 'TRANSFER', FGM.L('newsFreeSigned', { player: player.name, ovr: player.ovr, club: buyerClub.name, yrs: years }), [player.id]);
        if (FGM.Career.logPlayerHistory) {
          FGM.Career.logPlayerHistory(player, {
            type: 'TRANSFER', fromName: '-', toClubId: buyerClub.id, toName: buyerClub.name, fee: bonus, mode: 'FREE'
          });
        }
        return { ok: true };
      }

      player.negPatiencePenalty = (player.negPatiencePenalty || 0) + 12;
      if (player.negPatiencePenalty >= 48) {
        player.negPending = null;
        player.negPatiencePenalty = 0;
        return { ok: false, locked: true, reason: FGM.L('player2ndLocked', { player: player.name }) };
      }

      const attemptNum = Math.round((player.negPatiencePenalty || 12) / 12) + 1;
      const pend = {
        mode: 'FREE', week: state.week, attemptNum,
        counterYears: evalRes.counterYears, counterWage: evalRes.counterWage, counterBonus: evalRes.counterBonus, counterStatus: evalRes.expectedRole,
        reason: this.buildCounterDislikeReason(player, evalRes, offeredWage, years, offeredStatus, bonus, evalRes.counterBonus)
      };
      player.negPending = pend;
      return { ok: false, counter: true, ...pend };
    },

    signBosmanPreContract(buyerClub, player, years, offeredWage, state, offeredBonus = null, offeredStatus = null) {
      if (!this.isBosmanEligible(player, state)) return { ok: false, flatReject: true, reason: FGM.L('errBosmanIneligible') };
      const sellerClub = state.clubs[player.clubId];
      const repCheck = this.checkPlayerAcceptance(buyerClub, sellerClub, player, state, false);
      if (!repCheck.ok) return { ok: false, flatReject: true, reason: repCheck.reason };
      const bonus = offeredBonus !== null ? Math.max(0, offeredBonus) : FGM.Rating.calcSigningBonus(player, 'BOSMAN');
      if (buyerClub.budget < bonus) return { ok: false, flatReject: true, reason: FGM.L('errBonusBudget', { amt: fmtMoney(bonus) }) };

      const evalRes = FGM.Rating.calcContractAcceptanceChance(buyerClub, player, years, offeredWage, 'BOSMAN', bonus, offeredStatus);
      if (evalRes.flatReject) return { ok: false, flatReject: true, reason: evalRes.reasons[0] || FGM.L('errBosmanRejected') };

      if (Math.random() * 100 < evalRes.chance) {
        player.negPending = null;
        player.negPatiencePenalty = 0;
        player.preContractClubId = buyerClub.id;
        player.preContractYears = years; player.preContractWage = +offeredWage.toFixed(4);
        player.preContractStatus = (offeredStatus !== null && Number(offeredStatus) > 0) ? Number(offeredStatus) : evalRes.expectedRole;
        buyerClub.budget = +(buyerClub.budget - bonus).toFixed(4);
        if (bonus > 0) {
          buyerClub.seasonTransferSpend = +((buyerClub.seasonTransferSpend || 0) + bonus).toFixed(4);
        }
        if (buyerClub.id === state.userClubId) {
          state.financeLog.unshift({ week: state.week, season: state.season, text: `📜 Bosman: ${player.name}`, amount: -bonus });
          state.watchlist = state.watchlist || [];
          if (!state.watchlist.includes(player.id)) state.watchlist.push(player.id);
        }
        this.addNews(state, 'BOSMAN', FGM.L('newsBosmanDone', { player: player.name, seller: sellerClub?.short || '-', buyer: buyerClub.name }), [player.id]);
        return { ok: true };
      }

      player.negPatiencePenalty = (player.negPatiencePenalty || 0) + 12;
      if (player.negPatiencePenalty >= 48) {
        player.negPending = null;
        player.negPatiencePenalty = 0;
        return { ok: false, locked: true, reason: FGM.L('player2ndLocked', { player: player.name }) };
      }

      const attemptNum = Math.round((player.negPatiencePenalty || 12) / 12) + 1;
      const pend = {
        mode: 'BOSMAN', week: state.week, attemptNum,
        counterYears: evalRes.counterYears, counterWage: evalRes.counterWage, counterBonus: evalRes.counterBonus, counterStatus: evalRes.expectedRole,
        reason: this.buildCounterDislikeReason(player, evalRes, offeredWage, years, offeredStatus, bonus, evalRes.counterBonus)
      };
      player.negPending = pend;
      return { ok: false, counter: true, ...pend };
    },

    attemptContractRenewal(club, player, addYears, offeredWage, state, offeredStatus = null) {
		if ((player.rejectedOffersCount || 0) >= 2) {
		  return { ok: false, flatReject: true, reason: FGM.L('errRefusedAfterRejects', { player: player.name }) };
		}
      if (player.retiringEndOfSeason) return { ok: false, flatReject: true, reason: FGM.L('errRenewRetiring', { player: player.name }) };
      if (player.wantsTransfer) return { ok: false, flatReject: true, reason: FGM.L('errRenewWantsOut', { player: player.name }) };
      if (this.isNegotiationLocked(player, state)) return { ok: false, flatReject: true, reason: FGM.L('errPlayerNegLocked', { player: player.name, w: player.negotiateLockUntilWeek - state.week }) };

      const targetTotalYears = clamp((player.contractYears || 1) + addYears, 1, 6);
      const evalRes = FGM.Rating.calcContractAcceptanceChance(club, player, targetTotalYears, offeredWage, 'RENEW', null, offeredStatus);
      if (evalRes.flatReject) {
        player.renewFailCount = (player.renewFailCount || 0) + 1;
        if (player.renewFailCount >= 4) {
          player.wantsTransfer = true; player.listedFor = 'SELL'; player.negPending = null;
          this.addNews(state, 'INTEREST', FGM.L('newsWantsTransfer', { player: player.name, club: club.short }), [player.id]);
          return { ok: false, flatReject: true, reason: FGM.L('errNowWantsTransfer', { player: player.name }) };
        }
        return { ok: false, flatReject: true, reason: evalRes.reasons[0] || FGM.L('errOfferFlatRejected') };
      }

      if (Math.random() * 100 < evalRes.chance) {
        player.negPending = null; player.contractYears = targetTotalYears;
        player.wage = +offeredWage.toFixed(4); player.wageDemandMult = 1.0;
        if (offeredStatus !== null && Number(offeredStatus) > 0) player.status = Number(offeredStatus);
        player.unsettledRoleWeeks = 0;
        player.preContractClubId = null; player.negotiateLockUntilWeek = 0; player.renewFailCount = 0;
        player.wantsRaise = false; player.raiseWeeks = 0; player.raiseResolvedSeason = state.season;
		player.wantsTransfer = false; player.forcedList = false; player.listedFor = null; player.rejectedOffersCount = 0;
        return { ok: true, chance: evalRes.chance, newYears: targetTotalYears };
      }

      player.renewFailCount = (player.renewFailCount || 0) + 1;
      if (player.renewFailCount >= 4) {
        player.negPending = null; player.wantsTransfer = true; player.listedFor = 'SELL';
        this.addNews(state, 'INTEREST', FGM.L('news4FailsTransfer', { player: player.name, club: club.short }), [player.id]);
        return { ok: false, locked: true, chance: evalRes.chance, reason: FGM.L('err4FailsTransfer', { player: player.name }) };
      }

      const existing = this.getPendingNegotiation(player, 'RENEW', state);
      if (!existing) {
        const desiredAdd = clamp(Math.max(1, evalRes.counterYears - (player.contractYears || 1)), 1, 5);
        const pend = { mode: 'RENEW', week: state.week, counterAddYears: desiredAdd, counterTotalYears: clamp((player.contractYears || 1) + desiredAdd, 1, 6), counterWage: evalRes.counterWage, counterStatus: evalRes.expectedRole, chance: evalRes.chance, reason: FGM.L('renewCounterReason', { player: player.name, ch: evalRes.chance }) };
        player.negPending = pend; return { ok: false, counter: true, ...pend };
      }
      player.negPending = null; player.negotiateLockUntilWeek = state.week + 1;
      return { ok: false, locked: true, chance: evalRes.chance, reason: FGM.L('errRenew1WkLock', { player: player.name, cnt: player.renewFailCount }) };
    },

    generateIncomingOffers(state) {
      state.incomingOffers = state.incomingOffers || [];
      if (!this.isWindowOpen(state)) { state.incomingOffers = []; return; }

      const userClub = state.clubs[state.userClubId];
      if (!userClub || this.getOwnedPlayerCount(userClub, state) <= this.MIN_SQUAD) { state.incomingOffers = []; return; }

      state.incomingOffers = state.incomingOffers.filter(off => {
        const p = state.players[off.playerId], b = state.clubs[off.buyerClubId];
        if (!p || p.clubId !== userClub.id || p.loanFromClubId || !b) return false;
        const wCost = off.type === 'LOAN' ? ((p.wage || 0) * ((off.wagePct ?? 100) / 100)) : 0;
        return b.budget >= (off.amount + wCost);
      });

      const listed = userClub.roster.map(id => state.players[id]).filter(p =>
        p && (p.listedFor || p.wantsTransfer) && !p.loanFromClubId && !p.retiringEndOfSeason
      );

      listed.forEach(target => {
        if (Math.random() > 0.85) return;
        const tStatus = Number(target.status) || 4;
        const isLoan = target.listedFor === 'LOAN' && !target.wantsTransfer, val = FGM.Rating.calcMarketValue(target), w = target.wage || FGM.Rating.calcPeriodWage(target);
        let offerAmt = 0, wagePct = 100;
        if (isLoan) {
          const zeroFee = Math.random() < 0.45;
          offerAmt = zeroFee ? 0 : +(val * (0.08 + Math.random() * 0.08)).toFixed(2);
          wagePct = zeroFee ? [80, 90, 100][Math.floor(Math.random() * 3)] : [50, 75, 100][Math.floor(Math.random() * 3)];
        } else {
          const mult = tStatus === 7 ? (0.64 + Math.random() * 0.16) : (0.88 + Math.random() * 0.22);
          offerAmt = +(val * mult).toFixed(2);
        }
        const totalNeed = +(offerAmt + (isLoan ? w * (wagePct / 100) : 0)).toFixed(2);
        const buyer = this.findRealisticBuyer(target, userClub, isLoan, totalNeed, state);
        if (!buyer || state.incomingOffers.some(o => o.playerId === target.id && o.buyerClubId === buyer.id)) return;
        state.incomingOffers.push({ id: uid('off'), type: isLoan ? 'LOAN' : 'BUY', buyerClubId: buyer.id, playerId: target.id, amount: offerAmt, wagePct });
        const desc = isLoan
          ? FGM.L('descLoanShort', { amt: offerAmt > 0 ? fmtMoney(offerAmt) : FGM.L('freeZeroShort'), pct: wagePct })
          : FGM.L('descBuyShort', { amt: fmtMoney(offerAmt) });
        this.addNews(state, 'INTEREST', FGM.L('newsListedOffer', { club: buyer.name, player: target.name, desc }));
        FGM.Utils.showToast(FGM.L('toastListedOffer'), `${buyer.short} → ${target.name} (${desc})`);
      });

      if (Math.random() <= (userClub.budget < 0 ? 0.85 : 0.65)) {
        const sellable = userClub.roster.map(id => state.players[id]).filter(p => p && !p.listedFor && !p.wantsTransfer && !p.loanFromClubId && !p.retiringEndOfSeason);
        if (sellable.length) {
          const target = sellable[Math.floor(Math.random() * sellable.length)], val = FGM.Rating.calcMarketValue(target), w = target.wage || FGM.Rating.calcPeriodWage(target);
          const tStatus = Number(target.status) || 4;
          const isLoan = (target.age <= 22 || tStatus === 5 || tStatus === 6) && !(userClub.lineup || []).includes(target.id) && Math.random() < 0.35;
          const wagePct = isLoan ? [60, 80, 100][Math.floor(Math.random() * 3)] : 100;
          let roleOfferMult = 0.94 + Math.random() * 0.24;
          if (tStatus === 7) roleOfferMult = 0.62 + Math.random() * 0.18;
          else if (tStatus === 1) roleOfferMult = 1.18 + Math.random() * 0.25;
          else if (tStatus === 2) roleOfferMult = 1.04 + Math.random() * 0.20;
          const offerAmt = isLoan ? (Math.random() < 0.4 ? 0 : +(val * (0.10 + Math.random() * 0.06)).toFixed(2)) : +(val * roleOfferMult).toFixed(2);
          const totalNeed = +(offerAmt + (isLoan ? w * (wagePct / 100) : 0)).toFixed(2);
          const buyer = this.findRealisticBuyer(target, userClub, isLoan, totalNeed, state);
          if (buyer && !state.incomingOffers.some(o => o.playerId === target.id && o.buyerClubId === buyer.id)) {
            state.incomingOffers.push({ id: uid('off'), type: isLoan ? 'LOAN' : 'BUY', buyerClubId: buyer.id, playerId: target.id, amount: offerAmt, wagePct });
            target.wageDemandMult = clamp(+((target.wageDemandMult || 1.0) + 0.12).toFixed(2), 0.85, 1.45);
            const desc = isLoan
              ? FGM.L('descLoanShort', { amt: offerAmt > 0 ? fmtMoney(offerAmt) : FGM.L('freeZeroShort'), pct: wagePct })
              : fmtMoney(offerAmt);
            this.addNews(state, 'INTEREST', FGM.L('newsIncomingOffer', { club: buyer.name, player: target.name, desc }));
            FGM.Utils.showToast(FGM.L('toastIncomingOffer', { club: buyer.short }), `${target.name} (${desc})`);
          }
        }
      }
    },

 respondIncomingOffer(offerId, accept, state) {
   state.incomingOffers = state.incomingOffers || [];
   const idx = state.incomingOffers.findIndex(o => o.id === offerId);
   if (idx === -1) return { ok: false, reason: FGM.L('errOfferNotFound') };
   const off = state.incomingOffers[idx]; state.incomingOffers.splice(idx, 1);

   const userClub = state.clubs[state.userClubId], buyer = state.clubs[off.buyerClubId], p = state.players[off.playerId];
   if (!accept) {
     if (p) p.rejectedOffersCount = (p.rejectedOffersCount || 0) + 1;
     return { ok: true, rejected: true };
   }

   if (!p || p.clubId !== userClub.id || this.getOwnedPlayerCount(userClub, state) <= this.MIN_SQUAD) {
     return { ok: false, reason: FGM.L('errMinOwnedSquad', { min: this.MIN_SQUAD }) };
   }

   // AI Kulüp ile Oyuncu arasında sözleşme pazarlığı (Rol & Maaş uyumu)
   const aiRole = FGM.Rating.getExpectedSquadRole(p, buyer, 'BUY');
   const aiWage = FGM.Rating.getExpectedWage(p, 'BUY', buyer, aiRole);
   const aiYears = FGM.Rating.getContractPreference(p).idealYears;
   const contractEval = FGM.Rating.calcContractAcceptanceChance(buyer, p, aiYears, aiWage, 'BUY', null, aiRole);

   if (contractEval.flatReject || Math.random() * 100 >= Math.max(45, contractEval.chance)) {
     const msg = FGM.L('newsAiContractFailed', { player: p.name, club: buyer.name });
     this.addNews(state, 'INTEREST', msg, [p.id]);
     FGM.Utils.showToast(FGM.L('toastAiContractFailed'), msg);
     return { ok: false, contractFailed: true, reason: msg };
   }

   if (off.type === 'LOAN') this.executeLoan(buyer, userClub, p, off.amount, state, off.wagePct ?? 100);
   else this.executeBuy(buyer, userClub, p, off.amount, state, aiYears, aiWage, aiRole);
   return { ok: true, accepted: true, buyerName: buyer.name, playerName: p.name, amount: off.amount, wagePct: off.wagePct ?? 100, isLoan: off.type === 'LOAN' };
 },


    manageAiSquadListings(state) {
      Object.values(state.clubs).forEach(c => {
        if (c.isTempEuro || c.id === state.userClubId) return;
        const squad = FGM.Rating.getClubPlayers(c, state.players);
        const xiSet = new Set(c.lineup || []);
        const ownedCount = this.getOwnedPlayerCount(c, state);

        squad.forEach(p => {
          if (p.loanFromClubId || p.retiringEndOfSeason || p.preContractClubId || p.refusesExitThisSeason) return;
          if (xiSet.has(p.id)) {
            if (p.listedFor === 'LOAN') p.listedFor = null;
            return;
          }
          // Genç gelişim oyuncularını kiralık listesine koy
          if ((p.age <= 22 || p.isRegen || p.isAcademy) && (p.seasonApps || 0) < 5 && !p.listedFor) {
            p.listedFor = 'LOAN';
            return;
          }
          // Kadro şişkinse (24+) ve oyuncu forma giymiyorsa satılık listesine koy
          if (ownedCount >= 24 && (p.seasonApps || 0) < 4 && (p.age >= 24 || Number(p.status) === 7) && !p.listedFor) {
            p.listedFor = 'SELL';
          }
        });
      });
    },

    analyzeClubTransferNeed(club, playersMap) {
      const squad = FGM.Rating.getClubPlayers(club, playersMap);
      const counts = { KL: 0, DEF: 0, OS: 0, FV: 0 };
      const availCounts = { KL: 0, DEF: 0, OS: 0, FV: 0 };

      squad.forEach(p => {
        const prim = FGM.Rating.parsePosParts(p.pos).primary;
        if (counts[prim] !== undefined) {
          counts[prim]++;
          if (FGM.Rating.isPlayerAvailable(p)) availCounts[prim]++;
        }
      });

      // 1. Acil sakatlık/ceza krizi (oynayabilecek oyuncu kalmadıysa)
      if (availCounts.KL < 1) return { needType: 'EMERGENCY', pos: 'KL', minOvr: Math.max(50, (club.reputation || 65) - 10) };
      if (availCounts.DEF < 3) return { needType: 'EMERGENCY', pos: 'DEF', minOvr: Math.max(52, (club.reputation || 65) - 10) };

      // 2. Temel kadro derinliği
      if (counts.KL < 2) return { needType: 'DEPTH', pos: 'KL', minOvr: Math.max(50, (club.reputation || 65) - 12) };
      if (counts.DEF < 6) return { needType: 'DEPTH', pos: 'DEF', minOvr: Math.max(52, (club.reputation || 65) - 12) };
      if (counts.OS < 6) return { needType: 'DEPTH', pos: 'OS', minOvr: Math.max(52, (club.reputation || 65) - 12) };
      if (counts.FV < 3) return { needType: 'DEPTH', pos: 'FV', minOvr: Math.max(52, (club.reputation || 65) - 12) };

      // 3. Yaşlanan (32+) ilk 11 oyuncusu için genç halef (varis) planlaması
      const slots = FGM.Rating.FORMATION_442;
      for (let idx = 0; idx < (club.lineup || []).length; idx++) {
        const starter = playersMap[club.lineup[idx]];
        const slotPos = slots[idx];
        if (!starter || (starter.age || 25) < 32) continue;

        const hasYoungHeir = squad.some(x =>
          x.id !== starter.id &&
          FGM.Rating.parsePosParts(x.pos).primary === slotPos &&
          (x.age || 25) <= 26 &&
          (x.ovr || 50) >= (starter.ovr || 60) - 5
        );
        if (!hasYoungHeir) {
          return {
            needType: 'SUCCESSION',
            pos: slotPos,
            maxAge: 26,
            minOvr: Math.max(55, (starter.ovr || 65) - 4)
          };
        }
      }

      // 4. Genç yetenek yatırımı
      if (club.budget >= 3.5 && squad.length < 25 && Math.random() < 0.30) {
        return { needType: 'WONDERKID', pos: ['DEF', 'OS', 'FV'][Math.floor(Math.random() * 3)], maxAge: 21, minOvr: Math.max(60, (club.reputation || 70) - 10) };
      }

      // 5. İlk 11'deki en zayıf halkayı güçlendirme
      let weakestPos = 'FV', weakestOvr = 99;
      (club.lineup || []).forEach((pid, idx) => {
        const p = playersMap[pid], slotPos = slots[idx];
        if (p) { const eff = FGM.Rating.getEffectiveOvr(p, slotPos); if (eff < weakestOvr) { weakestOvr = eff; weakestPos = slotPos; } }
      });
      return { needType: 'UPGRADE', pos: weakestPos, minOvr: weakestOvr + 2 };
    },

    runAiTransfers(state) {
      const userClub = state.clubs[state.userClubId];
      if (userClub) {
        userClub.roster.forEach(pid => {
          const p = state.players[pid];
          if (p && (p.wageDemandMult || 1.0) > 1.0 && Math.random() < 0.25) {
            p.wageDemandMult = clamp(+((p.wageDemandMult || 1.0) - 0.05).toFixed(2), 0.85, 1.45);
          }
        });
      }

      if (this.isBosmanActive(state)) {
        const clubs = Object.values(state.clubs).filter(c => !c.isTempEuro);
        // Bosman havuzunu OVR ve sezon performansına göre en iyiden sırala
        const bosmanPool = Object.values(state.players)
          .filter(p => this.isBosmanEligible(p, state))
          .sort((a, b) => {
            const perfA = (a.ovr || 50) + ((a.seasonGoals || 0) + (a.seasonAssists || 0)) * 0.35;
            const perfB = (b.ovr || 50) + ((b.seasonGoals || 0) + (b.seasonAssists || 0)) * 0.35;
            return perfB - perfA;
          });

        for (let k = 0; k < 6; k++) {
          if (!clubs.length || !bosmanPool.length || Math.random() > 0.78) continue;
          // İlk 30 yıldız/formda Bosman oyuncusundan veya genel havuzdan aday seç
          const topSlice = Math.min(bosmanPool.length, k < 4 ? 30 : bosmanPool.length);
          const tp = bosmanPool[Math.floor(Math.random() * topSlice)];
          if (!tp || tp.preContractClubId) continue;

          const seller = state.clubs[tp.clubId];
          const bosmanBonus = FGM.Rating.calcSigningBonus(tp, 'BOSMAN');
          const tpPos = FGM.Rating.parsePosParts(tp.pos).primary;
          const posCap = tpPos === 'KL' ? 3 : (tpPos === 'FV' ? 5 : 8);

          const aiBuyers = clubs.filter(c => {
            if (c.id === state.userClubId || c.id === tp.clubId || c.roster.length >= 27 || c.budget < bosmanBonus) return false;
            const cRep = c.reputation || 65;
            const minOvr = Math.max(48, cRep - 9);
            const isTopYouth = tp.age <= 20 && (tp.pot || tp.ovr) >= cRep - 2 && tp.ovr >= cRep - 16;
            if ((tp.ovr || 50) < minOvr && !isTopYouth) return false;

            const samePosCnt = FGM.Rating.getClubPlayers(c, state.players)
              .filter(p => FGM.Rating.parsePosParts(p.pos).primary === tpPos).length;
            if (samePosCnt >= posCap) return false;

            return this.checkPlayerAcceptance(c, seller, tp, state, false).ok;
          });
          if (!aiBuyers.length) continue;

          aiBuyers.sort((a, b) => Math.abs((b.reputation || 65) - tp.ovr) - Math.abs((a.reputation || 65) - tp.ovr));
          const buyer = aiBuyers[Math.floor(Math.random() * Math.min(4, aiBuyers.length))];

          if (buyer && seller) {
            buyer.budget = +(buyer.budget - bosmanBonus).toFixed(4);
            const prefY = FGM.Rating.getContractPreference(tp).idealYears;
            if (tp.clubId === state.userClubId) {
              tp.wageDemandMult = clamp(+((tp.wageDemandMult || 1.0) + 0.14).toFixed(2), 0.85, 1.45);
              if (Math.random() < 0.50) {
                tp.preContractClubId = buyer.id; tp.preContractYears = prefY; tp.preContractWage = tp.wage;
                this.addNews(state, 'BOSMAN', FGM.L('newsBosmanPoached', { club: buyer.name, player: tp.name }), [tp.id]);
                FGM.Utils.showToast(FGM.L('toastBosmanPoached'), FGM.L('toastBosmanPoachedSub', { player: tp.name, club: buyer.name }));
              } else this.addNews(state, 'INTEREST', FGM.L('newsBosmanInterest', { club: buyer.name, player: tp.name }), [tp.id]);
            } else {
              tp.preContractClubId = buyer.id; tp.preContractYears = prefY; tp.preContractWage = tp.wage;
              const bIdx = bosmanPool.indexOf(tp);
              if (bIdx !== -1) bosmanPool.splice(bIdx, 1);
              this.addNews(state, 'BOSMAN', FGM.L('newsBosmanDone', { player: tp.name, seller: seller.short, buyer: buyer.name }), [tp.id]);
            }
          }
        }
      }
		
	  this.manageAiSquadListings(state);
      if (!this.isWindowOpen(state)) { state.incomingOffers = []; return; }
      this.generateIncomingOffers(state);

      const clubs = Object.values(state.clubs).filter(c => c.id !== state.userClubId && !c.isTempEuro);
      if (clubs.length < 2) return;
      const allMarket = Object.values(state.players).filter(p => p.clubId && p.clubId !== state.userClubId && !p.loanFromClubId && !p.retiringEndOfSeason && !state.clubs[p.clubId]?.isTempEuro);

	  	      // Zengin kulüplerin astronomik süperstar (Galácticos) transfer hamlesi
      const megaBuyers = clubs.filter(c => c.budget >= 35 && (c.reputation || 65) >= 82 && c.roster.length < 27);
      const superstarTargets = allMarket.filter(p => (p.ovr || 50) >= 84 && p.age <= 31);
      for (let g = 0; g < 3; g++) {
        if (!megaBuyers.length || !superstarTargets.length || Math.random() > 0.45) continue;
        const mBuyer = megaBuyers[Math.floor(Math.random() * megaBuyers.length)];
        const stCand = superstarTargets[Math.floor(Math.random() * superstarTargets.length)];
        const stSeller = state.clubs[stCand.clubId];
        if (!stSeller || stSeller.id === mBuyer.id || stSeller.roster.length <= this.MIN_SQUAD) continue;
        if (!this.checkPlayerAcceptance(mBuyer, stSeller, stCand, state, false).ok) continue;

        const baseAsk = this.getAskingPrice(stSeller, stCand);
        const megaFee = +(baseAsk * (1.20 + Math.random() * 0.25)).toFixed(2); // Ederinin %20-%45 fazlası astronomik teklif
        if (mBuyer.budget >= megaFee) {
          this.executeBuy(mBuyer, stSeller, stCand, megaFee, state, FGM.Rating.getContractPreference(stCand).idealYears, FGM.Rating.getExpectedWage(stCand, 'BUY', mBuyer));
        }
      }
		
            for (let i = 0; i < 65; i++) {
        const buyer = clubs[Math.floor(Math.random() * clubs.length)];
        if (buyer.roster.length >= 27 || buyer.budget < 0.08) continue;
        const need = this.analyzeClubTransferNeed(buyer, state.players);
        const buyerLg = FGM.Registry.getLeague(buyer.leagueId);
        const buyerTier = buyerLg ? buyerLg.tier : 1;

        const candidates = allMarket.filter(p => {
          if (p.clubId === buyer.id) return false;
          const primPos = FGM.Rating.parsePosParts(p.pos).primary;
          if (primPos !== need.pos) return false;
          const sc = state.clubs[p.clubId];
          if (!sc || sc.roster.length <= this.MIN_SQUAD) return false;
          if (need.maxAge && p.age > need.maxAge) return false;
          if (p.ovr < need.minOvr) return false;
          if ((need.needType === 'DEPTH' || need.needType === 'EMERGENCY') && p.ovr > (buyer.reputation || 70) + 2) return false;
          // Alt lig yabancı yasağı
          if (buyerTier >= 3 && sc.countryId !== buyer.countryId) return false;
          return true;
        });
        if (!candidates.length) continue;

        // İhtiyaca en uygun adayları öne çıkar
        candidates.sort((a, b) => (b.ovr || 50) - (a.ovr || 50));
        const sliceLen = Math.min(candidates.length, need.needType === 'UPGRADE' ? 8 : 15);
        const target = candidates[Math.floor(Math.random() * sliceLen)];
        const seller = state.clubs[target.clubId];
        if (!seller || seller.roster.length <= this.MIN_SQUAD) continue;

        const ask = this.getAskingPrice(seller, target);
        const wantLoan = need.needType === 'EMERGENCY' || (buyer.budget < ask && this.isLoanListed(seller, target, state));

        if (wantLoan && this.getLoanedInCount(buyer, state) < this.MAX_LOANED_IN) {
          const w = target.wage || FGM.Rating.calcPeriodWage(target);
          const loanDur = (need.needType === 'EMERGENCY' || this.getWindowStatus(state) === 'WINTER') ? 6 : 12;
          const pol0 = this.getLoanPolicy(seller, target, state, 0, 100, buyer, loanDur);
          const loanFee = pol0.requiresFee ? +(FGM.Rating.calcMarketValue(target) * (loanDur === 6 ? 0.08 : 0.14)).toFixed(2) : 0;
          const polFinal = loanFee > 0 ? this.getLoanPolicy(seller, target, state, loanFee, 100, buyer, loanDur) : pol0;
          if (polFinal.chance >= 45 && buyer.budget >= loanFee + w && this.checkPlayerAcceptance(buyer, seller, target, state, true).ok) {
            this.executeLoan(buyer, seller, target, loanFee, state, 100, loanDur);
            continue;
          }
        }

        if (buyer.budget >= ask && this.checkPlayerAcceptance(buyer, seller, target, state, false).ok) {
          const prefY = FGM.Rating.getContractPreference(target).idealYears;
          const expW = FGM.Rating.getExpectedWage(target, 'BUY', buyer);
          this.executeBuy(buyer, seller, target, ask, state, prefY, expW);
        }
      }

    if (state.freeAgents.length) {
        const sortedFree = state.freeAgents
          .map(id => state.players[id])
          .filter(Boolean)
          .sort((a, b) => {
            const scoreA = (a.ovr || 50) + ((a.prevSeasonGoals || 0) + (a.prevSeasonAssists || 0)) * 0.4;
            const scoreB = (b.ovr || 50) + ((b.prevSeasonGoals || 0) + (b.prevSeasonAssists || 0)) * 0.4;
            return scoreB - scoreA;
          });

      for (let f = 0; f < 8; f++) {
        if (!sortedFree.length || Math.random() > 0.78) continue;
        // İlk 40 en kaliteli serbest oyuncu arasından veya havuzdan aday seç
        const poolLimit = Math.min(sortedFree.length, f < 4 ? 35 : sortedFree.length);
        const fa = sortedFree[Math.floor(Math.random() * poolLimit)];
        if (!fa || fa.clubId) continue;

          const signBonus = FGM.Rating.calcSigningBonus(fa, 'FREE');
          const faPos = FGM.Rating.parsePosParts(fa.pos).primary;
          const posCap = faPos === 'KL' ? 3 : (faPos === 'FV' ? 5 : 8);

          const fitBuyers = clubs.filter(c => {
            if (c.roster.length >= 26 || c.budget < signBonus) return false;
            const cRep = c.reputation || 65;
            const minOvr = Math.max(48, cRep - 9);
            const isTopYouth = fa.age <= 20 && (fa.pot || fa.ovr) >= cRep - 2 && fa.ovr >= cRep - 16;
            if ((fa.ovr || 50) < minOvr && !isTopYouth) return false;

            const samePosCnt = FGM.Rating.getClubPlayers(c, state.players)
              .filter(p => FGM.Rating.parsePosParts(p.pos).primary === faPos).length;
            if (samePosCnt >= posCap) return false;

            return this.checkPlayerAcceptance(c, null, fa, state, false).ok;
          });

        if (!fitBuyers.length) continue;

        fitBuyers.sort((a, b) => Math.abs((b.reputation || 60) - fa.ovr) - Math.abs((a.reputation || 60) - fa.ovr));
        const buyer = fitBuyers[Math.floor(Math.random() * Math.min(4, fitBuyers.length))];

        buyer.budget = +(buyer.budget - signBonus).toFixed(4);
        state.freeAgents = state.freeAgents.filter(id => id !== fa.id);
        const sIdx = sortedFree.indexOf(fa);
        if (sIdx !== -1) sortedFree.splice(sIdx, 1);

        buyer.roster.push(fa.id);
        fa.clubId = buyer.id;
		fa.freeSeasons = 0;
        fa.contractYears = FGM.Rating.getContractPreference(fa).idealYears;
        fa.status = FGM.Rating.getExpectedSquadRole(fa, buyer, 'FREE');
        FGM.Rating.autoPickXI(buyer, state.players);
        if (FGM.Career.logPlayerHistory) {
          FGM.Career.logPlayerHistory(fa, { type: 'TRANSFER', fromName: '-', toClubId: buyer.id, toName: buyer.name, fee: signBonus, mode: 'FREE' });
        }
        this.addNews(state, 'TRANSFER', FGM.L('newsAiFreeSigned', { club: buyer.name, player: fa.name, ovr: fa.ovr }), [fa.id]);
      }
    }
    }
  };
})(window.FGM);