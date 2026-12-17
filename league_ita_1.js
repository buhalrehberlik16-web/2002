(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

  FGM.Registry.registerCountry({
    id: 'ITA', name: { tr: 'İtalya', en: 'Italy' },
    isEuropean: true, uefaRank: 2, clSpots: 4, uefaSpots: 3
  });

  FGM.Registry.registerLeague({
    id: 'ITA_1', countryId: 'ITA', tier: 1,
    name: { tr: 'İtalya Serie A', en: 'Serie A' },
    reputation: 88, relegationCount: 4,
    clubs: [
      {
        id: 'ITA_JUV', short: 'JUV', name: 'Juventus', stadium: 'Delle Alpi',
        reputation: 91, budget: 35, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Gianluigi Buffon','KL',23,89,91,0,10565574,0,91,89),P('Héctor Fabián Carini','KL',21,78,78,0,2896482,0,81,77),P('Paolo Montero','DEF',29,85,90,0,6045459,0,87,85),P('Mark Iuliano','DEF',27,84,89,0,4878438,0,86,80),P('Ciro Ferrara','DEF',34,72,76,0,615361,0,75,74),P('Felice Piccolo','DEF',17,66,77,0,552173,0,68,37),P('Stefano Rondinella','DEF',18,64,64,0,737503,0,67,38),P('Sampaio','DEF',20,59,65,0,20083,0,47,37),P('Pavel Nedvěd','OS',28,88,91,0,14378483,0,90,87),P('Lilian Thuram','OS',29,88,90,0,11916962,0,90,88),P('Edgar Davids','OS',28,88,91,0,14806022,0,90,88),P('Alessio Tacchinardi','OS',25,84,89,0,6193690,0,86,79),P('Gianluca Zambrotta','OS',24,84,89,0,7777476,0,87,81),P('Igor Tudor','OS',23,84,90,0,6701839,0,86,77),P('Alessandro Del Piero','FV',26,86,90,0,19638928,0,90,88),P('David Trezeguet','FV',23,86,89,30000,10515964,0,88,82),P('Marcelo Salas','FV',26,85,89,45000,21784493,0,87,89),P('Nicola Amoruso','FV',26,77,83,0,4752538,0,80,72)
        ]
      },
      {
        id: 'ITA_ROM', short: 'ROM', name: 'AS Roma', stadium: 'Stadio Olimpico',
        reputation: 88, budget: 24, kit1: ['#7f1d1d', '#facc15'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Ivan Pelizzoli','KL',21,83,83,0,2231247,0,84,71),P('Cristian Sebastian Cejas','KL',26,77,82,0,1837951,0,81,68),P('Walter Samuel','DEF',23,86,89,0,5436375,0,88,70),P('António Carlos','DEF',32,81,83,0,3239753,0,84,79),P('Leandro Cufré','DEF',23,79,84,40000,2449922,0,74,62),P('Aldair','DEF',35,79,81,0,751724,0,83,83),P('Jonathan Zebina B.','DEF',22,79,84,3000,2720395,0,82,64),P('Saliou Lassissi','DEF',22,79,86,0,3491928,0,83,72),P('Cafu','OS',31,87,90,0,8314329,0,89,88),P('Damiano Tommasi','OS',27,86,89,0,5333891,0,88,72),P('Emerson','OS',25,86,90,0,8870074,0,89,84),P('Vincent Candela','OS',27,85,89,0,6742804,0,87,83),P('Assunção','OS',24,79,85,0,4148878,0,82,67),P('Lima','OS',30,79,83,0,4199041,0,82,72),P('Francesco Totti','FV',24,89,91,0,18078832,0,91,90),P('Gabriel Batistuta','FV',32,88,90,66346,4495726,0,90,92),P('Vincenzo Montella','FV',27,87,90,0,11754554,0,89,85),P('Marco Delvecchio','FV',28,84,86,0,6783281,0,87,77)
        ]
      },
      {
        id: 'ITA_INT', short: 'INT', name: 'Inter Milan', stadium: 'San Siro',
        reputation: 88, budget: 30, kit1: ['#1d4ed8', '#111827'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Francesco Toldo','KL',29,87,90,0,11768388,0,89,90),P('Alberto Fontana','KL',34,76,78,0,2305580,0,79,69),P('Marco Materazzi','DEF',27,85,88,12000,4097146,0,87,72),P('Iván Córdoba','DEF',24,83,85,0,4099435,0,86,73),P('Dario Šimić','DEF',25,80,86,0,4476339,0,83,79),P('Pasquale Padalino','DEF',28,78,80,0,2794288,0,81,72),P('Caneira','DEF',22,75,80,0,2170806,0,74,57),P('Stefano Lombardi','DEF',24,71,76,0,1248471,0,74,62),P('Stéphane Dalmat','OS',22,86,89,0,6003021,0,88,75),P('Sérgio Conceição','OS',26,85,88,0,6340566,0,87,74),P('Clarence Seedorf','OS',25,85,87,20000,13111187,0,87,86),P('Cristiano Zanetti','OS',24,84,84,0,4662550,0,86,60),P('Javier Zanetti','OS',27,84,87,0,11362848,0,86,86),P('Luigi Di Biagio','OS',30,82,85,0,6660055,0,85,83),P('Christian Vieri','FV',27,89,92,0,21816539,0,91,89),P('Álvaro Recoba','FV',25,83,89,75000,7784221,0,86,78),P('Ronaldo','FV',24,83,91,0,18682724,0,86,91),P('Mohamed Kallon','FV',21,82,82,11000,5076030,0,85,62)
        ]
      },
      {
        id: 'ITA_MIL', short: 'MIL', name: 'AC Milan', stadium: 'San Siro',
        reputation: 89, budget: 32, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Christian Abbiati','KL',24,85,88,5000,2660876,0,87,77),P('Sebastiano Rossi','KL',36,82,84,6500,905305,0,84,67),P('Paolo Maldini','DEF',33,87,89,40000,2769285,0,89,90),P('Martin Laursen','DEF',23,84,87,0,5402841,0,86,81),P('Alessandro Costacurta','DEF',35,82,84,35000,637268,0,84,81),P('Roque Júnior','DEF',24,81,86,4000,5695987,0,80,83),P('Fabricio Coloccini','DEF',19,79,85,0,2022160,0,82,67),P('José Antonio Chamot','DEF',32,79,82,8900,3778238,0,82,82),P('Rui Costa','OS',29,89,91,0,14692067,0,90,87),P('Kakhaber Kaladze','OS',23,85,89,0,6824412,0,87,63),P('Demetrio Albertini','OS',29,84,87,40000,12647251,0,88,87),P('Gennaro Ivan Gattuso','OS',23,84,87,25000,8144341,0,88,83),P('Serginho','OS',30,84,87,35000,6776748,0,86,81),P('Cosmin Contra','OS',25,84,86,0,6760128,0,86,77),P('Andriy Shevchenko','FV',24,89,91,40000,19983804,0,91,91),P('Filippo Inzaghi','FV',27,87,89,0,17070128,0,89,87),P('Andrea Pirlo','FV',22,81,81,0,5523982,0,84,71),P('Javi Moreno','FV',26,80,87,0,7357418,0,83,79)
        ]
      },
      {
        id: 'ITA_LAZ', short: 'LAZ', name: 'SS Lazio', stadium: 'Stadio Olimpico',
        reputation: 86, budget: 22, kit1: ['#38bdf8', '#ffffff'], kit2: ['#1e3a8a', '#38bdf8'], pattern: 'plain',
        players: [
          P('Angelo Peruzzi','KL',31,86,87,0,7925686,0,88,87),P('Luca Marchegiani','KL',35,79,80,0,1488328,0,82,81),P('Alessandro Nesta','DEF',25,88,91,0,7018226,0,91,85),P('Jaap Stam','DEF',28,85,90,40000,5683549,0,86,83),P('Siniša Mihajlović','DEF',32,80,83,0,4441421,0,83,82),P('Francesco Colonnese','DEF',29,76,78,0,2228041,0,79,59),P('Alberto Comazzi','DEF',22,65,65,0,1134214,0,68,37),P('Daniel Ola','DEF',18,64,77,0,990230,0,67,37),P('Gaizka Zabala Mendieta','OS',27,88,90,8000,16725430,0,90,88),P('Stefano Fiore','OS',26,86,89,0,7399820,0,88,79),P('Karel Poborský','OS',29,84,86,19000,5867274,0,86,78),P('Diego Pablo Simeone','OS',31,83,86,0,7207069,0,85,85),P('Giuseppe Pancaro','OS',29,82,83,0,3656291,0,85,67),P('Lucas Martin Castromán','OS',20,82,84,20800,5464907,0,84,59),P('Hernan Jorge Crespo','FV',25,89,91,0,11654238,0,90,85),P('Claudio López','FV',26,83,86,20000,8455674,0,83,81),P('Simone Inzaghi','FV',25,81,86,0,6749302,0,83,72),P('Darko Kovačević','FV',27,81,85,12000,7206174,0,84,79)
        ]
      },
      {
        id: 'ITA_CHI', short: 'CHI', name: 'Chievo Verona', stadium: 'Marcantonio Bentegodi',
        reputation: 57, budget: 6, kit1: ['#facc15', '#1d4ed8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Cristiano Lupatelli','KL',23,75,80,0,1847689,0,78,55),P('Marco Ambrosio','KL',28,66,71,0,1417458,0,69,59),P('Maurizio D\'Angelo','DEF',31,73,77,0,1521264,0,76,55),P('Lorenzo D\'Anna','DEF',29,73,77,0,1979579,0,76,55),P('Nicola Legrottaglie','DEF',24,72,78,0,1759054,0,75,54),P('Stefano Lorenzi','DEF',24,68,78,0,1296716,0,71,67),P('Enrico Franchi','DEF',28,63,67,0,488354,0,66,55),P('Andrea Zuccoli','DEF',17,62,67,0,552104,0,64,37),P('Eugenio Corini','OS',30,78,80,0,2777953,0,81,60),P('Andrea Zanchetta','OS',26,77,80,0,3818924,0,80,57),P('Simone Perrotta','OS',23,75,79,0,1840524,0,68,55),P('Paolo Foglio','OS',25,73,78,0,2640379,0,76,59),P('Eriberto','OS',22,73,78,0,2901277,0,76,68),P('Simone Barone','OS',23,72,76,0,2565938,0,75,51),P('Massimo Marazzina','FV',26,78,84,0,4958172,0,81,54),P('Christian Manfredini','FV',26,76,86,0,4386004,0,79,55),P('Bernardo Corradi','FV',25,74,77,2000,3623873,0,77,50),P('Ciro De Cesare','FV',29,73,79,0,3323067,0,76,57)
        ]
      },
      {
        id: 'ITA_BOL', short: 'BOL', name: 'Bologna FC', stadium: 'Renato Dall\'Ara',
        reputation: 75, budget: 8, kit1: ['#dc2626', '#1e3a8a'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Gianluca Pagliuca','KL',34,82,85,21000,5057599,0,84,86),P('Ferdinando Coppola','KL',23,71,79,0,1676117,0,74,37),P('Giulio Falcone','DEF',27,78,80,0,2424854,0,80,62),P('Marcello Castellini','DEF',28,76,79,0,2161602,0,79,66),P('Alessandro Gamberini','DEF',19,75,83,0,1702042,0,78,52),P('Claiton','DEF',16,67,67,0,724991,0,70,37),P('Mahamet Diagouraga','DEF',17,58,60,0,245717,0,59,37),P('Manuel Franceschi','DEF',17,49,59,0,95463,0,50,39),P('Renato Olive','OS',30,79,83,0,3162882,0,81,66),P('Fabio Pecchia','OS',27,78,82,0,3335082,0,80,74),P('Lamberto Zauli','OS',29,77,83,12000,2437874,0,80,73),P('Matteo Brighi','OS',20,76,76,0,2910364,0,79,54),P('Pierre Womé','OS',22,76,83,0,3486243,0,79,72),P('Salvatore Fresi','OS',28,75,79,0,2955239,0,78,64),P('Giuseppe Signori','FV',33,84,86,25000,2896340,0,87,77),P('Tomas Locatelli','FV',25,82,87,18000,7183347,0,84,74),P('Carlo Nervo','FV',29,80,82,10000,4992917,0,82,64),P('Julio Ricardo Cruz','FV',26,78,84,18000,6831028,0,81,80)
        ]
      },
      {
        id: 'ITA_PER', short: 'PER', name: 'Perugia', stadium: 'Renato Curi',
        reputation: 72, budget: 6.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Andrea Mazzantini','KL',32,80,85,0,2524452,0,82,66),P('Michele Tardioli','KL',30,66,71,0,724041,0,69,52),P('Marco Di Loreto','DEF',26,76,84,0,2535753,0,79,59),P('Sean Luca Sogliano','DEF',30,74,77,0,1976513,0,77,66),P('Donovan Maury','DEF',20,70,76,0,1256658,0,73,44),P('Salvatore Monaco','DEF',28,69,76,0,1447389,0,72,59),P('Daniele Cacciaglia','DEF',19,49,73,0,167129,0,50,38),P('Massimo Ciarlora','DEF',18,48,57,0,88531,0,50,37),P('Fabio Liverani','OS',25,84,89,0,6790784,0,86,72),P('Giovanni Tedesco','OS',29,81,85,0,4027871,0,83,70),P('Davide Baiocco','OS',26,80,85,0,3993444,0,82,59),P('Zé Maria','OS',27,78,85,0,3074503,0,81,75),P('Claudio Martin París','OS',28,75,79,0,2062593,0,78,62),P('Nicolás Córdova','OS',22,73,84,0,3787711,0,76,66),P('Zissis Vryzas','FV',27,79,85,1200,6023303,0,82,67),P('Christian Bucchi','FV',24,75,82,0,4633409,0,78,66),P('Ahn','FV',25,75,85,0,5376743,0,78,74),P('Alì Samereh','FV',23,73,73,0,2295298,0,76,59)
        ]
      },
      {
        id: 'ITA_ATA', short: 'ATA', name: 'Atalanta', stadium: 'Atleti Azzurri d\'Italia',
        reputation: 73, budget: 7.5, kit1: ['#1d4ed8', '#111827'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Massimo Taibi','KL',31,82,86,0,3453669,0,85,79),P('Davide Pinato','KL',37,72,74,0,432214,0,75,69),P('Massimo Carrera','DEF',37,83,85,0,260065,0,85,77),P('Massimo Paganin','DEF',30,79,82,0,3124832,0,82,77),P('Alessandro Rinaldi','DEF',26,78,84,0,2700919,0,81,72),P('Luigi Sala','DEF',27,77,80,7500,2691189,0,80,74),P('Fabio Rustico','DEF',25,74,85,0,2822047,0,77,71),P('Cesare Natali','DEF',22,72,82,0,1131113,0,75,66),P('Cristiano Doni','OS',28,84,88,0,5835156,0,86,77),P('Luciano Zauri','OS',23,84,87,0,4991412,0,86,77),P('Damiano Zenoni','OS',24,83,87,0,7285076,0,86,82),P('Ousmane Dabo','OS',24,80,85,0,4593371,0,83,75),P('Daniele Berretta','OS',29,78,82,4500,3846855,0,81,68),P('Giampaolo Bellini','OS',21,76,83,0,2493218,0,79,70),P('Fausto Rossini','FV',23,82,82,0,6653206,0,84,77),P('Gianni Comandini','FV',24,82,84,0,6920736,0,84,68),P('Luca Saudati','FV',23,78,84,0,6118997,0,81,74),P('Alex Pinardi','FV',20,78,79,0,4118345,0,81,74)
        ]
      },
      {
        id: 'ITA_PAR', short: 'PAR', name: 'Parma AC', stadium: 'Ennio Tardini',
        reputation: 81, budget: 18, kit1: ['#facc15', '#1d4ed8'], kit2: ['#ffffff', '#111827'], pattern: 'hoop',
        players: [
          P('Sébastien Frey B.','KL',21,81,90,0,2486242,0,84,64),P('Taffarel','KL',35,75,82,0,2244081,0,78,86),P('Fabio Cannavaro','DEF',27,88,90,0,10577957,0,90,87),P('Stefano Torrisi','DEF',30,78,83,5500,1168936,0,80,59),P('Matteo Ferrari','DEF',21,77,87,0,2264118,0,80,53),P('Amedeo Mangone','DEF',32,75,80,0,1888224,0,78,64),P('Luigi Sartor','DEF',26,75,82,0,1809432,0,78,72),P('Sebastiano Girelli','DEF',17,48,60,0,116822,0,50,39),P('Hidetoshi Nakata','OS',24,84,87,0,8081943,0,86,78),P('Matías Jesus Almeyda','OS',27,83,87,0,4503298,0,86,77),P('Júnior','OS',28,83,88,0,4230634,0,86,54),P('Sabri Lamouchi B.','OS',29,81,86,20000,4303206,0,84,74),P('Johan Micoud B.','OS',27,79,86,0,5123475,0,82,77),P('Martin Djetou','OS',26,79,85,0,3062950,0,81,73),P('Marco Di Vaio','FV',24,84,89,0,6811906,0,86,69),P('Savo Milošević','FV',27,80,85,0,8641246,0,83,82),P('Patrick Mboma','FV',30,77,83,7000,4759191,0,80,77),P('Emiliano Bonazzoli','FV',22,67,83,0,3324940,0,70,59)
        ]
      },
      {
        id: 'ITA_TOR', short: 'TOR', name: 'Torino', stadium: 'Delle Alpi',
        reputation: 58, budget: 7, kit1: ['#7f1d1d', '#ffffff'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Luca Bucci','KL',32,76,80,12000,2342195,0,79,68),P('Stefano Sorrentino','KL',22,65,66,0,861855,0,68,46),P('Fabio Galante','DEF',27,74,82,21000,2439096,0,77,67),P('Daniele Delli Carri','DEF',29,72,78,4500,1933905,0,75,67),P('Stefano Fattori','DEF',29,71,78,4500,1276459,0,74,53),P('Gianluca Comotto','DEF',22,71,80,5700,1727375,0,74,50),P('Luigi Garzja','DEF',32,70,78,8000,647779,0,73,59),P('Giovanni Lopez','DEF',34,66,71,5000,245829,0,68,62),P('Antonino Asta','OS',30,75,78,4500,3662214,0,78,57),P('Diego De Ascentis','OS',24,75,82,8000,3239588,0,78,59),P('Alessio Scarchilli','OS',28,74,85,12500,3209614,0,77,59),P('Riccardo Maspero','OS',31,74,77,6000,1304967,0,77,64),P('Simone Vergassola','OS',25,74,84,8500,3693085,0,77,60),P('Paolo Castellini','OS',22,73,79,2500,2563552,0,76,43),P('Cristiano Lucarelli','FV',25,80,85,12500,5630467,0,83,72),P('Yksel Osmanovski','FV',24,77,84,6500,6016957,0,80,64),P('Marco Ferrante','FV',30,75,85,16700,4373551,0,78,70),P('Pinga','FV',20,70,76,5600,2980071,0,73,54)
        ]
      },
      {
        id: 'ITA_PIA', short: 'PIA', name: 'Piacenza', stadium: 'Leonardo Garilli',
        reputation: 68, budget: 5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Matteo Guardalben','KL',27,75,83,0,2763301,0,78,62),P('Paolo Orlandoni','KL',28,67,74,0,1688104,0,70,57),P('Filippo Cristante','DEF',24,72,84,0,2531462,0,75,55),P('Alessandro Lucarelli','DEF',23,72,80,0,2530162,0,75,59),P('Stefano Sacchetti','DEF',28,72,77,0,1785723,0,75,67),P('Roberto Maltagliati','DEF',32,70,75,3700,904730,0,73,63),P('Nicola Boselli','DEF',28,70,74,0,1014113,0,73,63),P('Matteo Carrubbo','DEF',18,56,67,0,367546,0,57,39),P('Matuzalém','OS',21,76,76,0,2528347,0,79,62),P('Eusebio Di Francesco','OS',31,76,80,0,3181942,0,79,77),P('Carmine Gautieri','OS',30,75,79,0,2908540,0,78,59),P('Sergio Volpi','OS',27,75,79,5500,2781770,0,78,59),P('Francesco Statuto','OS',29,72,76,0,1514090,0,75,63),P('Vittorio Tosto','OS',27,72,78,0,1955745,0,75,63),P('Dario Hübner','FV',34,81,84,0,1309899,0,83,64),P('Nicola Caccia','FV',31,80,84,0,2666668,0,82,67),P('Gabriele Ambrosetti','FV',27,77,84,0,5237210,0,81,68),P('Paolo Poggi','FV',30,75,82,0,3398626,0,78,70)
        ]
      },
      {
        id: 'ITA_BRE', short: 'BRE', name: 'Brescia', stadium: 'Mario Rigamonti',
        reputation: 48, budget: 7, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'diag',
        players: [
          P('Luca Castellazzi','KL',25,78,83,0,2539062,0,81,54),P('Pavel Srnicek','KL',33,78,79,0,1592458,0,80,74),P('Daniele Bonera','DEF',20,79,81,0,2126151,0,82,72),P('Fabio Petruzzi','DEF',30,76,80,0,1341653,0,78,67),P('Alessandro Calori','DEF',34,76,80,0,1219237,0,79,72),P('Vittorio Mero','DEF',27,72,76,0,1817894,0,75,54),P('Dario Dainelli','DEF',22,72,79,0,2312411,0,75,51),P('Daniele Lancini','DEF',17,66,78,0,827074,0,69,39),P('Markus Schopp','OS',27,79,83,0,3338243,0,77,68),P('Emanuele Filippini','OS',28,78,79,0,3329454,0,81,59),P('Antonio Filippini','OS',28,78,79,0,3356246,0,80,57),P('Federico Giunti','OS',29,78,80,0,3587363,0,80,66),P('Andrés Yllana','OS',26,75,80,0,2009678,0,78,63),P('Marek Kozminski','OS',30,73,74,0,1679589,0,76,69),P('Roberto Baggio','FV',34,85,87,0,1714176,0,84,82),P('Luca Toni','FV',24,82,87,9500,6426985,0,84,79),P('Igli Tare','FV',27,77,83,0,4671434,0,80,74),P('Andrea Caracciolo','FV',19,71,78,0,2723840,0,74,50)
        ]
      },
      {
        id: 'ITA_UDI', short: 'UDI', name: 'Udinese', stadium: 'Friuli',
        reputation: 74, budget: 9, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Luigi Turci','KL',31,79,84,0,2959001,0,82,75),P('Morgan De Sanctis','KL',24,73,83,0,2076042,0,76,62),P('Andrea Sottil','DEF',27,80,84,0,3045763,0,82,62),P('Gonzalo Martínez','DEF',25,76,84,0,2691832,0,79,54),P('Jorge Samuel Caballero','DEF',26,75,80,0,2582700,0,78,72),P('Marco Zamboni','DEF',23,72,79,0,1638599,0,75,52),P('Per Krøldrup','DEF',21,63,78,0,1122029,0,66,39),P('Terence Genaux','DEF',18,63,63,0,618638,0,65,45),P('Martin Jørgensen','OS',25,83,87,0,6416781,0,85,78),P('Valerio Bertotto','OS',28,78,80,0,2585378,0,80,72),P('Alberto','OS',26,76,83,7000,3863862,0,79,39),P('Marcos Paulo','OS',24,76,87,0,4210491,0,79,62),P('Mohammed Gargo','OS',26,76,84,0,3027286,0,79,72),P('Ezequiel Carboni','OS',22,75,77,0,1184193,0,63,39),P('Roberto Muzzi','FV',29,83,86,0,5750568,0,85,64),P('Roberto Sosa','FV',26,79,86,0,5137866,0,83,72),P('Carlos Alberto Pavón','FV',27,76,82,0,4479994,0,79,53),P('David Di Michele','FV',25,74,82,0,5161670,0,77,72)
        ]
      },
      {
        id: 'ITA_VER', short: 'VER', name: 'Hellas Verona', stadium: 'Marcantonio Bentegodi',
        reputation: 69, budget: 5.5, kit1: ['#1d4ed8', '#facc15'], kit2: ['#facc15', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Fabrizio Ferron','KL',35,77,80,0,1968340,0,80,67),P('Domenico Doardo','KL',27,67,75,0,1091572,0,70,70),P('Marco Zanchi','DEF',24,77,80,0,3049565,0,80,60),P('Natale Gonnella','DEF',25,73,78,0,1351392,0,76,57),P('Paolo Cannavaro','DEF',20,71,79,0,1438262,0,74,54),P('Giancarlo Filippini','DEF',32,70,72,0,969558,0,73,57),P('Andrea Dossena','DEF',19,65,68,0,576476,0,68,38),P('Alberto Meneghelli','DEF',17,51,72,0,253905,0,50,38),P('Massimo Oddo','OS',25,78,78,0,2987272,0,80,55),P('Leonardo Colucci','OS',28,78,79,0,2940638,0,81,59),P('Emiliano Salvetti','OS',27,78,80,0,3754257,0,81,55),P('Mauro Camoranesi','OS',24,75,85,0,4979691,0,78,66),P('Martino Melis','OS',27,74,76,0,1701247,0,77,59),P('Carlo Teodorani','OS',24,74,80,0,2699058,0,77,55),P('Adrian Mutu','FV',22,78,85,0,7517341,0,80,54),P('Johnnier Montaño','FV',18,77,85,0,3703993,0,79,74),P('Adaílton','FV',24,75,80,0,5184068,0,78,72),P('Mario Frick','FV',26,74,74,0,4187003,0,77,59)
        ]
      },
      {
        id: 'ITA_LEC', short: 'LEC', name: 'US Lecce', stadium: 'Via del Mare',
        reputation: 56, budget: 4.5, kit1: ['#dc2626', '#facc15'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Antonio Chimenti','KL',31,79,83,0,2654613,0,82,74),P('Giorgio Frezzolini','KL',25,67,75,0,929299,0,70,57),P('Gheorghe Popescu','DEF',33,78,82,0,1765612,0,84,84),P('Lorenzo Stovini','DEF',24,77,83,0,3477019,0,80,62),P('Juarez','DEF',27,75,80,0,2064857,0,78,59),P('Bruno Cirillo','DEF',24,75,81,0,2303029,0,78,52),P('Alberto Savino','DEF',27,73,80,0,2320809,0,76,63),P('Matteo Pivotto','DEF',26,72,77,0,804256,0,75,62),P('Alessandro Conticchio','OS',27,79,84,0,3261828,0,82,69),P('Rodolfo Giorgetti','OS',29,75,78,0,2881036,0,78,51),P('Max Tonetto','OS',26,75,83,0,3234766,0,78,67),P('Luigi Piangerelli','OS',27,74,78,0,2841041,0,77,64),P('Guillermo Giacomazzi','OS',23,74,74,0,3058160,0,77,53),P('Gianluca Colonnello','OS',28,73,77,0,1041278,0,76,70),P('Davor Vugrinec','FV',26,80,85,0,5918110,0,83,73),P('Javier Ernesto Chevantón','FV',20,78,87,0,6557369,0,81,54),P('Aldo Osorio','FV',27,68,79,0,3355954,0,71,37),P('Emiliano Biliotti','FV',26,67,74,0,1499598,0,70,70)
        ]
      },
      {
        id: 'ITA_FIO', short: 'FIO', name: 'Fiorentina', stadium: 'Artemio Franchi',
        reputation: 74, budget: 3.5, kit1: ['#6d28d9', '#ffffff'], kit2: ['#ffffff', '#6d28d9'], pattern: 'plain',
        players: [
          P('Alex Manninger','KL',24,78,78,5000,1413898,0,79,74),P('Giuseppe Taglialatela','KL',32,73,81,0,2091928,0,76,72),P('Alessandro Pierini','DEF',28,79,80,0,3082096,0,83,77),P('Daniele Adani','DEF',26,78,85,0,2953982,0,80,67),P('Giovanni Bartolucci','DEF',17,65,66,0,651103,0,67,38),P('Jacopo Tafi','DEF',16,51,69,0,117959,0,50,39),P('Filippo Fedeli','DEF',18,46,55,0,45496,0,50,38),P('Samuele Sibilia','DEF',18,46,54,0,67947,0,50,37),P('Angelo Di Livio','OS',34,81,83,0,1719545,0,86,81),P('Roberto Baronio','OS',23,80,87,0,4740870,0,84,70),P('Marco Rossi','OS',23,76,76,0,3827028,0,79,65),P('Paolo Vanoli','OS',28,76,84,0,2652239,0,79,62),P('Moreno Torricelli','OS',31,76,85,0,4262462,0,79,83),P('Sandro Cois','OS',29,75,84,0,4274595,0,78,79),P('Enrico Chiesa','FV',30,86,89,0,9774538,0,88,85),P('Nuno Gomes','FV',25,82,87,0,7066178,0,85,75),P('Domenico Morfeo','FV',25,79,85,7500,5738551,0,83,70),P('Predrag Mijatović','FV',32,77,82,0,2421906,0,80,87)
        ]
      },
      {
        id: 'ITA_VEN', short: 'VEN', name: 'Venezia', stadium: 'Pier Luigi Penzo',
        reputation: 63, budget: 4, kit1: ['#16a34a', '#ea580c'], kit2: ['#ffffff', '#16a34a'], pattern: 'half',
        players: [
          P('Generoso Rossi','KL',22,74,78,0,1434162,0,77,52),P('Pierluigi Brivio','KL',32,72,78,0,2025153,0,75,67),P('Joachim Björklund','DEF',30,77,80,10000,3007947,0,81,77),P('William Viali','DEF',26,75,85,0,3030914,0,78,67),P('Jimmy Algerino','DEF',29,72,77,5000,1668913,0,75,71),P('Simone Pavan','DEF',27,69,76,2500,1291706,0,71,59),P('Fábio Bilica','DEF',22,68,71,1900,1532029,0,71,62),P('Paulo César da Silva','DEF',21,61,73,0,691299,0,63,38),P('Daniel Andersson','OS',23,81,88,0,6517155,0,83,62),P('Matías Donnet','OS',21,76,80,0,2100842,0,78,53),P('Mauro Bressan','OS',30,75,79,0,2928273,0,78,64),P('Mariano Sotgia','OS',31,74,79,0,1250515,0,77,57),P('Antonio Marasco','OS',31,72,78,0,2161191,0,75,57),P('Stefano Bettarini','OS',29,72,78,6000,2191941,0,75,66),P('Federico Magallanes','FV',24,78,86,0,6211888,0,78,74),P('Filippo Maniero','FV',28,77,83,8000,4716691,0,80,72),P('Ighli Vannucchi','FV',23,76,86,0,6071125,0,79,72),P('Fabian Valtolina','FV',30,75,78,5200,3387028,0,78,63)
        ]
      }
    ]
  });
})(window.FGM);