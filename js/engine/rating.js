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

    parsePosParts(posStr) {
      const raw = String(posStr || 'OS').toUpperCase().trim();
      if (raw.includes('/')) {
        const parts = raw.split('/').map(s => s.trim()).filter(Boolean);
        return { primary: parts[0] || 'OS', secondary: parts[1] || null };
      }
      return { primary: raw, secondary: null };
    },
	
	getRoleLabel(status, shortForm = false) {
      const s = clamp(Number(status) || 0, 0, 7);
      const prefix = shortForm ? 'roleShort' : 'role';
      const txt = FGM.L ? FGM.L(`${prefix}${s}`) : '';
      if (txt && txt !== `${prefix}${s}`) return txt;
      const fallback = {
        0: 'Belirtilmemiş',
        1: 'Vazgeçilmez (Kilit Oyuncu)',
        2: 'As Takım Oyuncusu',
        3: 'Rotasyon',
        4: 'Yedek',
        5: 'Gelecek Vadeden Genç',
        6: 'İyi Genç Oyuncu',
        7: 'Kulüpte İstenmiyor (Gereksiz)'
      };
      return fallback[s] || fallback[0];
    },

    getPositionPenalty(playerPosOrObj, slotPos) {
      if (!slotPos) return 0;
      const isObj = (playerPosOrObj && typeof playerPosOrObj === 'object');
      const posStr = isObj ? playerPosOrObj.pos : playerPosOrObj;
      const rawSecPen = (isObj && playerPosOrObj.secPen !== undefined && playerPosOrObj.secPen !== null)
        ? Math.abs(Number(playerPosOrObj.secPen))
        : null;

      const { primary: p1, secondary: p2 } = this.parsePosParts(posStr);

      if (p1 === slotPos) return 0;

      // İkincil mevki eşleşmesi (Örn: DEF/OS oyuncusu OS slotunda)
      if (p2 && p2 === slotPos) {
        if (rawSecPen !== null && !Number.isNaN(rawSecPen)) {
          return clamp(rawSecPen, 0, 8);
        }
        return 4;
      }

      if (p1 === 'KL' || slotPos === 'KL') return 28;
      if ((p1 === 'DEF' && slotPos === 'FV') || (p1 === 'FV' && slotPos === 'DEF')) return 14;

      // Tek mevkili veya ikincil mevkisi uyuşmayan komşu mevki cezası
      return 8;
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
      const pen = this.getPositionPenalty(player, slotPos);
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
        return +Math.max(0.025, player.baseMarketVal * ovrMult * ageDecay * perfMult * trophyMult).toFixed(3);
      }

      const base = Math.pow(Math.max(1, player.ovr - 53) / 10, 3.10) * 0.58;
      let ageMult = 1.0;
      if (player.age <= 21) ageMult = 1.28;
      else if (player.age <= 26) ageMult = 1.15;
      else if (player.age >= 33) ageMult = 0.35;
      else if (player.age >= 30) ageMult = 0.62;
      const potGap = Math.max(0, (player.pot || player.peakOvr || player.ovr) - player.ovr);
      const potMult = player.age <= 22 ? (1 + Math.min(0.45, potGap * 0.03)) : 1.0;

      return +Math.max(0.025, base * ageMult * potMult * perfMult * trophyMult).toFixed(3);
    },

        calcPeriodWage(player, club = null) {
      const ovr = Number(player.ovr) || 50;

      // 1. OVR Bazlı 6 Aylık Dönem Maaşı (M€ cinsinden)
      let base = 0.002;
      if (ovr >= 85) {
        // 85 OVR: ~1.10 M€, 89 OVR: ~1.85 M€ (Haftalık ~42k - 71k karşılığı)
        base = 1.10 + Math.pow(ovr - 85, 1.35) * 0.115;
      } else if (ovr >= 80) {
        // 80 OVR: ~0.52 M€, 84 OVR: ~0.96 M€ (Haftalık ~20k - 37k)
        base = 0.52 + (ovr - 80) * 0.11;
      } else if (ovr >= 75) {
        // 75 OVR: ~0.23 M€, 79 OVR: ~0.44 M€ (Haftalık ~9k - 17k)
        base = 0.23 + (ovr - 75) * 0.052;
      } else if (ovr >= 70) {
        // 70 OVR: ~0.10 M€, 74 OVR: ~0.20 M€ (Haftalık ~4k - 7.6k)
        base = 0.10 + (ovr - 70) * 0.024;
      } else if (ovr >= 65) {
        // 65 OVR: ~0.04 M€, 69 OVR: ~0.09 M€ (Haftalık ~1.6k - 3.4k)
        base = 0.04 + (ovr - 65) * 0.012;
      } else if (ovr >= 60) {
        // 60 OVR: ~0.010 M€ (10.000 €), 64 OVR: ~0.032 M€ (32.000 €)
        base = 0.010 + (ovr - 60) * 0.0055;
      } else if (ovr >= 50) {
        // 50 OVR: ~0.003 M€ (3.000 €), 59 OVR: ~0.009 M€ (9.000 €)
        base = 0.003 + (ovr - 50) * 0.00065;
      } else {
        // 50 OVR altı (4. Lig): 0.002 M€ (2.000 €)
        base = 0.002;
      }

      // 2. Mevki Çarpanı (Forvet en yüksek, Kaleci en düşük)
      const primPos = this.parsePosParts(player.pos).primary;
      let posMult = 1.0;
      if (primPos === 'FV') posMult = 1.22;
      else if (primPos === 'OS') posMult = 1.05;
      else if (primPos === 'DEF') posMult = 0.90;
      else if (primPos === 'KL') posMult = 0.80;

      // 3. Kulüp Bütçesi ve İtibarı Çarpanı (Zengin kulüp aynı OVR'a daha çok öder)
      const st = (FGM.Career && FGM.Career.state) || null;
      const targetClub = club || (st && player.clubId ? st.clubs[player.clubId] : null);
      let budgetMult = 0.85; // Serbest oyuncular için varsayılan
      if (targetClub) {
        const bud = clamp(Number(targetClub.budget) || 3, 0.5, 40);
        const rep = clamp(Number(targetClub.reputation) || 60, 40, 95);
        budgetMult = 0.65 + (bud / 40) * 0.45 + ((rep - 40) / 55) * 0.25;
      }

      // 4. Yaş Çarpanı
      const age = Number(player.age) || 25;
      let ageMult = 1.0;
      if (age <= 20) ageMult = 0.75;
      else if (age <= 22) ageMult = 0.90;
      else if (age >= 33) ageMult = 0.85;

      // Alt liglerde 1.000 € (0.001 M€) hassasiyeti için 3 ondalık basamak
      return +Math.max(0.002, base * posMult * budgetMult * ageMult).toFixed(3);
    },

	
    getExpectedSquadRole(player, buyerClub = null, mode = 'RENEW') {
      const st = (FGM.Career && FGM.Career.state) || null;
      const sellerClub = (st && player.clubId) ? st.clubs[player.clubId] : null;
      const buyerRep = buyerClub ? (buyerClub.reputation || 65) : 65;
      const sellerRep = sellerClub ? (sellerClub.reputation || 65) : (player.rep || player.ovr);

      const g = Math.max(player.seasonGoals || 0, player.prevSeasonGoals || 0);
      const a = Math.max(player.seasonAssists || 0, player.prevSeasonAssists || 0);
      const apps = Math.max(player.seasonApps || 0, player.prevSeasonApps || 0);
      const isHighPerformer = apps >= 18 || g >= 10 || a >= 8;

      const targetClub = buyerClub || sellerClub;
      const primPos = this.parsePosParts(player.pos).primary;
      const slotCap = primPos === 'KL' ? 1 : (primPos === 'FV' ? 2 : 4);

      // Takımın kendi iç OVR ortalamasını hesapla (82+ sabit rakam yerine takımın kendi ölçeği)
      let squadAvgOvr = buyerRep;
      let posRank = 1;
      if (targetClub && st && st.players) {
        const squadAll = this.getClubPlayers(targetClub, st.players);
        if (squadAll.length) {
          squadAvgOvr = squadAll.reduce((sum, x) => sum + (x.ovr || 50), 0) / squadAll.length;
        }
        // Önündeki bonservisli oyuncular 1.0, kiralık oyuncular geçici olduğu için 0.5 ağırlıkla sayılır
        const aheadWeight = squadAll
          .filter(x => x.id !== player.id && this.parsePosParts(x.pos).primary === primPos && (x.ovr || 50) > (player.ovr || 50))
          .reduce((sum, x) => sum + (x.loanFromClubId ? 0.5 : 1.0), 0);
        posRank = 1 + aheadWeight;
      }

      const isClubStarLevel = (player.ovr || 50) >= Math.max(squadAvgOvr + 3, buyerRep + 1);

      // Takım içi OVR dengesine göre doğal rol seviyesi
      let naturalRole = 4;
      if (posRank <= Math.max(1, Math.floor(slotCap / 2)) && isClubStarLevel) {
        naturalRole = 1; // Takımın kendi seviyesine göre gerçek Kilit Oyuncu
      } else if (posRank <= slotCap) {
        naturalRole = 2; // As Takım Oyuncusu
      } else if (posRank <= slotCap + 2) {
        naturalRole = 3; // Rotasyon
      } else {
        naturalRole = 4; // Yedek
      }

      let curStatus = Number(player.status) || 0;
      if (curStatus === 0 || curStatus === 7) {
        if (player.age <= 21 && (player.pot || player.ovr) >= squadAvgOvr + 6 && posRank > slotCap) return 5;
        return naturalRole;
      }

      if (mode === 'RENEW') {
        const inXI = !!(targetClub && (targetClub.lineup || []).includes(player.id));

        // 1. Önünde kendi mevkisinde daha iyi oyuncular varsa ve oynamıyorsa eski Kilit/As statüsünde diretmez
        if (posRank > slotCap + 2.5) {
          return apps >= 16 ? 3 : 4;
        }
        if (posRank > slotCap + 0.8 && !inXI && apps < 14) {
          return Math.max(3, naturalRole);
        }

        // 2. Düzenli ilk 11 oynayan veya yüksek katkı veren oyuncu rol yükseltmesi ister
        if (inXI || apps >= 20 || isHighPerformer) {
          if (naturalRole === 1 && (isClubStarLevel || g >= 12 || a >= 9)) return 1;
          if (curStatus >= 3) return 2;
          if (curStatus === 2 && naturalRole === 1 && isClubStarLevel) return 1;
        }

        // 3. Eski statü ile mevcut kadro gerçekliği arasında yumuşak geçiş
        if (curStatus === 1) {
          if (posRank <= Math.max(1, Math.floor(slotCap / 2)) && (inXI || isHighPerformer || isClubStarLevel)) return 1;
          if (posRank <= slotCap) return 2;
          return 3;
        }
        if (curStatus === 2) {
          if (posRank > slotCap && !inXI && apps < 15) return 3;
          return 2;
        }
        return clamp(Math.round((curStatus + naturalRole) / 2), 1, 4);
      }

      // Transfer / Bosman görüşmesi
      if (player.age <= 21 && (player.pot || player.ovr) >= squadAvgOvr + 6 && posRank > slotCap) return 5;
      const repDiff = buyerRep - sellerRep;
      if (repDiff >= 8) {
        return clamp(Math.max(naturalRole, curStatus === 1 ? 2 : curStatus), 1, 4);
      }
      return naturalRole;
    },
	
        getExpectedWage(player, mode = 'RENEW', buyerClub = null, offeredStatus = null) {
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

      // Son 12 ayına giren (contractYears <= 1) 82+ Kilit Oyuncu ilk 11 oynuyor ve iyi istatistikleri varsa ekstra maaş ister
      let starLastYearMult = 1.0;
      if (mode === 'RENEW' && (player.contractYears || 1) <= 1 && (Number(player.status) === 1) && player.ovr >= 82) {
        const st = (FGM.Career && FGM.Career.state) || null;
        const club = buyerClub || (st && player.clubId ? st.clubs[player.clubId] : null);
        const inXI = !!(club && (club.lineup || []).includes(player.id));
        const prevG = player.prevSeasonGoals || 0, prevA = player.prevSeasonAssists || 0, prevApps = player.prevSeasonApps || 0;
        const goodStats = (prevApps >= 18 || (player.seasonApps || 0) >= 12 || (g + prevG) >= 10 || (a + prevA) >= 7 || cs >= 8);
        if (inXI && goodStats) {
          starLastYearMult = 1.28 + Math.min(0.14, ((g + prevG) * 0.006 + (a + prevA) * 0.008));
        }
      }

      let roleWageMult = 1.0;
      if (offeredStatus !== null && offeredStatus !== undefined && Number(offeredStatus) > 0) {
        const expRole = this.getExpectedSquadRole(player, buyerClub, mode);
        const effOffered = (Number(offeredStatus) === 5 || Number(offeredStatus) === 6) ? 3 : Number(offeredStatus);
        const effExpected = (expRole === 5 || expRole === 6) ? 3 : expRole;
        const roleDiff = effOffered - effExpected; // Pozitif = beklediğinden düşük rol (daha çok maaş ister)
        if (roleDiff > 0) {
          roleWageMult = 1.0 + Math.min(0.65, roleDiff * 0.22);
        } else if (roleDiff < 0) {
          // Beklentisinden yüksek rol verildiyse maaş talebi biraz yumuşar
          roleWageMult = Math.max(0.88, 1.0 + roleDiff * 0.05);
        }
      }

      return +Math.max(0.002, base * (player.wageDemandMult || 1.0) * perfMult * trophyMult * modeMult * starLastYearMult * roleWageMult).toFixed(3);
    },

    calcSigningBonus(player, mode = 'FREE') {
      const val = this.calcMarketValue(player);
      if (mode === 'BOSMAN') return +Math.max(0.015, val * 0.20).toFixed(3);
      if (mode === 'FREE') return +Math.max(0.01, val * 0.10).toFixed(3);
      return 0;
    },

    calcWindowSponsorIncome(club) {
      const rep = clamp(club.reputation || 65, 40, 96);
      const lg = FGM.Registry && FGM.Registry.getLeague ? FGM.Registry.getLeague(club.leagueId) : null;
      const tier = lg ? lg.tier : 1;
      const tierMult = tier === 1 ? 1.0 : (tier === 2 ? 0.35 : (tier === 3 ? 0.18 : 0.10));
      const base = Math.max(0.35, Math.pow(Math.max(1, rep - 40) / 10, 2.05) * 0.24);
      return +Math.max(0.04, base * tierMult).toFixed(3);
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
      let baseRep = club.reputation || 65;
      if (league && league.tier > 1) {
        baseRep = baseRep - (league.tier - 1) * 7 - 2;
      } else {
        let rank = 10;
        if (st && FGM.EuroCups && FGM.EuroCups.getCountryRank && club.countryId) {
          rank = FGM.EuroCups.getCountryRank(club.countryId, st);
        } else {
          const c = FGM.Registry.countries[club.countryId];
          if (c && c.uefaRank) rank = c.uefaRank;
        }
        const bonus = rank <= 5 ? 3 : (rank <= 10 ? -3 : -5);
        baseRep += bonus;
      }
      const mgr = FGM.ManagerAI?.getClubManager?.(club, st);
      if (!mgr) return baseRep;
      const mgrRep = Math.max(mgr.homeRep || 30, mgr.globalRep || 10);
      return Math.round(baseRep * 0.85 + mgrRep * 0.15);
    },


        calcContractAcceptanceChance(club, player, targetTotalYears, offeredWage, mode = 'RENEW', offeredBonus = null, offeredStatus = null) {
      const reasons = [];
      if (player.retiringEndOfSeason) {
        return { chance: 0, flatReject: true, reasons: [FGM.L('errRetiringPlayer')] };
      }

      const st = (FGM.Career && FGM.Career.state) || null;
      const effRep = this.getEffectiveClubRep(club, st);
      const buyerRank = (st && FGM.EuroCups && FGM.EuroCups.getCountryRank && club.countryId)
        ? FGM.EuroCups.getCountryRank(club.countryId, st) : 10;

      const expectedRole = this.getExpectedSquadRole(player, club, mode);
      const chosenRole = (offeredStatus !== null && offeredStatus !== undefined && Number(offeredStatus) > 0)
        ? Number(offeredStatus)
        : expectedRole;

      const expectedWage = this.getExpectedWage(player, mode, club, chosenRole);
      const wageRatio = offeredWage / expectedWage;

      if (wageRatio < 0.45) {
        return { chance: 0, flatReject: true, reasons: [FGM.L('errWageTooLow')], expectedRole };
      }

      let chance = 64;
	  if (player.negPatiencePenalty) chance -= player.negPatiencePenalty;
      if (mode === 'BOSMAN') chance -= 8;

      // Kadro Rolü (Status) Etkisi
      // Kadro Rolü (Status) Etkisi — Keskin %0 kilitleri yerine yumuşak rol-maaş dengesi
      if (chosenRole === 7) {
        return { chance: 0, flatReject: true, reasons: [FGM.L('rolePenaltyLow')], expectedRole };
      }
      const normChosen = (chosenRole === 5 || chosenRole === 6) ? (player.age <= 22 ? 2.5 : 3.5) : chosenRole;
      const normExp = (expectedRole === 5 || expectedRole === 6) ? (player.age <= 22 ? 2.5 : 3.5) : expectedRole;
      const roleGap = normChosen - normExp; // Negatif = daha yüksek rol teklifi, Pozitif = daha düşük rol teklifi

      const rawCurStatus = Number(player.status) || 0;
      const normCur = rawCurStatus > 0
        ? ((rawCurStatus === 5 || rawCurStatus === 6) ? (player.age <= 22 ? 2.5 : 3.5) : rawCurStatus)
        : normExp;
      const currentUpgradeGap = (mode !== 'RENEW') ? (normCur - normChosen) : 0;

      if (roleGap < -0.2 || currentUpgradeGap > 0.2) {
        const expBonus = roleGap < -0.2 ? Math.abs(roleGap) * 14 : 0;
        const curUpgradeBonus = currentUpgradeGap > 0.2 ? currentUpgradeGap * 14 : 0;
        chance += Math.min(34, Math.max(expBonus, curUpgradeBonus));
      } else if (roleGap > 0.2) {
        // Sadece takımın mutlak Kilit Oyuncusu (1) bir anda Yedek (4) yapılırsa (3 kademe düşüş) reddeder; 1-2 kademe düşüşler maaşla telafi edilebilir
        if (expectedRole === 1 && chosenRole >= 4) {
          return { chance: 0, flatReject: true, reasons: [FGM.L('rolePenaltyLow')], expectedRole };
        }
        chance -= roleGap * 14;
        reasons.push(FGM.L('rolePenaltyLow'));
      }

      if (wageRatio >= 1.0) {
        chance += 8 + Math.min(34, (wageRatio - 1.0) * 68);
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
      const age = Number(player.age) || 25;

      let flatReject = false;
      if (mode === 'FREE' || mode === 'BOSMAN') {
        const isBos = mode === 'BOSMAN';
        const buyerLg = FGM.Registry && FGM.Registry.getLeague ? FGM.Registry.getLeague(club.leagueId) : null;
        const sellerLg = (sellerClub && FGM.Registry && FGM.Registry.getLeague) ? FGM.Registry.getLeague(sellerClub.leagueId) : null;
        const bTier = buyerLg ? buyerLg.tier : 1;
        const sTier = sellerLg ? sellerLg.tier : 1;

        if (bTier >= 3 && st && FGM.Career && FGM.Career.getNationIdsByCountryCode) {
          const domNats = FGM.Career.getNationIdsByCountryCode(club.countryId);
          const pNat = Number(player.nat) || 0;
          if (domNats.length > 0 && pNat > 0 && !domNats.includes(pNat)) {
            return { chance: 0, flatReject: true, reasons: [FGM.L('errForeignTierBan')], expectedRole };
          }
        }

        // Mevcut kulübündeki rolünden daha iyi bir rol vaat ediliyorsa prestij toleransı genişler
        const roleMarginBonus = currentUpgradeGap > 0.2 ? Math.min(6, Math.round(currentUpgradeGap * 2.5)) : 0;
        const freeDiscountBonus = (!isBos && (player.freeSeasons || 0) >= 1) ? 5 : 0;
		const margin = (isBos ? (pPrestige >= 85 ? 6 : 12) : (pPrestige >= 85 ? 7 : 12)) + roleMarginBonus + freeDiscountBonus;

        const sameTierLocalOk = isBos && isDomestic && bTier === sTier && player.ovr <= 65 && (Number(player.status) || 0) !== 1;
        const veteranElevatorOk = isBos && isDomestic && age >= 30 && sTier === bTier - 1 && (Number(player.status) || 0) >= 3 && player.ovr <= 74;
        const domesticAltLigOk = isDomestic ? (player.ovr <= 68 && player.ovr <= (club.reputation || 45) + 7) : (!isBos && player.ovr <= 66 && player.ovr <= (club.reputation || 45) + 6);

        if (!sameTierLocalOk && !veteranElevatorOk && !domesticAltLigOk && (effRep < pPrestige - margin || (player.ovr >= 85 && (player.worldRep || 60) >= 75 && buyerRank > 5 && (club.reputation || 65) < 87))) {
          flatReject = true; chance = 0;
          reasons.push(FGM.L('reasonRepTooLow'));
        }
      } else if (mode === 'RENEW') {
        // Kadro ortalamasına göre oyuncunun takımın çok üstünde olup olmadığını ölç (Alt lig itibar sapmasını önler)
        const squad = st ? this.getClubPlayers(club, st.players) : [];
        const avgSquadOvr = squad.length
          ? squad.reduce((s, p) => s + (p.ovr || 50), 0) / squad.length
          : (player.ovr || 50);
        const squadGap = (player.ovr || 50) - avgSquadOvr;
        const clubRep = club.reputation || 50;

        // 31+ yaş oyuncular büyük kulüp macerası aramaz, iyi maaşla kalmaya odaklanır
        if (age >= 33) {
          chance += 14;
        } else if (age >= 30) {
          chance += 8;
        }

        // Sadece 30 yaş altı ve takım ortalamasının belirgin şekilde üstündeki oyuncular "daha büyük kulüp" ister
        if (age <= 28) {
          const isOverqualified = clubRep < 62
            ? (player.ovr >= 66 && squadGap > 9)
            : ((pPrestige - effRep) > 12 && squadGap > 6);
          if (isOverqualified) {
            const excess = clubRep < 62 ? (squadGap - 9) : Math.min(10, (pPrestige - effRep) - 12);
            chance -= excess * 3.2;
            reasons.push(FGM.L('reasonWantsBiggerClub'));
          }
        } else if (age <= 30) {
          const isOverqualified = clubRep < 62
            ? (player.ovr >= 70 && squadGap > 13)
            : ((pPrestige - effRep) > 16 && squadGap > 10);
          if (isOverqualified) {
            const excess = clubRep < 62 ? (squadGap - 13) : Math.min(8, (pPrestige - effRep) - 16);
            chance -= excess * 2.5;
            reasons.push(FGM.L('reasonWantsBiggerClub'));
          }
        }
      }

            // Hiçbir itiraz/uyarı yoksa (reasons.length === 0) ve maaş, süre, rol, imza parası tamamsa %100 kabul etsin
      const bonusOk = (mode !== 'FREE' && mode !== 'BOSMAN') || ((offeredBonus !== null ? offeredBonus : expectedBonus) >= expectedBonus * 0.99);
      if (!flatReject && reasons.length === 0 && bonusOk && roleGap <= 0.2 && targetTotalYears >= pref.minYears && targetTotalYears <= pref.maxYears && wageRatio >= 0.995) {
        chance = 100;
      }

      const counterYears = clamp(
        targetTotalYears < pref.minYears ? pref.minYears : (targetTotalYears > pref.maxYears ? pref.maxYears : targetTotalYears),
        1, 5
      );
      let counterWage = +Math.max(expectedWage * 1.08, offeredWage * 1.12).toFixed(3);
      if (counterWage <= offeredWage) {
        counterWage = +(offeredWage + 0.001).toFixed(3);
      }

      return { chance: Math.round(clamp(chance, 0, 100)), flatReject, reasons, counterYears, counterWage, counterBonus, expectedRole };
    },



    getClubPlayers(club, playersMap) { return club && club.roster ? club.roster.map(id => playersMap[id]).filter(Boolean) : []; },
    getCompBanCount(p, compType = null) {
      if (!p) return 0;
      if (p.bans && typeof p.bans === 'object') {
        if (compType) return Number(p.bans[compType]) || 0;
        return Object.values(p.bans).reduce((s, v) => s + (Number(v) || 0), 0);
      }
      return Number(p.banMatches) || 0;
    },

    isPlayerAvailable(p, compType = null) {
      if (!p || (p.injuredWeeks || 0) > 0) return false;
      if (p.fitness !== undefined && p.fitness < 50) return false;
      if (compType) {
        return this.getCompBanCount(p, compType) <= 0;
      }
      return true;
    },


    autoPickXI(club, playersMap, compType = null) {
	  if (!club) return;
      const all = this.getClubPlayers(club, playersMap);
      const avail = all.filter(p => this.isPlayerAvailable(p, compType));
      const pool = avail.length >= 11 ? avail : all;
      const used = new Set(), xi = new Array(11).fill(null);

      // Kupa maçlarında orta-üst seviye kulüpler kondisyonu 82 altındaki asları dinlendirip rotasyon yapar
      const isCupRotation = compType === 'CUP' && (club.reputation || 65) >= 66;

      const calcPickScore = (p, slotPos) => {
        if (!p) return -999;
        const av = this.isPlayerAvailable(p, compType) ? 1 : 0;
        const eff = this.getEffectiveOvr(p, slotPos);
        const fit = p.fitness !== undefined ? p.fitness : 100;
        let rotPenalty = 0;
        if (isCupRotation && fit < 82) rotPenalty += (85 - fit) * 0.35;
        else if (fit < 68) rotPenalty += (72 - fit) * 0.45; // Yorgun yıldızı dinlendirip taze yedeğe şans ver
        return av * 1000 + eff - rotPenalty;
      };

      FORMATION_442.forEach((slotPos, idx) => {
        const cands = pool
          .filter(p => !used.has(p.id) && (p.pos === slotPos || this.parsePosParts(p.pos).primary === slotPos))
          .sort((a, b) => calcPickScore(b, slotPos) - calcPickScore(a, slotPos));
        if (cands.length) { xi[idx] = cands[0].id; used.add(cands[0].id); }
      });

      FORMATION_442.forEach((slotPos, idx) => {
        if (xi[idx]) return;
        const cands = pool
          .filter(p => !used.has(p.id))
          .sort((a, b) => calcPickScore(b, slotPos) - calcPickScore(a, slotPos));
        if (cands.length) { xi[idx] = cands[0].id; used.add(cands[0].id); }
      });

      let improved = true;
      while (improved) {
        improved = false;
        for (let idx = 0; idx < FORMATION_442.length; idx++) {
          const slotPos = FORMATION_442[idx];
          const cur = playersMap[xi[idx]];
          const curScore = calcPickScore(cur, slotPos);
          const bestBench = pool
            .filter(p => !used.has(p.id))
            .sort((a, b) => calcPickScore(b, slotPos) - calcPickScore(a, slotPos))[0];
          if (!bestBench) continue;
          if (calcPickScore(bestBench, slotPos) > curScore + 0.5) {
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

    isLineupValid(club, playersMap, compType = null) {
	if (!club) return false;
      if (!club.lineup || club.lineup.length !== 11) return false;
      const seen = new Set();
      for (const pid of club.lineup) {
        if (!pid || seen.has(pid)) return false;
        seen.add(pid);
        const p = playersMap[pid];
        if (!p || !club.roster.includes(pid) || !this.isPlayerAvailable(p, compType)) return false;
      }
      return true;
    },


    calcClubRating(club, playersMap) {
	  if (!club) return 50;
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
	
	    getLineupStarBonuses(club, playersMap) {
      const res = { gkStars: 0, defStars: 0, midStars: 0, fwdStars: 0, gkRetreatPct: 0, defHoldPct: 0, midCurvePct: 0, fwdAccelPct: 0 };
      if (!club || !Array.isArray(club.lineup)) return res;

      club.lineup.forEach((pid, idx) => {
        const p = playersMap[pid];
        if (!p || !this.isPlayerAvailable(p)) return;
        const slotPos = FORMATION_442[idx];
        // Oyuncu 82+ yıldız olmalı ve kendi doğal mevkisinde (cezasız) oynamalı
        if ((p.ovr || 0) >= 82 && this.getPositionPenalty(p, slotPos) === 0) {
          if (slotPos === 'KL') res.gkStars++;
          else if (slotPos === 'DEF') res.defStars++;
          else if (slotPos === 'OS') res.midStars++;
          else if (slotPos === 'FV') res.fwdStars++;
        }
      });

      res.gkRetreatPct = res.gkStars > 0 ? 20 : 0;
      res.defHoldPct = res.defStars * 5;     // Her DEF yıldızı +%5 (Maks +%20)
      res.midCurvePct = res.midStars * 25;   // Her OS yıldızı +%25 (Maks +%100)
      res.fwdAccelPct = res.fwdStars * 50;   // Her FV yıldızı +%50 (0.05 -> 0.075 -> 0.10)
      return res;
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
      return +total.toFixed(3);
    },


    pickGoalScorer(club, playersMap, excludeIds = null) {
      const excluded = excludeIds instanceof Set ? excludeIds : new Set(Array.isArray(excludeIds) ? excludeIds : []);
      const xi = (club.lineup || []).map(id => playersMap[id]).filter(p => p && !excluded.has(p.id));
      const pool = xi.filter(p => p.pos !== 'KL' && this.parsePosParts(p.pos).primary !== 'KL');
      const source = pool.length ? pool : this.getClubPlayers(club, playersMap).filter(p => p && !excluded.has(p.id) && p.pos !== 'KL' && this.parsePosParts(p.pos).primary !== 'KL');
      if (!source.length) return this.getClubPlayers(club, playersMap).find(p => p && !excluded.has(p.id)) || null;
      const weights = source.map(p => {
        const prim = this.parsePosParts(p.pos).primary;
        return (prim === 'FV' ? 4.5 : (prim === 'OS' ? 2.2 : 0.9)) * (0.6 + p.ovr / 100);
      });
      let r = Math.random() * weights.reduce((a, b) => a + b, 0);
      for (let i = 0; i < source.length; i++) { r -= weights[i]; if (r <= 0) return source[i]; }
      return source[0];
    }
  };
})(window.FGM);