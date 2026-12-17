(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

  FGM.Registry.registerCountry({
    id: 'BEL', name: { tr: 'Belçika', en: 'Belgium' },
    isEuropean: true, uefaRank: 11, clSpots: 2, uefaSpots: 3
  });

  FGM.Registry.registerLeague({
    id: 'BEL_1', countryId: 'BEL', tier: 1,
    name: { tr: 'Belçika Jupiler League', en: 'Belgian First Division' },
    reputation: 73, relegationCount: 2,
    clubs: [
      {
        id: 'BEL_GNK', short: 'GNK', name: 'KRC Genk', stadium: 'Fenixstadion',
        reputation: 75, budget: 8, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Jan Moons','KL',30,74,76,2750,1202709,0,74,62),P('István Brockhauser','KL',37,72,75,1000,260147,0,73,61),P('Zokora','DEF',20,76,83,600,1357577,0,76,63),P('Wilfried Delbroek','DEF',28,74,77,3000,1082236,0,74,62),P('Ervin Fakaj','DEF',25,72,76,0,1504845,0,72,61),P('Hans Leenders','DEF',20,64,75,0,322073,0,65,55),P('Fatih Ülüsoy','DEF',18,60,75,0,203447,0,52,48),P('Ben Van Briel','DEF',19,60,76,0,147900,0,52,48),P('Akran Roumani','OS',23,76,78,800,1810070,0,77,63),P('Josip Skoko','OS',25,75,82,3750,2055530,0,75,62),P('Koen Daerden','OS',19,74,80,800,1375965,0,74,62),P('Bernd Thijs','OS',23,74,78,2750,1610883,0,74,62),P('Blessing Kaku','OS',23,74,78,1000,2182684,0,77,62),P('Juha Reini','OS',26,72,76,1000,589717,0,73,61),P('Wesley Sonck','FV',22,76,80,1600,3802340,0,79,69),P('Beli Moumouni Dagano','FV',20,75,82,0,3055161,0,75,63),P('David Paas','FV',30,74,75,3500,1545848,0,74,62),P('Mike Origi','FV',33,74,75,1600,762898,0,74,62)
        ]
      },
      {
        id: 'BEL_BRU', short: 'BRU', name: 'Club Brugge', stadium: 'Jan Breydel',
        reputation: 77, budget: 9.5, kit1: ['#1d4ed8', '#111827'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Dany Verlinden','KL',37,76,77,3750,480264,0,76,69),P('Dejan Nemec','KL',24,74,80,2500,1698402,0,74,62),P('Milan Lesnjak','DEF',25,75,80,2500,1102821,0,75,62),P('Hans Cornelis','DEF',18,71,79,800,1093055,0,72,60),P('Christophe De Lande','DEF',19,64,75,0,292814,0,55,50),P('Timmy Simons','OS',24,78,82,2500,3295381,0,81,70),P('Gaëtan Englebert','OS',25,78,80,3400,3317220,0,79,70),P('Philippe Clement','OS',27,77,80,3800,1818207,0,77,64),P('Peter Van Der Heyden','OS',24,77,79,2500,2870387,0,78,69),P('Olivier De Cock','OS',25,76,78,3400,1665100,0,76,63),P('Nzelo Hervé Lembi','OS',25,76,81,3400,2320958,0,77,70),P('Gert Verheyen','FV',30,79,82,5000,3263100,0,82,72),P('Rune Lange','FV',24,77,82,3500,3668228,0,77,64),P('Andrés Mendoza','FV',23,76,84,5400,4614188,0,75,63),P('Sandy Martens','FV',28,75,79,3400,2459050,0,75,63),P('Ebou Sillah','FV',21,75,82,1200,2597401,0,75,64),P('Nastja Čeh','OS',23,75,83,0,2819249,0,75,68),P('Tjörven De Brul','OS',28,75,78,3400,1577957,0,75,62)
        ]
      },
      {
        id: 'BEL_AND', short: 'AND', name: 'RSC Anderlecht', stadium: 'Constant Vanden Stock',
        reputation: 79, budget: 12, kit1: ['#6d28d9', '#ffffff'], kit2: ['#ffffff', '#6d28d9'], pattern: 'plain',
        players: [
          P('Željko Pavlović','KL',30,76,76,2000,1100139,0,74,70),P('Filip De Wilde','KL',37,76,79,4000,815429,0,79,74),P('Bertrand Crasson','DEF',29,77,77,3750,1637388,0,79,72),P('Aleksandar Ilić','DEF',32,76,78,3400,1154736,0,77,70),P('Glen De Boeck','DEF',29,76,78,3750,1638615,0,78,71),P('Olivier Doll','DEF',28,76,76,3000,1286843,0,77,68),P('Nikos Kounenakis','DEF',23,71,76,0,533504,0,71,60),P('Kevin Nicolay','DEF',20,69,74,0,249460,0,62,52),P('Walter Baseggio','OS',22,79,85,5000,2802832,0,82,73),P('Yves Vanderhaeghe','OS',31,78,78,3750,1804781,0,81,73),P('Marc Hendrickx','OS',27,77,77,3750,2511482,0,79,70),P('Davy Oyen','OS',25,75,77,2500,1433797,0,75,63),P('Besnik Hasi','OS',29,75,78,3000,1469184,0,75,59),P('Tarek El-Saïd','OS',23,75,83,2000,4011504,0,75,68),P('Nenad Jestrović','FV',25,78,80,5000,3623565,0,79,70),P('Ivica Mornar','FV',27,77,79,3750,2892817,0,78,67),P('Alin Stoica','FV',21,77,85,3400,3441908,0,80,72),P('Gilles De Bilde','FV',30,77,83,6000,3253154,0,79,72)
        ]
      },
      {
        id: 'BEL_GNT', short: 'GNT', name: 'KAA Gent', stadium: 'Jules Ottenstadion',
        reputation: 71, budget: 5.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Frédéric Herpoel','KL',26,77,77,2000,1830515,0,79,70),P('Tom Hofman','KL',28,67,72,0,51319,0,57,52),P('Geri Cipi','DEF',25,76,80,1600,1745308,0,77,69),P('Thomas Vasov','DEF',29,75,76,1600,1187981,0,75,62),P('Anders Christensen','DEF',23,74,77,1600,536181,0,74,62),P('Cédric Carrez','DEF',27,72,75,2000,563281,0,73,61),P('Wim Geeraerts','DEF',26,66,66,0,45596,0,56,51),P('León Campos','DEF',15,64,83,0,366797,0,55,51),P('Vital Borkelmans','OS',38,76,76,3000,79218,0,76,63),P('Eric Joly','OS',28,76,78,3000,1626742,0,76,63),P('Jacky Peeters','OS',31,76,78,3000,1028966,0,78,69),P('Darko Anic','OS',27,75,84,0,1042310,0,74,60),P('Sasö Gajser','OS',27,75,77,1600,1654615,0,75,68),P('Nasredine Kraouche','OS',21,75,77,1800,2089335,0,75,67),P('Gunther Schepens','FV',28,76,77,3000,2163512,0,76,63),P('Alexandros Kaklamanos','FV',27,74,76,2500,901172,0,74,62),P('Samuel Wiart','FV',28,74,77,3000,1849086,0,74,51),P('Jérôme Lempereur','FV',27,72,75,1200,896836,0,73,61)
        ]
      },
      {
        id: 'BEL_STA', short: 'STA', name: 'Standard Liège', stadium: 'Maurice Dufrasne',
        reputation: 74, budget: 7, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Filip Šušnjara','KL',26,74,77,1500,666472,0,71,60),P('Khalid Fouhami','KL',28,74,77,2500,1988221,0,74,62),P('Liviu Ciobotariu','DEF',30,77,78,3400,1420780,0,77,66),P('Godwin Okpara','DEF',28,75,79,4200,1144059,0,75,70),P('Joseph Enakarhire','DEF',18,71,74,400,193472,0,60,47),P('George Blay','DEF',20,70,75,1600,613424,0,70,60),P('Antony Pasqualino','DEF',20,62,62,0,143784,0,54,44),P('Boris Bertrand','DEF',17,60,60,0,128895,0,52,43),P('Johan Walem','OS',29,79,83,6000,2626515,0,81,74),P('Ivica Dragutinović','OS',25,77,79,3400,2990112,0,78,68),P('Eric Van Meir','OS',33,76,78,4200,1041510,0,79,72),P('Harald Meyssen','OS',29,76,77,2500,1778751,0,77,60),P('Didier Ernst','OS',29,74,76,3400,1844786,0,77,63),P('David Brocken','OS',30,74,77,3400,1281053,0,74,63),P('Moreira','FV',23,76,82,2800,3388810,0,75,55),P('Ole Martin Årst','FV',26,76,78,4200,2689828,0,77,62),P('Michaël Goossens','FV',27,75,78,4200,2543521,0,78,66),P('Gonzague Van Dooren','FV',21,74,76,2500,2015944,0,74,62)
        ]
      },
      {
        id: 'BEL_MOU', short: 'MOU', name: 'Excelsior Mouscron', stadium: 'Le Canonnier',
        reputation: 70, budget: 4.5, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Francky Vandendriessche','KL',30,75,76,2000,1076925,0,75,66),P('Kurt Vandoorne','KL',25,72,75,800,580444,0,72,63),P('Michał Żewłakow','DEF',25,77,78,3000,1652020,0,77,67),P('Alexandre Teklak','DEF',25,75,75,1200,1237459,0,74,63),P('Gordan Vidovic','DEF',33,74,77,3400,639002,0,75,67),P('Olivier Besengez','DEF',29,70,75,1200,884728,0,72,63),P('Kevin Pecqueux','DEF',19,68,70,400,347906,0,64,54),P('Jimmy Hempte','DEF',19,66,68,100,153576,0,56,45),P('Tonči Martić','OS',28,75,76,3000,1283189,0,75,66),P('Koen De Vleeschauwer','OS',30,75,75,1200,1272233,0,74,64),P('Steve Dugardein','OS',27,75,75,1600,1681940,0,74,66),P('Marco Casto','OS',29,75,75,1600,820918,0,75,66),P('Geoffrey Claeys','OS',26,74,77,2400,1451170,0,74,62),P('David Crv','OS',24,70,79,700,929207,0,71,54),P('Marcin Żewłakow','FV',25,76,77,3000,2649052,0,77,67),P('Dejan Mitrovic','FV',28,76,76,2000,1776245,0,75,67),P('Zoran Ban','FV',28,74,76,3000,1690870,0,74,62),P('Claude Bakadal','FV',25,72,76,800,1152369,0,70,59)
        ]
      },
      {
        id: 'BEL_LOK', short: 'LOK', name: 'Sporting Lokeren', stadium: 'Daknamstadion',
        reputation: 68, budget: 3.8, kit1: ['#ffffff', '#111827'], kit2: ['#facc15', '#111827'], pattern: 'plain',
        players: [
          P('Daniel Zitka','KL',26,75,76,600,506387,0,75,62),P('Mladen Dabanovic','KL',29,74,78,2100,1107441,0,74,67),P('Alen Mrzlečki','DEF',27,75,78,0,1031169,0,75,62),P('Patrice Zéré','DEF',30,75,76,1600,868149,0,75,62),P('Suad Katana','DEF',32,74,78,2250,417850,0,74,62),P('Steven De Geest','DEF',20,70,75,400,644596,0,71,59),P('Camille Muzinga','DEF',21,64,69,0,359633,0,65,55),P('Bart De Smet','DEF',18,60,76,0,151098,0,52,48),P('Rúnar Kristinsson','OS',31,76,78,1600,1298796,0,77,63),P('Arnar Grétarsson','OS',29,75,76,1600,1148633,0,76,62),P('Audun Helgason','OS',27,75,76,1600,1112248,0,76,62),P('Petter Norman Rudi','OS',27,75,76,0,1375941,0,72,68),P('Mamadou Coulibaly','OS',24,74,76,400,1300850,0,74,62),P('Roman Vonášek','OS',33,74,75,1600,872746,0,74,62),P('Sambegou Bangoura','FV',19,75,78,400,2164773,0,75,63),P('Patrick Zoundi','FV',18,69,74,0,886001,0,70,59),P('Isa Nikiema','FV',23,69,75,0,1060599,0,72,63),P('Blaise Bapo Pola','FV',21,67,72,400,1223343,0,67,57)
        ]
      },
      {
        id: 'BEL_STV', short: 'STV', name: 'Sint-Truiden (STVV)', stadium: 'Stayen',
        reputation: 66, budget: 3.2, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Dušan Belić','KL',30,72,75,800,915453,0,73,63),P('Davy Schollen','KL',23,71,78,300,269544,0,70,57),P('Nicky Hayen','DEF',20,72,80,1000,948360,0,73,59),P('Philippe Lenglois','DEF',28,70,75,600,329706,0,72,59),P('Peter Voets','DEF',32,69,72,600,586545,0,72,58),P('Robbie Dello','DEF',22,69,69,400,553452,0,71,57),P('Robrecht Deckers','DEF',20,66,71,300,275028,0,66,50),P('Stijn Vangeffelen','DEF',18,64,67,300,106091,0,55,48),P('Danny Boffin','OS',35,76,79,2400,287591,0,78,70),P('Claude Kalisa','OS',24,74,78,750,1421331,0,71,59),P('Gunther Verjans','OS',27,72,77,1600,1002809,0,74,64),P('Wouter Vrancken','OS',22,72,78,1000,1096700,0,72,59),P('Peter Delorge','OS',21,71,78,600,814191,0,72,58),P('Kris Buvens','OS',21,70,78,300,783599,0,71,57),P('Dalibor Mitrović','FV',23,75,77,600,1820880,0,75,62),P('Désiré Mbonabucya','FV',24,72,75,1000,1243104,0,74,60),P('Bram Vangeel','FV',20,71,78,400,828526,0,71,59),P('Marcos Pereira','FV',26,69,72,600,1016186,0,70,50)
        ]
      },
      {
        id: 'BEL_GBA', short: 'GBA', name: 'Germinal Beerschot', stadium: 'Olympisch Stadion',
        reputation: 68, budget: 4, kit1: ['#6d28d9', '#ffffff'], kit2: ['#ffffff', '#6d28d9'], pattern: 'plain',
        players: [
          P('Luciano','KL',21,74,80,0,839896,0,74,62),P('Samir Beloufa','DEF',21,75,82,1150,206603,0,75,64),P('Djorde Svetlicic','DEF',27,72,76,1600,650579,0,72,61),P('Vinko Marinovic','DEF',30,72,76,1200,887135,0,73,61),P('Jelle Van Damme','DEF',17,64,80,0,282242,0,55,50),P('Bert Dhont','OS',27,76,76,1600,1324988,0,76,63),P('Filip Haagdoren','OS',31,75,76,1600,746030,0,75,63),P('Aleksandar Mutavdzic','OS',22,75,77,1200,1727448,0,75,63),P('Tim Reigel','OS',20,73,77,300,1083754,0,73,61),P('Bart Van Zundert','OS',20,73,75,400,851478,0,73,61),P('Stéphane Van der Heyden','OS',32,72,75,1800,335174,0,72,60),P('Marc Degryse','FV',35,79,83,4200,385828,0,78,65),P('Robby Van De Weyer','FV',26,74,75,2000,1774414,0,74,62),P('Lee Sang Il','FV',22,73,76,0,1969605,0,73,61),P('Dirk Huysmans','FV',27,71,76,1800,1831402,0,72,60),P('Steve Cooreman','OS',25,71,75,2500,1317025,0,72,60),P('Moktar Sadani','FV',21,71,75,0,1574803,0,70,52),P('Pieterjan Monteyne','OS',18,70,77,0,413584,0,63,49)
        ]
      },
      {
        id: 'BEL_WES', short: 'WES', name: 'KVC Westerlo', stadium: 'Het Kuipje',
        reputation: 66, budget: 3.2, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Bart Deelkens','KL',23,76,82,600,867335,0,76,63),P('Jonathan Bourdon','KL',19,72,80,250,436868,0,73,61),P('Frank Machiels','DEF',31,74,74,650,983530,0,75,63),P('Sydney Lammens','DEF',24,74,75,500,925120,0,74,62),P('Sadio Ba','DEF',28,74,74,500,954222,0,74,62),P('Mario Verheyen','DEF',27,70,74,500,796637,0,71,59),P('Antônio','DEF',23,69,72,400,714025,0,70,59),P('Kenny Vanhoevelen','DEF',18,64,76,150,270573,0,65,55),P('Frank Dauwen','OS',33,75,76,650,637873,0,75,62),P('Björn De Coninck','OS',25,75,75,550,1531313,0,75,62),P('Sammy Van Den Bossche','OS',24,74,75,0,1573159,0,74,62),P('Marc Schaessens','OS',32,74,75,650,576043,0,74,62),P('Bart Willemsen','OS',20,74,77,300,1160306,0,74,62),P('Yves Serneels','OS',28,71,75,800,831679,0,72,60),P('Vedran Pelić','FV',25,75,75,600,1995470,0,75,62),P('Francis Severeyns','FV',33,74,78,2500,565420,0,74,62),P('Jef Delen','FV',25,74,74,600,1826054,0,74,62),P('Mark Wagemakers','FV',23,70,75,0,1243852,0,64,49)
        ]
      },
      {
        id: 'BEL_LIE', short: 'LIE', name: 'Lierse SK', stadium: 'Herman Vanderpoorten',
        reputation: 67, budget: 3.6, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'plain',
        players: [
          P('Yves Van Der Straeten','KL',30,75,77,2500,1039065,0,75,62),P('Patrick Deman','KL',32,75,75,1200,562199,0,75,62),P('Igor Nikolovski','DEF',27,76,78,0,1087117,0,75,66),P('Gela Shekiladze','DEF',30,75,75,1200,862427,0,75,67),P('Jerry Poorters','DEF',22,71,78,600,731007,0,72,60),P('Tim De Keyser','DEF',22,70,79,800,689011,0,71,59),P('Mamuka Tsereteli','DEF',22,68,75,0,1070301,0,69,51),P('Stef Wils','DEF',18,67,75,0,418429,0,62,52),P('Jonas De Roeck','OS',21,75,78,0,1204906,0,75,62),P('Axel Smeets','OS',27,75,75,1600,776125,0,75,62),P('Karel Snoeckx','OS',27,75,75,2500,1579313,0,75,62),P('Steve Laeremans','OS',29,75,76,2200,1302218,0,75,62),P('Frank Leen','OS',30,74,75,2200,1038341,0,74,68),P('Werry Sels','OS',27,74,77,1200,1602653,0,74,62),P('Geir Frigård','FV',30,75,79,0,941695,0,67,57),P('Archie Thompson','FV',22,74,76,0,2989064,0,74,63),P('Stein Huysegems','FV',19,72,83,1600,1515294,0,73,61),P('Stijn Janssens','FV',18,70,70,0,840066,0,68,57)
        ]
      },
      {
        id: 'BEL_ANT', short: 'ANT', name: 'Royal Antwerp', stadium: 'Bosuilstadion',
        reputation: 65, budget: 3.4, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Oldřich Pařízek','KL',29,73,76,1200,1248589,0,73,61),P('Aleksander Klak','KL',30,71,77,0,668216,0,71,63),P('Stefaan Leleu','DEF',31,75,75,1200,813302,0,75,62),P('Bernt Evens','DEF',22,74,76,600,1101359,0,74,62),P('Harald Pinxten','DEF',23,71,76,0,445547,0,60,47),P('Karel D\'Haene','DEF',20,70,78,400,846968,0,71,59),P('Mike Van Gele','DEF',18,60,74,0,179701,0,52,48),P('Jelle Schotte','DEF',17,60,75,0,164736,0,52,48),P('Noureddine Ziyatti','OS',26,75,77,0,2228061,0,75,54),P('Tony Sergeant','OS',24,74,79,600,1419076,0,74,62),P('William Verbeeck','OS',25,74,78,1200,1419531,0,74,62),P('Gunter Ribus','OS',22,73,76,600,1383484,0,73,61),P('Jurgen De Neys','OS',26,71,74,800,1002193,0,72,60),P('Giovanni Dekeyser','OS',24,71,71,0,914659,0,65,54),P('Patrick Goots','FV',35,74,75,2000,107821,0,74,62),P('Omar Mussa','FV',20,71,78,0,1822592,0,67,50),P('Sead Salahovic','FV',23,71,74,1000,1090428,0,72,60),P('Lanre Bimbo Fatokun','FV',22,70,75,800,741702,0,71,52)
        ]
      },
      {
        id: 'BEL_CHA', short: 'CHA', name: 'Sporting Charleroi', stadium: 'du Pays de Charleroi',
        reputation: 64, budget: 3, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('István Dudás','KL',27,75,76,1200,1361786,0,75,62),P('Wilfried Godart','KL',29,71,74,700,775204,0,67,55),P('Etchi','DEF',26,73,75,800,970936,0,73,59),P('Mohammed Reza Mahdavi','DEF',28,72,74,600,783970,0,72,62),P('Marc Vangronsveld','DEF',28,70,74,1500,483891,0,70,57),P('Serge Eputa','DEF',21,68,72,250,210613,0,62,48),P('Sylla','DEF',21,68,75,0,617067,0,63,49),P('Romuald Petit','DEF',28,67,71,450,397572,0,67,55),P('Franck Defays','OS',27,75,78,2000,1471013,0,76,60),P('Branko Milovanovic','OS',28,75,77,1600,1494176,0,75,64),P('Bertin Tokéné','OS',26,75,78,2500,1248805,0,75,64),P('Grégory Dufer','OS',19,75,80,2000,1403030,0,76,63),P('Miklós Lendvaï','OS',26,75,78,1500,1791972,0,75,63),P('Ronald Foguenne','OS',30,74,75,1500,1761033,0,74,63),P('Christian Negouai','FV',23,72,76,1200,1931152,0,73,59),P('Awona Stéphane Biakolo','FV',19,72,80,0,1911045,0,72,53),P('Dimitri de Condé','FV',26,72,76,2500,1060731,0,74,63),P('Sergio Rubén Rojas','FV',27,72,75,2500,1682762,0,73,55)
        ]
      },
      {
        id: 'BEL_LOU', short: 'LOU', name: 'RAA Louviéroise', stadium: 'du Tivoli',
        reputation: 63, budget: 2.8, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Jan Van Steenberghe','KL',29,71,74,800,554079,0,72,59),P('Jean-François Lecomte','KL',32,71,74,650,749178,0,71,59),P('Domenico Olivieri','DEF',33,73,75,1200,203045,0,74,66),P('Önder Turacı','DEF',19,73,78,800,729476,0,68,56),P('Alexandre Bryssinck','DEF',20,71,78,800,648679,0,72,55),P('Thierry Siquet','DEF',32,71,74,1000,310829,0,72,59),P('Eric Scalia','DEF',28,69,72,800,400165,0,70,48),P('Masahiro Endo','DEF',30,68,71,600,534358,0,69,58),P('Benoît Thans','OS',36,76,77,1600,191035,0,75,66),P('Oliver Suray','OS',29,74,76,1200,825312,0,74,60),P('Manu Karagiannis','OS',34,72,76,1600,276560,0,74,61),P('Fabien Delbeeke','OS',27,71,74,500,692883,0,72,59),P('Vincas Jonaïtis','OS',25,70,72,600,414914,0,70,53),P('Alan Haydock','OS',25,69,76,600,998212,0,70,57),P('Jean-Jacques Missé Missé','FV',32,73,77,1500,794262,0,74,62),P('Pascal Dias','FV',25,72,76,1000,742140,0,73,63),P('Nicolas Ouédec','FV',29,72,82,0,1213468,0,73,66),P('Yves Buelinckx','FV',29,71,73,800,661625,0,71,55)
        ]
      },
      {
        id: 'BEL_LOM', short: 'LOM', name: 'Lommel SK', stadium: 'Soevereinstadion',
        reputation: 62, budget: 2.6, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Gert Davidts','KL',29,71,75,800,723462,0,72,59),P('Mark Volders','KL',24,67,74,500,363569,0,67,55),P('Carl Hoefkens','DEF',22,75,82,1600,1350874,0,77,67),P('Didier Segers','DEF',36,72,72,500,73450,0,73,59),P('Daniël Nassen','DEF',34,72,72,500,95943,0,73,60),P('Wim Van Diest','DEF',24,71,77,400,483717,0,72,59),P('Michel Noben','DEF',31,71,71,600,436534,0,72,59),P('Harm Luyten','DEF',17,60,69,0,80552,0,52,43),P('Richard Culek','OS',27,75,76,450,971055,0,75,60),P('Zsolt Bárányos','OS',25,75,77,500,1530611,0,75,60),P('Kris Vincken','OS',23,74,77,500,1094448,0,74,60),P('Pedrag Filipovic','OS',26,73,74,800,1039609,0,73,61),P('Wim Mennes','OS',24,70,75,400,1065308,0,71,58),P('Dirk Schoofs','OS',21,70,74,400,801280,0,71,58),P('Nenad Bjekovic Jr.','FV',27,75,78,0,1416920,0,74,60),P('Ibrahim Tankary','FV',29,74,75,400,536771,0,71,58),P('Miroslaw Waligora','FV',31,72,72,800,887906,0,74,63),P('Dieter Dekelver','FV',21,70,77,750,741959,0,71,58)
        ]
      },
      {
        id: 'BEL_RWD', short: 'RWD', name: 'RWD Molenbeek', stadium: 'Edmond Machtens',
        reputation: 62, budget: 2.6, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Pascal Jacquemain','KL',30,63,69,0,0,0,54,44),P('Yvan De Wilde','KL',35,63,71,0,0,0,57,51),P('Nansha Kalonji','DEF',28,61,71,0,0,0,64,60),P('Vincent Dequenne','DEF',35,61,68,0,0,0,52,43),P('Thierry Bronckaers','DEF',20,61,68,0,0,0,54,44),P('Carl Massagie','DEF',36,60,74,0,0,0,63,49),P('Jérôme Rosa Chaveiro','DEF',23,60,70,0,0,0,59,47),P('Johan Maes','DEF',30,60,69,0,0,0,52,43),P('Fred Marchal','OS',27,63,68,0,0,0,54,44),P('Andy Huet','OS',22,63,67,0,0,0,52,43),P('Alain Blanckaert','OS',33,63,69,0,0,0,63,46),P('Kurt Moons','OS',28,62,70,0,0,0,57,46),P('Frédéric Hinnens','OS',30,62,71,0,0,0,56,45),P('Bjorn Renty','OS',33,62,71,0,0,0,68,54),P('Marc Quaden','FV',30,63,68,0,0,0,54,44),P('Roel Vaeyens','FV',22,63,68,0,0,0,59,46),P('Nikita Van Oycke','FV',24,62,71,0,0,0,63,53),P('Didier Boulet','FV',32,61,66,0,0,0,54,44)
        ]
      },
      {
        id: 'BEL_BEV', short: 'BEV', name: 'KSK Beveren', stadium: 'Freethiel',
        reputation: 63, budget: 2.8, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Gilbert Bodart','KL',38,74,82,0,397379,0,77,62),P('Philip Deckers','KL',21,64,75,0,392294,0,65,55),P('Kenny De Vuyst','DEF',23,70,73,600,762907,0,71,59),P('Stephaen Vereecken','DEF',17,64,74,0,119566,0,55,48),P('Arsène','DEF',20,64,64,0,331220,0,65,55),P('Andy Vereertbrugghen','DEF',21,64,73,400,334306,0,65,55),P('Peter Versonnen','DEF',19,60,69,0,130593,0,52,48),P('Christophe D\'eer','DEF',21,60,64,0,140147,0,52,48),P('Gunter De Meyer','OS',33,74,74,900,717538,0,74,62),P('Davy Theunis','OS',21,73,78,600,1114364,0,73,61),P('Stijn Vlaminck','OS',22,73,78,700,1087669,0,73,61),P('Stéphane Demets','OS',24,72,72,600,955305,0,73,61),P('Johan Van Rumst','OS',23,71,76,700,1307122,0,72,60),P('Mehdi Makhloufi','OS',22,69,74,0,277802,0,63,53),P('Steven Wostijn','FV',25,74,75,800,1545075,0,74,62),P('Tomas Danilevičius','FV',22,70,74,0,1025374,0,62,48),P('Demkine','FV',25,69,83,1200,1848974,0,70,59),P('Zézétou','FV',20,67,83,0,959616,0,67,57)
        ]
      },
      {
        id: 'BEL_AAL', short: 'AAL', name: 'Eendracht Aalst', stadium: 'Pierre Cornelis',
        reputation: 60, budget: 2.4, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Vladan Kujović','KL',22,75,80,500,771347,0,75,62),P('Rade Mojovic','KL',30,66,72,600,391587,0,66,56),P('David Van Hoyweghen','DEF',25,73,74,600,892026,0,73,61),P('Jan Verlinden','DEF',24,69,75,0,1577688,0,75,51),P('Bram Vermeulen','DEF',19,64,71,0,132913,0,55,51),P('Kader Seydi','DEF',25,63,73,0,342245,0,62,48),P('Frederik Cleemput','DEF',17,60,74,0,148529,0,52,48),P('Hans Moyson','DEF',17,60,66,0,102385,0,52,48),P('Georges Arts','OS',31,74,74,600,782082,0,74,62),P('Kristof Kestens','OS',20,73,76,300,1088276,0,73,61),P('Tim Aelbrecht','OS',19,72,77,200,1014497,0,73,61),P('Ringo Jacobs','OS',20,71,76,200,596419,0,72,60),P('Karim Bridji','OS',19,70,78,0,818588,0,68,49),P('René Klomp','OS',26,70,75,800,1013020,0,71,59),P('Damir Stojak','FV',26,73,75,0,827765,0,73,60),P('Patrick Dimbala','FV',19,71,78,400,1161552,0,72,54),P('Björn De Wilde','FV',22,71,76,0,1568608,0,73,60),P('Johan Grommen','FV',23,66,72,400,434959,0,63,49)
        ]
      }
    ]
  });
})(window.FGM);

