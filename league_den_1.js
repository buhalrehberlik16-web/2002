(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

  FGM.Registry.registerCountry({
    id: 'DEN', name: { tr: 'Danimarka', en: 'Denmark' },
    isEuropean: true, uefaRank: 14, clSpots: 2, uefaSpots: 2
  });

  FGM.Registry.registerLeague({
    id: 'DEN_1', countryId: 'DEN', tier: 1,
    name: { tr: 'Danimarka Superliga', en: 'Danish Superliga' },
    reputation: 72, relegationCount: 2,
    clubs: [
      {
        id: 'DEN_BRO', short: 'BRO', name: 'Brøndby IF', stadium: 'Brøndby Stadion',
        reputation: 74, budget: 5.5, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Casper Ankergren','KL',21,70,70,0,228376,0,70,37),P('Kasper Ambrosen','KL',16,62,77,0,275312,0,57,46),P('Søren Krogh','OS',24,72,73,0,1555234,0,70,38),P('Anders Rasmussen','OS',19,72,74,0,1293862,0,74,51),P('Kenneth Larsen','OS',20,72,72,0,486155,0,63,38),P('Martin Smith','OS',23,70,79,0,1626224,0,72,39),P('Michael Ribers','OS',20,69,78,0,646791,0,67,39),P('Peter Degn','OS',24,69,78,0,1739271,0,72,48),P('Kenneth Rasmussen','FV',27,73,74,0,1592545,0,74,51),P('Oumar Barro','FV',27,73,78,0,2301391,0,75,52),P('Thomas Lindrup','FV',25,72,75,0,1217128,0,75,51),P('Søren Larsen','FV',19,71,71,0,1373353,0,72,39),P('Peter Foldgast','FV',21,71,75,0,1252583,0,73,50),P('Fatih Kirik','FV',18,65,76,0,790799,0,62,37),P('Kasper Lorentzen','FV',15,60,74,0,304204,0,54,43),P('Niki Zimling','OS',16,59,73,0,271827,0,54,43)
        ]
      },
      {
        id: 'DEN_FCK', short: 'FCK', name: 'FC København', stadium: 'Parken',
        reputation: 75, budget: 7, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#111827', '#ffffff'], pattern: 'plain',
        players: [
          P('Benny Gall','KL',30,73,76,0,939537,0,77,52),P('John Rydahl Olsen','KL',19,66,77,0,640716,0,67,38),P('Morten Bisgaard','OS',27,73,81,0,1892586,0,80,70),P('Peter Christiansen','OS',26,73,76,0,1106494,0,68,38),P('Donatas Vencevicius','OS',27,72,76,0,1624544,0,72,38),P('Hjalte Bo Nørregaard','OS',20,70,77,0,1328216,0,71,38),P('Yüsüf Öztürk','OS',22,69,76,0,376489,0,62,39),P('Peter Hansen','OS',19,53,67,0,93617,0,50,38),P('Carsten Fredgaard','FV',25,73,80,0,2367234,0,72,63),P('Mikhail Ashvetia','FV',23,71,78,1800,2306220,0,74,70),P('Mads Kjøller Westh','FV',19,70,77,0,1655047,0,71,39),P('Thomas Kjærbye','FV',21,68,77,0,575136,0,63,38),P('Andreas Mortensen','FV',21,68,77,0,1520669,0,67,38),P('Christian Traoré','OS',19,46,58,0,60527,0,50,39),P('Kim Toxværd','KL',28,63,76,0,0,0,55,37),P('Morten Axelsen','KL',20,60,66,0,0,0,43,37),P('René Henriksen','DEF',28,63,65,0,0,0,49,37),P('Martin Nielsen','DEF',30,63,70,0,0,0,54,37),P('Thomas Hammelev Larsen','DEF',26,61,66,0,0,0,52,37),P('Kenny Sivertsen','DEF',24,61,71,0,0,0,41,37),P('Morten Lykke','DEF',26,61,71,0,0,0,37,37),P('Kasper Bach Jensen','DEF',21,61,65,0,0,0,48,37),P('Simon Rath','OS',26,63,77,0,0,0,55,37),P('Morten Jørgensen','OS',22,63,69,0,0,0,47,37),P('Bo Zinck','OS',22,63,63,0,0,0,41,37),P('Thomas Brandhoff','OS',27,63,64,0,0,0,51,37),P('Michael Nygaard','OS',27,63,64,0,0,0,46,37),P('Kent Røjkjær Nielsen','OS',29,62,75,0,0,0,53,37),P('Torkild Lorentzen','FV',24,63,69,0,0,0,41,37),P('Carsten Hallum','FV',31,63,75,0,0,0,77,44),P('Thomas Lauridsen','FV',28,62,77,0,0,0,67,37),P('Kenneth Aggerholm','FV',23,62,74,0,0,0,54,37)
        ]
      },
      {
        id: 'DEN_FCM', short: 'FCM', name: 'FC Midtjylland', stadium: 'SAS Arena',
        reputation: 67, budget: 3.5, kit1: ['#111827', '#dc2626'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Rasmus Finsen','KL',15,51,77,0,99780,0,50,37),P('Urmas Rooba','OS',23,73,81,0,1068415,0,72,55),P('Søren Barslund','OS',23,70,80,0,655114,0,61,39),P('Kenneth Kristensen','OS',23,67,72,0,549623,0,63,39),P('Ulrik Lindkvist','OS',20,66,78,0,394067,0,59,39),P('Jesper Mikkelsen','OS',20,65,88,0,1077815,0,68,37),P('Tom Clausen','OS',29,52,75,0,33746,0,50,37),P('Kim Kristensen','FV',26,69,74,0,1218549,0,70,66),P('Morten Skoubo','FV',21,67,76,0,628239,0,68,37),P('Baba Musa','FV',18,63,76,0,415443,0,57,38),P('Mikkel Junge','FV',23,46,57,0,42625,0,40,38),P('Tommy Lauridsen','OS',21,47,54,0,45082,0,50,38),P('Kristian Bak Nielsen','OS',17,46,61,0,93893,0,50,39),P('Thomas Andersen','OS',18,46,57,0,58672,0,50,39),P('Jan Larsen','KL',36,60,66,0,0,0,53,37),P('Morten Nielsen','KL',22,60,72,0,0,0,40,37),P('Christian Lysemose','DEF',29,60,65,0,0,0,46,37),P('Tommy Christensen','DEF',19,60,66,0,0,0,43,37),P('Henrik Klit','DEF',28,60,66,0,0,0,49,37),P('Kent Pedersen','DEF',29,59,77,0,0,0,43,37),P('Torben Hallum','DEF',34,58,68,0,0,0,54,37),P('Christian Byskov','DEF',28,57,63,0,0,0,46,37),P('Jens Jørn Ginnerup','OS',27,62,74,0,0,0,48,37),P('Iørn Uldbjerg','OS',33,62,69,0,0,0,72,37),P('Jesper Bøje','OS',25,62,62,0,0,0,40,37),P('Henrik Helveg','OS',32,62,68,0,0,0,54,37),P('Morten Fjordbak','OS',28,62,62,0,0,0,42,37),P('Thomas Skovbjerg','OS',26,61,66,0,0,0,62,38),P('John Laursen','FV',28,61,68,0,0,0,50,37),P('Jesper Nielsen','FV',25,61,78,0,0,0,43,37),P('Morten B. Nielsen','FV',26,61,73,0,0,0,53,37),P('Carsten Siersbæk','FV',27,60,69,0,0,0,50,37)
        ]
      },
      {
        id: 'DEN_AAB', short: 'AAB', name: 'Aalborg BK', stadium: 'Aalborg Stadion',
        reputation: 69, budget: 4, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Kasper Jensen','KL',18,65,75,0,234449,0,57,37),P('Peter Tranberg','OS',22,72,76,0,1283260,0,71,38),P('Brian Priske','OS',24,70,74,0,1341755,0,72,50),P('Jacob Sørensen','OS',18,67,67,0,399748,0,65,37),P('Evrard Ble','OS',19,65,77,0,516871,0,58,39),P('Malthe Guldager','OS',20,64,72,0,167346,0,61,38),P('Jacob F. Larsen','FV',21,70,74,0,607341,0,72,37),P('Thomas Augustinussen','FV',19,69,73,0,1131782,0,71,37),P('Indrek Zelinski','FV',26,67,71,0,1875913,0,74,60),P('Christian Christiansen','FV',19,65,76,0,277178,0,58,38),P('Morten Larsen','KL',20,60,60,0,0,0,40,37),P('Kim J. Hansen','KL',25,60,79,0,0,0,43,37),P('Lars Rom','DEF',28,55,62,0,0,0,43,37),P('Michael Vejle Petersen','DEF',26,55,65,0,0,0,51,37),P('Kristian Gade Jørgensen','DEF',23,55,67,0,0,0,38,37),P('Morten Petersen','DEF',28,54,61,0,0,0,40,37),P('Steen Jepsen','DEF',20,54,61,0,0,0,37,37),P('Jesper Neimann','DEF',30,53,61,0,0,0,42,37),P('Søren Møberg','OS',26,61,63,0,0,0,40,37),P('Jan Abrahamsen','OS',29,61,65,0,0,0,49,37),P('Jakob Rasmussen','OS',29,61,65,0,0,0,51,37),P('Magnus Rønning-Andersson','OS',21,60,61,0,0,0,40,37),P('Jannick Johansen','OS',28,60,71,0,0,0,68,63),P('Brian Lund','OS',25,60,63,0,0,0,49,37),P('Brian Gelerd','FV',24,60,70,0,0,0,72,59),P('Thomas Frost','FV',20,60,63,0,0,0,41,37),P('Denni Conteh','FV',25,60,74,0,0,0,48,55),P('Simran Singh','FV',14,59,69,0,0,0,44,46)
        ]
      },
      {
        id: 'DEN_AB', short: 'AB', name: 'AB Copenhagen', stadium: 'Gladsaxe',
        reputation: 66, budget: 3, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Mohammed Nabate','OS',19,71,77,0,45125,0,68,37),P('Nikolai Hust','OS',22,71,71,0,30727,0,69,38),P('Kenny Thorup','FV',23,71,75,0,2281736,0,73,72),P('Mohamed Zidan','FV',19,71,72,0,22498,0,65,37),P('Thomas Guldborg Christensen','FV',17,63,79,0,51833,0,62,38),P('Ronnie Svenson','KL',22,59,64,0,0,0,45,37),P('Troels Kristensen','KL',29,59,66,0,0,0,48,37),P('Bo Almlev','DEF',24,53,77,0,0,0,43,37),P('Allan Høj','DEF',25,52,75,0,0,0,43,37),P('Morten Mortensen','DEF',24,51,66,0,0,0,43,37),P('Christian Sørensen','DEF',24,50,71,0,0,0,43,37),P('Henrik Olesen','DEF',32,50,68,0,0,0,43,37),P('Anders Møllebjerg','DEF',28,49,60,0,0,0,37,37),P('Michael Ø. Andersen','OS',22,60,76,0,0,0,52,37),P('Jeppe Byrnak','OS',28,60,64,0,0,0,50,37),P('Jimmi Lüthje','OS',33,60,76,0,0,0,56,37),P('Ulrik Basso Larsen','OS',20,60,77,0,0,0,40,37),P('Gunner Lind','OS',29,60,68,0,0,0,49,37),P('Kim Boye','OS',32,60,71,0,0,0,68,37),P('Kim Michelini','FV',24,59,62,0,0,0,39,37),P('Morten Hell','FV',23,59,78,0,0,0,43,37),P('Morten Frederiksen','FV',28,59,63,0,0,0,64,60),P('Frank Markussen','FV',26,59,64,0,0,0,48,37)
        ]
      },
      {
        id: 'DEN_OB', short: 'OB', name: 'Odense BK', stadium: 'Fionia Park',
        reputation: 68, budget: 3.6, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Fernando Derveld','OS',24,72,72,0,974554,0,73,38),P('Ulrik Johansen','OS',21,70,73,0,925194,0,74,50),P('Morten Panduro','OS',22,69,73,0,490094,0,71,48),P('Michael Knudsen','OS',20,68,79,0,518109,0,70,38),P('Jonas D. Schmidt','FV',19,70,77,0,1080191,0,72,37),P('Rasmus Johansen','FV',23,68,74,0,191362,0,62,39),P('Bo Christiansen','KL',24,58,59,0,0,0,42,37),P('Martin Sommer','KL',23,57,71,0,0,0,43,37),P('Flemming Pedersen','DEF',27,49,63,0,0,0,43,37),P('Erik Christensen','DEF',27,49,63,0,0,0,39,37),P('Anders Gottlieb','DEF',30,49,70,0,0,0,42,37),P('Max Petersen','DEF',29,49,70,0,0,0,43,37),P('Anders Jensen','DEF',28,49,64,0,0,0,43,37),P('Henrik Laursen','DEF',20,49,72,0,0,0,43,37),P('Henrik Willow Hansen','OS',21,60,62,0,0,0,38,37),P('Thomas Hansen','OS',29,59,73,0,0,0,50,37),P('Niels Bo Daugaard','OS',25,59,67,0,0,0,41,37),P('Eric Lind','OS',27,59,66,0,0,0,50,37),P('Allan Dyring','OS',21,59,75,0,0,0,40,37),P('Christian Taylor','OS',31,58,69,0,0,0,74,37),P('Mark Kammersgaard','FV',23,58,62,0,0,0,58,56),P('Aksel Jensen','FV',23,57,72,0,0,0,43,37),P('Kaare Bo Nielsen','FV',29,57,66,0,0,0,43,37),P('Rasmus Borup Kristiansen','FV',20,57,64,0,0,0,40,37)
        ]
      },
      {
        id: 'DEN_ESB', short: 'EFB', name: 'Esbjerg fB', stadium: 'Esbjerg Stadion',
        reputation: 64, budget: 2.6, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Jørgen Kristensen','OS',29,67,67,0,136530,0,69,39),P('Morten Skytte','OS',21,67,71,0,89116,0,59,39),P('Carsten Jørgensen','OS',26,66,74,0,121686,0,64,37),P('Jerry Lucena','OS',20,65,66,0,129501,0,67,37),P('Kenneth Bjerre','OS',25,64,64,0,9646,0,53,39),P('Kris Due','OS',17,55,69,0,17560,0,37,38),P('John Hansen','FV',27,67,72,0,142998,0,61,38),P('Christian Jakobsen','FV',21,66,66,0,298055,0,72,43),P('Rune Rasmussen Lind','FV',16,60,78,0,78245,0,54,40),P('Christian Høgni Jacobsen','FV',21,56,70,0,19604,0,37,37),P('Martin Heinze','OS',18,48,60,0,17560,0,37,38),P('Glenn Jacobsen','FV',18,47,57,0,17560,0,37,38),P('Jacob Bymar','FV',19,46,56,0,17560,0,37,38),P('Paw Evald','OS',21,46,56,0,17560,0,37,38),P('Peter Lindelof','KL',20,56,74,0,0,0,67,37),P('Kenneth Nørgaard','KL',22,56,60,0,0,0,40,37),P('Bjarne Maier','DEF',23,48,60,0,0,0,43,37),P('Nicolai Helby','DEF',20,48,62,0,0,0,43,37),P('Lars Gade','DEF',19,48,73,0,0,0,43,37),P('Claus Mohrhagen','DEF',30,48,54,0,0,0,43,37),P('Jan Storm','DEF',27,48,62,0,0,0,37,37),P('Brian Rasmussen','DEF',23,48,63,0,0,0,43,37),P('Jesper Bundgaard','OS',24,58,73,0,0,0,38,37),P('Jacob Hermansen','OS',25,58,75,0,0,0,66,37),P('Michael Elbæk','OS',30,58,75,0,0,0,54,37),P('Rasmus Borre Jørgensen','OS',21,58,69,0,0,0,49,37),P('Flemming Frandsen','OS',34,58,62,0,0,0,43,37),P('Thomas Gade','OS',27,58,72,0,0,0,43,37),P('David Poulsen','FV',28,57,77,0,0,0,43,37),P('Christian Kronholm','FV',29,56,65,0,0,0,48,37),P('Jesper Top Johansen','FV',27,56,62,0,0,0,65,37),P('Rene Hyllested','FV',31,55,63,0,0,0,47,37)
        ]
      },
      {
        id: 'DEN_VIB', short: 'VIB', name: 'Viborg FF', stadium: 'Viborg Stadion',
        reputation: 64, budget: 2.5, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Kenneth Merrild','KL',21,66,66,0,34096,0,57,38),P('Jan Larsen','OS',29,72,76,0,572396,0,74,51),P('Kenneth Nielsen','OS',22,68,75,0,537722,0,63,38),P('Henrik Steen Pedersen','OS',29,68,70,0,432882,0,67,37),P('Claus Kjærgaard','OS',24,68,76,0,1112326,0,71,38),P('Martin Thomsen','OS',18,46,51,0,40119,0,37,39),P('John Dyring','OS',17,46,59,0,40119,0,37,38),P('Sasho Petrovski','FV',26,71,75,0,290830,0,55,48),P('Morten Andersen','FV',19,47,51,0,40119,0,37,38),P('Rasmus Hjortshøj','KL',21,56,66,0,0,0,40,37),P('Jess Hansen','KL',24,56,58,0,0,0,37,37),P('Verner Riis','DEF',34,48,61,0,0,0,43,37),P('Kent Andersen','DEF',29,48,56,0,0,0,43,37),P('Mads Housgaard','DEF',29,48,66,0,0,0,40,37),P('Mikkel Albrecht','DEF',24,48,60,0,0,0,43,37),P('Lars Sølvkjær','DEF',30,48,55,0,0,0,43,37),P('Torben Asmussen','DEF',26,48,62,0,0,0,41,37),P('Thorstein Jensen','OS',28,57,60,0,0,0,40,37),P('Kasper Kærgaard','OS',29,57,66,0,0,0,48,37),P('Michael Rohde Nielsen','OS',28,57,63,0,0,0,48,37),P('Kim Larsen','OS',26,57,66,0,0,0,53,37),P('Steffen Skøtt','OS',27,57,78,0,0,0,39,37),P('Jesper Edvardsen','OS',28,57,71,0,0,0,43,37),P('Anders Jensen','FV',27,55,60,0,0,0,37,37),P('Ronni Jonski','FV',20,55,61,0,0,0,42,37),P('Claus Hansen','FV',22,54,60,0,0,0,37,37),P('Kenneth Jensen','FV',21,54,62,0,0,0,42,37)
        ]
      },
      {
        id: 'DEN_SIL', short: 'SIF', name: 'Silkeborg IF', stadium: 'Silkeborg Stadion',
        reputation: 65, budget: 2.8, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Nicki Kristensen','OS',20,69,77,0,328855,0,59,38),P('Brian Rosenkvist','FV',21,68,76,0,1500352,0,69,39),P('Mikkel Lindorff','FV',26,65,79,0,1278836,0,67,39),P('Peter Skjøth','FV',24,59,73,0,401177,0,50,37),P('Kenneth Fabricius','FV',18,48,62,0,103538,0,50,39),P('Thomas Habekost','KL',25,55,63,75,0,0,43,37),P('Kasper Broholm','KL',25,54,72,0,0,0,40,37),P('Jan Arentoft','DEF',29,48,62,0,0,0,43,37),P('Brian Gundersborg','DEF',26,48,62,0,0,0,43,37),P('Anders Lind','DEF',18,48,72,0,0,0,43,37),P('Thomas Andreassen','DEF',32,47,58,0,0,0,43,37),P('Jacob Jørgensen','DEF',28,47,52,0,0,0,43,37),P('Peter Due','DEF',27,47,63,0,0,0,40,37),P('Jesper Seelig','OS',19,57,62,0,0,0,64,38),P('Daniel Kümmel','OS',25,57,61,0,0,0,38,37),P('Mikkel Petersen','OS',26,56,56,0,0,0,40,37),P('Jonas Poulsen','OS',23,56,68,0,0,0,37,37),P('René Johansen','OS',27,56,64,0,0,0,63,61),P('Christian Skafte','OS',27,56,77,0,0,0,62,37),P('Thomas Rasmussen','FV',24,54,63,0,0,0,41,37),P('Thomas Mathiesen','FV',33,54,56,0,0,0,37,37),P('Peter Rewers','FV',23,54,70,1150,0,0,42,37),P('Michael Nielsen','FV',26,54,59,0,0,0,41,37)
        ]
      },
      {
        id: 'DEN_AGF', short: 'AGF', name: 'AGF Aarhus', stadium: 'Aarhus Stadion',
        reputation: 65, budget: 3, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1d4ed8', '#ffffff'], pattern: 'plain',
        players: [
          P('Henrik Bødker','KL',20,68,75,0,260129,0,64,38),P('Mikkel Schiørring','OS',21,71,75,0,517044,0,65,37),P('Jesper Sørensen','OS',28,71,75,0,210584,0,62,38),P('Michael Poulsen','OS',21,70,75,0,619621,0,66,39),P('Kasper Kure Vidkjær','OS',18,69,75,0,321293,0,65,39),P('Martin Hansen','OS',18,69,75,0,290288,0,60,37),P('Jeppe Bredal Nielsen','OS',20,69,74,0,414780,0,66,38),P('Tom Christensen','FV',19,70,75,0,458016,0,67,55),P('Anders Pallesen','FV',21,69,74,0,439129,0,65,39),P('Volkan Ceran','FV',19,69,76,0,570336,0,63,37),P('Søren Pedersen','FV',22,67,74,0,422338,0,59,37),P('Henrik Bøgebjerg','OS',21,68,68,0,464680,0,70,38),P('Mike Doyle','OS',17,67,74,500,661558,0,70,52),P('Brian Friis','FV',19,65,65,0,254537,0,65,37),P('Torben Kruse Holt','OS',17,61,61,0,37620,0,45,37),P('Morten Duelund','OS',16,60,79,0,206873,0,54,40)
        ]
      },
      {
        id: 'DEN_LYN', short: 'LYN', name: 'Lyngby BK', stadium: 'Lyngby Stadion',
        reputation: 60, budget: 1.8, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Søren Byskov','KL',24,47,51,0,42625,0,50,38),P('Niels Lodberg','OS',20,71,75,0,354232,0,64,39),P('Peter Holm','OS',23,69,74,0,1231927,0,70,37),P('Andreas Birkedahl','OS',17,62,77,0,66782,0,37,39),P('Jesper Duelund','OS',18,61,68,0,85901,0,45,38),P('Morten Juul Hansen','OS',24,46,53,0,51726,0,50,39),P('Jan Frederiksen','FV',19,65,66,0,234304,0,63,37),P('Toni Henriksen','KL',28,53,66,200,0,0,41,40),P('Jacob Sørensen','KL',26,52,71,0,0,0,37,37),P('Martin Frost','DEF',28,47,50,0,0,0,38,37),P('Bo Stenberg','DEF',24,47,49,0,0,0,43,37),P('Jørgen Bretlau','DEF',30,47,67,0,0,0,43,37),P('Jesper Larsen','DEF',31,47,56,0,0,0,43,37),P('Thomas Søndergaard','DEF',24,47,61,0,0,0,43,37),P('Martin Herholdt','DEF',27,47,53,0,0,0,40,37),P('Martin Jensen','OS',23,56,75,0,0,0,51,37),P('Søren Clausen','OS',20,55,56,0,0,0,54,52),P('Jacob Sand Christensen','OS',20,55,75,0,0,0,39,37),P('Lars Hjortshoej','OS',23,55,68,35,0,0,40,37),P('Henrik Jørgensen','OS',28,55,59,0,0,0,40,37),P('Morten Christiansen','OS',23,55,63,0,0,0,52,37),P('Anders Lentini Jensen','FV',22,53,61,0,0,0,37,37),P('Nicolai Petersen','FV',26,53,72,0,0,0,43,37),P('Jesper Øland','FV',21,52,72,0,0,0,43,37),P('Dennis Nielsen','FV',28,51,70,0,0,0,43,37)
        ]
      },
      {
        id: 'DEN_VEJ', short: 'VEJ', name: 'Vejle BK', stadium: 'Vejle Stadion',
        reputation: 61, budget: 2, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Stig Olsen','KL',17,66,66,0,28705,0,57,39),P('Mads Beierholm','OS',16,66,79,0,202057,0,72,48),P('Peter Løwenstein','OS',22,65,72,0,60577,0,57,37),P('Anders Nordstrøm','OS',18,65,76,0,150177,0,67,38),P('Christian Arp','OS',20,65,66,0,92187,0,67,38),P('Johan Rasmussen','OS',28,65,70,0,66055,0,62,39),P('Tommy Knudsen','OS',18,64,71,0,62070,0,66,37),P('Kenneth Knudsen','FV',20,65,73,0,95558,0,61,39),P('Martin Andersen','FV',21,62,62,0,20159,0,47,39),P('Martin Skjold-Hansen','KL',24,51,73,0,0,0,42,37),P('Jan Christiansen','KL',31,49,68,0,0,0,43,37),P('Christian Nordskov','DEF',28,47,56,0,0,0,40,37),P('Jesper Madsen','DEF',25,47,61,0,0,0,43,37),P('Glenn Riis','DEF',30,47,61,0,0,0,43,37),P('Thomas Hurwitz','DEF',26,47,61,0,0,0,43,37),P('Kasper Hjulmand','DEF',29,47,55,0,0,0,42,37),P('Michael Knudsen','DEF',31,47,56,0,0,0,43,37),P('Renè Hedemann','OS',29,54,68,0,0,0,43,37),P('Lars Meedom','OS',27,54,62,0,0,0,37,37),P('Axel Castenschoild','OS',27,54,68,0,0,0,43,37),P('Kasper Nelleman','OS',22,54,56,0,0,0,55,52),P('Stefan Schmidt','OS',26,54,61,0,0,0,40,37),P('Erkan Ata','OS',17,54,75,0,0,0,38,37),P('Thomas Juhler','FV',32,50,73,0,0,0,43,37),P('Jimmi Augustsen','FV',30,50,73,0,0,0,43,37),P('Dennis Poulsen','FV',21,49,68,0,0,0,43,37),P('Thomas Eriksen','FV',33,49,65,0,0,0,43,37)
        ]
      }
    ]
  });
})(window.FGM);

