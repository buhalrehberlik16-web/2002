(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

  FGM.Registry.registerCountry({
    id: 'NED', name: { tr: 'Hollanda', en: 'Netherlands' },
    isEuropean: true, uefaRank: 8, clSpots: 2, uefaSpots: 3
  });

  FGM.Registry.registerLeague({
    id: 'NED_1', countryId: 'NED', tier: 1,
    name: { tr: 'Hollanda Eredivisie', en: 'Eredivisie' },
    reputation: 80, relegationCount: 2,
    clubs: [
      {
        id: 'NED_AJX', short: 'AJX', name: 'Ajax', stadium: 'Amsterdam ArenA',
        reputation: 84, budget: 18, kit1: ['#ffffff', '#dc2626'], kit2: ['#1e3a8a', '#ffffff'], pattern: 'half',
        players: [
          P('Fred Grim','KL',35,72,80,0,763370,0,81,51),P('Bram Verbist','KL',18,65,79,0,401483,0,68,39),P('André Bergdølmo','DEF',29,79,82,0,2157581,0,79,54),P('Ferdinand Vierklau','DEF',28,78,79,5000,1555936,0,80,77),P('Petri Pasanen','DEF',20,76,83,0,2747675,0,81,67),P('Aaron Mokoena','DEF',20,73,86,0,1430396,0,75,52),P('John Heitinga','DEF',17,72,84,0,594080,0,72,38),P('Zitha Gabriel Mofokeng','DEF',20,69,75,0,1672489,0,74,67),P('Tomáš Galásek','OS',28,83,85,0,3126747,0,82,53),P('Christian Chivu','OS',20,82,86,0,3501121,0,84,80),P('Rafael van der Vaart','OS',18,82,91,0,2553397,0,82,37),P('Hatem Trabelsi','OS',24,79,83,17500,3218888,0,78,52),P('Abubakari Yakubu','OS',19,78,82,0,2164956,0,81,52),P('Richard Knopper','OS',23,78,85,0,1480401,0,81,77),P('Nikos Machlas','FV',28,82,86,0,6786447,0,82,82),P('Mido','FV',18,79,86,0,4547794,0,82,60),P('Cedric van der Gun','FV',22,79,85,0,4578978,0,78,51),P('Andy van der Meyde','FV',21,79,84,0,3351674,0,77,51)
        ]
      },
      {
        id: 'NED_PSV', short: 'PSV', name: 'PSV Eindhoven', stadium: 'Philips Stadion',
        reputation: 82, budget: 15, kit1: ['#dc2626', '#ffffff'], kit2: ['#1e293b', '#facc15'], pattern: 'stripe',
        players: [
          P('Ronald Waterreus','KL',30,84,85,0,3142823,0,85,53),P('Ivica Kralj','KL',28,78,82,6300,3263464,0,80,75),P('Kevin Hofland','DEF',22,83,90,12500,4251700,0,87,55),P('Ernest Faber','DEF',29,80,84,12500,2929022,0,79,79),P('Jürgen Dirkx','DEF',25,79,81,0,2333901,0,80,53),P('Santos dos','DEF',25,76,78,0,1866027,0,77,59),P('Yuri Nikiforov','DEF',30,73,79,0,2573251,0,86,54),P('Suat Usta','DEF',19,71,88,0,1478135,0,73,39),P('Mark van Bommel','OS',24,85,89,17500,7206957,0,88,81),P('Johann Vogel','OS',24,85,89,18500,5963864,0,87,81),P('André Ooijer','OS',26,83,86,10000,3482927,0,80,54),P('Jan Heintze','OS',37,80,83,0,283811,0,80,72),P('Eric Addo','OS',22,79,84,0,3791082,0,78,78),P('Georgi Gakhokidze','OS',25,78,84,0,4281058,0,80,53),P('Mateja Kežman','FV',22,83,89,17500,7879117,0,85,54),P('Arnold Bruggink','FV',23,82,82,18500,8440627,0,85,82),P('Wilfried Bouma','FV',23,80,87,12500,7537462,0,85,81),P('John de Jong','FV',24,79,85,10000,5499706,0,82,53)
        ]
      },
      {
        id: 'NED_FEY', short: 'FEY', name: 'Feyenoord', stadium: 'De Kuip',
        reputation: 82, budget: 14, kit1: ['#dc2626', '#ffffff'], kit2: ['#111827', '#eab308'], pattern: 'half',
        players: [
          P('Henk Timmer','KL',29,77,78,2000,966812,0,80,37),P('Edwin Zoetebier','KL',31,76,82,0,2022845,0,79,52),P('Kees van Wonderen','DEF',32,82,85,0,3321935,0,84,83),P('Ferry de Haan','DEF',28,78,80,0,2281829,0,84,37),P('Christian Gyan','DEF',22,77,82,0,2819493,0,78,52),P('Pieter Collen','DEF',21,75,75,0,1289388,0,75,39),P('Stephen Laybutt','DEF',23,72,79,0,254987,0,48,37),P('Steve Olfers','DEF',19,71,75,0,1210453,0,74,38),P('Paul Bosvelt','OS',31,85,87,0,3829168,0,86,78),P('Patrick Paauwe','OS',25,82,82,0,4904968,0,85,54),P('Brett Emerton','OS',22,81,88,0,4519355,0,85,70),P('Jan de Visser','OS',33,79,79,0,1195842,0,79,53),P('Jean-Paul van Gastel','OS',29,79,82,0,2836374,0,81,74),P('Ramon van Haaren','OS',28,79,79,0,2100706,0,82,51),P('Bonaventure Kalou','FV',23,83,84,0,5987103,0,84,53),P('Pierre van Hooijdonk','FV',31,83,86,20000,5071519,0,87,80),P('Jon Dahl Tomasson','FV',24,81,86,0,6750205,0,84,80),P('Igor Korneev','FV',33,78,86,0,1708634,0,81,77)
        ]
      },
      {
        id: 'NED_HEE', short: 'HEE', name: 'SC Heerenveen', stadium: 'Abe Lenstra',
        reputation: 74, budget: 6.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Hans Vonk','KL',31,80,80,0,2119615,0,81,54),P('Barry Ditewig','KL',23,68,68,0,178455,0,63,39),P('Johan Hansma','DEF',31,79,80,0,1769188,0,81,53),P('Tieme Klompe','DEF',22,78,84,0,1858282,0,80,53),P('Marc Hegeman','DEF',25,72,74,0,947988,0,66,37),P('Jeffrey Talan','OS',29,79,80,0,2833267,0,81,54),P('Gerard de Nooijer','OS',32,78,80,0,1667069,0,79,53),P('Arek Radomski','OS',24,78,82,0,3353721,0,80,53),P('Erik Edman','OS',22,76,80,0,1234737,0,71,45),P('Ronnie Venema','OS',26,75,77,0,1746435,0,79,53),P('Thomas Holm','OS',20,75,75,0,1295899,0,72,37),P('Marcus Allbäck','FV',28,80,83,0,3829611,0,80,53),P('Anthony Lurling','FV',24,79,79,0,4077999,0,81,54),P('Dennis de Nooijer','FV',32,78,80,0,2016559,0,80,74),P('Allan Bak Jensen','FV',23,76,81,0,3947538,0,79,76),P('Mika Nurmela','FV',29,76,78,0,2927385,0,81,53),P('Daniel Jensen','FV',22,76,76,0,4085218,0,80,54),P('Romano Denneboom','FV',20,76,76,0,2374211,0,77,52)
        ]
      },
      {
        id: 'NED_VIT', short: 'VIT', name: 'Vitesse Arnhem', stadium: 'GelreDome',
        reputation: 75, budget: 8, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'stripe',
        players: [
          P('Jimmy van Fessem','KL',26,80,82,0,1675305,0,77,52),P('Dragoslav Jevrić','KL',27,78,83,0,1861669,0,71,54),P('Marian Zeman','DEF',27,77,80,0,899021,0,70,52),P('Martijn Kuiper','DEF',22,76,80,0,526711,0,67,39),P('Ruud Knol','DEF',20,69,69,0,447836,0,68,38),P('Marc van Hintum','OS',34,80,80,0,322199,0,77,54),P('Michel Kreek','OS',30,80,80,0,2655216,0,80,72),P('Dejan Stefanović','OS',26,79,82,0,2179760,0,79,72),P('Louis Laros','OS',27,78,80,0,2160667,0,70,52),P('Remco van der Schaaf','OS',22,78,78,0,753423,0,67,38),P('Stefan Nanu','OS',32,77,82,0,1832715,0,78,77),P('Didier Martel','FV',29,79,80,3000,4309319,0,81,37),P('Tijjani Babangida','FV',27,78,80,0,2432494,0,74,54),P('Bob Peeters','FV',27,78,79,0,3894172,0,81,72),P('Victor Sikora','FV',23,78,86,0,4116333,0,75,52),P('Carlos Fortes','FV',27,78,79,0,785814,0,67,52),P('Tim Cornelisse','OS',23,76,77,0,2725816,0,79,53),P('Mamadou Zongo','FV',20,76,83,0,3487541,0,76,53)
        ]
      },
      {
        id: 'NED_NAC', short: 'NAC', name: 'NAC Breda', stadium: 'Rat Verlegh',
        reputation: 70, budget: 4.5, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'diag',
        players: [
          P('Gábor Babos','KL',26,82,86,15000,2466302,0,84,54),P('Peter Zoïs','KL',23,69,76,0,762764,0,70,38),P('Csaba Fehér','DEF',25,78,83,0,1663051,0,77,53),P('Jeffrey van As','DEF',28,76,77,0,1335321,0,77,52),P('Rob Penders','DEF',25,75,76,0,1326102,0,75,38),P('Kofi Mensah','DEF',23,72,76,0,1340997,0,75,51),P('Jean Philip Becht','DEF',20,64,73,0,101292,0,54,38),P('Arno Doomernik','OS',30,77,80,0,1657980,0,77,52),P('Alfred Schreuder','OS',29,76,77,0,1822727,0,77,51),P('Rick Versteeg','OS',24,73,75,0,1087756,0,74,51),P('Nebosja Gudelj','OS',31,72,77,0,1498438,0,75,52),P('Sérgio','OS',20,69,75,0,1209187,0,74,50),P('Christian Opschoor','OS',20,68,78,0,1032839,0,71,39),P('Regillio Simons','FV',28,78,78,0,1391689,0,74,38),P('Mark Schenning','FV',30,78,78,0,750196,0,70,37),P('Glenn Salmon','FV',23,77,78,0,3851911,0,76,52),P('Youssouf Hersi','FV',18,76,84,0,2634802,0,73,39),P('Maurice Steijn','FV',27,75,75,0,662346,0,61,39)
        ]
      },
      {
        id: 'NED_UTR', short: 'UTR', name: 'FC Utrecht', stadium: 'Galgenwaard',
        reputation: 73, budget: 6, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'diag',
        players: [
          P('Harold Wapenaar','KL',31,79,80,0,1456470,0,73,52),P('René Ponk','KL',29,73,78,0,971660,0,73,67),P('Robert Roest','DEF',31,80,80,0,1453672,0,77,52),P('Patrick Zwaanswijk','DEF',26,78,79,0,2193060,0,81,38),P('Stijn Vreven','DEF',27,78,79,0,2215362,0,78,51),P('Pascal Bosschaart','DEF',21,77,77,0,1319611,0,78,37),P('Karim Touzani','DEF',20,76,80,0,802898,0,70,39),P('Reagwich Slijngard','DEF',23,76,78,0,642112,0,64,37),P('Arno Arts','OS',32,80,80,0,1874050,0,81,52),P('Arco Jochemsen','OS',30,79,80,0,1789597,0,77,51),P('Jean-Paul de Jong','OS',30,78,78,0,1003148,0,67,39),P('Leon Kantelberg','OS',22,78,80,0,1724042,0,70,37),P('Tom Van Mol','OS',28,78,78,0,771731,0,70,38),P('Etienne Shew A Tjon','OS',21,76,80,0,1255625,0,70,38),P('Stefan Haaksman','FV',27,76,78,0,1906977,0,70,39),P('Igor Gluščević','FV',27,75,78,0,1964861,0,73,63),P('Dirk Kuijt','FV',21,75,75,0,2357073,0,72,50),P('Dave van den Bergh','FV',25,74,75,0,2481486,0,77,60)
        ]
      },
      {
        id: 'NED_RKC', short: 'RKC', name: 'RKC Waalwijk', stadium: 'Mandemakers',
        reputation: 69, budget: 4, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Khalid Sinouh','KL',26,74,79,0,1278531,0,74,51),P('John Garrelfs','KL',35,71,74,0,229791,0,62,39),P('Peter van den Berg','DEF',29,76,77,0,914569,0,77,37),P('David Sousa Nascimento','DEF',35,76,78,0,413788,0,78,51),P('Darije Kalezic','DEF',31,75,77,0,1143378,0,78,53),P('Virgilio Teixeira','DEF',27,69,71,0,621999,0,64,37),P('Gila Idrissy','DEF',20,46,48,0,54500,0,39,39),P('Frank van der Pas','DEF',22,46,48,0,58553,0,50,37),P('Dejan Goverdarica','OS',31,78,79,0,2021287,0,79,52),P('Zeljko Petrovic','OS',35,77,87,0,557441,0,77,51),P('Maarten Schops','OS',25,77,78,0,1548747,0,78,62),P('Garry De Graef','OS',26,76,78,0,2169396,0,78,52),P('John van Loenhout','OS',24,76,80,0,2979741,0,77,50),P('Michael Lamey','OS',21,75,76,3500,1545501,0,80,51),P('Rick Hoogendorp','FV',25,78,80,0,3143388,0,79,52),P('Ron Heesakkers','FV',21,75,76,0,2847180,0,77,52),P('Jochen Janssen','FV',25,75,77,0,1753719,0,74,63),P('Joeri Petrov','FV',26,74,80,0,939560,0,68,39)
        ]
      },
      {
        id: 'NED_NEC', short: 'NEC', name: 'NEC Nijmegen', stadium: 'De Goffert',
        reputation: 68, budget: 3.8, kit1: ['#dc2626', '#16a34a'], kit2: ['#111827', '#16a34a'], pattern: 'half',
        players: [
          P('Albert van der Sleen','KL',38,73,75,0,331176,0,72,37),P('Dennis Gentenaar','KL',25,72,79,0,1401121,0,77,37),P('Luuk Maes','DEF',30,78,80,0,1098712,0,74,51),P('Mark Oosterhof','DEF',31,77,77,0,446042,0,70,37),P('Danny Hesp','DEF',31,77,78,0,924318,0,75,38),P('Peter Wisgerhof','DEF',21,74,74,0,1232221,0,76,51),P('Jeffrey Leiwakabessy','DEF',20,71,77,0,434409,0,72,39),P('Richard Goulooze','DEF',33,71,74,0,596136,0,72,50),P('Marcel Koning','OS',26,78,79,0,1996662,0,77,38),P('Pavel Mikhalevitch','OS',27,78,79,0,1311115,0,72,53),P('Anton Janssen','OS',37,77,78,0,126569,0,74,39),P('Marchanno Schultz','OS',28,75,78,0,1978461,0,74,38),P('Frits van Putten','OS',21,74,74,0,605504,0,70,37),P('Resit Schuurman','OS',22,72,79,0,1126922,0,73,50),P('Bart Latuheru','FV',35,78,78,0,258541,0,72,37),P('Georgi Hristov','FV',25,78,78,0,2909632,0,75,51),P('Zico Tumba','FV',24,76,80,0,3107265,0,75,52),P('Patrick Ax','FV',22,74,80,0,1896084,0,74,37)
        ]
      },
      {
        id: 'NED_AZ', short: 'AZ', name: 'AZ Alkmaar', stadium: 'Alkmaarderhout',
        reputation: 71, budget: 5.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Oscar Moens','KL',28,78,82,0,2534129,0,79,53),P('Arnold Nijkamp','KL',28,69,70,0,374311,0,67,38),P('Michael Buskermolen','DEF',29,79,80,0,1533452,0,79,52),P('Peter Wijker','DEF',29,78,81,0,2241020,0,79,78),P('Taoufik Ameziane','DEF',23,76,79,5000,646885,0,67,37),P('Matthew Altena','DEF',18,66,78,0,384225,0,64,37),P('Reinier Robbemond','OS',29,79,81,0,1635522,0,77,52),P('Barry van Galen','OS',31,78,79,0,1541759,0,79,38),P('Olaf Lindenbergh','OS',27,78,79,0,1475424,0,72,39),P('Urvin Lee','OS',27,78,82,0,1098631,0,74,39),P('Abdelkarim El Hadrioui','OS',28,78,80,0,1268922,0,78,52),P('Rodríguez','OS',29,77,78,0,759837,0,74,37),P('Dries Boussatta','FV',28,79,79,0,2607128,0,80,54),P('John Bosman','FV',36,78,87,0,230841,0,79,53),P('Max Huiberts','FV',30,78,78,0,723317,0,74,39),P('Ali Elkhattabi','FV',24,78,80,0,3692130,0,77,52),P('Miel Mans','OS',23,77,78,0,1092444,0,75,51),P('Barry Opdam','OS',25,76,79,0,2104140,0,74,37)
        ]
      },
      {
        id: 'NED_WIL', short: 'WIL', name: 'Willem II', stadium: 'Koning Willem II',
        reputation: 71, budget: 5, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Geert De Vlieger','KL',29,78,80,0,1562224,0,80,75),P('Christophe Martin','KL',25,69,78,0,380956,0,59,47),P('Kew Jaliens','DEF',22,77,77,0,1544250,0,79,53),P('Jos van Nieuwstad','DEF',21,74,79,0,653653,0,65,37),P('Joris Mathijsen','DEF',21,72,72,0,715766,0,66,37),P('Nelson Wau','DEF',20,71,76,0,824000,0,73,38),P('Robin Wijngaarde','DEF',32,70,74,0,330491,0,66,38),P('Guy Veldeman','DEF',22,68,68,0,494162,0,68,57),P('Denny Landzaat','OS',25,79,84,0,3676590,0,83,54),P('Raymond Victoria','OS',28,79,79,0,1764681,0,78,39),P('Dmitri Shoukov','OS',25,78,80,0,936947,0,70,51),P('Chris Janssens','OS',32,77,77,0,1122309,0,72,63),P('Youssef Mariana','OS',27,76,78,0,2213432,0,78,52),P('Tarik Sektioui','OS',24,75,76,0,2308627,0,76,52),P('Mariano Bombarda','FV',28,79,82,0,3425079,0,81,51),P('Yassine Abdellaoui','FV',26,79,83,0,3252694,0,80,54),P('Ousmane Sanou','FV',22,77,80,0,4209865,0,78,53),P('Jatto Ceesay','FV',26,77,79,0,1119328,0,70,53)
        ]
      },
      {
        id: 'NED_TWE', short: 'TWE', name: 'FC Twente', stadium: 'Arke Stadion',
        reputation: 73, budget: 6, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Sander Boschker','KL',30,80,81,0,1809691,0,79,53),P('Ron Olyslager','KL',37,76,80,0,283416,0,77,52),P('Spira Grujić','DEF',29,78,80,0,1632405,0,80,53),P('Erik ten Hag','DEF',31,78,79,0,987707,0,72,38),P('André Karnebeek','DEF',30,78,79,0,1192506,0,72,38),P('Jeroen Heubach','DEF',26,77,78,0,1019068,0,70,38),P('Patrick Pothuizen','DEF',29,76,80,0,1710854,0,77,52),P('Rahim Ouedrahogo','DEF',20,76,79,0,1124327,0,72,50),P('Kurt Van De Paar','OS',23,79,83,0,2899784,0,74,51),P('Chris van der Weerden','OS',28,79,79,0,1400929,0,78,38),P('Dennis Hulshoff','OS',31,78,78,0,655822,0,70,37),P('Tom van der Leegte','OS',24,78,78,0,2769411,0,80,52),P('Bjorn van der Doelen','OS',24,77,84,0,2474263,0,79,38),P('Fauzi El Brazi','OS',24,74,75,0,1315742,0,69,37),P('Chris De Witte','FV',23,78,78,0,3299596,0,78,39),P('Ellery Cairo','FV',22,77,79,0,2937694,0,74,52),P('Boudewijn Pahlplatz','FV',30,77,78,0,737762,0,60,37),P('Scott Booth','FV',29,77,78,0,1912383,0,78,67)
        ]
      },
      {
        id: 'NED_ROD', short: 'ROD', name: 'Roda JC', stadium: 'Parkstad Limburg',
        reputation: 73, budget: 6, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'plain',
        players: [
          P('Željko Kalac','KL',28,79,79,0,2376176,0,78,74),P('Bas Roorda','KL',28,78,81,0,1615389,0,78,52),P('Regillio Vrede','DEF',28,79,82,0,2270006,0,82,78),P('Ger Senden','DEF',29,79,80,0,1348478,0,74,51),P('Igor Tomašić','DEF',24,78,78,0,1756885,0,74,51),P('Mark Luypers','DEF',31,78,79,0,1251475,0,79,38),P('Humphrey Rudge','DEF',23,76,76,0,1344484,0,78,52),P('Vincent Lachambre','DEF',20,72,78,0,1068916,0,73,61),P('Eric van der Luer','OS',35,79,79,0,588044,0,81,54),P('Garba Lawal','OS',27,78,82,0,3566345,0,81,79),P('Sven Van Den Broeck','OS',25,75,85,0,2189789,0,79,38),P('Gregor van Dijk','OS',19,75,75,0,1202004,0,74,51),P('Bernard Tchoutang','OS',24,74,77,0,2446559,0,79,53),P('Kevin Van Dessel','OS',22,71,76,0,1791553,0,79,53),P('Marc Nygaard','FV',25,78,80,0,2457647,0,77,51),P('Fredrik Berglund','FV',22,78,82,0,3871515,0,77,46),P('Davy Zafarin','FV',23,77,79,0,2864886,0,78,37),P('Yannis Anastasiou','FV',28,77,77,0,2481017,0,79,68)
        ]
      },
      {
        id: 'NED_GRA', short: 'GRA', name: 'De Graafschap', stadium: 'De Vijverberg',
        reputation: 64, budget: 3, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'hoop',
        players: [
          P('Stefan Postma','KL',24,76,81,0,1144851,0,75,37),P('Jurgen Wevers','KL',22,67,79,0,769947,0,70,37),P('Jan Vreman','DEF',35,77,77,0,229904,0,75,37),P('Tchangai','DEF',22,76,77,0,1609341,0,77,67),P('Purrel Fränkel','DEF',24,75,77,0,1646223,0,74,51),P('Milan Berck Belenkamp','DEF',23,74,77,0,703886,0,71,39),P('René Bot','DEF',22,71,75,0,984181,0,73,38),P('Harald Berendsen','DEF',20,68,75,0,378246,0,72,38),P('Michel Nok','OS',29,77,77,0,797910,0,70,37),P('John van den Brom','OS',35,77,83,0,477364,0,81,77),P('Dennis te Braak','OS',28,77,78,0,1241663,0,70,39),P('Arno Splinter','OS',23,75,78,0,1329335,0,71,37),P('Maarten Kerkhof','OS',26,74,75,0,608918,0,72,52),P('Michael van der Kruis','OS',22,74,84,0,656494,0,69,37),P('Peter van Vossen','FV',33,77,89,0,1378678,0,78,80),P('Marino Promes','FV',23,76,78,0,2471231,0,71,37),P('Dennis Schulp','FV',23,76,76,0,2887938,0,74,51),P('Bakary Diakité','FV',20,74,77,0,1938614,0,73,37)
        ]
      },
      {
        id: 'NED_GRO', short: 'GRO', name: 'FC Groningen', stadium: 'Oosterpark',
        reputation: 66, budget: 3.5, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Egbert Darwinkel','KL',35,75,75,0,334550,0,64,37),P('Roy Beukenkamp','KL',33,75,77,0,1382083,0,78,52),P('Erwin van de Looi','DEF',29,76,77,0,1262858,0,75,51),P('Kurt Elshot','DEF',24,74,78,0,700600,0,74,51),P('Mile Krstev','DEF',24,46,56,0,24767,0,37,38),P('Joost Broerse','OS',22,76,85,0,2253841,0,75,37),P('Paul Janssen','OS',29,75,81,0,1492153,0,74,39),P('Melchior Schoenmakers','OS',25,75,78,0,620160,0,60,39),P('Hugo','OS',26,74,76,0,1571051,0,75,38),P('Magnus Johansson','OS',29,74,76,0,771791,0,70,37),P('Mohammed Allach','OS',27,74,74,0,1180625,0,69,38),P('Gábor Torma','FV',24,78,78,0,1847174,0,78,52),P('Ignacio Tuhuteru','FV',27,77,80,0,2392142,0,76,52),P('Dejan Curovic','FV',32,77,80,0,728306,0,78,78),P('Arjen Robben','FV',17,77,91,0,1936462,0,72,50),P('Martin Drent','FV',31,74,74,0,1149529,0,74,51),P('Sander van Gessel','OS',24,71,73,0,624637,0,62,39),P('Ali Boussabon','FV',22,71,71,0,971090,0,73,39)
        ]
      },
      {
        id: 'NED_BOS', short: 'BOS', name: 'FC Den Bosch', stadium: 'De Vliert',
        reputation: 61, budget: 2.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Maikel Aerts','KL',25,77,83,0,1219990,0,74,51),P('Martijn van Strien','KL',22,74,74,0,188428,0,64,38),P('Fred van der Hoorn','DEF',37,77,78,0,44500,0,62,39),P('Rick Plum','DEF',27,76,78,0,637299,0,67,38),P('Ryan Jagroep','DEF',18,68,68,0,281996,0,63,37),P('Gerd van Oudenhallen','DEF',18,62,67,0,75762,0,54,44),P('Jan Michels','OS',30,76,79,1250,1202878,0,73,39),P('Winston Faerber','OS',28,75,76,0,1231136,0,71,37),P('Moerad Mghizrat','OS',26,71,74,0,1316172,0,74,38),P('Koen van de Laak','OS',19,71,71,0,353790,0,70,39),P('Jan Burg','OS',20,71,72,0,845367,0,73,50),P('Patrick Deckers','OS',29,71,72,0,545949,0,71,38),P('Billy Maximiano','FV',27,74,76,0,1841765,0,74,38),P('Hilmi Mihçi','FV',24,72,72,0,1544793,0,71,39),P('Bart Van den Eede','FV',27,71,75,0,1012991,0,72,37),P('Patrick Peelen','FV',33,69,71,0,302299,0,72,50),P('Kris Mampaey','KL',30,73,75,0,923661,0,73,61),P('Max de Jong','KL',32,69,78,0,151221,0,59,39)
        ]
      },
      {
        id: 'NED_SPA', short: 'SPA', name: 'Sparta Rotterdam', stadium: 'Het Kasteel',
        reputation: 64, budget: 3, kit1: ['#dc2626', '#ffffff'], kit2: ['#111827', '#dc2626'], pattern: 'stripe',
        players: [
          P('Frank Kooiman','KL',31,75,78,0,1184902,0,72,39),P('Victor Kros','KL',19,68,71,0,387515,0,63,37),P('Tom Sier','DEF',31,78,79,0,778935,0,74,38),P('Steven Goossen','DEF',32,78,78,0,741175,0,70,38),P('Maurits van Dalen','DEF',20,68,77,0,638664,0,65,39),P('Aaron Winter','OS',34,78,90,0,1203455,0,77,84),P('Regi Blinker','OS',32,77,78,0,1102316,0,75,37),P('John Nieuwenburg','OS',22,76,76,0,1889133,0,74,39),P('Elbekay Bouchiba','OS',22,75,77,0,1553997,0,73,50),P('Silvan Inia','OS',32,74,75,0,422589,0,72,39),P('Anders Nielsen','OS',28,74,74,0,1618322,0,76,52),P('Michel Langerak','FV',32,78,80,0,1054160,0,72,39),P('Nourdin Boukhari','FV',21,76,76,0,1901606,0,69,39),P('Bram Marbus','FV',29,75,76,0,1141847,0,67,38),P('Romeo Wouden','FV',30,75,77,0,975176,0,78,53),P('David Mendes da Silva','OS',19,74,85,0,1112520,0,73,50),P('Rui Monteiro','FV',24,74,76,0,2037378,0,72,38),P('John den Dunnen','FV',28,74,76,0,1929260,0,75,51)
        ]
      },
      {
        id: 'NED_FOR', short: 'FOR', name: 'Fortuna Sittard', stadium: 'Wagner & Partners',
        reputation: 61, budget: 2.5, kit1: ['#facc15', '#16a34a'], kit2: ['#16a34a', '#facc15'], pattern: 'plain',
        players: [
          P('Ruud Hesp','KL',35,77,82,5500,1762884,0,79,79),P('Robert Jan Zoetmulder','KL',28,74,75,0,455785,0,67,38),P('Ivo Pfennings','DEF',25,77,80,0,778663,0,74,51),P('Joost Volmer','DEF',27,77,80,0,1412352,0,74,51),P('Jo Geerinckx','DEF',22,74,78,0,1210131,0,73,50),P('Marcel Akerboom','DEF',19,74,77,0,1042851,0,75,37),P('Chris Van Geem','DEF',30,74,75,0,934829,0,74,62),P('Rob Schulpen','DEF',20,72,72,0,402797,0,74,51),P('Edwin Hermans','OS',27,77,80,0,1535295,0,78,52),P('Jochem van der Hoeven','OS',25,76,78,0,1377501,0,75,38),P('Stijn Haeldermans','OS',26,75,77,0,1978025,0,72,50),P('Fritz Emeran','OS',25,74,76,1600,1641189,0,74,62),P('Wim Kiekens','OS',33,71,71,0,787265,0,77,39),P('Joos van Barneveld','OS',19,70,74,0,1277633,0,72,39),P('Ronald Hamming','FV',27,79,80,0,2942185,0,79,53),P('Marco Heering','FV',30,78,78,0,1860686,0,74,37),P('Dennis Gerritsen','FV',30,77,78,0,2297331,0,77,71),P('Rolf Landerl','FV',25,76,79,0,2583280,0,74,51)
        ]
      }
    ]
  });
})(window.FGM);

