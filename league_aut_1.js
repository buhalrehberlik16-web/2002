(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

  FGM.Registry.registerCountry({
    id: 'AUT', name: { tr: 'Avusturya', en: 'Austria' },
    isEuropean: true, uefaRank: 16, clSpots: 1, uefaSpots: 2
  });

  FGM.Registry.registerLeague({
    id: 'AUT_1', countryId: 'AUT', tier: 1,
    name: { tr: 'Avusturya Bundesliga', en: 'Austrian Bundesliga' },
    reputation: 71, relegationCount: 1,
    clubs: [
      { id: 'AUT_TIR', short: 'TIR', name: 'Tirol Innsbruck', stadium: 'Tivoli Neu', reputation: 75, budget: 6, kit1: ['#16a34a', '#111827'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Marc Ziegler','KL',25,76,82,0,1065588,0,72,67),P('Heinz Weber','KL',24,75,79,0,505415,0,73,63),P('Walter Kogler','DEF',33,76,79,0,462314,0,71,38),P('Marco Zwyssig','DEF',29,76,79,0,945035,0,72,62),P('Oliver Prudlo','DEF',33,74,75,0,267063,0,67,37),P('Zoran Barišić','DEF',31,73,75,0,472995,0,71,37),P('Jürgen Panis','DEF',26,72,75,0,484628,0,63,37),P('Roland Kirchler','OS',30,79,83,0,2393898,0,77,60),P('Markus Anfang','OS',27,77,80,0,1959762,0,74,39),P('Michael Baur','OS',32,77,80,0,1037945,0,77,66),P('Robert Wazinger','OS',34,75,78,0,376665,0,72,60),P('Jerzy Brzęczek','OS',30,75,77,0,1442484,0,72,63),P('Alfred Hörtnagl','OS',34,75,78,0,250365,0,69,59),P('Radosław Gilewicz','FV',30,79,84,0,2558999,0,79,72),P('Patrik Ježek','FV',24,75,79,0,1925030,0,70,38),P('Markus Scharrer','FV',27,74,77,0,353102,0,57,39),P('Wolfgang Mair','FV',21,74,74,0,1214418,0,64,38),P('Stephan Marasek','OS',31,74,76,0,826630,0,67,39)
        ] },
      { id: 'AUT_STU', short: 'STU', name: 'Sturm Graz', stadium: 'Arnold Schwarzenegger', reputation: 75, budget: 6.5, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Alexander Knezevic','KL',19,67,75,0,240774,0,57,37),P('Petr Hlinka','OS',22,72,74,0,612998,0,59,59),P('Roman Mählich','OS',29,71,79,0,1180079,0,73,62),P('Martin Pregelj','OS',24,71,71,0,744955,0,62,37),P('Jan-Pieter Martens','OS',25,69,78,0,2158851,0,72,38),P('David Badía','OS',26,67,72,0,581652,0,63,37),P('Robert Ibertsberger','OS',24,67,78,0,1005222,0,70,37),P('Imre Szabics','FV',20,71,85,0,2558333,0,72,59),P('Sergei Yuran','FV',32,69,78,0,660145,0,72,70),P('Herbert Rauter','FV',19,64,73,0,570050,0,59,37),P('David Mujiri','OS',23,67,67,0,688297,0,60,37),P('Ekrem Dag','OS',20,63,78,0,656467,0,59,39),P('Thomas Krammer','OS',18,62,78,0,195383,0,44,38)
        ] },
      { id: 'AUT_GAK', short: 'GAK', name: 'Grazer AK', stadium: 'Arnold Schwarzenegger', reputation: 72, budget: 4.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Franz Almer','KL',30,76,78,0,880394,0,70,37),P('Andreas Schranz','KL',22,71,77,0,425269,0,65,37),P('Mario Tokić','DEF',25,76,84,0,1573563,0,74,71),P('Andreas Lipa','DEF',30,75,78,0,1040535,0,74,64),P('Anton Ehmann','DEF',28,74,77,0,931422,0,73,50),P('Gregor Pötscher','DEF',28,72,75,0,565002,0,63,37),P('Jürgen Hartmann','DEF',30,71,73,0,405509,0,62,39),P('Daniel Kimoni','DEF',29,71,76,0,1030130,0,74,66),P('Aleš Čeh','OS',33,77,80,0,916251,0,77,73),P('Boban Dmitrović','OS',29,77,79,0,953388,0,70,37),P('Nikola Milinkovic','OS',32,76,79,1600,1287125,0,72,64),P('Dieter Ramusch','OS',31,75,77,0,1361471,0,72,64),P('Martin Amerhauser','OS',26,74,78,0,1380388,0,72,60),P('Enrico Kulovits','OS',26,73,80,0,1066557,0,68,37),P('Roland Brunmayr','FV',26,77,80,0,1965341,0,72,59),P('Benedict Akwuegbu','FV',26,76,80,0,1866285,0,72,62),P('Igor Pamic','FV',31,74,80,0,705841,0,72,67),P('Mario Bazina','FV',25,72,79,0,1644559,0,68,64)
        ] },
      { id: 'AUT_AUS', short: 'FAK', name: 'Austria Wien', stadium: 'Franz Horr', reputation: 73, budget: 7, kit1: ['#6d28d9', '#ffffff'], kit2: ['#ffffff', '#6d28d9'], pattern: 'plain',
        players: [
          P('Franz Wohlfahrt','KL',37,78,82,0,738332,0,79,77),P('Wolfgang Knaller','KL',39,73,77,0,46895,0,66,55),P('Ernst Dospel','DEF',24,75,78,0,1756766,0,72,37),P('Franz Königshofer','DEF',21,69,69,0,476784,0,68,39),P('Vladmir Janocko','OS',24,78,78,0,3666067,0,81,70),P('Martin Hiden','OS',28,78,83,0,1782729,0,79,70),P('Zoran Pavlovic','OS',25,77,84,0,2745450,0,79,71),P('Michael Wagner','OS',25,76,83,0,1373754,0,73,50),P('Dragan Sarac','OS',25,76,79,0,1680800,0,70,57),P('Wolfgang Hopfer','OS',26,75,78,0,966463,0,67,38),P('Christian Mayrleb','FV',29,76,80,0,2402118,0,74,67),P('George Datoru','FV',24,74,79,0,837807,0,64,37),P('Roland Linz','FV',19,69,79,0,1144984,0,66,66),P('Rodolfo Antonio Moya','FV',21,67,81,0,812132,0,62,38),P('Adam Ledwon','OS',27,75,79,0,1734283,0,74,62),P('Mirza Varesanovic','OS',29,74,82,0,1504675,0,77,67),P('Fernando Troyansky','OS',23,74,82,0,877171,0,66,38),P('Manfred Schmid','OS',30,72,75,0,339471,0,62,39)
        ] },
      { id: 'AUT_KAR', short: 'FCK', name: 'FC Kärnten', stadium: 'Wörthersee', reputation: 67, budget: 3, kit1: ['#facc15', '#dc2626'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Roland Goriupp','KL',30,74,79,0,985274,0,72,37),P('Zjelko Vukovic','DEF',39,71,77,0,43000,0,72,37),P('Sasa Papac','DEF',21,68,80,0,778204,0,67,39),P('Markus Oberleitner','OS',27,75,75,0,1424300,0,73,62),P('Almedin Hota','OS',24,73,79,0,1812497,0,73,50),P('Roman Stary','OS',27,73,77,0,583511,0,66,38),P('Helgi Kolvidsson','OS',29,72,76,0,813969,0,70,62),P('Klaus Rohseano','OS',31,72,77,0,493468,0,65,38),P('Thomas Höller','OS',25,72,75,0,845065,0,67,38),P('Stanko Bubalo','FV',28,76,80,2500,1875205,0,77,68),P('Thomas Ambrosius','FV',31,75,80,0,675764,0,67,38),P('Twan Scheepers','FV',29,70,75,1000,1479819,0,71,57),P('Seval Zahirovic','FV',29,69,72,0,842114,0,66,38),P('Kai Schoppitsch','OS',21,70,75,0,431496,0,59,37),P('Johannes Lamprecht','FV',19,68,68,0,1068601,0,70,38),P('Mario Steiner','FV',18,67,79,0,437837,0,59,37)
        ] },
      { id: 'AUT_SAL', short: 'SAL', name: 'Austria Salzburg', stadium: 'Lehen', reputation: 68, budget: 4, kit1: ['#6d28d9', '#ffffff'], kit2: ['#ffffff', '#6d28d9'], pattern: 'plain',
        players: [
          P('Szabolcs Sáfár','KL',26,76,80,0,1857112,0,77,70),P('Roman Szewczyk','DEF',36,75,80,0,60037,0,72,73),P('Julio César Suazo','DEF',22,72,72,0,1189259,0,72,44),P('Walter Lopez','DEF',23,71,76,0,859777,0,67,38),P('Andreas Ibertsberger','DEF',18,63,73,0,83094,0,45,38),P('Richard Kitzbichler','OS',27,76,79,0,2329801,0,77,52),P('Heimo Pfeifenberger','OS',34,74,79,0,411392,0,74,74),P('Robert Früstük','OS',27,74,76,0,1245054,0,72,39),P('Wolfgang Feiersinger','OS',36,74,82,0,102364,0,70,72),P('Christoph Jank','OS',27,73,76,0,825070,0,65,39),P('Maynor Suazo','OS',21,72,72,0,429600,0,58,52),P('Heiko Laessig','FV',33,75,79,0,617914,0,74,64),P('Juan Manuel Carcamo','FV',27,75,78,0,986365,0,67,51),P('Attila Korsós','FV',29,72,76,0,2492186,0,74,52),P('Andreas Fading','FV',26,72,75,0,1337150,0,72,38),P('Jürgen Friedl','FV',20,67,72,0,529835,0,59,39),P('Yohannes Woldeab','OS',20,63,71,0,398610,0,62,39)
        ] },
      { id: 'AUT_BRE', short: 'BRE', name: 'SW Bregenz', stadium: 'Casino Stadion', reputation: 64, budget: 2.4, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Nedzad Kurusovic','KL',41,70,70,0,43000,0,69,39),P('Robert Golemac','DEF',25,75,75,0,265237,0,59,39),P('Patrick Pircher','DEF',19,65,77,0,419103,0,65,38),P('Jan Ove Pedersen','OS',32,74,77,0,733439,0,70,53),P('Johann Kogler','OS',33,73,75,0,219308,0,65,58),P('Pascal Thüler','OS',31,72,76,0,545739,0,64,39),P('Lars Unger','OS',28,72,74,0,698570,0,66,62),P('Mladen Posavec','OS',29,70,72,0,479359,0,68,39),P('Serkan Aslan','OS',21,67,67,0,526545,0,64,39),P('Eric Regtop','FV',33,74,77,0,120205,0,63,38),P('Axel Lawarée','FV',27,73,76,0,1314747,0,73,66),P('Hans van der Haar','FV',26,71,74,0,1155386,0,68,52),P('Florian Sturm','FV',20,68,76,0,470943,0,55,38),P('Thomas Buus Nielsen','FV',24,67,72,0,1045161,0,67,38),P('Paskal Grünwald','KL',19,61,74,0,0,0,42,37),P('Didier Frenay','OS',35,58,72,0,0,0,66,50),P('Michael Grünwald','OS',19,47,58,0,0,0,37,37),P('Dietmar Hiden','OS',19,46,66,0,0,0,37,37),P('Mario Weissenberger','OS',19,46,49,0,0,0,37,37)
        ] },
      { id: 'AUT_RAP', short: 'RAP', name: 'Rapid Wien', stadium: 'Gerhard Hanappi', reputation: 72, budget: 5.5, kit1: ['#16a34a', '#ffffff'], kit2: ['#dc2626', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Ladislav Maier','KL',35,77,80,0,517981,0,81,67),P('Helge Payer','KL',21,70,75,0,36089,0,62,37),P('Krzysztof Ratajczyk','DEF',27,78,82,0,904188,0,77,70),P('Peter Schöttel','DEF',34,75,80,0,115704,0,74,62),P('Günther Schiesswald','DEF',27,75,79,0,57680,0,67,38),P('Thomas Zingler','DEF',30,74,77,0,40326,0,62,37),P('Oliver Freund','OS',31,75,77,0,38286,0,66,38),P('Markus Hiden','OS',23,75,82,0,615737,0,74,59),P('Jürgen Saler','OS',23,74,79,0,103433,0,64,39),P('Andreas Lagonikakis','OS',29,74,78,0,86684,0,68,39),P('Erbay Ümit','OS',20,72,77,0,44850,0,65,39),P('Jürgen Kauz','OS',26,71,78,0,64277,0,70,38),P('René Wagner','FV',28,77,83,0,445026,0,79,51),P('Mario Prisc','FV',27,75,78,0,959512,0,65,62),P('Roman Wallner','FV',19,75,85,0,207709,0,72,39),P('Gaston Taument','FV',30,74,79,0,56074,0,72,39),P('Ante Jažić','OS',25,70,78,0,618096,0,72,62),P('Gernot Messner','OS',20,69,81,0,294039,0,59,52)
        ] },
      { id: 'AUT_RIE', short: 'RIE', name: 'SV Ried', stadium: 'Rieder Stadion', reputation: 64, budget: 2.4, kit1: ['#16a34a', '#111827'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Milan Oraze','KL',34,74,76,0,45500,0,64,39),P('Günter Steininger','DEF',27,74,76,0,138924,0,76,52),P('Alexander Jank','DEF',26,72,75,0,55430,0,64,39),P('Herwig Drechsel','OS',28,75,78,0,55331,0,67,39),P('Mario Stieglmeier','OS',25,74,78,0,221389,0,75,51),P('Michael Angerschmid','OS',27,74,76,0,50679,0,69,39),P('Manuel Ortlecher','OS',21,69,76,0,59550,0,64,37),P('Konstantin Wawra','OS',22,68,78,0,35089,0,67,39),P('Muhammet Akagündüz','FV',23,75,80,0,326503,0,74,51),P('Zeljko Radovic','FV',27,74,79,0,91163,0,72,39),P('Christophe Lauwers','FV',28,74,77,0,705176,0,74,63),P('Hannes Forster','FV',21,70,72,0,63836,0,70,39)
        ] },
      { id: 'AUT_ADM', short: 'ADM', name: 'Admira Wacker', stadium: 'Südstadt', reputation: 63, budget: 2.3, kit1: ['#111827', '#dc2626'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Oleg Suslov','KL',32,68,77,0,530047,0,62,37),P('Michael Hatz','DEF',30,74,79,0,925383,0,77,67),P('Markus Katzer','DEF',21,69,75,0,583497,0,67,38),P('Rashid Rakhimov','OS',36,74,76,0,80283,0,65,59),P('Peter Stöger','OS',35,73,77,0,324788,0,72,62),P('Herbert Linimair','OS',29,72,74,0,769235,0,67,38),P('Rade Trifkovic','OS',26,70,72,0,1106768,0,70,39),P('Armando Mlinar','OS',30,69,71,0,935158,0,66,37),P('Matthias Brandmayer','OS',21,68,68,0,486432,0,64,39),P('Kliton Bozgo','FV',29,73,76,0,470041,0,62,37),P('Ali Latifi','FV',25,69,73,0,551376,0,59,38),P('Robert Stessl','FV',19,60,66,0,144148,0,44,39),P('Alexander Ziervogel','OS',20,63,66,0,31192,0,40,38),P('Mario Feurer','OS',19,62,80,0,136213,0,45,39)
        ] }
    ]
  });
})(window.FGM);

