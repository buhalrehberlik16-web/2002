(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

  FGM.Registry.registerCountry({
    id: 'FRA', name: { tr: 'Fransa', en: 'France' },
    isEuropean: true, uefaRank: 5, clSpots: 3, uefaSpots: 3
  });

  FGM.Registry.registerLeague({
    id: 'FRA_1', countryId: 'FRA', tier: 1,
    name: { tr: 'Fransa Division 1', en: 'French Division 1' },
    reputation: 80, relegationCount: 2,
    clubs: [
      {
        id: 'FRA_LYO', short: 'LYO', name: 'Olympique Lyonnais', stadium: 'Stade de Gerland',
        reputation: 83, budget: 18, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#dc2626', '#1e3a8a'], pattern: 'stripe',
        players: [
          P('Grégory Coupet','KL',28,79,84,8000,2539272,0,81,73),P('Angelo Hugues','KL',34,70,76,3000,911592,0,75,63),P('Jérémie Bréchet','DEF',21,78,78,3000,2050273,0,79,73),P('Caçapa','DEF',25,78,83,0,2433292,0,78,73),P('Florent Laville','DEF',27,76,80,5000,1294549,0,78,71),P('Frédéric Ribeiro','DEF',21,73,76,0,1025419,0,71,39),P('Laurent Montoya','DEF',20,72,79,0,882118,0,70,37),P('Montoya Laurent','DEF',20,46,57,0,84889,0,50,37),P('Éric Carrière','OS',28,82,83,13000,3082057,0,82,73),P('Edmílson','OS',24,80,84,0,2812718,0,81,54),P('Juninho Pernambucano','OS',26,79,83,0,2828249,0,80,74),P('Vikash Dhorasoo','OS',27,79,82,8000,1442877,0,81,74),P('Pierre Laigle','OS',30,79,80,0,2162180,0,80,73),P('Marc-Vivien Foé','OS',26,78,85,10000,1917975,0,79,74),P('Sonny Anderson','FV',30,84,85,15000,5566072,0,87,83),P('Frédéric Née','FV',26,81,82,0,3416257,0,80,73),P('Sidney Govou','FV',21,80,87,0,4208753,0,81,74),P('Pegguy Luyindula','FV',22,79,79,0,3609522,0,79,67)
        ]
      },
      {
        id: 'FRA_LEN', short: 'LEN', name: 'RC Lens', stadium: 'Félix-Bollaert',
        reputation: 78, budget: 11, kit1: ['#facc15', '#dc2626'], kit2: ['#111827', '#facc15'], pattern: 'stripe',
        players: [
          P('Guillaume Warmuz','KL',31,79,82,8000,1513441,0,81,72),P('Sébastien Chabbert','KL',23,76,76,1500,984201,0,74,59),P('Valérien Ismaël','DEF',25,76,79,8000,1662524,0,78,68),P('Franck Queudrue','DEF',22,76,78,1500,832341,0,77,66),P('Ferdinand Coly','DEF',27,75,77,0,1508090,0,77,67),P('Djimi Traoré','DEF',21,75,75,4000,453530,0,52,43),P('Éric Sikora','DEF',33,74,79,3000,721150,0,78,67),P('Yoann Lachor','DEF',25,74,76,0,1303988,0,78,64),P('Stéphane Pédron','OS',30,77,78,3500,1821046,0,79,59),P('Pape Sarr','OS',23,77,81,3500,3040854,0,78,67),P('Nenad Grozdic','OS',27,75,78,0,1807138,0,75,53),P('Charles-Édouard Coridon','OS',28,75,78,2500,1670177,0,77,67),P('Radek Bejbl','OS',28,75,79,7000,1612802,0,77,73),P('Michaël Debève','OS',30,74,78,3000,855543,0,77,70),P('Lamine Sakho','FV',23,78,79,2500,3315127,0,79,71),P('Antoine Sibierski','FV',26,76,80,0,2653322,0,79,71),P('Daniel Moreira','FV',23,76,82,5500,1751864,0,79,71),P('Bruno Rodriguez B.','FV',28,76,80,8000,1496358,0,78,68)
        ]
      },
      {
        id: 'FRA_AUX', short: 'AUX', name: 'AJ Auxerre', stadium: 'Abbé-Deschamps',
        reputation: 76, budget: 9, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1d4ed8', '#ffffff'], pattern: 'plain',
        players: [
          P('Fabien Cool','KL',26,79,82,3000,1082176,0,78,68),P('Ronan Le Crom','KL',26,75,77,1500,1195491,0,72,59),P('Philippe Mexès','DEF',19,79,79,0,1254000,0,79,72),P('Jean-Sébastien Jaurès','DEF',23,76,77,1200,1028719,0,74,60),P('Frédéric Jay','DEF',24,76,76,0,1547785,0,77,67),P('Pedro Reyes','DEF',27,76,79,4000,1438787,0,78,72),P('Johan Radet','DEF',24,75,75,1100,1202104,0,75,66),P('Cyrille Magnier','DEF',31,73,78,3000,1058831,0,77,70),P('Jean-Alain Boumsong','OS',21,78,85,4000,1651101,0,78,68),P('Teemu Tainio','OS',21,77,81,3000,2928718,0,78,54),P('Yann Lachuer','OS',28,77,79,7500,1866616,0,79,71),P('Kwami Agboh','OS',23,77,78,1500,1871711,0,78,70),P('Khalilou Fadiga','OS',26,77,79,0,2359647,0,75,71),P('Éric Assati','OS',26,75,77,0,1207029,0,77,62),P('Djibril Cissé','FV',19,82,86,1200,2142960,0,80,73),P('Olivier Kapo','FV',20,77,77,0,1629901,0,77,52),P('Piotr Włodarczyk','FV',24,75,78,0,2259259,0,70,62),P('Helder Esteves','FV',24,74,74,0,1906387,0,73,50)
        ]
      },
      {
        id: 'FRA_PSG', short: 'PSG', name: 'Paris Saint-Germain', stadium: 'Parc des Princes',
        reputation: 83, budget: 20, kit1: ['#1e3a8a', '#dc2626'], kit2: ['#ffffff', '#1e3a8a'], pattern: 'stripe',
        players: [
          P('Lionel Letizi','KL',28,78,78,9000,2518230,0,81,73),P('Jérôme Alonzo','KL',28,75,77,0,1580662,0,78,64),P('Mauricio Pochettino','DEF',29,80,83,5000,1814801,0,79,74),P('Bernard Mendy','DEF',19,77,83,0,841661,0,77,66),P('Talal El-Karkouri','DEF',25,76,78,10000,2405206,0,76,66),P('Olivier Fontenette','DEF',21,68,71,0,203417,0,62,39),P('Jean-Michel Badiane','DEF',18,66,78,0,351182,0,60,38),P('Lorik Cana','DEF',17,46,55,0,54500,0,50,37),P('Jay Jay Okocha','OS',27,82,85,28000,1986997,0,81,80),P('Frédéric Déhu','OS',28,79,83,18000,2182230,0,81,73),P('Peter Luccin','OS',22,79,86,20000,2562251,0,81,74),P('Gabriel Iván Heinze','OS',23,77,79,3000,1470389,0,77,66),P('Cristóbal','OS',33,77,78,0,697394,0,78,72),P('Édouard Cissé','OS',23,77,83,4000,2781925,0,79,71),P('Ronaldinho','FV',21,84,84,0,7248716,0,88,82),P('Alex','FV',29,80,82,16000,3520681,0,81,53),P('Nicolas Anelka','FV',22,80,87,25000,3631777,0,86,83),P('Aloísio','FV',26,79,82,12000,2774934,0,80,71)
        ]
      },
      {
        id: 'FRA_LIL', short: 'LIL', name: 'Lille OSC', stadium: 'Grimonprez-Jooris',
        reputation: 75, budget: 8.5, kit1: ['#dc2626', '#1e3a8a'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Grégory Wimbée','KL',29,76,76,3500,1304012,0,78,62),P('Eric Allibert','KL',25,74,81,0,705767,0,74,59),P('Pascal Cygan','DEF',27,78,78,1200,1531939,0,78,70),P('Johnny Ecker','DEF',28,75,77,2200,1446560,0,78,59),P('Mathieu Delpierre','DEF',20,75,75,0,1080339,0,73,59),P('Christophe Pignol','DEF',31,72,78,0,970228,0,75,64),P('Sébastien Michalovski','DEF',23,71,72,0,990470,0,68,39),P('Riad Hammadou','DEF',24,71,72,0,1085979,0,72,38),P('Fernando D\'Amico','OS',26,78,78,0,2465368,0,80,70),P('Benoît Cheyrou','OS',20,75,75,0,1319579,0,75,51),P('Stéphane Pichot','OS',24,75,75,0,1712627,0,73,59),P('Grégory Tafforeau','OS',24,75,78,2800,2018331,0,76,59),P('Christophe Landrin','OS',24,74,74,0,2045749,0,75,51),P('Edwin Murati','OS',25,74,75,0,2436356,0,75,67),P('Bruno Cheyrou','FV',23,78,79,1500,4215598,0,78,67),P('Dagui Bakari','FV',26,77,77,0,2252019,0,78,68),P('Salaheddine Bassir','FV',28,76,80,6500,3034436,0,78,73),P('Djazon Boutoille','FV',25,76,78,2600,2658973,0,77,52)
        ]
      },
      {
        id: 'FRA_BOR', short: 'BOR', name: 'Girondins de Bordeaux', stadium: 'Chaban-Delmas',
        reputation: 80, budget: 13, kit1: ['#1e3a8a', '#ffffff'], kit2: ['#ffffff', '#1e3a8a'], pattern: 'diag',
        players: [
          P('Ulrich Ramé','KL',28,82,84,8000,2508043,0,84,73),P('Frédéric Roux','KL',28,74,74,3000,1742423,0,76,52),P('David Sommeil','DEF',26,78,79,6000,1777285,0,79,70),P('Alain Roche','DEF',33,78,82,0,865244,0,80,72),P('Kodjo Afanou','DEF',23,77,79,8500,1646500,0,79,68),P('Gérald Cid','DEF',16,69,76,0,638644,0,67,37),P('Fabien Lacroix','DEF',23,66,66,0,323287,0,57,40),P('Matthieu Badiola','DEF',22,47,52,0,68647,0,52,37),P('Alexey Smertin','OS',26,78,78,0,2239963,0,78,70),P('François Grenet','OS',26,78,82,2400,1738460,0,79,71),P('Jérôme Bonnissel','OS',28,78,79,4000,1545857,0,80,73),P('Miranda','OS',27,78,81,0,2207898,0,78,70),P('David Jemmali','OS',26,77,77,4000,1424487,0,78,71),P('Hervé Alicarte','OS',26,75,79,3200,1268617,0,77,68),P('Pauleta','FV',28,82,84,7000,3674854,0,83,75),P('Christian','FV',26,80,86,18000,4118380,0,80,74),P('Christophe Dugarry','FV',29,79,83,15000,3378243,0,83,74),P('Christophe Sanchez B.','FV',28,73,79,0,1778508,0,77,66)
        ]
      },
      {
        id: 'FRA_TRO', short: 'TRO', name: 'Troyes AC', stadium: 'Stade de l\'Aube',
        reputation: 68, budget: 5.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Tony Heurtebis','KL',25,75,75,2500,1285588,0,77,59),P('Hervé Sekli','KL',24,70,72,0,745800,0,71,55),P('Mehdi Meniri','DEF',24,77,78,3000,1972556,0,77,66),P('Edouard Thomas','DEF',29,75,77,800,1141916,0,74,59),P('Michael Svensson','DEF',25,75,79,0,1191677,0,69,37),P('Frédéric Danjou','DEF',26,74,78,3000,1423358,0,74,71),P('Pascal Renier','DEF',29,73,75,0,535837,0,73,68),P('Olivier Thomas','DEF',26,72,75,0,393506,0,67,50),P('Jérôme Rothen','OS',23,78,83,3000,2393978,0,78,64),P('David Hamed','OS',27,76,77,1800,1599330,0,76,62),P('Fabio Celestini','OS',25,76,76,0,1716428,0,75,57),P('Nordin Jbari','OS',26,75,78,0,1115205,0,74,51),P('Frédéric Adam','OS',27,75,77,2000,1605812,0,75,64),P('Medhi Leroy','OS',23,75,78,0,2038380,0,76,62),P('Nicolas Goussé','FV',25,77,77,3000,2783684,0,78,66),P('Sladjan Djukic','FV',34,74,77,3500,283899,0,78,70),P('Rafik Saïfi','FV',26,73,74,2500,957625,0,74,64),P('Samuel Boutal','FV',31,72,75,2200,824129,0,75,63)
        ]
      },
      {
        id: 'FRA_SOC', short: 'SOC', name: 'FC Sochaux', stadium: 'Auguste Bonal',
        reputation: 70, budget: 6, kit1: ['#facc15', '#1e3a8a'], kit2: ['#1e3a8a', '#facc15'], pattern: 'plain',
        players: [
          P('Vincent Fernandez','KL',26,76,77,3000,1290001,0,77,63),P('Teddy Richert','KL',26,75,79,0,543897,0,77,52),P('Maxence Flachez','DEF',28,76,77,0,1425285,0,78,52),P('Nisa Saveljic','DEF',31,75,79,4000,959082,0,78,70),P('Erwan Manac\'h','DEF',29,75,76,1400,1217914,0,76,62),P('Philippe Raschke','DEF',33,74,79,2500,562223,0,75,51),P('Bernard Maraval','DEF',29,72,75,1500,1007458,0,75,57),P('Sylvain Monsoreau','DEF',20,50,72,700,413178,0,66,38),P('Camel Meriem','OS',21,77,78,2000,1664457,0,75,63),P('Adel Chedli','OS',24,75,76,0,2679938,0,74,51),P('William Quevedo','OS',30,75,79,1750,1029432,0,74,59),P('Benoît Pedretti','OS',20,74,74,1500,845065,0,70,39),P('Mickaël Isabey','OS',26,74,74,1300,837651,0,74,51),P('Omar Daf','OS',24,74,74,0,1400345,0,74,51),P('Santos','FV',22,78,80,4500,2804127,0,79,66),P('Mickaël Pagis','FV',27,76,77,4000,2062098,0,78,63),P('Pierre-Alain Frau','FV',21,76,80,1800,2389670,0,77,63),P('Marcelo Trapasso','FV',25,75,76,0,2515909,0,75,39)
        ]
      },
      {
        id: 'FRA_MAR', short: 'OM', name: 'Olympique de Marseille', stadium: 'Vélodrome',
        reputation: 79, budget: 15, kit1: ['#ffffff', '#38bdf8'], kit2: ['#38bdf8', '#111827'], pattern: 'plain',
        players: [
          P('Vedran Runje','KL',25,79,85,0,2345712,0,79,66),P('Damien Grégorini','KL',22,76,76,0,540378,0,77,64),P('Frank Leboeuf','DEF',33,80,85,30000,1124034,0,84,75),P('Eduardo Tuzzio','DEF',26,78,81,0,1442689,0,77,63),P('Zoumana Camara','DEF',22,77,78,0,1407166,0,78,72),P('Lilian Martin','DEF',30,71,76,4000,1111834,0,75,66),P('Richard Martini','DEF',22,71,76,0,1037927,0,71,38),P('Abdoulaye Meïté','DEF',20,68,68,0,500932,0,64,37),P('Jérôme Leroy','OS',26,77,77,6000,2201536,0,78,72),P('André Luiz','OS',26,77,79,0,2004486,0,76,72),P('Daniel Van Buyten','OS',23,76,80,0,2136296,0,71,68),P('Djamel Belmadi','OS',25,76,76,3500,2432707,0,76,62),P('Piotr Świerczewski','OS',29,75,77,8000,1000458,0,78,66),P('Ibrahim Ba','OS',27,75,82,0,1726348,0,78,74),P('Pascal Nouma','FV',29,79,82,0,2582037,0,79,68),P('Florian Maurice','FV',27,76,85,13000,2725147,0,80,73),P('Fernandão','FV',23,76,81,0,3660556,0,78,69),P('Ibrahima Bakayoko','FV',24,75,79,0,2407373,0,78,74)
        ]
      },
      {
        id: 'FRA_NAN', short: 'NAN', name: 'FC Nantes', stadium: 'La Beaujoire',
        reputation: 78, budget: 11, kit1: ['#facc15', '#16a34a'], kit2: ['#16a34a', '#ffffff'], pattern: 'stripe',
        players: [
          P('Mickaël Landreau','KL',22,79,79,1800,1993284,0,81,72),P('Willy Grondin','KL',26,72,72,1500,1194281,0,73,50),P('Nicolas Gillet B.','DEF',24,79,80,0,1786250,0,79,70),P('Néstor Fabbri','DEF',33,78,84,7500,1237324,0,81,74),P('Nicolas Laspalles','DEF',29,77,77,3000,1414191,0,78,70),P('Pascal Delhommeau B.','DEF',22,74,76,0,1396715,0,74,51),P('Jean-Hugues Ateba Bilayi','DEF',19,72,76,0,690134,0,66,52),P('Antoine Cadiou','DEF',20,71,75,500,729435,0,66,50),P('Olivier Quint','OS',29,78,78,6500,2110320,0,79,68),P('Sylvain Armand','OS',20,78,79,0,1445094,0,77,67),P('Stéphane Ziani','OS',28,78,82,8000,2916703,0,79,73),P('Salomon Olembé','OS',20,78,86,9000,3276550,0,78,70),P('Mathieu Berson','OS',21,77,77,0,1839806,0,77,66),P('Nicolas Savinaud','OS',25,76,80,3000,1855886,0,78,66),P('Frédéric Da Rocha','FV',26,79,79,10000,3175826,0,80,68),P('Marama Vahirua','FV',21,79,79,4000,2691390,0,80,53),P('Viorel Moldovan','FV',29,78,84,15000,3907799,0,79,77),P('Pierre-Yves André','FV',27,77,79,9500,3252350,0,81,72)
        ]
      },
      {
        id: 'FRA_BAS', short: 'BAS', name: 'SC Bastia', stadium: 'Armand Cesari',
        reputation: 68, budget: 5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Nicolas Penneteau','KL',20,75,80,0,875330,0,75,67),P('Ali Boumnijel','KL',35,72,77,0,890757,0,74,62),P('Morlaye Soumah','DEF',29,76,76,0,1021783,0,77,66),P('Cédric Uras','DEF',23,75,78,0,1346288,0,76,66),P('Patrick Moreau','DEF',27,75,79,2500,1291682,0,77,67),P('Michael Essien','DEF',18,75,78,0,590724,0,74,66),P('Samuel Darchy','DEF',21,70,75,0,639338,0,67,38),P('Xavier Chiari','DEF',18,64,78,0,495474,0,67,50),P('Damian Manso','OS',22,79,79,0,1482530,0,79,66),P('Cyril Jeunechamp','OS',25,77,78,4500,1759919,0,78,68),P('Sébastien Piocelle','OS',22,77,82,3500,1814637,0,78,70),P('Lilian Nalis','OS',29,76,78,6000,981927,0,78,67),P('Demétrius','OS',27,76,76,3500,1618899,0,77,66),P('Franck Matingou','OS',21,76,78,0,1283260,0,75,64),P('Nicolas Dieuze','FV',22,75,76,2000,2667430,0,74,67),P('Patrick Beneforti','FV',20,74,80,0,1580743,0,72,59),P('Cyril Eboki-Poh','FV',21,74,74,2500,952784,0,73,64),P('Prince','FV',23,73,79,1600,4299707,0,78,67)
        ]
      },
      {
        id: 'FRA_REN', short: 'REN', name: 'Stade Rennais', stadium: 'Route de Lorient',
        reputation: 72, budget: 10, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Éric Durand','KL',35,76,77,5000,684678,0,78,68),P('Fabien Debec','KL',25,72,72,1800,1227379,0,75,51),P('César','DEF',25,78,85,0,1951492,0,77,71),P('Anthony Réveillère','DEF',21,75,78,1500,1443757,0,77,66),P('Grégory Paisley','DEF',24,75,77,3000,1844397,0,76,66),P('Dominique Arribagé','DEF',30,74,77,3500,685096,0,78,66),P('Steven Pelé','DEF',19,71,71,0,263961,0,66,50),P('Jure Primorac','DEF',19,69,69,0,294935,0,64,43),P('Olivier Echouafni','OS',28,77,79,5000,1992887,0,79,71),P('Philippe Delaye','OS',26,77,82,10000,2388721,0,79,71),P('Julien Escudé','OS',21,76,78,1200,1113716,0,75,64),P('Lamine Diatta','OS',26,76,80,5000,2045194,0,78,67),P('Yoann Bigné','OS',23,75,80,4000,1690544,0,77,64),P('Stéphane Grégoire','OS',33,74,76,6000,410682,0,77,64),P('Olivier Monterrubio','FV',24,79,83,8000,2740899,0,80,73),P('Luís Fabiano','FV',20,79,85,0,2727473,0,80,52),P('Cyril Chapuis','FV',22,75,80,3000,2775493,0,76,64),P('Fabrice Fernandes','FV',21,75,79,3000,1717525,0,77,70)
        ]
      },
      {
        id: 'FRA_MON', short: 'MTP', name: 'Montpellier HSC', stadium: 'La Mosson',
        reputation: 67, budget: 4.5, kit1: ['#1e3a8a', '#ea580c'], kit2: ['#ffffff', '#1e3a8a'], pattern: 'plain',
        players: [
          P('Rémy Vercoutre','KL',21,75,75,800,620331,0,72,37),P('Rudy Riou','KL',21,74,74,1000,723156,0,74,48),P('Serge Blanc','DEF',28,75,78,3000,1271337,0,77,67),P('Franck Silvestre B.','DEF',34,75,82,5000,572891,0,77,67),P('Nenad Džodić','DEF',24,75,78,2500,715633,0,75,64),P('Cyril Ramond','DEF',21,73,77,850,442299,0,73,50),P('Michel Rodriguez','DEF',22,72,76,2000,633149,0,75,60),P('Eric Decroix','DEF',32,70,80,4000,451427,0,75,64),P('Olivier Sorlin B.','OS',22,77,86,2000,1883997,0,75,66),P('Omar Belbey','OS',27,76,78,2200,1677682,0,77,53),P('Bruno Carotti','OS',28,75,78,3000,1341673,0,77,67),P('Jean-Christophe Rouvière','OS',26,75,79,0,1869546,0,77,67),P('Cédric Barbosa','OS',25,75,78,2500,1931880,0,75,55),P('Bill Tchato','OS',26,75,76,2500,1090160,0,76,62),P('Toifilou Maoulida','FV',22,77,86,2000,2873215,0,78,71),P('Rui Pataca','FV',28,75,75,0,2253484,0,74,63),P('Fabien Lefèvre','FV',30,72,77,0,1703159,0,77,64),P('Paulo Sérgio','FV',25,72,76,0,1385715,0,73,38)
        ]
      },
      {
        id: 'FRA_SED', short: 'SED', name: 'CS Sedan', stadium: 'Louis-Dugauguez',
        reputation: 67, budget: 4.5, kit1: ['#16a34a', '#dc2626'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Nicolas Sachy','KL',33,77,78,3500,1515559,0,78,64),P('Patrick Regnault','KL',27,74,77,800,1189912,0,73,50),P('Luis Satorra','DEF',31,77,78,2500,1225771,0,77,64),P('Oliveira','DEF',28,76,77,1000,1321270,0,77,64),P('Richard Jezierski','DEF',30,75,76,3000,1063059,0,77,60),P('David Di Tommaso','DEF',21,74,77,1500,1021250,0,74,51),P('Eddy Capron','DEF',30,71,76,1400,1075763,0,75,62),P('Jérôme Henrot','DEF',23,71,74,650,386036,0,67,52),P('Frédéric Brando','OS',27,77,79,4000,1727264,0,78,70),P('Jean-Louis Montero','OS',30,76,77,3000,1330969,0,77,66),P('Madjid Adjaoud','OS',29,76,76,0,1664977,0,75,62),P('Cédric Elzéard','OS',26,76,76,1000,1587005,0,77,64),P('Salif Diao','OS',24,76,78,2500,2022916,0,77,67),P('Jérôme Frétard','OS',26,74,74,0,1187128,0,74,54),P('Pius Ndiefi','FV',26,77,77,3000,2936652,0,78,70),P('Toni Brogno','FV',27,76,76,0,2686324,0,78,68),P('Cédric Mionnet','FV',27,76,77,4000,2590324,0,78,66),P('Laurent Peyrelade','FV',31,76,77,4500,1671970,0,78,62)
        ]
      },
      {
        id: 'FRA_ASM', short: 'ASM', name: 'AS Monaco', stadium: 'Louis II',
        reputation: 81, budget: 14, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'diag',
        players: [
          P('Flavio Roma','KL',27,77,80,0,1948394,0,79,67),P('Stéphane Porato','KL',27,74,83,8500,2351199,0,77,70),P('José Pierre-Fanfan','DEF',25,78,80,7000,1544685,0,79,53),P('Philippe Leonard','DEF',27,75,78,5200,1559966,0,78,72),P('Cyril Domoraud','DEF',29,74,76,5000,1360883,0,77,72),P('Éric Cubilier','DEF',21,72,80,0,1222786,0,72,59),P('Bruno Irles','DEF',25,71,76,0,829252,0,74,64),P('Éric Abidal','DEF',21,71,75,0,1239981,0,72,38),P('Marcelo Gallardo','OS',25,82,87,0,3827754,0,85,78),P('Vladimir Jugović','OS',31,80,82,12500,4709392,0,86,85),P('Christian Panucci','OS',28,78,87,20000,2868664,0,82,79),P('Pontus Farnerud','OS',21,76,78,4000,2036419,0,78,53),P('Cyril Rool B.','OS',26,75,77,0,846767,0,78,67),P('Moussa Saïb','OS',32,75,80,10000,2010712,0,79,73),P('Ludovic Giuly','FV',24,81,84,13000,1883937,0,81,74),P('Oliver Bierhoff','FV',33,80,85,45000,1734561,0,84,83),P('Shabani Nonda','FV',24,79,85,25000,4096585,0,80,71),P('Marco Simone','FV',32,78,86,32000,2517609,0,83,75)
        ]
      },
      {
        id: 'FRA_GUI', short: 'EAG', name: 'EA Guingamp', stadium: 'Roudourou',
        reputation: 65, budget: 4, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Éric Loussouarn','KL',26,76,78,2000,1444842,0,78,52),P('Fabien Louédec','KL',19,71,75,500,297802,0,64,50),P('Romain Ferrier','DEF',25,76,78,0,1496845,0,78,66),P('Pierre-Emmanuel Bourdeau','DEF',26,75,76,0,1252677,0,75,51),P('Laurent Guyot','DEF',31,72,76,2300,990012,0,75,60),P('Hubert Fournier','DEF',33,72,78,0,823761,0,77,70),P('Jonathan Joseph-Augustin','DEF',20,71,78,0,664503,0,70,39),P('Auriol Guillaume','DEF',21,70,74,0,261489,0,68,52),P('Yannick Baret','OS',28,77,78,1500,1619856,0,77,66),P('Stéphane Carnot','OS',28,77,82,6500,2258231,0,78,67),P('Florent Malouda','OS',21,75,75,0,1498643,0,75,63),P('Fabrice Colleau','OS',24,74,75,1000,1990174,0,72,59),P('Claude Michel','OS',30,73,77,2000,1799127,0,78,67),P('Laurent Hervé','OS',25,72,76,0,1265266,0,75,51),P('Fabrice Fiorèse','FV',25,76,77,2000,2735562,0,78,68),P('Stéphane Guivarc\'h','FV',30,75,82,8000,2273082,0,79,68),P('Cédric Bardon','FV',24,75,79,5000,2659113,0,77,66),P('Abdelhafid Tasfaout','FV',32,75,78,7500,508344,0,77,67)
        ]
      },
      {
        id: 'FRA_MET', short: 'MET', name: 'FC Metz', stadium: 'Saint-Symphorien',
        reputation: 66, budget: 5, kit1: ['#7f1d1d', '#ffffff'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Jacques Songo\'o','KL',37,77,80,7000,318300,0,78,72),P('Johan Liébus','KL',22,48,56,0,53303,0,50,37),P('Pascal Pierre','DEF',33,74,78,3500,284313,0,77,67),P('Philippe Gaillot','DEF',36,73,76,3000,214697,0,77,64),P('Sylvain Marchal','DEF',21,72,75,900,460213,0,72,55),P('Julien François','DEF',21,71,72,800,710240,0,71,39),P('David Régis','DEF',32,70,77,0,649839,0,70,67),P('Ludovic Laruele','DEF',23,46,48,400,23333,0,48,37),P('Frédéric Meyrieu','OS',33,76,79,9000,1333428,0,79,70),P('Geoffray Toyes','OS',28,76,77,4000,1414613,0,78,68),P('Christophe Bastien','OS',25,75,79,2600,2318528,0,78,67),P('Gunter Van Handenhoven','OS',22,75,78,2200,1468796,0,77,68),P('Grégory Proment','OS',22,75,78,1500,1529220,0,77,68),P('Stéphane Morisot','OS',23,74,76,1000,1463307,0,74,51),P('Gérald Baticle','FV',31,76,80,6000,1947648,0,78,72),P('Jonathan Jäger','FV',23,74,75,650,2290652,0,74,51),P('Eric Hassli','FV',20,74,74,1500,1670167,0,74,68),P('Patricio D\'Amico','FV',26,73,75,0,1048786,0,74,67)
        ]
      },
      {
        id: 'FRA_LOR', short: 'LOR', name: 'FC Lorient', stadium: 'du Moustoir',
        reputation: 62, budget: 3.5, kit1: ['#ea580c', '#111827'], kit2: ['#ffffff', '#ea580c'], pattern: 'plain',
        players: [
          P('Stéphane Le Garrec','KL',32,78,78,2000,1088958,0,78,62),P('Sébastien Hamel','KL',25,68,78,0,612908,0,74,62),P('Christophe Ferron','DEF',30,75,77,0,930439,0,77,59),P('Anthony Gauvin','DEF',27,75,77,0,813796,0,77,60),P('Arnaud Le Lan','DEF',23,75,75,0,1240010,0,76,63),P('Hernán Medina','DEF',26,75,78,0,573936,0,62,52),P('Loïc Druon','DEF',29,74,76,0,1108391,0,75,51),P('Guillaume Norbert','DEF',20,69,70,500,336704,0,64,55),P('Seydou Keita','OS',21,76,76,0,1067239,0,75,53),P('Nicolas Cloarec','OS',23,75,78,3000,1892744,0,76,60),P('Laurent Bourmaud','OS',26,74,75,1000,1398369,0,74,59),P('Cédric Chabert','OS',27,74,74,0,1167559,0,73,59),P('Tchiressoua Guel','OS',25,74,78,8000,2320510,0,78,66),P('Sylvain Ripoll','OS',29,74,75,2500,1309876,0,75,55),P('Elie Kroupi','FV',21,75,78,2000,2440941,0,78,67),P('Ulrich Le Pen','FV',27,75,75,0,1904375,0,76,60),P('Jean-Claude Darcheville','FV',25,75,81,3800,2411142,0,78,52),P('Pascal Feindouno','FV',20,75,75,3500,2449206,0,78,67)
        ]
      }
    ]
  });
})(window.FGM);

