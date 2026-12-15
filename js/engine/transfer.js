window.FGM = window.FGM || {};

(function (FGM) {
  const { fmtMoney, fmtWage, uid, clamp } = FGM.Utils;

  FGM.Transfer = {
    MIN_SQUAD: 16,

    getWindowStatus(state) {
      if (FGM.Career && FGM.Career.getWeekDateObj) {
        const d = FGM.Career.getWeekDateObj(state);
        if (d) {
          const m = d.getMonth();
          if (m === 6 || m === 7) return 'SUMMER'; // Temmuz - Ağustos
          if (m === 0) return 'WINTER';            // Ocak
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
        if (d) return d.getMonth() <= 5; // Ocak - Haziran
      }
      return state.week >= (state.winterWindowStart || 27);
    },


    isBosmanEligible(player, state) {
      return this.isBosmanActive(state) && player.clubId && !player.loanFromClubId
        && (player.contractYears || 1) <= 1 && !player.retiringEndOfSeason && !player.preContractClubId;
    },

    isNegotiationLocked(player, state) { return (player.negotiateLockUntilWeek || 0) > state.week; },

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
        FGM.Utils.showToast('⭐ Takip Listesi Haberi', text);
      }
    },

    // 3 Farklı Dinamik Kiralama Tutumu: DEVELOPMENT | WAGE_DUMP | ASSET_FEE
isTop5CoeffCountry(countryId, state) {
      if (!countryId || !FGM.EuroCups || !FGM.EuroCups.getQuotaRankedCountries) return false;
      const top5 = FGM.EuroCups.getQuotaRankedCountries(state).slice(0, 5).map(c => c.countryId);
      return top5.includes(countryId);
    },

    getLoanPolicy(sellerClub, player, state, offeredFee = 0, wageSharePct = 100, buyerClub = null) {
      if (!sellerClub) return { willing: false, chance: 0, flatReject: true, minFee: 0, msg: 'Kulüp bulunamadı.' };
      if (sellerClub.roster.length <= this.MIN_SQUAD) return { willing: false, chance: 0, flatReject: true, minFee: 0, msg: `⛔ ${sellerClub.name} kadrosunda min. ${this.MIN_SQUAD} oyuncu kaldığı için kiralayamıyor.` };
      if (player.loanFromClubId) return { willing: false, chance: 0, flatReject: true, minFee: 0, msg: '⛔ Bu oyuncu zaten kiralık!' };

      const buyer = buyerClub || state.clubs[state.userClubId];
      const inXI = (sellerClub.lineup || []).includes(player.id);
      const playedGames = player.seasonApps || 0;
      const expectedStarterApps = Math.max(2, Math.floor(Math.max(0, state.week - 6) * 0.45));
      const isRegularStarter = inXI || (state.week > 7 && playedGames >= expectedStarterApps);
      const isStar = player.ovr >= 82;
      const suggestedFee = +(FGM.Rating.calcMarketValue(player) * 0.14).toFixed(2);
      const pWage = player.wage || FGM.Rating.calcPeriodWage(player);
      const feeRatio = offeredFee / Math.max(0.05, suggestedFee);
      const wageNorm = clamp(wageSharePct, 0, 100) / 100;

      if (isStar && isRegularStarter) {
        return { willing: false, isStarterBlocked: true, flatReject: true, requiresFee: true, chance: 0, minFee: suggestedFee, suggestedFee, msg: `⛔ Kulüp düzenli oynattığı yıldız oyuncusunu (${player.name}) kesinlikle kiralamak istemiyor!` };
      }
      if (isRegularStarter) {
        const ch = (wageNorm >= 0.7 && feeRatio >= 0.9) ? clamp(Math.round(4 + feeRatio * 5 + wageNorm * 4), 2, 14) : 0;
        return { willing: false, isStarterBlocked: true, flatReject: ch === 0, requiresFee: true, chance: ch, minFee: suggestedFee, suggestedFee, counterFee: +(suggestedFee * 1.4).toFixed(2), counterWagePct: 100, msg: `⚠️ Kulüp düzenli İlk 11 oyuncusunu kiralamak istemiyor! (İhtimal: %${ch})` };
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
        // Sürekli ve monoton artış: %0 maaş=%15, %50 maaş=%68, %100 maaş=%100 (+ ücret ile %100+ -> cezayı aşar)
        const wageScore = wageNorm <= 0.5
          ? (15 + (wageNorm / 0.5) * 53)
          : (68 + ((wageNorm - 0.5) / 0.5) * 32);
        chance = wageScore + feeRatio * 58;
        counterFee = 0;
        counterWagePct = clamp(Math.max(60, Math.ceil((wageSharePct + 20) / 5) * 5), 60, 100);
        msg = `💚 Gelişim Kiralığı: Oynaması için sıcak bakıyor (Ücret €0 + %50+ maaş uygun)`;
      } else if (stance === 'WAGE_DUMP') {
        const wageScore = wageNorm <= 0.5
          ? (wageNorm * 30)
          : (15 + Math.pow((wageNorm - 0.5) * 2, 1.2) * 75);
        chance = 5 + wageScore + feeRatio * 65;
        counterFee = offeredFee > 0 ? +(Math.max(offeredFee, suggestedFee * 0.4)).toFixed(2) : 0;
        counterWagePct = clamp(Math.max(85, Math.ceil((wageSharePct + 25) / 5) * 5), 85, 100);
        msg = `🟠 Maaş Yükü: Yüksek maaşı nedeniyle %85+ maaş veya ek ücret bekliyor`;
      } else {
        const pkgOffered = offeredFee + pWage * wageNorm;
        const pkgExpected = suggestedFee + pWage * 0.80;
        const pkgRatio = pkgOffered / Math.max(0.05, pkgExpected);
        const feeMult = Math.min(1, 0.45 + feeRatio * 0.55);
        chance = (pkgRatio >= 1.0 ? (82 + (pkgRatio - 1.0) * 55) : (Math.pow(pkgRatio, 1.35) * 82)) * feeMult;
        counterFee = +(Math.max(offeredFee, suggestedFee * 0.95)).toFixed(2);
        counterWagePct = clamp(Math.max(75, Math.ceil(wageSharePct / 5) * 5), 75, 100);
        msg = `🟡 Kiralama Bedeli (~${fmtMoney(suggestedFee)}) + maaş paylaşımı talep ediyor`;
      }

      const sellerTop5 = this.isTop5CoeffCountry(sellerClub.countryId, state);
      const buyerTop5 = buyer ? this.isTop5CoeffCountry(buyer.countryId, state) : false;
      if (sellerTop5 && buyer && !buyerTop5) {
        chance -= 40;
        msg += ` • ⚠️ İlk 5 lig dışına kiralama (-%40)`;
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
      const buyerEffectiveRep = FGM.Rating.getEffectiveClubRep(buyerClub, state);
      const buyerRank = (FGM.EuroCups && FGM.EuroCups.getCountryRank && buyerClub.countryId)
        ? FGM.EuroCups.getCountryRank(buyerClub.countryId, state) : 10;
      const sellerRank = (sellerClub && FGM.EuroCups && FGM.EuroCups.getCountryRank && sellerClub.countryId)
        ? FGM.EuroCups.getCountryRank(sellerClub.countryId, state) : 10;

      if (isLoan) {
        if (player.ovr >= 82 && buyerEffectiveRep < player.ovr - 7) {
          return { ok: false, reason: `Yıldız ${player.name} (${player.ovr}), düşük itibarlı bir kulübe kiralık gitmek istemiyor!` };
        }
        if (sellerClub && sellerRank <= 5 && buyerRank > 5 && player.ovr >= buyerEffectiveRep + 11) {
          return { ok: false, reason: `${player.name} (${player.ovr}), ilk 5 ligden senin seviyendeki bir kulübe kiralık gelmeyi reddetti!` };
        }
        const loanMargin = player.age <= 23 ? 10 : 7;
        if (buyerEffectiveRep >= player.ovr - loanMargin) return { ok: true };
        return { ok: false, reason: `${player.name} (${player.ovr}) kiralık olarak daha güçlü bir kulüp istiyor (Gereken İtibar: ~${Math.round(player.ovr - loanMargin)}).` };
      }

      if (player.ovr >= 85 && buyerRank > 5 && (buyerClub.reputation || 65) < 87) {
        return { ok: false, reason: `Süperstar ${player.name} (${player.ovr}), UEFA İlk 5 dışındaki bir lige transfer olmayı reddetti!` };
      }

      if (!sellerClub) {
        const margin = player.ovr >= 85 ? 4 : (player.ovr >= 82 ? 6 : (player.ovr >= 80 ? 7 : 10));
        if (buyerEffectiveRep >= player.ovr - margin) return { ok: true };
        return { ok: false, reason: `Serbest oyuncu ${player.name} (${player.ovr}), kulüp itibarını (${buyerClub.reputation}) yetersiz buldu.` };
      }

      if (sellerRank <= 5 && buyerRank > 5 && player.ovr >= 79 && (buyerClub.reputation || 65) < (sellerClub.reputation || 65) - 2) {
        return { ok: false, reason: `${player.name} (${player.ovr}), ilk 5 ligden daha düşük prestijli bir lige gitmek istemiyor.` };
      }

      const minNeeded = Math.max(player.ovr - 9, (sellerClub.reputation || 65) - 10);
      if (player.ovr >= 85 && buyerEffectiveRep < player.ovr - 4) {
        return { ok: false, reason: `Dünya yıldızı ${player.name} (${player.ovr}), kulüp itibarını yetersiz buldu!` };
      }
      if (player.ovr >= 82 && buyerEffectiveRep < player.ovr - 6) {
        return { ok: false, reason: `Yıldız ${player.name} (${player.ovr}), düşük itibar (${buyerClub.reputation}) nedeniyle reddetti!` };
      }
      if (buyerEffectiveRep < minNeeded) {
        return { ok: false, reason: `${player.name} daha prestijli bir kulüp hedefliyor (Gereken İtibar: ~${Math.round(minNeeded)}).` };
      }
      return { ok: true };
    },

    getAskingPrice(sellerClub, player) {
      const baseVal = FGM.Rating.calcMarketValue(player), isStar = player.ovr >= 82;
      const debtDiscount = sellerClub && sellerClub.budget < 0 ? 0.85 : 1.0;
      const contractMult = (player.contractYears || 2) <= 1 ? 0.72 : 1.05;
      return +(Math.max(0.1, baseVal * (isStar ? 1.25 : 1.05) * debtDiscount * contractMult)).toFixed(2);
    },

    // Aşama 1 (Bonservis): Kulüp kabul ihtimali & karşı teklifi
    calcClubSellFeeChance(buyerClub, sellerClub, player, offerM, state) {
      if (sellerClub.roster.length <= this.MIN_SQUAD) return { chance: 0, flatReject: true, reason: `${sellerClub.name} kadrosunda ${this.MIN_SQUAD} oyuncu kaldığı için satış yapamıyor!` };
      if (buyerClub.budget < offerM) return { chance: 0, flatReject: true, reason: 'Bütçeniz bu teklif için yetersiz!' };
      const repCheck = this.checkPlayerAcceptance(buyerClub, sellerClub, player, state, false);
      if (!repCheck.ok) return { chance: 0, flatReject: true, reason: repCheck.reason };

      const ask = this.getAskingPrice(sellerClub, player);
      const ratio = offerM / Math.max(0.1, ask);
      if (ratio < 0.55) return { chance: 0, flatReject: true, reason: `${sellerClub.name} bu teklifi ciddiye almadı (Beklenti: ~${fmtMoney(ask)}).` };

      let chance = 0;
      if (ratio >= 1.15) chance = 100;
      else if (ratio >= 1.0) chance = 82 + (ratio - 1.0) * 120;
      else chance = Math.pow((ratio - 0.55) / 0.45, 1.45) * 82;

      const counterFee = +(Math.max(ask * 0.96, (ask + offerM) / 2)).toFixed(2);
      return { chance: Math.round(clamp(chance, 0, 100)), flatReject: false, ask, counterFee, reason: ratio < 0.95 ? `Kulüp beklentisi (~${fmtMoney(ask)})` : '' };
    },

    evaluateClubBuyOffer(buyerClub, sellerClub, player, offerM, state) {
      if (!this.isWindowOpen(state)) return { ok: false, flatReject: true, reason: FGM.L('winClosed') };
      if (this.isNegotiationLocked(player, state)) return { ok: false, flatReject: true, reason: `Bu oyuncuyla ${player.negotiateLockUntilWeek - state.week} hafta daha görüşemezsin!` };

      const ev = this.calcClubSellFeeChance(buyerClub, sellerClub, player, offerM, state);
      if (ev.flatReject) return { ok: false, flatReject: true, reason: ev.reason };

      if (Math.random() * 100 < ev.chance) {
        player.clubNegPending = null;
        player.clubNegAgreed = { week: state.week, fee: +offerM.toFixed(2) };
        return { ok: true, fee: +offerM.toFixed(2) };
      }

      const existing = this.getPendingClubNegotiation(player, 'BUY_CLUB', state);
      if (!existing) {
        const pend = { mode: 'BUY_CLUB', week: state.week, counterFee: ev.counterFee, reason: `${sellerClub.name} teklifi (%${ev.chance}) kabul etmedi, karşı teklif sunuyor!` };
        player.clubNegPending = pend;
        return { ok: false, counter: true, ...pend };
      }
      player.clubNegPending = null; player.clubNegAgreed = null;
      player.negotiateLockUntilWeek = state.week + 2;
      return { ok: false, locked: true, reason: `${sellerClub.name} 2. teklifi de reddetti! 2 hafta görüşülemez.` };
    },

    // Aşama 2 (Bonservis): Oyuncuyla Sözleşme Görüşmesi
    evaluatePlayerBuyContract(buyerClub, player, years, offeredWage, state) {
      if (this.isNegotiationLocked(player, state)) return { ok: false, flatReject: true, reason: `${player.name} ile ${player.negotiateLockUntilWeek - state.week} hafta daha görüşemezsin!` };
      const evalRes = FGM.Rating.calcContractAcceptanceChance(buyerClub, player, years, offeredWage, 'BUY');
      if (evalRes.flatReject) return { ok: false, flatReject: true, reason: evalRes.reasons[0] || 'Oyuncu teklifi reddetti.' };

      if (Math.random() * 100 < evalRes.chance) {
        player.negPending = null;
        return { ok: true, years, wage: +offeredWage.toFixed(2) };
      }

      const existing = this.getPendingNegotiation(player, 'BUY_CONTRACT', state);
      if (!existing) {
        const pend = { mode: 'BUY_CONTRACT', week: state.week, counterYears: evalRes.counterYears, counterWage: evalRes.counterWage, reason: `${player.name} sözleşme şartlarını (%${evalRes.chance}) beğenmedi ve karşı teklif sundu!` };
        player.negPending = pend;
        return { ok: false, counter: true, ...pend };
      }
      player.negPending = null; player.clubNegAgreed = null;
      player.negotiateLockUntilWeek = state.week + 2;
      return { ok: false, locked: true, reason: `${player.name} 2. sözleşme teklifini de reddetti! Transfer iptal (2 hafta kilit).` };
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
      if (listType && userClub.roster.length <= this.MIN_SQUAD) return { ok: false, reason: `Kadron ${this.MIN_SQUAD} oyuncuya düştü!` };
      if (listType && player.loanFromClubId) return { ok: false, reason: 'Kiralık aldığın oyuncuyu listeleyemezsin.' };
      if (listType && player.retiringEndOfSeason) return { ok: false, reason: 'Sezon sonu emekli olacak oyuncu listelenemez.' };
      player.listedFor = listType || null;
      return { ok: true, listedFor: player.listedFor };
    },

    calcAiBuyAcceptanceChance(buyerClub, player, counterAmountM, isLoan, initialOfferM, counterWagePct = 100, initialWagePct = 100) {
      const pWage = player.wage || FGM.Rating.calcPeriodWage(player);
      const wageCost = isLoan ? +(pWage * (counterWagePct / 100)).toFixed(2) : 0;
      const totalNeed = +(counterAmountM + wageCost).toFixed(2);
      if (totalNeed > buyerClub.budget) return { chance: 0, reason: `${buyerClub.name} bütçesi (${fmtMoney(buyerClub.budget)}) toplam maliyeti (${fmtMoney(totalNeed)}) karşılamıyor!` };

      if (!isLoan) {
        const refVal = FGM.Rating.calcMarketValue(player);
        if (counterAmountM <= initialOfferM) return { chance: 100, reason: '' };
        const ratio = counterAmountM / Math.max(0.05, refVal);
        if (ratio <= 0.96) return { chance: 96, reason: '' };
        const chance = Math.round(clamp(95 - Math.pow((ratio - 0.96) * 10, 1.35) * 9.2, 0, 96));
        return { chance, reason: chance < 35 ? `${buyerClub.short} için tutar piyasa değerinin oldukça üzerinde.` : '' };
      }

      const initPkg = initialOfferM + pWage * (initialWagePct / 100);
      const newPkg = counterAmountM + wageCost;
      if (newPkg <= initPkg) return { chance: 100, reason: '' };
      const refPkg = Math.max(0.05, FGM.Rating.calcMarketValue(player) * 0.16 + pWage);
      const ratio = newPkg / refPkg;
      if (ratio <= 1.0) return { chance: 95, reason: '' };
      const chance = Math.round(clamp(94 - Math.pow((ratio - 1.0) * 10, 1.32) * 10.5, 0, 95));
      return { chance, reason: chance < 35 ? `${buyerClub.short} toplam kiralama maliyetini (${fmtMoney(newPkg)}) yüksek buluyor.` : '' };
    },

    respondIncomingCounter(offerId, counterAmountM, state, counterWagePct = 100) {
      state.incomingOffers = state.incomingOffers || [];
      const idx = state.incomingOffers.findIndex(o => o.id === offerId);
      if (idx === -1) return { ok: false, reason: 'Teklif bulunamadı.' };
      const off = state.incomingOffers[idx]; state.incomingOffers.splice(idx, 1);

      const userClub = state.clubs[state.userClubId], buyer = state.clubs[off.buyerClubId], p = state.players[off.playerId];
      if (!p || p.clubId !== userClub.id || userClub.roster.length <= this.MIN_SQUAD) {
        return { ok: false, reason: `Minimum ${this.MIN_SQUAD} oyuncu kuralı nedeniyle gerçekleşemedi.` };
      }
      const isLoan = off.type === 'LOAN';
      const evalRes = this.calcAiBuyAcceptanceChance(buyer, p, counterAmountM, isLoan, off.amount, counterWagePct, off.wagePct ?? 100);
      if (Math.random() * 100 < evalRes.chance) {
        if (isLoan) this.executeLoan(buyer, userClub, p, counterAmountM, state, counterWagePct);
        else this.executeBuy(buyer, userClub, p, counterAmountM, state, 3, p.wage);
        return { ok: true, accepted: true, buyerName: buyer.name, playerName: p.name, amount: counterAmountM, wagePct: counterWagePct, isLoan };
      }
      this.addNews(state, 'INTEREST', `❌ ${buyer.name}, ${p.name} için istenen karşı teklifi fazla bularak görüşmeden çekildi.`, [p.id]);
      return { ok: false, walkedAway: true, reason: `${buyer.name} karşı teklifini (%${evalRes.chance}) reddetti ve masadan kalktı!` };
    },

    executeBuy(buyerClub, sellerClub, player, fee, state, years = 3, wage = null) {
      buyerClub.budget = +(buyerClub.budget - fee).toFixed(2);
      sellerClub.budget = +(sellerClub.budget + fee).toFixed(2);
      sellerClub.roster = sellerClub.roster.filter(id => id !== player.id);
      sellerClub.lineup = (sellerClub.lineup || []).filter(id => id !== player.id);
      buyerClub.roster.push(player.id);
      player.clubId = buyerClub.id; player.loanFromClubId = null; player.loanWagePct = null;
      player.preContractClubId = null; player.listedFor = null; player.wantsTransfer = false; player.renewFailCount = 0;
      player.contractYears = years || 3; player.wageDemandMult = 1.0;
	  player.wantsRaise = false; player.raiseWeeks = 0;
      player.negPending = null; player.clubNegPending = null; player.clubNegAgreed = null;
      if (wage) player.wage = +wage.toFixed(2);

      FGM.Rating.autoPickXI(sellerClub, state.players);
      if (buyerClub.id !== state.userClubId) FGM.Rating.autoPickXI(buyerClub, state.players);

      if (buyerClub.id === state.userClubId) state.financeLog.unshift({ week: state.week, season: state.season, text: `Transfer (${years}y): ${player.name}`, amount: -fee });
      else if (sellerClub.id === state.userClubId) state.financeLog.unshift({ week: state.week, season: state.season, text: `Satış: ${player.name} → ${buyerClub.short}`, amount: +fee });

      if (player.ovr >= 72 || fee >= 2.0 || buyerClub.id === state.userClubId || sellerClub.id === state.userClubId || this.isWatched(player.id, state)) {
        this.addNews(state, 'TRANSFER', `✅ ${buyerClub.name}, ${sellerClub.name} kulübünden ${player.name} (${player.ovr}) oyuncusunu ${fmtMoney(fee)} bedelle transfer etti.`, [player.id]);
      }
    },

    // Kiralama: Kulüp Karşı Teklif Destekli
    evaluateLoanOffer(buyerClub, sellerClub, player, loanFeeM, wageSharePct, state) {
      if (!this.isWindowOpen(state)) return { ok: false, flatReject: true, reason: FGM.L('winClosed') };
      if (this.isNegotiationLocked(player, state)) return { ok: false, flatReject: true, reason: `Bu oyuncuyla ${player.negotiateLockUntilWeek - state.week} hafta daha görüşemezsin!` };

      const w = player.wage || FGM.Rating.calcPeriodWage(player);
      const totalCost = +(loanFeeM + w * (wageSharePct / 100)).toFixed(2);
      if (buyerClub.budget < totalCost) return { ok: false, flatReject: true, reason: `Bütçe yetersiz! (Toplam: ${fmtMoney(totalCost)})` };

      const repCheck = this.checkPlayerAcceptance(buyerClub, sellerClub, player, state, true);
      if (!repCheck.ok) return { ok: false, flatReject: true, reason: repCheck.reason };

      const policy = this.getLoanPolicy(sellerClub, player, state, loanFeeM, wageSharePct, buyerClub);
      if (policy.flatReject || policy.chance <= 0) return { ok: false, flatReject: true, reason: policy.msg };

      if (Math.random() * 100 < policy.chance) {
        player.clubNegPending = null;
        return { ok: true, fee: +loanFeeM.toFixed(2), wagePct: wageSharePct };
      }

      const existing = this.getPendingClubNegotiation(player, 'LOAN', state);
      if (!existing && !policy.isStarterBlocked) {
        const pend = {
          mode: 'LOAN', week: state.week,
          counterFee: policy.counterFee, counterWagePct: policy.counterWagePct,
          reason: `${sellerClub.name} kiralama teklifini (%${policy.chance}) yetersiz buldu, karşı teklif sunuyor!`
        };
        player.clubNegPending = pend;
        return { ok: false, counter: true, ...pend };
      }

      player.clubNegPending = null;
      player.negotiateLockUntilWeek = state.week + 2;
      return { ok: false, locked: true, reason: `${sellerClub.name} kiralama görüşmesini reddetti! 2 hafta görüşülemez.` };
    },

    executeLoan(buyerClub, sellerClub, player, fee, state, wagePct = 100) {
      const w = player.wage || FGM.Rating.calcPeriodWage(player);
      const wageShare = +(w * (wagePct / 100)).toFixed(2);
      const totalCost = +(fee + wageShare).toFixed(2);

      buyerClub.budget = +(buyerClub.budget - totalCost).toFixed(2);
      sellerClub.budget = +(sellerClub.budget + totalCost).toFixed(2);
      sellerClub.roster = sellerClub.roster.filter(id => id !== player.id);
      sellerClub.lineup = (sellerClub.lineup || []).filter(id => id !== player.id);
      buyerClub.roster.push(player.id);
      player.loanFromClubId = sellerClub.id; player.loanWagePct = wagePct;
      player.clubId = buyerClub.id; player.listedFor = null;
      player.clubNegPending = null; player.clubNegAgreed = null;

      FGM.Rating.autoPickXI(sellerClub, state.players);
      if (buyerClub.id !== state.userClubId) FGM.Rating.autoPickXI(buyerClub, state.players);

      if (buyerClub.id === state.userClubId) state.financeLog.unshift({ week: state.week, season: state.season, text: `Kiralık (+, %${wagePct} Maaş): ${player.name}`, amount: -totalCost });
      else if (sellerClub.id === state.userClubId) state.financeLog.unshift({ week: state.week, season: state.season, text: `Kiralık Verildi (%${wagePct} Maaş): ${player.name} → ${buyerClub.short}`, amount: +totalCost });
      this.addNews(state, 'TRANSFER', `🤝 ${buyerClub.name}, ${sellerClub.name} takımından ${player.name} oyuncusunu (%${wagePct} maaş karşılığı) 1 sezonluğuna kiraladı.`, [player.id]);
    },

    evaluateSwapOffer(buyerClub, sellerClub, targetPlayer, swapPlayer, cashM, state) {
      if (!this.isWindowOpen(state)) return { ok: false, reason: FGM.L('winClosed') };
      if (buyerClub.budget < cashM) return { ok: false, reason: 'Nakit bütçe yetersiz!' };
      if (swapPlayer.loanFromClubId) return { ok: false, reason: 'Kiralık oyuncu takas edilemez!' };
      const repCheck = this.checkPlayerAcceptance(buyerClub, sellerClub, targetPlayer, state, false);
      if (!repCheck.ok) return repCheck;
      const ask = this.getAskingPrice(sellerClub, targetPlayer), swapVal = FGM.Rating.calcMarketValue(swapPlayer);
      if (swapVal + cashM < ask * 0.94) return { ok: false, reason: `Takas paketi (${fmtMoney(swapVal + cashM)}) yetersiz. Hedef: ~${fmtMoney(ask)}` };
      return { ok: true };
    },

    executeSwap(buyerClub, sellerClub, targetPlayer, swapPlayer, cashM, state) {
      buyerClub.budget = +(buyerClub.budget - cashM).toFixed(2);
      sellerClub.budget = +(sellerClub.budget + cashM).toFixed(2);
      sellerClub.roster = sellerClub.roster.filter(id => id !== targetPlayer.id);
      sellerClub.lineup = (sellerClub.lineup || []).filter(id => id !== targetPlayer.id);
      buyerClub.roster = buyerClub.roster.filter(id => id !== swapPlayer.id);
      buyerClub.lineup = (buyerClub.lineup || []).filter(id => id !== swapPlayer.id);
      buyerClub.roster.push(targetPlayer.id); sellerClub.roster.push(swapPlayer.id);
      targetPlayer.clubId = buyerClub.id; swapPlayer.clubId = sellerClub.id;
      targetPlayer.listedFor = null; swapPlayer.listedFor = null;
      targetPlayer.contractYears = Math.max(2, targetPlayer.contractYears || 2);
      FGM.Rating.autoPickXI(sellerClub, state.players);
      if (buyerClub.id === state.userClubId) {
        state.financeLog.unshift({ week: state.week, season: state.season, text: `Takas: ${swapPlayer.name} ↔ ${targetPlayer.name}`, amount: -cashM });
        this.addNews(state, 'TRANSFER', `🔄 ${buyerClub.name} ve ${sellerClub.name}, ${targetPlayer.name} ↔ ${swapPlayer.name} takası için anlaştı.`, [targetPlayer.id, swapPlayer.id]);
      }
    },

signFreeAgent(buyerClub, player, years, offeredWage, state) {
      if (this.isNegotiationLocked(player, state)) return { ok: false, flatReject: true, reason: `${player.name} ile ${player.negotiateLockUntilWeek - state.week} hafta daha görüşemezsin!` };
      const repCheck = this.checkPlayerAcceptance(buyerClub, null, player, state, false);
      if (!repCheck.ok) return { ok: false, flatReject: true, reason: repCheck.reason };
      const bonus = FGM.Rating.calcSigningBonus(player, 'FREE');
      if (buyerClub.budget < bonus) return { ok: false, flatReject: true, reason: `İmza parası (${fmtMoney(bonus)}) için bütçeniz yetersiz!` };

      const evalRes = FGM.Rating.calcContractAcceptanceChance(buyerClub, player, years, offeredWage, 'FREE');
      if (evalRes.flatReject) return { ok: false, flatReject: true, reason: evalRes.reasons[0] || 'Oyuncu reddetti.' };

      if (Math.random() * 100 < evalRes.chance) {
        player.negPending = null;
        buyerClub.budget = +(buyerClub.budget - bonus).toFixed(2);
        state.freeAgents = state.freeAgents.filter(id => id !== player.id);
        buyerClub.roster.push(player.id);
        player.clubId = buyerClub.id; player.contractYears = years; player.listedFor = null;
        player.wage = +offeredWage.toFixed(2); player.wageDemandMult = 1.0;
        if (buyerClub.id === state.userClubId) state.financeLog.unshift({ week: state.week, season: state.season, text: `Serbest İmza Parası (${years}y): ${player.name}`, amount: -bonus });
        this.addNews(state, 'TRANSFER', `✍️ Serbest oyuncu ${player.name} (${player.ovr}), ${buyerClub.name} ile ${years} yıllık sözleşme imzaladı.`, [player.id]);
        return { ok: true };
      }

      const existing = this.getPendingNegotiation(player, 'FREE', state);
      if (!existing) {
        const pend = { mode: 'FREE', week: state.week, counterYears: evalRes.counterYears, counterWage: evalRes.counterWage, reason: `${player.name} ilk teklifi (%${evalRes.chance}) beğenmedi ve karşı teklif sundu!` };
        player.negPending = pend; return { ok: false, counter: true, ...pend };
      }
      player.negPending = null; player.negotiateLockUntilWeek = state.week + 2;
      return { ok: false, locked: true, reason: `${player.name} 2. teklifini de reddetti! 2 hafta görüşülemez.` };
    },

    signBosmanPreContract(buyerClub, player, years, offeredWage, state) {
      if (!this.isBosmanEligible(player, state)) return { ok: false, flatReject: true, reason: 'Bosman kuralı geçerli değil.' };
      if (this.isNegotiationLocked(player, state)) return { ok: false, flatReject: true, reason: `${player.name} ile ${player.negotiateLockUntilWeek - state.week} hafta daha görüşemezsin!` };
      const sellerClub = state.clubs[player.clubId];
      const repCheck = this.checkPlayerAcceptance(buyerClub, sellerClub, player, state, false);
      if (!repCheck.ok) return { ok: false, flatReject: true, reason: repCheck.reason };
      const bonus = FGM.Rating.calcSigningBonus(player, 'BOSMAN');
      if (buyerClub.budget < bonus) return { ok: false, flatReject: true, reason: `Bosman imza parası (${fmtMoney(bonus)}) için bütçeniz yetersiz!` };

      const evalRes = FGM.Rating.calcContractAcceptanceChance(buyerClub, player, years, offeredWage, 'BOSMAN');
      if (evalRes.flatReject) return { ok: false, flatReject: true, reason: evalRes.reasons[0] || 'Bosman teklifi reddedildi.' };

      if (Math.random() * 100 < evalRes.chance) {
        player.negPending = null; player.preContractClubId = buyerClub.id;
        player.preContractYears = years; player.preContractWage = +offeredWage.toFixed(2);
        buyerClub.budget = +(buyerClub.budget - bonus).toFixed(2);
        if (buyerClub.id === state.userClubId) {
          state.financeLog.unshift({ week: state.week, season: state.season, text: `📜 Bosman İmza Parası: ${player.name}`, amount: -bonus });
          state.watchlist = state.watchlist || [];
          if (!state.watchlist.includes(player.id)) state.watchlist.push(player.id);
        }
        this.addNews(state, 'BOSMAN', `📜 Bosman: ${player.name} (${sellerClub?.short || '-'}), sezon sonu bedelsiz olarak ${buyerClub.name} ile imzalayacak!`, [player.id]);
        return { ok: true };
      }

      const existing = this.getPendingNegotiation(player, 'BOSMAN', state);
      if (!existing) {
        const pend = { mode: 'BOSMAN', week: state.week, counterYears: evalRes.counterYears, counterWage: evalRes.counterWage, reason: `${player.name} ilk Bosman teklifini (%${evalRes.chance}) beğenmedi ve karşı teklif sundu!` };
        player.negPending = pend; return { ok: false, counter: true, ...pend };
      }
      player.negPending = null; player.negotiateLockUntilWeek = state.week + 2;
      return { ok: false, locked: true, reason: `${player.name} 2. teklifi reddetti! 2 hafta görüşülemez.` };
    },

    attemptContractRenewal(club, player, addYears, offeredWage, state) {
      if (player.retiringEndOfSeason) return { ok: false, flatReject: true, reason: `${player.name} sezon sonu emekli olacağını açıkladı!` };
      if (player.wantsTransfer) return { ok: false, flatReject: true, reason: `${player.name} transfer olmak istiyor, yeni sözleşme imzalamayı kesinlikle reddediyor!` };
      if (this.isNegotiationLocked(player, state)) return { ok: false, flatReject: true, reason: `${player.name} ile ${player.negotiateLockUntilWeek - state.week} hafta daha görüşemezsin!` };

      const targetTotalYears = clamp((player.contractYears || 1) + addYears, 1, 6);
      const evalRes = FGM.Rating.calcContractAcceptanceChance(club, player, targetTotalYears, offeredWage, 'RENEW');
      if (evalRes.flatReject) {
        player.renewFailCount = (player.renewFailCount || 0) + 1;
        if (player.renewFailCount >= 4) {
          player.wantsTransfer = true; player.listedFor = 'SELL'; player.negPending = null;
          this.addNews(state, 'INTEREST', `🚪 ${player.name} (${club.short}) sözleşme görüşmelerinden sonuç alamadığı için transfer olmak istediğini açıkladı!`, [player.id]);
          return { ok: false, flatReject: true, reason: `${player.name} artık kulüpten ayrılmak ve transfer olmak istiyor!` };
        }
        return { ok: false, flatReject: true, reason: evalRes.reasons[0] || 'Teklif tamamen reddedildi.' };
      }

      if (Math.random() * 100 < evalRes.chance) {
        player.negPending = null; player.contractYears = targetTotalYears;
        player.wage = +offeredWage.toFixed(2); player.wageDemandMult = 1.0;
        player.preContractClubId = null; player.negotiateLockUntilWeek = 0; player.renewFailCount = 0;
		player.wantsRaise = false; player.raiseWeeks = 0;
        return { ok: true, chance: evalRes.chance, newYears: targetTotalYears };
      }

      player.renewFailCount = (player.renewFailCount || 0) + 1;
      if (player.renewFailCount >= 4) {
        player.negPending = null; player.wantsTransfer = true; player.listedFor = 'SELL';
        this.addNews(state, 'INTEREST', `🚪 ${player.name} (${club.short}) 4 kez anlaşamayınca transfer listesine konulmasını istedi!`, [player.id]);
        return { ok: false, locked: true, chance: evalRes.chance, reason: `${player.name} 4. teklifi de reddetti ve artık transfer olmak istiyor!` };
      }

      const existing = this.getPendingNegotiation(player, 'RENEW', state);
      if (!existing) {
        const desiredAdd = clamp(Math.max(1, evalRes.counterYears - (player.contractYears || 1)), 1, 5);
        const pend = { mode: 'RENEW', week: state.week, counterAddYears: desiredAdd, counterTotalYears: clamp((player.contractYears || 1) + desiredAdd, 1, 6), counterWage: evalRes.counterWage, chance: evalRes.chance, reason: `${player.name} ilk teklifi (%${evalRes.chance}) kabul etmedi, karşı teklif sunuyor!` };
        player.negPending = pend; return { ok: false, counter: true, ...pend };
      }
      player.negPending = null; player.negotiateLockUntilWeek = state.week + 1; // Kendi oyuncumuzda 1 hafta kilit
      return { ok: false, locked: true, chance: evalRes.chance, reason: `${player.name} teklifi reddetti! 1 hafta sonra tekrar görüşebilirsin. (${player.renewFailCount}/4)` };
    },

    generateIncomingOffers(state) {
      state.incomingOffers = state.incomingOffers || [];
      if (!this.isWindowOpen(state)) { state.incomingOffers = []; return; }

      const userClub = state.clubs[state.userClubId];
      if (!userClub || userClub.roster.length <= this.MIN_SQUAD) { state.incomingOffers = []; return; }

      state.incomingOffers = state.incomingOffers.filter(off => {
        const p = state.players[off.playerId], b = state.clubs[off.buyerClubId];
        if (!p || p.clubId !== userClub.id || p.loanFromClubId || !b) return false;
        const wCost = off.type === 'LOAN' ? ((p.wage || 0) * ((off.wagePct ?? 100) / 100)) : 0;
        return b.budget >= (off.amount + wCost);
      });

      const nextWeekOpen = this.isWindowOpen(Object.assign({}, state, { week: state.week + 1 }));
      if (!nextWeekOpen) return;

      const listed = userClub.roster.map(id => state.players[id]).filter(p =>
        p && (p.listedFor || p.wantsTransfer) && !p.loanFromClubId && !p.retiringEndOfSeason && !state.incomingOffers.some(o => o.playerId === p.id)
      );

      listed.forEach(target => {
        if (state.incomingOffers.length >= 5 || Math.random() > 0.82) return;
        const isLoan = target.listedFor === 'LOAN' && !target.wantsTransfer, val = FGM.Rating.calcMarketValue(target), w = target.wage || FGM.Rating.calcPeriodWage(target);
        let offerAmt = 0, wagePct = 100;
        if (isLoan) {
          const zeroFee = Math.random() < 0.45;
          offerAmt = zeroFee ? 0 : +(val * (0.08 + Math.random() * 0.08)).toFixed(2);
          wagePct = zeroFee ? [80, 90, 100][Math.floor(Math.random() * 3)] : [50, 75, 100][Math.floor(Math.random() * 3)];
        } else {
          offerAmt = +(val * (0.88 + Math.random() * 0.22)).toFixed(2);
        }
        const totalNeed = +(offerAmt + (isLoan ? w * (wagePct / 100) : 0)).toFixed(2);
        const buyer = this.findRealisticBuyer(target, userClub, isLoan, totalNeed, state);
        if (!buyer) return;
        state.incomingOffers.push({ id: uid('off'), type: isLoan ? 'LOAN' : 'BUY', buyerClubId: buyer.id, playerId: target.id, amount: offerAmt, wagePct });
        const desc = isLoan ? `Kiralık: ${offerAmt > 0 ? fmtMoney(offerAmt) : 'Bedelsiz'} + %${wagePct} Maaş` : `Bonservis: ${fmtMoney(offerAmt)}`;
        this.addNews(state, 'INTEREST', `📩 ${buyer.name}, listedeki oyuncun ${target.name} için teklif sundu (${desc})!`);
        FGM.Utils.showToast(`📩 Listedeki Oyuncuya Teklif`, `${buyer.short} → ${target.name} (${desc})`);
      });

      if (state.incomingOffers.length >= 3 || Math.random() > (userClub.budget < 0 ? 0.80 : 0.52)) return;

      const sellable = userClub.roster.map(id => state.players[id]).filter(p => p && !p.listedFor && !p.wantsTransfer && !p.loanFromClubId && !p.retiringEndOfSeason && !state.incomingOffers.some(o => o.playerId === p.id));

      const target = sellable[Math.floor(Math.random() * sellable.length)], val = FGM.Rating.calcMarketValue(target), w = target.wage || FGM.Rating.calcPeriodWage(target);
      const isLoan = target.age <= 22 && !(userClub.lineup || []).includes(target.id) && Math.random() < 0.35;
      const wagePct = isLoan ? [60, 80, 100][Math.floor(Math.random() * 3)] : 100;
      const offerAmt = isLoan ? (Math.random() < 0.4 ? 0 : +(val * (0.10 + Math.random() * 0.06)).toFixed(2)) : +(val * (0.94 + Math.random() * 0.24)).toFixed(2);
      const totalNeed = +(offerAmt + (isLoan ? w * (wagePct / 100) : 0)).toFixed(2);
      const buyer = this.findRealisticBuyer(target, userClub, isLoan, totalNeed, state);
      if (!buyer) return;

      state.incomingOffers.push({ id: uid('off'), type: isLoan ? 'LOAN' : 'BUY', buyerClubId: buyer.id, playerId: target.id, amount: offerAmt, wagePct });
      target.wageDemandMult = clamp(+((target.wageDemandMult || 1.0) + 0.12).toFixed(2), 0.85, 1.45);
      const desc = isLoan ? `Kiralık: ${offerAmt > 0 ? fmtMoney(offerAmt) : 'Bedelsiz'} + %${wagePct} Maaş` : fmtMoney(offerAmt);
      this.addNews(state, 'INTEREST', `🔥 ${buyer.name}, senin oyuncun ${target.name} için teklif etti (${desc})!`);
      FGM.Utils.showToast(`📩 Teklif: ${buyer.short}`, `${target.name} (${desc})`);
    },

    respondIncomingOffer(offerId, accept, state) {
      state.incomingOffers = state.incomingOffers || [];
      const idx = state.incomingOffers.findIndex(o => o.id === offerId);
      if (idx === -1) return { ok: false, reason: 'Teklif bulunamadı.' };
      const off = state.incomingOffers[idx]; state.incomingOffers.splice(idx, 1);
      if (!accept) return { ok: true, rejected: true };

      const userClub = state.clubs[state.userClubId], buyer = state.clubs[off.buyerClubId], p = state.players[off.playerId];
      if (!p || p.clubId !== userClub.id || userClub.roster.length <= this.MIN_SQUAD) return { ok: false, reason: `Minimum ${this.MIN_SQUAD} oyuncu kuralı.` };

      if (off.type === 'LOAN') this.executeLoan(buyer, userClub, p, off.amount, state, off.wagePct ?? 100);
      else this.executeBuy(buyer, userClub, p, off.amount, state, 3, p.wage);
      return { ok: true, accepted: true, buyerName: buyer.name, playerName: p.name, amount: off.amount, wagePct: off.wagePct ?? 100, isLoan: off.type === 'LOAN' };
    },

    analyzeClubTransferNeed(club, playersMap) {
      const squad = FGM.Rating.getClubPlayers(club, playersMap), counts = { KL: 0, DEF: 0, OS: 0, FV: 0 };
      squad.forEach(p => { if (counts[p.pos] !== undefined) counts[p.pos]++; });
      if (counts.KL < 2) return { needType: 'DEPTH', pos: 'KL', minOvr: 56 };
      if (counts.DEF < 6) return { needType: 'DEPTH', pos: 'DEF', minOvr: 58 };
      if (counts.OS < 6) return { needType: 'DEPTH', pos: 'OS', minOvr: 58 };
      if (counts.FV < 3) return { needType: 'DEPTH', pos: 'FV', minOvr: 58 };
      if (club.budget >= 3.5 && squad.length < 25 && Math.random() < 0.30) {
        return { needType: 'WONDERKID', pos: ['DEF', 'OS', 'FV'][Math.floor(Math.random() * 3)], maxAge: 21, minOvr: Math.max(63, (club.reputation || 70) - 10) };
      }
      let weakestPos = 'FV', weakestOvr = 99;
      (club.lineup || []).forEach((pid, idx) => {
        const p = playersMap[pid], slotPos = FGM.Rating.FORMATION_442[idx];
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
        const bosmanPool = Object.values(state.players).filter(p => this.isBosmanEligible(p, state));
        for (let k = 0; k < 2; k++) {
          if (clubs.length && bosmanPool.length && Math.random() < 0.6) {
            const tp = bosmanPool[Math.floor(Math.random() * bosmanPool.length)];
            const aiBuyers = clubs.filter(c => c.id !== state.userClubId && c.id !== tp.clubId && !tp.preContractClubId);
            const buyer = aiBuyers[Math.floor(Math.random() * aiBuyers.length)], seller = state.clubs[tp.clubId];
            const bosmanBonus = FGM.Rating.calcSigningBonus(tp, 'BOSMAN');
            if (buyer && seller && buyer.budget >= bosmanBonus && this.checkPlayerAcceptance(buyer, seller, tp, state, false).ok) {
              buyer.budget = +(buyer.budget - bosmanBonus).toFixed(2);
              const prefY = FGM.Rating.getContractPreference(tp).idealYears;
              if (tp.clubId === state.userClubId) {
                tp.wageDemandMult = clamp(+((tp.wageDemandMult || 1.0) + 0.14).toFixed(2), 0.85, 1.45);
                if (Math.random() < 0.50) {
                  tp.preContractClubId = buyer.id; tp.preContractYears = prefY; tp.preContractWage = tp.wage;
                  this.addNews(state, 'BOSMAN', `⚠️ ${buyer.name}, sözleşmesi biten oyuncun ${tp.name} ile ön-sözleşme imzaladı!`, [tp.id]);
                  FGM.Utils.showToast('⚠️ Bosman Kaybı!', `${tp.name} sezon sonu ${buyer.name} takımına gidiyor!`);
                } else this.addNews(state, 'INTEREST', `👀 ${buyer.name}, sözleşmesi bitmek üzere olan ${tp.name} ile ilgileniyor!`, [tp.id]);
              } else {
                tp.preContractClubId = buyer.id; tp.preContractYears = prefY; tp.preContractWage = tp.wage;
                this.addNews(state, 'BOSMAN', `📜 Bosman: ${tp.name} (${seller.short}), sezon sonu ${buyer.name} kulübüne katılacak.`, [tp.id]);
              }
            }
          }
        }
      }

      if (!this.isWindowOpen(state)) { state.incomingOffers = []; return; }
      this.generateIncomingOffers(state);

      const clubs = Object.values(state.clubs).filter(c => c.id !== state.userClubId && !c.isTempEuro);
      if (clubs.length < 2) return;
      const allMarket = Object.values(state.players).filter(p => p.clubId && p.clubId !== state.userClubId && !p.loanFromClubId && !p.retiringEndOfSeason && !state.clubs[p.clubId]?.isTempEuro);

      for (let i = 0; i < 20; i++) {
        const buyer = clubs[Math.floor(Math.random() * clubs.length)];
        if (buyer.roster.length >= 27 || buyer.budget < 0.25) continue;
        const need = this.analyzeClubTransferNeed(buyer, state.players);
        const candidates = allMarket.filter(p => {
          if (p.clubId === buyer.id || p.pos !== need.pos) return false;
          const sc = state.clubs[p.clubId];
          if (!sc || sc.roster.length <= this.MIN_SQUAD) return false;
          if (need.maxAge && p.age > need.maxAge) return false;
          if (p.ovr < need.minOvr) return false;
          if (need.needType === 'DEPTH' && p.ovr > (buyer.reputation || 70)) return false;
          return true;
        });
        if (!candidates.length) continue;
        const target = candidates[Math.floor(Math.random() * Math.min(candidates.length, 15))];
        const seller = state.clubs[target.clubId];
        if (!seller || seller.roster.length <= this.MIN_SQUAD) continue;

        if (buyer.budget < 2.2 && this.isLoanListed(seller, target, state)) {
          const w = target.wage || FGM.Rating.calcPeriodWage(target);
          const pol0 = this.getLoanPolicy(seller, target, state, 0, 100, buyer);
          const loanFee = pol0.requiresFee ? +(FGM.Rating.calcMarketValue(target) * 0.14).toFixed(2) : 0;
          const polFinal = loanFee > 0 ? this.getLoanPolicy(seller, target, state, loanFee, 100, buyer) : pol0;
          if (polFinal.chance >= 45 && buyer.budget >= loanFee + w && this.checkPlayerAcceptance(buyer, seller, target, state, true).ok) {
            this.executeLoan(buyer, seller, target, loanFee, state, 100); continue;
          }
        }
        const ask = this.getAskingPrice(seller, target);
        if (buyer.budget >= ask && this.checkPlayerAcceptance(buyer, seller, target, state, false).ok) {
          this.executeBuy(buyer, seller, target, ask, state, FGM.Rating.getContractPreference(target).idealYears, target.wage);
        }
      }

      if (state.freeAgents.length && Math.random() < 0.65) {
        const buyer = clubs[Math.floor(Math.random() * clubs.length)];
        if (buyer.roster.length < 25 && buyer.budget >= 0.4) {
          const fa = state.players[state.freeAgents[Math.floor(Math.random() * state.freeAgents.length)]];
          if (fa && this.checkPlayerAcceptance(buyer, null, fa, state, false).ok) {
            state.freeAgents = state.freeAgents.filter(id => id !== fa.id);
            buyer.roster.push(fa.id); fa.clubId = buyer.id;
            fa.contractYears = FGM.Rating.getContractPreference(fa).idealYears;
            FGM.Rating.autoPickXI(buyer, state.players);
            this.addNews(state, 'TRANSFER', `✍️ ${buyer.name}, serbest oyuncu ${fa.name} (${fa.ovr}) ile sözleşme imzaladı.`, [fa.id]);
          }
        }
      }
    }
  };
})(window.FGM);