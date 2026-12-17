(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

  FGM.Registry.registerCountry({
    id: 'ENG', name: { tr: 'İngiltere', en: 'England' },
    isEuropean: true, uefaRank: 3, clSpots: 4, uefaSpots: 3
  });

  FGM.Registry.registerLeague({
    id: 'ENG_1', countryId: 'ENG', tier: 1,
    name: { tr: 'İngiltere Premier League', en: 'FA Premier League' },
    reputation: 86, relegationCount: 3,
    clubs: [
      {
        id: 'ENG_ARS', short: 'ARS', name: 'Arsenal', stadium: 'Highbury',
        reputation: 87, budget: 24, kit1: ['#dc2626', '#ffffff'], kit2: ['#facc15', '#1e3a8a'], pattern: 'plain',
        players: [
          P('David Seaman','KL',37,83,90,17500,955430,0,85,81),P('Richard Wright','KL',23,79,87,15000,3680271,0,81,62),P('Martin Keown','DEF',34,85,85,10000,1187203,0,86,77),P('Sol Campbell','DEF',26,85,87,80000,5560617,0,86,83),P('Tony Adams','DEF',34,83,87,25000,1692852,0,85,81),P('Lee Dixon','DEF',37,78,78,7500,264112,0,81,62),P('Oleg Luzhny','DEF',32,77,83,0,2270114,0,82,74),P('Matthew Upson','DEF',22,75,79,3000,1957906,0,76,63),P('Patrick Vieira','OS',25,89,91,17500,16558394,0,89,89),P('Robert Pires','OS',28,85,86,17000,8259928,0,86,84),P('Giovanni van Bronckhorst','OS',26,84,85,0,4706795,0,83,76),P('Ray Parlour','OS',28,82,83,9000,3652903,0,83,72),P('Ashley Cole','OS',20,82,88,5000,4048984,0,83,72),P('Fredrik Ljungberg','OS',24,82,84,25000,6126945,0,83,72),P('Thierry Henry','FV',23,86,88,20000,12432367,0,88,85),P('Nwankwo Kanu','FV',24,84,85,25000,7021354,0,85,79),P('Dennis Bergkamp','FV',32,84,89,28000,3779486,0,86,86),P('Sylvain Wiltord','FV',27,82,84,18000,6696486,0,84,79)
        ]
      },
      {
        id: 'ENG_MU', short: 'MUN', name: 'Manchester United', stadium: 'Old Trafford',
        reputation: 90, budget: 35, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Fabien Barthez','KL',30,87,88,45000,9054292,0,88,88),P('Raimond van der Gouw','KL',38,76,76,11000,247581,0,67,57),P('Laurent Blanc','DEF',35,83,85,50000,914357,0,86,88),P('Denis Irwin','DEF',35,79,80,12000,597055,0,81,70),P('Wes Brown','DEF',21,79,89,35000,3423040,0,75,64),P('David May','DEF',31,76,78,12000,878087,0,77,64),P('John O\'Shea','DEF',20,72,72,500,958576,0,67,55),P('Lee Roche','DEF',20,67,77,500,417490,0,64,39),P('Juan Sebastián Verón','OS',26,90,92,60000,16723183,0,89,88),P('Roy Keane','OS',29,89,90,52000,14787145,0,90,88),P('David Beckham','OS',26,87,89,27500,18924373,0,91,90),P('Ryan Giggs','OS',27,87,89,40000,9603722,0,89,85),P('Ronny Johnsen','OS',32,83,85,17000,2669424,0,82,72),P('Gary Neville','OS',26,82,85,34000,3767959,0,83,77),P('Paul Scholes','FV',26,86,89,45000,10879704,0,87,85),P('Ruud van Nistelrooy','FV',25,86,91,46000,11736566,0,85,85),P('Dwight Yorke','FV',29,85,87,27500,9593118,0,88,83),P('Ole Gunnar Solskjær','FV',28,84,86,38000,6258301,0,83,74)
        ]
      },
      {
        id: 'ENG_LIV', short: 'LIV', name: 'Liverpool', stadium: 'Anfield',
        reputation: 86, budget: 22, kit1: ['#dc2626', '#ffffff'], kit2: ['#facc15', '#111827'], pattern: 'plain',
        players: [
          P('Jerzy Dudek','KL',28,83,86,0,5000665,0,84,82),P('Sander Westerveld','KL',26,82,86,20000,4119969,0,82,79),P('Sami Hyypiä','DEF',27,86,87,18000,4254234,0,86,79),P('Markus Babbel','DEF',28,83,86,0,4000609,0,83,79),P('Stéphane Henchoz','DEF',27,83,86,25000,2679491,0,81,69),P('Grégory Vignal','DEF',19,75,75,0,625731,0,63,37),P('Stephen Wright','DEF',21,70,79,2000,698037,0,64,40),P('Paul Culshaw','DEF',19,63,69,400,56572,0,42,38),P('Steven Gerrard','OS',21,85,89,20000,5497326,0,86,75),P('Nick Barmby','OS',27,83,85,25000,5145173,0,84,70),P('Dietmar Hamann','OS',27,83,86,25000,5300714,0,83,80),P('Patrik Berger','OS',27,83,86,20000,3947474,0,77,72),P('Gary McAllister','OS',36,82,82,20000,398116,0,81,67),P('Igor Biscan','OS',23,82,89,8000,5014584,0,77,77),P('Michael Owen','FV',21,87,91,30000,14709493,0,89,86),P('Robbie Fowler','FV',26,86,88,30000,6028673,0,86,77),P('Emile Heskey','FV',23,83,86,20000,6416871,0,85,75),P('Vladimír Šmicer','FV',28,82,86,20000,4456160,0,81,73)
        ]
      },
      {
        id: 'ENG_NEW', short: 'NEW', name: 'Newcastle United', stadium: 'St James\' Park',
        reputation: 81, budget: 18, kit1: ['#111827', '#ffffff'], kit2: ['#38bdf8', '#111827'], pattern: 'stripe',
        players: [
          P('Shay Given','KL',25,78,83,0,3193234,0,80,64),P('Steve Harper','KL',27,76,77,0,2199068,0,77,54),P('Marcelino','DEF',29,78,79,3500,1990195,0,78,66),P('Andy O\'Brien','DEF',22,78,82,5500,1415149,0,67,43),P('Aaron Hughes','DEF',21,78,78,8000,1055275,0,60,42),P('Sylvain Distin','DEF',23,75,76,3000,1520208,0,77,67),P('Steve Caldwell','DEF',20,72,72,0,1103105,0,71,60),P('Gary Caldwell','DEF',19,63,87,0,333095,0,44,39),P('Kieron Dyer','OS',22,84,88,6000,6023320,0,83,62),P('Nolberto Solano','OS',26,82,86,13000,5074868,0,81,72),P('Gary Speed','OS',31,81,82,0,3157847,0,81,66),P('Christian Bassedas','OS',28,80,85,0,3422339,0,77,71),P('Robert Lee','OS',35,80,81,0,328205,0,79,66),P('Nikos Dabizas','OS',27,79,82,0,2853175,0,79,74),P('Laurent Robert','FV',26,85,89,0,5778181,0,81,74),P('Alan Shearer','FV',30,83,86,40000,7198587,0,85,81),P('Carl Cort','FV',23,79,85,5000,4166751,0,74,43),P('Diego Fernando Gavilán','FV',21,76,86,0,4650845,0,75,53)
        ]
      },
      {
        id: 'ENG_LEE', short: 'LEE', name: 'Leeds United', stadium: 'Elland Road',
        reputation: 82, budget: 16, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1e3a8a', '#facc15'], pattern: 'plain',
        players: [
          P('Nigel Martyn','KL',34,84,86,17000,2607905,0,83,75),P('Paul Robinson','KL',21,75,85,2300,908772,0,70,59),P('Rio Ferdinand','DEF',22,85,89,30000,5348175,0,88,79),P('Lucas Radebe','DEF',32,83,85,15000,2754137,0,84,77),P('Jonathan Woodgate','DEF',21,82,84,2500,3339569,0,81,70),P('Michael Duberry','DEF',25,79,80,5000,2360413,0,81,70),P('Danny Hay','DEF',26,71,71,3800,1415171,0,68,61),P('Larry Farran','DEF',17,60,60,1400,54815,0,40,37),P('Lee Bowyer','OS',24,85,87,25000,5062818,0,81,70),P('Olivier Dacourt','OS',26,85,87,35000,4313348,0,82,73),P('Ian Harte','OS',23,84,86,20000,5244722,0,83,67),P('Danny Mills','OS',24,82,82,15000,3938353,0,79,59),P('Dominic Matteo','OS',27,81,84,10000,3052401,0,78,66),P('Gary Kelly','OS',26,81,83,15000,3577597,0,80,71),P('Harry Kewell','FV',22,87,90,25000,10719193,0,89,79),P('Mark Viduka','FV',25,83,88,35000,10758124,0,85,85),P('Robbie Keane','FV',21,83,84,0,7766998,0,82,73),P('Michael Bridges','FV',22,82,86,0,6261188,0,81,63)
        ]
      },
      {
        id: 'ENG_CHE', short: 'CHE', name: 'Chelsea', stadium: 'Stamford Bridge',
        reputation: 83, budget: 20, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Carlo Cudicini','KL',27,80,80,15000,2536189,0,77,77),P('Mark Bosnich','KL',29,79,84,25000,2673481,0,77,76),P('Albert Ferrer','DEF',31,82,85,7000,3315983,0,83,78),P('William Gallas','DEF',23,79,85,15000,2572979,0,75,71),P('John Terry','DEF',20,79,87,5000,2022902,0,74,55),P('Winston Bogarde','DEF',30,76,78,12000,1450179,0,74,79),P('Paul Thornton','DEF',18,57,68,0,56029,0,42,39),P('Joel Kitamirike','DEF',17,47,52,0,80500,0,50,39),P('Marcel Desailly','OS',32,86,90,40000,6330015,0,88,87),P('Emmanuel Petit','OS',30,83,85,25000,6314911,0,84,83),P('Roberto Di Matteo','OS',31,82,88,22000,3905163,0,84,72),P('Celestine Babayaro','OS',22,82,83,13000,3859263,0,77,79),P('Graeme Le Saux','OS',32,80,82,16000,1939059,0,79,72),P('Frank Lampard','OS',23,80,85,40000,6189245,0,81,66),P('Jimmy Floyd Hasselbaink','FV',29,83,86,40000,8887602,0,87,83),P('Gianfranco Zola','FV',35,82,90,27500,1284657,0,87,83),P('Boudewijn Zenden','FV',24,82,86,8000,9268690,0,81,83),P('Jesper Grønkjær','FV',23,80,86,20000,6962363,0,82,77)
        ]
      },
      {
        id: 'ENG_WHU', short: 'WHU', name: 'West Ham United', stadium: 'Upton Park',
        reputation: 75, budget: 10, kit1: ['#7f1d1d', '#38bdf8'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('David James','KL',30,80,81,10000,2659031,0,79,71),P('Shaka Hislop','KL',32,79,79,6000,1025792,0,77,66),P('Ian Pearce','DEF',27,77,80,4200,979800,0,77,64),P('Steve Potts','DEF',34,75,79,2500,785171,0,74,60),P('Tomáš Řepka','DEF',27,74,82,0,2686623,0,77,77),P('Rigobert Song','DEF',25,74,77,15000,1089950,0,73,72),P('Hayden Foxe','DEF',24,71,80,0,2386324,0,71,51),P('Izzy Iriekpen','DEF',19,69,72,0,664345,0,63,38),P('Joe Cole','OS',19,80,88,20000,4578096,0,80,63),P('Michael Carrick','OS',19,79,86,0,3215173,0,78,67),P('Nigel Winterburn','OS',37,78,79,6000,104259,0,77,67),P('John Moncur','OS',34,78,81,4000,332974,0,74,63),P('Christian Dailly','OS',27,75,76,0,2633121,0,77,66),P('Sébastien Schemmel','OS',26,74,77,0,1881828,0,77,64),P('Paolo Di Canio','FV',32,85,87,17000,3051183,0,86,70),P('Frédéric Kanouté','FV',23,80,84,0,5609885,0,81,63),P('Trevor Sinclair','FV',28,80,83,6000,4494429,0,79,70),P('Don Hutchison','FV',30,80,83,13000,4169295,0,81,72)
        ]
      },
      {
        id: 'ENG_AVL', short: 'AVL', name: 'Aston Villa', stadium: 'Villa Park',
        reputation: 76, budget: 12, kit1: ['#7f1d1d', '#38bdf8'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Peter Schmeichel','KL',37,81,83,0,1470231,0,84,86),P('Peter Enckelman','KL',24,69,84,1000,1576300,0,66,37),P('Gareth Barry','DEF',20,82,84,10000,3217294,0,81,55),P('Olof Mellberg','DEF',23,80,82,0,3134865,0,79,75),P('Alpay','DEF',28,80,83,0,2410975,0,80,74),P('Jonathan Bewers','DEF',18,65,65,0,394230,0,61,39),P('Robert Edwards','DEF',19,57,78,0,279625,0,48,39),P('Cameron Stuart','DEF',18,47,55,0,38692,0,50,38),P('Paul Merson','OS',33,82,82,15000,2272622,0,80,64),P('David Ginola','OS',34,80,85,23000,1833214,0,83,74),P('Ian Taylor','OS',33,79,79,9000,1647487,0,77,66),P('George Boateng','OS',25,79,79,7000,3218716,0,78,62),P('Lee Hendrie','OS',24,78,82,2500,3101672,0,74,64),P('Steve Stone','OS',29,78,82,20000,1341823,0,78,52),P('Dion Dublin','FV',32,79,82,25000,2316573,0,80,66),P('Boško Balaban','FV',22,79,87,0,6417730,0,79,74),P('Juan Pablo Ángel','FV',25,78,85,0,4872248,0,74,69),P('Darius Vassell','FV',21,74,80,0,3829906,0,74,54)
        ]
      },
      {
        id: 'ENG_TOT', short: 'TOT', name: 'Tottenham Hotspur', stadium: 'White Hart Lane',
        reputation: 77, budget: 14, kit1: ['#ffffff', '#1e3a8a'], kit2: ['#1e3a8a', '#ffffff'], pattern: 'plain',
        players: [
          P('Neil Sullivan','KL',31,80,83,9000,2510898,0,83,72),P('Kasey Keller','KL',31,78,79,0,2614483,0,80,78),P('Chris Perry','DEF',28,79,83,14000,2205860,0,81,67),P('Dean Richards','DEF',27,78,82,30000,2670385,0,81,70),P('Tony Gardner','DEF',20,71,76,500,1000708,0,70,52),P('Alton Thelwell','DEF',20,69,80,0,909207,0,64,60),P('Gus Poyet','OS',33,84,86,15000,2381032,0,85,77),P('Stephen Carr','OS',24,83,83,5000,3003897,0,84,64),P('Darren Anderton','OS',29,81,85,25000,3813678,0,82,73),P('Christian Ziege','OS',29,80,86,40000,5936740,0,84,83),P('Goran Bunjevčević','OS',28,80,86,3000,3121290,0,79,72),P('Tim Sherwood','OS',32,79,82,15000,1540405,0,81,67),P('Teddy Sheringham','FV',35,82,85,36000,851497,0,81,73),P('Sergei Rebrov','FV',27,82,84,24000,8624821,0,86,83),P('Steffen Iversen','FV',24,79,84,25000,5970737,0,80,64),P('Les Ferdinand','FV',34,78,84,20000,1011949,0,81,70),P('Ben Thatcher','OS',25,78,80,8500,2327029,0,76,55),P('Willem Korsten','OS',26,78,78,8000,1939345,0,78,64)
        ]
      },
      {
        id: 'ENG_BLA', short: 'BLA', name: 'Blackburn Rovers', stadium: 'Ewood Park',
        reputation: 74, budget: 10, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#dc2626', '#111827'], pattern: 'half',
        players: [
          P('Brad Friedel','KL',30,76,79,20000,2351011,0,75,66),P('John Filan','KL',31,71,71,0,1117873,0,73,39),P('Henning Berg','DEF',31,80,80,17500,1926705,0,77,72),P('Craig Short','DEF',33,76,78,9000,748873,0,73,48),P('John Curtis','DEF',22,75,83,3000,1890983,0,73,63),P('Martin Taylor','DEF',21,69,80,0,1257684,0,70,55),P('Gordon Greer','DEF',18,59,59,100,121062,0,59,38),P('Michael Cole','DEF',17,52,76,0,209216,0,50,38),P('Tugay','OS',30,80,85,7600,3997733,0,80,78),P('David Dunn','OS',21,78,87,0,2501538,0,77,55),P('Alan Mahon','OS',23,77,77,0,2816469,0,67,48),P('Jason McAteer','OS',30,76,76,20000,1672632,0,78,67),P('Stig Inge Bjørnebye','OS',31,76,78,10000,1159470,0,72,67),P('Craig Hignett','OS',31,75,78,0,1608695,0,70,59),P('Matt Jansen','FV',23,77,83,15000,5086138,0,78,62),P('Marcus Bent','FV',23,76,83,10000,4685048,0,77,59),P('Damien Duff','FV',22,76,83,12500,5966354,0,79,68),P('Corrado Grabbi','FV',25,75,75,0,4126190,0,77,59)
        ]
      },
      {
        id: 'ENG_SOU', short: 'SOU', name: 'Southampton', stadium: 'St Mary\'s',
        reputation: 72, budget: 8, kit1: ['#dc2626', '#ffffff'], kit2: ['#facc15', '#1e3a8a'], pattern: 'stripe',
        players: [
          P('Paul Jones','KL',34,79,80,0,1758992,0,76,65),P('Neil Moss','KL',26,78,82,0,610485,0,62,57),P('Claus Lundekvam','DEF',28,77,80,0,2052850,0,74,68),P('Jason Dodd','DEF',30,74,75,2000,905309,0,72,59),P('Francis Benali','DEF',32,73,78,0,1063248,0,70,52),P('Garry Monk','DEF',22,69,74,0,73161,0,42,39),P('Chris Baird','DEF',19,60,60,0,35427,0,43,39),P('Richard Jones','DEF',15,59,59,0,121562,0,52,40),P('Dan Petrescu','OS',33,79,83,10000,1511441,0,78,77),P('Matthew Oakley','OS',23,79,79,0,2479107,0,71,57),P('Anders Svensson','OS',24,79,85,0,5083082,0,78,49),P('Wayne Bridge','OS',20,78,78,7500,1610856,0,79,48),P('Jo Tessem','OS',29,78,79,0,3352036,0,78,59),P('Mark Draper','OS',30,78,82,6000,2493270,0,73,64),P('Marian Pahars','FV',24,80,81,12500,4141217,0,80,71),P('Rory Delap','FV',25,78,78,0,4620690,0,80,71),P('Kevin Davies','FV',24,77,77,20000,2826920,0,70,63),P('James Beattie','FV',23,74,74,8000,3754385,0,77,57)
        ]
      },
      {
        id: 'ENG_MID', short: 'MID', name: 'Middlesbrough', stadium: 'Riverside',
        reputation: 73, budget: 11, kit1: ['#dc2626', '#ffffff'], kit2: ['#1e3a8a', '#ffffff'], pattern: 'plain',
        players: [
          P('Mark Schwarzer','KL',28,78,84,20000,2968153,0,78,66),P('Mark Crossley','KL',32,76,78,8000,1958450,0,75,51),P('Gareth Southgate','DEF',30,82,87,30000,3606527,0,85,79),P('Ugo Ehiogu','DEF',28,79,84,25000,2677837,0,81,72),P('Colin Cooper','DEF',34,76,79,15000,766236,0,78,55),P('Jason Gavin','DEF',21,76,78,10000,145704,0,55,48),P('Curtis Fleming','DEF',32,71,77,10000,236370,0,67,59),P('David Murphy','DEF',19,69,78,0,872857,0,68,38),P('Gianluca Festa','OS',32,80,82,18000,1543795,0,78,69),P('Paul Ince','OS',33,80,86,30000,2004264,0,82,80),P('Paul Okon','OS',29,78,82,25000,2059941,0,74,71),P('Mark Summerbell','OS',24,76,79,8000,1235746,0,74,51),P('Dean Gordon','OS',28,76,82,10000,2522484,0,72,55),P('Robbie Mustoe','OS',32,75,77,8000,1263782,0,70,66),P('Alen Bokšić','FV',31,81,85,64000,4823981,0,82,79),P('Hamilton Ricard','FV',27,77,80,15000,3507911,0,74,64),P('Szilárd Németh','FV',23,77,82,0,2380049,0,69,38),P('Jonathan Greening','FV',22,76,78,14000,3945803,0,79,53)
        ]
      },
      {
        id: 'ENG_FUL', short: 'FUL', name: 'Fulham', stadium: 'Craven Cottage',
        reputation: 72, budget: 13, kit1: ['#ffffff', '#111827'], kit2: ['#111827', '#ffffff'], pattern: 'plain',
        players: [
          P('Edwin van der Sar','KL',30,80,84,0,4648411,0,83,85),P('Maik Taylor','KL',29,78,82,1700,1586435,0,70,59),P('Alain Goma','DEF',28,75,80,4700,2158683,0,77,39),P('Chris Coleman','DEF',31,75,82,0,909173,0,68,39),P('Abdeslam Ouaddou','DEF',22,74,74,2000,1365627,0,70,51),P('Andy Melville','DEF',32,71,74,0,761421,0,74,59),P('Kit Symons','DEF',30,69,71,2500,430805,0,67,38),P('Zatyiah Knight','DEF',21,66,74,0,516818,0,64,38),P('John Collins','OS',33,80,83,27000,1692605,0,81,74),P('Steed Malbranque','OS',21,78,85,12000,2753926,0,78,74),P('Andrejs Stolcers','OS',27,78,78,0,3415806,0,79,54),P('Sylvain Legwinski','OS',27,78,82,0,1896779,0,79,72),P('Jon Harley','OS',21,77,80,5000,2965589,0,79,59),P('Lee Clark','OS',28,77,82,0,3134196,0,74,70),P('Steve Marlet','FV',27,82,83,40000,4531864,0,80,74),P('Louis Saha','FV',22,79,80,0,4943747,0,84,71),P('Luís Boa Morte','FV',23,78,78,4000,5069210,0,77,66),P('Barry Hayles','FV',29,75,78,2500,2194047,0,73,55)
        ]
      },
      {
        id: 'ENG_CHA', short: 'CHA', name: 'Charlton Athletic', stadium: 'The Valley',
        reputation: 69, budget: 6.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Dean Kiely','KL',30,79,80,3000,2681771,0,79,63),P('Ben Roberts','KL',26,74,76,0,733395,0,68,48),P('Radostin Kishishev','DEF',26,78,78,0,2072448,0,78,52),P('Richard Rufus','DEF',26,78,78,4400,2159915,0,79,52),P('Luke Young','DEF',21,77,77,0,1620416,0,79,47),P('Mark Fish','DEF',27,75,80,8000,862559,0,69,66),P('Jonathan Fortune','DEF',21,74,75,200,1362197,0,71,50),P('Danny Shittu','DEF',20,72,74,0,1061121,0,68,38),P('Mark Kinsella','OS',28,79,82,7000,3471431,0,79,57),P('Claus Jensen','OS',24,78,78,3600,3126687,0,70,38),P('Scott Parker','OS',20,78,78,5000,457297,0,64,50),P('Chris Powell','OS',31,77,79,2800,1415103,0,73,50),P('John Robinson','OS',29,74,78,2000,2478197,0,75,39),P('Gavin Peacock','OS',33,73,78,5500,314770,0,70,39),P('Jonatan Johansson','FV',25,78,82,9000,2838714,0,75,59),P('Graham Stuart','FV',30,78,78,0,1622497,0,70,55),P('Jason Euell','FV',24,76,76,10000,3931921,0,76,60),P('Shaun Bartlett','FV',28,75,79,0,3530484,0,74,64)
        ]
      },
      {
        id: 'ENG_EVE', short: 'EVE', name: 'Everton', stadium: 'Goodison Park',
        reputation: 73, budget: 8, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Thomas Myhre','KL',27,76,81,5000,927442,0,67,62),P('Paul Gerrard','KL',28,76,78,5500,1823594,0,77,59),P('David Weir','DEF',31,79,82,10000,2021992,0,78,62),P('Alan Stubbs','DEF',29,78,82,7500,2020449,0,77,55),P('Peter Clarke','DEF',19,74,85,0,997500,0,66,37),P('Sean O\'Hanlon','DEF',18,67,67,0,230893,0,55,37),P('George Pilkington','DEF',19,59,59,0,73000,0,48,37),P('Tom Kearney','DEF',19,53,53,0,73000,0,46,37),P('Abel Xavier','OS',28,81,85,0,2922837,0,77,76),P('Thomas Gravesen','OS',25,80,83,15000,4298833,0,80,72),P('Niclas Alexandersson','OS',29,79,80,0,3199274,0,77,70),P('Gary Naysmith','OS',22,78,83,3000,2976576,0,73,46),P('Scot Gemmill','OS',30,78,78,0,1848927,0,74,59),P('Steve Watson','OS',27,78,82,12000,2428493,0,79,66),P('Duncan Ferguson','FV',29,82,85,25000,3366026,0,80,71),P('Kevin Campbell','FV',31,80,82,34000,3383913,0,80,64),P('Tomasz Radzinski','FV',27,79,79,0,4080555,0,81,68),P('Joe Max Moore','FV',30,75,75,4800,1749885,0,72,64)
        ]
      },
      {
        id: 'ENG_BOL', short: 'BOL', name: 'Bolton Wanderers', stadium: 'Reebok Stadium',
        reputation: 67, budget: 6, kit1: ['#ffffff', '#1e3a8a'], kit2: ['#1e3a8a', '#facc15'], pattern: 'plain',
        players: [
          P('Jussi Jääskeläinen','KL',26,77,80,5000,2752194,0,79,53),P('Steve Banks','KL',29,69,77,1200,415640,0,58,39),P('Gudni Bergsson','DEF',35,78,80,8000,395606,0,79,64),P('Colin Hendry','DEF',35,78,84,12500,417685,0,79,72),P('Antony Barness','DEF',29,76,77,1200,1069561,0,74,48),P('Dean Holden','DEF',21,72,72,1500,752080,0,65,39),P('Mike Whitlow','DEF',33,71,74,1700,179583,0,66,39),P('Wayne Buchanan','DEF',19,62,62,0,86740,0,49,39),P('Per Frandsen','OS',31,80,82,3400,2342337,0,75,39),P('Ricardo Gardner','OS',22,78,84,4500,3678485,0,69,39),P('Simon Charlton','OS',29,77,77,0,685246,0,66,43),P('Bruno N\'Gotty','OS',30,74,82,25000,696173,0,78,70),P('Djibril Diawara','OS',26,74,83,6500,1459995,0,72,67),P('Gareth Farrelly','OS',25,72,76,5000,1202709,0,60,43),P('Henrik Pedersen','FV',26,78,82,5000,3567745,0,75,67),P('Akinori Nishizawa','FV',25,78,83,12000,2272688,0,72,72),P('Michael Ricketts','FV',22,77,85,2500,3863552,0,77,64),P('Bo Hansen','FV',29,77,83,5000,3345664,0,79,67)
        ]
      },
      {
        id: 'ENG_SUN', short: 'SUN', name: 'Sunderland', stadium: 'Stadium of Light',
        reputation: 70, budget: 7.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Thomas Sørensen','KL',25,81,81,0,3369244,0,82,77),P('Jürgen Macho','KL',23,76,76,3000,605978,0,69,37),P('Emerson Thome','DEF',29,82,82,20000,2335674,0,80,64),P('Jody Craddock','DEF',25,78,80,0,2086018,0,72,63),P('Stanislav Varga','DEF',28,77,77,0,1961188,0,78,53),P('George McCartney','DEF',20,75,75,0,735141,0,71,52),P('Ben Clark','DEF',20,67,75,0,197587,0,46,39),P('Baki Mercimek','DEF',18,66,76,0,671702,0,65,39),P('Stefan Schwarz','OS',32,80,83,12000,2486966,0,81,74),P('Michael Gray','OS',26,79,79,0,3333486,0,78,57),P('Gavin McCann','OS',23,79,84,10000,3424175,0,75,55),P('Nicolás Medina','OS',19,78,86,5000,1304128,0,66,59),P('Bernt Haas','OS',23,76,76,0,1116611,0,63,39),P('Tom Peeters','OS',22,74,80,0,1110089,0,70,62),P('Kevin Phillips','FV',27,84,85,30000,4694899,0,81,70),P('Niall Quinn','FV',34,79,84,13000,511225,0,74,69),P('Lilian Laslandes','FV',29,74,80,12000,3042211,0,78,72),P('Michael Reddy','FV',21,74,74,500,479791,0,59,43)
        ]
      },
      {
        id: 'ENG_IPS', short: 'IPS', name: 'Ipswich Town', stadium: 'Portman Road',
        reputation: 68, budget: 6, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Matteo Sereni','KL',26,80,86,0,2911352,0,83,67),P('Andy Marshall','KL',26,78,85,8000,2134040,0,72,48),P('Titus Bramble','DEF',20,79,79,6000,1614745,0,75,64),P('Hermann Hreidarsson','DEF',26,79,82,8000,2608076,0,76,62),P('John McGreal','DEF',29,79,80,3000,1768840,0,72,48),P('Chris Makin','DEF',28,77,80,8000,2147871,0,77,55),P('Fabian Wilnis','DEF',30,76,78,5000,1662306,0,77,52),P('Wayne Brown','DEF',23,76,78,1800,487933,0,59,37),P('Matthew Holland','OS',27,82,85,10000,4558109,0,81,70),P('Jermaine Wright','OS',25,79,83,5000,3027811,0,74,55),P('Jamie Clapham','OS',25,78,80,4500,2751112,0,74,50),P('Jim Magilton','OS',32,78,78,7000,1753219,0,74,66),P('Gary Croft','OS',27,75,77,4000,1883665,0,68,39),P('Nabil Abidallah','OS',18,75,76,1500,761607,0,63,40),P('Marcus Stewart','FV',28,82,84,9000,3992050,0,80,64),P('Finidi','FV',30,80,83,14000,6929810,0,82,82),P('Martijn Reuser','FV',26,80,84,13000,4425725,0,77,64),P('Alun Armstrong','FV',26,79,83,8000,2820395,0,68,55)
        ]
      },
      {
        id: 'ENG_DER', short: 'DER', name: 'Derby County', stadium: 'Pride Park',
        reputation: 65, budget: 5, kit1: ['#ffffff', '#111827'], kit2: ['#111827', '#ffffff'], pattern: 'plain',
        players: [
          P('Mart Poom','KL',29,81,84,0,3185775,0,81,72),P('Andy Oakes','KL',24,68,78,350,593014,0,62,50),P('Horacio Angel Carbonari','DEF',27,79,83,0,2123747,0,74,67),P('Danny Higginbotham','DEF',22,75,76,0,687068,0,66,48),P('Chris Riggott','DEF',20,75,82,200,1257769,0,72,68),P('Bjørn Otto Bragstad','DEF',30,72,78,0,289919,0,61,55),P('Con Blatsis','DEF',24,71,75,0,1333918,0,72,39),P('Steve Elliott','DEF',22,71,76,0,1526132,0,73,50),P('Craig Burley','OS',29,79,79,0,3402930,0,80,66),P('Stefano Eranio','OS',34,77,81,0,1146440,0,80,67),P('Simo Valakari','OS',28,77,77,1200,2382421,0,75,64),P('Brian O\'Neil','OS',28,77,78,0,460933,0,59,67),P('Seth Johnson','OS',22,75,75,3000,2245705,0,77,66),P('Darryl Powell','OS',29,74,77,0,2093341,0,72,62),P('Branko Strupar','FV',31,78,84,0,3070865,0,79,69),P('Georgi Kinkladze','FV',28,78,83,0,2585219,0,74,74),P('Malcolm Christie','FV',22,78,78,0,3948166,0,75,63),P('Fabrizio Ravanelli','FV',32,76,79,0,2584336,0,81,79)
        ]
      },
      {
        id: 'ENG_LEI', short: 'LEI', name: 'Leicester City', stadium: 'Filbert Street',
        reputation: 65, budget: 5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#facc15', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Tim Flowers','KL',34,81,84,0,2102862,0,80,67),P('Ian Walker','KL',29,79,85,10000,2796861,0,77,57),P('Matt Elliott','DEF',32,79,83,12000,1978387,0,81,64),P('Gary Rowett','DEF',27,78,78,0,1562048,0,68,52),P('Frank Sinclair','DEF',29,76,76,6000,1517253,0,72,68),P('Gerry Taggart','DEF',30,75,80,0,1195329,0,72,52),P('Matt Heath','DEF',19,72,84,0,1152355,0,70,38),P('Michael Savage','DEF',19,47,52,0,33940,0,50,38),P('Muzzy Izzet','OS',26,80,83,10000,3728275,0,74,72),P('Dennis Wise','OS',34,78,85,22500,1720087,0,83,70),P('Robbie Savage','OS',26,78,79,10000,2527437,0,72,63),P('Andy Impey','OS',29,77,78,8000,1031448,0,73,63),P('Matthew Jones','OS',20,76,78,11000,2247280,0,72,57),P('Damien Delaney','OS',19,76,76,0,1631484,0,72,37),P('Dean Sturridge','FV',27,78,81,0,3815999,0,75,65),P('Darren Eadie','FV',26,77,77,5000,3168518,0,74,57),P('James Scowcroft','FV',25,77,80,8000,2796546,0,72,57),P('Arnar Gunnlaugsson','FV',28,77,77,8000,1253531,0,72,50)
        ]
      }
    ]
  });
})(window.FGM);

