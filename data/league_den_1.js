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
          P('Mogens Krogh','KL',37,77,77,0,526405,0,80,53),P('Kim Dreis','KL',20,71,75,0,367522,0,64,37),P('Casper Ankergren','KL',21,70,70,0,228376,0,70,37),P('Per Nielsen','DEF',27,77,79,0,1309236,0,80,66),P('Dan Anton Johansen','DEF',21,76,80,0,1094522,0,74,51),P('Allan Arenfeldt Olesen','DEF',19,67,67,0,417997,0,67,37),P('Joachim Bjerg','DEF',20,67,74,0,258245,0,62,37),P('Dennis Cagara','DEF',16,62,77,0,284749,0,59,50),P('Krister Nordin','OS',33,78,78,0,1184080,0,78,62),P('Magnus Svensson','OS',32,77,79,0,1239346,0,80,66),P('Kim Daugaard','OS',27,77,79,0,1840791,0,79,52),P('Allan Ravn Jensen','OS',29,75,76,0,1524557,0,77,52),P('Mikkel Jensen','OS',24,74,78,0,2125248,0,76,52),P('Auri','OS',28,73,74,0,1173507,0,75,54),P('Rafal Niżnik','OS',26,73,77,0,584452,0,66,37),P('Kenneth Larsen','OS',20,72,72,0,486155,0,63,38),P('Søren Krogh','OS',24,72,73,0,1555234,0,70,38),P('Mattias Jonson','FV',27,80,82,0,3061946,0,82,71),P('Peter Madsen','FV',23,78,82,0,2483100,0,79,53),P('Mads Jørgensen','FV',22,78,82,0,2890151,0,79,69),P('Ruben Bagger','FV',29,78,79,0,1980283,0,77,52),P('Kenneth Rasmussen','FV',27,73,74,0,1592545,0,74,51),P('Oumar Barro','FV',27,73,78,0,2301391,0,75,52),P('Anders Rasmussen','OS',19,72,74,0,1293862,0,74,51),P('Thomas Lindrup','FV',25,72,75,0,1217128,0,75,51),P('Peter Foldgast','FV',21,71,75,0,1252583,0,73,50)
        ]
      },
      {
        id: 'DEN_FCK', short: 'FCK', name: 'FC København', stadium: 'Parken',
        reputation: 75, budget: 7, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#111827', '#ffffff'], pattern: 'plain',
        players: [
          P('Magnus Kihlstedt','KL',29,76,78,0,1721161,0,75,52),P('Rune Pedersen','KL',21,74,75,0,705308,0,69,38),P('Benny Gall','KL',30,73,76,0,939537,0,77,52),P('Bo Svensson','DEF',21,74,77,0,554324,0,64,39),P('Kim Madsen','DEF',23,74,76,0,1251785,0,73,50),P('Diego Tur','DEF',29,72,75,0,749068,0,70,39),P('Kofi Dakinah','DEF',21,69,77,0,345297,0,62,37),P('Jacob Laursen','OS',29,79,79,0,1192760,0,71,66),P('Niclas Jensen','OS',26,78,81,0,1924448,0,73,55),P('Christian Poulsen','OS',21,75,75,0,1202992,0,71,37),P('Thomas Rytter','OS',27,75,80,0,785650,0,72,50),P('Christian Lønstrup','OS',30,74,78,0,1411585,0,71,67),P('Michael Mio Nielsen','OS',36,73,77,0,102409,0,67,38),P('Morten Bisgaard','OS',27,73,81,0,1892586,0,80,70),P('Peter Christiansen','OS',26,73,76,0,1106494,0,68,38),P('Donatas Vencevicius','OS',27,72,76,0,1624544,0,72,38),P('Sibusiso Zuma','FV',26,83,89,0,4558424,0,83,81),P('Todi Jónsson','FV',29,77,79,0,2239987,0,78,52),P('Thomas Røll Larsen','FV',24,76,81,0,2843820,0,76,52),P('Heine Fernandez','FV',34,75,78,0,264265,0,80,62),P('Thomas Thorninger','FV',28,74,77,0,1553599,0,77,55),P('Pascal Simpson','FV',30,74,79,0,1951238,0,76,71),P('Carsten Fredgaard','FV',25,73,80,0,2367234,0,72,63),P('Mikhail Ashvetia','FV',23,71,78,1800,2306220,0,74,70),P('Mads Kjøller Westh','FV',19,70,77,0,1655047,0,71,39),P('Hjalte Bo Nørregaard','OS',20,70,77,0,1328216,0,71,38)
        ]
      },
      {
        id: 'DEN_FCM', short: 'FCM', name: 'FC Midtjylland', stadium: 'SAS Arena',
        reputation: 67, budget: 3.5, kit1: ['#111827', '#dc2626'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Peter Skov-Jensen','KL',30,77,81,0,1312564,0,78,62),P('Kaj Stefansen','KL',33,69,70,0,628109,0,70,39),P('Rasmus Finsen','KL',15,51,77,0,99780,0,50,37),P('Martin Nielsen','DEF',27,77,79,0,1235047,0,77,52),P('Johnny Lilholdt Laursen','DEF',26,73,79,0,531467,0,64,37),P('Mikkel Junge Jensen','DEF',22,66,78,0,221685,0,57,39),P('Martin Risbjerg','DEF',21,65,65,0,269310,0,67,37),P('Johnny Nielsen','DEF',18,48,59,0,42625,0,50,38),P('Frank Nørregaard','DEF',18,47,63,0,45253,0,50,37),P('Søren Skriver','OS',28,77,80,0,1338521,0,75,51),P('Kenneth From','OS',28,76,81,0,1489064,0,74,50),P('Peter Sand','OS',28,76,81,0,1413825,0,77,52),P('Kenneth Møller Pedersen','OS',28,75,77,0,860316,0,67,39),P('Thomas Thomasberg','OS',26,75,79,0,1465814,0,75,69),P('Lasse Sall','OS',28,74,74,0,1174935,0,75,52),P('Urmas Rooba','OS',23,73,81,0,1068415,0,72,55),P('Søren Barslund','OS',23,70,80,0,655114,0,61,39),P('Kenneth Kristensen','OS',23,67,72,0,549623,0,63,39),P('Jens Jessen','FV',33,76,78,0,745711,0,77,52),P('Frank Kristensen','FV',24,75,77,0,2018709,0,74,50),P('Mogens Laursen','FV',20,74,80,0,1796826,0,78,66),P('Razak Pimpong','FV',18,70,75,0,856228,0,69,39),P('Kim Kristensen','FV',26,69,74,0,1218549,0,70,66),P('Morten Skoubo','FV',21,67,76,0,628239,0,68,37),P('Ulrik Lindkvist','OS',20,66,78,0,394067,0,59,39),P('Jesper Mikkelsen','OS',20,65,88,0,1077815,0,68,37)
        ]
      },
      {
        id: 'DEN_AAB', short: 'AAB', name: 'Aalborg BK', stadium: 'Aalborg Stadion',
        reputation: 69, budget: 4, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Jimmy Nielsen','KL',23,74,78,0,1074026,0,79,67),P('Lars Winde','KL',25,71,77,0,917561,0,73,62),P('Kasper Jensen','KL',18,65,75,0,234449,0,57,37),P('Kleber Saarenpää','DEF',25,78,80,0,1592533,0,81,52),P('Thomas Bælum','DEF',23,73,77,0,1209856,0,78,53),P('Jacob Krüger','DEF',26,72,77,0,882028,0,72,37),P('Torben Boye','DEF',35,70,71,0,44832,0,74,51),P('Tonny Jensen','DEF',24,63,63,0,22675,0,39,37),P('Michael Silberbauer','OS',20,78,78,0,1332207,0,80,53),P('Stefan Bidstrup','OS',26,75,75,0,1715698,0,77,52),P('Daniel Nicklasson','OS',20,74,79,0,886859,0,74,50),P('Allan K. Jepsen','OS',24,73,77,0,823566,0,77,52),P('Henrik Rasmussen','OS',33,72,72,0,805174,0,75,72),P('Mads Bro Hansen','OS',29,72,79,0,1612679,0,75,51),P('Peter Tranberg','OS',22,72,76,0,1283260,0,71,38),P('Brian Priske','OS',24,70,74,0,1341755,0,72,50),P('Jacob Sørensen','OS',18,67,67,0,399748,0,65,37),P('Frank Strandli','FV',29,79,79,0,1894444,0,79,52),P('Andres Oper','FV',23,74,79,0,2564537,0,77,62),P('Chris Kiwomya','FV',31,72,76,2000,354774,0,52,43),P('Lennart Bak','FV',28,72,76,0,1509715,0,76,64),P('Morten Larsen','FV',22,72,78,0,2104218,0,74,50),P('Jacob F. Larsen','FV',21,70,74,0,607341,0,72,37),P('Thomas Augustinussen','FV',19,69,73,0,1131782,0,71,37),P('Indrek Zelinski','FV',26,67,71,0,1875913,0,74,60),P('Evrard Ble','OS',19,65,77,0,516871,0,58,39)
        ]
      },
      {
        id: 'DEN_AB', short: 'AB', name: 'AB Copenhagen', stadium: 'Gladsaxe',
        reputation: 66, budget: 3, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Jan Hoffmann','KL',30,76,78,0,194409,0,79,53),P('Martin Trane','KL',21,67,75,0,45125,0,64,39),P('Steven Lustü','DEF',30,77,81,0,925526,0,81,72),P('Rasmus Daugaard','DEF',25,73,77,0,247941,0,73,55),P('Alex Nielsen','DEF',33,72,76,0,21144,0,72,37),P('Steen Träger','DEF',21,71,76,0,45125,0,72,39),P('Michael Johansen','DEF',21,69,69,0,30140,0,70,37),P('Michael Johansen','OS',28,78,80,1800,236364,0,73,50),P('Martin Albrechtsen','OS',21,76,77,0,44996,0,71,37),P('Nicolai Stokholm','OS',25,74,76,0,68901,0,70,37),P('Rasmus Green','OS',20,74,78,0,130900,0,73,50),P('Jesper Sørensen','OS',28,73,76,0,45125,0,72,38),P('Peter Knudsen','OS',28,72,79,0,461938,0,72,59),P('Nikolai Hust','OS',22,71,71,0,30727,0,69,38),P('Mohammed Nabate','OS',19,71,77,0,45125,0,68,37),P('Christian Lundberg','FV',30,74,79,0,605646,0,75,67),P('Abdul Sule','FV',26,74,77,0,310529,0,75,52),P('Lars Larsen','FV',30,74,76,0,45125,0,68,37),P('Jesper Falck','FV',30,73,77,0,172234,0,75,51),P('Ali Akida','FV',18,72,81,0,85089,0,67,39),P('Kenny Thorup','FV',23,71,75,0,2281736,0,73,72),P('Mohamed Zidan','FV',19,71,72,0,22498,0,65,37),P('Thomas Guldborg Christensen','FV',17,63,79,0,51833,0,62,38)
        ]
      },
      {
        id: 'DEN_OB', short: 'OB', name: 'Odense BK', stadium: 'Fionia Park',
        reputation: 68, budget: 3.6, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Karim Zaza','KL',26,72,74,0,103262,0,65,38),P('Mads Toppel','KL',19,67,69,0,306695,0,66,37),P('Lars Jacobsen','DEF',21,75,75,0,656994,0,69,39),P('Johan Byrial Hansen','DEF',25,69,80,0,311341,0,64,52),P('Morten Rasmussen','DEF',21,68,79,0,182652,0,60,38),P('Torben Sangild','DEF',33,67,67,0,157353,0,70,38),P('Casper Kruse','DEF',19,65,77,0,406456,0,65,39),P('Michael Hemmingsen','OS',33,77,77,0,709837,0,80,73),P('Andrew Tembo','OS',29,76,79,0,1257872,0,76,52),P('Dennis Siim','OS',25,74,76,0,774582,0,68,38),P('Carsten Hemmingsen','OS',30,74,75,0,1156774,0,77,52),P('Claus Madsen','OS',26,72,74,0,1280947,0,74,50),P('Nicolai Wael','OS',29,72,75,0,1387738,0,78,53),P('Sune Heilbo','OS',22,72,75,0,323625,0,66,39),P('Fernando Derveld','OS',24,72,72,0,974554,0,73,38),P('Ulrik Johansen','OS',21,70,73,0,925194,0,74,50),P('Søren Andersen','FV',31,76,77,1500,1364288,0,79,62),P('Kaspar Dalgas','FV',25,72,75,0,1128671,0,65,37),P('Søren Berg','FV',25,72,74,0,1173731,0,70,37),P('Mwape Miti','FV',28,70,73,0,1256721,0,73,54),P('Jonas D. Schmidt','FV',19,70,77,0,1080191,0,72,37),P('Rasmus Johansen','FV',23,68,74,0,191362,0,62,39),P('Morten Panduro','OS',22,69,73,0,490094,0,71,48),P('Michael Knudsen','OS',20,68,79,0,518109,0,70,38)
        ]
      },
      {
        id: 'DEN_ESB', short: 'EFB', name: 'Esbjerg fB', stadium: 'Esbjerg Stadion',
        reputation: 64, budget: 2.6, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Mikkel Drexel','KL',25,69,77,0,62383,0,62,39),P('Martin Jensen','KL',26,47,58,0,8629,0,37,38),P('Christian Karlsson','DEF',31,71,74,0,133044,0,75,42),P('Martin Jensen','DEF',22,70,76,0,19823,0,63,39),P('Lars Jacobsen','DEF',29,70,73,0,22452,0,62,39),P('Badrin Alkhag','DEF',19,46,49,0,17560,0,37,38),P('Mikkel Eltveld','DEF',19,46,56,0,11706,0,37,39),P('Joakim Persson','OS',26,74,83,0,372336,0,75,51),P('Simon Karkov','OS',24,72,74,0,379417,0,77,67),P('Søren Pallesen','OS',23,72,79,0,216930,0,70,39),P('Michael Hansen','OS',29,71,75,0,183752,0,74,48),P('Hans Henrik Andreasen','OS',22,70,78,0,202098,0,69,38),P('Kim Jensen','OS',22,68,80,0,101205,0,67,39),P('Jan Kristiansen','OS',19,67,78,0,37184,0,69,38),P('Morten Skytte','OS',21,67,71,0,89116,0,59,39),P('Jørgen Kristensen','OS',29,67,67,0,136530,0,69,39),P('Erik Wahlstedt','FV',25,74,80,0,362448,0,72,42),P('Jess Thorup','FV',31,71,75,0,74940,0,62,38),P('Henrik Jensen','FV',26,70,77,0,69994,0,66,37),P('Henrik Nielsen','FV',29,67,75,0,67901,0,58,39),P('John Hansen','FV',27,67,72,0,142998,0,61,38),P('Christian Jakobsen','FV',21,66,66,0,298055,0,72,43),P('Carsten Jørgensen','OS',26,66,74,0,121686,0,64,37),P('Jerry Lucena','OS',20,65,66,0,129501,0,67,37),P('Kenneth Bjerre','OS',25,64,64,0,9646,0,53,39),P('Rune Rasmussen Lind','FV',16,60,78,0,78245,0,54,40)
        ]
      },
      {
        id: 'DEN_VIB', short: 'VIB', name: 'Viborg FF', stadium: 'Viborg Stadion',
        reputation: 64, budget: 2.5, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Arkadiusz Onyszko','KL',27,78,81,0,1376652,0,80,70),P('Casper Jacobsen','KL',21,69,78,0,359026,0,65,39),P('Kenneth Merrild','KL',21,66,66,0,34096,0,57,38),P('Thomas Tengstedt','DEF',26,73,76,0,676382,0,70,38),P('Dennis Hansen','DEF',30,72,73,0,676865,0,73,50),P('Rene Kjærsgaard','DEF',25,46,48,0,40119,0,37,38),P('Ralf Pedersen','OS',27,76,77,0,1246096,0,78,59),P('Michael Nonbo','OS',27,75,78,0,953548,0,69,38),P('Jacob Glerup Nielsen','OS',26,74,79,0,1051547,0,74,51),P('Klaus Kærgård','OS',24,74,80,0,1765591,0,75,51),P('Anders Winther','OS',28,74,79,0,1299179,0,76,51),P('Thomas Frandsen','OS',25,74,79,0,930375,0,74,59),P('Asbjørn Sennels','OS',22,73,79,0,904221,0,72,37),P('Thomas Andie Jensen','OS',29,73,77,0,915043,0,74,51),P('Morten Hamm','OS',26,72,75,0,750847,0,74,51),P('Palle Sørensen','FV',29,76,77,0,1038002,0,69,39),P('Morten Poulsen','FV',30,75,80,0,1684235,0,78,52),P('Søren Frederiksen','FV',29,75,77,0,1972544,0,79,72),P('Steffen Højer','FV',28,71,81,0,1840120,0,78,66),P('Sasho Petrovski','FV',26,71,75,0,290830,0,55,48),P('Morten Andersen','FV',19,47,51,0,40119,0,37,38),P('Jan Larsen','OS',29,72,76,0,572396,0,74,51),P('Kenneth Nielsen','OS',22,68,75,0,537722,0,63,38),P('Henrik Steen Pedersen','OS',29,68,70,0,432882,0,67,37),P('Claus Kjærgaard','OS',24,68,76,0,1112326,0,71,38),P('Martin Thomsen','OS',18,46,51,0,40119,0,37,39)
        ]
      },
      {
        id: 'DEN_SIL', short: 'SIF', name: 'Silkeborg IF', stadium: 'Silkeborg Stadion',
        reputation: 65, budget: 2.8, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Henrik Ipsen','KL',28,75,79,0,867647,0,69,38),P('Milan Simeunovic','KL',34,64,74,0,291141,0,66,39),P('Bora Živković','DEF',26,78,81,0,1071722,0,79,53),P('Michael Larsen','DEF',31,74,76,0,573229,0,68,37),P('Jacob Rasmussen','DEF',26,72,79,0,694161,0,68,38),P('Jukka Hakala','DEF',23,67,67,0,509718,0,69,38),P('Thomas Poulsen','OS',29,76,81,0,1715341,0,78,52),P('Jesper Thygesen','OS',31,75,78,0,1431721,0,78,59),P('Christian Duus','OS',27,74,78,0,1067022,0,73,50),P('Ulrik Pedersen','OS',27,73,75,0,1392840,0,76,56),P('Michael Hansen','OS',27,72,78,0,945708,0,73,51),P('Brian Pedersen','OS',26,71,77,0,964330,0,72,37),P('Rasmus Hansen','OS',22,70,76,0,1129956,0,72,52),P('Nicki Kristensen','OS',20,69,77,0,328855,0,59,38),P('Per Ottosen','FV',24,75,78,0,1951828,0,72,37),P('Lars Brøgger','FV',31,75,79,0,1101900,0,71,39),P('Jacob H. Juhl','FV',26,75,81,0,1879580,0,74,62),P('Clement Cliford','FV',24,72,76,0,1580629,0,72,38),P('Iddi Alkhag','FV',22,71,79,0,2343819,0,75,51),P('Brian Rosenkvist','FV',21,68,76,0,1500352,0,69,39),P('Mikkel Lindorff','FV',26,65,79,0,1278836,0,67,39),P('Peter Skjøth','FV',24,59,73,0,401177,0,50,37),P('Kenneth Fabricius','FV',18,48,62,0,103538,0,50,39)
        ]
      },
      {
        id: 'DEN_AGF', short: 'AGF', name: 'AGF Aarhus', stadium: 'Aarhus Stadion',
        reputation: 65, budget: 3, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1d4ed8', '#ffffff'], pattern: 'plain',
        players: [
          P('Erik Boye','KL',37,77,77,0,365690,0,79,52),P('Jakob Kragh-Thomsen','KL',22,72,77,0,205230,0,66,38),P('Henrik Bødker','KL',20,68,75,0,260129,0,64,38),P('Ken Martin','DEF',33,75,77,0,410904,0,75,51),P('John Jensen','DEF',24,74,77,0,708903,0,69,39),P('Mads Rieper','DEF',27,74,77,0,684312,0,74,51),P('Barış Özcan','DEF',19,73,78,0,339626,0,69,38),P('Mick Andresen','DEF',18,65,73,0,148195,0,55,39),P('Leon Andreasen','DEF',20,65,74,0,219712,0,62,39),P('Anders Bjerre','OS',32,76,78,0,777038,0,79,67),P('Jesper Andersen','OS',22,74,77,0,690416,0,71,37),P('Scott Sellars','OS',35,74,79,5000,162438,0,73,52),P('Henrik Risom','OS',32,73,77,0,402807,0,66,39),P('Tommy F. Nielsen','OS',29,73,77,0,923971,0,78,53),P('Jens Overgaard','OS',28,72,75,0,333894,0,65,37),P('Jesper Sørensen','OS',28,71,75,0,210584,0,62,38),P('Mikkel Schiørring','OS',21,71,75,0,517044,0,65,37),P('Michael Poulsen','OS',21,70,75,0,619621,0,66,39),P('Nocko Joković','FV',28,75,76,0,812702,0,65,39),P('Bo Nielsen','FV',28,74,76,0,1463143,0,76,51),P('Gregers Ulrich','FV',27,73,77,0,1540286,0,78,52),P('Allan Borgvardt','FV',21,71,78,0,882675,0,69,59),P('Tom Christensen','FV',19,70,75,0,458016,0,67,55),P('Volkan Ceran','FV',19,69,76,0,570336,0,63,37),P('Kasper Kure Vidkjær','OS',18,69,75,0,321293,0,65,39),P('Jeppe Bredal Nielsen','OS',20,69,74,0,414780,0,66,38)
        ]
      },
      {
        id: 'DEN_LYN', short: 'LYN', name: 'Lyngby BK', stadium: 'Lyngby Stadion',
        reputation: 60, budget: 1.8, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Per Fahlström','KL',33,77,81,0,1019264,0,74,70),P('Claus Fallentin','KL',31,69,71,0,782640,0,71,39),P('Søren Byskov','KL',24,47,51,0,42625,0,50,38),P('Morten Petersen','DEF',23,75,77,0,564236,0,66,39),P('Frank Schoeman','DEF',25,74,78,0,1059183,0,72,39),P('Martin Birn','DEF',32,72,76,0,395790,0,67,37),P('Rasmus Marvits','OS',23,74,78,0,916679,0,66,37),P('Ulrich Vinzents','OS',24,74,80,0,1357794,0,74,60),P('Lars Bohinen','OS',34,74,78,0,706516,0,75,70),P('Ayeni Bosun','OS',22,73,76,0,1036035,0,72,50),P('Christian Magleby','OS',24,73,80,0,999221,0,65,38),P('Lennart Lynge Larsen','OS',26,73,78,0,761115,0,65,39),P('Niels Lodberg','OS',20,71,75,0,354232,0,64,39),P('Peter Holm','OS',23,69,74,0,1231927,0,70,37),P('Andreas Birkedahl','OS',17,62,77,0,66782,0,37,39),P('Andreas Havlykke','FV',25,74,77,0,1456291,0,73,50),P('Nichlas Hindsberg','FV',26,74,78,0,1096771,0,73,50),P('Mads Junker','FV',21,74,81,0,1542748,0,73,50),P('John Bradley August','FV',22,73,75,0,1542181,0,79,70),P('Kim Christensen','FV',21,73,76,0,1291856,0,71,38),P('Mikkel Bo Jensen','FV',23,72,76,0,724956,0,70,37),P('Stefan Schmidt','FV',25,72,76,0,1068477,0,74,50),P('Jan Frederiksen','FV',19,65,66,0,234304,0,63,37),P('Jesper Duelund','OS',18,61,68,0,85901,0,45,38),P('Morten Juul Hansen','OS',24,46,53,0,51726,0,50,39)
        ]
      },
      {
        id: 'DEN_VEJ', short: 'VEJ', name: 'Vejle BK', stadium: 'Vejle Stadion',
        reputation: 61, budget: 2, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Boye Habekost','KL',32,70,71,0,126157,0,66,38),P('Søren Jensen','KL',26,67,69,0,30576,0,63,39),P('Stig Olsen','KL',17,66,66,0,28705,0,57,39),P('Klaus Eskildsen','DEF',34,68,75,0,24788,0,61,37),P('Henrik Holm','DEF',30,67,78,0,84136,0,59,39),P('Jesper Olesen','DEF',20,66,74,0,95166,0,68,37),P('John Amdisen','DEF',21,65,73,0,39264,0,61,38),P('Michael Madsen','DEF',20,65,74,0,27952,0,54,38),P('Alex Nørlund','OS',26,73,77,0,422476,0,78,52),P('Jan Sønksen','OS',28,73,75,0,132580,0,65,39),P('Calle Facius','OS',30,72,75,0,255328,0,72,38),P('Jesper Mikkelsen','OS',29,71,75,0,268548,0,73,50),P('Peter Gravesen','OS',22,69,79,0,172005,0,73,50),P('Nicolai Jørgensen','OS',21,69,69,0,54372,0,65,39),P('Lasse Lauth','OS',21,66,69,0,79876,0,62,39),P('Mads Beierholm','OS',16,66,79,0,202057,0,72,48),P('Christian Arp','OS',20,65,66,0,92187,0,67,38),P('Kern Lyhne','FV',26,72,73,0,350827,0,75,51),P('Jerry Brown','FV',21,70,78,0,325731,0,72,37),P('Ulrik Balling','FV',26,69,72,0,167496,0,75,51),P('Christian Thielsen Keller','FV',20,68,68,0,65813,0,62,38),P('Kenneth Knudsen','FV',20,65,73,0,95558,0,61,39),P('Martin Andersen','FV',21,62,62,0,20159,0,47,39),P('Anders Nordstrøm','OS',18,65,76,0,150177,0,67,38),P('Johan Rasmussen','OS',28,65,70,0,66055,0,62,39),P('Peter Løwenstein','OS',22,65,72,0,60577,0,57,37)
        ]
      }
    ]
  });
})(window.FGM);

