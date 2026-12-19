(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep, status, secPen) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40, status: status||4, secPen: secPen||0 });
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
      {
        id: 'FRA_RAO', short: 'RAO', name: 'US Raon-l\'Étape', stadium: 'Paul Gasser',
        reputation: 50, budget: 0.40, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('J.Morel','KL',26,52,55,0,0,0,50,45,1,0),P('L.Simon','KL',20,45,48,0,0,0,50,45,3,0),P('T.Michel','DEF',25,51,54,0,0,0,50,45,1,0),P('N.Leroy','DEF',28,51,54,0,0,0,50,45,1,0),P('S.Roux','DEF',27,50,53,0,0,0,50,45,1,0),P('D.Girard','DEF',23,49,52,0,0,0,50,45,2,0),P('Lovelace Asare','DEF',18,49,68,0,0,0,50,45,1,0),P('M.David','DEF',21,48,51,0,0,0,50,45,3,0),P('P.Mercier','OS',25,52,55,0,0,0,50,45,1,0),P('A.Faure','OS',24,51,54,0,0,0,50,45,1,0),P('G.Blanc','OS',29,51,54,0,0,0,50,45,1,0),P('B.Boyer','OS',26,50,53,0,0,0,50,45,1,0),P('F.Guerin','OS',22,49,52,0,0,0,50,45,2,0),P('C.Garnier','OS',23,49,52,0,0,0,50,45,3,0),P('K.Chevalier','FV',25,53,56,0,0,0,50,45,1,0),P('R.Francois','FV',22,51,54,0,0,0,50,45,1,0),P('O.Legrand','FV',27,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'FRA_EPI', short: 'EPI', name: 'SAS Épinal', stadium: 'La Colombière',
        reputation: 50, budget: 0.42, kit1: ['#facc15','#1d4ed8'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('M.Gauthier','KL',25,52,55,0,0,0,50,45,1,0),P('S.Perrin','KL',20,45,48,0,0,0,50,45,3,0),P('L.Robin','DEF',26,51,54,0,0,0,50,45,1,0),P('J.Clement','DEF',24,51,54,0,0,0,50,45,1,0),P('A.Morin','DEF',28,51,54,0,0,0,50,45,1,0),P('T.Henry','DEF',25,50,53,0,0,0,50,45,1,0),P('F.Nicolas','DEF',22,49,52,0,0,0,50,45,3,0),P('Patrick Cazenave','DEF',28,49,53,0,0,0,50,45,2,0),P('C.Roussel','OS',26,52,55,0,0,0,50,45,1,0),P('N.Mathieu','OS',23,51,54,0,0,0,50,45,1,0),P('D.Gautier','OS',29,51,54,0,0,0,50,45,1,0),P('P.Marchand','OS',24,50,53,0,0,0,50,45,1,0),P('G.Duval','OS',25,50,53,0,0,0,50,45,2,0),P('B.Masson','OS',21,49,52,0,0,0,50,45,3,0),P('R.Denis','FV',24,53,56,0,0,0,50,45,1,0),P('K.Lemaire','FV',22,51,54,0,0,0,50,45,1,0),P('O.Noel','FV',27,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'FRA_MUL', short: 'MUL', name: 'FC Mulhouse', stadium: 'Stade de l\'Ill',
        reputation: 51, budget: 0.48, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('Y.Meyer','KL',27,53,56,0,0,0,51,46,1,0),P('T.Lucas','KL',21,46,49,0,0,0,51,46,3,0),P('S.Brun','DEF',26,52,55,0,0,0,51,46,1,0),P('M.Blanchard','DEF',24,51,54,0,0,0,51,46,1,0),P('L.Barbier','DEF',28,51,54,0,0,0,51,46,1,0),P('A.Vidal','DEF',25,50,53,0,0,0,51,46,1,0),P('J.Arnaud','DEF',22,49,52,0,0,0,51,46,2,0),P('N.Picard','OS',25,53,56,0,0,0,51,46,1,0),P('D.Roger','OS',24,52,55,0,0,0,51,46,1,0),P('F.Roche','OS',27,52,55,0,0,0,51,46,1,0),P('B.Gaillard','OS',29,51,54,0,0,0,51,46,1,0),P('C.Roy','OS',22,50,53,0,0,0,51,46,2,0),P('P.Riviere','OS',20,49,52,0,0,0,51,46,3,0),P('R.Colin','FV',26,54,57,0,0,0,51,46,1,0),P('K.Renard','FV',23,52,55,0,0,0,51,46,1,0),P('G.Giraud','FV',25,52,55,0,0,0,51,46,2,0)
        ]
      },
      {
        id: 'FRA_BLF', short: 'BLF', name: 'ASM Belfort', stadium: 'Roger Serzian',
        reputation: 47, budget: 0.30, kit1: ['#dc2626','#1d4ed8'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('A.Pierre','KL',26,49,52,0,0,0,47,42,1,0),P('N.Fabre','KL',19,43,46,0,0,0,47,42,3,0),P('S.Aubry','DEF',25,48,51,0,0,0,47,42,1,0),P('M.Benoit','DEF',28,48,51,0,0,0,47,42,1,0),P('J.Leclerc','DEF',27,48,51,0,0,0,47,42,1,0),P('L.Rey','DEF',23,47,50,0,0,0,47,42,2,0),P('Julien Urbain','DEF',23,47,54,0,0,0,47,42,1,0),P('T.Payet','DEF',21,46,49,0,0,0,47,42,3,0),P('C.Rolland','OS',25,49,52,0,0,0,47,42,1,0),P('D.Leclercq','OS',24,48,51,0,0,0,47,42,1,0),P('F.Guillaume','OS',29,48,51,0,0,0,47,42,1,0),P('P.Carpentier','OS',26,48,51,0,0,0,47,42,1,0),P('B.Berger','OS',22,47,50,0,0,0,47,42,2,0),P('G.Sanchez','OS',23,47,50,0,0,0,47,42,3,0),P('R.Dupuis','FV',25,50,53,0,0,0,47,42,1,0),P('K.Moulin','FV',22,48,51,0,0,0,47,42,1,0),P('O.Deschamps','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'FRA_DNK', short: 'DNK', name: 'USL Dunkerque', stadium: 'Marcel Tribut',
        reputation: 50, budget: 0.42, kit1: ['#38bdf8','#ffffff'], kit2: ['#ffffff','#38bdf8'], pattern: 'plain',
        players: [
          P('L.Fontaine','KL',25,52,55,0,0,0,50,45,1,0),P('M.Baron','KL',20,45,48,0,0,0,50,45,3,0),P('S.Jacques','DEF',26,51,54,0,0,0,50,45,1,0),P('J.Prevost','DEF',24,51,54,0,0,0,50,45,1,0),P('A.Hubert','DEF',28,51,54,0,0,0,50,45,1,0),P('N.Lemoine','DEF',25,50,53,0,0,0,50,45,1,0),P('T.Poirier','DEF',22,49,52,0,0,0,50,45,3,0),P('Fabrice Nétala','DEF',26,49,58,0,0,0,50,45,2,0),P('C.Huet','OS',26,52,55,0,0,0,50,45,1,0),P('D.Charles','OS',23,51,54,0,0,0,50,45,1,0),P('F.Gilbert','OS',29,51,54,0,0,0,50,45,1,0),P('P.Adam','OS',24,50,53,0,0,0,50,45,1,0),P('G.Paris','OS',25,50,53,0,0,0,50,45,2,0),P('B.Poulain','OS',21,49,52,0,0,0,50,45,3,0),P('R.Bertin','FV',24,53,56,0,0,0,50,45,1,0),P('K.Boucher','FV',22,51,54,0,0,0,50,45,1,0),P('O.Maillard','FV',27,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'FRA_AVI', short: 'AVI', name: 'CS Avion', stadium: 'François Blin',
        reputation: 46, budget: 0.26, kit1: ['#dc2626','#facc15'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('S.Charpentier','KL',26,48,51,0,0,0,46,41,1,0),P('J.Jacob','KL',19,42,45,0,0,0,46,41,3,0),P('M.Olivier','DEF',25,47,50,0,0,0,46,41,1,0),P('L.Delacroix','DEF',28,47,50,0,0,0,46,41,1,0),P('T.Philippe','DEF',27,47,50,0,0,0,46,41,1,0),P('A.Pichon','DEF',23,46,49,0,0,0,46,41,1,0),P('N.Lebrun','DEF',21,45,48,0,0,0,46,41,3,0),P('C.Paul','OS',25,48,51,0,0,0,46,41,1,0),P('D.Lamy','OS',24,47,50,0,0,0,46,41,1,0),P('F.Vasseur','OS',29,47,50,0,0,0,46,41,1,0),P('P.Renault','OS',26,47,50,0,0,0,46,41,1,0),P('B.Perrot','OS',22,46,49,0,0,0,46,41,2,0),P('G.Menard','OS',23,46,49,0,0,0,46,41,2,0),P('R.Marty','FV',25,49,52,0,0,0,46,41,1,0),P('K.Chauvin','FV',22,47,50,0,0,0,46,41,1,0),P('O.Bigot','FV',27,47,50,0,0,0,46,41,2,0)
        ]
      },
      {
        id: 'FRA_STQ', short: 'STQ', name: 'Ol. Saint-Quentin', stadium: 'Paul Debrésie',
        reputation: 47, budget: 0.30, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('L.Bouvier','KL',25,49,52,0,0,0,47,42,1,0),P('M.Boulanger','KL',20,43,46,0,0,0,47,42,3,0),P('S.Vallee','DEF',26,48,51,0,0,0,47,42,1,0),P('J.Caron','DEF',24,48,51,0,0,0,47,42,1,0),P('A.Collet','DEF',28,48,51,0,0,0,47,42,1,0),P('N.Pasquier','DEF',25,47,50,0,0,0,47,42,2,0),P('David Boisseau','DEF',32,47,57,0,0,0,47,42,1,0),P('T.Hervé','DEF',22,46,49,0,0,0,47,42,3,0),P('C.Cordier','OS',26,49,52,0,0,0,47,42,1,0),P('D.Leveque','OS',23,48,51,0,0,0,47,42,1,0),P('F.Peltier','OS',29,48,51,0,0,0,47,42,1,0),P('P.Leduc','OS',24,47,50,0,0,0,47,42,1,0),P('G.Delorme','OS',25,47,50,0,0,0,47,42,2,0),P('B.Hamon','OS',21,46,49,0,0,0,47,42,3,0),P('R.Besson','FV',24,50,53,0,0,0,47,42,1,0),P('K.Tessier','FV',22,48,51,0,0,0,47,42,1,0),P('O.Gillet','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'FRA_VES', short: 'VES', name: 'Vesoul HSF', stadium: 'René Hologne',
        reputation: 46, budget: 0.25, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('S.Leblanc','KL',26,48,51,0,0,0,46,41,1,0),P('J.Barre','KL',19,42,45,0,0,0,46,41,3,0),P('M.Weber','DEF',25,47,50,0,0,0,46,41,1,0),P('L.Klein','DEF',28,47,50,0,0,0,46,41,1,0),P('T.Bazin','DEF',27,47,50,0,0,0,46,41,1,0),P('Cyrille L\'Helgouac\'h','DEF',31,47,74,0,0,0,46,41,1,0),P('A.Schmitt','DEF',23,46,49,0,0,0,46,41,2,0),P('N.Mallet','DEF',21,45,48,0,0,0,46,41,3,0),P('C.Bourgeois','OS',25,48,51,0,0,0,46,41,1,0),P('D.Lenoir','OS',24,47,50,0,0,0,46,41,1,0),P('F.Guichard','OS',29,47,50,0,0,0,46,41,1,0),P('P.Evrard','OS',26,47,50,0,0,0,46,41,1,0),P('B.Millet','OS',22,46,49,0,0,0,46,41,2,0),P('G.Allard','OS',23,46,49,0,0,0,46,41,3,0),P('R.Germain','FV',25,49,52,0,0,0,46,41,1,0),P('K.Riou','FV',22,47,50,0,0,0,46,41,1,0),P('O.Perrier','FV',27,47,50,0,0,0,46,41,2,0)
        ]
      },
      {
        id: 'FRA_SCH', short: 'SCH', name: 'SC Schiltigheim', stadium: 'Aar Stadium',
        reputation: 47, budget: 0.28, kit1: ['#16a34a','#ffffff'], kit2: ['#ffffff','#16a34a'], pattern: 'plain',
        players: [
          P('L.Muller','KL',25,49,52,0,0,0,47,42,1,0),P('M.Fischer','KL',20,43,46,0,0,0,47,42,3,0),P('S.Schneider','DEF',26,48,51,0,0,0,47,42,1,0),P('J.Hoffmann','DEF',24,48,51,0,0,0,47,42,1,0),P('A.Keller','DEF',28,48,51,0,0,0,47,42,1,0),P('N.Becker','DEF',25,47,50,0,0,0,47,42,2,0),P('Hervé Louis-Marie','DEF',30,47,56,0,0,0,47,42,1,0),P('T.Jung','DEF',22,46,49,0,0,0,47,42,3,0),P('C.Wagner','OS',26,49,52,0,0,0,47,42,1,0),P('D.Weiss','OS',23,48,51,0,0,0,47,42,1,0),P('F.Kuhn','OS',29,48,51,0,0,0,47,42,1,0),P('P.Fuchs','OS',24,47,50,0,0,0,47,42,1,0),P('G.Walter','OS',25,47,50,0,0,0,47,42,2,0),P('B.Wolf','OS',21,46,49,0,0,0,47,42,3,0),P('R.Bauer','FV',24,50,53,0,0,0,47,42,1,0),P('K.Kraus','FV',22,48,51,0,0,0,47,42,1,0),P('O.Lang','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'FRA_COLM', short: 'COL', name: 'SR Colmar', stadium: 'Colmar Stadium',
        reputation: 48, budget: 0.34, kit1: ['#16a34a','#ffffff'], kit2: ['#ffffff','#16a34a'], pattern: 'plain',
        players: [
          P('S.Zimmermann','KL',26,50,53,0,0,0,48,43,1,0),P('J.Hartmann','KL',19,44,47,0,0,0,48,43,3,0),P('M.Richter','DEF',25,49,52,0,0,0,48,43,1,0),P('L.Braun','DEF',28,49,52,0,0,0,48,43,1,0),P('T.Lehmann','DEF',27,49,52,0,0,0,48,43,1,0),P('A.Hofmann','DEF',23,48,51,0,0,0,48,43,1,0),P('N.Werner','DEF',21,47,50,0,0,0,48,43,3,0),P('Laurent Pierotti','DEF',30,47,57,0,0,0,48,43,3,0),P('C.Koch','OS',25,50,53,0,0,0,48,43,1,0),P('D.Schulz','OS',24,49,52,0,0,0,48,43,1,0),P('F.Neumann','OS',29,49,52,0,0,0,48,43,1,0),P('P.Krueger','OS',26,49,52,0,0,0,48,43,1,0),P('B.Schwarz','OS',22,48,51,0,0,0,48,43,2,0),P('G.Frank','OS',23,48,51,0,0,0,48,43,2,0),P('R.Beck','FV',25,51,54,0,0,0,48,43,1,0),P('K.Graf','FV',22,49,52,0,0,0,48,43,1,0),P('O.Vogel','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      },
      {
        id: 'FRA_MAU', short: 'MAU', name: 'US Maubeuge', stadium: 'Léo Lagrange M.',
        reputation: 46, budget: 0.25, kit1: ['#16a34a','#facc15'], kit2: ['#ffffff','#16a34a'], pattern: 'plain',
        players: [
          P('L.Blondel','KL',25,48,51,0,0,0,46,41,1,0),P('M.Delmas','KL',20,42,45,0,0,0,46,41,3,0),P('S.Tanguy','DEF',26,47,50,0,0,0,46,41,1,0),P('J.Boudet','DEF',24,47,50,0,0,0,46,41,1,0),P('A.Perron','DEF',28,47,50,0,0,0,46,41,1,0),P('N.Lafon','DEF',25,46,49,0,0,0,46,41,1,0),P('T.Berthelot','DEF',22,45,48,0,0,0,46,41,2,0),P('C.Mace','OS',26,48,51,0,0,0,46,41,1,0),P('D.Chauvet','OS',23,47,50,0,0,0,46,41,1,0),P('F.Imbert','OS',29,47,50,0,0,0,46,41,1,0),P('P.Beguin','OS',24,46,49,0,0,0,46,41,1,0),P('G.Vidal','OS',25,46,49,0,0,0,46,41,2,0),P('B.Colomb','OS',21,45,48,0,0,0,46,41,3,0),P('R.Laporte','FV',24,49,52,0,0,0,46,41,1,0),P('K.Pichon','FV',22,47,50,0,0,0,46,41,1,0),P('O.Raynaud','FV',27,47,50,0,0,0,46,41,2,0)
        ]
      },
      {
        id: 'FRA_CAM', short: 'CMB', name: 'AC Cambrai', stadium: 'Stade de la Liberté',
        reputation: 46, budget: 0.26, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('S.Brossard','KL',26,48,51,0,0,0,46,41,1,0),P('J.Dufour','KL',19,42,45,0,0,0,46,41,3,0),P('Frédéric Persoon','DEF',32,49,61,0,0,0,46,41,1,0),P('M.Prieur','DEF',25,47,50,0,0,0,46,41,1,0),P('L.Sabatier','DEF',28,47,50,0,0,0,46,41,1,0),P('T.Ferrand','DEF',27,47,50,0,0,0,46,41,1,0),P('A.Chabert','DEF',23,46,49,0,0,0,46,41,2,0),P('N.Gourdon','DEF',21,45,48,0,0,0,46,41,3,0),P('C.Delrieu','OS',25,48,51,0,0,0,46,41,1,0),P('D.Benoist','OS',24,47,50,0,0,0,46,41,1,0),P('F.Fournier','OS',29,47,50,0,0,0,46,41,1,0),P('P.Moulin','OS',26,47,50,0,0,0,46,41,1,0),P('B.Girard','OS',22,46,49,0,0,0,46,41,2,0),P('G.Monnier','OS',23,46,49,0,0,0,46,41,3,0),P('R.Pons','FV',25,49,52,0,0,0,46,41,1,0),P('K.Roux','FV',22,47,50,0,0,0,46,41,1,0),P('O.Martel','FV',27,47,50,0,0,0,46,41,2,0)
        ]
      }
    ]
  });

  FGM.Registry.registerLeague({
    id: 'FRA_4_B', countryId: 'FRA', tier: 4, splitPhase: false,
    name: { tr: 'Fransa CFA — B Grubu (Paris/Merkez)', en: 'French CFA — Group B' },
    reputation: 49, promotionCount: 1, relegationCount: 0,
    clubs: [
      {
        id: 'FRA_PFC', short: 'PFC', name: 'Paris FC', stadium: 'Stade Déjerine',
        reputation: 52, budget: 0.55, kit1: ['#1e3a8a','#ffffff'], kit2: ['#ffffff','#1e3a8a'], pattern: 'plain',
        players: [
          P('M.Vercoutre','KL',25,54,57,0,0,0,52,47,1,0),P('J.Demarest','KL',20,47,50,0,0,0,52,47,3,0),P('S.Cisse','DEF',26,53,56,0,0,0,52,47,1,0),P('L.Diallo','DEF',24,53,56,0,0,0,52,47,1,0),P('A.Traore','DEF',28,53,56,0,0,0,52,47,1,0),P('N.Kone','DEF',25,52,55,0,0,0,52,47,1,0),P('T.Keita','DEF',22,51,54,0,0,0,52,47,2,0),P('C.Diaby','OS',26,54,57,0,0,0,52,47,1,0),P('D.Sissoko','OS',23,53,56,0,0,0,52,47,1,0),P('F.Toure','OS',29,53,56,0,0,0,52,47,1,0),P('P.Sylla','OS',24,52,55,0,0,0,52,47,1,0),P('G.Coulibaly','OS',25,52,55,0,0,0,52,47,2,0),P('B.Camara','OS',21,51,54,0,0,0,52,47,3,0),P('R.Bamba','FV',24,55,58,0,0,0,52,47,1,0),P('K.Diarra','FV',22,53,56,0,0,0,52,47,1,0),P('O.Sangare','FV',27,53,56,0,0,0,52,47,2,0)
        ]
      },
      {
        id: 'FRA_RED', short: 'RED', name: 'Red Star 93', stadium: 'Stade Bauer',
        reputation: 51, budget: 0.50, kit1: ['#16a34a','#ffffff'], kit2: ['#ffffff','#16a34a'], pattern: 'plain',
        players: [
          P('S.Meunier','KL',26,53,56,0,0,0,51,46,1,0),P('J.Brunet','KL',19,46,49,0,0,0,51,46,3,0),P('M.Vasseur','DEF',25,52,55,0,0,0,51,46,1,0),P('L.Lemoine','DEF',28,52,55,0,0,0,51,46,1,0),P('T.Guillot','DEF',27,52,55,0,0,0,51,46,1,0),P('A.Giraud','DEF',23,51,54,0,0,0,51,46,1,0),P('N.Benoit','DEF',21,50,53,0,0,0,51,46,3,0),P('C.Fournier','OS',25,53,56,0,0,0,51,46,1,0),P('D.Lacroix','OS',24,52,55,0,0,0,51,46,1,0),P('F.Roy','OS',29,52,55,0,0,0,51,46,1,0),P('P.Moreau','OS',26,52,55,0,0,0,51,46,1,0),P('B.Dupont','OS',22,51,54,0,0,0,51,46,2,0),P('G.Lefebvre','OS',23,51,54,0,0,0,51,46,2,0),P('R.Mercier','FV',25,54,57,0,0,0,51,46,1,0),P('K.Laurent','FV',22,52,55,0,0,0,51,46,1,0),P('O.Simon','FV',27,52,55,0,0,0,51,46,2,0)
        ]
      },
      {
        id: 'FRA_TOU_F', short: 'TRS_F', name: 'Tours FC', stadium: 'Vallée du Cher',
        reputation: 51, budget: 0.52, kit1: ['#38bdf8','#111827'], kit2: ['#ffffff','#38bdf8'], pattern: 'plain',
        players: [
          P('L.Raimbault','KL',25,53,56,0,0,0,51,46,1,0),P('M.Perrin','KL',20,46,49,0,0,0,51,46,3,0),P('S.Gautier','DEF',26,52,55,0,0,0,51,46,1,0),P('J.Marchand','DEF',24,52,55,0,0,0,51,46,1,0),P('A.Duval','DEF',28,52,55,0,0,0,51,46,1,0),P('N.Lemaire','DEF',25,51,54,0,0,0,51,46,1,0),P('T.Denis','DEF',22,50,53,0,0,0,51,46,2,0),P('C.Noel','OS',26,53,56,0,0,0,51,46,1,0),P('D.Meyer','OS',23,52,55,0,0,0,51,46,1,0),P('F.Lucas','OS',29,52,55,0,0,0,51,46,1,0),P('P.Blanchard','OS',24,51,54,0,0,0,51,46,1,0),P('G.Barbier','OS',25,51,54,0,0,0,51,46,2,0),P('B.Brun','OS',21,50,53,0,0,0,51,46,3,0),P('R.Arnaud','FV',24,54,57,0,0,0,51,46,1,0),P('K.Vidal','FV',22,52,55,0,0,0,51,46,1,0),P('O.Picard','FV',27,52,55,0,0,0,51,46,2,0)
        ]
      },
      {
        id: 'FRA_ORL', short: 'ORL', name: 'US Orléans', stadium: 'Stade de la Source',
        reputation: 50, budget: 0.45, kit1: ['#facc15','#dc2626'], kit2: ['#ffffff','#dc2626'], pattern: 'stripe',
        players: [
          P('S.Roger','KL',26,52,55,0,0,0,50,45,1,0),P('J.Roche','KL',19,45,48,0,0,0,50,45,3,0),P('M.Gaillard','DEF',25,51,54,0,0,0,50,45,1,0),P('L.Riviere','DEF',28,51,54,0,0,0,50,45,1,0),P('T.Renard','DEF',27,51,54,0,0,0,50,45,1,0),P('A.Colin','DEF',23,50,53,0,0,0,50,45,1,0),P('N.Pierre','DEF',21,49,52,0,0,0,50,45,3,0),P('Alain Poirot','DEF',34,49,57,0,0,0,50,45,3,0),P('C.Fabre','OS',25,52,55,0,0,0,50,45,1,0),P('D.Aubry','OS',24,51,54,0,0,0,50,45,1,0),P('F.Rey','OS',29,51,54,0,0,0,50,45,1,0),P('P.Payet','OS',26,51,54,0,0,0,50,45,1,0),P('B.Leclerc','OS',22,50,53,0,0,0,50,45,2,0),P('G.Rolland','OS',23,50,53,0,0,0,50,45,2,0),P('R.Guillaume','FV',25,53,56,0,0,0,50,45,1,0),P('K.Berger','FV',22,51,54,0,0,0,50,45,1,0),P('O.Carpentier','FV',27,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'FRA_LUS', short: 'LUS', name: 'US Lusitanos', stadium: 'Adolphe Chéron',
        reputation: 49, budget: 0.38, kit1: ['#dc2626','#16a34a'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('L.Da Silva','KL',25,51,54,0,0,0,49,44,1,0),P('M.Ferreira','KL',20,45,48,0,0,0,49,44,3,0),P('S.Pereira','DEF',26,50,53,0,0,0,49,44,1,0),P('J.Rodrigues','DEF',24,50,53,0,0,0,49,44,1,0),P('A.Martins','DEF',28,50,53,0,0,0,49,44,1,0),P('Pascal Michel','DEF',28,50,54,0,0,0,49,44,1,0),P('N.Fernandes','DEF',25,49,52,0,0,0,49,44,2,0),P('T.Sousa','DEF',22,48,51,0,0,0,49,44,3,0),P('C.Oliveira','OS',26,51,54,0,0,0,49,44,1,0),P('D.Costa','OS',23,50,53,0,0,0,49,44,1,0),P('F.Ribeiro','OS',29,50,53,0,0,0,49,44,1,0),P('P.Marques','OS',24,49,52,0,0,0,49,44,1,0),P('G.Alves','OS',25,49,52,0,0,0,49,44,2,0),P('B.Lopes','OS',21,48,51,0,0,0,49,44,3,0),P('R.Gomes','FV',24,52,55,0,0,0,49,44,1,0),P('K.Carvalho','FV',22,50,53,0,0,0,49,44,1,0),P('O.Mendes','FV',27,50,53,0,0,0,49,44,2,0)
        ]
      },
      {
        id: 'FRA_ESS', short: 'ESS', name: 'Entente SSG', stadium: 'Michel Hidalgo',
        reputation: 49, budget: 0.40, kit1: ['#38bdf8','#ffffff'], kit2: ['#ffffff','#38bdf8'], pattern: 'plain',
        players: [
          P('S.Sanchez','KL',26,51,54,0,0,0,49,44,1,0),P('J.Dupuis','KL',19,45,48,0,0,0,49,44,3,0),P('M.Moulin','DEF',25,50,53,0,0,0,49,44,1,0),P('L.Deschamps','DEF',28,50,53,0,0,0,49,44,1,0),P('T.Baron','DEF',27,50,53,0,0,0,49,44,1,0),P('Cédric Charlet','DEF',29,50,54,0,0,0,49,44,1,0),P('A.Fontaine','DEF',23,49,52,0,0,0,49,44,2,0),P('N.Jacques','DEF',21,48,51,0,0,0,49,44,3,0),P('C.Prevost','OS',25,51,54,0,0,0,49,44,1,0),P('D.Hubert','OS',24,50,53,0,0,0,49,44,1,0),P('F.Poirier','OS',29,50,53,0,0,0,49,44,1,0),P('P.Huet','OS',26,50,53,0,0,0,49,44,1,0),P('B.Lemoine','OS',22,49,52,0,0,0,49,44,2,0),P('G.Charles','OS',23,49,52,0,0,0,49,44,3,0),P('R.Gilbert','FV',25,52,55,0,0,0,49,44,1,0),P('K.Poulain','FV',22,50,53,0,0,0,49,44,1,0),P('O.Adam','FV',27,50,53,0,0,0,49,44,2,0)
        ]
      },
      {
        id: 'FRA_POI', short: 'POI', name: 'AS Poissy', stadium: 'Léo Lagrange P.',
        reputation: 48, budget: 0.34, kit1: ['#facc15','#1d4ed8'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('L.Paris','KL',25,50,53,0,0,0,48,43,1,0),P('M.Bertin','KL',20,44,47,0,0,0,48,43,3,0),P('S.Boucher','DEF',26,49,52,0,0,0,48,43,1,0),P('J.Maillard','DEF',24,49,52,0,0,0,48,43,1,0),P('A.Charpentier','DEF',28,49,52,0,0,0,48,43,1,0),P('N.Olivier','DEF',25,48,51,0,0,0,48,43,1,0),P('T.Jacob','DEF',22,47,50,0,0,0,48,43,2,0),P('C.Delacroix','OS',26,50,53,0,0,0,48,43,1,0),P('D.Pichon','OS',23,49,52,0,0,0,48,43,1,0),P('F.Philippe','OS',29,49,52,0,0,0,48,43,1,0),P('P.Paul','OS',24,48,51,0,0,0,48,43,1,0),P('G.Lamy','OS',25,48,51,0,0,0,48,43,2,0),P('B.Lebrun','OS',21,47,50,0,0,0,48,43,3,0),P('R.Vasseur','FV',24,51,54,0,0,0,48,43,1,0),P('K.Perrot','FV',22,49,52,0,0,0,48,43,1,0),P('O.Renault','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      },
      {
        id: 'FRA_MAN', short: 'MNT_F', name: 'FC Mantes', stadium: 'Aimé Bergeal',
        reputation: 47, budget: 0.30, kit1: ['#facc15','#dc2626'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('S.Menard','KL',26,49,52,0,0,0,47,42,1,0),P('J.Marty','KL',19,43,46,0,0,0,47,42,3,0),P('Thomas Katanovic','DEF',27,50,59,0,0,0,47,42,1,0),P('M.Chauvin','DEF',25,48,51,0,0,0,47,42,1,0),P('L.Bigot','DEF',28,48,51,0,0,0,47,42,1,0),P('T.Boulanger','DEF',27,48,51,0,0,0,47,42,1,0),P('A.Bouvier','DEF',23,47,50,0,0,0,47,42,2,0),P('N.Vallee','DEF',21,46,49,0,0,0,47,42,3,0),P('C.Caron','OS',25,49,52,0,0,0,47,42,1,0),P('D.Collet','OS',24,48,51,0,0,0,47,42,1,0),P('F.Pasquier','OS',29,48,51,0,0,0,47,42,1,0),P('P.Leveque','OS',26,48,51,0,0,0,47,42,1,0),P('B.Cordier','OS',22,47,50,0,0,0,47,42,2,0),P('G.Peltier','OS',23,47,50,0,0,0,47,42,3,0),P('R.Hamon','FV',25,50,53,0,0,0,47,42,1,0),P('K.Leduc','FV',22,48,51,0,0,0,47,42,1,0),P('O.Delorme','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'FRA_SEN', short: 'SEN', name: 'US Sénart-Moissy', stadium: 'André Trémet',
        reputation: 47, budget: 0.30, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('L.Besson','KL',25,49,52,0,0,0,47,42,1,0),P('M.Tessier','KL',20,43,46,0,0,0,47,42,3,0),P('Mickaël Le Maire','DEF',25,50,59,0,0,0,47,42,1,0),P('S.Gillet','DEF',26,48,51,0,0,0,47,42,1,0),P('J.Leblanc','DEF',24,48,51,0,0,0,47,42,1,0),P('A.Barre','DEF',28,48,51,0,0,0,47,42,1,0),P('N.Mallet','DEF',25,47,50,0,0,0,47,42,2,0),P('T.Bazin','DEF',22,46,49,0,0,0,47,42,3,0),P('C.Bourgeois','OS',26,49,52,0,0,0,47,42,1,0),P('D.Lenoir','OS',23,48,51,0,0,0,47,42,1,0),P('F.Guichard','OS',29,48,51,0,0,0,47,42,1,0),P('P.Evrard','OS',24,47,50,0,0,0,47,42,1,0),P('G.Allard','OS',25,47,50,0,0,0,47,42,2,0),P('B.Millet','OS',21,46,49,0,0,0,47,42,3,0),P('R.Germain','FV',24,50,53,0,0,0,47,42,1,0),P('K.Riou','FV',22,48,51,0,0,0,47,42,1,0),P('O.Perrier','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'FRA_DRA', short: 'DRA', name: 'JA Drancy', stadium: 'Charles Sage',
        reputation: 46, budget: 0.26, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('S.Blondel','KL',26,48,51,0,0,0,46,41,1,0),P('J.Delmas','KL',19,42,45,0,0,0,46,41,3,0),P('Younous Oumouri','DEF',26,50,56,0,0,0,46,41,1,0),P('M.Tanguy','DEF',25,47,50,0,0,0,46,41,1,0),P('L.Boudet','DEF',28,47,50,0,0,0,46,41,1,0),P('T.Berthelot','DEF',27,47,50,0,0,0,46,41,1,0),P('A.Perron','DEF',23,46,49,0,0,0,46,41,2,0),P('N.Lafon','DEF',21,45,48,0,0,0,46,41,3,0),P('C.Mace','OS',25,48,51,0,0,0,46,41,1,0),P('D.Chauvet','OS',24,47,50,0,0,0,46,41,1,0),P('F.Imbert','OS',29,47,50,0,0,0,46,41,1,0),P('P.Beguin','OS',26,47,50,0,0,0,46,41,1,0),P('B.Colomb','OS',22,46,49,0,0,0,46,41,2,0),P('G.Laporte','OS',23,46,49,0,0,0,46,41,3,0),P('R.Raynaud','FV',25,49,52,0,0,0,46,41,1,0),P('K.Brossard','FV',22,47,50,0,0,0,46,41,1,0),P('O.Dufour','FV',27,47,50,0,0,0,46,41,2,0)
        ]
      },
      {
        id: 'FRA_IVR', short: 'IVR', name: 'US Ivry', stadium: 'Edouard Clerville',
        reputation: 47, budget: 0.28, kit1: ['#dc2626','#111827'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('L.Prieur','KL',25,49,52,0,0,0,47,42,1,0),P('M.Sabatier','KL',20,43,46,0,0,0,47,42,3,0),P('Stéphane Blondeau','DEF',33,52,72,0,0,0,47,42,1,0),P('S.Chabert','DEF',26,48,51,0,0,0,47,42,1,0),P('J.Ferrand','DEF',24,48,51,0,0,0,47,42,1,0),P('A.Gourdon','DEF',28,48,51,0,0,0,47,42,1,0),P('N.Benoist','DEF',25,47,50,0,0,0,47,42,2,0),P('T.Delrieu','DEF',22,46,49,0,0,0,47,42,3,0),P('C.Monnier','OS',26,49,52,0,0,0,47,42,1,0),P('D.Pons','OS',23,48,51,0,0,0,47,42,1,0),P('F.Martel','OS',29,48,51,0,0,0,47,42,1,0),P('P.Guillot','OS',24,47,50,0,0,0,47,42,1,0),P('G.Clement','OS',25,47,50,0,0,0,47,42,2,0),P('B.Dumas','OS',21,46,49,0,0,0,47,42,3,0),P('R.Garnier','FV',24,50,53,0,0,0,47,42,1,0),P('K.Chevalier','FV',22,48,51,0,0,0,47,42,1,0),P('O.Mercier','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'FRA_BOU_C', short: 'BGS', name: 'FC Bourges', stadium: 'Jacques Rimbault',
        reputation: 48, budget: 0.34, kit1: ['#dc2626','#1e3a8a'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('S.Faure','KL',26,50,53,0,0,0,48,43,1,0),P('J.Blanc','KL',19,44,47,0,0,0,48,43,3,0),P('M.Guerin','DEF',25,49,52,0,0,0,48,43,1,0),P('L.Boyer','DEF',28,49,52,0,0,0,48,43,1,0),P('T.Legrand','DEF',27,49,52,0,0,0,48,43,1,0),P('A.Francois','DEF',23,48,51,0,0,0,48,43,1,0),P('N.Gauthier','DEF',21,47,50,0,0,0,48,43,3,0),P('C.Perrin','OS',25,50,53,0,0,0,48,43,1,0),P('D.Robin','OS',24,49,52,0,0,0,48,43,1,0),P('F.Morin','OS',29,49,52,0,0,0,48,43,1,0),P('P.Henry','OS',26,49,52,0,0,0,48,43,1,0),P('B.Nicolas','OS',22,48,51,0,0,0,48,43,2,0),P('G.Roussel','OS',23,48,51,0,0,0,48,43,2,0),P('R.Mathieu','FV',25,51,54,0,0,0,48,43,1,0),P('K.Gautier','FV',22,49,52,0,0,0,48,43,1,0),P('O.Masson','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      }
    ]
  });

  FGM.Registry.registerLeague({
    id: 'FRA_4_C', countryId: 'FRA', tier: 4, splitPhase: false,
    name: { tr: 'Fransa CFA — C Grubu (Güney)', en: 'French CFA — Group C' },
    reputation: 49, promotionCount: 1, relegationCount: 0,
    clubs: [
      {
        id: 'FRA_GAZ', short: 'GAZ', name: 'Gazélec Ajaccio', stadium: 'Ange Casanova',
        reputation: 52, budget: 0.55, kit1: ['#dc2626','#1d4ed8'], kit2: ['#ffffff','#1d4ed8'], pattern: 'half',
        players: [
          P('C.Santini','KL',26,54,57,0,0,0,52,47,1,0),P('J.Luciani','KL',20,47,50,0,0,0,52,47,3,0),P('M.Mattei','DEF',25,53,56,0,0,0,52,47,1,0),P('L.Poggi','DEF',28,53,56,0,0,0,52,47,1,0),P('T.Rossi','DEF',27,52,55,0,0,0,52,47,1,0),P('Jean-François Giorgi','DEF',25,52,56,0,0,0,52,47,1,0),P('A.Filippi','DEF',23,51,54,0,0,0,52,47,2,0),P('N.Grimaldi','DEF',21,50,53,0,0,0,52,47,3,0),P('P.Casanova','OS',25,54,57,0,0,0,52,47,1,0),P('F.Albertini','OS',24,53,56,0,0,0,52,47,1,0),P('G.Taddei','OS',29,53,56,0,0,0,52,47,1,0),P('D.Colonna','OS',26,52,55,0,0,0,52,47,1,0),P('B.Franceschi','OS',22,51,54,0,0,0,52,47,2,0),P('S.Paoli','OS',23,51,54,0,0,0,52,47,3,0),P('R.Orsini','FV',25,55,58,0,0,0,52,47,1,0),P('K.Graziani','FV',22,53,56,0,0,0,52,47,1,0),P('O.Susini','FV',27,53,56,0,0,0,52,47,2,0)
        ]
      },
      {
        id: 'FRA_TLN', short: 'TLN', name: 'SC Toulon', stadium: 'Bon Rencontre',
        reputation: 51, budget: 0.50, kit1: ['#facc15','#1d4ed8'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('S.Marchand','KL',25,53,56,0,0,0,51,46,1,0),P('J.Duval','KL',20,46,49,0,0,0,51,46,3,0),P('M.Denis','DEF',26,52,55,0,0,0,51,46,1,0),P('L.Lemaire','DEF',24,52,55,0,0,0,51,46,1,0),P('A.Noel','DEF',28,52,55,0,0,0,51,46,1,0),P('Gilles Petrucci','DEF',33,52,68,0,0,0,51,46,1,0),P('N.Lucas','DEF',25,51,54,0,0,0,51,46,2,0),P('T.Meyer','DEF',22,50,53,0,0,0,51,46,3,0),P('C.Brun','OS',26,53,56,0,0,0,51,46,1,0),P('D.Blanchard','OS',23,52,55,0,0,0,51,46,1,0),P('F.Barbier','OS',29,52,55,0,0,0,51,46,1,0),P('P.Vidal','OS',24,51,54,0,0,0,51,46,1,0),P('G.Picard','OS',25,51,54,0,0,0,51,46,2,0),P('B.Arnaud','OS',21,50,53,0,0,0,51,46,3,0),P('R.Roger','FV',24,54,57,0,0,0,51,46,1,0),P('K.Roche','FV',22,52,55,0,0,0,51,46,1,0),P('O.Gaillard','FV',27,52,55,0,0,0,51,46,2,0)
        ]
      },
      {
        id: 'FRA_FRE', short: 'FRE', name: 'Étoile Fréjus', stadium: 'Pourcin',
        reputation: 49, budget: 0.38, kit1: ['#1d4ed8','#dc2626'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('L.Riviere','KL',26,51,54,0,0,0,49,44,1,0),P('M.Colin','KL',19,45,48,0,0,0,49,44,3,0),P('Alexandre Moreno','DEF',24,53,57,0,0,0,49,44,1,0),P('S.Renard','DEF',25,50,53,0,0,0,49,44,1,0),P('J.Pierre','DEF',28,50,53,0,0,0,49,44,1,0),P('T.Aubry','DEF',27,50,53,0,0,0,49,44,1,0),P('A.Fabre','DEF',23,49,52,0,0,0,49,44,2,0),P('N.Rey','DEF',21,48,51,0,0,0,49,44,3,0),P('C.Leclerc','OS',25,51,54,0,0,0,49,44,1,0),P('D.Payet','OS',24,50,53,0,0,0,49,44,1,0),P('F.Rolland','OS',29,50,53,0,0,0,49,44,1,0),P('P.Guillaume','OS',26,50,53,0,0,0,49,44,1,0),P('B.Leclercq','OS',22,49,52,0,0,0,49,44,2,0),P('G.Berger','OS',23,49,52,0,0,0,49,44,3,0),P('R.Carpentier','FV',25,52,55,0,0,0,49,44,1,0),P('K.Sanchez','FV',22,50,53,0,0,0,49,44,1,0),P('O.Dupuis','FV',27,50,53,0,0,0,49,44,2,0)
        ]
      },
      {
        id: 'FRA_HYE', short: 'HYE', name: 'Hyères FC', stadium: 'Perruc',
        reputation: 48, budget: 0.32, kit1: ['#facc15','#1d4ed8'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('S.Moulin','KL',25,50,53,0,0,0,48,43,1,0),P('J.Deschamps','KL',20,44,47,0,0,0,48,43,3,0),P('M.Fontaine','DEF',26,49,52,0,0,0,48,43,1,0),P('L.Baron','DEF',24,49,52,0,0,0,48,43,1,0),P('A.Jacques','DEF',28,49,52,0,0,0,48,43,1,0),P('N.Hubert','DEF',25,48,51,0,0,0,48,43,1,0),P('T.Prevost','DEF',22,47,50,0,0,0,48,43,2,0),P('C.Poirier','OS',26,50,53,0,0,0,48,43,1,0),P('D.Lemoine','OS',23,49,52,0,0,0,48,43,1,0),P('F.Huet','OS',29,49,52,0,0,0,48,43,1,0),P('P.Gilbert','OS',24,48,51,0,0,0,48,43,1,0),P('G.Poulain','OS',25,48,51,0,0,0,48,43,2,0),P('B.Charles','OS',21,47,50,0,0,0,48,43,3,0),P('R.Adam','FV',24,51,54,0,0,0,48,43,1,0),P('K.Paris','FV',22,49,52,0,0,0,48,43,1,0),P('O.Bertin','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      },
      {
        id: 'FRA_MRG', short: 'MRG', name: 'US Marignane', stadium: 'Saint-Exupéry',
        reputation: 47, budget: 0.30, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('L.Boucher','KL',26,49,52,0,0,0,47,42,1,0),P('M.Maillard','KL',19,43,46,0,0,0,47,42,3,0),P('S.Charpentier','DEF',25,48,51,0,0,0,47,42,1,0),P('J.Jacob','DEF',28,48,51,0,0,0,47,42,1,0),P('T.Delacroix','DEF',27,48,51,0,0,0,47,42,1,0),P('A.Olivier','DEF',23,47,50,0,0,0,47,42,1,0),P('N.Pichon','DEF',21,46,49,0,0,0,47,42,3,0),P('C.Philippe','OS',25,49,52,0,0,0,47,42,1,0),P('D.Lebrun','OS',24,48,51,0,0,0,47,42,1,0),P('F.Paul','OS',29,48,51,0,0,0,47,42,1,0),P('P.Vasseur','OS',26,48,51,0,0,0,47,42,1,0),P('B.Lamy','OS',22,47,50,0,0,0,47,42,2,0),P('G.Perrot','OS',23,47,50,0,0,0,47,42,2,0),P('R.Renault','FV',25,50,53,0,0,0,47,42,1,0),P('K.Menard','FV',22,48,51,0,0,0,47,42,1,0),P('O.Marty','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'FRA_LIB', short: 'LIB', name: 'FC Libourne', stadium: 'Jean-Antoine Moueix',
        reputation: 49, budget: 0.40, kit1: ['#38bdf8','#111827'], kit2: ['#ffffff','#38bdf8'], pattern: 'plain',
        players: [
          P('S.Chauvin','KL',25,51,54,0,0,0,49,44,1,0),P('J.Bigot','KL',20,45,48,0,0,0,49,44,3,0),P('Erwan Guyot','DEF',28,53,68,0,0,0,49,44,1,0),P('M.Bouvier','DEF',26,50,53,0,0,0,49,44,1,0),P('L.Boulanger','DEF',24,50,53,0,0,0,49,44,1,0),P('A.Vallee','DEF',28,50,53,0,0,0,49,44,1,0),P('N.Collet','DEF',25,49,52,0,0,0,49,44,2,0),P('T.Caron','DEF',22,48,51,0,0,0,49,44,3,0),P('C.Pasquier','OS',26,51,54,0,0,0,49,44,1,0),P('D.Cordier','OS',23,50,53,0,0,0,49,44,1,0),P('F.Leveque','OS',29,50,53,0,0,0,49,44,1,0),P('P.Hamon','OS',24,49,52,0,0,0,49,44,1,0),P('G.Leduc','OS',25,49,52,0,0,0,49,44,2,0),P('B.Peltier','OS',21,48,51,0,0,0,49,44,3,0),P('R.Delorme','FV',24,52,55,0,0,0,49,44,1,0),P('K.Besson','FV',22,50,53,0,0,0,49,44,1,0),P('O.Tessier','FV',27,50,53,0,0,0,49,44,2,0)
        ]
      },
      {
        id: 'FRA_STB', short: 'STB', name: 'Stade Bordelais', stadium: 'Sainte-Germaine',
        reputation: 48, budget: 0.34, kit1: ['#111827','#ffffff'], kit2: ['#ffffff','#111827'], pattern: 'plain',
        players: [
          P('L.Gillet','KL',26,50,53,0,0,0,48,43,1,0),P('M.Leblanc','KL',19,44,47,0,0,0,48,43,3,0),P('S.Barre','DEF',25,49,52,0,0,0,48,43,1,0),P('J.Bazin','DEF',28,49,52,0,0,0,48,43,1,0),P('T.Bourgeois','DEF',27,49,52,0,0,0,48,43,1,0),P('A.Mallet','DEF',23,48,51,0,0,0,48,43,1,0),P('N.Lenoir','DEF',21,47,50,0,0,0,48,43,3,0),P('C.Guichard','OS',25,50,53,0,0,0,48,43,1,0),P('D.Millet','OS',24,49,52,0,0,0,48,43,1,0),P('F.Evrard','OS',29,49,52,0,0,0,48,43,1,0),P('P.Germain','OS',26,49,52,0,0,0,48,43,1,0),P('B.Allard','OS',22,48,51,0,0,0,48,43,2,0),P('G.Riou','OS',23,48,51,0,0,0,48,43,2,0),P('R.Perrier','FV',25,51,54,0,0,0,48,43,1,0),P('K.Blondel','FV',22,49,52,0,0,0,48,43,1,0),P('O.Delmas','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      },
      {
        id: 'FRA_BAY', short: 'BAY', name: 'Aviron Bayonnais', stadium: 'Didier Deschamps',
        reputation: 49, budget: 0.38, kit1: ['#38bdf8','#ffffff'], kit2: ['#ffffff','#38bdf8'], pattern: 'plain',
        players: [
          P('S.Tanguy','KL',25,51,54,0,0,0,49,44,1,0),P('J.Boudet','KL',20,45,48,0,0,0,49,44,3,0),P('Frédéric Cissokho','DEF',30,53,64,0,0,0,49,44,1,0),P('M.Perron','DEF',26,50,53,0,0,0,49,44,1,0),P('L.Berthelot','DEF',24,50,53,0,0,0,49,44,1,0),P('A.Lafon','DEF',28,50,53,0,0,0,49,44,1,0),P('N.Chauvet','DEF',25,49,52,0,0,0,49,44,2,0),P('T.Mace','DEF',22,48,51,0,0,0,49,44,3,0),P('C.Imbert','OS',26,51,54,0,0,0,49,44,1,0),P('D.Colomb','OS',23,50,53,0,0,0,49,44,1,0),P('F.Beguin','OS',29,50,53,0,0,0,49,44,1,0),P('P.Raynaud','OS',24,49,52,0,0,0,49,44,1,0),P('G.Brossard','OS',25,49,52,0,0,0,49,44,2,0),P('B.Laporte','OS',21,48,51,0,0,0,49,44,3,0),P('R.Dufour','FV',24,52,55,0,0,0,49,44,1,0),P('K.Prieur','FV',22,50,53,0,0,0,49,44,1,0),P('O.Sabatier','FV',27,50,53,0,0,0,49,44,2,0)
        ]
      },
      {
        id: 'FRA_TAR', short: 'TAR_F', name: 'Tarbes Pyrénées', stadium: 'Maurice Trélut',
        reputation: 47, budget: 0.28, kit1: ['#dc2626','#ffffff'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('L.Chabert','KL',26,49,52,0,0,0,47,42,1,0),P('M.Ferrand','KL',19,43,46,0,0,0,47,42,3,0),P('Rodolphe Jégouzo','DEF',25,53,59,0,0,0,47,42,1,0),P('S.Gourdon','DEF',25,48,51,0,0,0,47,42,1,0),P('J.Delrieu','DEF',28,48,51,0,0,0,47,42,1,0),P('T.Monnier','DEF',27,48,51,0,0,0,47,42,1,0),P('A.Benoist','DEF',23,47,50,0,0,0,47,42,2,0),P('N.Pons','DEF',21,46,49,0,0,0,47,42,3,0),P('C.Martel','OS',25,49,52,0,0,0,47,42,1,0),P('D.Dumas','OS',24,48,51,0,0,0,47,42,1,0),P('F.Guillot','OS',29,48,51,0,0,0,47,42,1,0),P('P.Garnier','OS',26,48,51,0,0,0,47,42,1,0),P('B.Clement','OS',22,47,50,0,0,0,47,42,2,0),P('G.Chevalier','OS',23,47,50,0,0,0,47,42,3,0),P('R.Mercier','FV',25,50,53,0,0,0,47,42,1,0),P('K.Faure','FV',22,48,51,0,0,0,47,42,1,0),P('O.Blanc','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'FRA_ROD', short: 'ROD', name: 'Rodez AF', stadium: 'Paul Lignon',
        reputation: 49, budget: 0.38, kit1: ['#dc2626','#facc15'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('S.Guerin','KL',25,51,54,0,0,0,49,44,1,0),P('J.Boyer','KL',20,45,48,0,0,0,49,44,3,0),P('Yann Laymand','DEF',23,53,66,0,0,0,49,44,1,0),P('M.Francois','DEF',26,50,53,0,0,0,49,44,1,0),P('L.Legrand','DEF',24,50,53,0,0,0,49,44,1,0),P('A.Gauthier','DEF',28,50,53,0,0,0,49,44,1,0),P('N.Robin','DEF',25,49,52,0,0,0,49,44,2,0),P('T.Perrin','DEF',22,48,51,0,0,0,49,44,3,0),P('C.Morin','OS',26,51,54,0,0,0,49,44,1,0),P('D.Nicolas','OS',23,50,53,0,0,0,49,44,1,0),P('F.Henry','OS',29,50,53,0,0,0,49,44,1,0),P('P.Mathieu','OS',24,49,52,0,0,0,49,44,1,0),P('G.Gautier','OS',25,49,52,0,0,0,49,44,2,0),P('B.Roussel','OS',21,48,51,0,0,0,49,44,3,0),P('R.Masson','FV',24,52,55,0,0,0,49,44,1,0),P('K.Marchand','FV',22,50,53,0,0,0,49,44,1,0),P('O.Duval','FV',27,50,53,0,0,0,49,44,2,0)
        ]
      },
      {
        id: 'FRA_LUZ', short: 'LUZ', name: 'US Luzenac', stadium: 'Paul Fédou',
        reputation: 47, budget: 0.28, kit1: ['#1d4ed8','#dc2626'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('L.Denis','KL',26,49,52,0,0,0,47,42,1,0),P('M.Lemaire','KL',19,43,46,0,0,0,47,42,3,0),P('José Miguel Bosca','DEF',28,54,56,0,0,0,47,42,1,0),P('S.Noel','DEF',25,48,51,0,0,0,47,42,1,0),P('J.Meyer','DEF',28,48,51,0,0,0,47,42,1,0),P('T.Brun','DEF',27,48,51,0,0,0,47,42,1,0),P('A.Lucas','DEF',23,47,50,0,0,0,47,42,2,0),P('N.Blanchard','DEF',21,46,49,0,0,0,47,42,3,0),P('C.Barbier','OS',25,49,52,0,0,0,47,42,1,0),P('D.Arnaud','OS',24,48,51,0,0,0,47,42,1,0),P('F.Vidal','OS',29,48,51,0,0,0,47,42,1,0),P('P.Roger','OS',26,48,51,0,0,0,47,42,1,0),P('B.Picard','OS',22,47,50,0,0,0,47,42,2,0),P('G.Roche','OS',23,47,50,0,0,0,47,42,3,0),P('R.Gaillard','FV',25,50,53,0,0,0,47,42,1,0),P('K.Riviere','FV',22,48,51,0,0,0,47,42,1,0),P('O.Colin','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'FRA_GAP', short: 'GAP', name: 'Gap HAFC', stadium: 'Provence',
        reputation: 46, budget: 0.26, kit1: ['#1d4ed8','#facc15'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('S.Renard','KL',25,48,51,0,0,0,46,41,1,0),P('J.Pierre','KL',20,42,45,0,0,0,46,41,3,0),P('Ugo Munoz','DEF',23,54,60,0,0,0,46,41,1,0),P('M.Fabre','DEF',26,47,50,0,0,0,46,41,1,0),P('L.Aubry','DEF',24,47,50,0,0,0,46,41,1,0),P('A.Rey','DEF',28,47,50,0,0,0,46,41,1,0),P('N.Payet','DEF',25,46,49,0,0,0,46,41,2,0),P('T.Leclerc','DEF',22,45,48,0,0,0,46,41,3,0),P('C.Rolland','OS',26,48,51,0,0,0,46,41,1,0),P('D.Leclercq','OS',23,47,50,0,0,0,46,41,1,0),P('F.Guillaume','OS',29,47,50,0,0,0,46,41,1,0),P('P.Carpentier','OS',24,46,49,0,0,0,46,41,1,0),P('G.Sanchez','OS',25,46,49,0,0,0,46,41,2,0),P('B.Berger','OS',21,45,48,0,0,0,46,41,3,0),P('R.Dupuis','FV',24,49,52,0,0,0,46,41,1,0),P('K.Moulin','FV',22,47,50,0,0,0,46,41,1,0),P('O.Deschamps','FV',27,47,50,0,0,0,46,41,2,0)
        ]
      }
    ]
  });

  FGM.Registry.registerLeague({
    id: 'FRA_4_D', countryId: 'FRA', tier: 4, splitPhase: false,
    name: { tr: 'Fransa CFA — D Grubu (Batı)', en: 'French CFA — Group D' },
    reputation: 48, promotionCount: 1, relegationCount: 0,
    clubs: [
      {
        id: 'FRA_CHE', short: 'CHR', name: 'AS Cherbourg', stadium: 'Maurice Postaire',
        reputation: 51, budget: 0.48, kit1: ['#38bdf8','#ffffff'], kit2: ['#ffffff','#38bdf8'], pattern: 'plain',
        players: [
          P('L.Fontaine','KL',26,53,56,0,0,0,51,46,1,0),P('M.Baron','KL',19,46,49,0,0,0,51,46,3,0),P('S.Jacques','DEF',25,52,55,0,0,0,51,46,1,0),P('J.Prevost','DEF',28,52,55,0,0,0,51,46,1,0),P('T.Poirier','DEF',27,52,55,0,0,0,51,46,1,0),P('A.Hubert','DEF',23,51,54,0,0,0,51,46,1,0),P('N.Lemoine','DEF',21,50,53,0,0,0,51,46,3,0),P('C.Huet','OS',25,53,56,0,0,0,51,46,1,0),P('D.Charles','OS',24,52,55,0,0,0,51,46,1,0),P('F.Gilbert','OS',29,52,55,0,0,0,51,46,1,0),P('P.Adam','OS',26,52,55,0,0,0,51,46,1,0),P('B.Poulain','OS',22,51,54,0,0,0,51,46,2,0),P('G.Paris','OS',23,51,54,0,0,0,51,46,2,0),P('R.Bertin','FV',25,54,57,0,0,0,51,46,1,0),P('K.Boucher','FV',22,52,55,0,0,0,51,46,1,0),P('O.Maillard','FV',27,52,55,0,0,0,51,46,2,0)
        ]
      },
      {
        id: 'FRA_VAN', short: 'VAN_F', name: 'Vannes OC', stadium: 'La Rabine',
        reputation: 50, budget: 0.44, kit1: ['#111827','#ffffff'], kit2: ['#ffffff','#111827'], pattern: 'plain',
        players: [
          P('S.Le Gall','KL',25,52,55,0,0,0,50,45,1,0),P('J.Le Roux','KL',20,45,48,0,0,0,50,45,3,0),P('Jérôme Audrain','DEF',21,54,63,0,0,0,50,45,1,0),P('M.Kergoat','DEF',26,51,54,0,0,0,50,45,1,0),P('L.Tanguy','DEF',24,51,54,0,0,0,50,45,1,0),P('A.Morvan','DEF',28,51,54,0,0,0,50,45,1,0),P('N.Riou','DEF',25,50,53,0,0,0,50,45,2,0),P('T.Le Goff','DEF',22,49,52,0,0,0,50,45,3,0),P('C.Hamon','OS',26,52,55,0,0,0,50,45,1,0),P('D.Le Pen','OS',23,51,54,0,0,0,50,45,1,0),P('F.Guillemot','OS',29,51,54,0,0,0,50,45,1,0),P('P.Kervadec','OS',24,50,53,0,0,0,50,45,1,0),P('G.Floch','OS',25,50,53,0,0,0,50,45,2,0),P('B.Jego','OS',21,49,52,0,0,0,50,45,3,0),P('R.Abgrall','FV',24,53,56,0,0,0,50,45,1,0),P('K.Le Bras','FV',22,51,54,0,0,0,50,45,1,0),P('O.Corre','FV',27,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'FRA_CARQ', short: 'CRQ', name: 'USJA Carquefou', stadium: 'Moulin Boisseau',
        reputation: 48, budget: 0.34, kit1: ['#16a34a','#ffffff'], kit2: ['#ffffff','#16a34a'], pattern: 'plain',
        players: [
          P('L.Charpentier','KL',26,50,53,0,0,0,48,43,1,0),P('M.Jacob','KL',19,44,47,0,0,0,48,43,3,0),P('Thierry Crétier','DEF',29,54,74,0,0,0,48,43,1,0),P('S.Olivier','DEF',25,49,52,0,0,0,48,43,1,0),P('J.Delacroix','DEF',28,49,52,0,0,0,48,43,1,0),P('T.Philippe','DEF',27,49,52,0,0,0,48,43,1,0),P('A.Pichon','DEF',23,48,51,0,0,0,48,43,2,0),P('N.Lebrun','DEF',21,47,50,0,0,0,48,43,3,0),P('C.Paul','OS',25,50,53,0,0,0,48,43,1,0),P('D.Lamy','OS',24,49,52,0,0,0,48,43,1,0),P('F.Vasseur','OS',29,49,52,0,0,0,48,43,1,0),P('P.Renault','OS',26,49,52,0,0,0,48,43,1,0),P('B.Perrot','OS',22,48,51,0,0,0,48,43,2,0),P('G.Menard','OS',23,48,51,0,0,0,48,43,3,0),P('R.Marty','FV',25,51,54,0,0,0,48,43,1,0),P('K.Chauvin','FV',22,49,52,0,0,0,48,43,1,0),P('O.Bigot','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      },
      {
        id: 'FRA_FON', short: 'FON', name: 'Vendée Fontenay', stadium: 'Emmanuel Murzeau',
        reputation: 48, budget: 0.32, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('S.Bouvier','KL',25,50,53,0,0,0,48,43,1,0),P('J.Boulanger','KL',20,44,47,0,0,0,48,43,3,0),P('Sébastien Lasserre','DEF',22,54,68,0,0,0,48,43,1,0),P('M.Vallee','DEF',26,49,52,0,0,0,48,43,1,0),P('L.Caron','DEF',24,49,52,0,0,0,48,43,1,0),P('A.Collet','DEF',28,49,52,0,0,0,48,43,1,0),P('N.Cordier','DEF',25,48,51,0,0,0,48,43,2,0),P('T.Pasquier','DEF',22,47,50,0,0,0,48,43,3,0),P('C.Leveque','OS',26,50,53,0,0,0,48,43,1,0),P('D.Peltier','OS',23,49,52,0,0,0,48,43,1,0),P('F.Hamon','OS',29,49,52,0,0,0,48,43,1,0),P('P.Delorme','OS',24,48,51,0,0,0,48,43,1,0),P('G.Besson','OS',25,48,51,0,0,0,48,43,2,0),P('B.Leduc','OS',21,47,50,0,0,0,48,43,3,0),P('R.Tessier','FV',24,51,54,0,0,0,48,43,1,0),P('K.Gillet','FV',22,49,52,0,0,0,48,43,1,0),P('O.Leblanc','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      },
      {
        id: 'FRA_HER', short: 'HER', name: 'Les Herbiers', stadium: 'Massabielle',
        reputation: 47, budget: 0.28, kit1: ['#dc2626','#111827'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('L.Barre','KL',26,49,52,0,0,0,47,42,1,0),P('M.Bazin','KL',19,43,46,0,0,0,47,42,3,0),P('Dieudonné N\'Soga','DEF',26,54,67,0,0,0,47,42,1,0),P('S.Mallet','DEF',25,48,51,0,0,0,47,42,1,0),P('J.Bourgeois','DEF',28,48,51,0,0,0,47,42,1,0),P('T.Guichard','DEF',27,48,51,0,0,0,47,42,1,0),P('A.Lenoir','DEF',23,47,50,0,0,0,47,42,2,0),P('N.Millet','DEF',21,46,49,0,0,0,47,42,3,0),P('C.Evrard','OS',25,49,52,0,0,0,47,42,1,0),P('D.Allard','OS',24,48,51,0,0,0,47,42,1,0),P('F.Germain','OS',29,48,51,0,0,0,47,42,1,0),P('P.Perrier','OS',26,48,51,0,0,0,47,42,1,0),P('B.Riou','OS',22,47,50,0,0,0,47,42,2,0),P('G.Blondel','OS',23,47,50,0,0,0,47,42,3,0),P('R.Delmas','FV',25,50,53,0,0,0,47,42,1,0),P('K.Tanguy','FV',22,48,51,0,0,0,47,42,1,0),P('O.Boudet','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'FRA_AVR', short: 'AVR', name: 'US Avranches', stadium: 'René Fenouillère',
        reputation: 47, budget: 0.30, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('S.Perron','KL',25,49,52,0,0,0,47,42,1,0),P('J.Berthelot','KL',20,43,46,0,0,0,47,42,3,0),P('Damien Moreau','DEF',26,55,57,0,0,0,47,42,1,0),P('M.Lafon','DEF',26,48,51,0,0,0,47,42,1,0),P('L.Mace','DEF',24,48,51,0,0,0,47,42,1,0),P('A.Chauvet','DEF',28,48,51,0,0,0,47,42,1,0),P('N.Colomb','DEF',25,47,50,0,0,0,47,42,2,0),P('T.Imbert','DEF',22,46,49,0,0,0,47,42,3,0),P('C.Beguin','OS',26,49,52,0,0,0,47,42,1,0),P('D.Laporte','OS',23,48,51,0,0,0,47,42,1,0),P('F.Raynaud','OS',29,48,51,0,0,0,47,42,1,0),P('P.Dufour','OS',24,47,50,0,0,0,47,42,1,0),P('G.Prieur','OS',25,47,50,0,0,0,47,42,2,0),P('B.Brossard','OS',21,46,49,0,0,0,47,42,3,0),P('R.Sabatier','FV',24,50,53,0,0,0,47,42,1,0),P('K.Chabert','FV',22,48,51,0,0,0,47,42,1,0),P('O.Ferrand','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'FRA_STM', short: 'STM', name: 'US Saint-Malo', stadium: 'Marville',
        reputation: 47, budget: 0.28, kit1: ['#facc15','#111827'], kit2: ['#ffffff','#111827'], pattern: 'plain',
        players: [
          P('L.Gourdon','KL',26,49,52,0,0,0,47,42,1,0),P('M.Delrieu','KL',19,43,46,0,0,0,47,42,3,0),P('S.Benoist','DEF',25,48,51,0,0,0,47,42,1,0),P('J.Monnier','DEF',28,48,51,0,0,0,47,42,1,0),P('T.Martel','DEF',27,48,51,0,0,0,47,42,1,0),P('A.Pons','DEF',23,47,50,0,0,0,47,42,1,0),P('N.Dumas','DEF',21,46,49,0,0,0,47,42,3,0),P('C.Guillot','OS',25,49,52,0,0,0,47,42,1,0),P('D.Clement','OS',24,48,51,0,0,0,47,42,1,0),P('F.Garnier','OS',29,48,51,0,0,0,47,42,1,0),P('P.Mercier','OS',26,48,51,0,0,0,47,42,1,0),P('B.Chevalier','OS',22,47,50,0,0,0,47,42,2,0),P('G.Faure','OS',23,47,50,0,0,0,47,42,2,0),P('R.Blanc','FV',25,50,53,0,0,0,47,42,1,0),P('K.Guerin','FV',22,48,51,0,0,0,47,42,1,0),P('O.Boyer','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'FRA_PLA', short: 'PLA', name: 'Stade Plabennec', stadium: 'Kervéguen',
        reputation: 46, budget: 0.25, kit1: ['#dc2626','#ffffff'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('S.Francois','KL',25,48,51,0,0,0,46,41,1,0),P('J.Legrand','KL',20,42,45,0,0,0,46,41,3,0),P('M.Gauthier','DEF',26,47,50,0,0,0,46,41,1,0),P('L.Perrin','DEF',24,47,50,0,0,0,46,41,1,0),P('A.Robin','DEF',28,47,50,0,0,0,46,41,1,0),P('N.Nicolas','DEF',25,46,49,0,0,0,46,41,1,0),P('T.Morin','DEF',22,45,48,0,0,0,46,41,3,0),P('Henri Ferblantier','DEF',31,45,62,0,0,0,46,41,2,0),P('C.Henry','OS',26,48,51,0,0,0,46,41,1,0),P('D.Roussel','OS',23,47,50,0,0,0,46,41,1,0),P('F.Mathieu','OS',29,47,50,0,0,0,46,41,1,0),P('P.Masson','OS',24,46,49,0,0,0,46,41,1,0),P('G.Marchand','OS',25,46,49,0,0,0,46,41,2,0),P('B.Gautier','OS',21,45,48,0,0,0,46,41,3,0),P('R.Duval','FV',24,49,52,0,0,0,46,41,1,0),P('K.Denis','FV',22,47,50,0,0,0,46,41,1,0),P('O.Lemaire','FV',27,47,50,0,0,0,46,41,2,0)
        ]
      },
      {
        id: 'FRA_PON', short: 'PON', name: 'GSI Pontivy', stadium: 'Faubourg de Verdun',
        reputation: 47, budget: 0.28, kit1: ['#16a34a','#ffffff'], kit2: ['#ffffff','#16a34a'], pattern: 'plain',
        players: [
          P('L.Noel','KL',26,49,52,0,0,0,47,42,1,0),P('M.Meyer','KL',19,43,46,0,0,0,47,42,3,0),P('Christophe Moreau','DEF',23,55,59,0,0,0,47,42,1,0),P('S.Lucas','DEF',25,48,51,0,0,0,47,42,1,0),P('J.Brun','DEF',28,48,51,0,0,0,47,42,1,0),P('T.Barbier','DEF',27,48,51,0,0,0,47,42,1,0),P('A.Blanchard','DEF',23,47,50,0,0,0,47,42,2,0),P('N.Arnaud','DEF',21,46,49,0,0,0,47,42,3,0),P('C.Vidal','OS',25,49,52,0,0,0,47,42,1,0),P('D.Picard','OS',24,48,51,0,0,0,47,42,1,0),P('F.Roger','OS',29,48,51,0,0,0,47,42,1,0),P('P.Gaillard','OS',26,48,51,0,0,0,47,42,1,0),P('B.Roche','OS',22,47,50,0,0,0,47,42,2,0),P('G.Riviere','OS',23,47,50,0,0,0,47,42,3,0),P('R.Colin','FV',25,50,53,0,0,0,47,42,1,0),P('K.Renard','FV',22,48,51,0,0,0,47,42,1,0),P('O.Pierre','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'FRA_CHA', short: 'CHT_F', name: 'SO Châtellerault', stadium: 'La Montée Rouge',
        reputation: 47, budget: 0.28, kit1: ['#dc2626','#ffffff'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('S.Fabre','KL',25,49,52,0,0,0,47,42,1,0),P('J.Aubry','KL',20,43,46,0,0,0,47,42,3,0),P('Walter Rodrigues','DEF',27,55,57,0,0,0,47,42,1,0),P('M.Rey','DEF',26,48,51,0,0,0,47,42,1,0),P('L.Leclerc','DEF',24,48,51,0,0,0,47,42,1,0),P('A.Payet','DEF',28,48,51,0,0,0,47,42,1,0),P('N.Leclercq','DEF',25,47,50,0,0,0,47,42,2,0),P('T.Rolland','DEF',22,46,49,0,0,0,47,42,3,0),P('C.Guillaume','OS',26,49,52,0,0,0,47,42,1,0),P('D.Berger','OS',23,48,51,0,0,0,47,42,1,0),P('F.Carpentier','OS',29,48,51,0,0,0,47,42,1,0),P('P.Dupuis','OS',24,47,50,0,0,0,47,42,1,0),P('G.Moulin','OS',25,47,50,0,0,0,47,42,2,0),P('B.Sanchez','OS',21,46,49,0,0,0,47,42,3,0),P('R.Deschamps','FV',24,50,53,0,0,0,47,42,1,0),P('K.Fontaine','FV',22,48,51,0,0,0,47,42,1,0),P('O.Baron','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'FRA_CON', short: 'CON', name: 'US Concarneau', stadium: 'Guy Piriou',
        reputation: 46, budget: 0.26, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('L.Jacques','KL',26,48,51,0,0,0,46,41,1,0),P('M.Prevost','KL',19,42,45,0,0,0,46,41,3,0),P('S.Hubert','DEF',25,47,50,0,0,0,46,41,1,0),P('J.Poirier','DEF',28,47,50,0,0,0,46,41,1,0),P('T.Huet','DEF',27,47,50,0,0,0,46,41,1,0),P('A.Lemoine','DEF',23,46,49,0,0,0,46,41,1,0),P('N.Charles','DEF',21,45,48,0,0,0,46,41,3,0),P('Grégory Belle','DEF',26,45,45,0,0,0,46,41,3,0),P('C.Gilbert','OS',25,48,51,0,0,0,46,41,1,0),P('D.Poulain','OS',24,47,50,0,0,0,46,41,1,0),P('F.Adam','OS',29,47,50,0,0,0,46,41,1,0),P('P.Bertin','OS',26,47,50,0,0,0,46,41,1,0),P('B.Paris','OS',22,46,49,0,0,0,46,41,2,0),P('G.Boucher','OS',23,46,49,0,0,0,46,41,2,0),P('R.Maillard','FV',25,49,52,0,0,0,46,41,1,0),P('K.Charpentier','FV',22,47,50,0,0,0,46,41,1,0),P('O.Jacob','FV',27,47,50,0,0,0,46,41,2,0)
        ]
      },
      {
        id: 'FRA_PAC', short: 'PAC', name: 'Pacy Vallée-d\'Eure', stadium: 'Pacy-Ménilles',
        reputation: 48, budget: 0.34, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('S.Olivier','KL',25,50,53,0,0,0,48,43,1,0),P('J.Delacroix','KL',20,44,47,0,0,0,48,43,3,0),P('Mohamed Keita','DEF',23,55,59,0,0,0,48,43,1,0),P('M.Pichon','DEF',26,49,52,0,0,0,48,43,1,0),P('L.Philippe','DEF',24,49,52,0,0,0,48,43,1,0),P('A.Lebrun','DEF',28,49,52,0,0,0,48,43,1,0),P('N.Lamy','DEF',25,48,51,0,0,0,48,43,2,0),P('T.Paul','DEF',22,47,50,0,0,0,48,43,3,0),P('C.Vasseur','OS',26,50,53,0,0,0,48,43,1,0),P('D.Perrot','OS',23,49,52,0,0,0,48,43,1,0),P('F.Renault','OS',29,49,52,0,0,0,48,43,1,0),P('P.Marty','OS',24,48,51,0,0,0,48,43,1,0),P('G.Chauvin','OS',25,48,51,0,0,0,48,43,2,0),P('B.Menard','OS',21,47,50,0,0,0,48,43,3,0),P('R.Bigot','FV',24,51,54,0,0,0,48,43,1,0),P('K.Bouvier','FV',22,49,52,0,0,0,48,43,1,0),P('O.Boulanger','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      }
    ]
  });
})(window.FGM);

