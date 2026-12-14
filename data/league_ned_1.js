(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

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
          P('Fred Grim','KL',36,76), P('Joey Didulica','KL',23,73), P('Hatem Trabelsi','DEF',24,78),
          P('Cristian Chivu','DEF',20,82), P('Petri Pasanen','DEF',20,76), P('Maxwell','DEF',20,76),
          P('John Heitinga','DEF',17,71), P('André Bergdølmo','DEF',29,74), P('Tomáš Galásek','OS',28,78),
          P('Rafael van der Vaart','OS',18,81), P('Steven Pienaar','OS',19,74), P('Wesley Sneijder','OS',17,71),
          P('Andy van der Meyde','OS',21,78), P('Richard Witschge','OS',31,73), P('Abubakari Yakubu','OS',19,72),
          P('Zlatan Ibrahimović','FV',19,80), P('Mido','FV',18,78), P('Nikos Machlas','FV',28,76),
          P('Wamberto','FV',26,75)
        ]
      },
      {
        id: 'NED_PSV', short: 'PSV', name: 'PSV Eindhoven', stadium: 'Philips Stadion',
        reputation: 82, budget: 15, kit1: ['#dc2626', '#ffffff'], kit2: ['#1e293b', '#facc15'], pattern: 'stripe',
        players: [
          P('Ronald Waterreus','KL',31,79), P('Patrick Lodewijks','KL',34,71), P('Kasper Bøgelund','DEF',20,74),
          P('Kevin Hofland','DEF',22,79), P('André Ooijer','DEF',27,78), P('Jan Heintze','DEF',38,74),
          P('Wilfred Bouma','DEF',23,77), P('Ernest Faber','DEF',30,72), P('Mark van Bommel','OS',24,84),
          P('Johann Vogel','OS',24,77), P('John de Jong','OS',24,75), P('Dennis Rommedahl','OS',23,78),
          P('Theo Lucius','OS',24,72), P('Adil Ramzi','OS',24,73), P('Arjen Robben','OS',17,73),
          P('Mateja Kežman','FV',22,82), P('Jan Vennegoor of Hesselink','FV',22,78), P('Arnold Bruggink','FV',24,76),
          P('Georgi Gakhokidze','OS',25,72)
        ]
      },
      {
        id: 'NED_FEY', short: 'FEY', name: 'Feyenoord', stadium: 'De Kuip',
        reputation: 82, budget: 14, kit1: ['#dc2626', '#ffffff'], kit2: ['#111827', '#eab308'], pattern: 'half',
        players: [
          P('Edwin Zoetebier','KL',31,77), P('Henk Timmer','KL',29,72), P('Christian Gyan','DEF',22,74),
          P('Kees van Wonderen','DEF',32,76), P('Patrick Paauwe','DEF',25,78), P('Tomasz Rząsa','DEF',28,75),
          P('Ferry de Haan','DEF',29,72), P('Glenn Loovens','DEF',17,67), P('Paul Bosvelt','OS',31,79),
          P('Shinji Ono','OS',21,80), P('Brett Emerton','OS',22,79), P('Bonaventure Kalou','OS',23,78),
          P('Igor Korneev','OS',33,72), P('Robin van Persie','FV',18,75), P('Pierre van Hooijdonk','FV',31,84),
          P('Jon Dahl Tomasson','FV',25,82), P('Johan Elmander','FV',20,73), P('Leonardo','OS',18,71)
        ]
      },
      {
        id: 'NED_HEE', short: 'HEE', name: 'SC Heerenveen', stadium: 'Abe Lenstra',
        reputation: 74, budget: 6.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Hans Vonk','KL',31,74), P('Harmen Kuperus','KL',24,65), P('Ronnie Venema','DEF',26,68),
          P('Tieme Klompe','DEF',25,71), P('Jeroen Heubach','DEF',26,69), P('Petter Hansson','DEF',24,71),
          P('Arek Radomski','OS',24,71), P('Mika Nurmela','OS',29,72), P('Daniel Jensen','OS',22,73),
          P('Mika Väyrynen','OS',19,70), P('Gerard Sibon','FV',27,73), P('Marcus Allbäck','FV',28,77),
          P('Anthony Lurling','FV',24,75), P('Romano Denneboom','FV',20,70), P('Klaas-Jan Huntelaar','FV',18,65),
          P('Jeffrey Talan','OS',29,72), P('Santi Kolk','OS',19,67), P('Thomas Prager','OS',16,61)
        ]
      },
      {
        id: 'NED_VIT', short: 'VIT', name: 'Vitesse Arnhem', stadium: 'GelreDome',
        reputation: 75, budget: 8, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'stripe',
        players: [
          P('Dragoslav Jevrić','KL',27,75), P('Jim van Fessem','KL',26,66), P('Tim Cornelisse','DEF',23,71),
          P('Marian Zeman','DEF',27,70), P('Dejan Stefanović','DEF',26,74), P('Ruud Knol','DEF',20,67),
          P('Michael Jansen','DEF',17,62), P('Theo Janssen','OS',20,72), P('Mahamadou Diarra','OS',20,77),
          P('Nicky Hofs','OS',18,67), P('Evgeniy Levchenko','OS',23,69), P('Didier Martel','OS',29,71),
          P('Matthew Amoah','FV',20,75), P('Nikos Machlas','FV',28,74), P('Victor Sikora','FV',23,74),
          P('Émile Mbamba','FV',18,68), P('Bob Peeters','FV',27,72), P('Gert Claessens','OS',29,69)
        ]
      },
      {
        id: 'NED_NAC', short: 'NAC', name: 'NAC Breda', stadium: 'Rat Verlegh',
        reputation: 70, budget: 4.5, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'diag',
        players: [
          P('Gábor Babos','KL',26,73), P('Marko Zaremba','KL',24,62), P('Rob Penders','DEF',25,68),
          P('Csaba Fehér','DEF',25,69), P('Patrick Zwaanswijk','DEF',26,68), P('Arne Slot','OS',22,68),
          P('Alfred Schreuder','OS',28,69), P('Tamás Pető','OS',27,68), P('Regillio Simons','FV',28,68),
          P('Earnie Stewart','OS',32,73), P('Orlando Engelaar','OS',21,69), P('Ali Boussaboun','FV',22,71),
          P('Cristiano','FV',20,70), P('Glen Salmon','FV',23,69), P('Nebojša Gudelj','DEF',32,67),
          P('Kevin Bobson','OS',20,66), P('Marcel Koning','OS',26,65), P('Mark Schenning','DEF',30,66)
        ]
      },
      {
        id: 'NED_UTR', short: 'UTR', name: 'FC Utrecht', stadium: 'Galgenwaard',
        reputation: 73, budget: 6, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'diag',
        players: [
          P('Harald Wapenaar','KL',31,73), P('René Ponk','KL',26,65), P('Patrick Zwaanswijk','DEF',26,71),
          P('Alje Schut','DEF',20,66), P('Stijn Vreven','DEF',28,71), P('Jean-Paul de Jong','OS',30,71),
          P('Pascal Bosschaart','DEF',21,70), P('Dave van den Bergh','OS',25,71), P('Stefaan Tanghe','OS',29,72),
          P('Reinier Robbemond','OS',29,68), P('Arco Jochemsen','OS',30,68), P('Dirk Kuyt','FV',21,77),
          P('Igor Gluščević','FV',27,73), P('Paulus Roiha','FV',21,69), P('Hans van de Haar','FV',26,69),
          P('Karim Touzani','DEF',20,64), P('Joost Broerse','DEF',22,67), P('Jordy Zuidam','OS',21,64)
        ]
      },
      {
        id: 'NED_RKC', short: 'RKC', name: 'RKC Waalwijk', stadium: 'Mandemakers',
        reputation: 69, budget: 4, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Rob van Dijk','KL',32,71), P('Khalid Sinouh','KL',26,66), P('Giovanni Franken','DEF',23,66),
          P('Jochen Janssen','FV',25,68), P('Peter van den Berg','DEF',29,68), P('David Nascimento','DEF',35,66),
          P('Khalid Boulahrouz','DEF',19,67), P('Patrick van Diemen','DEF',29,66), P('Michael Lamey','DEF',21,67),
          P('Yuri Cornelisse','OS',26,69), P('Robert Fuchs','OS',26,68), P('Dejan Govedarica','OS',31,70),
          P('Serginho Greene','DEF',19,65), P('Rick Hoogendorp','FV',26,74), P('Iwan Redan','FV',21,67),
          P('Fabian de Freitas','FV',29,67), P('Garry De Graef','OS',27,65), P('Rogier Molhoek','OS',20,65)
        ]
      },
      {
        id: 'NED_NEC', short: 'NEC', name: 'NEC Nijmegen', stadium: 'De Goffert',
        reputation: 68, budget: 3.8, kit1: ['#dc2626', '#16a34a'], kit2: ['#111827', '#16a34a'], pattern: 'half',
        players: [
          P('Dennis Gentenaar','KL',25,70), P('Bas Roorda','KL',28,65), P('Jeffrey Leiwakabessy','DEF',20,65),
          P('Rob Wielaert','DEF',22,68), P('Peter Wisgerhof','DEF',21,68), P('Patrick Ax','DEF',21,65),
          P('Danny Hesp','DEF',31,66), P('Resit Schuurman','DEF',22,65), P('Youssouf Hersi','OS',19,68),
          P('Pascal de Vries','OS',29,66), P('Anton Janssen','OS',38,65), P('Dennis Schulp','FV',23,67),
          P('Frank Demouge','FV',19,67), P('Gorgy Hristov','FV',25,71), P('Jack de Gier','FV',33,69),
          P('Zoltán Kovács','FV',27,67), P('Patrick Pothuizen','DEF',29,66), P('Mike Zonneveld','OS',20,64)
        ]
      },
      {
        id: 'NED_AZ', short: 'AZ', name: 'AZ Alkmaar', stadium: 'Alkmaarderhout',
        reputation: 71, budget: 5.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Henk Timmer','KL',29,72), P('Oscar Moens','KL',28,70), P('Olaf Lindenbergh','DEF',27,69),
          P('Jan Kromkamp','DEF',21,70), P('Barry Opdam','DEF',25,71), P('Max Huiberts','FV',30,68),
          P('Michael Buskermolen','OS',29,69), P('Denny Landzaat','OS',25,75), P('Barry van Galen','OS',31,75),
          P('Kenneth Perez','OS',27,75), P('Dries Boussatta','OS',28,70), P('Robin Nelisse','FV',23,72),
          P('Ali El Khattabi','FV',24,72), P('John Bosman','FV',36,70), P('Miel Mans','DEF',24,65),
          P('Jose Fortes Rodriguez','DEF',29,67), P('Peter Wijker','DEF',30,66), P('Martijn Meerdink','OS',24,67)
        ]
      },
      {
        id: 'NED_WIL', short: 'WIL', name: 'Willem II', stadium: 'Koning Willem II',
        reputation: 71, budget: 5, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Geert De Vlieger','KL',29,74), P('Jimmy van Fessem','KL',26,64), P('Michel Kreek','DEF',30,70),
          P('Raymond Victoria','DEF',28,69), P('Joris Mathijsen','DEF',21,70), P('Nuelson Wau','DEF',20,65),
          P('Kew Jaliens','DEF',22,68), P('Tomáš Galásek','OS',28,73), P('Denny Landzaat','OS',25,74),
          P('Tarik Sektioui','OS',24,71), P('Yassine Abdellaoui','OS',26,69), P('Mariano Bombarda','FV',30,72),
          P('Cees Schapendonk','FV',26,66), P('Dmitri Shoukov','OS',25,70), P('Arno Arts','OS',32,67),
          P('Marko Muslin','OS',20,64), P('Jos van Nieuwstadt','DEF',21,65), P('Jatto Ceesay','FV',26,68)
        ]
      },
      {
        id: 'NED_TWE', short: 'TWE', name: 'FC Twente', stadium: 'Arke Stadion',
        reputation: 73, budget: 6, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Sander Boschker','KL',30,75), P('Cees Paauwe','KL',23,64), P('Jeroen Heubach','DEF',26,69),
          P('Spira Grujić','DEF',29,71), P('Patrick Pothuizen','DEF',29,68), P('Sjaak Polak','DEF',25,70),
          P('Arjan van der Laan','OS',31,70), P('Erik ten Hag','DEF',31,69), P('Kurt Van De Paar','OS',23,69),
          P('Ellery Cairo','OS',23,70), P('Simon Cziommer','OS',20,68), P('Scott Booth','FV',29,72),
          P('Jan Vennegoor of Hesselink','FV',22,74), P('Jack de Gier','FV',33,69), P('Chris De Witte','FV',23,68),
          P('André Karnebeek','DEF',29,66), P('Collins John','FV',16,62), P('Bram Bruin','OS',22,64)
        ]
      },
      {
        id: 'NED_ROD', short: 'ROD', name: 'Roda JC', stadium: 'Parkstad Limburg',
        reputation: 73, budget: 6, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'plain',
        players: [
          P('Željko Kalac','KL',28,74), P('Vladan Kujović','KL',23,66), P('Ger Senden','DEF',30,70),
          P('Mark Luijpers','DEF',30,69), P('Ramon van Haaren','DEF',28,70), P('Regilio Vrede','DEF',28,70),
          P('Humphrey Rudge','DEF',24,67), P('Marc Nygaard','FV',24,71), P('Eric Addo','OS',22,71),
          P('Garba Lawal','OS',27,72), P('Tom Soetaers','OS',21,72), P('Kevin Van Dessel','OS',22,70),
          P('Joos Valgaeren','DEF',25,71), P('Yannis Anastasiou','FV',28,74), P('Bob Peeters','FV',27,71),
          P('Bernard Tchoutang','FV',25,69), P('Gábor Torma','FV',25,68), P('Fatih Sonkaya','DEF',20,66)
        ]
      },
      {
        id: 'NED_GRA', short: 'GRA', name: 'De Graafschap', stadium: 'De Vijverberg',
        reputation: 64, budget: 3, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'hoop',
        players: [
          P('Albert van der Sleen','KL',31,65), P('Jurgen Wevers','KL',22,60), P('René Bot','DEF',22,63),
          P('Purrel Fränkel','DEF',25,64), P('Michael van der Kruis','DEF',27,62), P('Jeroen Boere','FV',33,64),
          P('Martijn Meerdink','OS',24,67), P('John van den Brom','OS',34,66), P('Dennis van der Ree','DEF',22,62),
          P('Peter van Vossen','FV',33,68), P('Rody Turpijn','OS',23,63), P('Arjan Ebbinge','DEF',26,64),
          P('Ilja van Leerdam','OS',23,62), P('Hans van de Haar','FV',26,66), P('Ruslan Valeev','OS',19,64),
          P('Joost Volmer','DEF',27,62), P('Zico Tumba','FV',27,63), P('Klaas-Jan Huntelaar','FV',18,63)
        ]
      },
      {
        id: 'NED_GRO', short: 'GRO', name: 'FC Groningen', stadium: 'Oosterpark',
        reputation: 66, budget: 3.5, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Roy Beukenkamp','KL',33,67), P('Egbert Darwinkel','KL',24,61), P('Melchior Schoenmakers','DEF',25,63),
          P('Kurt Elshot','DEF',24,64), P('Ray Fränkel','DEF',19,61), P('Paul Matthijs','OS',24,65),
          P('Sander van Gessel','OS',24,65), P('Hugo Alves Velame','OS',27,66), P('Gregoor van Dijk','OS',19,64),
          P('Martin Drent','FV',31,67), P('Hans Visser','FV',34,65), P('Ignacio Tuhuteru','OS',28,64),
          P('Mohammed Allach','DEF',27,64), P('Arjen Robben','OS',17,71), P('Glen Salmon','FV',23,66),
          P('Pius Ikedia','OS',21,67), P('Jordi Hoogstrate','OS',18,62), P('Arnold Kruiswijk','DEF',16,59)
        ]
      },
      {
        id: 'NED_BOS', short: 'BOS', name: 'FC Den Bosch', stadium: 'De Vliert',
        reputation: 61, budget: 2.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Kris Mampaey','KL',30,64), P('Stefan Postma','KL',24,63), P('Jan Michels','OS',31,63),
          P('Berry Powel','FV',21,62), P('Anton Vriesde','DEF',32,63), P('Peter Uneken','DEF',29,62),
          P('Jeroen van der Zwan','DEF',24,61), P('Koen van de Laak','OS',18,63), P('Mourad Mghizrat','FV',26,65),
          P('Bart Van Den Eede','FV',23,66), P('Henk Vos','FV',33,64), P('Stefan Jansen','FV',29,63),
          P('Rogier Molhoek','OS',20,63), P('Frederik Bouma','DEF',25,61), P('Patrick Deckers','OS',24,61),
          P('Pieter Collen','DEF',21,63), P('Erwin Koen','FV',23,63), P('Theo Lucius','OS',24,64)
        ]
      },
      {
        id: 'NED_SPA', short: 'SPA', name: 'Sparta Rotterdam', stadium: 'Het Kasteel',
        reputation: 64, budget: 3, kit1: ['#dc2626', '#ffffff'], kit2: ['#111827', '#dc2626'], pattern: 'stripe',
        players: [
          P('Frank Kooiman','KL',31,66), P('Victor Kros','KL',20,60), P('Marilia','DEF',26,64),
          P('Dave van der Meer','DEF',28,63), P('Dwight Tiendalli','DEF',15,58), P('Sander van Gessel','OS',24,64),
          P('Silvan Inia','OS',32,64), P('David Mendes da Silva','OS',19,65), P('Michel Langerak','OS',33,64),
          P('Bram Marbus','FV',29,65), P('Aron Winter','OS',34,70), P('Ali El Khattabi','FV',24,67),
          P('Nourdin Boukhari','OS',21,68), P('Rui Monteiro','OS',24,63), P('Danny Koevermans','FV',22,65),
          P('Anders Nielsen','FV',28,64), P('Elbekay Bouchiba','OS',22,63), P('Tom Sier','DEF',27,62)
        ]
      },
      {
        id: 'NED_FOR', short: 'FOR', name: 'Fortuna Sittard', stadium: 'Wagner & Partners',
        reputation: 61, budget: 2.5, kit1: ['#facc15', '#16a34a'], kit2: ['#16a34a', '#facc15'], pattern: 'plain',
        players: [
          P('Ruud Hesp','KL',35,68), P('Edwin van der Meer','KL',26,60), P('Robert Roest','DEF',32,63),
          P('Erwin Vanderbroeck','DEF',33,62), P('Jochem van der Hoeven','DEF',25,61), P('Joos Valgaeren','DEF',25,64),
          P('Kevin Hofland','DEF',22,65), P('Mark van Bommel','OS',24,66), P('Jan van Halst','OS',32,64),
          P('Marco Boogers','FV',34,63), P('Ronald Hamming','FV',27,65), P('Dennis Gerritsen','FV',27,63),
          P('Rolf Landerl','OS',25,63), P('Marcel Akerboom','DEF',19,60), P('Gertjan Tamerus','FV',20,62),
          P('Regillio Simons','FV',28,64), P('Pascal Averdijk','OS',26,61), P('Joost Volmer','DEF',27,61)
        ]
      }
    ]
  });
})(window.FGM);