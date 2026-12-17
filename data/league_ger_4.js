(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });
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
      C('GER_EMD','EMD','Kickers Emden','Ostfriesland-Stadion',50,0.42,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'S.Meyer|KL|26|52,M.Schulz|KL|20|45,T.Weber|DEF|25|51,K.Wagner|DEF|28|51,J.Becker|DEF|23|49,F.Hoffmann|DEF|27|50,L.Schaefer|DEF|21|48,P.Koch|OS|25|52,A.Bauer|OS|24|51,D.Richter|OS|29|51,C.Klein|OS|22|49,R.Wolf|OS|26|50,B.Schroeder|OS|23|49,H.Neumann|FV|25|53,N.Schwarz|FV|22|51,O.Zimmermann|FV|27|51'),
      C('GER_MEP','MEP','SV Meppen','Emslandstadion',51,0.45,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'T.Braun|KL|25|53,S.Krueger|KL|20|46,M.Hofmann|DEF|26|52,K.Hartmann|DEF|24|52,J.Lange|DEF|28|52,F.Schmitt|DEF|22|50,L.Werner|DEF|25|51,P.Schmitz|OS|26|53,A.Krause|OS|23|52,D.Meier|OS|29|52,C.Lehmann|OS|21|50,R.Schmid|OS|24|51,B.Schulze|OS|25|51,H.Maier|FV|24|54,N.Koehler|FV|22|52,O.Herrmann|FV|27|52'),
      C('GER_OLD','OLD_G','VfB Oldenburg','Marschweg-Stadion',50,0.42,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'M.Koenig|KL|26|52,T.Walter|KL|19|45,S.Mayer|DEF|25|51,K.Huber|DEF|28|51,J.Kaiser|DEF|23|49,F.Fuchs|DEF|27|50,L.Peters|DEF|21|48,P.Lang|OS|25|52,A.Scholz|OS|24|51,D.Moeller|OS|29|51,C.Weiss|OS|22|49,R.Jung|OS|26|50,B.Hahn|OS|23|49,H.Schubert|FV|25|53,N.Vogel|FV|22|51,O.Friedrich|FV|27|51'),
      C('GER_WIL','WIL','SV Wilhelmshaven','Jadestadion',49,0.36,['#dc2626','#facc15'],['#ffffff','#dc2626'],'plain',
        'K.Keller|KL|25|51,M.Guenther|KL|20|45,T.Frank|DEF|26|50,S.Berger|DEF|24|50,J.Winkler|DEF|28|50,F.Roth|DEF|22|48,L.Beck|DEF|25|49,P.Lorenz|OS|26|51,A.Baumann|OS|23|50,D.Franke|OS|29|50,C.Albrecht|OS|21|48,R.Schuster|OS|24|49,B.Simon|OS|25|49,H.Ludwig|FV|24|52,N.Boehm|FV|22|50,O.Winter|FV|27|50'),
      C('GER_CLP','CLP','BV Cloppenburg','PK-Sportpark',48,0.32,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'S.Kraus|KL|26|50,T.Martin|KL|19|44,M.Schumacher|DEF|25|49,K.Kraemer|DEF|28|49,J.Vogt|DEF|23|48,F.Stein|DEF|27|49,L.Jaeger|DEF|21|47,P.Otto|OS|25|50,A.Sommer|OS|24|49,D.Gross|OS|29|49,C.Seidel|OS|22|48,R.Heinrich|OS|26|49,B.Brandt|OS|23|48,H.Haas|FV|25|51,N.Schreiber|FV|22|49,O.Graf|FV|27|49'),
      C('GER_NDH','NDH','Eintracht Nordhorn','Eintracht-Stadion',48,0.32,['#dc2626','#ffffff'],['#ffffff','#dc2626'],'plain',
        'T.Schulte|KL|25|50,S.Dietrich|KL|20|44,M.Ziegler|DEF|26|49,K.Kuhn|DEF|24|49,J.Kuehn|DEF|28|49,F.Pohl|DEF|22|47,L.Engel|DEF|25|48,P.Horn|OS|26|50,A.Busch|OS|23|49,D.Bergmann|OS|29|49,C.Thomas|OS|21|47,R.Voigt|OS|24|48,B.Sauer|OS|25|48,H.Arnold|FV|24|51,N.Wolff|FV|22|49,O.Pfeiffer|FV|27|49'),
      C('GER_CON','CNC_G','Concordia Hamburg','Marienthal',47,0.28,['#dc2626','#111827'],['#ffffff','#dc2626'],'plain',
        'M.Jansen|KL|26|49,T.Beyer|KL|19|43,S.Hansen|DEF|25|48,K.Ernst|DEF|28|48,J.Lindner|DEF|23|47,F.Huebner|DEF|27|48,L.Kramer|DEF|21|46,P.Bock|OS|25|49,A.Grimm|OS|24|48,D.Lenz|OS|29|48,C.Kunz|OS|22|47,R.Kern|OS|26|48,B.Moser|OS|23|47,H.Riedel|FV|25|50,N.Bauer B.|FV|22|48,O.Wirth|FV|27|48'),
      C('GER_ALT','ALT','Altona 93','Adolf-Jäger-Kampfbahn',47,0.30,['#111827','#ffffff'],['#ffffff','#111827'],'plain',
        'K.Reuter|KL|25|49,M.Bode|KL|20|43,T.Stark|DEF|26|48,S.Geiger|DEF|24|48,J.Keller B.|DEF|28|48,F.Thiele|DEF|22|46,L.Niemann|DEF|25|47,P.Kraft|OS|26|49,A.Hesse|OS|23|48,D.Kiefer|OS|29|48,C.Giese|OS|21|46,R.Heinemann|OS|24|47,B.Ullrich|OS|25|47,H.Berndt|FV|24|50,N.Kruse|FV|22|48,O.Runge|FV|27|48'),
      C('GER_AHN','AHN','Arminia Hannover','Rudolf-Kalweit',47,0.28,['#16a34a','#ffffff'],['#ffffff','#16a34a'],'plain',
        'S.Buehler|KL|26|49,T.Metzger|KL|19|43,M.Frey|DEF|25|48,K.Link|DEF|28|48,J.Stahl|DEF|23|47,F.Heine|DEF|27|48,L.Kolb|DEF|21|46,P.Witte|OS|25|49,A.Ritter|OS|24|48,D.Steiner|OS|29|48,C.Fink|OS|22|47,R.Binder|OS|26|48,B.Ebert|OS|23|47,H.Hanke|FV|25|50,N.Brunner|FV|22|48,O.Grote|FV|27|48'),
      C('GER_HIL','HIL','VfV Hildesheim','Friedrich-Ebert',46,0.25,['#dc2626','#ffffff'],['#ffffff','#dc2626'],'plain',
        'T.Heller|KL|25|48,S.Brand|KL|20|42,M.Fricke|DEF|26|47,K.Baer|DEF|24|47,J.Biermann|DEF|28|47,F.Hagemann|DEF|22|45,L.Buhlmann|DEF|25|46,P.Behrens|OS|26|48,A.Korte|OS|23|47,D.Wilke|OS|29|47,C.Reese|OS|21|45,R.Mertens|OS|24|46,B.Pieper|OS|25|46,H.Kopp|FV|24|49,N.Bohn|FV|22|47,O.Luecke|FV|27|47'),
      C('GER_LUN','LUN','Lüneburger SK','Wilschenbruch',47,0.28,['#111827','#ffffff'],['#ffffff','#111827'],'plain',
        'M.Rabe|KL|26|49,T.Dorn|KL|19|43,S.Kohn|DEF|25|48,K.Pfeifer|DEF|28|48,J.Diehl|DEF|23|47,F.Bausch|DEF|27|48,L.Noll|DEF|21|46,P.Keil|OS|25|49,A.Heim|OS|24|48,D.Zink|OS|29|48,C.Moll|OS|22|47,R.Bickel|OS|26|48,B.Rauch|OS|23|47,H.Bauer C.|FV|25|50,N.Kloss|FV|22|48,O.Sander|FV|27|48'),
      C('GER_BRG_G','BRG','ASV Bergedorf 85','Sander Tannen',46,0.25,['#111827','#ffffff'],['#ffffff','#111827'],'plain',
        'K.Eckert|KL|25|48,M.Hauck|KL|20|42,T.Kohl|DEF|26|47,S.Dahl|DEF|24|47,J.Ruh|DEF|28|47,F.Held|DEF|22|45,L.Krug|DEF|25|46,P.Bahr|OS|26|48,A.Volk|OS|23|47,D.Scholl|OS|29|47,C.Ruhl|OS|21|45,R.Stolz|OS|24|46,B.Meister|OS|25|46,H.Keller C.|FV|24|49,N.Faber|FV|22|47,O.Heintz|FV|27|47')
    ]
  });

  FGM.Registry.registerLeague({
    id: 'GER_4_NO', countryId: 'GER', tier: 4, splitPhase: false,
    name: { tr: 'Oberliga Kuzeydoğu (4. Lig)', en: 'Oberliga Nordost' },
    reputation: 49, promotionCount: 1, relegationCount: 0,
    clubs: [
      C('GER_DDR','SGD','Dynamo Dresden','Rudolf-Harbig',54,0.75,['#facc15','#111827'],['#111827','#facc15'],'plain',
        'I.Kresic|KL|27|56,O.Herber|KL|21|49,V.Oppitz|DEF|23|55,L.Paulus|DEF|26|54,F.Heller|DEF|24|54,R.Csik|DEF|28|54,S.Kukielka|DEF|25|53,D.Wagefeld|OS|20|54,M.Heidrich|OS|31|56,M.Fröhlich|OS|24|54,M.Neubert|OS|25|54,C.Jovanovic|OS|27|54,S.Beuchel|OS|27|54,T.Neubert|FV|21|56,R.Jovanovic|FV|19|54,D.Petrowsky|FV|24|54'),
      C('GER_JEN','JEN','Carl Zeiss Jena','Ernst-Abbe-Sportfeld',52,0.60,['#1d4ed8','#facc15'],['#ffffff','#1d4ed8'],'plain',
        'C.Person|KL|20|53,T.Kraus|KL|24|51,R.Maul|DEF|28|53,A.Ziegner|DEF|24|53,S.Kowalik|DEF|26|52,M.Holetschek|DEF|29|52,T.Schmidt|DEF|22|51,B.Schneider B.|OS|25|54,T.Ziegner|OS|23|54,F.Jovic|OS|25|53,C.Weber|OS|27|52,M.Zimmermann|OS|21|51,S.Ritter|OS|24|52,M.Hähnge|FV|23|55,S.Helbig|FV|24|54,A.Lanza|FV|26|53'),
      C('GER_SAC','SAC','Sachsen Leipzig','Alfred-Kunze-Sportpark',50,0.45,['#16a34a','#ffffff'],['#ffffff','#16a34a'],'plain',
        'R.Twardzik|KL|30|53,M.Keller|KL|21|47,S.Berger B.|DEF|25|51,H.Krämer|DEF|27|51,M.Soltau|DEF|23|50,T.Böcker|DEF|28|51,K.Römer|DEF|22|49,M.Cimander|OS|25|52,S.Kühne|OS|21|50,N.Geißler|OS|26|51,A.Bittner|OS|24|50,F.Seifert|OS|28|51,J.Koslov|OS|29|51,S.Zimme|FV|24|53,M.Breitkopf|FV|22|51,T.Schäfer|FV|26|51'),
      C('GER_ZWI','ZWI','FSV Zwickau','Westsachsenstadion',50,0.42,['#dc2626','#ffffff'],['#ffffff','#dc2626'],'plain',
        'R.Süss|KL|26|52,M.Fährmann|KL|20|45,T.Köhler|DEF|25|51,S.Krauß|DEF|28|51,M.Werner|DEF|23|49,J.Bär|DEF|27|50,L.Meyer B.|DEF|21|48,P.Müller|OS|25|52,A.Schmidt|OS|24|51,D.Schneider|OS|29|51,C.Fischer|OS|22|49,R.Weber|OS|26|50,B.Wagner|OS|23|49,H.Becker|FV|25|53,N.Hoffmann|FV|22|51,O.Schäfer|FV|27|51'),
      C('GER_HAL','HAL_G','Hallescher FC','Kurt-Wabbel-Stadion',50,0.44,['#dc2626','#ffffff'],['#ffffff','#dc2626'],'plain',
        'D.Küpper|KL|25|52,S.Horvat|KL|20|45,M.Koch|DEF|26|51,T.Bauer|DEF|24|51,K.Richter|DEF|28|51,J.Klein|DEF|22|49,F.Wolf|DEF|25|50,L.Schröder|OS|26|52,P.Neumann|OS|23|51,A.Schwarz|OS|29|51,D.Zimmermann|OS|21|49,C.Braun|OS|24|50,R.Krüger|OS|25|50,B.Hofmann|FV|24|53,H.Hartmann|FV|22|51,N.Lange|FV|27|51'),
      C('GER_PLA','PLA_G','VFC Plauen','Vogtlandstadion',49,0.36,['#facc15','#111827'],['#111827','#facc15'],'plain',
        'S.Golle|KL|26|51,T.Ziegner B.|KL|19|45,M.Schmitt|DEF|25|50,K.Werner|DEF|28|50,J.Schmitz|DEF|23|49,F.Krause|DEF|27|50,L.Meier|DEF|21|48,P.Lehmann|OS|25|51,A.Schmid|OS|24|50,D.Schulze|OS|29|50,C.Maier|OS|22|49,R.Köhler|OS|26|50,B.Herrmann|OS|23|49,H.König|FV|25|52,N.Walter|FV|22|50,O.Mayer|FV|27|50'),
      C('GER_BFC','BFC','BFC Dynamo','Sportforum Hohenschönhausen',49,0.38,['#7f1d1d','#ffffff'],['#ffffff','#7f1d1d'],'plain',
        'T.Hahn|KL|25|51,S.Huber|KL|20|45,M.Kaiser|DEF|26|50,K.Fuchs|DEF|24|50,J.Peters|DEF|28|50,F.Lang|DEF|22|48,L.Scholz|DEF|25|49,P.Möller|OS|26|51,A.Weiß|OS|23|50,D.Jung|OS|29|50,C.Schubert|OS|21|48,R.Vogel|OS|24|49,B.Friedrich|OS|25|49,H.Keller D.|FV|24|52,N.Günther|FV|22|50,O.Frank|FV|27|50'),
      C('GER_TBB','TBB','Tennis Borussia Berlin','Mommsenstadion',50,0.42,['#6d28d9','#ffffff'],['#ffffff','#6d28d9'],'plain',
        'S.Berger C.|KL|26|52,T.Winkler|KL|19|45,M.Roth|DEF|25|51,K.Beck|DEF|28|51,J.Lorenz|DEF|23|49,F.Baumann|DEF|27|50,L.Franke|DEF|21|48,P.Albrecht|OS|25|52,A.Schuster|OS|24|51,D.Simon|OS|29|51,C.Ludwig|OS|22|49,R.Böhm|OS|26|50,B.Winter|OS|23|49,H.Kraus|FV|25|53,N.Martin|FV|22|51,O.Schumacher|FV|27|51'),
      C('GER_TUR','TRK_B','Türkiyemspor Berlin','Katzbachstadion',47,0.28,['#38bdf8','#ffffff'],['#ffffff','#38bdf8'],'plain',
        'M.Yılmaz B.|KL|25|49,T.Kaya B.|KL|20|43,S.Demir B.|DEF|26|48,K.Şahin B.|DEF|24|48,J.Öztürk B.|DEF|28|48,F.Aydın B.|DEF|22|46,L.Çelik B.|DEF|25|47,P.Arslan B.|OS|26|49,A.Doğan B.|OS|23|48,D.Koç B.|OS|29|48,C.Krämer|OS|21|46,R.Vogt|OS|24|47,B.Stein|OS|25|47,H.Jäger|FV|24|50,N.Otto|FV|22|48,O.Sommer|FV|27|48'),
      C('GER_OPT','OPT','Optik Rathenow','Vogelgesang',46,0.25,['#dc2626','#ffffff'],['#ffffff','#dc2626'],'plain',
        'S.Groß|KL|26|48,T.Seidel|KL|19|42,M.Heinrich|DEF|25|47,K.Brandt|DEF|28|47,J.Haas|DEF|23|46,F.Schreiber|DEF|27|47,L.Graf|DEF|21|45,P.Schulte|OS|25|48,A.Dietrich|OS|24|47,D.Ziegler|OS|29|47,C.Kuhn|OS|22|46,R.Kühn|OS|26|47,B.Pohl|OS|23|46,H.Engel|FV|25|49,N.Horn|FV|22|47,O.Busch|FV|27|47'),
      C('GER_VFB','VFB_L','VfB Leipzig','Bruno-Plache-Stadion',50,0.42,['#1d4ed8','#facc15'],['#ffffff','#1d4ed8'],'plain',
        'T.Bergmann|KL|25|52,S.Thomas|KL|20|45,M.Voigt|DEF|26|51,K.Sauer|DEF|24|51,J.Arnold|DEF|28|51,F.Wolff|DEF|22|49,L.Pfeiffer|DEF|25|50,P.Jansen|OS|26|52,A.Beyer|OS|23|51,D.Hansen|OS|29|51,C.Ernst|OS|21|49,R.Lindner|OS|24|50,B.Hübner|OS|25|50,H.Kramer|FV|24|53,N.Bock|FV|22|51,O.Grimm|FV|27|51'),
      C('GER_BRB','BRB','Stahl Brandenburg','Quenz',46,0.25,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'M.Lenz|KL|26|48,T.Kunz|KL|19|42,S.Kern|DEF|25|47,K.Moser|DEF|28|47,J.Riedel|DEF|23|46,F.Wirth|DEF|27|47,L.Reuter|DEF|21|45,P.Bode|OS|25|48,A.Stark|OS|24|47,D.Geiger|OS|29|47,C.Thiele|OS|22|46,R.Niemann|OS|26|47,B.Kraft|OS|23|46,H.Hesse|FV|25|49,N.Kiefer|FV|22|47,O.Giese|FV|27|47')
    ]
  });

  FGM.Registry.registerLeague({
    id: 'GER_4_W', countryId: 'GER', tier: 4, splitPhase: false,
    name: { tr: 'Oberliga Batı (4. Lig)', en: 'Oberliga West/Nordrhein' },
    reputation: 49, promotionCount: 1, relegationCount: 0,
    clubs: [
      C('GER_WUP','WUP','Wuppertaler SV','Stadion am Zoo',52,0.58,['#dc2626','#1d4ed8'],['#ffffff','#dc2626'],'plain',
        'C.Maly|KL|26|54,S.Heinemann|KL|20|47,M.Stuckmann|DEF|25|53,K.Kohlhaas|DEF|28|53,J.Mehic|DEF|23|51,F.Bruckner|DEF|27|52,L.Ullrich|DEF|21|50,P.Berndt|OS|25|54,A.Kruse|OS|24|53,D.Runge|OS|29|53,C.Bühler|OS|22|51,R.Metzger|OS|26|52,B.Frey|OS|23|51,M.Bayertz|FV|25|56,N.Link|FV|22|53,O.Stahl|FV|27|53'),
      C('GER_BON','BON','Bonner SC','Sportpark Nord',49,0.38,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'T.Heine|KL|25|51,S.Kolb|KL|20|45,M.Witte|DEF|26|50,K.Ritter|DEF|24|50,J.Steiner|DEF|28|50,F.Fink|DEF|22|48,L.Binder|DEF|25|49,P.Ebert|OS|26|51,A.Hanke|OS|23|50,D.Brunner|OS|29|50,C.Grote|OS|21|48,R.Heller|OS|24|49,B.Brand|OS|25|49,H.Fricke|FV|24|52,N.Bär|FV|22|50,O.Biermann|FV|27|50'),
      C('GER_SWE','SWE_G','ETB SW Essen','Uhlenkrug',48,0.34,['#111827','#ffffff'],['#ffffff','#111827'],'plain',
        'M.Hagemann|KL|26|50,T.Behrens|KL|19|44,S.Korte|DEF|25|49,K.Wilke|DEF|28|49,J.Reese|DEF|23|48,F.Mertens|DEF|27|49,L.Pieper|DEF|21|47,P.Kopp|OS|25|50,A.Bohn|OS|24|49,D.Lücke|OS|29|49,C.Rabe|OS|22|48,R.Dorn|OS|26|49,B.Kohn|OS|23|48,H.Pfeifer|FV|25|51,N.Diehl|FV|22|49,O.Bausch|FV|27|49'),
      C('GER_VEL','VEL','SSVg Velbert','Sonnenblume',49,0.38,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'K.Noll|KL|25|51,M.Keil|KL|20|45,T.Heim|DEF|26|50,S.Zink|DEF|24|50,J.Moll|DEF|28|50,F.Bickel|DEF|22|48,L.Rauch|DEF|25|49,P.Kloss|OS|26|51,A.Sander|OS|23|50,D.Eckert|OS|29|50,C.Hauck|OS|21|48,R.Kohl|OS|24|49,B.Dahl|OS|25|49,H.Held|FV|24|52,N.Krug|FV|22|50,O.Bahr|FV|27|50'),
      C('GER_BOC','BCH','1. FC Bocholt','Am Hünting',48,0.32,['#111827','#ffffff'],['#ffffff','#111827'],'plain',
        'S.Volk|KL|26|50,T.Scholl|KL|19|44,M.Ruhl|DEF|25|49,K.Stolz|DEF|28|49,J.Meister|DEF|23|48,F.Faber|DEF|27|49,L.Heintz|DEF|21|47,P.Abel|OS|25|50,A.Bauer D.|OS|24|49,D.Cramer|OS|29|49,C.Damm|OS|22|48,R.Eder|OS|26|49,B.Falk|OS|23|48,H.Geist|FV|25|51,N.Hermann|FV|22|49,O.Jansen B.|FV|27|49'),
      C('GER_GUT','GUT','FC Gütersloh 2000','Heidewaldstadion',50,0.45,['#16a34a','#ffffff'],['#ffffff','#16a34a'],'plain',
        'T.Kästner|KL|25|52,S.Langer|KL|20|45,M.Marx|DEF|26|51,K.Nagel|DEF|24|51,J.Opitz|DEF|28|51,F.Prinz|DEF|22|49,L.Quast|DEF|25|50,P.Rausch|OS|26|52,A.Seifert|OS|23|51,D.Taube|OS|29|51,C.Unger|OS|21|49,R.Vetter|OS|24|50,B.Wahl|OS|25|50,H.Zander|FV|24|53,N.Ackermann|FV|22|51,O.Bauer E.|FV|27|51'),
      C('GER_LIP','LIP','SV Lippstadt 08','Am Waldschlösschen',48,0.34,['#dc2626','#111827'],['#ffffff','#dc2626'],'plain',
        'M.Clemens|KL|26|50,T.Dittmar|KL|19|44,S.Eichler|DEF|25|49,K.Fiedler|DEF|28|49,J.Gärtner|DEF|23|48,F.Hesse B.|DEF|27|49,L.Jürgens|DEF|21|47,P.Kähler|OS|25|50,A.Löffler|OS|24|49,D.Mende|OS|29|49,C.Nitzsche|OS|22|48,R.Oswald|OS|26|49,B.Preuß|OS|23|48,H.Quandt|FV|25|51,N.Reimann|FV|22|49,O.Steffens|FV|27|49'),
      C('GER_HRN','HRN','Westfalia Herne','Schloss Strünkede',48,0.32,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'K.Thiel|KL|25|50,M.Uhl|KL|20|44,T.Vogel B.|DEF|26|49,S.Wehner|DEF|24|49,J.Ziegler B.|DEF|28|49,F.Albers|DEF|22|47,L.Bremer|DEF|25|48,P.Clausen|OS|26|50,A.Drees|OS|23|49,D.Ehlers|OS|29|49,C.Franzen|OS|21|47,R.Gerdes|OS|24|48,B.Hagen|OS|25|48,H.Iversen|FV|24|51,N.Jacobs|FV|22|49,O.Kamps|FV|27|49'),
      C('GER_STR','STR','SV Straelen','Römerstraße',47,0.28,['#16a34a','#facc15'],['#ffffff','#16a34a'],'plain',
        'S.Lorenz B.|KL|26|49,T.Maas|KL|19|43,M.Nissen|DEF|25|48,K.Olsen|DEF|28|48,J.Paulsen|DEF|23|47,F.Quirin|DEF|27|48,L.Rath|DEF|21|46,P.Siemers|OS|25|49,A.Timm|OS|24|48,D.Ulbricht|OS|29|48,C.Vogler|OS|22|47,R.Wieczorek|OS|26|48,B.Zell|OS|23|47,H.Ahrens|FV|25|50,N.Behrens B.|FV|22|48,O.Claßen|FV|27|48'),
      C('GER_OST','OST','Adler Osterfeld','Waldstadion Rothebusch',46,0.25,['#111827','#facc15'],['#ffffff','#111827'],'plain',
        'T.Dreher|KL|25|48,S.Ebel|KL|20|42,M.Finke|DEF|26|47,K.Gehrke|DEF|24|47,J.Hahn B.|DEF|28|47,F.Isenberg|DEF|22|45,L.Jahn|DEF|25|46,P.Kämpf|OS|26|48,A.Lück|OS|23|47,D.Mühl|OS|29|47,C.Nolte|OS|21|45,R.Oster|OS|24|46,B.Pabst|OS|25|46,H.Richter B.|FV|24|49,N.Sander B.|FV|22|47,O.Taubert|FV|27|47'),
      C('GER_HAM','HAM','Hammer SpVg','Mahlbergstadion',47,0.28,['#dc2626','#ffffff'],['#ffffff','#dc2626'],'plain',
        'M.Unger B.|KL|26|49,T.Vogt B.|KL|19|43,S.Wiese|DEF|25|48,K.Zahn|DEF|28|48,J.Albert|DEF|23|47,F.Böttcher|DEF|27|48,L.Cramer B.|DEF|21|46,P.Döring|OS|25|49,A.Eichhorn|OS|24|48,D.Förster|OS|29|48,C.Giese B.|OS|22|47,R.Hartwig|OS|26|48,B.Jahnke|OS|23|47,H.Keller E.|FV|25|50,N.Lutz|FV|22|48,O.Mohr|FV|27|48'),
      C('GER_HUL_G','HLS','VfB Hüls','Badeweiher',47,0.28,['#dc2626','#ffffff'],['#ffffff','#dc2626'],'plain',
        'K.Nitsch|KL|25|49,M.Oppermann|KL|20|43,T.Pätzold|DEF|26|48,S.Reichert|DEF|24|48,J.Schäfer B.|DEF|28|48,F.Thiemann|DEF|22|46,L.Ullmann|DEF|25|47,P.Völkel|OS|26|49,A.Wenzel|OS|23|48,D.Ziegler C.|OS|29|48,C.Anders|OS|21|46,R.Böttger|OS|24|47,B.Dörner|OS|25|47,H.Ewald|FV|24|50,N.Fuchs B.|FV|22|48,O.Götz|FV|27|48')
    ]
  });

  FGM.Registry.registerLeague({
    id: 'GER_4_S', countryId: 'GER', tier: 4, splitPhase: false,
    name: { tr: 'Oberliga Güney (4. Lig)', en: 'Oberliga Süd/Bayern' },
    reputation: 49, promotionCount: 1, relegationCount: 0,
    clubs: [
      C('GER_AUG','FCA','FC Augsburg','Rosenaustadion',53,0.68,['#16a34a','#dc2626'],['#ffffff','#16a34a'],'plain',
        'Z.Miletic|KL|31|55,C.Krieglmeier|KL|21|48,T.Drexler|DEF|27|54,I.Bode|DEF|24|53,M.Löring|DEF|28|54,S.Riedl|DEF|25|53,A.Wörle|DEF|22|51,U.Ehlers|OS|26|54,M.Manislavic|OS|27|55,D.Demir|OS|23|53,J.Coulibaly|OS|25|53,S.Konjevic|OS|21|51,M.Bick|OS|28|53,V.Manislavic|FV|27|56,T.Reeb|FV|24|54,A.Haller|FV|22|52'),
      C('GER_ULM','ULM','SSV Ulm 1846','Donaustadion',53,0.65,['#111827','#ffffff'],['#ffffff','#111827'],'plain',
        'H.Betz|KL|23|54,S.Gühring|KL|21|48,R.Unsöld|DEF|26|53,M.Skowronek|DEF|25|53,D.Mendez|DEF|28|53,T.Rösler|DEF|24|52,S.Kaps|DEF|22|51,M.Gora|OS|31|54,J.Unsöld|OS|25|53,A.Intemperante|OS|23|53,D.Scharinger|OS|27|53,M.Trkulja|OS|24|52,B.Sahin|OS|21|50,D.Radojicic|FV|26|55,C.Weiller|FV|22|53,G.Serr|FV|25|53'),
      C('GER_SBY','BAY_G','SpVgg Bayreuth','Hans-Walter-Wild',49,0.38,['#facc15','#111827'],['#111827','#facc15'],'plain',
        'S.Berchthold|KL|25|51,T.Hofmann B.|KL|20|45,M.Füßmann|DEF|26|50,K.Seufert|DEF|24|50,J.Heckenberger|DEF|28|50,F.Eckstein|DEF|22|48,L.Arancino|DEF|25|49,P.Bauer F.|OS|26|51,A.Stapelfeld|OS|23|50,D.Konradi|OS|29|50,C.Wurster|OS|21|48,R.Contala|OS|24|49,B.Kossmann|OS|25|49,M.Sajaja|FV|24|52,N.Fuchs C.|FV|22|50,O.Fischer B.|FV|27|50'),
      C('GER_FEU','FEU','1. SC Feucht','Waldstadion Feucht',48,0.34,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'M.Keller B.|KL|26|50,T.Müller B.|KL|19|44,S.Schmidt B.|DEF|25|49,K.Schneider B.|DEF|28|49,J.Fischer C.|DEF|23|48,F.Weber B.|DEF|27|49,L.Meyer C.|DEF|21|47,P.Wagner B.|OS|25|50,A.Becker B.|OS|24|49,D.Schulz B.|OS|29|49,C.Hoffmann B.|OS|22|48,R.Schäfer C.|OS|26|49,B.Koch B.|OS|23|48,H.Bauer G.|FV|25|51,N.Richter C.|FV|22|49,O.Klein B.|FV|27|49'),
      C('GER_PFU','PFU','SC Pfullendorf','Geberit-Arena',50,0.42,['#dc2626','#ffffff'],['#ffffff','#dc2626'],'plain',
        'R.Hermanutz|KL|27|52,S.Wohlfarth|KL|21|45,M.Rapp|DEF|24|51,K.Deufel|DEF|26|51,J.Kiefer B.|DEF|28|51,F.Fuchs C.|DEF|22|49,L.Bucher|DEF|25|50,P.Rogg|OS|25|52,A.Buck|OS|24|51,D.Schnetzler|OS|29|51,C.Schumacher B.|OS|22|49,R.Magdic|OS|26|50,B.Gmünder|OS|23|49,M.Blessin|FV|25|53,N.Barlecaj|FV|22|51,O.Hagg|FV|27|51'),
      C('GER_SAN','SAN','SV Sandhausen','Hardtwaldstadion',49,0.40,['#111827','#ffffff'],['#ffffff','#111827'],'plain',
        'T.Hickel|KL|25|51,S.Ritter B.|KL|20|45,M.Höpfner|DEF|26|50,K.Glibo|DEF|24|50,J.Kolb B.|DEF|28|50,F.Throm|DEF|22|48,L.Klingmann|DEF|25|49,P.Bindnagel|OS|26|51,A.Beisel|OS|23|50,D.Löbich|OS|29|50,C.Kastner|OS|21|48,R.Bickel B.|OS|24|49,B.Hammel|OS|25|49,H.Keller F.|FV|24|52,N.Bauer H.|FV|22|50,O.Weber C.|FV|27|50'),
      C('GER_KAS','KSV','KSV Hessen Kassel','Auestadion',50,0.44,['#dc2626','#ffffff'],['#ffffff','#dc2626'],'plain',
        'Z.Zeliko|KL|26|52,T.Stöhr|KL|19|45,M.Krause B.|DEF|25|51,K.Schönewolf|DEF|28|51,J.Keim|DEF|23|49,F.Radler|DEF|27|50,L.Klinger|DEF|21|48,M.Mayer|OS|25|52,A.Chala|OS|24|51,D.Breitenreiter|OS|29|51,C.Busch B.|OS|22|49,R.Arnold B.|OS|26|50,B.Beyer B.|OS|23|49,T.Bauer B.|FV|25|54,N.Cesar|FV|22|51,O.Usta|FV|27|51'),
      C('GER_FSV','FSV_F','FSV Frankfurt','Bornheimer Hang',50,0.44,['#111827','#38bdf8'],['#ffffff','#111827'],'plain',
        'K.Zimmermann B.|KL|25|52,M.Jourdan|KL|20|45,T.Höhle|DEF|26|51,S.Strack|DEF|24|51,J.Winter B.|DEF|28|51,F.Laurito|DEF|22|49,L.Oppermann B.|DEF|25|50,P.Rüppel|OS|26|52,A.Uyanik|OS|23|51,D.Dzihic|OS|29|51,C.Hübner B.|OS|21|49,R.Bock B.|OS|24|50,B.Brendel|OS|25|50,H.Ciftci|FV|24|53,N.Levy|FV|22|51,O.Kreuz|FV|27|51'),
      C('GER_PIR','PIR','FK Pirmasens','Sportpark Husterhöhe',48,0.32,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'S.Steigelmann|KL|26|50,T.Schwartz|KL|19|44,M.Kriegshäuser|DEF|25|49,K.Lechner|DEF|28|49,J.Hildebrandt|DEF|23|48,F.Schaufler|DEF|27|49,L.Paulus B.|DEF|21|47,P.Baum|OS|25|50,A.Burch|OS|24|49,D.Weißmann|OS|29|49,C.Trapp|OS|22|48,R.Reich|OS|26|49,B.Beller|OS|23|48,H.Carvalho|FV|25|51,N.Weller|FV|22|49,O.Deng|FV|27|49'),
      C('GER_WOR','WOR','Wormatia Worms','Wormatia-Stadion',49,0.36,['#dc2626','#ffffff'],['#ffffff','#dc2626'],'plain',
        'T.Jenner|KL|25|51,S.Ritter C.|KL|20|45,M.Lang B.|DEF|26|50,K.Roesner|DEF|24|50,J.Jones|DEF|28|50,F.Magin|DEF|22|48,L.Klotz|DEF|25|49,P.Gutzler|OS|26|51,A.Gebhardt|OS|23|50,D.Cuc|OS|29|50,C.Bopp|OS|21|48,R.Probst|OS|24|49,B.Wischang|OS|25|49,H.Bolm|FV|24|52,N.Schmitt C.|FV|22|50,O.Glasner B.|FV|27|50'),
      C('GER_PFO','PFO','1. FC Pforzheim','Brötzinger Tal',47,0.28,['#38bdf8','#ffffff'],['#ffffff','#38bdf8'],'plain',
        'M.Richter D.|KL|26|49,T.Keller G.|KL|19|43,S.Bauer I.|DEF|25|48,K.Weber D.|DEF|28|48,J.Schäfer D.|DEF|23|47,F.Koch C.|DEF|27|48,L.Wagner C.|DEF|21|46,P.Becker C.|OS|25|49,A.Schulz C.|OS|24|48,D.Hoffmann C.|OS|29|48,C.Klein C.|OS|22|47,R.Wolf B.|OS|26|48,B.Schröder B.|OS|23|47,H.Neumann B.|FV|25|50,N.Schwarz B.|FV|22|48,O.Braun B.|FV|27|48'),
      C('GER_WUR','WUR','Würzburger FV','Sepp-Endres',46,0.25,['#1d4ed8','#ffffff'],['#ffffff','#1d4ed8'],'plain',
        'K.Krüger B.|KL|25|48,M.Hofmann C.|KL|20|42,T.Hartmann B.|DEF|26|47,S.Lange B.|DEF|24|47,J.Schmitt D.|DEF|28|47,F.Werner B.|DEF|22|45,L.Schmitz B.|DEF|25|46,P.Krause C.|OS|26|48,A.Meier B.|OS|23|47,D.Lehmann B.|OS|29|47,C.Schmid B.|OS|21|45,R.Schulze B.|OS|24|46,B.Maier B.|OS|25|46,H.Köhler B.|FV|24|49,N.Herrmann B.|FV|22|47,O.König B.|FV|27|47')
    ]
  });
})(window.FGM);

