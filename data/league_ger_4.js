(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep, status, secPen) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40, status: status||4, secPen: secPen||0 });
  const C = (id, short, name, stadium, rep, bud, k1, k2, pat, s) => ({
    id, short, name, stadium, reputation: rep, budget: bud, kit1: k1, kit2: k2, pattern: pat,
    players: s.split(',').map(x => { const p = x.split('|'); return { name: p[0], pos: p[1], age: +p[2], ovr: +p[3] }; })
  });

  // 2001–2002 Almanya Oberliga (Tier 4 • 4 Bölge Grubu x 12 Takım = 48 Kulüp)
  FGM.Registry.registerLeague({
    id: 'GER_4_N', countryId: 'GER', tier: 4, splitPhase: false,
    name: { tr: 'Oberliga Kuzey (4. Lig)', en: 'Oberliga Nord' },
    reputation: 48, promotionCount: 1, relegationCount: 0,
    clubs: [
      {
        id: 'GER_EMD', short: 'EMD', name: 'Kickers Emden', stadium: 'Ostfriesland-Stadion',
        reputation: 50, budget: 0.42, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('S.Meyer','KL',26,52,55,0,0,0,50,45,1,0),P('M.Schulz','KL',20,45,48,0,0,0,50,45,3,0),P('T.Weber','DEF',25,51,54,0,0,0,50,45,1,0),P('K.Wagner','DEF',28,51,54,0,0,0,50,45,1,0),P('F.Hoffmann','DEF',27,50,53,0,0,0,50,45,1,0),P('Frank Wüster','DEF',25,50,63,0,0,0,50,45,1,0),P('J.Becker','DEF',23,49,52,0,0,0,50,45,2,0),P('L.Schaefer','DEF',21,48,51,0,0,0,50,45,3,0),P('P.Koch','OS',25,52,55,0,0,0,50,45,1,0),P('A.Bauer','OS',24,51,54,0,0,0,50,45,1,0),P('D.Richter','OS',29,51,54,0,0,0,50,45,1,0),P('R.Wolf','OS',26,50,53,0,0,0,50,45,1,0),P('C.Klein','OS',22,49,52,0,0,0,50,45,2,0),P('B.Schroeder','OS',23,49,52,0,0,0,50,45,3,0),P('H.Neumann','FV',25,53,56,0,0,0,50,45,1,0),P('N.Schwarz','FV',22,51,54,0,0,0,50,45,1,0),P('O.Zimmermann','FV',27,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'GER_MEP', short: 'MEP', name: 'SV Meppen', stadium: 'Emslandstadion',
        reputation: 51, budget: 0.45, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('T.Braun','KL',25,53,56,0,0,0,51,46,1,0),P('S.Krueger','KL',20,46,49,0,0,0,51,46,3,0),P('M.Hofmann','DEF',26,52,55,0,0,0,51,46,1,0),P('K.Hartmann','DEF',24,52,55,0,0,0,51,46,1,0),P('J.Lange','DEF',28,52,55,0,0,0,51,46,1,0),P('L.Werner','DEF',25,51,54,0,0,0,51,46,1,0),P('F.Schmitt','DEF',22,50,53,0,0,0,51,46,2,0),P('P.Schmitz','OS',26,53,56,0,0,0,51,46,1,0),P('A.Krause','OS',23,52,55,0,0,0,51,46,1,0),P('D.Meier','OS',29,52,55,0,0,0,51,46,1,0),P('R.Schmid','OS',24,51,54,0,0,0,51,46,1,0),P('B.Schulze','OS',25,51,54,0,0,0,51,46,2,0),P('C.Lehmann','OS',21,50,53,0,0,0,51,46,3,0),P('H.Maier','FV',24,54,57,0,0,0,51,46,1,0),P('N.Koehler','FV',22,52,55,0,0,0,51,46,1,0),P('O.Herrmann','FV',27,52,55,0,0,0,51,46,2,0)
        ]
      },
      {
        id: 'GER_OLD', short: 'OLD_G', name: 'VfB Oldenburg', stadium: 'Marschweg-Stadion',
        reputation: 50, budget: 0.42, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('M.Koenig','KL',26,52,55,0,0,0,50,45,1,0),P('T.Walter','KL',19,45,48,0,0,0,50,45,3,0),P('S.Mayer','DEF',25,51,54,0,0,0,50,45,1,0),P('K.Huber','DEF',28,51,54,0,0,0,50,45,1,0),P('F.Fuchs','DEF',27,50,53,0,0,0,50,45,1,0),P('J.Kaiser','DEF',23,49,52,0,0,0,50,45,1,0),P('L.Peters','DEF',21,48,51,0,0,0,50,45,3,0),P('P.Lang','OS',25,52,55,0,0,0,50,45,1,0),P('A.Scholz','OS',24,51,54,0,0,0,50,45,1,0),P('D.Moeller','OS',29,51,54,0,0,0,50,45,1,0),P('R.Jung','OS',26,50,53,0,0,0,50,45,1,0),P('C.Weiss','OS',22,49,52,0,0,0,50,45,2,0),P('B.Hahn','OS',23,49,52,0,0,0,50,45,2,0),P('H.Schubert','FV',25,53,56,0,0,0,50,45,1,0),P('N.Vogel','FV',22,51,54,0,0,0,50,45,1,0),P('O.Friedrich','FV',27,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'GER_WIL', short: 'WIL', name: 'SV Wilhelmshaven', stadium: 'Jadestadion',
        reputation: 49, budget: 0.36, kit1: ['#dc2626','#facc15'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('K.Keller','KL',25,51,54,0,0,0,49,44,1,0),P('M.Guenther','KL',20,45,48,0,0,0,49,44,3,0),P('T.Frank','DEF',26,50,53,0,0,0,49,44,1,0),P('S.Berger','DEF',24,50,53,0,0,0,49,44,1,0),P('J.Winkler','DEF',28,50,53,0,0,0,49,44,1,0),P('Dirk Heinzmann','DEF',24,50,63,0,0,0,49,44,1,0),P('L.Beck','DEF',25,49,52,0,0,0,49,44,2,0),P('F.Roth','DEF',22,48,51,0,0,0,49,44,3,0),P('P.Lorenz','OS',26,51,54,0,0,0,49,44,1,0),P('A.Baumann','OS',23,50,53,0,0,0,49,44,1,0),P('D.Franke','OS',29,50,53,0,0,0,49,44,1,0),P('R.Schuster','OS',24,49,52,0,0,0,49,44,1,0),P('B.Simon','OS',25,49,52,0,0,0,49,44,2,0),P('C.Albrecht','OS',21,48,51,0,0,0,49,44,3,0),P('H.Ludwig','FV',24,52,55,0,0,0,49,44,1,0),P('N.Boehm','FV',22,50,53,0,0,0,49,44,1,0),P('O.Winter','FV',27,50,53,0,0,0,49,44,2,0)
        ]
      },
      {
        id: 'GER_CLP', short: 'CLP', name: 'BV Cloppenburg', stadium: 'PK-Sportpark',
        reputation: 48, budget: 0.32, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('S.Kraus','KL',26,50,53,0,0,0,48,43,1,0),P('T.Martin','KL',19,44,47,0,0,0,48,43,3,0),P('M.Schumacher','DEF',25,49,52,0,0,0,48,43,1,0),P('K.Kraemer','DEF',28,49,52,0,0,0,48,43,1,0),P('F.Stein','DEF',27,49,52,0,0,0,48,43,1,0),P('J.Vogt','DEF',23,48,51,0,0,0,48,43,1,0),P('L.Jaeger','DEF',21,47,50,0,0,0,48,43,3,0),P('P.Otto','OS',25,50,53,0,0,0,48,43,1,0),P('A.Sommer','OS',24,49,52,0,0,0,48,43,1,0),P('D.Gross','OS',29,49,52,0,0,0,48,43,1,0),P('R.Heinrich','OS',26,49,52,0,0,0,48,43,1,0),P('C.Seidel','OS',22,48,51,0,0,0,48,43,2,0),P('B.Brandt','OS',23,48,51,0,0,0,48,43,2,0),P('H.Haas','FV',25,51,54,0,0,0,48,43,1,0),P('N.Schreiber','FV',22,49,52,0,0,0,48,43,1,0),P('O.Graf','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      },
      {
        id: 'GER_NDH', short: 'NDH', name: 'Eintracht Nordhorn', stadium: 'Eintracht-Stadion',
        reputation: 48, budget: 0.32, kit1: ['#dc2626','#ffffff'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('T.Schulte','KL',25,50,53,0,0,0,48,43,1,0),P('S.Dietrich','KL',20,44,47,0,0,0,48,43,3,0),P('M.Ziegler','DEF',26,49,52,0,0,0,48,43,1,0),P('K.Kuhn','DEF',24,49,52,0,0,0,48,43,1,0),P('J.Kuehn','DEF',28,49,52,0,0,0,48,43,1,0),P('L.Engel','DEF',25,48,51,0,0,0,48,43,1,0),P('F.Pohl','DEF',22,47,50,0,0,0,48,43,2,0),P('P.Horn','OS',26,50,53,0,0,0,48,43,1,0),P('A.Busch','OS',23,49,52,0,0,0,48,43,1,0),P('D.Bergmann','OS',29,49,52,0,0,0,48,43,1,0),P('R.Voigt','OS',24,48,51,0,0,0,48,43,1,0),P('B.Sauer','OS',25,48,51,0,0,0,48,43,2,0),P('C.Thomas','OS',21,47,50,0,0,0,48,43,3,0),P('H.Arnold','FV',24,51,54,0,0,0,48,43,1,0),P('N.Wolff','FV',22,49,52,0,0,0,48,43,1,0),P('O.Pfeiffer','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      },
      {
        id: 'GER_CON', short: 'CNC_G', name: 'Concordia Hamburg', stadium: 'Marienthal',
        reputation: 47, budget: 0.28, kit1: ['#dc2626','#111827'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('M.Jansen','KL',26,49,52,0,0,0,47,42,1,0),P('T.Beyer','KL',19,43,46,0,0,0,47,42,3,0),P('S.Hansen','DEF',25,48,51,0,0,0,47,42,1,0),P('K.Ernst','DEF',28,48,51,0,0,0,47,42,1,0),P('F.Huebner','DEF',27,48,51,0,0,0,47,42,1,0),P('J.Lindner','DEF',23,47,50,0,0,0,47,42,1,0),P('L.Kramer','DEF',21,46,49,0,0,0,47,42,3,0),P('P.Bock','OS',25,49,52,0,0,0,47,42,1,0),P('A.Grimm','OS',24,48,51,0,0,0,47,42,1,0),P('D.Lenz','OS',29,48,51,0,0,0,47,42,1,0),P('R.Kern','OS',26,48,51,0,0,0,47,42,1,0),P('C.Kunz','OS',22,47,50,0,0,0,47,42,2,0),P('B.Moser','OS',23,47,50,0,0,0,47,42,2,0),P('H.Riedel','FV',25,50,53,0,0,0,47,42,1,0),P('N.Bauer B.','FV',22,48,51,0,0,0,47,42,1,0),P('O.Wirth','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'GER_ALT', short: 'ALT', name: 'Altona 93', stadium: 'Adolf-Jäger-Kampfbahn',
        reputation: 47, budget: 0.30, kit1: ['#111827','#ffffff'], kit2: ['#ffffff','#111827'], pattern: 'plain',
        players: [
          P('K.Reuter','KL',25,49,52,0,0,0,47,42,1,0),P('M.Bode','KL',20,43,46,0,0,0,47,42,3,0),P('T.Stark','DEF',26,48,51,0,0,0,47,42,1,0),P('S.Geiger','DEF',24,48,51,0,0,0,47,42,1,0),P('J.Keller B.','DEF',28,48,51,0,0,0,47,42,1,0),P('L.Niemann','DEF',25,47,50,0,0,0,47,42,1,0),P('F.Thiele','DEF',22,46,49,0,0,0,47,42,2,0),P('P.Kraft','OS',26,49,52,0,0,0,47,42,1,0),P('A.Hesse','OS',23,48,51,0,0,0,47,42,1,0),P('D.Kiefer','OS',29,48,51,0,0,0,47,42,1,0),P('R.Heinemann','OS',24,47,50,0,0,0,47,42,1,0),P('B.Ullrich','OS',25,47,50,0,0,0,47,42,2,0),P('C.Giese','OS',21,46,49,0,0,0,47,42,3,0),P('H.Berndt','FV',24,50,53,0,0,0,47,42,1,0),P('N.Kruse','FV',22,48,51,0,0,0,47,42,1,0),P('O.Runge','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'GER_AHN', short: 'AHN', name: 'Arminia Hannover', stadium: 'Rudolf-Kalweit',
        reputation: 47, budget: 0.28, kit1: ['#16a34a','#ffffff'], kit2: ['#ffffff','#16a34a'], pattern: 'plain',
        players: [
          P('S.Buehler','KL',26,49,52,0,0,0,47,42,1,0),P('T.Metzger','KL',19,43,46,0,0,0,47,42,3,0),P('M.Frey','DEF',25,48,51,0,0,0,47,42,1,0),P('K.Link','DEF',28,48,51,0,0,0,47,42,1,0),P('F.Heine','DEF',27,48,51,0,0,0,47,42,1,0),P('J.Stahl','DEF',23,47,50,0,0,0,47,42,1,0),P('L.Kolb','DEF',21,46,49,0,0,0,47,42,3,0),P('P.Witte','OS',25,49,52,0,0,0,47,42,1,0),P('A.Ritter','OS',24,48,51,0,0,0,47,42,1,0),P('D.Steiner','OS',29,48,51,0,0,0,47,42,1,0),P('R.Binder','OS',26,48,51,0,0,0,47,42,1,0),P('C.Fink','OS',22,47,50,0,0,0,47,42,2,0),P('B.Ebert','OS',23,47,50,0,0,0,47,42,2,0),P('H.Hanke','FV',25,50,53,0,0,0,47,42,1,0),P('N.Brunner','FV',22,48,51,0,0,0,47,42,1,0),P('O.Grote','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'GER_HIL', short: 'HIL', name: 'VfV Hildesheim', stadium: 'Friedrich-Ebert',
        reputation: 46, budget: 0.25, kit1: ['#dc2626','#ffffff'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('T.Heller','KL',25,48,51,0,0,0,46,41,1,0),P('S.Brand','KL',20,42,45,0,0,0,46,41,3,0),P('M.Fricke','DEF',26,47,50,0,0,0,46,41,1,0),P('K.Baer','DEF',24,47,50,0,0,0,46,41,1,0),P('J.Biermann','DEF',28,47,50,0,0,0,46,41,1,0),P('L.Buhlmann','DEF',25,46,49,0,0,0,46,41,1,0),P('F.Hagemann','DEF',22,45,48,0,0,0,46,41,2,0),P('P.Behrens','OS',26,48,51,0,0,0,46,41,1,0),P('A.Korte','OS',23,47,50,0,0,0,46,41,1,0),P('D.Wilke','OS',29,47,50,0,0,0,46,41,1,0),P('R.Mertens','OS',24,46,49,0,0,0,46,41,1,0),P('B.Pieper','OS',25,46,49,0,0,0,46,41,2,0),P('C.Reese','OS',21,45,48,0,0,0,46,41,3,0),P('H.Kopp','FV',24,49,52,0,0,0,46,41,1,0),P('N.Bohn','FV',22,47,50,0,0,0,46,41,1,0),P('O.Luecke','FV',27,47,50,0,0,0,46,41,2,0)
        ]
      },
      {
        id: 'GER_LUN', short: 'LUN', name: 'Lüneburger SK', stadium: 'Wilschenbruch',
        reputation: 47, budget: 0.28, kit1: ['#111827','#ffffff'], kit2: ['#ffffff','#111827'], pattern: 'plain',
        players: [
          P('M.Rabe','KL',26,49,52,0,0,0,47,42,1,0),P('T.Dorn','KL',19,43,46,0,0,0,47,42,3,0),P('S.Kohn','DEF',25,48,51,0,0,0,47,42,1,0),P('K.Pfeifer','DEF',28,48,51,0,0,0,47,42,1,0),P('F.Bausch','DEF',27,48,51,0,0,0,47,42,1,0),P('J.Diehl','DEF',23,47,50,0,0,0,47,42,1,0),P('L.Noll','DEF',21,46,49,0,0,0,47,42,3,0),P('P.Keil','OS',25,49,52,0,0,0,47,42,1,0),P('A.Heim','OS',24,48,51,0,0,0,47,42,1,0),P('D.Zink','OS',29,48,51,0,0,0,47,42,1,0),P('R.Bickel','OS',26,48,51,0,0,0,47,42,1,0),P('C.Moll','OS',22,47,50,0,0,0,47,42,2,0),P('B.Rauch','OS',23,47,50,0,0,0,47,42,2,0),P('H.Bauer C.','FV',25,50,53,0,0,0,47,42,1,0),P('N.Kloss','FV',22,48,51,0,0,0,47,42,1,0),P('O.Sander','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'GER_BRG_G', short: 'BRG', name: 'ASV Bergedorf 85', stadium: 'Sander Tannen',
        reputation: 46, budget: 0.25, kit1: ['#111827','#ffffff'], kit2: ['#ffffff','#111827'], pattern: 'plain',
        players: [
          P('K.Eckert','KL',25,48,51,0,0,0,46,41,1,0),P('M.Hauck','KL',20,42,45,0,0,0,46,41,3,0),P('Daniel Niedzkowski','DEF',25,50,66,0,0,0,46,41,1,0),P('T.Kohl','DEF',26,47,50,0,0,0,46,41,1,0),P('S.Dahl','DEF',24,47,50,0,0,0,46,41,1,0),P('J.Ruh','DEF',28,47,50,0,0,0,46,41,1,0),P('L.Krug','DEF',25,46,49,0,0,0,46,41,2,0),P('F.Held','DEF',22,45,48,0,0,0,46,41,3,0),P('P.Bahr','OS',26,48,51,0,0,0,46,41,1,0),P('A.Volk','OS',23,47,50,0,0,0,46,41,1,0),P('D.Scholl','OS',29,47,50,0,0,0,46,41,1,0),P('R.Stolz','OS',24,46,49,0,0,0,46,41,1,0),P('B.Meister','OS',25,46,49,0,0,0,46,41,2,0),P('C.Ruhl','OS',21,45,48,0,0,0,46,41,3,0),P('H.Keller C.','FV',24,49,52,0,0,0,46,41,1,0),P('N.Faber','FV',22,47,50,0,0,0,46,41,1,0),P('O.Heintz','FV',27,47,50,0,0,0,46,41,2,0)
        ]
      }
    ]
  });

  FGM.Registry.registerLeague({
    id: 'GER_4_NO', countryId: 'GER', tier: 4, splitPhase: false,
    name: { tr: 'Oberliga Kuzeydoğu (4. Lig)', en: 'Oberliga Nordost' },
    reputation: 49, promotionCount: 1, relegationCount: 0,
    clubs: [
      {
        id: 'GER_DDR', short: 'SGD', name: 'Dynamo Dresden', stadium: 'Rudolf-Harbig',
        reputation: 54, budget: 0.75, kit1: ['#facc15','#111827'], kit2: ['#111827','#facc15'], pattern: 'plain',
        players: [
          P('I.Kresic','KL',27,56,59,0,0,0,54,49,1,0),P('O.Herber','KL',21,49,52,0,0,0,54,49,3,0),P('V.Oppitz','DEF',23,55,58,0,0,0,54,49,1,0),P('L.Paulus','DEF',26,54,57,0,0,0,54,49,1,0),P('F.Heller','DEF',24,54,57,0,0,0,54,49,1,0),P('R.Csik','DEF',28,54,57,0,0,0,54,49,1,0),P('S.Kukielka','DEF',25,53,56,0,0,0,54,49,3,0),P('Thorsten Schönewolf','DEF',28,53,66,0,0,0,54,49,3,0),P('M.Heidrich','OS',31,56,59,0,0,0,54,49,1,0),P('D.Wagefeld','OS',20,54,57,0,0,0,54,49,1,0),P('M.Fröhlich','OS',24,54,57,0,0,0,54,49,1,0),P('M.Neubert','OS',25,54,57,0,0,0,54,49,1,0),P('C.Jovanovic','OS',27,54,57,0,0,0,54,49,2,0),P('S.Beuchel','OS',27,54,57,0,0,0,54,49,2,0),P('T.Neubert','FV',21,56,59,0,0,0,54,49,1,0),P('R.Jovanovic','FV',19,54,57,0,0,0,54,49,1,0),P('D.Petrowsky','FV',24,54,57,0,0,0,54,49,2,0)
        ]
      },
      {
        id: 'GER_JEN', short: 'JEN', name: 'Carl Zeiss Jena', stadium: 'Ernst-Abbe-Sportfeld',
        reputation: 52, budget: 0.60, kit1: ['#1d4ed8','#facc15'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('C.Person','KL',20,53,56,0,0,0,52,47,1,0),P('T.Kraus','KL',24,51,54,0,0,0,52,47,2,0),P('R.Maul','DEF',28,53,56,0,0,0,52,47,1,0),P('A.Ziegner','DEF',24,53,56,0,0,0,52,47,1,0),P('S.Kowalik','DEF',26,52,55,0,0,0,52,47,1,0),P('M.Holetschek','DEF',29,52,55,0,0,0,52,47,1,0),P('T.Schmidt','DEF',22,51,54,0,0,0,52,47,3,0),P('B.Schneider B.','OS',25,54,57,0,0,0,52,47,1,0),P('T.Ziegner','OS',23,54,57,0,0,0,52,47,1,0),P('F.Jovic','OS',25,53,56,0,0,0,52,47,1,0),P('C.Weber','OS',27,52,55,0,0,0,52,47,1,0),P('S.Ritter','OS',24,52,55,0,0,0,52,47,2,0),P('M.Zimmermann','OS',21,51,54,0,0,0,52,47,3,0),P('M.Hähnge','FV',23,55,58,0,0,0,52,47,1,0),P('S.Helbig','FV',24,54,57,0,0,0,52,47,1,0),P('A.Lanza','FV',26,53,56,0,0,0,52,47,2,0)
        ]
      },
      {
        id: 'GER_SAC', short: 'SAC', name: 'Sachsen Leipzig', stadium: 'Alfred-Kunze-Sportpark',
        reputation: 50, budget: 0.45, kit1: ['#16a34a','#ffffff'], kit2: ['#ffffff','#16a34a'], pattern: 'plain',
        players: [
          P('R.Twardzik','KL',30,53,56,0,0,0,50,45,1,0),P('M.Keller','KL',21,47,50,0,0,0,50,45,3,0),P('S.Berger B.','DEF',25,51,54,0,0,0,50,45,1,0),P('H.Krämer','DEF',27,51,54,0,0,0,50,45,1,0),P('T.Böcker','DEF',28,51,54,0,0,0,50,45,1,0),P('M.Soltau','DEF',23,50,53,0,0,0,50,45,1,0),P('K.Römer','DEF',22,49,52,0,0,0,50,45,3,0),P('M.Cimander','OS',25,52,55,0,0,0,50,45,1,0),P('N.Geißler','OS',26,51,54,0,0,0,50,45,1,0),P('F.Seifert','OS',28,51,54,0,0,0,50,45,1,0),P('J.Koslov','OS',29,51,54,0,0,0,50,45,1,0),P('S.Kühne','OS',21,50,53,0,0,0,50,45,2,0),P('A.Bittner','OS',24,50,53,0,0,0,50,45,2,0),P('S.Zimme','FV',24,53,56,0,0,0,50,45,1,0),P('M.Breitkopf','FV',22,51,54,0,0,0,50,45,1,0),P('T.Schäfer','FV',26,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'GER_ZWI', short: 'ZWI', name: 'FSV Zwickau', stadium: 'Westsachsenstadion',
        reputation: 50, budget: 0.42, kit1: ['#dc2626','#ffffff'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('R.Süss','KL',26,52,55,0,0,0,50,45,1,0),P('M.Fährmann','KL',20,45,48,0,0,0,50,45,3,0),P('T.Köhler','DEF',25,51,54,0,0,0,50,45,1,0),P('S.Krauß','DEF',28,51,54,0,0,0,50,45,1,0),P('J.Bär','DEF',27,50,53,0,0,0,50,45,1,0),P('M.Werner','DEF',23,49,52,0,0,0,50,45,1,0),P('L.Meyer B.','DEF',21,48,51,0,0,0,50,45,3,0),P('P.Müller','OS',25,52,55,0,0,0,50,45,1,0),P('A.Schmidt','OS',24,51,54,0,0,0,50,45,1,0),P('D.Schneider','OS',29,51,54,0,0,0,50,45,1,0),P('R.Weber','OS',26,50,53,0,0,0,50,45,1,0),P('C.Fischer','OS',22,49,52,0,0,0,50,45,2,0),P('B.Wagner','OS',23,49,52,0,0,0,50,45,2,0),P('H.Becker','FV',25,53,56,0,0,0,50,45,1,0),P('N.Hoffmann','FV',22,51,54,0,0,0,50,45,1,0),P('O.Schäfer','FV',27,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'GER_HAL', short: 'HAL_G', name: 'Hallescher FC', stadium: 'Kurt-Wabbel-Stadion',
        reputation: 50, budget: 0.44, kit1: ['#dc2626','#ffffff'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('D.Küpper','KL',25,52,55,0,0,0,50,45,1,0),P('S.Horvat','KL',20,45,48,0,0,0,50,45,3,0),P('M.Koch','DEF',26,51,54,0,0,0,50,45,1,0),P('T.Bauer','DEF',24,51,54,0,0,0,50,45,1,0),P('K.Richter','DEF',28,51,54,0,0,0,50,45,1,0),P('F.Wolf','DEF',25,50,53,0,0,0,50,45,1,0),P('J.Klein','DEF',22,49,52,0,0,0,50,45,2,0),P('L.Schröder','OS',26,52,55,0,0,0,50,45,1,0),P('P.Neumann','OS',23,51,54,0,0,0,50,45,1,0),P('A.Schwarz','OS',29,51,54,0,0,0,50,45,1,0),P('C.Braun','OS',24,50,53,0,0,0,50,45,1,0),P('R.Krüger','OS',25,50,53,0,0,0,50,45,2,0),P('D.Zimmermann','OS',21,49,52,0,0,0,50,45,3,0),P('B.Hofmann','FV',24,53,56,0,0,0,50,45,1,0),P('H.Hartmann','FV',22,51,54,0,0,0,50,45,1,0),P('N.Lange','FV',27,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'GER_PLA', short: 'PLA_G', name: 'VFC Plauen', stadium: 'Vogtlandstadion',
        reputation: 49, budget: 0.36, kit1: ['#facc15','#111827'], kit2: ['#111827','#facc15'], pattern: 'plain',
        players: [
          P('S.Golle','KL',26,51,54,0,0,0,49,44,1,0),P('T.Ziegner B.','KL',19,45,48,0,0,0,49,44,3,0),P('M.Schmitt','DEF',25,50,53,0,0,0,49,44,1,0),P('K.Werner','DEF',28,50,53,0,0,0,49,44,1,0),P('F.Krause','DEF',27,50,53,0,0,0,49,44,1,0),P('J.Schmitz','DEF',23,49,52,0,0,0,49,44,1,0),P('L.Meier','DEF',21,48,51,0,0,0,49,44,3,0),P('P.Lehmann','OS',25,51,54,0,0,0,49,44,1,0),P('A.Schmid','OS',24,50,53,0,0,0,49,44,1,0),P('D.Schulze','OS',29,50,53,0,0,0,49,44,1,0),P('R.Köhler','OS',26,50,53,0,0,0,49,44,1,0),P('C.Maier','OS',22,49,52,0,0,0,49,44,2,0),P('B.Herrmann','OS',23,49,52,0,0,0,49,44,2,0),P('H.König','FV',25,52,55,0,0,0,49,44,1,0),P('N.Walter','FV',22,50,53,0,0,0,49,44,1,0),P('O.Mayer','FV',27,50,53,0,0,0,49,44,2,0)
        ]
      },
      {
        id: 'GER_BFC', short: 'BFC', name: 'BFC Dynamo', stadium: 'Sportforum Hohenschönhausen',
        reputation: 49, budget: 0.38, kit1: ['#7f1d1d','#ffffff'], kit2: ['#ffffff','#7f1d1d'], pattern: 'plain',
        players: [
          P('T.Hahn','KL',25,51,54,0,0,0,49,44,1,0),P('S.Huber','KL',20,45,48,0,0,0,49,44,3,0),P('Michael Kuhn','DEF',22,54,63,0,0,0,49,44,1,0),P('M.Kaiser','DEF',26,50,53,0,0,0,49,44,1,0),P('K.Fuchs','DEF',24,50,53,0,0,0,49,44,1,0),P('J.Peters','DEF',28,50,53,0,0,0,49,44,1,0),P('L.Scholz','DEF',25,49,52,0,0,0,49,44,2,0),P('F.Lang','DEF',22,48,51,0,0,0,49,44,3,0),P('P.Möller','OS',26,51,54,0,0,0,49,44,1,0),P('A.Weiß','OS',23,50,53,0,0,0,49,44,1,0),P('D.Jung','OS',29,50,53,0,0,0,49,44,1,0),P('R.Vogel','OS',24,49,52,0,0,0,49,44,1,0),P('B.Friedrich','OS',25,49,52,0,0,0,49,44,2,0),P('C.Schubert','OS',21,48,51,0,0,0,49,44,3,0),P('H.Keller D.','FV',24,52,55,0,0,0,49,44,1,0),P('N.Günther','FV',22,50,53,0,0,0,49,44,1,0),P('O.Frank','FV',27,50,53,0,0,0,49,44,2,0)
        ]
      },
      {
        id: 'GER_TBB', short: 'TBB', name: 'Tennis Borussia Berlin', stadium: 'Mommsenstadion',
        reputation: 50, budget: 0.42, kit1: ['#6d28d9','#ffffff'], kit2: ['#ffffff','#6d28d9'], pattern: 'plain',
        players: [
          P('S.Berger C.','KL',26,52,55,0,0,0,50,45,1,0),P('T.Winkler','KL',19,45,48,0,0,0,50,45,3,0),P('M.Roth','DEF',25,51,54,0,0,0,50,45,1,0),P('K.Beck','DEF',28,51,54,0,0,0,50,45,1,0),P('F.Baumann','DEF',27,50,53,0,0,0,50,45,1,0),P('J.Lorenz','DEF',23,49,52,0,0,0,50,45,1,0),P('L.Franke','DEF',21,48,51,0,0,0,50,45,3,0),P('P.Albrecht','OS',25,52,55,0,0,0,50,45,1,0),P('A.Schuster','OS',24,51,54,0,0,0,50,45,1,0),P('D.Simon','OS',29,51,54,0,0,0,50,45,1,0),P('R.Böhm','OS',26,50,53,0,0,0,50,45,1,0),P('C.Ludwig','OS',22,49,52,0,0,0,50,45,2,0),P('B.Winter','OS',23,49,52,0,0,0,50,45,2,0),P('H.Kraus','FV',25,53,56,0,0,0,50,45,1,0),P('N.Martin','FV',22,51,54,0,0,0,50,45,1,0),P('O.Schumacher','FV',27,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'GER_TUR', short: 'TRK_B', name: 'Türkiyemspor Berlin', stadium: 'Katzbachstadion',
        reputation: 47, budget: 0.28, kit1: ['#38bdf8','#ffffff'], kit2: ['#ffffff','#38bdf8'], pattern: 'plain',
        players: [
          P('M.Yılmaz B.','KL',25,49,52,0,0,0,47,42,1,0),P('T.Kaya B.','KL',20,43,46,0,0,0,47,42,3,0),P('Andreas Passerschröer','DEF',22,54,63,0,0,0,47,42,1,0),P('S.Demir B.','DEF',26,48,51,0,0,0,47,42,1,0),P('K.Şahin B.','DEF',24,48,51,0,0,0,47,42,1,0),P('J.Öztürk B.','DEF',28,48,51,0,0,0,47,42,1,0),P('L.Çelik B.','DEF',25,47,50,0,0,0,47,42,2,0),P('F.Aydın B.','DEF',22,46,49,0,0,0,47,42,3,0),P('P.Arslan B.','OS',26,49,52,0,0,0,47,42,1,0),P('A.Doğan B.','OS',23,48,51,0,0,0,47,42,1,0),P('D.Koç B.','OS',29,48,51,0,0,0,47,42,1,0),P('R.Vogt','OS',24,47,50,0,0,0,47,42,1,0),P('B.Stein','OS',25,47,50,0,0,0,47,42,2,0),P('C.Krämer','OS',21,46,49,0,0,0,47,42,3,0),P('H.Jäger','FV',24,50,53,0,0,0,47,42,1,0),P('N.Otto','FV',22,48,51,0,0,0,47,42,1,0),P('O.Sommer','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'GER_OPT', short: 'OPT', name: 'Optik Rathenow', stadium: 'Vogelgesang',
        reputation: 46, budget: 0.25, kit1: ['#dc2626','#ffffff'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('S.Groß','KL',26,48,51,0,0,0,46,41,1,0),P('T.Seidel','KL',19,42,45,0,0,0,46,41,3,0),P('Frank Berger','DEF',24,54,63,0,0,0,46,41,1,0),P('M.Heinrich','DEF',25,47,50,0,0,0,46,41,1,0),P('K.Brandt','DEF',28,47,50,0,0,0,46,41,1,0),P('F.Schreiber','DEF',27,47,50,0,0,0,46,41,1,0),P('J.Haas','DEF',23,46,49,0,0,0,46,41,2,0),P('L.Graf','DEF',21,45,48,0,0,0,46,41,3,0),P('P.Schulte','OS',25,48,51,0,0,0,46,41,1,0),P('A.Dietrich','OS',24,47,50,0,0,0,46,41,1,0),P('D.Ziegler','OS',29,47,50,0,0,0,46,41,1,0),P('R.Kühn','OS',26,47,50,0,0,0,46,41,1,0),P('C.Kuhn','OS',22,46,49,0,0,0,46,41,2,0),P('B.Pohl','OS',23,46,49,0,0,0,46,41,3,0),P('H.Engel','FV',25,49,52,0,0,0,46,41,1,0),P('N.Horn','FV',22,47,50,0,0,0,46,41,1,0),P('O.Busch','FV',27,47,50,0,0,0,46,41,2,0)
        ]
      },
      {
        id: 'GER_VFB', short: 'VFB_L', name: 'VfB Leipzig', stadium: 'Bruno-Plache-Stadion',
        reputation: 50, budget: 0.42, kit1: ['#1d4ed8','#facc15'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('T.Bergmann','KL',25,52,55,0,0,0,50,45,1,0),P('S.Thomas','KL',20,45,48,0,0,0,50,45,3,0),P('M.Voigt','DEF',26,51,54,0,0,0,50,45,1,0),P('K.Sauer','DEF',24,51,54,0,0,0,50,45,1,0),P('J.Arnold','DEF',28,51,54,0,0,0,50,45,1,0),P('L.Pfeiffer','DEF',25,50,53,0,0,0,50,45,1,0),P('F.Wolff','DEF',22,49,52,0,0,0,50,45,2,0),P('P.Jansen','OS',26,52,55,0,0,0,50,45,1,0),P('A.Beyer','OS',23,51,54,0,0,0,50,45,1,0),P('D.Hansen','OS',29,51,54,0,0,0,50,45,1,0),P('R.Lindner','OS',24,50,53,0,0,0,50,45,1,0),P('B.Hübner','OS',25,50,53,0,0,0,50,45,2,0),P('C.Ernst','OS',21,49,52,0,0,0,50,45,3,0),P('H.Kramer','FV',24,53,56,0,0,0,50,45,1,0),P('N.Bock','FV',22,51,54,0,0,0,50,45,1,0),P('O.Grimm','FV',27,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'GER_BRB', short: 'BRB', name: 'Stahl Brandenburg', stadium: 'Quenz',
        reputation: 46, budget: 0.25, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('M.Lenz','KL',26,48,51,0,0,0,46,41,1,0),P('T.Kunz','KL',19,42,45,0,0,0,46,41,3,0),P('Daniel Stingl','DEF',23,54,63,0,0,0,46,41,1,0),P('S.Kern','DEF',25,47,50,0,0,0,46,41,1,0),P('K.Moser','DEF',28,47,50,0,0,0,46,41,1,0),P('F.Wirth','DEF',27,47,50,0,0,0,46,41,1,0),P('J.Riedel','DEF',23,46,49,0,0,0,46,41,2,0),P('L.Reuter','DEF',21,45,48,0,0,0,46,41,3,0),P('P.Bode','OS',25,48,51,0,0,0,46,41,1,0),P('A.Stark','OS',24,47,50,0,0,0,46,41,1,0),P('D.Geiger','OS',29,47,50,0,0,0,46,41,1,0),P('R.Niemann','OS',26,47,50,0,0,0,46,41,1,0),P('C.Thiele','OS',22,46,49,0,0,0,46,41,2,0),P('B.Kraft','OS',23,46,49,0,0,0,46,41,3,0),P('H.Hesse','FV',25,49,52,0,0,0,46,41,1,0),P('N.Kiefer','FV',22,47,50,0,0,0,46,41,1,0),P('O.Giese','FV',27,47,50,0,0,0,46,41,2,0)
        ]
      }
    ]
  });

  FGM.Registry.registerLeague({
    id: 'GER_4_W', countryId: 'GER', tier: 4, splitPhase: false,
    name: { tr: 'Oberliga Batı (4. Lig)', en: 'Oberliga West/Nordrhein' },
    reputation: 49, promotionCount: 1, relegationCount: 0,
    clubs: [
      {
        id: 'GER_WUP', short: 'WUP', name: 'Wuppertaler SV', stadium: 'Stadion am Zoo',
        reputation: 52, budget: 0.58, kit1: ['#dc2626','#1d4ed8'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('C.Maly','KL',26,54,57,0,0,0,52,47,1,0),P('S.Heinemann','KL',20,47,50,0,0,0,52,47,3,0),P('M.Stuckmann','DEF',25,53,56,0,0,0,52,47,1,0),P('K.Kohlhaas','DEF',28,53,56,0,0,0,52,47,1,0),P('F.Bruckner','DEF',27,52,55,0,0,0,52,47,1,0),P('J.Mehic','DEF',23,51,54,0,0,0,52,47,1,0),P('L.Ullrich','DEF',21,50,53,0,0,0,52,47,3,0),P('P.Berndt','OS',25,54,57,0,0,0,52,47,1,0),P('A.Kruse','OS',24,53,56,0,0,0,52,47,1,0),P('D.Runge','OS',29,53,56,0,0,0,52,47,1,0),P('R.Metzger','OS',26,52,55,0,0,0,52,47,1,0),P('C.Bühler','OS',22,51,54,0,0,0,52,47,2,0),P('B.Frey','OS',23,51,54,0,0,0,52,47,2,0),P('M.Bayertz','FV',25,56,59,0,0,0,52,47,1,0),P('N.Link','FV',22,53,56,0,0,0,52,47,1,0),P('O.Stahl','FV',27,53,56,0,0,0,52,47,2,0)
        ]
      },
      {
        id: 'GER_BON', short: 'BON', name: 'Bonner SC', stadium: 'Sportpark Nord',
        reputation: 49, budget: 0.38, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('T.Heine','KL',25,51,54,0,0,0,49,44,1,0),P('S.Kolb','KL',20,45,48,0,0,0,49,44,3,0),P('M.Witte','DEF',26,50,53,0,0,0,49,44,1,0),P('K.Ritter','DEF',24,50,53,0,0,0,49,44,1,0),P('J.Steiner','DEF',28,50,53,0,0,0,49,44,1,0),P('L.Binder','DEF',25,49,52,0,0,0,49,44,1,0),P('F.Fink','DEF',22,48,51,0,0,0,49,44,2,0),P('P.Ebert','OS',26,51,54,0,0,0,49,44,1,0),P('A.Hanke','OS',23,50,53,0,0,0,49,44,1,0),P('D.Brunner','OS',29,50,53,0,0,0,49,44,1,0),P('R.Heller','OS',24,49,52,0,0,0,49,44,1,0),P('B.Brand','OS',25,49,52,0,0,0,49,44,2,0),P('C.Grote','OS',21,48,51,0,0,0,49,44,3,0),P('H.Fricke','FV',24,52,55,0,0,0,49,44,1,0),P('N.Bär','FV',22,50,53,0,0,0,49,44,1,0),P('O.Biermann','FV',27,50,53,0,0,0,49,44,2,0)
        ]
      },
      {
        id: 'GER_SWE', short: 'SWE_G', name: 'ETB SW Essen', stadium: 'Uhlenkrug',
        reputation: 48, budget: 0.34, kit1: ['#111827','#ffffff'], kit2: ['#ffffff','#111827'], pattern: 'plain',
        players: [
          P('M.Hagemann','KL',26,50,53,0,0,0,48,43,1,0),P('T.Behrens','KL',19,44,47,0,0,0,48,43,3,0),P('Lutz Wienhold','DEF',36,54,71,0,0,0,48,43,1,0),P('S.Korte','DEF',25,49,52,0,0,0,48,43,1,0),P('K.Wilke','DEF',28,49,52,0,0,0,48,43,1,0),P('F.Mertens','DEF',27,49,52,0,0,0,48,43,1,0),P('J.Reese','DEF',23,48,51,0,0,0,48,43,2,0),P('L.Pieper','DEF',21,47,50,0,0,0,48,43,3,0),P('P.Kopp','OS',25,50,53,0,0,0,48,43,1,0),P('A.Bohn','OS',24,49,52,0,0,0,48,43,1,0),P('D.Lücke','OS',29,49,52,0,0,0,48,43,1,0),P('R.Dorn','OS',26,49,52,0,0,0,48,43,1,0),P('C.Rabe','OS',22,48,51,0,0,0,48,43,2,0),P('B.Kohn','OS',23,48,51,0,0,0,48,43,3,0),P('H.Pfeifer','FV',25,51,54,0,0,0,48,43,1,0),P('N.Diehl','FV',22,49,52,0,0,0,48,43,1,0),P('O.Bausch','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      },
      {
        id: 'GER_VEL', short: 'VEL', name: 'SSVg Velbert', stadium: 'Sonnenblume',
        reputation: 49, budget: 0.38, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('K.Noll','KL',25,51,54,0,0,0,49,44,1,0),P('M.Keil','KL',20,45,48,0,0,0,49,44,3,0),P('Mario Becker','DEF',26,55,66,0,0,0,49,44,1,0),P('T.Heim','DEF',26,50,53,0,0,0,49,44,1,0),P('S.Zink','DEF',24,50,53,0,0,0,49,44,1,0),P('J.Moll','DEF',28,50,53,0,0,0,49,44,1,0),P('L.Rauch','DEF',25,49,52,0,0,0,49,44,2,0),P('F.Bickel','DEF',22,48,51,0,0,0,49,44,3,0),P('P.Kloss','OS',26,51,54,0,0,0,49,44,1,0),P('A.Sander','OS',23,50,53,0,0,0,49,44,1,0),P('D.Eckert','OS',29,50,53,0,0,0,49,44,1,0),P('R.Kohl','OS',24,49,52,0,0,0,49,44,1,0),P('B.Dahl','OS',25,49,52,0,0,0,49,44,2,0),P('C.Hauck','OS',21,48,51,0,0,0,49,44,3,0),P('H.Held','FV',24,52,55,0,0,0,49,44,1,0),P('N.Krug','FV',22,50,53,0,0,0,49,44,1,0),P('O.Bahr','FV',27,50,53,0,0,0,49,44,2,0)
        ]
      },
      {
        id: 'GER_BOC', short: 'BCH', name: '1. FC Bocholt', stadium: 'Am Hünting',
        reputation: 48, budget: 0.32, kit1: ['#111827','#ffffff'], kit2: ['#ffffff','#111827'], pattern: 'plain',
        players: [
          P('S.Volk','KL',26,50,53,0,0,0,48,43,1,0),P('T.Scholl','KL',19,44,47,0,0,0,48,43,3,0),P('M.Ruhl','DEF',25,49,52,0,0,0,48,43,1,0),P('K.Stolz','DEF',28,49,52,0,0,0,48,43,1,0),P('F.Faber','DEF',27,49,52,0,0,0,48,43,1,0),P('J.Meister','DEF',23,48,51,0,0,0,48,43,1,0),P('L.Heintz','DEF',21,47,50,0,0,0,48,43,3,0),P('P.Abel','OS',25,50,53,0,0,0,48,43,1,0),P('A.Bauer D.','OS',24,49,52,0,0,0,48,43,1,0),P('D.Cramer','OS',29,49,52,0,0,0,48,43,1,0),P('R.Eder','OS',26,49,52,0,0,0,48,43,1,0),P('C.Damm','OS',22,48,51,0,0,0,48,43,2,0),P('B.Falk','OS',23,48,51,0,0,0,48,43,2,0),P('H.Geist','FV',25,51,54,0,0,0,48,43,1,0),P('N.Hermann','FV',22,49,52,0,0,0,48,43,1,0),P('O.Jansen B.','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      },
      {
        id: 'GER_GUT', short: 'GUT', name: 'FC Gütersloh 2000', stadium: 'Heidewaldstadion',
        reputation: 50, budget: 0.45, kit1: ['#16a34a','#ffffff'], kit2: ['#ffffff','#16a34a'], pattern: 'plain',
        players: [
          P('T.Kästner','KL',25,52,55,0,0,0,50,45,1,0),P('S.Langer','KL',20,45,48,0,0,0,50,45,3,0),P('M.Marx','DEF',26,51,54,0,0,0,50,45,1,0),P('K.Nagel','DEF',24,51,54,0,0,0,50,45,1,0),P('J.Opitz','DEF',28,51,54,0,0,0,50,45,1,0),P('L.Quast','DEF',25,50,53,0,0,0,50,45,1,0),P('F.Prinz','DEF',22,49,52,0,0,0,50,45,2,0),P('P.Rausch','OS',26,52,55,0,0,0,50,45,1,0),P('A.Seifert','OS',23,51,54,0,0,0,50,45,1,0),P('D.Taube','OS',29,51,54,0,0,0,50,45,1,0),P('R.Vetter','OS',24,50,53,0,0,0,50,45,1,0),P('B.Wahl','OS',25,50,53,0,0,0,50,45,2,0),P('C.Unger','OS',21,49,52,0,0,0,50,45,3,0),P('H.Zander','FV',24,53,56,0,0,0,50,45,1,0),P('N.Ackermann','FV',22,51,54,0,0,0,50,45,1,0),P('O.Bauer E.','FV',27,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'GER_LIP', short: 'LIP', name: 'SV Lippstadt 08', stadium: 'Am Waldschlösschen',
        reputation: 48, budget: 0.34, kit1: ['#dc2626','#111827'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('M.Clemens','KL',26,50,53,0,0,0,48,43,1,0),P('T.Dittmar','KL',19,44,47,0,0,0,48,43,3,0),P('S.Eichler','DEF',25,49,52,0,0,0,48,43,1,0),P('K.Fiedler','DEF',28,49,52,0,0,0,48,43,1,0),P('F.Hesse B.','DEF',27,49,52,0,0,0,48,43,1,0),P('J.Gärtner','DEF',23,48,51,0,0,0,48,43,1,0),P('L.Jürgens','DEF',21,47,50,0,0,0,48,43,3,0),P('P.Kähler','OS',25,50,53,0,0,0,48,43,1,0),P('A.Löffler','OS',24,49,52,0,0,0,48,43,1,0),P('D.Mende','OS',29,49,52,0,0,0,48,43,1,0),P('R.Oswald','OS',26,49,52,0,0,0,48,43,1,0),P('C.Nitzsche','OS',22,48,51,0,0,0,48,43,2,0),P('B.Preuß','OS',23,48,51,0,0,0,48,43,2,0),P('H.Quandt','FV',25,51,54,0,0,0,48,43,1,0),P('N.Reimann','FV',22,49,52,0,0,0,48,43,1,0),P('O.Steffens','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      },
      {
        id: 'GER_HRN', short: 'HRN', name: 'Westfalia Herne', stadium: 'Schloss Strünkede',
        reputation: 48, budget: 0.32, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('K.Thiel','KL',25,50,53,0,0,0,48,43,1,0),P('M.Uhl','KL',20,44,47,0,0,0,48,43,3,0),P('T.Vogel B.','DEF',26,49,52,0,0,0,48,43,1,0),P('S.Wehner','DEF',24,49,52,0,0,0,48,43,1,0),P('J.Ziegler B.','DEF',28,49,52,0,0,0,48,43,1,0),P('L.Bremer','DEF',25,48,51,0,0,0,48,43,1,0),P('F.Albers','DEF',22,47,50,0,0,0,48,43,2,0),P('P.Clausen','OS',26,50,53,0,0,0,48,43,1,0),P('A.Drees','OS',23,49,52,0,0,0,48,43,1,0),P('D.Ehlers','OS',29,49,52,0,0,0,48,43,1,0),P('R.Gerdes','OS',24,48,51,0,0,0,48,43,1,0),P('B.Hagen','OS',25,48,51,0,0,0,48,43,2,0),P('C.Franzen','OS',21,47,50,0,0,0,48,43,3,0),P('H.Iversen','FV',24,51,54,0,0,0,48,43,1,0),P('N.Jacobs','FV',22,49,52,0,0,0,48,43,1,0),P('O.Kamps','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      },
      {
        id: 'GER_STR', short: 'STR', name: 'SV Straelen', stadium: 'Römerstraße',
        reputation: 47, budget: 0.28, kit1: ['#16a34a','#facc15'], kit2: ['#ffffff','#16a34a'], pattern: 'plain',
        players: [
          P('S.Lorenz B.','KL',26,49,52,0,0,0,47,42,1,0),P('T.Maas','KL',19,43,46,0,0,0,47,42,3,0),P('Sven Harlander','DEF',27,55,63,0,0,0,47,42,1,0),P('M.Nissen','DEF',25,48,51,0,0,0,47,42,1,0),P('K.Olsen','DEF',28,48,51,0,0,0,47,42,1,0),P('F.Quirin','DEF',27,48,51,0,0,0,47,42,1,0),P('J.Paulsen','DEF',23,47,50,0,0,0,47,42,2,0),P('L.Rath','DEF',21,46,49,0,0,0,47,42,3,0),P('P.Siemers','OS',25,49,52,0,0,0,47,42,1,0),P('A.Timm','OS',24,48,51,0,0,0,47,42,1,0),P('D.Ulbricht','OS',29,48,51,0,0,0,47,42,1,0),P('R.Wieczorek','OS',26,48,51,0,0,0,47,42,1,0),P('C.Vogler','OS',22,47,50,0,0,0,47,42,2,0),P('B.Zell','OS',23,47,50,0,0,0,47,42,3,0),P('H.Ahrens','FV',25,50,53,0,0,0,47,42,1,0),P('N.Behrens B.','FV',22,48,51,0,0,0,47,42,1,0),P('O.Claßen','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'GER_OST', short: 'OST', name: 'Adler Osterfeld', stadium: 'Waldstadion Rothebusch',
        reputation: 46, budget: 0.25, kit1: ['#111827','#facc15'], kit2: ['#ffffff','#111827'], pattern: 'plain',
        players: [
          P('T.Dreher','KL',25,48,51,0,0,0,46,41,1,0),P('S.Ebel','KL',20,42,45,0,0,0,46,41,3,0),P('M.Finke','DEF',26,47,50,0,0,0,46,41,1,0),P('K.Gehrke','DEF',24,47,50,0,0,0,46,41,1,0),P('J.Hahn B.','DEF',28,47,50,0,0,0,46,41,1,0),P('L.Jahn','DEF',25,46,49,0,0,0,46,41,1,0),P('F.Isenberg','DEF',22,45,48,0,0,0,46,41,2,0),P('P.Kämpf','OS',26,48,51,0,0,0,46,41,1,0),P('A.Lück','OS',23,47,50,0,0,0,46,41,1,0),P('D.Mühl','OS',29,47,50,0,0,0,46,41,1,0),P('R.Oster','OS',24,46,49,0,0,0,46,41,1,0),P('B.Pabst','OS',25,46,49,0,0,0,46,41,2,0),P('C.Nolte','OS',21,45,48,0,0,0,46,41,3,0),P('H.Richter B.','FV',24,49,52,0,0,0,46,41,1,0),P('N.Sander B.','FV',22,47,50,0,0,0,46,41,1,0),P('O.Taubert','FV',27,47,50,0,0,0,46,41,2,0)
        ]
      },
      {
        id: 'GER_HAM', short: 'HAM', name: 'Hammer SpVg', stadium: 'Mahlbergstadion',
        reputation: 47, budget: 0.28, kit1: ['#dc2626','#ffffff'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('M.Unger B.','KL',26,49,52,0,0,0,47,42,1,0),P('T.Vogt B.','KL',19,43,46,0,0,0,47,42,3,0),P('Timo Kemming','DEF',26,56,66,0,0,0,47,42,1,0),P('S.Wiese','DEF',25,48,51,0,0,0,47,42,1,0),P('K.Zahn','DEF',28,48,51,0,0,0,47,42,1,0),P('F.Böttcher','DEF',27,48,51,0,0,0,47,42,1,0),P('J.Albert','DEF',23,47,50,0,0,0,47,42,2,0),P('L.Cramer B.','DEF',21,46,49,0,0,0,47,42,3,0),P('P.Döring','OS',25,49,52,0,0,0,47,42,1,0),P('A.Eichhorn','OS',24,48,51,0,0,0,47,42,1,0),P('D.Förster','OS',29,48,51,0,0,0,47,42,1,0),P('R.Hartwig','OS',26,48,51,0,0,0,47,42,1,0),P('C.Giese B.','OS',22,47,50,0,0,0,47,42,2,0),P('B.Jahnke','OS',23,47,50,0,0,0,47,42,3,0),P('H.Keller E.','FV',25,50,53,0,0,0,47,42,1,0),P('N.Lutz','FV',22,48,51,0,0,0,47,42,1,0),P('O.Mohr','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'GER_HUL_G', short: 'HLS', name: 'VfB Hüls', stadium: 'Badeweiher',
        reputation: 47, budget: 0.28, kit1: ['#dc2626','#ffffff'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('K.Nitsch','KL',25,49,52,0,0,0,47,42,1,0),P('M.Oppermann','KL',20,43,46,0,0,0,47,42,3,0),P('Benjamin Sigmund','DEF',22,56,63,0,0,0,47,42,1,0),P('T.Pätzold','DEF',26,48,51,0,0,0,47,42,1,0),P('S.Reichert','DEF',24,48,51,0,0,0,47,42,1,0),P('J.Schäfer B.','DEF',28,48,51,0,0,0,47,42,1,0),P('L.Ullmann','DEF',25,47,50,0,0,0,47,42,2,0),P('F.Thiemann','DEF',22,46,49,0,0,0,47,42,3,0),P('P.Völkel','OS',26,49,52,0,0,0,47,42,1,0),P('A.Wenzel','OS',23,48,51,0,0,0,47,42,1,0),P('D.Ziegler C.','OS',29,48,51,0,0,0,47,42,1,0),P('R.Böttger','OS',24,47,50,0,0,0,47,42,1,0),P('B.Dörner','OS',25,47,50,0,0,0,47,42,2,0),P('C.Anders','OS',21,46,49,0,0,0,47,42,3,0),P('H.Ewald','FV',24,50,53,0,0,0,47,42,1,0),P('N.Fuchs B.','FV',22,48,51,0,0,0,47,42,1,0),P('O.Götz','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      }
    ]
  });

  FGM.Registry.registerLeague({
    id: 'GER_4_S', countryId: 'GER', tier: 4, splitPhase: false,
    name: { tr: 'Oberliga Güney (4. Lig)', en: 'Oberliga Süd/Bayern' },
    reputation: 49, promotionCount: 1, relegationCount: 0,
    clubs: [
      {
        id: 'GER_AUG', short: 'FCA', name: 'FC Augsburg', stadium: 'Rosenaustadion',
        reputation: 53, budget: 0.68, kit1: ['#16a34a','#dc2626'], kit2: ['#ffffff','#16a34a'], pattern: 'plain',
        players: [
          P('Z.Miletic','KL',31,55,58,0,0,0,53,48,1,0),P('C.Krieglmeier','KL',21,48,51,0,0,0,53,48,3,0),P('T.Drexler','DEF',27,54,57,0,0,0,53,48,1,0),P('M.Löring','DEF',28,54,57,0,0,0,53,48,1,0),P('I.Bode','DEF',24,53,56,0,0,0,53,48,1,0),P('S.Riedl','DEF',25,53,56,0,0,0,53,48,1,0),P('A.Wörle','DEF',22,51,54,0,0,0,53,48,2,0),P('M.Manislavic','OS',27,55,58,0,0,0,53,48,1,0),P('U.Ehlers','OS',26,54,57,0,0,0,53,48,1,0),P('D.Demir','OS',23,53,56,0,0,0,53,48,1,0),P('J.Coulibaly','OS',25,53,56,0,0,0,53,48,1,0),P('M.Bick','OS',28,53,56,0,0,0,53,48,2,0),P('S.Konjevic','OS',21,51,54,0,0,0,53,48,3,0),P('V.Manislavic','FV',27,56,59,0,0,0,53,48,1,0),P('T.Reeb','FV',24,54,57,0,0,0,53,48,1,0),P('A.Haller','FV',22,52,55,0,0,0,53,48,2,0)
        ]
      },
      {
        id: 'GER_ULM', short: 'ULM', name: 'SSV Ulm 1846', stadium: 'Donaustadion',
        reputation: 53, budget: 0.65, kit1: ['#111827','#ffffff'], kit2: ['#ffffff','#111827'], pattern: 'plain',
        players: [
          P('H.Betz','KL',23,54,57,0,0,0,53,48,1,0),P('S.Gühring','KL',21,48,51,0,0,0,53,48,3,0),P('R.Unsöld','DEF',26,53,56,0,0,0,53,48,1,0),P('M.Skowronek','DEF',25,53,56,0,0,0,53,48,1,0),P('D.Mendez','DEF',28,53,56,0,0,0,53,48,1,0),P('T.Rösler','DEF',24,52,55,0,0,0,53,48,1,0),P('S.Kaps','DEF',22,51,54,0,0,0,53,48,2,0),P('M.Gora','OS',31,54,57,0,0,0,53,48,1,0),P('J.Unsöld','OS',25,53,56,0,0,0,53,48,1,0),P('A.Intemperante','OS',23,53,56,0,0,0,53,48,1,0),P('D.Scharinger','OS',27,53,56,0,0,0,53,48,1,0),P('M.Trkulja','OS',24,52,55,0,0,0,53,48,2,0),P('B.Sahin','OS',21,50,53,0,0,0,53,48,3,0),P('D.Radojicic','FV',26,55,58,0,0,0,53,48,1,0),P('C.Weiller','FV',22,53,56,0,0,0,53,48,1,0),P('G.Serr','FV',25,53,56,0,0,0,53,48,2,0)
        ]
      },
      {
        id: 'GER_SBY', short: 'BAY_G', name: 'SpVgg Bayreuth', stadium: 'Hans-Walter-Wild',
        reputation: 49, budget: 0.38, kit1: ['#facc15','#111827'], kit2: ['#111827','#facc15'], pattern: 'plain',
        players: [
          P('S.Berchthold','KL',25,51,54,0,0,0,49,44,1,0),P('T.Hofmann B.','KL',20,45,48,0,0,0,49,44,3,0),P('Thomas Langbein','DEF',34,56,69,0,0,0,49,44,1,0),P('M.Füßmann','DEF',26,50,53,0,0,0,49,44,1,0),P('K.Seufert','DEF',24,50,53,0,0,0,49,44,1,0),P('J.Heckenberger','DEF',28,50,53,0,0,0,49,44,1,0),P('L.Arancino','DEF',25,49,52,0,0,0,49,44,2,0),P('F.Eckstein','DEF',22,48,51,0,0,0,49,44,3,0),P('P.Bauer F.','OS',26,51,54,0,0,0,49,44,1,0),P('A.Stapelfeld','OS',23,50,53,0,0,0,49,44,1,0),P('D.Konradi','OS',29,50,53,0,0,0,49,44,1,0),P('R.Contala','OS',24,49,52,0,0,0,49,44,1,0),P('B.Kossmann','OS',25,49,52,0,0,0,49,44,2,0),P('C.Wurster','OS',21,48,51,0,0,0,49,44,3,0),P('M.Sajaja','FV',24,52,55,0,0,0,49,44,1,0),P('N.Fuchs C.','FV',22,50,53,0,0,0,49,44,1,0),P('O.Fischer B.','FV',27,50,53,0,0,0,49,44,2,0)
        ]
      },
      {
        id: 'GER_FEU', short: 'FEU', name: '1. SC Feucht', stadium: 'Waldstadion Feucht',
        reputation: 48, budget: 0.34, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('M.Keller B.','KL',26,50,53,0,0,0,48,43,1,0),P('T.Müller B.','KL',19,44,47,0,0,0,48,43,3,0),P('S.Schmidt B.','DEF',25,49,52,0,0,0,48,43,1,0),P('K.Schneider B.','DEF',28,49,52,0,0,0,48,43,1,0),P('F.Weber B.','DEF',27,49,52,0,0,0,48,43,1,0),P('J.Fischer C.','DEF',23,48,51,0,0,0,48,43,1,0),P('L.Meyer C.','DEF',21,47,50,0,0,0,48,43,3,0),P('P.Wagner B.','OS',25,50,53,0,0,0,48,43,1,0),P('A.Becker B.','OS',24,49,52,0,0,0,48,43,1,0),P('D.Schulz B.','OS',29,49,52,0,0,0,48,43,1,0),P('R.Schäfer C.','OS',26,49,52,0,0,0,48,43,1,0),P('C.Hoffmann B.','OS',22,48,51,0,0,0,48,43,2,0),P('B.Koch B.','OS',23,48,51,0,0,0,48,43,2,0),P('H.Bauer G.','FV',25,51,54,0,0,0,48,43,1,0),P('N.Richter C.','FV',22,49,52,0,0,0,48,43,1,0),P('O.Klein B.','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      },
      {
        id: 'GER_PFU', short: 'PFU', name: 'SC Pfullendorf', stadium: 'Geberit-Arena',
        reputation: 50, budget: 0.42, kit1: ['#dc2626','#ffffff'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('R.Hermanutz','KL',27,52,55,0,0,0,50,45,1,0),P('S.Wohlfarth','KL',21,45,48,0,0,0,50,45,3,0),P('M.Rapp','DEF',24,51,54,0,0,0,50,45,1,0),P('K.Deufel','DEF',26,51,54,0,0,0,50,45,1,0),P('J.Kiefer B.','DEF',28,51,54,0,0,0,50,45,1,0),P('L.Bucher','DEF',25,50,53,0,0,0,50,45,1,0),P('F.Fuchs C.','DEF',22,49,52,0,0,0,50,45,2,0),P('P.Rogg','OS',25,52,55,0,0,0,50,45,1,0),P('A.Buck','OS',24,51,54,0,0,0,50,45,1,0),P('D.Schnetzler','OS',29,51,54,0,0,0,50,45,1,0),P('R.Magdic','OS',26,50,53,0,0,0,50,45,1,0),P('C.Schumacher B.','OS',22,49,52,0,0,0,50,45,2,0),P('B.Gmünder','OS',23,49,52,0,0,0,50,45,3,0),P('M.Blessin','FV',25,53,56,0,0,0,50,45,1,0),P('N.Barlecaj','FV',22,51,54,0,0,0,50,45,1,0),P('O.Hagg','FV',27,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'GER_SAN', short: 'SAN', name: 'SV Sandhausen', stadium: 'Hardtwaldstadion',
        reputation: 49, budget: 0.40, kit1: ['#111827','#ffffff'], kit2: ['#ffffff','#111827'], pattern: 'plain',
        players: [
          P('T.Hickel','KL',25,51,54,0,0,0,49,44,1,0),P('S.Ritter B.','KL',20,45,48,0,0,0,49,44,3,0),P('M.Höpfner','DEF',26,50,53,0,0,0,49,44,1,0),P('K.Glibo','DEF',24,50,53,0,0,0,49,44,1,0),P('J.Kolb B.','DEF',28,50,53,0,0,0,49,44,1,0),P('L.Klingmann','DEF',25,49,52,0,0,0,49,44,1,0),P('F.Throm','DEF',22,48,51,0,0,0,49,44,2,0),P('P.Bindnagel','OS',26,51,54,0,0,0,49,44,1,0),P('A.Beisel','OS',23,50,53,0,0,0,49,44,1,0),P('D.Löbich','OS',29,50,53,0,0,0,49,44,1,0),P('R.Bickel B.','OS',24,49,52,0,0,0,49,44,1,0),P('B.Hammel','OS',25,49,52,0,0,0,49,44,2,0),P('C.Kastner','OS',21,48,51,0,0,0,49,44,3,0),P('H.Keller F.','FV',24,52,55,0,0,0,49,44,1,0),P('N.Bauer H.','FV',22,50,53,0,0,0,49,44,1,0),P('O.Weber C.','FV',27,50,53,0,0,0,49,44,2,0)
        ]
      },
      {
        id: 'GER_KAS', short: 'KSV', name: 'KSV Hessen Kassel', stadium: 'Auestadion',
        reputation: 50, budget: 0.44, kit1: ['#dc2626','#ffffff'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('Z.Zeliko','KL',26,52,55,0,0,0,50,45,1,0),P('T.Stöhr','KL',19,45,48,0,0,0,50,45,3,0),P('Arndt Sillmann','DEF',25,56,66,0,0,0,50,45,1,0),P('M.Krause B.','DEF',25,51,54,0,0,0,50,45,1,0),P('K.Schönewolf','DEF',28,51,54,0,0,0,50,45,1,0),P('F.Radler','DEF',27,50,53,0,0,0,50,45,1,0),P('J.Keim','DEF',23,49,52,0,0,0,50,45,2,0),P('L.Klinger','DEF',21,48,51,0,0,0,50,45,3,0),P('M.Mayer','OS',25,52,55,0,0,0,50,45,1,0),P('A.Chala','OS',24,51,54,0,0,0,50,45,1,0),P('D.Breitenreiter','OS',29,51,54,0,0,0,50,45,1,0),P('R.Arnold B.','OS',26,50,53,0,0,0,50,45,1,0),P('C.Busch B.','OS',22,49,52,0,0,0,50,45,2,0),P('B.Beyer B.','OS',23,49,52,0,0,0,50,45,3,0),P('T.Bauer B.','FV',25,54,57,0,0,0,50,45,1,0),P('N.Cesar','FV',22,51,54,0,0,0,50,45,1,0),P('O.Usta','FV',27,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'GER_FSV', short: 'FSV_F', name: 'FSV Frankfurt', stadium: 'Bornheimer Hang',
        reputation: 50, budget: 0.44, kit1: ['#111827','#38bdf8'], kit2: ['#ffffff','#111827'], pattern: 'plain',
        players: [
          P('K.Zimmermann B.','KL',25,52,55,0,0,0,50,45,1,0),P('M.Jourdan','KL',20,45,48,0,0,0,50,45,3,0),P('T.Höhle','DEF',26,51,54,0,0,0,50,45,1,0),P('S.Strack','DEF',24,51,54,0,0,0,50,45,1,0),P('J.Winter B.','DEF',28,51,54,0,0,0,50,45,1,0),P('L.Oppermann B.','DEF',25,50,53,0,0,0,50,45,1,0),P('F.Laurito','DEF',22,49,52,0,0,0,50,45,2,0),P('P.Rüppel','OS',26,52,55,0,0,0,50,45,1,0),P('A.Uyanik','OS',23,51,54,0,0,0,50,45,1,0),P('D.Dzihic','OS',29,51,54,0,0,0,50,45,1,0),P('R.Bock B.','OS',24,50,53,0,0,0,50,45,1,0),P('B.Brendel','OS',25,50,53,0,0,0,50,45,2,0),P('C.Hübner B.','OS',21,49,52,0,0,0,50,45,3,0),P('H.Ciftci','FV',24,53,56,0,0,0,50,45,1,0),P('N.Levy','FV',22,51,54,0,0,0,50,45,1,0),P('O.Kreuz','FV',27,51,54,0,0,0,50,45,2,0)
        ]
      },
      {
        id: 'GER_PIR', short: 'PIR', name: 'FK Pirmasens', stadium: 'Sportpark Husterhöhe',
        reputation: 48, budget: 0.32, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('S.Steigelmann','KL',26,50,53,0,0,0,48,43,1,0),P('T.Schwartz','KL',19,44,47,0,0,0,48,43,3,0),P('M.Kriegshäuser','DEF',25,49,52,0,0,0,48,43,1,0),P('K.Lechner','DEF',28,49,52,0,0,0,48,43,1,0),P('F.Schaufler','DEF',27,49,52,0,0,0,48,43,1,0),P('J.Hildebrandt','DEF',23,48,51,0,0,0,48,43,1,0),P('L.Paulus B.','DEF',21,47,50,0,0,0,48,43,3,0),P('P.Baum','OS',25,50,53,0,0,0,48,43,1,0),P('A.Burch','OS',24,49,52,0,0,0,48,43,1,0),P('D.Weißmann','OS',29,49,52,0,0,0,48,43,1,0),P('R.Reich','OS',26,49,52,0,0,0,48,43,1,0),P('C.Trapp','OS',22,48,51,0,0,0,48,43,2,0),P('B.Beller','OS',23,48,51,0,0,0,48,43,2,0),P('H.Carvalho','FV',25,51,54,0,0,0,48,43,1,0),P('N.Weller','FV',22,49,52,0,0,0,48,43,1,0),P('O.Deng','FV',27,49,52,0,0,0,48,43,2,0)
        ]
      },
      {
        id: 'GER_WOR', short: 'WOR', name: 'Wormatia Worms', stadium: 'Wormatia-Stadion',
        reputation: 49, budget: 0.36, kit1: ['#dc2626','#ffffff'], kit2: ['#ffffff','#dc2626'], pattern: 'plain',
        players: [
          P('T.Jenner','KL',25,51,54,0,0,0,49,44,1,0),P('S.Ritter C.','KL',20,45,48,0,0,0,49,44,3,0),P('Kai-Uwe Giersch','DEF',26,56,68,0,0,0,49,44,1,0),P('M.Lang B.','DEF',26,50,53,0,0,0,49,44,1,0),P('K.Roesner','DEF',24,50,53,0,0,0,49,44,1,0),P('J.Jones','DEF',28,50,53,0,0,0,49,44,1,0),P('L.Klotz','DEF',25,49,52,0,0,0,49,44,2,0),P('F.Magin','DEF',22,48,51,0,0,0,49,44,3,0),P('P.Gutzler','OS',26,51,54,0,0,0,49,44,1,0),P('A.Gebhardt','OS',23,50,53,0,0,0,49,44,1,0),P('D.Cuc','OS',29,50,53,0,0,0,49,44,1,0),P('R.Probst','OS',24,49,52,0,0,0,49,44,1,0),P('B.Wischang','OS',25,49,52,0,0,0,49,44,2,0),P('C.Bopp','OS',21,48,51,0,0,0,49,44,3,0),P('H.Bolm','FV',24,52,55,0,0,0,49,44,1,0),P('N.Schmitt C.','FV',22,50,53,0,0,0,49,44,1,0),P('O.Glasner B.','FV',27,50,53,0,0,0,49,44,2,0)
        ]
      },
      {
        id: 'GER_PFO', short: 'PFO', name: '1. FC Pforzheim', stadium: 'Brötzinger Tal',
        reputation: 47, budget: 0.28, kit1: ['#38bdf8','#ffffff'], kit2: ['#ffffff','#38bdf8'], pattern: 'plain',
        players: [
          P('M.Richter D.','KL',26,49,52,0,0,0,47,42,1,0),P('T.Keller G.','KL',19,43,46,0,0,0,47,42,3,0),P('S.Bauer I.','DEF',25,48,51,0,0,0,47,42,1,0),P('K.Weber D.','DEF',28,48,51,0,0,0,47,42,1,0),P('F.Koch C.','DEF',27,48,51,0,0,0,47,42,1,0),P('J.Schäfer D.','DEF',23,47,50,0,0,0,47,42,1,0),P('L.Wagner C.','DEF',21,46,49,0,0,0,47,42,3,0),P('P.Becker C.','OS',25,49,52,0,0,0,47,42,1,0),P('A.Schulz C.','OS',24,48,51,0,0,0,47,42,1,0),P('D.Hoffmann C.','OS',29,48,51,0,0,0,47,42,1,0),P('R.Wolf B.','OS',26,48,51,0,0,0,47,42,1,0),P('C.Klein C.','OS',22,47,50,0,0,0,47,42,2,0),P('B.Schröder B.','OS',23,47,50,0,0,0,47,42,2,0),P('H.Neumann B.','FV',25,50,53,0,0,0,47,42,1,0),P('N.Schwarz B.','FV',22,48,51,0,0,0,47,42,1,0),P('O.Braun B.','FV',27,48,51,0,0,0,47,42,2,0)
        ]
      },
      {
        id: 'GER_WUR', short: 'WUR', name: 'Würzburger FV', stadium: 'Sepp-Endres',
        reputation: 46, budget: 0.25, kit1: ['#1d4ed8','#ffffff'], kit2: ['#ffffff','#1d4ed8'], pattern: 'plain',
        players: [
          P('K.Krüger B.','KL',25,48,51,0,0,0,46,41,1,0),P('M.Hofmann C.','KL',20,42,45,0,0,0,46,41,3,0),P('T.Hartmann B.','DEF',26,47,50,0,0,0,46,41,1,0),P('S.Lange B.','DEF',24,47,50,0,0,0,46,41,1,0),P('J.Schmitt D.','DEF',28,47,50,0,0,0,46,41,1,0),P('L.Schmitz B.','DEF',25,46,49,0,0,0,46,41,1,0),P('F.Werner B.','DEF',22,45,48,0,0,0,46,41,2,0),P('P.Krause C.','OS',26,48,51,0,0,0,46,41,1,0),P('A.Meier B.','OS',23,47,50,0,0,0,46,41,1,0),P('D.Lehmann B.','OS',29,47,50,0,0,0,46,41,1,0),P('R.Schulze B.','OS',24,46,49,0,0,0,46,41,1,0),P('B.Maier B.','OS',25,46,49,0,0,0,46,41,2,0),P('C.Schmid B.','OS',21,45,48,0,0,0,46,41,3,0),P('H.Köhler B.','FV',24,49,52,0,0,0,46,41,1,0),P('N.Herrmann B.','FV',22,47,50,0,0,0,46,41,1,0),P('O.König B.','FV',27,47,50,0,0,0,46,41,2,0)
        ]
      }
    ]
  });
})(window.FGM);

