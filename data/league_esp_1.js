(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

  FGM.Registry.registerCountry({
    id: 'ESP', name: { tr: 'İspanya', en: 'Spain' },
    isEuropean: true, uefaRank: 1, clSpots: 4, uefaSpots: 3
  });

  FGM.Registry.registerLeague({
    id: 'ESP_1', countryId: 'ESP', tier: 1,
    name: { tr: 'İspanya La Liga', en: 'La Liga' },
    reputation: 87, relegationCount: 3,
    clubs: [
      {
        id: 'ESP_RMA', short: 'RMA', name: 'Real Madrid', stadium: 'Santiago Bernabéu',
        reputation: 93, budget: 40, kit1: ['#ffffff', '#1e293b'], kit2: ['#111827', '#facc15'], pattern: 'plain',
        players: [
          P('Iker Casillas','KL',20,84), P('César Sánchez','KL',29,77), P('Míchel Salgado','DEF',25,82),
          P('Fernando Hierro','DEF',33,85), P('Iván Helguera','DEF',26,83), P('Roberto Carlos','DEF',28,88),
          P('Aitor Karanka','DEF',27,74), P('Francisco Pavón','DEF',21,72), P('Raúl Bravo','DEF',20,69),
          P('Claude Makelele','OS',28,85), P('Zinedine Zidane','OS',29,91), P('Luís Figo','OS',28,89),
          P('Steve McManaman','OS',29,80), P('Flávio Conceição','OS',27,76), P('Santiago Solari','OS',24,80),
          P('Guti','OS',24,81), P('Albert Celades','OS',25,73), P('Raúl González','FV',24,89),
          P('Fernando Morientes','FV',25,85), P('Pedro Munitis','FV',26,73)
        ]
      },
      {
        id: 'ESP_BAR', short: 'BAR', name: 'FC Barcelona', stadium: 'Camp Nou',
        reputation: 89, budget: 32, kit1: ['#1d4ed8', '#dc2626'], kit2: ['#facc15', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Roberto Bonano','KL',31,79), P('Pepe Reina','KL',19,71), P('Carles Puyol','DEF',23,84),
          P('Frank de Boer','DEF',31,83), P('Patrik Andersson','DEF',30,77), P('Sergi Barjuán','DEF',29,76),
          P('Michael Reiziger','DEF',28,76), P('Gabri','DEF',22,73), P('Abelardo','DEF',31,74),
          P('Phillip Cocu','OS',30,83), P('Xavi Hernández','OS',21,82), P('Luis Enrique','OS',31,84),
          P('Rivaldo','OS',29,90), P('Marc Overmars','OS',28,84), P('Fábio Rochemback','OS',19,72),
          P('Gerard López','OS',22,74), P('Thiago Motta','OS',19,71), P('Patrick Kluivert','FV',25,86),
          P('Javier Saviola','FV',19,83), P('Geovanni','FV',21,74)
        ]
      },
      {
        id: 'ESP_VAL', short: 'VAL', name: 'Valencia CF', stadium: 'Mestalla',
        reputation: 86, budget: 18, kit1: ['#ffffff', '#111827'], kit2: ['#ea580c', '#111827'], pattern: 'plain',
        players: [
          P('Santiago Cañizares','KL',31,86), P('Andrés Palop','KL',27,74), P('Curro Torres','DEF',24,76),
          P('Roberto Ayala','DEF',28,86), P('Mauricio Pellegrino','DEF',29,82), P('Fabio Aurelio','DEF',21,77),
          P('Amedeo Carboni','DEF',36,76), P('Miroslav Đukić','DEF',35,74), P('David Albelda','OS',23,83),
          P('Rubén Baraja','OS',26,84), P('Pablo Aimar','OS',21,85), P('Vicente','OS',20,82),
          P('Kily González','OS',27,82), P('Francisco Rufete','OS',24,77), P('Miguel Ángel Angulo','OS',24,76),
          P('Gonzalo de los Santos','OS',25,73), P('John Carew','FV',21,80), P('Juan Sánchez','FV',29,76),
          P('Mista','FV',22,75), P('Salva Ballesta','FV',26,75)
        ]
      },
      {
        id: 'ESP_DEP', short: 'DEP', name: 'Deportivo La Coruña', stadium: 'Riazor',
        reputation: 85, budget: 16, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#111827', '#facc15'], pattern: 'stripe',
        players: [
          P('José Francisco Molina','KL',31,82), P('Nuno Espírito Santo','KL',27,71), P('Manuel Pablo','DEF',25,80),
          P('Noureddine Naybet','DEF',31,84), P('César Martín','DEF',24,76), P('Enrique Romero','DEF',30,77),
          P('Joan Capdevila','DEF',23,76), P('Héctor Berenguel','DEF',26,72), P('Mauro Silva','OS',33,83),
          P('Sergio González','OS',24,80), P('Juan Carlos Valerón','OS',26,86), P('Víctor Sánchez','OS',25,80),
          P('Fran','OS',32,79), P('Djalminha','OS',30,83), P('Aldo Duscher','OS',22,74),
          P('Emerson','OS',29,73), P('Roy Makaay','FV',26,86), P('Diego Tristán','FV',25,85),
          P('Walter Pandiani','FV',25,78), P('José Amavisca','OS',30,72)
        ]
      },
      {
        id: 'ESP_CEL', short: 'CEL', name: 'Celta Vigo', stadium: 'Balaídos',
        reputation: 80, budget: 11, kit1: ['#38bdf8', '#ffffff'], kit2: ['#dc2626', '#ffffff'], pattern: 'plain',
        players: [
          P('Pablo Cavallero','KL',27,80), P('José Manuel Pinto','KL',25,71), P('Juan Velasco','DEF',24,74),
          P('Eduardo Berizzo','DEF',31,77), P('Fernando Cáceres','DEF',32,76), P('Juanfran','DEF',25,76),
          P('Sylvinho','DEF',27,77), P('Pablo Coira','DEF',21,68), P('Peter Luccin','OS',22,77),
          P('Vágner','OS',28,74), P('Alexander Mostovoi','OS',33,84), P('Valeri Karpin','OS',32,81),
          P('Gustavo López','OS',28,78), P('Everton Giovanella','OS',31,73), P('Jesuli','OS',23,71),
          P('Doriva','OS',29,72), P('Catanha','FV',29,79), P('Benni McCarthy','FV',23,76),
          P('Florian Maurice','FV',27,72), P('Edu','FV',22,74)
        ]
      },
      {
        id: 'ESP_BET', short: 'BET', name: 'Real Betis', stadium: 'Ruiz de Lopera',
        reputation: 77, budget: 12, kit1: ['#16a34a', '#ffffff'], kit2: ['#111827', '#16a34a'], pattern: 'stripe',
        players: [
          P('Toni Prats','KL',29,77), P('Richard Gaspercic','KL',32,68), P('Fernando Varela','DEF',22,72),
          P('Juanito','DEF',25,75), P('David Belenguer','DEF',28,71), P('Luis Fernández','DEF',28,70),
          P('Diego Crosa','DEF',25,71), P('Iulian Filipescu','DEF',27,72), P('Joaquín','OS',20,81),
          P('Ito','OS',26,74), P('Benjamín','OS',25,73), P('Capi','OS',24,75),
          P('Denílson','OS',24,82), P('Arzu','OS',20,69), P('Washington Tais','DEF',28,72),
          P('João Tomás','FV',26,74), P('Gastón Casas','FV',23,73), P('Dani','FV',19,68),
          P('Gabriel Amato','FV',28,71)
        ]
      },
      {
        id: 'ESP_ALA', short: 'ALA', name: 'Deportivo Alavés', stadium: 'Mendizorroza',
        reputation: 74, budget: 7, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#111827', '#38bdf8'], pattern: 'stripe',
        players: [
          P('Martín Herrera','KL',30,75), P('Kike Burgos','KL',30,68), P('Cosmin Contra','DEF',25,77),
          P('Óscar Téllez','DEF',26,75), P('Antonio Karmona','DEF',33,71), P('Delfí Geli','DEF',32,71),
          P('Dan Eggen','DEF',31,70), P('Ibón Begoña','DEF',27,68), P('Hermes Desio','OS',31,71),
          P('Pablo Gómez','OS',31,69), P('Jordi Cruyff','OS',27,75), P('Iván Tomić','OS',25,71),
          P('Mauricio Astudillo','OS',25,70), P('Magno Mocelin','OS',27,72), P('Richard Witschge','OS',31,71),
          P('Javi Moreno','FV',26,77), P('Rubén Navarro','FV',23,73), P('Iván Alonso','FV',22,71),
          P('Jurica Vučko','FV',24,69)
        ]
      },
      {
        id: 'ESP_SEV', short: 'SEV', name: 'Sevilla FC', stadium: 'Ramón Sánchez Pizjuán',
        reputation: 75, budget: 9, kit1: ['#ffffff', '#dc2626'], kit2: ['#dc2626', '#ffffff'], pattern: 'plain',
        players: [
          P('Antonio Notario','KL',28,74), P('Frode Olsen','KL',26,67), P('Héctor','DEF',27,69),
          P('Javi Navarro','DEF',27,75), P('Pablo Alfaro','DEF',32,73), P('David Castedo','DEF',27,72),
          P('Juanmi','DEF',25,67), P('Óscar Prieto','DEF',29,69), P('Francisco Gallardo','OS',22,71),
          P('Inti Podestá','OS',23,69), P('Tomás Hervás','OS',30,69), P('Víctor Salas','OS',21,69),
          P('José Antonio Reyes','OS',18,78), P('Fredi','OS',27,69), P('Javier Casquero','OS',25,73),
          P('Moisés','FV',30,74), P('Mariano Toedtli','FV',25,72), P('Nicolás Olivera','FV',23,74),
          P('Alfonso Vera','OS',27,67)
        ]
      },
      {
        id: 'ESP_ATH', short: 'ATH', name: 'Athletic Bilbao', stadium: 'San Mamés',
        reputation: 76, budget: 10, kit1: ['#dc2626', '#ffffff'], kit2: ['#111827', '#16a34a'], pattern: 'stripe',
        players: [
          P('Iñaki Lafuente','KL',25,75), P('Daniel Aranzubia','KL',21,69), P('Javi González','DEF',27,71),
          P('Aitor Larrazábal','DEF',30,74), P('Carlos García','DEF',31,72), P('Rafael Alkorta','DEF',32,75),
          P('Asier del Horno','DEF',20,72), P('Aitor Ocio','DEF',24,71), P('Josu Urrutia','OS',33,70),
          P('Julen Guerrero','OS',27,77), P('Pablo Orbaiz','OS',22,74), P('Carlos Gurpegi','OS',21,69),
          P('Fran Yeste','OS',21,75), P('Tiko','OS',24,76), P('Bittor Alkiza','OS',30,73),
          P('Joseba Etxeberria','FV',23,81), P('Ismael Urzaiz','FV',29,78), P('Santiago Ezquerro','FV',24,74),
          P('Roberto Ríos','DEF',29,70)
        ]
      },
      {
        id: 'ESP_MAL', short: 'MLG', name: 'Málaga CF', stadium: 'La Rosaleda',
        reputation: 73, budget: 7.5, kit1: ['#38bdf8', '#ffffff'], kit2: ['#1e3a8a', '#ffffff'], pattern: 'stripe',
        players: [
          P('Pedro Contreras','KL',29,76), P('Francesc Arnau','KL',26,69), P('Josemi','DEF',21,70),
          P('Fernando Sanz','DEF',27,71), P('Iñigo Larrainzar','DEF',28,69), P('Vicente Valcarce','DEF',26,70),
          P('Mikel Roteta','DEF',31,69), P('Rojas','DEF',27,67), P('Gerardo','OS',26,71),
          P('Marcelo Romero','OS',25,74), P('Miguel Ángel','OS',22,69), P('Sandro','OS',26,72),
          P('Duda','OS',21,73), P('Manu Sánchez','OS',24,69), P('Ariel Zárate','OS',23,71),
          P('Darío Silva','FV',28,79), P('Dely Valdés','FV',34,77), P('Kiki Musampa','FV',24,75),
          P('Edgar','FV',24,69)
        ]
      },
      {
        id: 'ESP_RAY', short: 'RAY', name: 'Rayo Vallecano', stadium: 'Teresa Rivero',
        reputation: 67, budget: 5, kit1: ['#ffffff', '#dc2626'], kit2: ['#dc2626', '#ffffff'], pattern: 'diag',
        players: [
          P('Kasey Keller','KL',31,73), P('Julen Lopetegui','KL',35,66), P('Mauro García','DEF',28,66),
          P('Sergio Ballesteros','DEF',26,70), P('Jean-François Hernandez','DEF',32,67), P('Jesús Diego Cota','DEF',32,66),
          P('Patricio Graff','DEF',25,67), P('Mingo','DEF',24,66), P('José María Quevedo','OS',30,66),
          P('Gerhard Poschner','OS',31,68), P('Míchel','OS',25,73), P('Luis Cembranos','OS',29,71),
          P('Hélder Baptista','OS',24,67), P('Pablo Sanz','OS',28,66), P('Moisés Arteaga','OS',32,66),
          P('Elvir Bolić','FV',29,73), P('Jon Pérez Bolo','FV',27,72), P('Roberto Peragón','FV',22,67),
          P('Gláucio','FV',25,68)
        ]
      },
      {
        id: 'ESP_VLL', short: 'VLL', name: 'Real Valladolid', stadium: 'José Zorrilla',
        reputation: 68, budget: 5.5, kit1: ['#7c3aed', '#ffffff'], kit2: ['#ffffff', '#7c3aed'], pattern: 'stripe',
        players: [
          P('Albano Bizzarri','KL',23,72), P('Ricardo López','KL',29,70), P('Torres Gómez','DEF',29,67),
          P('Javier Torres','DEF',27,67), P('José Luis Caminero','DEF',33,70), P('Marcos','DEF',27,68),
          P('Alberto Santamaría','DEF',29,66), P('Juan Manuel Peña','DEF',28,70), P('Jesús Sánchez','OS',24,68),
          P('Luis Turiel','OS',28,66), P('Fernando Sales','OS',23,72), P('Eusebio Sacristán','OS',37,68),
          P('Óscar González','OS',18,66), P('Chema','OS',25,68), P('Harold Lozano','OS',29,71),
          P('Tote','FV',22,71), P('Luis García','FV',23,73), P('Fernando Fernández','FV',22,68),
          P('Dragan Ćirić','OS',26,70)
        ]
      },
      {
        id: 'ESP_RSO', short: 'RSO', name: 'Real Sociedad', stadium: 'Anoeta',
        reputation: 75, budget: 9, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#111827', '#38bdf8'], pattern: 'stripe',
        players: [
          P('Sander Westerveld','KL',26,78), P('Alberto López','KL',32,69), P('Aitor López Rekarte','DEF',26,72),
          P('Luiz Alberto','DEF',23,71), P('Loren','DEF',34,69), P('Agustín Aranzábal','DEF',28,75),
          P('Bjørn Tore Kvarme','DEF',29,71), P('Zuhaitz Gurrutxaga','DEF',20,66), P('Xabi Alonso','OS',19,78),
          P('Mikel Aranburu','OS',22,71), P('Dmitri Khokhlov','OS',25,74), P('Javier de Pedro','OS',28,79),
          P('Tayfun Korkut','OS',27,73), P('Igor Gabilondo','OS',22,69), P('Iñigo Idiakez','OS',29,70),
          P('Darko Kovačević','FV',27,80), P('Nihat Kahveci','FV',21,77), P('Edgaras Jankauskas','FV',26,74),
          P('Óscar de Paula','FV',26,70)
        ]
      },
      {
        id: 'ESP_ESP', short: 'ESP', name: 'RCD Espanyol', stadium: 'Montjuïc',
        reputation: 72, budget: 8, kit1: ['#2563eb', '#ffffff'], kit2: ['#dc2626', '#111827'], pattern: 'stripe',
        players: [
          P('Toni Jiménez','KL',30,73), P('Alfred Argensó','KL',27,66), P('Cristóbal Parralo','DEF',34,69),
          P('Cătălin Munteanu','OS',22,69), P('Alberto Lopo','DEF',21,71), P('Joan Soldevilla','DEF',22,69),
          P('David García','DEF',20,66), P('Raúl Navas','DEF',24,65), P('Toni Velamazán','OS',24,71),
          P('Álex Fernández','OS',27,68), P('Àngel Morales','OS',26,70), P('Roger García','OS',24,74),
          P('Óscar Serrano','OS',20,64), P('Paulo Sousa','OS',31,73), P('Martín Posse','OS',26,71),
          P('Raúl Tamudo','FV',23,80), P('Manel','FV',28,69), P('Francisco Palencia','FV',28,74),
          P('Enrique de Lucas','OS',23,72)
        ]
      },
      {
        id: 'ESP_VIL', short: 'VIL', name: 'Villarreal CF', stadium: 'El Madrigal',
        reputation: 72, budget: 8.5, kit1: ['#facc15', '#1d4ed8'], kit2: ['#dc2626', '#facc15'], pattern: 'plain',
        players: [
          P('Jesús Unanua','KL',32,69), P('Javier López Vallejo','KL',26,72), P('Armando','DEF',26,67),
          P('Sergio Ballesteros','DEF',26,71), P('Quique Álvarez','DEF',26,71), P('Rodolfo Arruabarrena','DEF',26,75),
          P('Diego Galván','DEF',26,66), P('Unai Vergara','DEF',24,70), P('Josico','OS',26,71),
          P('Diego Cagna','OS',31,72), P('Jorge López','OS',22,72), P('Javi Calleja','OS',23,68),
          P('Antonio Guayre','OS',21,71), P('Guillermo Amor','OS',33,71), P('Carlos Gracia','OS',26,67),
          P('Martín Palermo','FV',27,78), P('Víctor Fernández','FV',27,75), P('Moisés','FV',30,71),
          P('Constantin Gâlcă','OS',29,71)
        ]
      },
      {
        id: 'ESP_MLL', short: 'MLL', name: 'RCD Mallorca', stadium: 'Son Moix',
        reputation: 73, budget: 8, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Leo Franco','KL',24,77), P('Miki Garro','KL',25,66), P('Javier Olaizola','DEF',32,69),
          P('Miguel Ángel Nadal','DEF',35,75), P('Fernando Niño','DEF',26,71), P('Miquel Soler','DEF',36,68),
          P('Gustavo Siviero','DEF',28,70), P('Alejandro Campano','DEF',22,67), P('Marcos','OS',27,70),
          P('Vicente Engonga','OS',35,70), P('Ariel Ibagaza','OS',24,78), P('Álvaro Novo','OS',23,72),
          P('Albert Riera','OS',19,70), P('Veljko Paunović','FV',24,72), P('Samuel Eto\'o','FV',20,81),
          P('Albert Luque','FV',23,79), P('Leonardo Biagini','FV',24,70), P('Carlos Domínguez','FV',25,67),
          P('Paco Soler','OS',31,68)
        ]
      },
      {
        id: 'ESP_OSA', short: 'OSA', name: 'CA Osasuna', stadium: 'El Sadar',
        reputation: 66, budget: 4.5, kit1: ['#dc2626', '#1e3a8a'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Ricardo Sanzol','KL',25,68), P('Juan Carlos Unzué','KL',34,68), P('José Izquierdo','DEF',21,64),
          P('César Cruchaga','DEF',27,70), P('Josetxo','DEF',24,66), P('Mateo','DEF',26,66),
          P('Iñaki Yanguas','DEF',29,64), P('Rafael Jusué','DEF',21,62), P('Pablo García','OS',24,74),
          P('Patxi Puñal','OS',25,69), P('Alfredo Sánchez','OS',28,68), P('Rivero','OS',24,65),
          P('Ángel Lekunberri','OS',29,66), P('Mohand El Yaagoubi','OS',24,66), P('Fernando','OS',22,65),
          P('Iván Rosado','FV',27,72), P('John Aloisi','FV',25,73), P('Sabo Milošević','FV',27,76),
          P('Mariano Armentano','FV',27,67)
        ]
      },
      {
        id: 'ESP_LPA', short: 'LPA', name: 'UD Las Palmas', stadium: 'Insular',
        reputation: 64, budget: 4, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Nacho González','KL',29,69), P('Željko Cicović','KL',31,66), P('Edu Alonso','DEF',27,65),
          P('Gabriel Schürrer','DEF',29,71), P('Ramón','DEF',24,64), P('Paqui','DEF',30,66),
          P('José Antonio Sarasúa','DEF',26,64), P('Ángel López','DEF',20,66), P('Vinny Samways','OS',33,68),
          P('Josico','OS',26,70), P('Pablo Lago','OS',27,66), P('Jorge Larena','OS',19,71),
          P('Carmelo','OS',18,67), P('Alberto Hernández','OS',23,64), P('Luis Tevenet','FV',27,69),
          P('Orlando Suárez','FV',29,68), P('Rubén Castro','FV',20,70), P('Eloy Jiménez','FV',30,66),
          P('Guillermo Sequeiros','FV',27,63)
        ]
      },
      {
        id: 'ESP_TEN', short: 'TEN', name: 'CD Tenerife', stadium: 'Heliodoro Rodríguez',
        reputation: 64, budget: 4, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1d4ed8', '#ffffff'], pattern: 'plain',
        players: [
          P('Sergio Aragoneses','KL',24,69), P('Julio Iglesias','KL',28,65), P('Javi Venta','DEF',25,67),
          P('Federico Lussenhoff','DEF',27,70), P('Pablo Paz','DEF',28,70), P('Federico Basavilbaso','DEF',29,66),
          P('Alexis Suárez','DEF',27,66), P('Charly','DEF',23,63), P('José Luis Martí','OS',26,70),
          P('Antonio Hidalgo','OS',22,67), P('Javier Baraja','OS',20,64), P('Igor Simutenkov','FV',28,69),
          P('Hugo Morales','OS',27,70), P('Bino','OS',28,66), P('Dani','OS',25,65),
          P('Bruno Marioni','FV',26,73), P('Xisco Muñoz','FV',21,67), P('Luis García','FV',23,71),
          P('Pier','FV',29,67)
        ]
      },
      {
        id: 'ESP_ZAR', short: 'ZAR', name: 'Real Zaragoza', stadium: 'La Romareda',
        reputation: 70, budget: 6.5, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#facc15', '#111827'], pattern: 'plain',
        players: [
          P('César Láinez','KL',24,71), P('Juanmi','KL',30,69), P('Pablo Díaz','DEF',29,67),
          P('Paco Jémez','DEF',31,73), P('Xavier Aguado','DEF',33,71), P('Esquerdinha','DEF',29,70),
          P('Luis Cuartero','DEF',26,68), P('Slobodan Komljenović','DEF',28,68), P('José Ignacio','OS',28,71),
          P('Roberto Acuña','OS',29,77), P('Santiago Aragón','OS',33,69), P('Ander Garitano','OS',32,68),
          P('Juanele','OS',30,72), P('Miguel Ángel Vellisca','OS',27,68), P('Corona','OS',20,66),
          P('Savo Milošević','FV',27,78), P('Yordi','FV',26,71), P('Paulo Jamelli','FV',27,74),
          P('Luciano Galletti','FV',21,73)
        ]
      }
    ]
  });
})(window.FGM);