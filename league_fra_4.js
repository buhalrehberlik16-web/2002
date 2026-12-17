(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });
  const C = (id, short, name, stadium, rep, bud, k1, k2, pat, s) => ({
    id, short, name, stadium, reputation: rep, budget: bud, kit1: k1, kit2: k2, pattern: pat,
    players: s.split(',').map(x => { const p = x.split('|'); return { name: p[0], pos: p[1], age: +p[2], ovr: +p[3] }; })
  });

  // 2001–2002 Fransa CFA (Tier 4 • 4 Grup x 12 Takım = 48 Kulüp) • Her grup birincisi National'a çıkar (4 takım)
  FGM.Registry.registerLeague({
    id: 'FRA_4_A', countryId: 'FRA', tier: 4, splitPhase: false,
    name: { tr: 'Fransa CFA — A Grubu (Kuzey/Doğu)', en: 'French CFA — Group A' },
    reputation: 48, promotionCount: 1, relegationCount: 0,
    clubs: [
      C('FRA_RAO','RAO','US Raon-l\'Étape','Paul Gasser',50,0.40,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'J.Morel|KL|26|52,L.Simon|KL|20|45,T.Michel|DEF|25|51,N.Leroy|DEF|28|51,D.Girard|DEF|23|49,S.Roux|DEF|27|50,M.David|DEF|21|48,P.Mercier|OS|25|52,A.Faure|OS|24|51,G.Blanc|OS|29|51,F.Guerin|OS|22|49,B.Boyer|OS|26|50,C.Garnier|OS|23|49,K.Chevalier|FV|25|53,R.Francois|FV|22|51,O.Legrand|FV|27|51'),
      C('FRA_EPI','EPI','SAS Épinal','La Colombière',50,0.42,['#facc15','#1d4ed8'],['#ffffff','#1d4ed8'],'plain',
        'M.Gauthier|KL|25|52,S.Perrin|KL|20|45,L.Robin|DEF|26|51,J.Clement|DEF|24|51,A.Morin|DEF|28|51,F.Nicolas|DEF|22|49,T.Henry|DEF|25|50,C.Roussel|OS|26|52,N.Mathieu|OS|23|51,D.Gautier|OS|29|51,B.Masson|OS|21|49,P.Marchand|OS|24|50,G.Duval|OS|25|50,R.Denis|FV|24|53,K.Lemaire|FV|22|51,O.Noel|FV|27|51'),
      C('FRA_MUL','MUL','FC Mulhouse','Stade de l\'Ill',51,0.48,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'Y.Meyer|KL|27|53,T.Lucas|KL|21|46,S.Brun|DEF|26|52,M.Blanchard|DEF|24|51,L.Barbier|DEF|28|51,J.Arnaud|DEF|22|49,A.Vidal|DEF|25|50,N.Picard|OS|25,53,D.Roger|OS|24|52,F.Roche|OS|27|52,C.Roy|OS|22|50,B.Gaillard|OS|29|51,P.Riviere|OS|20|49,R.Colin|FV|26|54,K.Renard|FV|23|52,G.Giraud|FV|25|52'.replace('25,53','25|53')),
      C('FRA_BLF','BLF','ASM Belfort','Roger Serzian',47,0.30,['#dc2626','#1d4ed8'],['#ffffff','#1d4ed8'],'plain',
        'A.Pierre|KL|26|49,N.Fabre|KL|19|43,S.Aubry|DEF|25|48,M.Benoit|DEF|28|48,L.Rey|DEF|23|47,J.Leclerc|DEF|27|48,T.Payet|DEF|21|46,C.Rolland|OS|25|49,D.Leclercq|OS|24|48,F.Guillaume|OS|29,48,B.Berger|OS|22|47,P.Carpentier|OS|26|48,G.Sanchez|OS|23|47,R.Dupuis|FV|25|50,K.Moulin|FV|22|48,O.Deschamps|FV|27|48'.replace('29,48','29|48')),
      C('FRA_DNK','DNK','USL Dunkerque','Marcel Tribut',50,0.42,['#38bdf8','#ffffff'],['#ffffff','#38bdf8'],'plain',
        'L.Fontaine|KL|25|52,M.Baron|KL|20|45,S.Jacques|DEF|26|51,J.Prevost|DEF|24|51,A.Hubert|DEF|28|51,T.Poirier|DEF|22|49,N.Lemoine|DEF|25|50,C.Huet|OS|26|52,D.Charles|OS|23|51,F.Gilbert|OS|29|51,B.Poulain|OS|21|49,P.Adam|OS|24|50,G.Paris|OS|25|50,R.Bertin|FV|24|53,K.Boucher|FV|22|51,O.Maillard|FV|27|51'),
      C('FRA_AVI','AVI','CS Avion','François Blin',46,0.26,['#dc2626','#facc15'],['#ffffff','#dc2626'],'plain',
        'S.Charpentier|KL|26|48,J.Jacob|KL|19|42,M.Olivier|DEF|25|47,L.Delacroix|DEF|28|47,A.Pichon|DEF|23|46,T.Philippe|DEF|27|47,N.Lebrun|DEF|21|45,C.Paul|OS|25|48,D.Lamy|OS|24|47,F.Vasseur|OS|29|47,B.Perrot|OS|22|46,P.Renault|OS|26|47,G.Menard|OS|23|46,R.Marty|FV|25|49,K.Chauvin|FV|22|47,O.Bigot|FV|27|47'),
      C('FRA_STQ','STQ','Ol. Saint-Quentin','Paul Debrésie',47,0.30,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'L.Bouvier|KL|25|49,M.Boulanger|KL|20|43,S.Vallee|DEF|26|48,J.Caron|DEF|24|48,A.Collet|DEF|28|48,T.Hervé|DEF|22|46,N.Pasquier|DEF|25|47,C.Cordier|OS|26|49,D.Leveque|OS|23|48,F.Peltier|OS|29|48,B.Hamon|OS|21|46,P.Leduc|OS|24|47,G.Delorme|OS|25|47,R.Besson|FV|24|50,K.Tessier|FV|22|48,O.Gillet|FV|27|48'),
      C('FRA_VES','VES','Vesoul HSF','René Hologne',46,0.25,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'S.Leblanc|KL|26|48,J.Barre|KL|19|42,M.Weber|DEF|25|47,L.Klein|DEF|28|47,A.Schmitt|DEF|23|46,T.Bazin|DEF|27|47,N.Mallet|DEF|21|45,C.Bourgeois|OS|25|48,D.Lenoir|OS|24|47,F.Guichard|OS|29|47,B.Millet|OS|22|46,P.Evrard|OS|26|47,G.Allard|OS|23|46,R.Germain|FV|25|49,K.Riou|FV|22|47,O.Perrier|FV|27|47'),
      C('FRA_SCH','SCH','SC Schiltigheim','Aar Stadium',47,0.28,['#16a34a','#ffffff'],['#ffffff','#16a34a'],'plain',
        'L.Muller|KL|25|49,M.Fischer|KL|20|43,S.Schneider|DEF|26|48,J.Hoffmann|DEF|24|48,A.Keller|DEF|28|48,T.Jung|DEF|22|46,N.Becker|DEF|25|47,C.Wagner|OS|26|49,D.Weiss|OS|23|48,F.Kuhn|OS|29|48,B.Wolf|OS|21|46,P.Fuchs|OS|24|47,G.Walter|OS|25|47,R.Bauer|FV|24|50,K.Kraus|FV|22|48,O.Lang|FV|27|48'),
      C('FRA_COLM','COL','SR Colmar','Colmar Stadium',48,0.34,['#16a34a','#ffffff'],['#ffffff','#16a34a'],'plain',
        'S.Zimmermann|KL|26,50,J.Hartmann|KL|19|44,M.Richter|DEF|25|49,L.Braun|DEF|28|49,A.Hofmann|DEF|23|48,T.Lehmann|DEF|27|49,N.Werner|DEF|21|47,C.Koch|OS|25|50,D.Schulz|OS|24|49,F.Neumann|OS|29|49,B.Schwarz|OS|22|48,P.Krueger|OS|26|49,G.Frank|OS|23|48,R.Beck|FV|25|51,K.Graf|FV|22|49,O.Vogel|FV|27|49'.replace('26,50','26|50')),
      C('FRA_MAU','MAU','US Maubeuge','Léo Lagrange M.',46,0.25,['#16a34a','#facc15'],['#ffffff','#16a34a'],'plain',
        'L.Blondel|KL|25|48,M.Delmas|KL|20|42,S.Tanguy|DEF|26|47,J.Boudet|DEF|24|47,A.Perron|DEF|28|47,T.Berthelot|DEF|22|45,N.Lafon|DEF|25|46,C.Mace|OS|26|48,D.Chauvet|OS|23|47,F.Imbert|OS|29|47,B.Colomb|OS|21|45,P.Beguin|OS|24|46,G.Vidal|OS|25|46,R.Laporte|FV|24|49,K.Pichon|FV|22|47,O.Raynaud|FV|27|47'),
      C('FRA_CAM','CMB','AC Cambrai','Stade de la Liberté',46,0.26,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'S.Brossard|KL|26|48,J.Dufour|KL|19|42,M.Prieur|DEF|25|47,L.Sabatier|DEF|28|47,A.Chabert|DEF|23|46,T.Ferrand|DEF|27|47,N.Gourdon|DEF|21|45,C.Delrieu|OS|25|48,D.Benoist|OS|24|47,F.Fournier|OS|29|47,B.Girard|OS|22|46,P.Moulin|OS|26|47,G.Monnier|OS|23|46,R.Pons|FV|25|49,K.Roux|FV|22|47,O.Martel|FV|27|47')
    ]
  });

  FGM.Registry.registerLeague({
    id: 'FRA_4_B', countryId: 'FRA', tier: 4, splitPhase: false,
    name: { tr: 'Fransa CFA — B Grubu (Paris/Merkez)', en: 'French CFA — Group B' },
    reputation: 49, promotionCount: 1, relegationCount: 0,
    clubs: [
      C('FRA_PFC','PFC','Paris FC','Stade Déjerine',52,0.55,['#1e3a8a','#ffffff'],['#ffffff','#1e3a8a'],'plain',
        'M.Vercoutre|KL|25|54,J.Demarest|KL|20|47,S.Cisse|DEF|26|53,L.Diallo|DEF|24|53,A.Traore|DEF|28|53,T.Keita|DEF|22|51,N.Kone|DEF|25|52,C.Diaby|OS|26|54,D.Sissoko|OS|23|53,F.Toure|OS|29|53,B.Camara|OS|21|51,P.Sylla|OS|24|52,G.Coulibaly|OS|25|52,R.Bamba|FV|24|55,K.Diarra|FV|22|53,O.Sangare|FV|27|53'),
      C('FRA_RED','RED','Red Star 93','Stade Bauer',51,0.50,['#16a34a','#ffffff'],['#ffffff','#16a34a'],'plain',
        'S.Meunier|KL|26|53,J.Brunet|KL|19|46,M.Vasseur|DEF|25|52,L.Lemoine|DEF|28|52,A.Giraud|DEF|23|51,T.Guillot|DEF|27|52,N.Benoit|DEF|21|50,C.Fournier|OS|25|53,D.Lacroix|OS|24|52,F.Roy|OS|29|52,B.Dupont|OS|22|51,P.Moreau|OS|26|52,G.Lefebvre|OS|23|51,R.Mercier|FV|25|54,K.Laurent|FV|22|52,O.Simon|FV|27|52'),
      C('FRA_TOU_F','TRS_F','Tours FC','Vallée du Cher',51,0.52,['#38bdf8','#111827'],['#ffffff','#38bdf8'],'plain',
        'L.Raimbault|KL|25|53,M.Perrin|KL|20|46,S.Gautier|DEF|26|52,J.Marchand|DEF|24|52,A.Duval|DEF|28|52,T.Denis|DEF|22|50,N.Lemaire|DEF|25|51,C.Noel|OS|26|53,D.Meyer|OS|23|52,F.Lucas|OS|29|52,B.Brun|OS|21|50,P.Blanchard|OS|24|51,G.Barbier|OS|25|51,R.Arnaud|FV|24|54,K.Vidal|FV|22|52,O.Picard|FV|27|52'),
      C('FRA_ORL','ORL','US Orléans','Stade de la Source',50,0.45,['#facc15','#dc2626'],['#ffffff','#dc2626'],'stripe',
        'S.Roger|KL|26|52,J.Roche|KL|19|45,M.Gaillard|DEF|25|51,L.Riviere|DEF|28|51,A.Colin|DEF|23|50,T.Renard|DEF|27|51,N.Pierre|DEF|21|49,C.Fabre|OS|25|52,D.Aubry|OS|24|51,F.Rey|OS|29|51,B.Leclerc|OS|22|50,P.Payet|OS|26|51,G.Rolland|OS|23|50,R.Guillaume|FV|25|53,K.Berger|FV|22|51,O.Carpentier|FV|27|51'),
      C('FRA_LUS','LUS','US Lusitanos','Adolphe Chéron',49,0.38,['#dc2626','#16a34a'],['#ffffff','#dc2626'],'plain',
        'L.Da Silva|KL|25|51,M.Ferreira|KL|20|45,S.Pereira|DEF|26|50,J.Rodrigues|DEF|24|50,A.Martins|DEF|28|50,T.Sousa|DEF|22|48,N.Fernandes|DEF|25|49,C.Oliveira|OS|26|51,D.Costa|OS|23|50,F.Ribeiro|OS|29|50,B.Lopes|OS|21|48,P.Marques|OS|24|49,G.Alves|OS|25|49,R.Gomes|FV|24|52,K.Carvalho|FV|22|50,O.Mendes|FV|27|50'),
      C('FRA_ESS','ESS','Entente SSG','Michel Hidalgo',49,0.40,['#38bdf8','#ffffff'],['#ffffff','#38bdf8'],'plain',
        'S.Sanchez|KL|26|51,J.Dupuis|KL|19|45,M.Moulin|DEF|25|50,L.Deschamps|DEF|28|50,A.Fontaine|DEF|23|49,T.Baron|DEF|27|50,N.Jacques|DEF|21|48,C.Prevost|OS|25|51,D.Hubert|OS|24|50,F.Poirier|OS|29|50,B.Lemoine|OS|22|49,P.Huet|OS|26|50,G.Charles|OS|23|49,R.Gilbert|FV|25|52,K.Poulain|FV|22|50,O.Adam|FV|27|50'),
      C('FRA_POI','POI','AS Poissy','Léo Lagrange P.',48,0.34,['#facc15','#1d4ed8'],['#ffffff','#1d4ed8'],'plain',
        'L.Paris|KL|25|50,M.Bertin|KL|20|44,S.Boucher|DEF|26|49,J.Maillard|DEF|24|49,A.Charpentier|DEF|28|49,T.Jacob|DEF|22|47,N.Olivier|DEF|25|48,C.Delacroix|OS|26|50,D.Pichon|OS|23|49,F.Philippe|OS|29|49,B.Lebrun|OS|21|47,P.Paul|OS|24|48,G.Lamy|OS|25|48,R.Vasseur|FV|24|51,K.Perrot|FV|22|49,O.Renault|FV|27|49'),
      C('FRA_MAN','MNT_F','FC Mantes','Aimé Bergeal',47,0.30,['#facc15','#dc2626'],['#ffffff','#dc2626'],'plain',
        'S.Menard|KL|26|49,J.Marty|KL|19|43,M.Chauvin|DEF|25|48,L.Bigot|DEF|28|48,A.Bouvier|DEF|23|47,T.Boulanger|DEF|27|48,N.Vallee|DEF|21|46,C.Caron|OS|25|49,D.Collet|OS|24|48,F.Pasquier|OS|29|48,B.Cordier|OS|22|47,P.Leveque|OS|26|48,G.Peltier|OS|23|47,R.Hamon|FV|25|50,K.Leduc|FV|22|48,O.Delorme|FV|27|48'),
      C('FRA_SEN','SEN','US Sénart-Moissy','André Trémet',47,0.30,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'L.Besson|KL|25|49,M.Tessier|KL|20|43,S.Gillet|DEF|26|48,J.Leblanc|DEF|24|48,A.Barre|DEF|28|48,T.Bazin|DEF|22|46,N.Mallet|DEF|25|47,C.Bourgeois|OS|26|49,D.Lenoir|OS|23|48,F.Guichard|OS|29|48,B.Millet|OS|21|46,P.Evrard|OS|24|47,G.Allard|OS|25|47,R.Germain|FV|24|50,K.Riou|FV|22|48,O.Perrier|FV|27|48'),
      C('FRA_DRA','DRA','JA Drancy','Charles Sage',46,0.26,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'S.Blondel|KL|26|48,J.Delmas|KL|19|42,M.Tanguy|DEF|25|47,L.Boudet|DEF|28|47,A.Perron|DEF|23|46,T.Berthelot|DEF|27|47,N.Lafon|DEF|21|45,C.Mace|OS|25|48,D.Chauvet|OS|24|47,F.Imbert|OS|29|47,B.Colomb|OS|22|46,P.Beguin|OS|26|47,G.Laporte|OS|23|46,R.Raynaud|FV|25|49,K.Brossard|FV|22|47,O.Dufour|FV|27|47'),
      C('FRA_IVR','IVR','US Ivry','Edouard Clerville',47,0.28,['#dc2626','#111827'],['#ffffff','#dc2626'],'plain',
        'L.Prieur|KL|25|49,M.Sabatier|KL|20|43,S.Chabert|DEF|26|48,J.Ferrand|DEF|24|48,A.Gourdon|DEF|28|48,T.Delrieu|DEF|22|46,N.Benoist|DEF|25|47,C.Monnier|OS|26|49,D.Pons|OS|23|48,F.Martel|OS|29|48,B.Dumas|OS|21|46,P.Guillot|OS|24|47,G.Clement|OS|25|47,R.Garnier|FV|24|50,K.Chevalier|FV|22|48,O.Mercier|FV|27|48'),
      C('FRA_BOU_C','BGS','FC Bourges','Jacques Rimbault',48,0.34,['#dc2626','#1e3a8a'],['#ffffff','#dc2626'],'plain',
        'S.Faure|KL|26|50,J.Blanc|KL|19|44,M.Guerin|DEF|25|49,L.Boyer|DEF|28|49,A.Francois|DEF|23|48,T.Legrand|DEF|27|49,N.Gauthier|DEF|21|47,C.Perrin|OS|25|50,D.Robin|OS|24|49,F.Morin|OS|29|49,B.Nicolas|OS|22|48,P.Henry|OS|26|49,G.Roussel|OS|23|48,R.Mathieu|FV|25|51,K.Gautier|FV|22|49,O.Masson|FV|27|49')
    ]
  });

  FGM.Registry.registerLeague({
    id: 'FRA_4_C', countryId: 'FRA', tier: 4, splitPhase: false,
    name: { tr: 'Fransa CFA — C Grubu (Güney)', en: 'French CFA — Group C' },
    reputation: 49, promotionCount: 1, relegationCount: 0,
    clubs: [
      C('FRA_GAZ','GAZ','Gazélec Ajaccio','Ange Casanova',52,0.55,['#dc2626','#1d4ed8'],['#ffffff','#1d4ed8'],'half',
        'C.Santini|KL|26|54,J.Luciani|KL|20|47,M.Mattei|DEF|25|53,L.Poggi|DEF|28|53,A.Filippi|DEF|23|51,T.Rossi|DEF|27|52,N.Grimaldi|DEF|21|50,P.Casanova|OS|25|54,F.Albertini|OS|24|53,G.Taddei|OS|29|53,B.Franceschi|OS|22|51,D.Colonna|OS|26|52,S.Paoli|OS|23|51,R.Orsini|FV|25|55,K.Graziani|FV|22|53,O.Susini|FV|27|53'),
      C('FRA_TLN','TLN','SC Toulon','Bon Rencontre',51,0.50,['#facc15','#1d4ed8'],['#ffffff','#1d4ed8'],'plain',
        'S.Marchand|KL|25|53,J.Duval|KL|20|46,M.Denis|DEF|26|52,L.Lemaire|DEF|24|52,A.Noel|DEF|28|52,T.Meyer|DEF|22|50,N.Lucas|DEF|25|51,C.Brun|OS|26|53,D.Blanchard|OS|23|52,F.Barbier|OS|29|52,B.Arnaud|OS|21|50,P.Vidal|OS|24|51,G.Picard|OS|25|51,R.Roger|FV|24|54,K.Roche|FV|22|52,O.Gaillard|FV|27|52'),
      C('FRA_FRE','FRE','Étoile Fréjus','Pourcin',49,0.38,['#1d4ed8','#dc2626'],['#ffffff','#1d4ed8'],'plain',
        'L.Riviere|KL|26|51,M.Colin|KL|19|45,S.Renard|DEF|25|50,J.Pierre|DEF|28|50,A.Fabre|DEF|23|49,T.Aubry|DEF|27|50,N.Rey|DEF|21|48,C.Leclerc|OS|25|51,D.Payet|OS|24|50,F.Rolland|OS|29|50,B.Leclercq|OS|22|49,P.Guillaume|OS|26|50,G.Berger|OS|23|49,R.Carpentier|FV|25|52,K.Sanchez|FV|22|50,O.Dupuis|FV|27|50'),
      C('FRA_HYE','HYE','Hyères FC','Perruc',48,0.32,['#facc15','#1d4ed8'],['#ffffff','#1d4ed8'],'plain',
        'S.Moulin|KL|25|50,J.Deschamps|KL|20|44,M.Fontaine|DEF|26|49,L.Baron|DEF|24|49,A.Jacques|DEF|28|49,T.Prevost|DEF|22|47,N.Hubert|DEF|25|48,C.Poirier|OS|26|50,D.Lemoine|OS|23|49,F.Huet|OS|29|49,B.Charles|OS|21|47,P.Gilbert|OS|24|48,G.Poulain|OS|25|48,R.Adam|FV|24|51,K.Paris|FV|22|49,O.Bertin|FV|27|49'),
      C('FRA_MRG','MRG','US Marignane','Saint-Exupéry',47,0.30,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'L.Boucher|KL|26|49,M.Maillard|KL|19|43,S.Charpentier|DEF|25|48,J.Jacob|DEF|28|48,A.Olivier|DEF|23|47,T.Delacroix|DEF|27|48,N.Pichon|DEF|21|46,C.Philippe|OS|25|49,D.Lebrun|OS|24|48,F.Paul|OS|29|48,B.Lamy|OS|22|47,P.Vasseur|OS|26|48,G.Perrot|OS|23|47,R.Renault|FV|25|50,K.Menard|FV|22|48,O.Marty|FV|27|48'),
      C('FRA_LIB','LIB','FC Libourne','Jean-Antoine Moueix',49,0.40,['#38bdf8','#111827'],['#ffffff','#38bdf8'],'plain',
        'S.Chauvin|KL|25|51,J.Bigot|KL|20|45,M.Bouvier|DEF|26|50,L.Boulanger|DEF|24|50,A.Vallee|DEF|28|50,T.Caron|DEF|22|48,N.Collet|DEF|25|49,C.Pasquier|OS|26|51,D.Cordier|OS|23|50,F.Leveque|OS|29|50,B.Peltier|OS|21|48,P.Hamon|OS|24|49,G.Leduc|OS|25|49,R.Delorme|FV|24|52,K.Besson|FV|22|50,O.Tessier|FV|27|50'),
      C('FRA_STB','STB','Stade Bordelais','Sainte-Germaine',48,0.34,['#111827','#ffffff'],['#ffffff','#111827'],'plain',
        'L.Gillet|KL|26|50,M.Leblanc|KL|19|44,S.Barre|DEF|25|49,J.Bazin|DEF|28|49,A.Mallet|DEF|23|48,T.Bourgeois|DEF|27|49,N.Lenoir|DEF|21|47,C.Guichard|OS|25|50,D.Millet|OS|24|49,F.Evrard|OS|29|49,B.Allard|OS|22|48,P.Germain|OS|26|49,G.Riou|OS|23|48,R.Perrier|FV|25|51,K.Blondel|FV|22|49,O.Delmas|FV|27|49'),
      C('FRA_BAY','BAY','Aviron Bayonnais','Didier Deschamps',49,0.38,['#38bdf8','#ffffff'],['#ffffff','#38bdf8'],'plain',
        'S.Tanguy|KL|25|51,J.Boudet|KL|20|45,M.Perron|DEF|26|50,L.Berthelot|DEF|24|50,A.Lafon|DEF|28|50,T.Mace|DEF|22|48,N.Chauvet|DEF|25|49,C.Imbert|OS|26|51,D.Colomb|OS|23|50,F.Beguin|OS|29|50,B.Laporte|OS|21|48,P.Raynaud|OS|24|49,G.Brossard|OS|25|49,R.Dufour|FV|24|52,K.Prieur|FV|22|50,O.Sabatier|FV|27|50'),
      C('FRA_TAR','TAR_F','Tarbes Pyrénées','Maurice Trélut',47,0.28,['#dc2626','#ffffff'],['#ffffff','#dc2626'],'plain',
        'L.Chabert|KL|26|49,M.Ferrand|KL|19|43,S.Gourdon|DEF|25|48,J.Delrieu|DEF|28|48,A.Benoist|DEF|23|47,T.Monnier|DEF|27|48,N.Pons|DEF|21|46,C.Martel|OS|25|49,D.Dumas|OS|24|48,F.Guillot|OS|29|48,B.Clement|OS|22|47,P.Garnier|OS|26|48,G.Chevalier|OS|23|47,R.Mercier|FV|25|50,K.Faure|FV|22|48,O.Blanc|FV|27|48'),
      C('FRA_ROD','ROD','Rodez AF','Paul Lignon',49,0.38,['#dc2626','#facc15'],['#ffffff','#dc2626'],'plain',
        'S.Guerin|KL|25|51,J.Boyer|KL|20|45,M.Francois|DEF|26|50,L.Legrand|DEF|24|50,A.Gauthier|DEF|28|50,T.Perrin|DEF|22|48,N.Robin|DEF|25|49,C.Morin|OS|26|51,D.Nicolas|OS|23|50,F.Henry|OS|29|50,B.Roussel|OS|21|48,P.Mathieu|OS|24|49,G.Gautier|OS|25|49,R.Masson|FV|24|52,K.Marchand|FV|22|50,O.Duval|FV|27|50'),
      C('FRA_LUZ','LUZ','US Luzenac','Paul Fédou',47,0.28,['#1d4ed8','#dc2626'],['#ffffff','#1d4ed8'],'plain',
        'L.Denis|KL|26|49,M.Lemaire|KL|19|43,S.Noel|DEF|25|48,J.Meyer|DEF|28|48,A.Lucas|DEF|23|47,T.Brun|DEF|27|48,N.Blanchard|DEF|21|46,C.Barbier|OS|25|49,D.Arnaud|OS|24|48,F.Vidal|OS|29|48,B.Picard|OS|22|47,P.Roger|OS|26|48,G.Roche|OS|23|47,R.Gaillard|FV|25|50,K.Riviere|FV|22|48,O.Colin|FV|27|48'),
      C('FRA_GAP','GAP','Gap HAFC','Provence',46,0.26,['#1d4ed8','#facc15'],['#ffffff','#1d4ed8'],'plain',
        'S.Renard|KL|25|48,J.Pierre|KL|20|42,M.Fabre|DEF|26|47,L.Aubry|DEF|24|47,A.Rey|DEF|28|47,T.Leclerc|DEF|22|45,N.Payet|DEF|25|46,C.Rolland|OS|26|48,D.Leclercq|OS|23|47,F.Guillaume|OS|29|47,B.Berger|OS|21|45,P.Carpentier|OS|24|46,G.Sanchez|OS|25|46,R.Dupuis|FV|24|49,K.Moulin|FV|22|47,O.Deschamps|FV|27|47')
    ]
  });

  FGM.Registry.registerLeague({
    id: 'FRA_4_D', countryId: 'FRA', tier: 4, splitPhase: false,
    name: { tr: 'Fransa CFA — D Grubu (Batı)', en: 'French CFA — Group D' },
    reputation: 48, promotionCount: 1, relegationCount: 0,
    clubs: [
      C('FRA_CHE','CHR','AS Cherbourg','Maurice Postaire',51,0.48,['#38bdf8','#ffffff'],['#ffffff','#38bdf8'],'plain',
        'L.Fontaine|KL|26|53,M.Baron|KL|19|46,S.Jacques|DEF|25|52,J.Prevost|DEF|28|52,A.Hubert|DEF|23|51,T.Poirier|DEF|27|52,N.Lemoine|DEF|21|50,C.Huet|OS|25|53,D.Charles|OS|24|52,F.Gilbert|OS|29|52,B.Poulain|OS|22|51,P.Adam|OS|26|52,G.Paris|OS|23|51,R.Bertin|FV|25|54,K.Boucher|FV|22|52,O.Maillard|FV|27|52'),
      C('FRA_VAN','VAN_F','Vannes OC','La Rabine',50,0.44,['#111827','#ffffff'],['#ffffff','#111827'],'plain',
        'S.Le Gall|KL|25|52,J.Le Roux|KL|20|45,M.Kergoat|DEF|26|51,L.Tanguy|DEF|24|51,A.Morvan|DEF|28|51,T.Le Goff|DEF|22|49,N.Riou|DEF|25|50,C.Hamon|OS|26|52,D.Le Pen|OS|23|51,F.Guillemot|OS|29|51,B.Jego|OS|21|49,P.Kervadec|OS|24|50,G.Floch|OS|25|50,R.Abgrall|FV|24|53,K.Le Bras|FV|22|51,O.Corre|FV|27|51'),
      C('FRA_CARQ','CRQ','USJA Carquefou','Moulin Boisseau',48,0.34,['#16a34a','#ffffff'],['#ffffff','#16a34a'],'plain',
        'L.Charpentier|KL|26|50,M.Jacob|KL|19|44,S.Olivier|DEF|25|49,J.Delacroix|DEF|28|49,A.Pichon|DEF|23|48,T.Philippe|DEF|27|49,N.Lebrun|DEF|21|47,C.Paul|OS|25|50,D.Lamy|OS|24|49,F.Vasseur|OS|29|49,B.Perrot|OS|22|48,P.Renault|OS|26|49,G.Menard|OS|23|48,R.Marty|FV|25|51,K.Chauvin|FV|22|49,O.Bigot|FV|27|49'),
      C('FRA_FON','FON','Vendée Fontenay','Emmanuel Murzeau',48,0.32,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'S.Bouvier|KL|25|50,J.Boulanger|KL|20|44,M.Vallee|DEF|26|49,L.Caron|DEF|24|49,A.Collet|DEF|28|49,T.Pasquier|DEF|22|47,N.Cordier|DEF|25|48,C.Leveque|OS|26|50,D.Peltier|OS|23|49,F.Hamon|OS|29|49,B.Leduc|OS|21|47,P.Delorme|OS|24|48,G.Besson|OS|25|48,R.Tessier|FV|24|51,K.Gillet|FV|22|49,O.Leblanc|FV|27|49'),
      C('FRA_HER','HER','Les Herbiers','Massabielle',47,0.28,['#dc2626','#111827'],['#ffffff','#dc2626'],'plain',
        'L.Barre|KL|26|49,M.Bazin|KL|19|43,S.Mallet|DEF|25|48,J.Bourgeois|DEF|28|48,A.Lenoir|DEF|23|47,T.Guichard|DEF|27|48,N.Millet|DEF|21|46,C.Evrard|OS|25|49,D.Allard|OS|24|48,F.Germain|OS|29|48,B.Riou|OS|22|47,P.Perrier|OS|26|48,G.Blondel|OS|23|47,R.Delmas|FV|25|50,K.Tanguy|FV|22|48,O.Boudet|FV|27|48'),
      C('FRA_AVR','AVR','US Avranches','René Fenouillère',47,0.30,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'S.Perron|KL|25|49,J.Berthelot|KL|20|43,M.Lafon|DEF|26|48,L.Mace|DEF|24|48,A.Chauvet|DEF|28|48,T.Imbert|DEF|22|46,N.Colomb|DEF|25|47,C.Beguin|OS|26|49,D.Laporte|OS|23|48,F.Raynaud|OS|29|48,B.Brossard|OS|21|46,P.Dufour|OS|24|47,G.Prieur|OS|25|47,R.Sabatier|FV|24|50,K.Chabert|FV|22|48,O.Ferrand|FV|27|48'),
      C('FRA_STM','STM','US Saint-Malo','Marville',47,0.28,['#facc15','#111827'],['#ffffff','#111827'],'plain',
        'L.Gourdon|KL|26|49,M.Delrieu|KL|19|43,S.Benoist|DEF|25|48,J.Monnier|DEF|28|48,A.Pons|DEF|23|47,T.Martel|DEF|27|48,N.Dumas|DEF|21|46,C.Guillot|OS|25|49,D.Clement|OS|24|48,F.Garnier|OS|29|48,B.Chevalier|OS|22|47,P.Mercier|OS|26|48,G.Faure|OS|23|47,R.Blanc|FV|25|50,K.Guerin|FV|22|48,O.Boyer|FV|27|48'),
      C('FRA_PLA','PLA','Stade Plabennec','Kervéguen',46,0.25,['#dc2626','#ffffff'],['#ffffff','#dc2626'],'plain',
        'S.Francois|KL|25|48,J.Legrand|KL|20|42,M.Gauthier|DEF|26|47,L.Perrin|DEF|24|47,A.Robin|DEF|28|47,T.Morin|DEF|22|45,N.Nicolas|DEF|25|46,C.Henry|OS|26|48,D.Roussel|OS|23|47,F.Mathieu|OS|29|47,B.Gautier|OS|21|45,P.Masson|OS|24|46,G.Marchand|OS|25|46,R.Duval|FV|24|49,K.Denis|FV|22|47,O.Lemaire|FV|27|47'),
      C('FRA_PON','PON','GSI Pontivy','Faubourg de Verdun',47,0.28,['#16a34a','#ffffff'],['#ffffff','#16a34a'],'plain',
        'L.Noel|KL|26|49,M.Meyer|KL|19|43,S.Lucas|DEF|25|48,J.Brun|DEF|28|48,A.Blanchard|DEF|23|47,T.Barbier|DEF|27|48,N.Arnaud|DEF|21|46,C.Vidal|OS|25|49,D.Picard|OS|24|48,F.Roger|OS|29|48,B.Roche|OS|22|47,P.Gaillard|OS|26|48,G.Riviere|OS|23|47,R.Colin|FV|25|50,K.Renard|FV|22|48,O.Pierre|FV|27|48'),
      C('FRA_CHA','CHT_F','SO Châtellerault','La Montée Rouge',47,0.28,['#dc2626','#ffffff'],['#ffffff','#dc2626'],'plain',
        'S.Fabre|KL|25|49,J.Aubry|KL|20|43,M.Rey|DEF|26|48,L.Leclerc|DEF|24|48,A.Payet|DEF|28|48,T.Rolland|DEF|22|46,N.Leclercq|DEF|25|47,C.Guillaume|OS|26|49,D.Berger|OS|23|48,F.Carpentier|OS|29|48,B.Sanchez|OS|21|46,P.Dupuis|OS|24|47,G.Moulin|OS|25|47,R.Deschamps|FV|24|50,K.Fontaine|FV|22|48,O.Baron|FV|27|48'),
      C('FRA_CON','CON','US Concarneau','Guy Piriou',46,0.26,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'L.Jacques|KL|26|48,M.Prevost|KL|19|42,S.Hubert|DEF|25|47,J.Poirier|DEF|28|47,A.Lemoine|DEF|23|46,T.Huet|DEF|27|47,N.Charles|DEF|21|45,C.Gilbert|OS|25|48,D.Poulain|OS|24|47,F.Adam|OS|29|47,B.Paris|OS|22|46,P.Bertin|OS|26|47,G.Boucher|OS|23|46,R.Maillard|FV|25|49,K.Charpentier|FV|22|47,O.Jacob|FV|27|47'),
      C('FRA_PAC','PAC','Pacy Vallée-d\'Eure','Pacy-Ménilles',48,0.34,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'S.Olivier|KL|25|50,J.Delacroix|KL|20|44,M.Pichon|DEF|26|49,L.Philippe|DEF|24|49,A.Lebrun|DEF|28|49,T.Paul|DEF|22|47,N.Lamy|DEF|25|48,C.Vasseur|OS|26|50,D.Perrot|OS|23|49,F.Renault|OS|29|49,B.Menard|OS|21|47,P.Marty|OS|24|48,G.Chauvin|OS|25|48,R.Bigot|FV|24|51,K.Bouvier|FV|22|49,O.Boulanger|FV|27|49')
    ]
  });
})(window.FGM);

