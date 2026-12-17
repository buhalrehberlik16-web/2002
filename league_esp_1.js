(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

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
          P('Iker Casillas','KL',20,84,88,0,4824320,0,85,84),P('César','KL',29,82,83,6000,4108757,0,84,79),P('Aitor Karanka','DEF',27,80,83,14000,3628511,0,83,78),P('Iván Campo','DEF',27,78,80,11000,3379591,0,81,77),P('Zinedine Zidane','OS',29,90,92,74000,17954518,0,91,92),P('Roberto Carlos','OS',28,87,90,25000,12618883,0,89,89),P('Iván Helguera','OS',26,84,87,4000,7226345,0,86,83),P('Steve McManaman','OS',29,83,86,55000,8221943,0,85,84),P('Hierro','OS',33,83,84,30000,2560325,0,89,84),P('Claude Makelele','OS',28,83,86,7500,6552200,0,86,81),P('Figo','FV',28,89,90,74000,17701646,0,91,90),P('Raúl','FV',24,89,90,74000,18382197,0,91,91),P('Fernando Morientes','FV',25,83,86,15000,9860960,0,85,84),P('Pedro Munitis','FV',26,79,85,15000,7706338,0,82,80),P('Guti','OS',24,82,87,10000,7855923,0,84,81),P('Sávio','OS',27,82,85,20000,6713187,0,84,82),P('Míchel Salgado','OS',25,81,84,8000,4901049,0,83,81),P('Flávio Conceição','OS',27,80,84,11000,6331112,0,83,82)
        ]
      },
      {
        id: 'ESP_BAR', short: 'BAR', name: 'FC Barcelona', stadium: 'Camp Nou',
        reputation: 89, budget: 32, kit1: ['#1d4ed8', '#dc2626'], kit2: ['#facc15', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Roberto Bonano','KL',31,80,83,0,2438319,0,82,73),P('José Francisco Cevallos','KL',30,78,79,0,286903,0,79,56),P('Patrik Andersson','DEF',29,83,86,0,4514023,0,83,81),P('Abelardo','DEF',31,82,85,6900,4279105,0,84,81),P('Frank de Boer','DEF',31,82,85,0,5771477,0,85,85),P('Carles Puyol','DEF',23,79,84,0,3798717,0,81,78),P('Philippe Christanval','DEF',22,78,78,0,2840430,0,79,73),P('Luis Oswaldo Gómez','DEF',29,73,75,0,163081,0,73,50),P('Rivaldo','OS',29,89,90,75000,17726038,0,91,92),P('Francesco Coco','OS',24,84,87,4000,5086377,0,86,74),P('Phillip Cocu','OS',30,83,85,35000,6304139,0,86,82),P('Geovanni','OS',21,81,89,0,3872258,0,79,69),P('Gerard','OS',22,80,85,0,7242296,0,82,81),P('Sergi','OS',29,80,82,8500,4515223,0,83,81),P('Javier Saviola','FV',19,86,91,0,11885564,0,88,85),P('Patrick Kluivert','FV',25,86,89,17000,11370196,0,87,85),P('Marc Overmars','FV',28,85,89,30000,14907584,0,88,86),P('Luis Enrique','FV',31,84,86,13000,8676640,0,87,85)
        ]
      },
      {
        id: 'ESP_VAL', short: 'VAL', name: 'Valencia CF', stadium: 'Mestalla',
        reputation: 86, budget: 18, kit1: ['#ffffff', '#111827'], kit2: ['#ea580c', '#111827'], pattern: 'plain',
        players: [
          P('Santiago Cañizares','KL',31,84,86,20000,5065992,0,88,84),P('Andrés Palop','KL',27,77,78,5000,2882223,0,78,77),P('Roberto Fabián Ayala','DEF',28,84,89,25000,8788472,0,87,86),P('Mauricio Pellegrino','DEF',29,82,83,0,3454473,0,84,77),P('Miroslav Djukic','DEF',35,80,82,10000,878120,0,82,81),P('Carlos Marchena','DEF',21,79,84,9600,2579755,0,81,64),P('Carlos','DEF',21,62,77,0,930438,0,64,57),P('Pablo Aimar','OS',21,86,91,0,6971757,0,87,79),P('Kily González','OS',26,85,86,9500,8434675,0,86,83),P('Rubén Baraja','OS',25,82,82,0,6138561,0,84,79),P('Gonzalo de los Santos','OS',24,81,85,0,5940160,0,82,79),P('Rufete','OS',24,81,81,1700,6001881,0,81,78),P('Jocelyn Angloma','OS',35,81,83,10000,613354,0,83,78),P('Vicente','FV',19,83,83,0,8589212,0,85,81),P('Salva','FV',26,81,85,6000,7125676,0,83,79),P('Juan Sánchez','FV',29,81,83,5100,6520080,0,83,79),P('Miguel Ángel Angulo','FV',24,80,83,7000,6685382,0,83,79),P('John Alieu Carew','FV',21,80,84,0,7622772,0,82,79)
        ]
      },
      {
        id: 'ESP_DEP', short: 'DEP', name: 'Deportivo La Coruña', stadium: 'Riazor',
        reputation: 85, budget: 16, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#111827', '#facc15'], pattern: 'stripe',
        players: [
          P('José Francisco Molina','KL',30,84,85,10000,4481203,0,86,83),P('Nuno','KL',27,76,80,2500,3171781,0,78,72),P('Goran Djorovic','DEF',29,83,84,7000,4138562,0,85,79),P('Nourredine Naybet','DEF',31,82,85,8600,4405546,0,85,81),P('César','DEF',24,81,81,8600,4359123,0,83,80),P('Hélder','DEF',30,75,78,5000,3298412,0,79,78),P('Djalminha','OS',30,85,86,13500,8398271,0,87,85),P('Manuel Pablo','OS',25,83,85,2500,4487047,0,85,79),P('Víctor','OS',25,83,87,5000,6916067,0,85,79),P('Emerson','OS',29,82,86,6500,5217696,0,83,79),P('Fran','OS',31,82,84,9500,5050166,0,84,80),P('Sérgio','OS',24,81,87,1000,7096552,0,84,81),P('Roy Makaay','FV',26,85,87,7000,9245154,0,87,83),P('Diego Tristán','FV',25,83,89,0,9147179,0,85,81),P('Walter Pandiani','FV',25,80,83,0,7410192,0,82,79),P('Mauro Silva','OS',33,81,85,9000,2321430,0,83,81),P('Romero','OS',30,80,85,6500,3468095,0,83,77),P('Juan Carlos Valerón','OS',26,80,85,0,7246445,0,85,81)
        ]
      },
      {
        id: 'ESP_CEL', short: 'CEL', name: 'Celta Vigo', stadium: 'Balaídos',
        reputation: 80, budget: 11, kit1: ['#38bdf8', '#ffffff'], kit2: ['#dc2626', '#ffffff'], pattern: 'plain',
        players: [
          P('Pablo Óscar Cavallero','KL',27,79,84,0,4252315,0,81,78),P('José Manuel Pinto','KL',25,76,80,1500,1288809,0,76,71),P('Juan Velasco','DEF',24,79,79,0,3727669,0,83,77),P('Sérgio','DEF',24,78,85,0,3539716,0,81,78),P('Fernando Gabriel Cáceres','DEF',32,78,80,6500,2539664,0,81,76),P('Silvinho','OS',27,83,84,0,3849881,0,82,72),P('Alexander Mostovoi','OS',32,83,84,11000,5860967,0,85,82),P('Valery Karpin','OS',32,81,84,10500,5742164,0,84,82),P('Eduardo Berizzo','OS',31,80,82,0,3925101,0,82,79),P('Vágner','OS',28,79,82,0,4826184,0,80,79),P('Juanfran','OS',24,79,79,6000,3672609,0,81,78),P('Gustavo López','FV',28,85,89,8000,9001754,0,84,82),P('Catanha','FV',29,84,86,0,5856652,0,85,77),P('Edú','FV',22,78,88,0,5933512,0,80,75),P('Bennedict McCarthy','FV',23,78,81,0,7561842,0,80,79),P('Jesuli','OS',23,78,78,0,3853844,0,80,75),P('Giovanella','OS',30,77,80,5000,3300104,0,79,74),P('Doriva','OS',29,77,80,12000,3114410,0,81,74)
        ]
      },
      {
        id: 'ESP_BET', short: 'BET', name: 'Real Betis', stadium: 'Ruiz de Lopera',
        reputation: 77, budget: 12, kit1: ['#16a34a', '#ffffff'], kit2: ['#111827', '#16a34a'], pattern: 'stripe',
        players: [
          P('Antonio Prats','KL',29,81,84,9500,2957308,0,82,79),P('Ronny Gaspercic','KL',32,77,78,0,2542414,0,79,78),P('Diego Sebastián Crosa','DEF',25,75,83,0,2009871,0,75,68),P('David Rivas','DEF',22,67,74,0,1121155,0,66,55),P('Joey Gudjonsson','OS',21,78,83,0,2529853,0,77,51),P('Washington Tais','OS',28,78,84,5500,3443036,0,80,77),P('Iulian Filipescu','OS',27,77,83,0,3675543,0,81,77),P('Capi','OS',24,76,76,0,3730638,0,78,72),P('Mingo','OS',24,76,76,0,2545019,0,78,70),P('David Belenguer','OS',28,76,79,3500,2305819,0,79,72),P('Denílson','FV',23,82,87,35000,7622963,0,81,79),P('Gastón Casas','FV',23,79,83,0,6789086,0,80,64),P('Gabriel Amato','FV',30,78,79,0,3937263,0,79,75),P('Victor Ikpeba','FV',28,77,87,36000,5366796,0,79,77),P('Calado','OS',27,76,78,10500,3329316,0,79,64),P('Benjamín','OS',25,76,80,10000,3160936,0,77,73),P('Ito','OS',26,75,79,7000,3316047,0,77,72),P('Francisco Javier Castaño','OS',28,75,79,0,1499211,0,77,67)
        ]
      },
      {
        id: 'ESP_ALA', short: 'ALA', name: 'Deportivo Alavés', stadium: 'Mendizorroza',
        reputation: 74, budget: 7, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#111827', '#38bdf8'], pattern: 'stripe',
        players: [
          P('Martín Herrera','KL',30,78,80,0,2876470,0,80,78),P('Kike','KL',30,75,77,0,987796,0,76,72),P('Óscar Téllez','DEF',26,79,83,0,3264353,0,81,76),P('Lucas Alessandria','DEF',23,77,78,0,1631016,0,72,59),P('Antonio Karmona','DEF',33,77,78,0,1169777,0,79,77),P('Dan Eggen','DEF',31,77,79,6000,2139286,0,77,74),P('Richard Witschge','OS',31,80,87,0,3411856,0,77,79),P('Mauricio Astudillo','OS',23,77,78,0,4611103,0,80,77),P('Hermes Aldo Desio','OS',31,77,78,0,2031894,0,78,70),P('Delfí Geli','OS',32,77,79,3000,1877955,0,79,74),P('Pablo','OS',31,76,78,2000,2496462,0,78,60),P('Ibón Begoña','OS',27,76,79,0,2952235,0,79,72),P('Jordi','FV',27,79,83,0,4097075,0,81,68),P('Iván Alonso','FV',22,79,84,0,5396932,0,82,74),P('Magno','FV',27,77,79,0,4108390,0,78,74),P('Jurica Vučko','FV',24,76,83,0,5507105,0,79,77),P('Rubén Navarro','FV',23,76,77,0,5774329,0,79,73),P('Pablo Brandán','OS',18,75,83,0,1128770,0,64,55)
        ]
      },
      {
        id: 'ESP_SEV', short: 'SEV', name: 'Sevilla FC', stadium: 'Ramón Sánchez Pizjuán',
        reputation: 75, budget: 9, kit1: ['#ffffff', '#dc2626'], kit2: ['#dc2626', '#ffffff'], pattern: 'plain',
        players: [
          P('Frode Olsen','KL',33,78,80,0,2617886,0,80,77),P('Antonio Notario','KL',28,70,78,0,1833137,0,70,60),P('David','DEF',27,76,78,2400,2110765,0,78,67),P('Javi Navarro','DEF',27,74,77,5000,1391731,0,74,72),P('Pablo Alfaro','DEF',32,74,75,0,1168343,0,74,64),P('Juanmi','DEF',28,71,76,0,994387,0,71,70),P('José Miguel Prieto','DEF',29,71,77,0,1633261,0,74,66),P('Tabaré Silva','DEF',26,71,75,0,1920884,0,72,71),P('Tomás','OS',30,76,80,4500,3039847,0,81,72),P('Alfonso','OS',27,75,79,0,3208907,0,78,72),P('Zoran Njegus','OS',28,75,78,7000,1885368,0,78,72),P('José Américo Taira','OS',32,75,80,5000,3559527,0,79,78),P('Inti Podestá','OS',23,74,79,0,2238495,0,77,74),P('Fredi','OS',27,72,78,0,3144854,0,77,72),P('Andrés Nicolás Olivera','FV',23,80,81,3000,7799655,0,82,80),P('Marcelo Otero','FV',30,78,85,0,4305301,0,80,75),P('Luis Gil','FV',25,77,80,0,4635470,0,77,72),P('Moisés','FV',29,76,79,3000,4404720,0,79,75)
        ]
      },
      {
        id: 'ESP_ATH', short: 'ATH', name: 'Athletic Bilbao', stadium: 'San Mamés',
        reputation: 76, budget: 10, kit1: ['#dc2626', '#ffffff'], kit2: ['#111827', '#16a34a'], pattern: 'stripe',
        players: [
          P('Iñaki Lafuente','KL',25,77,79,0,2391491,0,79,72),P('Daniel Aranzubia','KL',21,71,71,0,1051267,0,72,66),P('Rafael Alkorta','DEF',32,77,78,7600,2875499,0,82,79),P('Iñigo Larrainzar','DEF',30,76,78,6000,2619418,0,79,77),P('José María Lacruz','DEF',23,75,79,1000,1172357,0,79,72),P('Aitor Ocio','DEF',24,74,78,0,2255010,0,77,67),P('Julen Guerrero','OS',27,81,85,12500,6364241,0,85,81),P('Bittor Alkiza','OS',30,78,79,9500,4172181,0,80,77),P('Aitor Larrazábal','OS',30,77,79,5800,3527347,0,79,76),P('Francisco Javier Yeste','OS',21,77,77,0,3386506,0,80,72),P('Roberto Ríos','OS',29,77,78,10500,2829626,0,78,75),P('Javi González','OS',27,76,78,6000,3560317,0,79,75),P('Ismael Urzaiz','FV',29,82,84,7500,7333493,0,84,81),P('Joseba Etxeberria','FV',23,82,86,11000,8760936,0,85,81),P('Santiago Ezquerro','FV',24,78,82,7500,5474529,0,82,75),P('David Karanka','FV',23,72,81,0,4683331,0,74,64),P('Andoni Imaz','OS',29,76,78,7000,1860412,0,78,72),P('Felipe','OS',25,76,78,2500,3363171,0,78,76)
        ]
      },
      {
        id: 'ESP_MAL', short: 'MLG', name: 'Málaga CF', stadium: 'La Rosaleda',
        reputation: 73, budget: 7.5, kit1: ['#38bdf8', '#ffffff'], kit2: ['#1e3a8a', '#ffffff'], pattern: 'stripe',
        players: [
          P('Pedro Contreras','KL',29,77,82,8000,1938572,0,79,77),P('Francesc Arnau','KL',26,75,80,1000,2116235,0,77,74),P('Litos','DEF',27,80,83,13500,3208573,0,83,62),P('Bravo','DEF',27,76,79,0,2473732,0,78,70),P('Fernando Sanz','DEF',27,74,77,6000,1166858,0,76,72),P('Domingo José Larraínzar','DEF',32,70,77,0,1507482,0,77,66),P('Mikel Roteta','DEF',31,70,76,0,1511058,0,74,67),P('Emmanuel Dorado','DEF',28,68,76,0,1364690,0,70,64),P('Kléber Marcelo Romero','OS',25,78,84,0,3079614,0,75,51),P('Ivan Leko','OS',23,78,83,0,5711614,0,82,71),P('Vicente Valcarce','OS',26,76,76,0,2050294,0,75,70),P('Francisco Manuel Ruano','OS',26,75,77,0,3264057,0,74,66),P('Kizito Musampa','OS',23,75,78,6500,2116783,0,75,72),P('Gerardo','OS',26,74,78,2000,2715983,0,76,72),P('Darío Silva','FV',28,81,84,0,5997836,0,83,78),P('Julio César Dely Valdés','FV',34,79,80,8000,1041768,0,78,72),P('Manuel Canabal','FV',26,77,82,0,4935877,0,79,77),P('Edgar','FV',23,76,76,4000,5304338,0,79,71)
        ]
      },
      {
        id: 'ESP_RAY', short: 'RAY', name: 'Rayo Vallecano', stadium: 'Teresa Rivero',
        reputation: 67, budget: 5, kit1: ['#ffffff', '#dc2626'], kit2: ['#dc2626', '#ffffff'], pattern: 'diag',
        players: [
          P('Imanol Etxeberría','KL',28,77,79,5000,2343079,0,79,76),P('Julen Lopetegui','KL',34,74,78,0,891040,0,78,72),P('Ramón De Quintana','DEF',29,78,80,0,2353394,0,80,74),P('Sergio Corino','DEF',26,76,79,3000,2371995,0,79,70),P('Jean-François Hernandez','DEF',32,76,78,0,1546414,0,79,70),P('Jesús Diego Cota','DEF',33,74,76,0,1120014,0,75,71),P('Patricio Graff','DEF',25,73,78,0,1386832,0,77,70),P('Urbano','DEF',26,73,77,0,1835660,0,73,70),P('Luis Cembranos','OS',29,81,84,3000,5386439,0,83,79),P('Míchel','OS',25,79,84,0,4971512,0,81,79),P('José María Quevedo','OS',32,78,80,0,3595081,0,80,77),P('Iván','OS',29,77,79,7500,3285419,0,79,75),P('Arteaga','OS',32,76,78,4100,2488818,0,79,73),P('Jorge Azkoitia','OS',27,76,77,0,3543865,0,77,71),P('Elvir Bolić','FV',29,80,84,0,6199373,0,84,79),P('Bolo','FV',27,78,80,3500,4421081,0,80,75),P('Roberto Peragón','FV',23,71,78,0,3782098,0,72,70),P('Hélder','OS',29,75,78,0,2909578,0,79,68)
        ]
      },
      {
        id: 'ESP_VLL', short: 'VLL', name: 'Real Valladolid', stadium: 'José Zorrilla',
        reputation: 68, budget: 5.5, kit1: ['#7c3aed', '#ffffff'], kit2: ['#ffffff', '#7c3aed'], pattern: 'stripe',
        players: [
          P('Albano Benjamín Bizzarri','KL',23,75,75,0,1631999,0,77,72),P('Ricardo','KL',29,74,78,4500,1536464,0,76,70),P('José Luis Santamaría','DEF',28,75,79,3500,1973758,0,78,72),P('Gaspar','DEF',22,74,80,0,1362333,0,77,72),P('Manuel Tena','DEF',24,72,76,0,1848905,0,72,67),P('Juan','DEF',21,62,70,0,213283,0,48,38),P('Harold Lozano','OS',29,78,83,7100,3956701,0,80,78),P('Eusébio','OS',37,78,79,5000,235619,0,81,76),P('Juan Manuel Peña','OS',28,77,82,5500,2967536,0,77,74),P('Dragan Ćirić','OS',26,77,79,0,4227422,0,80,77),P('Caminero','OS',33,77,79,8000,2238975,0,82,77),P('Pablo Javier Richetti','OS',24,76,79,0,2790879,0,74,54),P('Turu Flores','FV',30,78,82,7500,5848956,0,82,78),P('Cuauhtémoc Blanco','FV',28,77,81,0,5025155,0,79,76),P('Luis García','FV',23,76,76,0,5072185,0,78,72),P('Sergio Valentín Pachón','FV',24,75,80,0,3549194,0,76,71),P('Alberto Marcos','OS',27,76,81,3500,1934209,0,77,70),P('Chema','OS',25,75,79,4000,3166944,0,78,74)
        ]
      },
      {
        id: 'ESP_RSO', short: 'RSO', name: 'Real Sociedad', stadium: 'Anoeta',
        reputation: 75, budget: 9, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#111827', '#38bdf8'], pattern: 'stripe',
        players: [
          P('Alberto','KL',32,78,78,5000,2251295,0,80,75),P('Mattias Asper','KL',27,76,78,0,2529102,0,78,72),P('Luiz Alberto','DEF',23,77,81,0,2845805,0,80,77),P('José Antonio Pikabea','DEF',30,76,77,5500,2689150,0,79,77),P('Bjørn Tore Kvarme','DEF',29,75,78,0,1885605,0,77,67),P('Agustín Aranzábal','OS',28,80,84,10000,5485240,0,83,81),P('Francisco Javier De Pedro','OS',27,80,85,12000,6403559,0,84,79),P('Dmitry Khokhlov','OS',25,79,83,0,5647469,0,81,78),P('Tayfun','OS',27,78,82,0,3823943,0,80,76),P('Mikel Aramburu','OS',22,77,77,0,3170574,0,79,75),P('Iñigo Idiakez','OS',27,77,79,6000,4703034,0,80,78),P('Edgaras Jankauskas','FV',26,82,85,0,7757176,0,83,81),P('Óscar de Paula','FV',26,77,79,7000,5511475,0,80,78),P('Loren','FV',34,75,75,3500,886698,0,77,75),P('Haritz Múgika','FV',19,66,82,0,2269128,0,67,55),P('Aitor López Rekarte','OS',25,74,74,2000,2867692,0,79,75),P('Igor Gabilondo','OS',26,74,78,0,3062469,0,75,67),P('Xabi Alonso','OS',19,74,76,0,1637347,0,72,67)
        ]
      },
      {
        id: 'ESP_ESP', short: 'ESP', name: 'RCD Espanyol', stadium: 'Montjuïc',
        reputation: 72, budget: 8, kit1: ['#2563eb', '#ffffff'], kit2: ['#dc2626', '#111827'], pattern: 'stripe',
        players: [
          P('Juan Luis Mora','KL',27,76,79,6000,1886608,0,79,74),P('Alfredo Argensó','KL',26,72,75,1500,1928219,0,75,67),P('Pablo Óscar Rotchen','DEF',28,78,80,0,2953154,0,80,75),P('Alberto Lopo','DEF',21,72,76,0,1523474,0,77,72),P('Gerard','DEF',22,68,78,0,625972,0,64,57),P('Roger','OS',24,78,83,0,4317985,0,81,79),P('Toni Velamazán','OS',24,77,78,3200,4239017,0,79,74),P('Mauro Esteban Navas','OS',26,77,80,0,3505749,0,80,77),P('Antonio Soldevilla','OS',22,76,76,1500,2247995,0,78,72),P('Álex Fernández','OS',27,75,79,0,2907172,0,78,72),P('Cătălin Munteanu','OS',22,75,80,7200,3258746,0,79,73),P('Raúl Tamudo','FV',23,82,82,0,9524398,0,85,81),P('Juan Francisco Palencia','FV',28,79,82,0,1760615,0,80,64),P('Martín Posse','FV',25,79,82,9500,4506058,0,79,74),P('Miguel Ángel Benítez','FV',31,78,80,8000,4102637,0,81,77),P('Enrique de Lucas','FV',22,77,77,0,5117601,0,79,74),P('Óscar','FV',28,76,81,4000,5204705,0,79,77),P('Manel','FV',27,76,79,0,4734666,0,79,71)
        ]
      },
      {
        id: 'ESP_VIL', short: 'VIL', name: 'Villarreal CF', stadium: 'El Madrigal',
        reputation: 72, budget: 8.5, kit1: ['#facc15', '#1d4ed8'], kit2: ['#dc2626', '#facc15'], pattern: 'plain',
        players: [
          P('Javier López Vallejo','KL',25,76,80,0,2338608,0,79,76),P('Jesús Unanua','KL',32,75,76,0,2202048,0,78,72),P('Unai','DEF',24,79,79,0,3491586,0,81,77),P('José Ignacio Berruet','DEF',28,75,78,0,1072370,0,76,67),P('Quique Álvarez','DEF',25,74,77,0,1820736,0,77,69),P('Xavi Roca','DEF',27,74,77,0,1692432,0,72,61),P('Jesús Galván','DEF',26,70,78,0,860012,0,72,65),P('Constantin Gâlcă','OS',29,82,85,9000,6472781,0,85,83),P('Diego Cagna','OS',31,81,83,0,4508976,0,82,79),P('Rodolfo Arruabarrena','OS',25,79,83,0,3853156,0,80,78),P('Ballesteros','OS',25,78,82,3000,3399738,0,80,77),P('Jorge López','OS',22,77,77,0,3666258,0,79,72),P('Guillermo Amor','OS',33,77,78,0,1913354,0,79,74),P('Martín Palermo','FV',27,83,86,0,9674789,0,85,84),P('Víctor','FV',27,82,86,8000,5757921,0,82,77),P('Quique Martín','FV',28,79,83,6500,4874684,0,81,74),P('José Antonio Guayre','FV',21,79,79,0,5310328,0,82,77),P('Gheorghe Craioveanu','FV',33,78,81,2500,772449,0,81,74)
        ]
      },
      {
        id: 'ESP_MLL', short: 'MLL', name: 'RCD Mallorca', stadium: 'Son Moix',
        reputation: 73, budget: 8, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Carlos Ángel Roa','KL',31,80,82,0,2967969,0,81,79),P('Leo Franco','KL',23,79,79,0,1296727,0,81,76),P('Miguel Ángel Nadal','DEF',34,80,82,7000,1226321,0,82,78),P('Fernando Niño','DEF',27,78,82,1000,2760397,0,80,75),P('Gustavo Lionel Siviero','DEF',31,78,80,6800,2149443,0,80,69),P('Ariel Ibagaza','OS',24,80,84,7500,5716900,0,83,80),P('Vicente Engonga','OS',35,78,79,6000,947102,0,82,81),P('Fatih Akyel','OS',23,78,82,0,3821765,0,82,77),P('Miquel Soler','OS',36,77,78,2800,252500,0,79,75),P('Marcos','OS',32,77,81,0,3462780,0,79,75),P('Cristian Díaz','OS',25,76,85,0,3055726,0,79,63),P('Alberto Luque','FV',23,81,85,0,6394815,0,82,78),P('Samuel Eto\'o','FV',20,80,89,2000,7294006,0,82,78),P('Carlos','FV',24,79,82,6000,5222655,0,81,77),P('Leonardo Ángel Biagini','FV',24,76,80,5500,3710235,0,79,72),P('Veljko Paunović','OS',23,76,79,2000,1589696,0,77,74),P('Javier Olaizola','OS',31,76,78,4000,2508248,0,78,75),P('Francisco Soler','OS',31,76,77,1900,2519214,0,79,73)
        ]
      },
      {
        id: 'ESP_OSA', short: 'OSA', name: 'CA Osasuna', stadium: 'El Sadar',
        reputation: 66, budget: 4.5, kit1: ['#dc2626', '#1e3a8a'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Juan Carlos Unzué','KL',34,74,75,3500,1545015,0,75,72),P('Ricardo Sanzol','KL',25,73,79,0,766049,0,75,67),P('César Cruchaga','DEF',27,78,84,0,2531931,0,79,72),P('Rafael Andrés Olarra','DEF',23,77,86,0,2396419,0,76,51),P('Francisco Javier Jusué','DEF',21,74,74,0,1631658,0,77,72),P('José Manuel Mateo','DEF',26,73,80,0,1968951,0,74,71),P('Manolo','DEF',25,72,72,0,1984326,0,76,71),P('Ibán Pérez','DEF',26,70,78,0,1539980,0,72,67),P('Fernando','OS',29,79,84,10000,4744145,0,82,77),P('Leonel Gancedo','OS',30,79,83,0,4494304,0,81,78),P('Alfredo','OS',28,77,79,0,3540229,0,79,77),P('Pablo Contreras','OS',22,76,84,0,3046781,0,77,67),P('David Cano','OS',26,76,78,4000,3190472,0,77,72),P('César Palacios','OS',26,75,78,0,3640833,0,76,70),P('Iván Rosado','FV',27,79,83,0,5677723,0,81,78),P('Sabino','FV',23,75,75,0,3871656,0,77,72),P('Mariano Andrés Armentano','FV',26,75,78,0,3528778,0,77,72),P('John Aloisi','FV',25,75,77,0,2343498,0,65,61)
        ]
      },
      {
        id: 'ESP_LPA', short: 'LPA', name: 'UD Las Palmas', stadium: 'Insular',
        reputation: 64, budget: 4, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Nacho González','KL',29,77,79,0,2273811,0,73,72),P('Željko Cicović','KL',30,76,78,0,1741828,0,79,75),P('Gabriel Francisco Schürrer','DEF',29,78,80,7000,2873098,0,80,77),P('Ramón','DEF',26,77,81,0,2548124,0,79,76),P('Jaime Quesada','DEF',29,76,78,3000,1720987,0,79,70),P('Tomás Olías','DEF',32,75,79,4000,1200541,0,77,68),P('Vincent Samways','OS',32,78,79,0,3375464,0,81,78),P('Thordur Gudjonsson','OS',27,77,79,0,3191904,0,77,70),P('Juan José Jayo','OS',28,77,80,0,1986438,0,76,72),P('Pablo Lago','OS',26,76,80,1400,3403841,0,77,67),P('Paqui','OS',30,76,78,0,1692561,0,78,72),P('Juan Carlos Socorro','OS',29,75,78,0,2793283,0,78,73),P('Tevenet','FV',27,77,79,0,4472116,0,79,74),P('Orlando','FV',28,76,78,0,3942306,0,79,67),P('Marcos Sequeiros','FV',28,75,78,0,3916826,0,78,67),P('Eloy','FV',30,74,78,0,3098919,0,77,60),P('Josico','OS',26,74,78,0,2483273,0,75,67),P('Edu Alonso','OS',27,74,79,3000,2733513,0,77,72)
        ]
      },
      {
        id: 'ESP_TEN', short: 'TEN', name: 'CD Tenerife', stadium: 'Heliodoro Rodríguez',
        reputation: 64, budget: 4, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1d4ed8', '#ffffff'], pattern: 'plain',
        players: [
          P('Julio Iglesias','KL',28,75,78,0,1213373,0,76,67),P('Sérgio','KL',24,72,78,0,1407087,0,71,57),P('David Charcos','DEF',26,76,79,0,1996509,0,77,72),P('Alexis','DEF',27,74,77,6000,1936404,0,76,72),P('Federico Lussenhoff','OS',27,79,83,0,3690160,0,81,78),P('Bino','OS',28,78,79,0,3469835,0,81,73),P('Hugo Morales','OS',26,77,82,0,4455678,0,80,78),P('Federico Basavilbaso','OS',27,77,79,0,3746407,0,79,75),P('Pablo Paz','OS',28,76,78,6000,3264595,0,78,76),P('Jaime','OS',28,76,79,8000,3686307,0,79,75),P('Iván Ania','FV',23,79,79,5000,5000385,0,81,78),P('Bruno Marioni','FV',26,78,82,0,4562648,0,80,75),P('Pier','FV',29,78,79,6000,5102168,0,79,78),P('Esteban Fuertes','FV',28,75,79,0,2236756,0,77,71),P('Javi López','OS',27,75,78,4500,2474799,0,75,70),P('Manel','OS',30,74,78,3500,1806846,0,79,77),P('Samuel Slovak','OS',25,74,82,3000,2609822,0,72,72),P('Igor Simutenkov','FV',28,74,78,0,3740395,0,78,74)
        ]
      },
      {
        id: 'ESP_ZAR', short: 'ZAR', name: 'Real Zaragoza', stadium: 'La Romareda',
        reputation: 70, budget: 6.5, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#facc15', '#111827'], pattern: 'plain',
        players: [
          P('Juanmi','KL',30,79,80,6000,3065508,0,81,77),P('César Láinez','KL',24,74,74,2000,1194087,0,75,70),P('Paco','DEF',31,81,83,5000,3721467,0,83,80),P('Esquerdinha','DEF',29,79,82,4000,2586884,0,81,74),P('Xavier Aguado','DEF',33,78,81,7400,1588007,0,81,78),P('Luis Carlos Cuartero','DEF',25,78,80,3000,2704992,0,80,75),P('Gary Sundgren','DEF',33,77,78,6000,1324948,0,79,78),P('Jordi Ferrón','DEF',22,77,80,0,2485849,0,79,72),P('Roberto Miguel Acuña','OS',29,83,84,10000,5450811,0,85,81),P('Marcos Vales','OS',26,77,78,6000,4050161,0,78,75),P('José Ignacio','OS',27,77,79,8000,2989249,0,79,72),P('Santiago Aragón','OS',33,76,78,7500,1868877,0,77,73),P('Ander Garitano','OS',32,76,79,7000,2622329,0,78,74),P('Pablo','OS',29,76,80,8000,2494307,0,78,74),P('Goran Drulic','FV',24,80,82,18300,6344386,0,80,73),P('Paulo Roberto Jamelli','FV',26,79,81,6000,5527327,0,80,76),P('Juanele','FV',30,79,81,7000,4921852,0,80,77),P('Martín Vellisca','FV',29,78,79,4000,5252964,0,81,77)
        ]
      }
    ]
  });
})(window.FGM);