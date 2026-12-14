(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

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
          P('Mogens Krogh','KL',37,73), P('Casper Ankergren','KL',21,65), P('Dan Anton Johansen','DEF',22,69),
          P('Per Nielsen','DEF',27,73), P('Auri Skarbalius','DEF',28,70), P('Søren Colding','DEF',29,72),
          P('Thomas Rasmussen','DEF',24,69), P('Kim Daugaard','OS',27,72), P('Morten Wieghorst','OS',30,74),
          P('Martin Retov','OS',21,69), P('Mads Jørgensen','OS',22,73), P('Krister Nordin','OS',33,70),
          P('Thomas Lindrup','OS',25,68), P('Mikkel Jensen','OS',24,68), P('Peter Madsen','FV',23,76),
          P('Ruben Bagger','FV',29,73), P('Mattias Jonson','FV',27,76), P('Kaspar Dalgas','FV',25,72)
        ]
      },
      {
        id: 'DEN_FCK', short: 'FCK', name: 'FC København', stadium: 'Parken',
        reputation: 75, budget: 7, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#111827', '#ffffff'], pattern: 'plain',
        players: [
          P('Rune Pedersen','KL',21,70), P('Magnus Kihlstedt','KL',29,73), P('Bo Svensson','DEF',22,72),
          P('Martin Albrechtsen','DEF',21,73), P('Niclas Jensen','DEF',27,76), P('Diego Tur','DEF',29,70),
          P('Thomas Røll','OS',24,72), P('Christian Poulsen','OS',21,77), P('Peter Nielsen','OS',33,73),
          P('Ståle Solbakken','OS',33,74), P('Michael Mio Nielsen','OS',36,69), P('Bora Živković','DEF',26,69),
          P('Sibusiso Zuma','FV',26,77), P('Todi Jónsson','FV',29,74), P('Heine Fernandez','FV',35,72),
          P('Peter Møller','FV',29,75), P('Jörgen Pettersson','FV',25,73), P('Carsten Fredgaard','OS',25,69)
        ]
      },
      {
        id: 'DEN_FCM', short: 'FCM', name: 'FC Midtjylland', stadium: 'SAS Arena',
        reputation: 67, budget: 3.5, kit1: ['#111827', '#dc2626'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Peter Skov-Jensen','KL',30,72), P('Anders Rasmussen','KL',25,62), P('Kristian Bak Nielsen','DEF',18,64),
          P('Jesper Mikkelsen','DEF',21,65), P('Thomas Thomasberg','OS',26,67), P('Razak Pimpong','FV',18,66),
          P('Søren Skriver','DEF',23,64), P('Ulrik Lindkvist','DEF',20,63), P('Claus Madsen','OS',27,66),
          P('Thomas Frandsen','OS',25,67), P('Morten Poulsen','OS',30,65), P('Mohamed Zidan','FV',19,69),
          P('Frank Kristensen','FV',24,71), P('Mads Timm','FV',16,60), P('Kenneth From','OS',24,64),
          P('Jonas Borring','OS',16,59), P('Mikkel Thygesen','OS',16,60), P('Simon Poulsen','DEF',16,60)
        ]
      },
      {
        id: 'DEN_AAB', short: 'AAB', name: 'Aalborg BK', stadium: 'Aalborg Stadion',
        reputation: 69, budget: 4, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Jimmy Nielsen','KL',24,72), P('Henrik Jørgensen','KL',26,63), P('Torben Boye','DEF',35,68),
          P('Allan Gaarde','OS',26,70), P('Jens Jessen','DEF',33,67), P('Jacob Krüger','DEF',28,66),
          P('Kleber Saarenpää','DEF',25,68), P('Henrik Rasmussen','OS',31,68), P('Ståle Solbakken','OS',33,70),
          P('Thomas Augustinussen','OS',20,68), P('Rasmus Würtz','OS',17,64), P('Mads Bro Hansen','OS',24,66),
          P('Indrek Zelinski','FV',26,70), P('Andres Oper','FV',23,72), P('Søren Frederiksen','FV',29,71),
          P('Christian Lundberg','FV',20,65), P('Martin Ericsson','OS',21,67), P('Kasper Risgård','OS',18,62)
        ]
      },
      {
        id: 'DEN_AB', short: 'AB', name: 'AB Copenhagen', stadium: 'Gladsaxe',
        reputation: 66, budget: 3, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Jan Hoffmann','KL',29,68), P('Stephan Andersen','KL',19,65), P('Martin Albrechtsen','DEF',21,69),
          P('Jan Michaelsen','OS',30,71), P('Brian Steen Nielsen','OS',32,71), P('Rasmus Daugaard','DEF',24,66),
          P('Steven Lustü','DEF',30,70), P('Nicolai Stokholm','OS',25,68), P('Peter Løvenkrands','FV',21,69),
          P('Abdul Sule','FV',26,70), P('Mohamed Al-Temyat','OS',25,66), P('Christian Høgni Jacobsen','FV',21,65),
          P('Martin Johansen','FV',29,67), P('Alex Nørlund','OS',26,66), P('Michael Johansen','OS',29,67),
          P('Tommy Schram','OS',29,64), P('Jesper Falck','DEF',31,64), P('Steffen Algreen','DEF',21,61)
        ]
      },
      {
        id: 'DEN_OB', short: 'OB', name: 'Odense BK', stadium: 'Fionia Park',
        reputation: 68, budget: 3.6, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Karim Zaza','KL',26,72), P('Arek Onyszko','KL',27,69), P('Michael Hemmingsen','DEF',33,66),
          P('Fernando Derveld','DEF',24,67), P('Steen Nedergaard','DEF',31,67), P('Andrew Tembo','OS',30,68),
          P('Mwape Miti','FV',28,72), P('Søren Berg','OS',25,69), P('Nicolai Stokholm','OS',25,67),
          P('Ulrik Laursen','DEF',25,68), P('Kaspar Dalgas','FV',25,71), P('Jeppe Curth','FV',17,62),
          P('Thomas Lindrup','OS',25,66), P('Esben Hansen','OS',20,64), P('Torben Sangild','DEF',25,64),
          P('Kenneth Møller Pedersen','OS',28,66), P('Chris Sørensen','DEF',24,64), P('Hans Henrik Andreasen','OS',22,65)
        ]
      },
      {
        id: 'DEN_ESB', short: 'EFB', name: 'Esbjerg fB', stadium: 'Esbjerg Stadion',
        reputation: 64, budget: 2.6, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Lars Winde','KL',25,67), P('Janis Krūmiņš','KL',24,60), P('Anders Møller Christensen','DEF',24,64),
          P('Nicolai Høgh','DEF',19,62), P('Jakob Poulsen','OS',18,64), P('Jan Kristiansen','OS',20,68),
          P('Jocke Persson','OS',26,67), P('Jess Thorup','FV',31,66), P('Tommy Bechmann','FV',19,67),
          P('Henrik Nielsen','FV',29,65), P('Søren Pallesen','OS',26,64), P('Kolja Afriyie','DEF',19,62),
          P('Niki Zimling','OS',16,59), P('Martin Vingaard','OS',16,59), P('Frank Hansen','DEF',18,60),
          P('Fredrik Berglund','FV',22,68), P('Peter Nymann','OS',19,62), P('Martin Jensen','DEF',23,63)
        ]
      },
      {
        id: 'DEN_VIB', short: 'VIB', name: 'Viborg FF', stadium: 'Viborg Stadion',
        reputation: 64, budget: 2.5, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Arek Onyszko','KL',27,69), P('John Alvbåge','KL',19,63), P('Morten Poulsen','DEF',29,64),
          P('Palle Sørensen','DEF',26,63), P('Ralf Pedersen','DEF',27,64), P('Thomas Andie','DEF',27,63),
          P('Jakob Glerup','OS',26,65), P('Thomas Frandsen','OS',25,66), P('Klaus Kærgård','FV',24,65),
          P('Heine Fernandez','FV',35,68), P('Steffen Højer','FV',28,71), P('Søren Frederiksen','FV',29,69),
          P('Christian Magleby','OS',23,63), P('Mikkel Rask','DEF',18,60), P('Michael Gravgaard','DEF',23,67),
          P('Martin Åslund','OS',24,65), P('Alex Nørlund','OS',26,65), P('Jesper Schultz','OS',22,62)
        ]
      },
      {
        id: 'DEN_SIL', short: 'SIF', name: 'Silkeborg IF', stadium: 'Silkeborg Stadion',
        reputation: 65, budget: 2.8, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Peter Kjær','KL',35,69), P('David Preece','KL',25,64), P('Bora Živković','DEF',26,65),
          P('Thomas Røll','OS',24,69), P('Morten Bruun','DEF',36,64), P('Jesper Thygesen','OS',31,66),
          P('Jörgen Sixten','OS',27,64), P('Henrik Pedersen','FV',26,70), P('Ibe','FV',24,65),
          P('Rajko Lekić','FV',20,64), P('Christopher Poulsen','DEF',19,61), P('Kim Olsen','FV',22,64),
          P('Peter Degn','OS',24,66), P('Brian Skaarup','DEF',30,63), P('Thomas Raun','OS',17,59),
          P('Simon Nagel','OS',16,58), P('Lars Brøgger','FV',31,64), P('Jacob Jørgensen','DEF',24,62)
        ]
      },
      {
        id: 'DEN_AGF', short: 'AGF', name: 'AGF Aarhus', stadium: 'Aarhus Stadion',
        reputation: 65, budget: 3, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1d4ed8', '#ffffff'], pattern: 'plain',
        players: [
          P('Erik Boye','KL',37,66), P('Steffen Rasmussen','KL',18,61), P('Søren Pedersen','DEF',22,64),
          P('Tom Christensen','DEF',28,64), P('Anders Kure','DEF',15,57), P('Leon Andreasen','DEF',18,63),
          P('Bo Nielsen','FV',28,66), P('John Jensen','OS',36,66), P('Stig Tøfting','OS',32,71),
          P('Nocko Joković','FV',28,66), P('Brian Steen Nielsen','OS',32,69), P('Jess Thorup','FV',31,65),
          P('Morten Petersen','DEF',22,63), P('Kasper Hjulmand','DEF',29,63), P('Thomas Hansen','OS',24,63),
          P('Morten Donnerup','OS',25,62), P('Lasse Winther','DEF',21,61), P('Henrik Tømrer','FV',26,63)
        ]
      },
      {
        id: 'DEN_LYN', short: 'LYN', name: 'Lyngby BK', stadium: 'Lyngby Stadion',
        reputation: 60, budget: 1.8, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Carsten Christensen','KL',26,63), P('Rune Pedersen','KL',21,63), P('Thomas Rytter','DEF',27,65),
          P('Dennis Cagara','DEF',16,58), P('Mikkel Beckmann','FV',17,60), P('Christian Magleby','OS',23,62),
          P('Mads Junker','FV',20,64), P('Anders Jensen','OS',24,61), P('Bosun Ayeni','OS',22,62),
          P('Carsten Hemmingsen','OS',30,64), P('Tobias Grahn','OS',21,65), P('Kasper Bøgelund','DEF',20,66),
          P('Brian Jensen','DEF',26,62), P('Thomas Seidelin','FV',23,61), P('Andreas Havlykke','FV',24,62),
          P('Kim Christensen','FV',21,61), P('Martin Birn','OS',26,60), P('Morten Bertolt','OS',17,58)
        ]
      },
      {
        id: 'DEN_VEJ', short: 'VEJ', name: 'Vejle BK', stadium: 'Vejle Stadion',
        reputation: 61, budget: 2, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Boye Habekost','KL',31,63), P('Thomas Sørensen','KL',25,65), P('Dan Sørensen','DEF',28,62),
          P('Calle Facius','DEF',29,62), P('Steffen Kielstrup','OS',16,59), P('Alex Nørlund','OS',26,64),
          P('Peter Graulund','FV',24,69), P('Jesper Søgaard','FV',26,64), P('Ulrik Balling','FV',26,64),
          P('Brian Steen Nielsen','OS',32,66), P('Kaspar Dalgas','FV',25,67), P('Kenneth Møller','OS',28,62),
          P('Jacob Laursen','DEF',29,66), P('Claus Eskildsen','DEF',26,61), P('Thomas Gravesen','OS',25,68),
          P('Martin Borre','OS',22,63), P('Allan Søgaard','DEF',23,62), P('Chris Hermansen','FV',26,64)
        ]
      }
    ]
  });
})(window.FGM);