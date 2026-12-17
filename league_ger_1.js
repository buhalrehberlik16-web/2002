(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

  FGM.Registry.registerCountry({
    id: 'GER', name: { tr: 'Almanya', en: 'Germany' },
    isEuropean: true, uefaRank: 4, clSpots: 4, uefaSpots: 3
  });

  FGM.Registry.registerLeague({
    id: 'GER_1', countryId: 'GER', tier: 1,
    name: { tr: 'Almanya Bundesliga', en: 'Bundesliga' },
    reputation: 84, relegationCount: 3,
    clubs: [
      {
        id: 'GER_BVB', short: 'BVB', name: 'Borussia Dortmund', stadium: 'Westfalenstadion',
        reputation: 85, budget: 18, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'plain',
        players: [
          P('Jens Lehmann','KL',31,81,86,29000,3271154,0,82,78),P('Philipp Laux','KL',28,76,82,0,2170807,0,77,53),P('Jürgen Kohler','DEF',35,84,90,36000,667733,0,83,81),P('Christian Wörns','DEF',29,81,88,36000,3805135,0,84,78),P('Christoph Metzelder','DEF',20,78,78,7800,1710723,0,79,53),P('Ahmed Reda Madouni','DEF',20,75,79,0,1597260,0,74,64),P('Deniz Sahin','DEF',23,67,74,0,228923,0,53,37),P('Stefan Reuter','OS',34,82,82,40000,1328362,0,81,80),P('Lars Ricken','OS',24,81,87,24000,6382312,0,83,78),P('Jörg Heinrich','OS',31,81,87,36000,6140246,0,83,83),P('Sunday Oliseh','OS',26,80,85,30000,7075503,0,83,83),P('Dedê','OS',23,80,90,18000,5944048,0,81,77),P('Miroslav Stević','OS',31,80,82,18000,2597966,0,81,70),P('Amoroso','FV',27,85,87,0,9762032,0,89,83),P('Tomáš Rosický','FV',20,84,84,0,7491180,0,83,77),P('Jan Koller','FV',28,83,83,33000,6498385,0,83,79),P('Giuseppe Reina','FV',29,79,80,15600,3836030,0,75,62),P('Fredi Bobic','FV',29,79,86,31000,5391840,0,80,77)
        ]
      },
      {
        id: 'GER_LEV', short: 'LEV', name: 'Bayer Leverkusen', stadium: 'BayArena',
        reputation: 85, budget: 16, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Hans-Jörg Butt','KL',27,79,85,18000,4571688,0,81,79),P('Frank Juric','KL',27,75,77,0,1902930,0,67,48),P('Lucio','DEF',23,86,88,24000,5040751,0,85,79),P('Jens Nowotny','DEF',27,85,85,32000,4958301,0,85,81),P('Boris Živković','DEF',25,78,80,0,2987222,0,73,67),P('Emanuel Pogatetz','DEF',18,71,71,0,1072404,0,72,51),P('Carsten Ramelow','OS',27,82,86,22000,4632141,0,84,71),P('Michael Ballack','OS',24,82,86,27000,5962229,0,83,77),P('Diego Placente','OS',24,80,86,22000,4794874,0,81,70),P('Yıldıray Baştürk','OS',22,79,83,0,4533532,0,79,67),P('Zoltán Sebescen','OS',25,79,83,15000,5598159,0,81,72),P('Zé Roberto','OS',27,79,90,30000,7301509,0,82,82),P('Ulf Kirsten','FV',35,83,85,30000,810011,0,83,83),P('Oliver Neuville','FV',28,80,85,22500,7454381,0,85,80),P('Dimitar Berbatov','FV',20,78,78,0,4740362,0,77,67),P('Paulo Roberto Rink','FV',28,77,83,18000,2554184,0,79,77),P('Bernd Schneider','OS',27,79,83,12000,5217342,0,80,77),P('Jurica Vranjes','OS',21,77,77,0,3538694,0,79,67)
        ]
      },
      {
        id: 'GER_BAY', short: 'FCB', name: 'Bayern Munich', stadium: 'Olympiastadion',
        reputation: 49, budget: 28, kit1: ['#dc2626', '#ffffff'], kit2: ['#111827', '#dc2626'], pattern: 'plain',
        players: [
          P('Oliver Kahn','KL',32,90,90,48000,12522003,0,91,91),P('Stefan Wessels','KL',22,76,78,0,984729,0,72,66),P('Thomas Linke','DEF',31,83,84,0,2690278,0,83,74),P('Robert Kovač','DEF',27,82,83,0,4442336,0,84,80),P('Samuel Kuffour','DEF',24,80,84,0,4466168,0,81,70),P('Mehmet Scholl','OS',30,86,87,33000,6346107,0,86,80),P('Stefan Effenberg','OS',32,86,88,48000,6595667,0,87,84),P('Bixente Lizarazu','OS',31,85,87,36000,6663574,0,85,85),P('Jens Jeremies','OS',27,83,87,0,6937422,0,86,83),P('Hasan Salihamidžić','OS',24,81,84,0,5846011,0,82,67),P('Owen Hargreaves','OS',20,81,81,9000,5120852,0,81,77),P('Élber','FV',28,86,89,39000,10961360,0,86,84),P('Claudio Pizarro','FV',22,85,87,0,10396922,0,85,79),P('Carsten Jancker','FV',26,82,84,24000,7652486,0,84,79),P('Roque Santa Cruz','FV',19,81,92,15000,7019083,0,81,77),P('Willy Sagnol','OS',24,80,86,0,5113425,0,82,70),P('Paulo Sérgio','FV',32,80,87,36000,1677298,0,84,82),P('Michael Tarnat','OS',31,80,84,0,3287105,0,82,80)
        ]
      },
      {
        id: 'GER_HER', short: 'BSC', name: 'Hertha BSC', stadium: 'Olympiastadion Berlin',
        reputation: 77, budget: 10, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#111827', '#38bdf8'], pattern: 'stripe',
        players: [
          P('Gábor Király','KL',25,77,83,0,4003994,0,83,77),P('Christian Fiedler','KL',26,76,80,0,1533675,0,75,59),P('Eyjólfur Sverrisson','DEF',32,79,80,0,1721233,0,81,70),P('Josip Šimunić','DEF',23,76,78,0,2182222,0,72,55),P('Dick van Burik','DEF',27,75,78,0,2003256,0,79,64),P('Dennis Mackert','DEF',24,69,78,0,638035,0,64,38),P('Lars Finke','DEF',18,68,74,0,181174,0,54,38),P('Murat Salar','DEF',24,63,69,0,235012,0,53,37),P('Sebastian Deisler','OS',21,84,86,0,7160719,0,83,72),P('Marko Rehmer','OS',29,82,87,0,4395864,0,83,79),P('Stefan Beinlich','OS',29,81,84,0,4268603,0,81,77),P('Andreas Schmidt','OS',27,81,83,0,3003139,0,81,59),P('Bart Goor','OS',28,80,83,0,4785327,0,81,77),P('René Tretschok','OS',32,79,82,0,2068560,0,79,64),P('Marcelinho Paraíba','FV',26,82,85,0,6065679,0,83,77),P('Michael Preetz','FV',33,81,83,0,1782774,0,81,78),P('Alex Alves','FV',26,81,82,0,4949226,0,81,73),P('Ali Daei','FV',32,77,84,0,3283252,0,81,77)
        ]
      },
      {
        id: 'GER_S04', short: 'S04', name: 'Schalke 04', stadium: 'Arena AufSchalke',
        reputation: 80, budget: 13, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Oliver Reck','KL',34,80,83,0,2192916,0,79,70),P('Frode Grodås','KL',36,75,79,0,779339,0,74,74),P('Tomasz Wałdoch','DEF',30,82,83,0,3017961,0,82,70),P('Tomasz Hajto','DEF',28,78,79,0,2080273,0,78,67),P('Aníbal Matellán','DEF',24,77,82,0,2147053,0,72,57),P('Markus Happe','DEF',29,76,84,0,2271428,0,78,70),P('Sladan Peric','DEF',19,71,78,0,452223,0,64,39),P('Marcel Rozgonyi','DEF',25,70,74,0,660064,0,64,37),P('Jörg Böhme','OS',27,82,83,0,4910824,0,83,72),P('Jiří Němec','OS',35,80,84,0,738699,0,79,72),P('Andreas Möller','OS',33,80,80,45000,1376116,0,80,83),P('Sven Vermant','OS',28,79,80,0,3540362,0,80,72),P('Olaf Thon','OS',35,79,85,0,710252,0,79,79),P('Michael Büskens','OS',33,78,80,0,1517037,0,78,72),P('Ebbe Sand','FV',28,85,87,0,7380822,0,85,79),P('Emile Mpenza','FV',23,84,88,0,7446756,0,83,79),P('Gerald Asamoah','FV',22,81,85,0,5306935,0,84,74),P('Victor Agali','FV',22,80,82,0,6737602,0,80,77)
        ]
      },
      {
        id: 'GER_SVW', short: 'SVW', name: 'Werder Bremen', stadium: 'Weserstadion',
        reputation: 78, budget: 10, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Frank Rost','KL',28,82,84,0,2124433,0,83,77),P('Jakub Wierzchowski','KL',24,78,83,0,3201708,0,80,67),P('Mladen Krstajić','DEF',28,79,84,0,3203883,0,83,72),P('Frank Baumann','DEF',25,79,85,0,3485402,0,81,67),P('Frank Verlaat','DEF',33,78,84,0,1480979,0,79,77),P('Victor Skripnik','DEF',31,76,78,0,1406660,0,76,67),P('Björn Schierenbeck','DEF',26,70,74,0,621196,0,67,48),P('Torsten Frings','OS',24,79,84,0,5065365,0,80,67),P('Krisztián Lisztes','OS',25,78,82,0,4542207,0,77,62),P('Andreas Herzog','OS',32,78,83,0,3800308,0,82,79),P('Stefan Blank','OS',24,77,77,0,2779972,0,77,48),P('Dieter Eilts','OS',36,77,85,0,325072,0,80,80),P('Fabian Ernst','OS',22,77,86,0,2247413,0,79,59),P('Marco Bode','FV',32,81,84,0,3597682,0,84,79),P('Aílton','FV',27,81,82,0,4858204,0,80,67),P('Roberto Silva','FV',25,77,80,0,4492628,0,74,51),P('Paul Stalteri','FV',23,76,78,0,5066015,0,72,43),P('Andree Wiedener','OS',31,76,76,0,1653868,0,70,62)
        ]
      },
      {
        id: 'GER_FCK', short: 'FCK', name: '1. FC Kaiserslautern', stadium: 'Fritz-Walter-Stadion',
        reputation: 76, budget: 9, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Georg Koch','KL',29,79,83,0,2425087,0,81,72),P('Roman Weidenfeller','KL',20,69,85,0,254371,0,54,37),P('Harry Koch','DEF',31,78,78,0,1933274,0,79,70),P('Aleksander Knavs','DEF',25,77,82,0,2683632,0,78,63),P('Petr Gabriel','DEF',28,76,77,0,2084127,0,77,72),P('Marian Hristov','OS',27,79,84,0,5448085,0,82,77),P('Lincoln','OS',22,79,87,0,3782657,0,76,64),P('Mario Basler','OS',32,79,85,0,3605404,0,79,77),P('Ratinho','OS',30,78,84,0,3285961,0,79,72),P('Thomas Hengen','OS',26,78,84,0,3309888,0,78,67),P('Hany Ramzy','OS',32,78,78,0,1907963,0,77,72),P('Vratislav Lokvenc','FV',27,81,82,0,5606999,0,83,77),P('Miroslav Klose','FV',23,80,84,0,6519223,0,82,72),P('Youri Djorkaeff','FV',33,80,87,0,2126652,0,82,81),P('Jörgen Pettersson','FV',25,78,84,0,2369858,0,78,72),P('Jeff Strasser','OS',26,78,78,0,2427248,0,74,59),P('Andreas Buck','OS',33,77,84,0,2349557,0,77,75),P('Nenad Bjelica','OS',29,77,77,0,3306467,0,79,72)
        ]
      },
      {
        id: 'GER_VFB', short: 'VFB', name: 'VfB Stuttgart', stadium: 'Gottlieb-Daimler-Stadion',
        reputation: 50, budget: 9.5, kit1: ['#ffffff', '#dc2626'], kit2: ['#dc2626', '#ffffff'], pattern: 'hoop',
        players: [
          P('Timo Hildebrand','KL',22,79,79,0,1592864,0,79,70),P('Thomas Ernst','KL',33,75,80,0,1570312,0,77,62),P('Bordon','DEF',25,82,84,15000,3030995,0,81,71),P('Thomas Schneider','DEF',28,76,80,0,2397036,0,77,64),P('Manuel Rui Marques','DEF',23,76,78,0,2000395,0,72,39),P('Timo Wenzel','DEF',23,74,78,0,1757794,0,69,39),P('Jochen Endress','DEF',28,74,77,0,591237,0,65,48),P('Frank Posch','DEF',28,70,76,0,667075,0,70,37),P('Zvonimir Soldo','OS',33,82,84,0,1802740,0,82,79),P('Krassimir Balakov','OS',35,79,89,45000,1188966,0,82,82),P('Heiko Gerber','OS',28,78,80,0,2995191,0,78,52),P('Bradley Carnell','OS',24,77,80,0,3872613,0,75,55),P('Silvio Meißner','OS',28,77,83,0,2760796,0,78,59),P('Jens Todt','OS',31,77,80,0,2010805,0,77,70),P('Adhemar','FV',29,79,82,0,4090514,0,80,74),P('Sean Dundee','FV',28,76,80,8000,3615716,0,74,70),P('Jochen Seitz','FV',24,75,78,0,4224366,0,77,48),P('Ioan Viorel Ganea','FV',27,75,79,0,4124220,0,78,55)
        ]
      },
      {
        id: 'GER_M60', short: 'M60', name: '1860 Munich', stadium: 'Olympiastadion',
        reputation: 73, budget: 7.5, kit1: ['#38bdf8', '#ffffff'], kit2: ['#111827', '#38bdf8'], pattern: 'stripe',
        players: [
          P('Simon Jentzsch','KL',25,78,78,0,2161049,0,78,69),P('Michael Hofmann','KL',28,75,76,0,1263050,0,74,48),P('Torben Hoffmann','DEF',26,78,83,0,2280486,0,78,70),P('Holger Greilich','DEF',29,77,83,0,2181577,0,77,67),P('Martin Stranzl','DEF',21,77,79,0,2819015,0,74,52),P('Tomas Votava','DEF',27,76,80,0,1827221,0,78,60),P('Achim Pfuderer','DEF',25,75,80,0,1616722,0,77,48),P('Thomas Häßler','OS',35,80,89,0,1099382,0,81,81),P('Ned Zelic','OS',30,79,79,0,1467782,0,76,70),P('Erik Mykland','OS',29,79,83,0,3422585,0,77,72),P('Daniel Bierofka','OS',22,79,79,0,3319205,0,79,53),P('Markus Weissenberger','OS',26,78,82,0,3802605,0,76,54),P('Didier Dheedene','OS',29,78,78,0,2926101,0,77,66),P('Martin Max','FV',32,79,79,0,2427061,0,80,73),P('Paul Agostino','FV',26,78,80,0,3556994,0,77,67),P('Markus Schroth','FV',26,76,80,0,4056217,0,77,59),P('Sascha Rösler','FV',23,76,84,0,4140405,0,77,48),P('Vidar Riseth','OS',29,78,78,0,2478205,0,75,70)
        ]
      },
      {
        id: 'GER_WOB', short: 'WOB', name: 'VfL Wolfsburg', stadium: 'VfL-Stadion',
        reputation: 72, budget: 9, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Claus Reitmaier','KL',37,78,79,0,472941,0,78,67),P('Sead Ramović','KL',22,75,77,0,1297276,0,74,51),P('Marino Biliškov','DEF',25,78,80,0,1370553,0,72,69),P('Claus Thomsen','DEF',31,77,79,0,2401369,0,75,77),P('Waldemar Kryger','DEF',32,77,78,0,1106795,0,74,55),P('Emeka','DEF',23,76,78,0,3125347,0,77,52),P('Stefan Schnoor','DEF',30,73,77,0,1898069,0,77,67),P('Peter Kleeschätzky','DEF',31,67,73,0,475243,0,69,43),P('Charles Akonnor','OS',27,80,80,0,2716872,0,75,72),P('Miroslav Karhan','OS',25,79,83,0,3843527,0,78,74),P('Patrick Weiser','OS',29,79,83,0,2875745,0,77,69),P('Dusan Petkovic','OS',27,78,80,0,3191320,0,80,66),P('Frank Greiner','OS',35,78,80,0,257725,0,77,67),P('Dietmar Kühbauer','OS',30,78,82,6000,3962983,0,77,79),P('Martin Petrov','FV',22,78,78,0,5747797,0,79,77),P('Robson Ponte','FV',24,78,83,0,4969190,0,76,52),P('Andrzej Juskowiak','FV',30,78,84,0,4886702,0,80,77),P('Jürgen Rische','FV',30,77,79,0,3558296,0,76,70)
        ]
      },
      {
        id: 'GER_HSV', short: 'HSV', name: 'Hamburger SV', stadium: 'Volksparkstadion',
        reputation: 76, budget: 11, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1d4ed8', '#111827'], pattern: 'plain',
        players: [
          P('Martin Pieckenhagen','KL',29,81,82,0,1353434,0,79,64),P('Carsten Wehlmann','KL',29,72,75,0,68752,0,66,43),P('Nico Jan Hoogma','DEF',32,81,84,0,765516,0,81,67),P('Tomáš Ujfaluši','DEF',23,81,83,0,2437298,0,81,70),P('Andrej Panadić','DEF',32,80,80,0,997542,0,81,72),P('Ingo Hertzsch','DEF',23,78,85,0,724458,0,79,55),P('Milan Fukal','DEF',26,77,82,0,1419541,0,80,66),P('Jörg Albertz','OS',30,81,85,10000,3010949,0,82,74),P('Stig Tøfting','OS',31,80,80,0,2552751,0,79,74),P('Bernd Hollerbach','OS',31,80,80,0,833551,0,76,64),P('Martin Groth','OS',31,79,84,0,1392833,0,79,72),P('Rodolfo Esteban Cardoso','OS',32,78,83,0,4668573,0,78,81),P('Marcel Ketelaer','OS',23,77,83,0,1269078,0,78,62),P('Sergej Barbarez','FV',29,82,83,0,5170050,0,83,77),P('Mehdi Mahdavikia','FV',23,79,83,0,6230809,0,82,77),P('Marek Heinz','FV',23,79,83,0,4436407,0,77,70),P('Roy Präger','FV',29,77,80,0,1635344,0,78,64),P('Erik Meijer','FV',31,77,80,10000,1138395,0,72,64)
        ]
      },
      {
        id: 'GER_BMG', short: 'BMG', name: 'Borussia M\'gladbach', stadium: 'Bökelbergstadion',
        reputation: 70, budget: 6.5, kit1: ['#ffffff', '#16a34a'], kit2: ['#111827', '#16a34a'], pattern: 'plain',
        players: [
          P('Jörg Stiel','KL',33,76,78,0,1321944,0,77,67),P('Uwe Kamps','KL',37,75,82,0,951486,0,77,70),P('Sladjan Asanin','DEF',29,76,77,0,1877344,0,72,70),P('Steffen Korell','DEF',29,75,77,0,2335153,0,77,55),P('Marcelo Pletsch','DEF',25,74,76,0,1481750,0,70,37),P('Quido Lanzaat','DEF',21,73,78,0,929499,0,70,38),P('Andreas Egler','DEF',25,63,74,0,714939,0,64,37),P('Björn Line v.d. Berg','DEF',23,63,71,0,109219,0,48,39),P('Peter Nielsen','OS',33,78,81,0,1866856,0,80,77),P('Markus Münch','OS',28,77,83,0,3409772,0,79,77),P('Ivo Ulich','OS',26,77,83,0,4734144,0,80,63),P('Markus Hausweiler','OS',25,76,77,0,3128880,0,77,62),P('Igor Demo','OS',25,76,79,0,4121185,0,79,70),P('Max Eberl','OS',27,74,76,0,2074795,0,72,43),P('Arie van Lent','FV',30,77,78,0,3726013,0,79,59),P('Peter Van Houdt','FV',24,77,80,0,5240789,0,77,51),P('Bernd Korzynietz','FV',21,76,76,0,3242286,0,77,52),P('Marcin Mieciel','FV',25,76,78,0,626342,0,72,59)
        ]
      },
      {
        id: 'GER_COT', short: 'COT', name: 'Energie Cottbus', stadium: 'Stadion der Freundschaft',
        reputation: 64, budget: 3.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Tomislav Piplica','KL',32,79,80,0,1057575,0,77,67),P('André Lenz','KL',27,75,79,0,2418784,0,77,52),P('Christian Beeck','DEF',29,77,78,0,2012949,0,77,48),P('Faruk Hujdurović','DEF',31,76,77,0,1661211,0,74,59),P('Vilmos Sebók','DEF',28,75,76,0,1383762,0,72,52),P('János Mátyus','DEF',26,75,78,0,773354,0,70,52),P('Radosław Kałużny','OS',27,79,85,0,4498527,0,79,79),P('Vasile Miriuță','OS',32,79,82,0,2810235,0,81,72),P('Bruno Akrapović','OS',33,78,79,0,1771994,0,81,72),P('Rudi Vata','OS',32,77,77,0,1690384,0,79,67),P('Laurentin Aurelian Reghecampf','OS',25,76,76,0,1868751,0,72,39),P('Silvio Schröter','OS',22,75,75,0,1542957,0,64,37),P('Brasília','FV',23,76,79,0,3895110,0,74,59),P('Moussa Latoundji','FV',22,75,82,0,3788343,0,72,43),P('Sebastián Helbig','FV',24,75,82,0,3743180,0,78,67),P('Otto Vincze','FV',26,74,77,0,3558543,0,77,52),P('Marko Topić','FV',25,74,78,0,3387135,0,72,64),P('Ronny Thielemann','OS',27,74,77,0,719706,0,69,63)
        ]
      },
      {
        id: 'GER_HRO', short: 'HRO', name: 'Hansa Rostock', stadium: 'Ostseestadion',
        reputation: 66, budget: 4, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Mathias Schober','KL',25,77,78,0,1728462,0,71,52),P('Perry Bräutigam','KL',38,75,84,0,374472,0,75,67),P('Andreas Jakobsson','DEF',28,80,84,0,2711483,0,80,74),P('Delano Hill','DEF',26,78,84,0,2847114,0,78,51),P('Rayk Schröder','DEF',26,76,78,0,1852124,0,74,48),P('Kai Oswald','DEF',23,76,82,0,2379376,0,77,60),P('Sven Benken','DEF',31,75,78,0,713262,0,71,39),P('Daniel Ullrich','DEF',22,56,71,0,70779,0,37,39),P('Marcus Lantz','OS',25,79,80,0,3441393,0,79,72),P('Mohamed Emara','OS',27,79,80,0,2896895,0,77,72),P('Peter Wibrån','OS',32,78,78,0,1706554,0,78,64),P('René Rydlewicz','OS',27,77,79,0,2752369,0,74,59),P('Ronald Maul','OS',28,77,77,0,2656347,0,77,63),P('Timo Lange','OS',33,77,77,0,1363244,0,78,59),P('Bachirou Salou','FV',30,78,82,0,3564963,0,77,72),P('Magnus Arvidsson','FV',28,77,78,0,3144188,0,72,48),P('Steffen Baumgart','FV',29,76,77,0,2538028,0,72,62),P('Markus Beierle','FV',29,76,80,0,3329862,0,74,62)
        ]
      },
      {
        id: 'GER_FCN', short: 'FCN', name: '1. FC Nürnberg', stadium: 'Frankenstadion',
        reputation: 67, budget: 4.5, kit1: ['#7f1d1d', '#ffffff'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Darius Kampa','KL',24,78,84,0,1595812,0,77,62),P('Raphael Schäfer','KL',22,74,78,0,814633,0,67,37),P('Tomasz Kos','DEF',27,76,81,0,2301806,0,77,70),P('Frank Wiblishauser','DEF',23,75,83,0,2374552,0,74,55),P('Nils-Eric Johansson','DEF',21,75,84,0,1987420,0,77,64),P('David Bergner','DEF',27,71,81,0,1836392,0,71,43),P('Matthias Schiller','DEF',20,62,74,0,128819,0,49,39),P('David Jarolím','OS',22,77,84,0,3535956,0,78,59),P('Marek Nikl','OS',25,76,79,0,3229013,0,77,59),P('Lars Müller','OS',25,76,78,0,2863839,0,74,43),P('Jacek Krzynówek','OS',25,76,82,0,5188784,0,78,62),P('Armin Störzenhofecker','OS',36,75,75,0,235016,0,77,60),P('Anthony Sanneh','OS',30,75,76,0,2193782,0,72,68),P('Martin Driller','FV',31,77,80,0,3031362,0,78,67),P('Kai Michalke','FV',25,76,83,0,4210152,0,78,62),P('Louis Gomis','FV',26,74,77,0,2245787,0,72,55),P('Marco Villa','FV',22,73,79,0,2981663,0,70,53),P('Stoicho Stoilov','OS',29,74,79,0,2826204,0,74,67)
        ]
      },
      {
        id: 'GER_SCF', short: 'SCF', name: 'SC Freiburg', stadium: 'Dreisamstadion',
        reputation: 68, budget: 4.5, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Richard Golz','KL',33,79,83,0,2357197,0,77,67),P('Timo Reus','KL',27,73,76,0,824014,0,70,43),P('Boubacar Diarra','DEF',21,80,84,0,3675269,0,81,70),P('Oumar Kondé','DEF',21,77,77,0,835058,0,69,57),P('Stefan Müller','DEF',27,77,77,0,1506617,0,71,48),P('Michele Borrozzino','DEF',24,66,74,0,136990,0,47,38),P('Karsten Neitzel','DEF',33,63,74,0,43672,0,42,39),P('Sebastian Kehl','OS',21,80,87,0,3909918,0,83,70),P('Levan Kobiashvili','OS',23,80,83,0,5156104,0,79,68),P('Daniel Schumann','OS',24,78,78,0,2928844,0,79,56),P('Tobias Willi','OS',21,78,83,0,3162813,0,78,53),P('Vladimir But','OS',23,78,80,0,5139005,0,76,72),P('Soumaila Coulibaly','OS',23,77,78,0,2957106,0,67,54),P('Alexander Iashvili','FV',23,79,85,0,7089627,0,77,67),P('Ibrahim Tanko','FV',23,76,78,0,3721434,0,74,68),P('Regis Dorn','FV',21,75,78,0,902754,0,67,46),P('Florian Bruns','FV',21,74,76,0,1760291,0,74,57),P('Levan Tskitishvili','OS',24,76,79,0,3573103,0,77,52)
        ]
      },
      {
        id: 'GER_KOE', short: 'KOE', name: '1. FC Köln', stadium: 'Müngersdorfer Stadion',
        reputation: 68, budget: 5.5, kit1: ['#ffffff', '#dc2626'], kit2: ['#dc2626', '#ffffff'], pattern: 'plain',
        players: [
          P('Eike Mach','KL',32,63,67,0,0,0,53,37),P('Christian Ellendorff','KL',34,63,71,0,0,0,60,37),P('Jürgen Radschuweit','DEF',33,63,71,0,0,0,68,43),P('Wolfgang Huber','DEF',25,63,69,0,0,0,57,37),P('Marco Förster','DEF',25,63,74,850,0,0,63,37),P('Jörg Bartz','DEF',36,63,69,0,0,0,57,37),P('Michael Klinkert','DEF',33,63,76,0,0,0,70,67),P('Olaf Buschkötter','DEF',30,62,73,0,0,0,63,37),P('Stefan Majek','OS',31,63,74,0,0,0,66,37),P('Nasir El Kasmir','OS',18,63,74,0,0,0,57,37),P('Gerhard Poschner','OS',31,63,80,0,0,0,79,78),P('Oliver Dittrich','OS',21,63,76,0,0,0,57,37),P('Gerd Kühn','OS',33,63,74,0,0,0,60,37),P('Mario Nacev','OS',26,63,73,0,0,0,67,43),P('Wolfram Klein','FV',32,63,71,0,0,0,53,37),P('Ferdinand Dietrich','FV',24,61,67,0,0,0,53,37),P('Thomas Radlspeck','FV',28,61,75,0,0,0,64,48),P('Kai Pankow','FV',30,60,71,0,0,0,57,37)
        ]
      },
      {
        id: 'GER_STP', short: 'STP', name: 'FC St. Pauli', stadium: 'Millerntor',
        reputation: 62, budget: 3, kit1: ['#78350f', '#ffffff'], kit2: ['#ffffff', '#78350f'], pattern: 'plain',
        players: [
          P('Tihomir Bulat','KL',26,75,77,0,1743577,0,73,50),P('Simon Henzler','KL',24,69,74,0,326093,0,63,39),P('Jochen Kientz','DEF',28,75,78,0,2082040,0,74,62),P('Moudachirou Amadou','DEF',29,75,76,0,1408593,0,72,62),P('Daniel Scheinhardt','DEF',30,74,74,0,1523609,0,72,43),P('Holger Stanislawski','DEF',31,73,76,0,1505225,0,74,62),P('Yakubu Adamu','DEF',19,73,76,0,1818515,0,72,51),P('Dubravko Kolinger','DEF',25,70,71,0,306181,0,53,43),P('Christian Rahn','OS',22,76,77,0,3602730,0,77,52),P('Thomas Meggle','OS',26,76,76,0,2974938,0,77,62),P('Uğur İnceman','OS',20,75,80,0,2073652,0,74,51),P('Markus Lotter','OS',30,75,75,0,1626752,0,72,48),P('Henning Bürger','OS',31,74,76,0,1607590,0,74,43),P('Oliver Held','OS',28,74,76,0,2894134,0,74,64),P('Marcão','FV',28,76,80,0,4273607,0,79,66),P('Marcel Rath','FV',25,75,75,0,1645759,0,75,59),P('Matías Esteban Cenci','FV',22,73,76,0,4043253,0,72,60),P('Toralf Konetzke','FV',28,72,75,0,1840622,0,69,48)
        ]
      }
    ]
  });
})(window.FGM);

