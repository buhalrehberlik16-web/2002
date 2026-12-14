(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

  FGM.Registry.registerCountry({
    id: 'FRA', name: { tr: 'Fransa', en: 'France' },
    isEuropean: true, uefaRank: 5, clSpots: 3, uefaSpots: 3
  });

  FGM.Registry.registerLeague({
    id: 'FRA_1', countryId: 'FRA', tier: 1,
    name: { tr: 'Fransa Division 1', en: 'French Division 1' },
    reputation: 80, relegationCount: 2,
    clubs: [
      {
        id: 'FRA_LYO', short: 'LYO', name: 'Olympique Lyonnais', stadium: 'Stade de Gerland',
        reputation: 83, budget: 18, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#dc2626', '#1e3a8a'], pattern: 'stripe',
        players: [
          P('Grégory Coupet','KL',28,82), P('Angelo Hugues','KL',35,68), P('Jean-Marc Chanelet','DEF',33,71),
          P('Edmílson','DEF',25,81), P('Patrick Müller','DEF',24,78), P('Jérémie Bréchet','DEF',22,74),
          P('Christophe Delmotte','DEF',32,71), P('Cláudio Caçapa','DEF',25,77), P('Marc-Vivien Foé','OS',26,80),
          P('Philippe Violeau','OS',30,73), P('Juninho Pernambucano','OS',26,84), P('Éric Carrière','OS',28,81),
          P('Vikash Dhorasoo','OS',27,78), P('Pierre Laigle','OS',31,73), P('Steed Malbranque','OS',21,75),
          P('Sonny Anderson','FV',30,86), P('Sidney Govou','FV',22,78), P('Peguy Luyindula','FV',22,76),
          P('Frédéric Née','FV',26,72)
        ]
      },
      {
        id: 'FRA_LEN', short: 'LEN', name: 'RC Lens', stadium: 'Félix-Bollaert',
        reputation: 78, budget: 11, kit1: ['#facc15', '#dc2626'], kit2: ['#111827', '#facc15'], pattern: 'stripe',
        players: [
          P('Guillaume Warmuz','KL',31,79), P('Sébastien Chabbert','KL',23,66), P('Ferdinand Coly','DEF',27,75),
          P('Valérien Ismaël','DEF',25,75), P('Rigobert Song','DEF',25,76), P('Éric Sikora','DEF',33,71),
          P('Adama Coulibaly','DEF',20,70), P('Yoann Lachor','DEF',25,70), P('Pape Sarr','OS',23,73),
          P('Jocelyn Blanchard','OS',29,73), P('Stéphane Pédron','OS',30,74), P('Antoine Sibierski','OS',27,75),
          P('Charles-Édouard Coridon','OS',28,71), P('Seydou Keita','OS',21,72), P('El Hadji Diouf','FV',20,81),
          P('Daniel Moreira','FV',24,76), P('Lamine Sakho','FV',23,73), P('John Utaka','FV',19,71)
        ]
      },
      {
        id: 'FRA_AUX', short: 'AUX', name: 'AJ Auxerre', stadium: 'Abbé-Deschamps',
        reputation: 76, budget: 9, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1d4ed8', '#ffffff'], pattern: 'plain',
        players: [
          P('Fabien Cool','KL',29,75), P('Ronan Le Crom','KL',27,66), P('Jean-Alain Boumsong','DEF',21,77),
          P('Philippe Mexès','DEF',19,79), P('Jean-Sébastien Jaurès','DEF',23,71), P('Johan Radet','DEF',24,71),
          P('Éric Assati','DEF',26,68), P('Amdy Faye','OS',24,73), P('Yann Lachuer','OS',29,75),
          P('Khalilou Fadiga','OS',26,78), P('Teemu Tainio','OS',21,74), P('Lionel Mathis','OS',19,69),
          P('Olivier Kapo','OS',20,75), P('Djibril Cissé','FV',20,82), P('Benjani Mwaruwari','FV',23,71),
          P('Arnaud Gonzalez','FV',24,68), P('Pantxi Sirieix','OS',20,65), P('David Vandenbossche','OS',20,64)
        ]
      },
      {
        id: 'FRA_PSG', short: 'PSG', name: 'Paris Saint-Germain', stadium: 'Parc des Princes',
        reputation: 83, budget: 20, kit1: ['#1e3a8a', '#dc2626'], kit2: ['#ffffff', '#1e3a8a'], pattern: 'stripe',
        players: [
          P('Lionel Letizi','KL',28,79), P('Jérôme Alonzo','KL',28,72), P('Cristóbal','DEF',34,72),
          P('Mauricio Pochettino','DEF',29,81), P('Gabriel Heinze','DEF',23,80), P('Frédéric Déhu','DEF',28,78),
          P('Talal El Karkouri','DEF',25,71), P('Bernard Mendy','DEF',20,72), P('Didier Domi','DEF',23,71),
          P('Mikel Arteta','OS',19,76), P('Édouard Cissé','OS',23,75), P('Hugo Leal','OS',21,74),
          P('Jay-Jay Okocha','OS',28,84), P('Ronaldinho','OS',21,85), P('Laurent Leroy','FV',25,73),
          P('Nicolas Anelka','FV',22,82), P('Aloísio','FV',26,76), P('Alex Dias','FV',29,74),
          P('Bartholomew Ogbeche','FV',16,66)
        ]
      },
      {
        id: 'FRA_LIL', short: 'LIL', name: 'Lille OSC', stadium: 'Grimonprez-Jooris',
        reputation: 75, budget: 8.5, kit1: ['#dc2626', '#1e3a8a'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Grégory Wimbée','KL',30,75), P('Grégory Malicki','KL',27,66), P('Johnny Ecker','DEF',28,70),
          P('Pascal Cygan','DEF',27,75), P('Éric Abidal','DEF',21,72), P('Stéphane Pichot','DEF',25,70),
          P('Grégory Tafforeau','DEF',24,70), P('Rafael Schmitz','DEF',20,68), P('Fernando D\'Amico','OS',26,71),
          P('Sylvain N\'Diaye','OS',25,71), P('Benoît Cheyrou','OS',20,71), P('Bruno Cheyrou','OS',23,77),
          P('Christophe Landrin','OS',24,70), P('Salaheddine Bassir','FV',28,73), P('Dagui Bakari','FV',26,74),
          P('Mile Sterjovski','FV',22,71), P('Laurent Peyrelade','FV',31,68), P('Matt Moussilou','FV',19,66)
        ]
      },
      {
        id: 'FRA_BOR', short: 'BOR', name: 'Girondins de Bordeaux', stadium: 'Chaban-Delmas',
        reputation: 80, budget: 13, kit1: ['#1e3a8a', '#ffffff'], kit2: ['#ffffff', '#1e3a8a'], pattern: 'diag',
        players: [
          P('Ulrich Ramé','KL',28,81), P('Frédéric Roux','KL',28,68), P('David Jemmali','DEF',26,73),
          P('Alain Roche','DEF',33,73), P('David Sommeil','DEF',27,74), P('Jérôme Bonnissel','DEF',28,73),
          P('Marc Planus','DEF',19,66), P('Hervé Alicarte','DEF',26,70), P('Aleksei Smertin','OS',26,77),
          P('Eduardo Costa','OS',18,74), P('Vikash Dhorasoo','OS',27,77), P('Corentin Martins','OS',32,73),
          P('Camel Meriem','OS',21,75), P('Laurent Batlles','OS',25,71), P('Paulo Miranda','OS',27,69),
          P('Pauleta','FV',28,85), P('Christophe Dugarry','FV',29,80), P('Christian','FV',26,76),
          P('Pascal Feindouno','FV',20,72)
        ]
      },
      {
        id: 'FRA_TRO', short: 'TRO', name: 'Troyes AC', stadium: 'Stade de l\'Aube',
        reputation: 68, budget: 5.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Tony Heurtebis','KL',26,70), P('Ronan Le Crom','KL',27,65), P('David Hamed','DEF',27,67),
          P('Carl Tourenne','DEF',29,67), P('Mohamed Bradja','DEF',31,66), P('Pascal Renier','DEF',30,66),
          P('Sekou Berthé','DEF',23,65), P('Fabio Celestini','OS',25,73), P('Jérôme Rothen','OS',23,76),
          P('Mehdi Meniri','DEF',24,67), P('Karim Ziani','OS',19,67), P('Gharib Amzine','OS',28,69),
          P('Frédéric Danjou','DEF',26,66), P('Nicolas Goussé','FV',25,73), P('Patrice Loko','FV',31,71),
          P('Mamadou Niang','FV',21,69), P('Samuel Boutal','FV',31,67), P('Rafik Saïfi','FV',26,70)
        ]
      },
      {
        id: 'FRA_SOC', short: 'SOC', name: 'FC Sochaux', stadium: 'Auguste Bonal',
        reputation: 70, budget: 6, kit1: ['#facc15', '#1e3a8a'], kit2: ['#1e3a8a', '#facc15'], pattern: 'plain',
        players: [
          P('Teddy Richert','KL',26,73), P('Jean-Baptiste Daguet','KL',24,63), P('Maxence Flachez','DEF',29,69),
          P('Philippe Raschke','DEF',33,67), P('Sylvain Monsoreau','DEF',20,67), P('Souleymane Diawara','DEF',22,71),
          P('Omar Daf','DEF',24,71), P('Mickaël Isabey','OS',26,69), P('Benoît Pedretti','OS',20,76),
          P('Wilson Oruma','OS',24,70), P('Camel Meriem','OS',21,74), P('Jérémy Mathieu','DEF',17,63),
          P('Jaouad Zaïri','OS',19,67), P('Pierre-Alain Frau','FV',21,75), P('Francileudo Santos','FV',22,74),
          P('Mickaël Pagis','FV',28,72), P('Adel Chedli','OS',24,67), P('Guillaume Moullec','OS',21,63)
        ]
      },
      {
        id: 'FRA_MAR', short: 'OM', name: 'Olympique de Marseille', stadium: 'Vélodrome',
        reputation: 79, budget: 15, kit1: ['#ffffff', '#38bdf8'], kit2: ['#38bdf8', '#111827'], pattern: 'plain',
        players: [
          P('Vedran Runje','KL',25,77), P('Damien Grégorini','KL',22,68), P('Manuel Dos Santos','DEF',27,72),
          P('Frank Leboeuf','DEF',33,80), P('Daniel Van Buyten','DEF',23,78), P('Abdoulaye Meïté','DEF',20,69),
          P('Torsten Frings','OS',24,73), P('Piotr Świerczewski','OS',29,73), P('Brahim Hemdani','OS',23,72),
          P('Lamine Diatta','DEF',26,73), P('Salomon Olembé','OS',20,75), P('Dmitri Sychev','FV',17,69),
          P('Delfim','OS',24,71), P('Jérôme Leroy','OS',26,74), P('Ibrahima Bakayoko','FV',24,74),
          P('Fernandão','FV',23,75), P('Alfonso Pérez','FV',28,76), P('Lamine Sakho','FV',23,72),
          P('Fabrice Fiorèse','OS',26,71)
        ]
      },
      {
        id: 'FRA_NAN', short: 'NAN', name: 'FC Nantes', stadium: 'La Beaujoire',
        reputation: 78, budget: 11, kit1: ['#facc15', '#16a34a'], kit2: ['#16a34a', '#ffffff'], pattern: 'stripe',
        players: [
          P('Mickaël Landreau','KL',22,81), P('Willy Grondin','KL',26,66), P('Nicolas Laspalles','DEF',29,70),
          P('Néstor Fabbri','DEF',33,76), P('Mario Yepes','DEF',25,79), P('Sylvain Armand','DEF',21,73),
          P('Mauro Cetto','DEF',19,68), P('Éric Djemba-Djemba','OS',20,72), P('Mathieu Berson','OS',21,71),
          P('Stéphane Ziani','OS',29,75), P('Frédéric Da Rocha','OS',26,73), P('Olivier Quint','OS',29,71),
          P('Nicolas Savinaud','OS',25,70), P('Jérémy Toulalan','OS',17,64), P('Viorel Moldovan','FV',29,78),
          P('Marama Vahirua','FV',21,74), P('Pierre-Yves André','FV',27,71), P('Shiva N\'Zigou','FV',17,63)
        ]
      },
      {
        id: 'FRA_BAS', short: 'BAS', name: 'SC Bastia', stadium: 'Armand Cesari',
        reputation: 68, budget: 5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Nicolas Penneteau','KL',20,72), P('Ali Boumnijel','KL',35,69), P('Cédric Uras','DEF',24,65),
          P('Morlaye Soumah','DEF',29,69), P('Frédéric Mendy','DEF',27,67), P('Damian Manso','OS',22,69),
          P('Christophe Deguerville','DEF',31,65), P('Demetrius Ferreira','DEF',27,69), P('Michael Essien','OS',18,74),
          P('Cyril Jeunechamp','OS',25,69), P('Fabrice Jau','OS',23,66), P('Sébastien Piocelle','OS',22,66),
          P('Bernard Lambourde','DEF',30,66), P('Tony Vairelles','FV',28,73), P('Prince Daye','FV',23,68),
          P('Pierre-Yves André','FV',27,70), P('Ousmane Soumah','FV',28,66), P('Nicolas Dieuze','OS',22,66)
        ]
      },
      {
        id: 'FRA_REN', short: 'REN', name: 'Stade Rennais', stadium: 'Route de Lorient',
        reputation: 72, budget: 10, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Éric Durand','KL',36,69), P('Fabien Debec','KL',25,65), P('Julien Escudé','DEF',22,74),
          P('Lamine Diatta','DEF',26,72), P('Dominique Arribagé','DEF',30,70), P('Anthony Réveillère','DEF',21,74),
          P('César','DEF',25,69), P('Philippe Brinquin','DEF',30,65), P('Olivier Echouafni','OS',28,69),
          P('Cyril Yapi','OS',21,67), P('Gaël Danic','OS',19,65), P('Olivier Monterrubio','OS',25,76),
          P('Christophe Le Roux','OS',32,68), P('Stéphane Grégoire','OS',33,66), P('Shabani Nonda','FV',24,75),
          P('Frédéric Piquionne','FV',22,71), P('Severino Lucas','FV',22,72), P('Toifilou Maoulida','FV',22,71)
        ]
      },
      {
        id: 'FRA_MON', short: 'MTP', name: 'Montpellier HSC', stadium: 'La Mosson',
        reputation: 67, budget: 4.5, kit1: ['#1e3a8a', '#ea580c'], kit2: ['#ffffff', '#1e3a8a'], pattern: 'plain',
        players: [
          P('Rudy Riou','KL',21,70), P('Rémy Vercoutre','KL',21,66), P('Nenad Džodić','DEF',24,69),
          P('Bruno Carotti','DEF',28,68), P('Pascal Fugier','DEF',32,66), P('Serge Blanc','DEF',28,68),
          P('Thierry Gathuessi','DEF',19,62), P('Bill Tchato','DEF',26,69), P('Cédric Barbosa','OS',25,71),
          P('Francis Llacer','OS',29,66), P('Roberto Assis','OS',30,68), P('Marc-Éric Gueï','FV',21,64),
          P('Fodé Mansaré','OS',19,69), P('Abdoulaye Cissé','FV',17,62), P('Toifilou Maoulida','FV',22,71),
          P('Habib Bamogo','FV',19,66), P('Alioune Touré','FV',22,66), P('Geoffrey Doumeng','OS',19,63)
        ]
      },
      {
        id: 'FRA_SED', short: 'SED', name: 'CS Sedan', stadium: 'Louis-Dugauguez',
        reputation: 67, budget: 4.5, kit1: ['#16a34a', '#dc2626'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Nicolas Sachy','KL',33,69), P('Patrick Regnault','KL',27,65), P('Luis Satorra','DEF',28,66),
          P('Éric Crosnier','DEF',28,66), P('Eddy Capron','DEF',30,66), P('Eduardo Oliveira','DEF',28,66),
          P('Cédric Elzéard','DEF',26,64), P('Olivier Quint','OS',29,69), P('Salif Diao','OS',24,73),
          P('Modeste M\'bami','OS',18,69), P('Christophe Borbiconi','OS',23,66), P('Pius Ndiefi','FV',26,72),
          P('Henri Camara','FV',24,74), P('Cédric Mionnet','FV',27,68), P('Alex Di Rocco','FV',30,66),
          P('David De Freitas','OS',21,64), P('Stéphane Noro','OS',21,66), P('Jérôme Lempereur','FV',27,64)
        ]
      },
      {
        id: 'FRA_ASM', short: 'ASM', name: 'AS Monaco', stadium: 'Louis II',
        reputation: 81, budget: 14, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'diag',
        players: [
          P('Flavio Roma','KL',27,79), P('Stéphane Porato','KL',27,71), P('Franck Jurietti','DEF',26,72),
          P('Rafael Márquez','DEF',22,82), P('Julien Rodriguez','DEF',23,74), P('Patrice Evra','DEF',20,73),
          P('Éric Cubilier','DEF',22,70), P('Philippe Léonard','DEF',27,72), P('Pontus Farnerud','OS',21,73),
          P('Marcelo Gallardo','OS',25,83), P('Lucas Bernardi','OS',23,75), P('Jérôme Rothen','OS',23,77),
          P('Ludovic Giuly','OS',25,81), P('Vladimir Jugović','OS',32,76), P('Wagneau Eloi','FV',27,71),
          P('Marco Simone','FV',32,77), P('Shabani Nonda','FV',24,81), P('Dado Pršo','FV',26,76),
          P('Souleymane Camara','FV',18,68)
        ]
      },
      {
        id: 'FRA_GUI', short: 'EAG', name: 'EA Guingamp', stadium: 'Roudourou',
        reputation: 65, budget: 4, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Éric Loussouarn','KL',27,67), P('Ronan Le Crom','KL',27,64), P('Blaise Kouassi','DEF',26,69),
          P('Auriol Guillaume','DEF',21,62), P('Christophe Fuentes','DEF',29,64), P('Guillaume Moullec','DEF',21,62),
          P('Yannick Baret','OS',28,66), P('Claude Michel','OS',30,68), P('Florent Malouda','OS',21,73),
          P('Stéphane Carnot','OS',29,68), P('Abdul Kader Keïta','OS',20,67), P('Cédric Bardon','FV',24,68),
          P('Fabrice Fiorèse','FV',26,70), P('Didier Drogba','FV',23,73), P('Hakim Saci','FV',24,66),
          P('Nicolas Laspalles','DEF',29,67), P('Mickaël Marsiglia','OS',25,64), P('Lionel Rouxel','FV',31,64)
        ]
      },
      {
        id: 'FRA_MET', short: 'MET', name: 'FC Metz', stadium: 'Saint-Symphorien',
        reputation: 66, budget: 5, kit1: ['#7f1d1d', '#ffffff'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Faryd Mondragón','KL',30,74), P('Johan Liébus','KL',22,63), P('Pascal Pierre','DEF',33,66),
          P('Sylvain Kastendeuch','DEF',37,68), P('Stéphane Morisot','DEF',23,64), P('Grégory Proment','OS',22,70),
          P('Jeff Strasser','DEF',26,69), P('Christophe Bastien','OS',25,65), P('Frédéric Meyrieu','OS',33,71),
          P('Danny Boffin','OS',36,68), P('Mario Espartero','OS',23,65), P('Jonathan Jäger','FV',23,68),
          P('Tressor Moreno','OS',22,70), P('Gérald Baticle','FV',31,68), P('Emmanuel Adebayor','FV',17,65),
          P('Serghei Cleșcenco','FV',29,67), P('David Régis','DEF',32,66), P('Sébastien Schemmel','DEF',26,67)
        ]
      },
      {
        id: 'FRA_LOR', short: 'LOR', name: 'FC Lorient', stadium: 'du Moustoir',
        reputation: 62, budget: 3.5, kit1: ['#ea580c', '#111827'], kit2: ['#ffffff', '#ea580c'], pattern: 'plain',
        players: [
          P('Sébastien Hamel','KL',25,66), P('Stéphane Le Garrec','KL',32,62), P('Richard Martini','DEF',23,63),
          P('Anthony Gauvin','DEF',27,65), P('Loïc Druon','DEF',28,63), P('Pape Malick Diop','DEF',26,69),
          P('Arnaud Le Lan','DEF',23,64), P('Pascal Bedrossian','OS',26,65), P('Seydou Keita','OS',21,70),
          P('Johan Cavalli','OS',19,63), P('Toninho','OS',24,65), P('Yohan Bouzin','OS',26,63),
          P('Jean-Claude Darcheville','FV',26,75), P('Eli Kroupi','FV',21,69), P('Pascal Feindouno','FV',20,70),
          P('Nicolas Esceth-N\'Zi','FV',24,63), P('Tchiressoua Guel','OS',25,67), P('Christophe Ferron','DEF',30,62)
        ]
      }
    ]
  });
})(window.FGM);