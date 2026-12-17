(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

  FGM.Registry.registerLeague({
    id: 'ENG_2', countryId: 'ENG', tier: 2,
    name: { tr: 'İngiltere 1. Lig (First Division)', en: 'Football League First Division' },
    reputation: 69, promotionCount: 3, relegationCount: 3,
    clubs: [
      {
        id: 'ENG_MCI', short: 'MCI', name: 'Manchester City', stadium: 'Maine Road',
        reputation: 74, budget: 12, kit1: ['#38bdf8', '#ffffff'], kit2: ['#111827', '#dc2626'], pattern: 'plain',
        players: [
          P('Nicky Weaver','KL',22,76,82,10000,996844,0,75,52),P('Carlo Nash','KL',27,75,78,4000,1062301,0,74,37),P('Steve Howey','DEF',29,77,81,20000,1405655,0,80,66),P('Richard Dunne','DEF',21,76,81,6500,1520567,0,75,66),P('Andy Morrison','DEF',30,75,76,0,354248,0,70,43),P('Paul Ritchie','DEF',25,74,79,6500,1373510,0,73,64),P('Richard Edghill','DEF',26,68,73,2500,605522,0,67,48),P('Tyrone Mears','DEF',18,47,59,0,26816,0,49,38),P('Eyal Berkovic','OS',29,80,84,20000,1750486,0,81,72),P('Stuart Pearce','OS',39,75,82,0,48000,0,76,67),P('Alf Inge Haaland','OS',28,75,79,15000,1649523,0,77,65),P('Danny Tiatto','OS',28,75,79,5500,1789659,0,74,64),P('Simon Colosimo','OS',22,74,74,0,619472,0,66,62),P('Nicky Summerbee','OS',29,74,76,14000,1338575,0,74,63),P('Paulo Wanchope','FV',25,78,82,20000,3731708,0,81,78),P('Shaun Goater','FV',31,77,79,3500,872735,0,78,50),P('Darren Huckerby','FV',25,75,79,12000,2887251,0,79,66),P('Alioune Touré','FV',22,75,79,1500,1528130,0,76,66)
        ]
      },
      {
        id: 'ENG_WBA', short: 'WBA', name: 'West Bromwich', stadium: 'The Hawthorns',
        reputation: 70, budget: 6, kit1: ['#1e3a8a', '#ffffff'], kit2: ['#facc15', '#16a34a'], pattern: 'stripe',
        players: [
          P('Russell Hoult','KL',28,69,77,5000,342764,0,59,55),P('Brian Jensen','KL',26,67,76,2500,454266,0,62,59),P('Phil Gilchrist','DEF',27,73,77,5500,569161,0,64,40),P('Darren Moore','DEF',27,72,78,7000,598495,0,70,50),P('Larus Sigurdsson','DEF',28,70,76,3800,855409,0,72,59),P('Warren Cummings','DEF',20,68,72,1000,613381,0,62,37),P('Tony Butler','DEF',28,67,71,3000,190432,0,64,37),P('Neil Clement','OS',22,78,78,2000,1324542,0,72,54),P('Ruel Fox','OS',33,75,77,5000,683775,0,75,64),P('Derek McInnes','OS',30,74,77,5500,1216615,0,71,50),P('Andy Johnson','OS',27,74,79,4500,721895,0,63,55),P('Michael Appleton','OS',25,73,80,6000,870207,0,63,37),P('Jordão','OS',29,71,76,4200,633318,0,67,52),P('Jason Roberts','FV',23,77,83,6000,2246315,0,71,52),P('Bob Taylor','FV',34,72,76,4500,209188,0,68,48),P('Scott Dobie','FV',22,68,78,3000,579094,0,61,45),P('Daniele Dichio','FV',26,67,76,0,2858440,0,70,62),P('James Chambers','OS',20,70,70,800,455130,0,66,42)
        ]
      },
      {
        id: 'ENG_WOL', short: 'WOL', name: 'Wolverhampton', stadium: 'Molineux',
        reputation: 71, budget: 8, kit1: ['#f59e0b', '#111827'], kit2: ['#111827', '#f59e0b'], pattern: 'plain',
        players: [
          P('Michael Oakes','KL',27,76,86,3000,1340667,0,74,57),P('Marlon Beresford','KL',31,74,76,5000,776302,0,71,58),P('Ludovic Pollet','DEF',31,76,76,6000,368511,0,73,50),P('Joleon Lescott','DEF',18,75,79,1500,559322,0,70,50),P('Kevin Muscat','DEF',27,74,74,0,657108,0,69,51),P('Paul Butler','DEF',28,72,76,0,1008148,0,74,51),P('Ryan Green','DEF',20,67,68,0,146757,0,54,40),P('Neil Ecclestone','DEF',19,49,69,0,21663,0,37,38),P('Colin Cameron','OS',28,80,85,6000,2402225,0,80,67),P('Mark Kennedy','OS',25,77,78,8500,2028344,0,76,66),P('Alex Rae','OS',31,75,79,0,1408400,0,74,65),P('Lee Naylor','OS',21,75,80,0,988437,0,74,54),P('Andy Sinton','OS',35,75,75,4000,92002,0,75,64),P('Shaun Newton','OS',25,74,77,2200,1795904,0,74,51),P('Temuri Ketsbaia','FV',33,77,80,8000,760529,0,78,63),P('Cédric Roussel','FV',23,75,79,0,1846306,0,75,59),P('Kenny Miller','FV',21,75,82,5000,2779333,0,74,46),P('Michael Branch','FV',22,74,74,4000,542900,0,64,52)
        ]
      },
      {
        id: 'ENG_MIL', short: 'MIL', name: 'Millwall', stadium: 'The Den',
        reputation: 67, budget: 4.5, kit1: ['#1e3a8a', '#ffffff'], kit2: ['#ffffff', '#1e3a8a'], pattern: 'plain',
        players: [
          P('Tony Warner','KL',27,72,75,1500,96140,0,48,37),P('Willy Guéret','KL',27,69,74,1000,395197,0,62,37),P('Stuart Nethercott','DEF',28,74,75,2000,499851,0,68,45),P('Joe Dolan','DEF',21,72,79,1000,622901,0,68,37),P('David Tuttle','DEF',29,70,73,3000,354135,0,66,52),P('Matthew Rees','DEF',18,58,58,300,45500,0,50,38),P('Paul Robinson','DEF',19,46,48,200,31012,0,50,39),P('Danny Steele','DEF',17,46,50,0,31012,0,50,39),P('Matt Lawrence','OS',27,75,79,2500,879364,0,66,41),P('Tim Cahill','OS',21,74,85,650,1427095,0,72,43),P('Sean Dyche','OS',30,74,75,1200,517126,0,62,43),P('Marc Bircham','OS',23,72,79,600,1134662,0,64,37),P('Robbie Ryan','OS',24,69,69,600,409090,0,64,52),P('Ronnie Bull','OS',19,66,66,400,42657,0,46,37),P('Paul Ifill','FV',21,75,80,2500,565651,0,54,48),P('Giovanni Savarese','FV',30,75,78,0,1520481,0,78,64),P('Neil Harris','FV',23,75,80,5000,3012030,0,73,48),P('Steve Claridge','FV',35,74,78,3000,104738,0,64,49)
        ]
      },
      {
        id: 'ENG_BIR', short: 'BIR', name: 'Birmingham City', stadium: 'St Andrew\'s',
        reputation: 70, budget: 7, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Alan Kelly','KL',32,75,80,5000,1832687,0,79,71),P('Ian Bennett','KL',29,73,83,0,608881,0,70,48),P('David Burrows','DEF',32,74,78,5000,529120,0,71,62),P('Michael Johnson','DEF',28,71,80,0,986588,0,70,50),P('David Holdsworth','DEF',32,71,79,0,686687,0,72,52),P('Joey Hutchinson','DEF',19,70,72,0,208056,0,62,37),P('Jerry Gill','DEF',30,67,75,0,331025,0,68,51),P('Alan Hidler','DEF',19,47,56,0,56756,0,50,38),P('Bryan Hughes','OS',25,77,80,0,2204775,0,74,40),P('Jon McCarthy','OS',30,76,78,0,1436719,0,74,66),P('Nicky Eaden','OS',28,75,75,0,506910,0,67,43),P('Danny Sonner','OS',29,74,78,0,405579,0,63,50),P('Curtis Woodhouse','OS',21,74,74,0,1381548,0,77,68),P('Martin Grainger','OS',28,74,79,0,1308726,0,74,43),P('Darren Purse','FV',24,75,81,0,2699413,0,76,48),P('Dele Adebola','FV',26,75,87,0,2704944,0,74,61),P('Stan Lazaridis','FV',28,75,75,2400,2141200,0,77,69),P('Marcelo','FV',31,74,75,15000,610196,0,72,64)
        ]
      },
      {
        id: 'ENG_NOR', short: 'NOR', name: 'Norwich City', stadium: 'Carrow Road',
        reputation: 68, budget: 4.5, kit1: ['#facc15', '#16a34a'], kit2: ['#16a34a', '#facc15'], pattern: 'plain',
        players: [
          P('Paul Crichton','KL',32,69,77,650,630722,0,69,38),P('Robert Green','KL',21,68,75,0,54215,0,50,45),P('Matt Jackson','DEF',29,74,77,0,593909,0,68,46),P('Craig Fleming','DEF',29,72,75,0,312423,0,66,43),P('Malky Mackay','DEF',29,69,74,0,348102,0,72,46),P('Brian McGovern','DEF',21,68,74,0,457737,0,66,43),P('Adam Drury','DEF',22,67,87,650,793506,0,70,40),P('Greg Crane','DEF',16,50,69,0,40500,0,37,37),P('Gary Holt','OS',28,75,80,0,1277405,0,77,42),P('Philip Mulryne','OS',23,75,75,0,493853,0,66,56),P('Neil Emblen','OS',30,74,78,0,689885,0,68,48),P('Steen Nedergaard','OS',31,73,77,0,338319,0,67,52),P('Clint Easton','OS',23,71,71,1500,493807,0,62,48),P('Daryl Sutch','OS',29,69,71,0,600827,0,69,46),P('Iwan Roberts','FV',33,75,78,5000,219702,0,72,52),P('Marc Libbra','FV',28,73,77,2500,1343897,0,75,52),P('Alex Notman','FV',21,72,78,3000,772549,0,63,43),P('Zema Abbey','FV',24,71,77,0,1915215,0,75,51)
        ]
      },
      {
        id: 'ENG_BUR', short: 'BUR', name: 'Burnley', stadium: 'Turf Moor',
        reputation: 67, budget: 4, kit1: ['#7f1d1d', '#38bdf8'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Nikos Michopoulos','KL',31,70,78,0,991337,0,72,59),P('Luigi Cennamo','KL',21,67,71,0,66776,0,62,50),P('Steve Davis','DEF',32,72,79,0,610132,0,71,52),P('Athur Gnohéré','DEF',22,71,76,600,819677,0,71,50),P('Mitchell Thomas','DEF',36,66,75,0,29383,0,67,39),P('John Williamson','DEF',20,55,68,0,43000,0,43,38),P('Lee Briscoe','OS',25,74,76,0,1006668,0,71,60),P('Alan Moore','OS',26,73,78,0,1228098,0,70,59),P('Ian Cox','OS',30,71,76,800,278629,0,61,39),P('Mark McGregor','OS',24,71,76,1800,641549,0,64,42),P('Paul Weller','OS',26,70,78,0,1095899,0,71,39),P('Dean West','OS',28,69,70,0,663839,0,70,38),P('Bradley Maylett','FV',20,71,71,0,451917,0,59,39),P('John Mullin','FV',25,71,76,2500,549617,0,66,37),P('Glen Little','FV',25,71,77,0,1081504,0,72,39),P('Ian Moore','FV',24,71,71,4200,1679818,0,72,40),P('Paul Cook','OS',34,69,73,3000,183040,0,63,37),P('Gareth Taylor','FV',28,69,71,4000,1024362,0,70,38)
        ]
      },
      {
        id: 'ENG_PNE', short: 'PNE', name: 'Preston North End', stadium: 'Deepdale',
        reputation: 67, budget: 4, kit1: ['#ffffff', '#1e3a8a'], kit2: ['#1e3a8a', '#ffffff'], pattern: 'plain',
        players: [
          P('Tepi','KL',27,71,82,0,1004160,0,71,39),P('David Lucas','KL',23,69,78,0,106017,0,60,37),P('Chris Lucketti','DEF',29,71,75,6000,746428,0,72,39),P('Michael Jackson','DEF',27,68,71,0,139754,0,58,37),P('Colin Murdock','DEF',25,67,70,0,447021,0,63,37),P('Ryan Kidd','DEF',29,66,70,0,153981,0,53,39),P('Ricky Mercer','DEF',17,48,59,0,40500,0,37,38),P('Tony Hallam','DEF',18,46,49,0,40500,0,37,37),P('Sean Gregan','OS',27,77,82,0,999704,0,70,50),P('Graham Alexander','OS',29,74,77,0,320406,0,62,37),P('Paul McKenna','OS',23,71,78,0,395023,0,56,38),P('Rob Edwards','OS',28,69,71,0,418534,0,62,46),P('Iain Anderson','OS',23,69,78,0,315530,0,58,54),P('Michael Keane','OS',18,67,72,0,391772,0,63,39),P('Kevin Gallacher','FV',34,77,80,0,378745,0,75,62),P('David Healy','FV',21,75,75,0,1478671,0,70,55),P('Jonathan Macken','FV',23,75,82,0,2168024,0,73,48),P('Richard Cresswell','FV',23,69,78,0,1391331,0,67,50)
        ]
      },
      {
        id: 'ENG_WIM', short: 'WIM', name: 'Wimbledon', stadium: 'Selhurst Park',
        reputation: 67, budget: 4.2, kit1: ['#1d4ed8', '#facc15'], kit2: ['#facc15', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Kelvin Davis','KL',24,73,77,2000,582716,0,67,37),P('Ian Feuer','KL',30,69,73,2300,1253633,0,74,72),P('Kenny Cunningham','DEF',30,78,82,9000,1083799,0,77,67),P('Mark Williams','DEF',30,74,77,2500,913203,0,70,42),P('Darren Holloway','DEF',23,69,74,3000,627673,0,72,38),P('Chris Willmott','DEF',23,68,73,500,77708,0,45,39),P('Rob Gier','DEF',21,66,73,500,301087,0,63,38),P('Dean Blackwell','DEF',31,66,76,5000,696514,0,74,59),P('Trond Andersen','OS',26,77,80,7500,1578176,0,72,64),P('Gareth Ainsworth','OS',28,77,78,2500,1390568,0,73,52),P('Damien Francis','OS',22,75,75,3000,1378389,0,73,50),P('Neal Ardley','OS',28,74,76,8500,597644,0,75,61),P('Jermaine Darlington','OS',27,73,77,3500,1481172,0,71,52),P('Andy Roberts','OS',27,70,73,3000,434099,0,67,63),P('David Connolly','FV',24,79,82,18000,2415927,0,74,50),P('Michael Hughes','FV',29,76,76,9000,2052377,0,74,74),P('Neil Shipperley','FV',26,73,75,0,1666193,0,73,43),P('David Nielsen','FV',24,73,77,4000,2448186,0,77,52)
        ]
      },
      {
        id: 'ENG_CRY', short: 'CRY', name: 'Crystal Palace', stadium: 'Selhurst Park',
        reputation: 68, budget: 5, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Matt Clarke','KL',27,74,79,5500,876290,0,70,59),P('Alexandrs Kolinko','KL',26,69,69,0,660797,0,70,59),P('Gregg Berhalter','DEF',27,77,77,0,890940,0,72,59),P('Steve Vickers','DEF',33,77,78,15000,324133,0,70,60),P('Tony Popovic','DEF',28,76,78,0,971878,0,73,70),P('Dean Austin','DEF',31,68,71,5000,155180,0,62,43),P('Andrew Frampton','DEF',21,66,73,250,188159,0,60,42),P('Jonathon Boardman','DEF',20,64,72,100,67178,0,55,43),P('Jamie Pollock','OS',27,76,78,0,1201292,0,70,52),P('David Hopkin','OS',30,74,82,6000,1107923,0,70,55),P('Aki Riihilahti','OS',24,72,77,0,1986016,0,77,54),P('Jamie Smith','OS',26,69,72,6000,311940,0,67,52),P('Simon Rodger','OS',29,69,73,6000,660540,0,69,52),P('Wayne Carlisle','OS',21,69,75,200,247564,0,62,43),P('Clinton Morrison','FV',22,74,74,1000,1935524,0,72,52),P('Andrejs Rubins','FV',22,73,78,0,1261213,0,66,52),P('Fan Zhiyi','FV',31,73,75,8000,822707,0,70,63),P('Dougie Freedman','FV',27,72,72,3500,1338104,0,71,37)
        ]
      },
      {
        id: 'ENG_COV', short: 'COV', name: 'Coventry City', stadium: 'Highfield Road',
        reputation: 69, budget: 5.5, kit1: ['#38bdf8', '#ffffff'], kit2: ['#1e3a8a', '#facc15'], pattern: 'stripe',
        players: [
          P('Magnus Hedman','KL',28,80,82,12000,2403691,0,79,76),P('Andy Goram','KL',37,77,85,3500,330655,0,73,67),P('Gary Breen','DEF',27,76,78,8000,1260916,0,78,48),P('Muhamed Konjic','DEF',31,72,76,7500,502766,0,74,67),P('Richard Shaw','DEF',32,72,74,7500,244088,0,70,59),P('Callum Davenport','DEF',18,66,72,1500,366604,0,67,48),P('Richard Spong','DEF',17,61,63,250,54164,0,50,43),P('Roland Nilsson','OS',37,75,81,6000,71304,0,77,63),P('Barry Quinn','OS',22,74,76,5000,1366126,0,67,50),P('John Eustace','OS',21,74,78,2500,432902,0,63,37),P('Tomas Antonelius','OS',28,74,76,0,1068538,0,77,72),P('David Thompson','OS',23,74,75,6000,1719750,0,72,59),P('Youssef Chippo','OS',28,73,76,9000,1313741,0,74,62),P('Lee Hughes','FV',25,78,83,15000,3247513,0,79,65),P('Keith O\'Neill','FV',25,76,78,18000,2133259,0,74,45),P('Julian Joachim','FV',26,75,77,12000,1987454,0,71,52),P('Youssef Safri','FV',27,73,73,0,975146,0,64,39),P('Paul Telfer','OS',29,73,75,5000,1408771,0,77,59)
        ]
      },
      {
        id: 'ENG_GIL', short: 'GIL', name: 'Gillingham', stadium: 'Priestfield',
        reputation: 64, budget: 3, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Vince Bartram','KL',32,75,78,0,655820,0,68,46),P('Jason Brown','KL',19,66,79,0,249071,0,62,48),P('Barry Ashby','DEF',28,72,75,0,74968,0,54,40),P('Guy Butters','DEF',31,70,71,0,274825,0,64,40),P('Mark Patterson','DEF',32,70,72,0,268121,0,61,40),P('Richard Rose','DEF',18,64,78,800,253617,0,59,39),P('Ben White','DEF',19,47,60,0,40500,0,37,39),P('Chris Hope','OS',28,74,79,1200,590913,0,64,52),P('Paul Smith','OS',29,74,78,0,450370,0,62,40),P('Ade Pennock','OS',30,73,75,0,262159,0,59,40),P('Ty Gooden','OS',28,72,75,0,147600,0,56,37),P('Andy Hessenthaler','OS',35,72,72,0,64213,0,59,40),P('Marcus Browning','OS',30,72,74,0,115051,0,50,43),P('Marlon King','FV',21,76,76,0,982082,0,69,39),P('Paul Shaw','FV',27,72,78,3500,877593,0,67,45),P('Iffy Onuora','FV',33,72,72,0,418710,0,73,38),P('Guy Ipoua','FV',25,70,73,1000,266255,0,55,40),P('Nyron Nosworthy','OS',20,70,75,0,61327,0,44,38)
        ]
      },
      {
        id: 'ENG_SHU', short: 'SHU', name: 'Sheffield United', stadium: 'Bramall Lane',
        reputation: 67, budget: 4.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Wilko de Vogt','KL',25,75,77,0,1110719,0,74,51),P('Simon Tracey','KL',33,74,79,0,644075,0,72,50),P('Shaun Murphy','DEF',30,74,77,1850,629127,0,72,66),P('Robert Page','DEF',26,74,76,3500,1207892,0,72,55),P('Keith Curle','DEF',37,71,71,0,56758,0,74,59),P('Lee Sandford','DEF',33,69,74,0,295517,0,70,48),P('Davy Gysbrechts','DEF',28,69,74,0,259349,0,67,51),P('Benoît Croissant','DEF',20,68,68,0,137099,0,62,38),P('Michael Brown','OS',24,74,78,0,1744533,0,72,50),P('Bobby Ford','OS',26,74,74,0,1110809,0,71,37),P('Rob Kozluk','OS',23,71,71,0,809996,0,68,48),P('Terry Phelan','OS',34,70,75,4000,23202,0,62,54),P('Adam Burley','OS',20,69,69,0,69712,0,48,37),P('Nick Montgomery','OS',19,69,69,0,201305,0,60,39),P('Peter Ndlovu','FV',28,75,82,0,1603353,0,74,67),P('Paul Devlin','FV',29,74,77,0,2092988,0,77,50),P('Paul Peschisolido','FV',30,71,78,2300,1201643,0,72,52),P('Carl Asaba','FV',28,71,78,0,1524316,0,72,50)
        ]
      },
      {
        id: 'ENG_WAT', short: 'WAT', name: 'Watford', stadium: 'Vicarage Road',
        reputation: 67, budget: 5, kit1: ['#facc15', '#dc2626'], kit2: ['#111827', '#facc15'], pattern: 'plain',
        players: [
          P('Espen Baardsen','KL',23,76,80,1500,507813,0,67,60),P('Alec Chamberlain','KL',37,73,76,3000,392551,0,71,54),P('Ramon Vega','DEF',30,78,78,15000,1231881,0,78,67),P('Filippo Galli','DEF',38,78,83,0,87638,0,81,68),P('Pierre Issa','DEF',25,75,78,0,862222,0,75,72),P('Darren Ward','DEF',22,74,80,1000,288232,0,70,43),P('Patrick Blondeau','DEF',33,73,80,0,729424,0,76,52),P('Neil Cox','DEF',29,72,79,0,563142,0,70,52),P('Stephen Glass','OS',25,78,78,8000,2215094,0,79,55),P('Stephen Hughes','OS',24,78,84,10000,2255465,0,75,67),P('Allan Nielsen','OS',30,77,80,5000,1571006,0,80,67),P('Micah Hyde','OS',26,76,80,3000,760783,0,72,43),P('Paolo Vernazza','OS',21,76,82,0,851778,0,72,54),P('Paul Robinson','OS',22,75,80,2500,904245,0,70,48),P('Tommy Smith','FV',21,77,86,1000,1988318,0,70,43),P('Nordin Wooter','FV',24,76,79,4000,1106836,0,71,66),P('Marcus Gayle','FV',30,76,79,8500,1400060,0,73,67),P('Heidar Helguson','FV',23,75,80,0,2461027,0,73,55)
        ]
      },
      {
        id: 'ENG_BRA', short: 'BRA', name: 'Bradford City', stadium: 'Valley Parade',
        reputation: 66, budget: 4.2, kit1: ['#7f1d1d', '#f59e0b'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'stripe',
        players: [
          P('Aidan Davison','KL',33,73,76,5000,798139,0,70,40),P('Gary Walsh','KL',33,73,79,7000,760802,0,71,62),P('David Wetherall','DEF',30,76,78,12000,1063419,0,73,55),P('Robert Molenaar','DEF',32,75,80,14000,660786,0,76,66),P('Lewis Emanuel','DEF',17,70,70,1000,577152,0,70,37),P('Mark Bower','DEF',21,64,74,1750,155114,0,57,37),P('Robert Morgan','DEF',18,60,67,150,22864,0,43,37),P('Peter Atherton','OS',31,75,78,15000,1030722,0,72,55),P('Gunnar Halle','OS',35,75,77,9000,120279,0,76,71),P('Gareth Whalley','OS',27,74,78,5000,816149,0,74,62),P('Lee Makel','OS',28,74,75,0,988098,0,75,46),P('Stuart McCall','OS',37,73,79,5000,45500,0,70,52),P('Andy Myers','OS',27,73,78,3500,911219,0,74,59),P('Benito Carbone','FV',29,80,83,35000,3009551,0,82,71),P('Eoin Jess','FV',30,74,77,5000,1766587,0,75,52),P('Ashley Ward','FV',30,74,76,5000,1565578,0,72,50),P('Robbie Blake','FV',25,73,77,4000,1289014,0,72,52),P('Jamie Lawrence','OS',31,72,75,3000,452730,0,66,50)
        ]
      },
      {
        id: 'ENG_NFO', short: 'NFO', name: 'Nottingham Forest', stadium: 'City Ground',
        reputation: 68, budget: 4, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Darren Ward','KL',27,74,79,0,1612339,0,77,59),P('Barry Roche','KL',19,68,70,0,44844,0,48,48),P('Jon Olav Hjelde','DEF',28,73,78,0,668166,0,69,38),P('Tony Vaughan','DEF',25,72,76,0,403530,0,69,50),P('Christopher Doig','DEF',20,72,75,0,86287,0,48,39),P('Christian Edwards','DEF',25,69,72,0,518506,0,64,38),P('Kevin Dawson','DEF',20,68,73,0,456098,0,67,37),P('Niall Hudson','DEF',19,48,56,0,28776,0,37,37),P('David Prutton','OS',19,77,79,2000,894990,0,72,43),P('Chris Bart-Williams','OS',27,76,82,0,691299,0,73,70),P('Alan Rogers','OS',24,76,76,2500,1298963,0,70,39),P('Riccy Scimeca','OS',26,75,78,2500,1023972,0,72,59),P('Gareth Williams','OS',19,71,71,300,480570,0,62,38),P('Jermaine Jenas','OS',18,70,74,0,290334,0,57,39),P('David Johnson','FV',24,75,80,7500,2299431,0,75,55),P('Stern John','FV',24,73,79,4000,1741738,0,71,50),P('Jack Lester','FV',25,72,75,0,655737,0,63,43),P('Andy Reid','FV',18,72,77,0,537287,0,57,37)
        ]
      },
      {
        id: 'ENG_POR', short: 'POR', name: 'Portsmouth', stadium: 'Fratton Park',
        reputation: 67, budget: 5.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Dave Beasant','KL',42,68,79,1500,43000,0,68,48),P('Andy Petterson','KL',31,60,64,1100,59764,0,47,37),P('Scott Hiley','DEF',32,74,78,0,407917,0,67,38),P('Linvoy Primus','DEF',27,70,77,0,574779,0,66,37),P('Jamie Vincent','DEF',26,67,73,4000,861719,0,77,43),P('Carl Tiler','DEF',31,63,70,0,222550,0,67,40),P('David Waterman','DEF',24,63,67,0,26584,0,42,39),P('Ben Griffiths','DEF',17,51,71,0,45370,0,37,37),P('Robert Prosinečki','OS',32,79,86,0,2045014,0,80,79),P('Shaun Derry','OS',23,75,75,0,393789,0,59,43),P('Ceri Hughes','OS',30,72,77,7500,1137388,0,71,63),P('Alessandro Zamperini','OS',18,71,71,0,277203,0,62,39),P('Garry Brady','OS',24,71,75,0,533983,0,70,39),P('Michael Panapoulous','OS',24,70,71,0,621379,0,67,37),P('Peter Crouch','FV',20,74,74,5000,1529785,0,74,64),P('Mark Burchill','FV',20,74,80,5000,3128046,0,79,59),P('Uliano Courville','FV',22,73,76,0,862843,0,62,59),P('Lee Bradbury','FV',26,69,71,6000,898683,0,70,40)
        ]
      },
      {
        id: 'ENG_WAL', short: 'WAL', name: 'Walsall', stadium: 'Bescot Stadium',
        reputation: 62, budget: 2.4, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Lee Harper','KL',29,73,77,4000,1146580,0,77,59),P('Jimmy Walker','KL',27,73,77,1000,1025035,0,72,37),P('Matthew Carbon','DEF',26,71,78,4000,655257,0,66,62),P('Ian Roper','DEF',24,69,78,600,75144,0,41,39),P('Andy Tillson','DEF',35,62,62,1400,50841,0,63,41),P('Tony Barras','DEF',30,59,72,650,282967,0,59,42),P('Ian Brightwell','OS',33,72,74,2000,195149,0,62,48),P('Dean Keates','OS',23,72,76,800,370988,0,63,39),P('Mamadou Bagayoko','OS',22,72,76,2500,920734,0,70,38),P('Frédéric Biancalani','OS',26,71,75,2000,539227,0,62,59),P('Zigor Aranalde','OS',28,71,76,0,1062140,0,73,64),P('Fitzroy Simpson','OS',31,70,74,2500,515275,0,71,50),P('Jorge Leitão','FV',27,74,79,2000,1793047,0,72,37),P('Darren Byfield','FV',24,74,80,800,945391,0,66,54),P('Don Goodman','FV',35,71,78,2000,119456,0,75,43),P('Pedro Miguel Matias','FV',27,70,78,600,1381364,0,71,39),P('Jason Bent','OS',24,70,74,0,1154855,0,66,64),P('Darren Wrack','FV',25,68,77,800,302034,0,59,39)
        ]
      },
      {
        id: 'ENG_GRI', short: 'GRI', name: 'Grimsby Town', stadium: 'Blundell Park',
        reputation: 61, budget: 2.2, kit1: ['#111827', '#ffffff'], kit2: ['#dc2626', '#ffffff'], pattern: 'stripe',
        players: [
          P('Danny Coyne','KL',27,76,80,2550,1387574,0,71,46),P('Morgan Cranley','KL',18,62,62,0,36764,0,48,39),P('Marlon Broomes','DEF',23,71,76,0,681064,0,73,59),P('John McDermott','DEF',32,71,74,2500,386696,0,74,43),P('Richard Smith','DEF',30,70,74,0,381636,0,67,43),P('Tony Gallimore','DEF',29,67,75,3000,468180,0,70,40),P('Paul Raven','DEF',30,65,68,2200,305329,0,67,42),P('Simon Ford','DEF',20,64,71,0,109094,0,60,39),P('Alan Pouton','OS',24,75,75,2000,1110944,0,67,43),P('Stuart Campbell','OS',23,74,78,2000,1137054,0,70,48),P('Menno Willems','OS',23,73,77,0,918518,0,67,38),P('Paul Groves','OS',35,72,73,3250,240645,0,77,43),P('Danny Butterfield','OS',21,71,76,1200,460579,0,71,43),P('Wayne Burnett','OS',29,69,76,2000,692986,0,64,40),P('Phil Jevons','FV',21,75,79,3000,679936,0,59,40),P('Steve Livingstone','FV',31,71,71,3000,790434,0,70,40),P('Bradley Allen','FV',29,71,75,2000,1198599,0,70,41),P('Chris Thompson','FV',18,71,77,0,357460,0,62,43)
        ]
      },
      {
        id: 'ENG_SHW', short: 'SHW', name: 'Sheffield Wednesday', stadium: 'Hillsborough',
        reputation: 66, budget: 4, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#facc15', '#111827'], pattern: 'stripe',
        players: [
          P('Kevin Pressman','KL',33,75,78,17000,1155846,0,74,51),P('Chris Stringer','KL',18,70,77,1000,517054,0,68,38),P('Leigh Bromby','DEF',21,75,78,950,758807,0,70,39),P('Danny Maddix','DEF',33,75,75,2500,717757,0,75,50),P('Ashley Westwood','DEF',24,67,67,0,355570,0,66,48),P('Nicky Byne','DEF',18,48,76,250,102999,0,50,37),P('Greg Young','DEF',18,47,58,0,48000,0,46,39),P('Adam Quinn','DEF',19,46,50,0,48000,0,50,38),P('Andy Hinchcliffe','OS',32,77,82,20000,1024927,0,77,64),P('Alan Quinn','OS',21,75,81,8000,1545059,0,73,50),P('Trond Egil Soltvedt','OS',34,74,76,3500,583931,0,75,64),P('Steve Harkness','OS',29,74,76,5000,512551,0,70,60),P('Carlton Palmer','OS',35,73,75,13000,126343,0,77,64),P('Philip Scott','OS',26,71,76,15000,982200,0,67,38),P('Efan Ekoku','FV',34,77,85,9000,681881,0,76,67),P('Gerald Sibon','FV',27,75,78,15000,1695851,0,75,70),P('Tommy Johnson','FV',30,75,78,4500,908693,0,68,66),P('Simon Donnelly','FV',26,70,76,15000,1277447,0,74,55)
        ]
      },
      {
        id: 'ENG_ROT', short: 'ROT', name: 'Rotherham United', stadium: 'Millmoor',
        reputation: 61, budget: 2.3, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Mike Pollitt','KL',29,72,76,2500,1145557,0,73,50),P('Ian Gray','KL',26,68,71,0,116826,0,60,37),P('Martin McIntosh','DEF',30,70,76,2400,914794,0,74,43),P('Guy Branston','DEF',22,69,78,1000,721392,0,70,39),P('Chris Swailes','DEF',30,68,71,0,415783,0,68,38),P('Rhodri Jones','DEF',21,68,71,0,454924,0,70,38),P('David Artell','DEF',20,66,71,0,320182,0,62,39),P('Alan Knill','DEF',36,63,63,0,43000,0,46,38),P('Stewart Talbot','OS',28,73,75,1450,1213540,0,75,52),P('Darren Garner','OS',29,72,74,0,881632,0,71,50),P('Kevin Watson','OS',27,72,74,0,344222,0,64,37),P('Nick Daws','OS',31,70,76,0,466515,0,64,38),P('Chris Beech','OS',25,69,74,0,311377,0,61,39),P('Paul Hurst','OS',26,69,71,0,714236,0,69,39),P('Mark Robins','FV',31,75,78,0,799531,0,72,50),P('Alan Lee','FV',22,73,78,550,751196,0,62,37),P('Paul Warne','FV',28,71,76,0,1645284,0,73,51),P('Richard Barker','FV',26,70,71,0,1661105,0,73,37)
        ]
      },
      {
        id: 'ENG_CRE', short: 'CRE', name: 'Crewe Alexandra', stadium: 'Gresty Road',
        reputation: 62, budget: 2.6, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Clayton Ince','KL',28,69,77,0,861378,0,67,64),P('Ademola Bankole','KL',31,68,70,750,497848,0,63,54),P('Efe Sodje','DEF',28,72,75,1000,500969,0,64,50),P('Steve Macauley','DEF',32,69,77,1400,316978,0,67,52),P('Dave Walton','DEF',28,69,76,1600,192396,0,60,43),P('Shaun Smith','DEF',30,67,69,1400,319940,0,60,43),P('Steve Foster','DEF',20,66,66,0,178130,0,59,37),P('Tom Betts','DEF',18,58,63,0,21623,0,44,38),P('Neil Sorvel','OS',28,72,75,0,506898,0,72,50),P('Alan Navarro','OS',20,72,77,2000,795737,0,71,50),P('Phil Charnock','OS',26,71,74,0,303349,0,63,52),P('Wayne Collins','OS',32,71,74,1900,650062,0,71,48),P('Dave Brammer','OS',26,70,74,2000,1191270,0,72,50),P('Kenny Lunt','OS',21,69,79,1000,455918,0,59,48),P('Graham Barrett','FV',19,75,76,500,1168791,0,70,54),P('Dean Ashton','FV',17,74,74,0,1095420,0,72,55),P('Robert Hulse','FV',21,70,77,0,268759,0,51,38),P('Colin Little','FV',28,69,71,1600,348856,0,55,43)
        ]
      },
      {
        id: 'ENG_BAR', short: 'BAR', name: 'Barnsley', stadium: 'Oakwell',
        reputation: 63, budget: 3, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Kevin Miller','KL',32,71,76,6000,648599,0,71,59),P('Andrew Marriott','KL',30,69,70,0,383239,0,67,37),P('Chris Morgan','DEF',23,72,72,0,411230,0,63,37),P('Steve Chettle','DEF',32,70,76,2500,504468,0,71,39),P('Keith Brown','DEF',21,68,75,0,74228,0,52,43),P('James Dudgeon','DEF',20,66,66,0,126099,0,54,38),P('Darren Barnard','OS',29,75,77,0,1226569,0,73,51),P('Eric Tinkler','OS',30,74,78,0,562531,0,70,52),P('Kevin Dixon','OS',21,73,79,0,791551,0,71,40),P('Janne Salli','OS',23,73,78,0,516976,0,64,64),P('Mateo Corbo','OS',25,72,77,0,1280210,0,72,70),P('Lee Crooks','OS',23,72,72,0,518559,0,63,38),P('Kevin Gallen','FV',25,73,74,0,1540754,0,73,55),P('Dean Gorré','FV',30,72,75,6000,870908,0,70,50),P('Isaiah Rankin','FV',23,71,75,3500,1146511,0,68,46),P('Lee Jones','FV',28,71,75,1850,652462,0,68,39),P('Paul Bernard','OS',28,72,74,6000,84533,0,63,52),P('Kevin Donovan','OS',29,71,75,3000,757733,0,67,43)
        ]
      },
      {
        id: 'ENG_STO', short: 'STK', name: 'Stockport County', stadium: 'Edgeley Park',
        reputation: 60, budget: 2.2, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Lee Jones','KL',30,69,74,850,430452,0,63,43),P('Sam Turner','KL',20,64,69,0,20351,0,43,39),P('Rob Clare','DEF',18,72,72,0,40500,0,43,37),P('Fredrik Bryngelsson','DEF',26,69,69,0,499642,0,69,48),P('Mike Flynn','DEF',32,69,71,3900,80191,0,62,37),P('Glynn Hancock','DEF',19,67,74,0,129211,0,50,38),P('Anthony Kielthy','DEF',18,64,69,0,40500,0,43,39),P('Andy Thomas','DEF',18,47,53,0,26948,0,37,39),P('Richard Sneekes','OS',32,73,78,4500,421669,0,67,62),P('Jarkko Wiss','OS',29,71,75,0,521809,0,61,55),P('Colin Woodthorpe','OS',32,70,72,2500,192332,0,65,38),P('Leo Roget','OS',23,70,78,750,552873,0,63,41),P('Peter Clark','OS',21,70,76,650,352996,0,64,37),P('Jason Van Blerk','OS',33,69,73,2000,163609,0,64,55),P('Shefki Kuqi','FV',24,75,78,0,1932174,0,72,62),P('Petri Helin','FV',31,71,74,0,827937,0,72,64),P('Glynn Hurst','FV',25,70,76,500,1293753,0,71,37),P('Scott Taylor','FV',25,67,67,1800,558884,0,62,39)
        ]
      }
    ]
  });
})(window.FGM);

