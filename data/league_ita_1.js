(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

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
          P('Gianluigi Buffon','KL',23,88), P('Fabián Carini','KL',21,72), P('Lilian Thuram','DEF',29,86),
          P('Ciro Ferrara','DEF',34,81), P('Paolo Montero','DEF',30,84), P('Gianluca Pessotto','DEF',31,79),
          P('Mark Iuliano','DEF',28,79), P('Igor Tudor','DEF',23,80), P('Gianluca Zambrotta','OS',24,83),
          P('Edgar Davids','OS',28,86), P('Alessio Tacchinardi','OS',26,81), P('Pavel Nedvěd','OS',29,88),
          P('Antonio Conte','OS',32,78), P('Enzo Maresca','OS',21,72), P('Cristian Zenoni','DEF',24,73),
          P('Alessandro Del Piero','FV',26,89), P('David Trezeguet','FV',23,87), P('Marcelo Salas','FV',26,82),
          P('Marcelo Zalayeta','FV',22,74), P('Nicola Amoruso','FV',27,73)
        ]
      },
      {
        id: 'ITA_ROM', short: 'ROM', name: 'AS Roma', stadium: 'Stadio Olimpico',
        reputation: 88, budget: 24, kit1: ['#7f1d1d', '#facc15'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Francesco Antonioli','KL',31,80), P('Ivan Pelizzoli','KL',20,73), P('Cafu','DEF',31,86),
          P('Walter Samuel','DEF',23,86), P('Jonathan Zebina','DEF',23,77), P('Vincent Candela','DEF',27,82),
          P('Aldair','DEF',35,78), P('Christian Panucci','DEF',28,80), P('Emerson','OS',25,85),
          P('Damiano Tommasi','OS',27,80), P('Francisco Lima','OS',30,75), P('Marcos Assunção','OS',25,77),
          P('Gianni Guigou','OS',26,74), P('Francesco Totti','OS',24,90), P('Antonio Cassano','FV',19,81),
          P('Gabriel Batistuta','FV',32,87), P('Vincenzo Montella','FV',27,85), P('Marco Delvecchio','FV',28,79),
          P('Abel Balbo','FV',35,71)
        ]
      },
      {
        id: 'ITA_INT', short: 'INT', name: 'Inter Milan', stadium: 'San Siro',
        reputation: 88, budget: 30, kit1: ['#1d4ed8', '#111827'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Francesco Toldo','KL',29,86), P('Alberto Fontana','KL',34,72), P('Javier Zanetti','DEF',28,86),
          P('Iván Córdoba','DEF',25,84), P('Marco Materazzi','DEF',28,81), P('Vratislav Greško','DEF',24,72),
          P('Dario Šimić','DEF',25,76), P('Francesco Coco','DEF',24,76), P('Luigi Di Biagio','OS',30,81),
          P('Cristiano Zanetti','OS',24,79), P('Clarence Seedorf','OS',25,84), P('Sérgio Conceição','OS',26,81),
          P('Stéphane Dalmat','OS',22,76), P('Emre Belözoğlu','OS',20,79), P('Okan Buruk','OS',27,75),
          P('Christian Vieri','FV',28,89), P('Ronaldo','FV',24,90), P('Álvaro Recoba','FV',25,85),
          P('Mohamed Kallon','FV',21,77), P('Nicola Ventola','FV',23,75)
        ]
      },
      {
        id: 'ITA_MIL', short: 'MIL', name: 'AC Milan', stadium: 'San Siro',
        reputation: 89, budget: 32, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Christian Abbiati','KL',24,81), P('Dida','KL',27,80), P('Cosmin Contra','DEF',25,78),
          P('Paolo Maldini','DEF',33,87), P('Alessandro Costacurta','DEF',35,79), P('Martin Laursen','DEF',24,77),
          P('Kakha Kaladze','DEF',23,80), P('Thomas Helveg','DEF',30,76), P('Roque Júnior','DEF',25,76),
          P('Gennaro Gattuso','OS',23,83), P('Demetrio Albertini','OS',30,82), P('Massimo Ambrosini','OS',24,79),
          P('Andrea Pirlo','OS',22,82), P('Rui Costa','OS',29,87), P('Serginho','OS',30,81),
          P('Cristian Brocchi','OS',25,72), P('Andriy Shevchenko','FV',24,89), P('Filippo Inzaghi','FV',28,86),
          P('José Mari','FV',22,74), P('Javi Moreno','FV',26,74)
        ]
      },
      {
        id: 'ITA_LAZ', short: 'LAZ', name: 'SS Lazio', stadium: 'Stadio Olimpico',
        reputation: 86, budget: 22, kit1: ['#38bdf8', '#ffffff'], kit2: ['#1e3a8a', '#38bdf8'], pattern: 'plain',
        players: [
          P('Angelo Peruzzi','KL',31,84), P('Luca Marchegiani','KL',35,73), P('Jaap Stam','DEF',29,87),
          P('Alessandro Nesta','DEF',25,88), P('Fernando Couto','DEF',32,80), P('Giuseppe Favalli','DEF',29,77),
          P('Giuseppe Pancaro','DEF',30,76), P('Siniša Mihajlović','DEF',32,81), P('Gaizka Mendieta','OS',27,83),
          P('Dejan Stanković','OS',22,82), P('Diego Simeone','OS',31,81), P('Stefano Fiore','OS',26,81),
          P('Karel Poborský','OS',29,79), P('Dino Baggio','OS',30,76), P('Giuliano Giannichedda','OS',26,75),
          P('Hernán Crespo','FV',26,87), P('Claudio López','FV',27,84), P('Simone Inzaghi','FV',25,75),
          P('Lucas Castromán','OS',20,73)
        ]
      },
      {
        id: 'ITA_CHI', short: 'CHI', name: 'Chievo Verona', stadium: 'Marcantonio Bentegodi',
        reputation: 73, budget: 6, kit1: ['#facc15', '#1d4ed8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Cristiano Lupatelli','KL',23,75), P('Sergio Marcon','KL',31,66), P('Fabio Moro','DEF',26,71),
          P('Nicola Legrottaglie','DEF',24,75), P('Maurizio D\'Angelo','DEF',31,69), P('Salvatore Lanna','DEF',25,72),
          P('Lorenzo D\'Anna','DEF',29,70), P('Christian Manfredini','OS',26,74), P('Eugenio Corini','OS',31,78),
          P('Simone Perrotta','OS',23,77), P('Eriberto','OS',22,76), P('Daniele Franceschini','OS',25,69),
          P('Simone Barone','OS',23,70), P('Bernardo Corradi','FV',25,78), P('Massimo Marazzina','FV',27,76),
          P('Federico Cossato','FV',29,70), P('Luigi Beghetto','FV',28,67), P('Morris Carrozzieri','DEF',20,64)
        ]
      },
      {
        id: 'ITA_BOL', short: 'BOL', name: 'Bologna FC', stadium: 'Renato Dall\'Ara',
        reputation: 75, budget: 8, kit1: ['#dc2626', '#1e3a8a'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Gianluca Pagliuca','KL',34,81), P('Ferdinando Coppola','KL',23,67), P('Marcello Castellini','DEF',28,72),
          P('Salvatore Fresi','DEF',28,74), P('Emanuele Brioschi','DEF',26,69), P('Cristian Zaccardo','DEF',19,70),
          P('Pierre Womé','DEF',22,74), P('Fabio Pecchia','OS',28,73), P('Matteo Brighi','OS',20,76),
          P('Renato Olive','OS',30,69), P('Lamberto Zauli','OS',30,75), P('Carlo Nervo','OS',29,73),
          P('Tomas Locatelli','OS',25,72), P('Jonathan Binotto','OS',26,69), P('Julio Cruz','FV',26,79),
          P('Giuseppe Signori','FV',33,81), P('Claudio Bellucci','FV',26,72), P('Giacomo Cipriani','FV',20,67)
        ]
      },
      {
        id: 'ITA_PER', short: 'PER', name: 'Perugia', stadium: 'Renato Curi',
        reputation: 72, budget: 6.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Óscar Córdoba','KL',31,79), P('Andrea Mazzantini','KL',33,67), P('Zé Maria','DEF',28,75),
          P('Marco Di Loreto','DEF',26,71), P('Traianos Dellas','DEF',25,75), P('Fabio Grosso','DEF',23,72),
          P('Sean Sogliano','DEF',30,67), P('Rahman Rezaei','DEF',26,69), P('Fabio Liverani','OS',25,76),
          P('Giovanni Tedesco','OS',29,73), P('Manuele Blasi','OS',21,72), P('Massimiliano Fusani','OS',21,67),
          P('Ahn Jung-hwan','FV',25,75), P('Zisis Vryzas','FV',27,74), P('Fabio Bazzani','FV',24,74),
          P('Fabrizio Miccoli','FV',22,73), P('Roberto Sosa','FV',26,71), P('Davide Baiocco','OS',26,69)
        ]
      },
      {
        id: 'ITA_ATA', short: 'ATA', name: 'Atalanta', stadium: 'Atleti Azzurri d\'Italia',
        reputation: 73, budget: 7.5, kit1: ['#1d4ed8', '#111827'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Massimo Taibi','KL',31,75), P('Alberto Fontana','KL',26,66), P('Damiano Zenoni','DEF',24,74),
          P('Luigi Sala','DEF',27,73), P('Massimo Carrera','DEF',37,71), P('Gianpaolo Bellini','DEF',21,70),
          P('Cesare Natali','DEF',22,68), P('Luciano Zauri','DEF',23,74), P('Ousmane Dabo','OS',24,75),
          P('Massimo Donati','OS',20,73), P('Cristiano Doni','OS',28,80), P('Alex Pinardi','OS',21,69),
          P('Vinicio Espinal','OS',19,65), P('Pierluigi Orlandini','OS',28,69), P('Gianni Comandini','FV',24,73),
          P('Fausto Rossini','FV',23,71), P('Luca Saudati','FV',23,71), P('Corrado Colombo','FV',22,67)
        ]
      },
      {
        id: 'ITA_PAR', short: 'PAR', name: 'Parma AC', stadium: 'Ennio Tardini',
        reputation: 81, budget: 18, kit1: ['#facc15', '#1d4ed8'], kit2: ['#ffffff', '#111827'], pattern: 'hoop',
        players: [
          P('Sébastien Frey','KL',21,81), P('Cláudio Taffarel','KL',35,75), P('Fabio Cannavaro','DEF',27,88),
          P('Néstor Sensini','DEF',34,78), P('Matteo Ferrari','DEF',21,77), P('Aimo Diana','DEF',23,74),
          P('Antonio Benarrivo','DEF',33,74), P('Luigi Sartor','DEF',26,72), P('Sabri Lamouchi','OS',29,78),
          P('Matías Almeyda','OS',27,81), P('Johan Micoud','OS',28,81), P('Hidetoshi Nakata','OS',24,82),
          P('Stephen Appiah','OS',20,75), P('Júnior','DEF',28,76), P('Marco Marchionni','OS',21,74),
          P('Marco Di Vaio','FV',25,82), P('Savo Milošević','FV',27,79), P('Emiliano Bonazzoli','FV',22,73),
          P('Adriano','FV',19,75)
        ]
      },
      {
        id: 'ITA_TOR', short: 'TOR', name: 'Torino', stadium: 'Delle Alpi',
        reputation: 70, budget: 7, kit1: ['#7f1d1d', '#ffffff'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Luca Bucci','KL',32,73), P('Stefano Sorrentino','KL',22,66), P('Daniele Delli Carri','DEF',29,69),
          P('Gianluca Comotto','DEF',22,70), P('Fabio Galante','DEF',27,71), P('Giovanni Lopez','DEF',34,67),
          P('Federico Balzaretti','DEF',19,65), P('Antonino Asta','OS',30,73), P('Simone Vergassola','OS',25,71),
          P('Fabio Tricarico','OS',22,67), P('Vincenzo Sommese','OS',25,67), P('Diego De Ascentis','OS',25,70),
          P('Pinga','OS',20,69), P('Cristiano Lucarelli','FV',25,77), P('Marco Ferrante','FV',30,75),
          P('Corrado Grabbi','FV',26,69), P('Franco Semioli','OS',21,67), P('Krunoslav Jurčić','OS',31,67)
        ]
      },
      {
        id: 'ITA_PIA', short: 'PIA', name: 'Piacenza', stadium: 'Leonardo Garilli',
        reputation: 68, budget: 5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Matteo Guardalben','KL',27,73), P('Paolo Orlandoni','KL',29,65), P('Gianluca Lamacchi','DEF',27,67),
          P('Hugo Campagnaro','DEF',21,68), P('Vittorio Tosto','DEF',27,67), P('Alessandro Lucarelli','DEF',24,69),
          P('Nicola Boselli','DEF',26,65), P('Eusebio Di Francesco','OS',31,72), P('Sergio Volpi','OS',27,74),
          P('Enzo Maresca','OS',21,72), P('Matuzalém','OS',21,73), P('Carmine Gautieri','OS',31,71),
          P('Paolo Poggi','FV',30,72), P('Dario Hübner','FV',34,80), P('Nicola Caccia','FV',31,71),
          P('Amauri','FV',21,67), P('Stefano Sacchetti','DEF',29,66), P('Rocco Sabato','DEF',19,62)
        ]
      },
      {
        id: 'ITA_BRE', short: 'BRE', name: 'Brescia', stadium: 'Mario Rigamonti',
        reputation: 73, budget: 7, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'diag',
        players: [
          P('Luca Castellazzi','KL',26,75), P('Federico Agliardi','KL',18,63), P('Daniele Bonera','DEF',20,75),
          P('Alessandro Calori','DEF',35,71), P('Vittorio Mero','DEF',27,69), P('Amedeo Mangone','DEF',33,70),
          P('Fabio Petruzzi','DEF',30,69), P('Gilberto Martínez','DEF',21,72), P('Pep Guardiola','OS',30,81),
          P('Jonathan Bachini','OS',26,71), P('Antonio Filippini','OS',28,72), P('Emanuele Filippini','OS',28,72),
          P('Federico Giunti','OS',30,71), P('Roberto Baggio','FV',34,87), P('Luca Toni','FV',24,78),
          P('Igli Tare','FV',28,74), P('Andrea Caracciolo','FV',19,68), P('Marius Stankevičius','DEF',20,66)
        ]
      },
      {
        id: 'ITA_UDI', short: 'UDI', name: 'Udinese', stadium: 'Friuli',
        reputation: 74, budget: 9, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Morgan De Sanctis','KL',24,75), P('Luigi Turci','KL',31,71), P('Valerio Bertotto','DEF',28,75),
          P('Mohammed Gargo','DEF',26,71), P('Alejandro Caballero','DEF',22,69), P('Thomas Manfredini','DEF',21,69),
          P('Marek Jankulovski','DEF',24,77), P('Alessandro Pierini','DEF',28,71), P('Giuliano Giannichedda','OS',26,72),
          P('Giampiero Pinzi','OS',20,72), P('David Pizarro','OS',21,79), P('Martin Jørgensen','OS',25,76),
          P('Marcos Paulo','OS',24,69), P('Alberto','OS',26,70), P('Roberto Muzzi','FV',29,78),
          P('Vincenzo Iaquinta','FV',21,75), P('Roberto Sosa','FV',26,73), P('David Di Michele','FV',25,74)
        ]
      },
      {
        id: 'ITA_VER', short: 'VER', name: 'Hellas Verona', stadium: 'Marcantonio Bentegodi',
        reputation: 69, budget: 5.5, kit1: ['#1d4ed8', '#facc15'], kit2: ['#facc15', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Fabrizio Ferron','KL',35,71), P('Gianluca Pegolo','KL',20,64), P('Massimo Oddo','DEF',25,74),
          P('Anthony Šerić','DEF',22,71), P('Paolo Cannavaro','DEF',20,69), P('Natale Gonnella','DEF',25,66),
          P('Martin Laursen','DEF',24,73), P('Giuseppe Colucci','OS',20,67), P('Mauro Camoranesi','OS',24,78),
          P('Leonardo Colucci','OS',28,69), P('Vincenzo Italiano','OS',23,69), P('Marco Cassetti','OS',24,68),
          P('Adrian Mutu','FV',22,79), P('Alberto Gilardino','FV',19,71), P('Mario Frick','FV',26,72),
          P('Adaílton','FV',24,72), P('Emiliano Salvetti','OS',27,68), P('Marco Zanchi','DEF',24,69)
        ]
      },
      {
        id: 'ITA_LEC', short: 'LEC', name: 'US Lecce', stadium: 'Via del Mare',
        reputation: 66, budget: 4.5, kit1: ['#dc2626', '#facc15'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Antonio Chimenti','KL',31,72), P('Generoso Rossi','KL',22,64), P('Alberto Savino','DEF',28,66),
          P('Lorenzo Stovini','DEF',24,68), P('Juarez','DEF',27,68), P('Max Tonetto','DEF',26,70),
          P('Gheorghe Popescu','DEF',33,73), P('Rodolfo Giorgetti','OS',29,66), P('Guillermo Giacomazzi','OS',23,72),
          P('Alessandro Conticchio','OS',27,67), P('Cristian Ledesma','OS',18,65), P('Luigi Piangerelli','OS',28,68),
          P('Javier Chevantón','FV',21,76), P('Mirko Vučinić','FV',17,65), P('Davor Vugrinec','FV',26,73),
          P('Valeri Bojinov','FV',15,61), P('Axel Konan','FV',18,64), P('Andrea Soncin','FV',22,65)
        ]
      },
      {
        id: 'ITA_FIO', short: 'FIO', name: 'Fiorentina', stadium: 'Artemio Franchi',
        reputation: 74, budget: 3.5, kit1: ['#6d28d9', '#ffffff'], kit2: ['#ffffff', '#6d28d9'], pattern: 'plain',
        players: [
          P('Alex Manninger','KL',24,73), P('Giuseppe Taglialatela','KL',32,68), P('Daniele Adani','DEF',27,71),
          P('Moreno Torricelli','DEF',31,71), P('Alessandro Pierini','DEF',28,69), P('Emiliano Moretti','DEF',20,67),
          P('Andrea Tarozzi','DEF',27,66), P('Sandro Cois','OS',29,69), P('Angelo Di Livio','OS',35,74),
          P('Christian Amoroso','OS',24,68), P('Domenico Morfeo','OS',25,75), P('Marco Rossi','OS',23,68),
          P('Amaral','OS',28,70), P('Enrico Chiesa','FV',30,82), P('Nuno Gomes','FV',25,79),
          P('Predrag Mijatović','FV',32,74), P('Adriano','FV',19,74), P('Maurizio Ganz','FV',32,69)
        ]
      },
      {
        id: 'ITA_VEN', short: 'VEN', name: 'Venezia', stadium: 'Pier Luigi Penzo',
        reputation: 63, budget: 4, kit1: ['#16a34a', '#ea580c'], kit2: ['#ffffff', '#16a34a'], pattern: 'half',
        players: [
          P('Francesco Rossi','KL',27,65), P('Generoso Rossi','KL',22,64), P('Simone Pavan','DEF',27,66),
          P('Joachim Björklund','DEF',30,70), P('Bilica','DEF',22,66), P('Andrea Bettarini','DEF',27,63),
          P('Kewullay Conteh','DEF',23,64), P('Simone Bonomi','DEF',20,61), P('Stefano Morrone','OS',22,68),
          P('Daniel Andersson','OS',24,70), P('Sergio Marcon','OS',26,64), P('Ighli Vannucchi','OS',24,70),
          P('Fabio Rossitto','OS',29,67), P('Filippo Maniero','FV',28,74), P('Arturo Di Napoli','FV',27,69),
          P('Federico Magallanes','FV',24,70), P('Massimo Taibi','KL',31,66), P('Marco Valentino','DEF',24,61)
        ]
      }
    ]
  });
})(window.FGM);