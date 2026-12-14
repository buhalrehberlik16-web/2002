(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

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
          P('Jan Moons','KL',30,75), P('István Brockhauser','KL',37,68), P('Wilfried Delbroek','DEF',29,71),
          P('Igor Tomašić','DEF',24,72), P('Juha Reini','DEF',26,71), P('Akram Roumani','DEF',23,70),
          P('Marco Ingrao','DEF',19,66), P('Didier Zokora','OS',20,76), P('Josip Skoko','OS',25,77),
          P('Bernd Thijs','OS',22,76), P('Koen Daerden','OS',19,73), P('Mirsad Bešlija','OS',22,72),
          P('Filip Daems','DEF',22,70), P('Wesley Sonck','FV',23,80), P('Moumouni Dagano','FV',20,77),
          P('Kevin Vandenbergh','FV',18,68), P('Takayuki Suzuki','FV',25,72), P('Mike Origi','FV',33,69)
        ]
      },
      {
        id: 'BEL_BRU', short: 'BRU', name: 'Club Brugge', stadium: 'Jan Breydel',
        reputation: 77, budget: 9.5, kit1: ['#1d4ed8', '#111827'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Dany Verlinden','KL',38,76), P('Stijn Stijnen','KL',20,66), P('Birger Maertens','DEF',21,69),
          P('Philippe Clement','DEF',27,75), P('Marek Špilár','DEF',26,72), P('Peter Van Der Heyden','DEF',25,75),
          P('Olivier De Cock','DEF',26,71), P('Ivan Gvozdenović','DEF',23,70), P('Timmy Simons','OS',24,78),
          P('Gaëtan Englebert','OS',25,75), P('Nastja Čeh','OS',23,76), P('Hans Cornelis','DEF',18,64),
          P('Gert Verheyen','FV',30,78), P('Andrés Mendoza','FV',23,78), P('Rune Lange','FV',24,75),
          P('Sandy Martens','FV',28,74), P('Josip Šimić','FV',24,72), P('Bengt Sæternes','FV',26,72)
        ]
      },
      {
        id: 'BEL_AND', short: 'AND', name: 'RSC Anderlecht', stadium: 'Constant Vanden Stock',
        reputation: 79, budget: 12, kit1: ['#6d28d9', '#ffffff'], kit2: ['#ffffff', '#6d28d9'], pattern: 'plain',
        players: [
          P('Filip De Wilde','KL',37,77), P('Zvonko Milojević','KL',30,70), P('Bertrand Crasson','DEF',29,74),
          P('Glen De Boeck','DEF',30,77), P('Aleksandar Ilić','DEF',32,72), P('Olivier Deschacht','DEF',20,71),
          P('Lamine Traoré','DEF',19,68), P('Yves Vanderhaeghe','OS',31,77), P('Walter Baseggio','OS',23,78),
          P('Besnik Hasi','OS',29,73), P('Alin Stoica','OS',21,76), P('Marc Hendrikx','OS',27,73),
          P('Seol Ki-hyeon','OS',22,74), P('Gilles De Bilde','FV',30,77), P('Aruna Dindane','FV',20,78),
          P('Nenad Jestrović','FV',25,76), P('Oleg Iachtchouk','FV',23,73), P('Ivica Mornar','FV',27,75),
          P('Vincent Kompany','DEF',15,65)
        ]
      },
      {
        id: 'BEL_GNT', short: 'GNT', name: 'KAA Gent', stadium: 'Jules Ottenstadion',
        reputation: 71, budget: 5.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Frédéric Herpoel','KL',27,74), P('Jan Van Steenberghe','KL',29,64), P('Jacky Peeters','DEF',31,73),
          P('Kakhaber Tskhadadze','DEF',32,70), P('Stephen Laybutt','DEF',24,67), P('Abdelkrim El Hadrioui','DEF',29,70),
          P('Tomas Vasov','DEF',29,67), P('Gunther Schepens','OS',28,72), P('Ivica Jaraković','OS',23,69),
          P('Dirk Huysmans','OS',33,67), P('David Vanhoyweghen','OS',25,67), P('Wim De Decker','OS',19,65),
          P('Alexandros Kaklamanos','FV',27,74), P('Djima Oyawolé','FV',24,71), P('Cédric Roussel','FV',23,73),
          P('Ole Martin Årst','FV',27,74), P('Gert Claessens','OS',29,69), P('Nasredine Kraouche','OS',22,68)
        ]
      },
      {
        id: 'BEL_STA', short: 'STA', name: 'Standard Liège', stadium: 'Maurice Dufrasne',
        reputation: 74, budget: 7, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Vedran Runje','KL',25,75), P('Filip Šušnjara','KL',25,65), P('Ivica Dragutinović','DEF',25,75),
          P('Joseph Enakarhire','DEF',18,69), P('Godwin Okpara','DEF',28,72), P('Gonzalo Sorondo','DEF',21,73),
          P('Éric Deflandre','DEF',28,73), P('Didier Ernst','OS',30,71), P('Roberto Bisconti','OS',28,72),
          P('Almani Moreira','OS',23,76), P('Frédéric Pierre','OS',27,72), P('Jonathan Walasiak','OS',18,67),
          P('Michaël Goossens','FV',27,74), P('Ali Lukunku','FV',25,74), P('Ole Martin Årst','FV',27,74),
          P('Sambegou Bangoura','FV',19,70), P('Mohamed El Yamani','FV',19,69), P('Johan Walem','OS',29,74)
        ]
      },
      {
        id: 'BEL_MOU', short: 'MOU', name: 'Excelsior Mouscron', stadium: 'Le Canonnier',
        reputation: 70, budget: 4.5, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Franky Vandendriessche','KL',30,73), P('Jérémy Vachoux','KL',22,62), P('Michał Żewłakow','DEF',25,73),
          P('Geoffrey Claeys','DEF',26,69), P('Koen De Vleeschauwer','DEF',30,68), P('Olivier Besengez','DEF',30,67),
          P('Jean-Philippe Charlet','DEF',19,64), P('Marco Casto','OS',29,69), P('Steve Dugardein','OS',27,70),
          P('Christophe Grégoire','OS',21,70), P('Tonči Martić','OS',28,68), P('Mbo Mpenza','FV',24,76),
          P('Marcin Żewłakow','FV',25,74), P('Luigi Pieroni','FV',21,71), P('Zoran Ban','FV',28,71),
          P('Karim M\'Ghoghi','OS',26,66), P('Alexandre Teklak','DEF',26,65), P('Grégory Dufer','OS',19,68)
        ]
      },
      {
        id: 'BEL_LOK', short: 'LOK', name: 'Sporting Lokeren', stadium: 'Daknamstadion',
        reputation: 68, budget: 3.8, kit1: ['#ffffff', '#111827'], kit2: ['#facc15', '#111827'], pattern: 'plain',
        players: [
          P('Zsolt Petry','KL',34,70), P('Filip De Man','KL',26,62), P('Chris Janssens','DEF',32,68),
          P('Patrice Zéré','DEF',30,68), P('Frédéric Dupré','DEF',22,66), P('Pape Kimoto','DEF',26,66),
          P('Arnar Viðarsson','OS',23,69), P('Rúnar Kristinsson','OS',32,72), P('Arnar Grétarsson','OS',29,69),
          P('Davy De Beule','OS',19,65), P('Marel Baldvinsson','FV',21,67), P('Souleymane Youla','FV',19,70),
          P('Sambegou Bangoura','FV',19,71), P('Koen Schockaert','FV',23,67), P('Roman Vonášek','OS',33,67),
          P('Olivier Doll','DEF',28,66), P('Stijn De Smet','FV',16,60), P('Bart Van Zundert','DEF',20,62)
        ]
      },
      {
        id: 'BEL_STV', short: 'STV', name: 'Sint-Truiden (STVV)', stadium: 'Stayen',
        reputation: 66, budget: 3.2, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Dušan Belić','KL',30,68), P('Bram Castro','KL',19,61), P('Peter Voets','DEF',33,65),
          P('Claude Kalisa','DEF',24,66), P('Kris Buvens','DEF',22,64), P('Nikki Hayen','DEF',21,63),
          P('Peter Delorge','OS',21,67), P('Danny Boffin','OS',36,71), P('Wouter Vrancken','OS',22,67),
          P('Bram Vangeel','OS',20,64), P('Thomas Caers','DEF',28,65), P('Désiré Mbonabucya','FV',24,71),
          P('Marco Nijs','FV',22,65), P('Ilija Stolica','FV',22,66), P('Jeroen Mellemans','OS',24,63),
          P('Tamas Szekeres','DEF',28,64), P('Gunter Verjans','OS',27,65), P('Kris Van Der Haegen','KL',32,61)
        ]
      },
      {
        id: 'BEL_GBA', short: 'GBA', name: 'Germinal Beerschot', stadium: 'Olympisch Stadion',
        reputation: 68, budget: 4, kit1: ['#6d28d9', '#ffffff'], kit2: ['#ffffff', '#6d28d9'], pattern: 'plain',
        players: [
          P('Jan Moons','KL',30,68), P('Luciano Da Silva','KL',21,64), P('Mario Cvitanović','DEF',26,68),
          P('Jonas De Roeck','DEF',21,66), P('Pieterjan Monteyne','DEF',18,63), P('Kenny Thompson','DEF',16,60),
          P('Philip Haagdoren','OS',31,68), P('Marc Degryse','OS',36,72), P('Mohamed Messoudi','OS',17,62),
          P('Wim De Decker','OS',19,64), P('Kristof Snelders','FV',19,64), P('Paul Kpaka','FV',20,71),
          P('Francis Severeyns','FV',33,68), P('Moussa Dembélé','FV',14,58), P('Emmanuel Karagiannis','OS',34,65),
          P('Rudi Smidts','DEF',37,64), P('Kurt Van Dooren','DEF',23,64), P('Dirk Huysmans','OS',33,64)
        ]
      },
      {
        id: 'BEL_WES', short: 'WES', name: 'KVC Westerlo', stadium: 'Het Kuipje',
        reputation: 66, budget: 3.2, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Bart Deelkens','KL',23,67), P('Ronny Gaspercic','KL',32,65), P('Jef Delen','DEF',25,65),
          P('Frank Machiels','DEF',31,64), P('Benoît Thans','OS',36,64), P('Frank Dauwen','DEF',33,64),
          P('Marc Schaessens','OS',32,67), P('Wim Mennes','OS',24,65), P('Rudy Janssens','OS',37,63),
          P('Tosin Dosunmu','FV',21,67), P('Toni Brogno','FV',28,71), P('Bart Van den Eede','FV',23,68),
          P('Vedran Pelić','FV',26,67), P('Dalibor Mitrović','FV',24,66), P('Sidney Lammens','DEF',24,63),
          P('Dirk Thoelen','DEF',33,63), P('Stijn Janssens','OS',20,62), P('Björn De Coninck','DEF',24,64)
        ]
      },
      {
        id: 'BEL_LIE', short: 'LIE', name: 'Lierse SK', stadium: 'Herman Vanderpoorten',
        reputation: 67, budget: 3.6, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'plain',
        players: [
          P('Patrick Deman','KL',33,67), P('Yves Van Der Straeten','KL',30,64), P('Eric Van Meir','DEF',33,72),
          P('Laurent Fassotte','DEF',23,65), P('David Brocken','DEF',30,66), P('Axel Smeets','DEF',27,65),
          P('Karel Snoeckx','OS',27,67), P('Hans Somers','OS',23,66), P('Steve Cooreman','OS',24,64),
          P('Geert Emmerechts','DEF',33,65), P('Stein Huysegems','FV',19,70), P('Jurgen Cavens','FV',23,69),
          P('Archie Thompson','FV',22,68), P('Arouna Koné','FV',17,65), P('Frank Leen','OS',30,64),
          P('Gert Peelman','FV',26,64), P('Filip Daems','DEF',22,66), P('Tim De Meersman','OS',16,59)
        ]
      },
      {
        id: 'BEL_ANT', short: 'ANT', name: 'Royal Antwerp', stadium: 'Bosuilstadion',
        reputation: 65, budget: 3.4, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Dražen Ladić','KL',38,68), P('Kevin Goeman','KL',20,61), P('Stefan Leleu','DEF',31,64),
          P('Harald Pinxten','DEF',24,63), P('Tony Sergeant','OS',24,66), P('Omar Mussa','OS',21,64),
          P('Eddy Snelders','OS',42,61), P('Darko Pivaljević','FV',26,68), P('Patrick Goots','FV',35,70),
          P('Ibrahim Yattara','OS',21,69), P('Justice Wamfor','OS',20,63), P('Sébastien Chauveau','DEF',22,62),
          P('Mohamed Soumaré','FV',20,62), P('Tom Van Mol','DEF',28,63), P('Niels Kokmeijer','FV',23,63),
          P('Gino De Vries','DEF',24,61), P('Yves Feys','KL',32,62), P('Karel Fraeye','DEF',23,60)
        ]
      },
      {
        id: 'BEL_CHA', short: 'CHA', name: 'Sporting Charleroi', stadium: 'du Pays de Charleroi',
        reputation: 64, budget: 3, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('István Dudás','KL',28,66), P('Bertrand Laquait','KL',24,64), P('Frank Defays','DEF',27,65),
          P('Mahamadou Kéré','DEF',19,65), P('Roch Gérard','DEF',29,63), P('Michael Klukowski','DEF',20,64),
          P('Dante Brogno','OS',35,66), P('Nasredine Kraouche','OS',22,66), P('Grégory Dufer','OS',19,68),
          P('Eduardo','FV',21,67), P('Sergio Rojas','FV',27,66), P('Jean-Jacques Missé-Missé','FV',33,66),
          P('Gilles Yapi Yapo','OS',19,65), P('Damien Miceli','OS',16,59), P('Benoît Sokay','DEF',24,62),
          P('Fabrice Silvagni','DEF',34,63), P('Laurent Wuillot','DEF',26,62), P('Adel Chedli','OS',24,64)
        ]
      },
      {
        id: 'BEL_LOU', short: 'LOU', name: 'RAA Louviéroise', stadium: 'du Tivoli',
        reputation: 63, budget: 2.8, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Jan Van Steenberghe','KL',29,65), P('Silvio Proto','KL',18,64), P('Thierry Siquet','DEF',32,64),
          P('George Blay','DEF',21,64), P('Olivier Guilmot','DEF',22,62), P('Frédéric Tilmant','OS',24,64),
          P('Alan Haydock','OS',25,65), P('Davy Cooreman','OS',29,63), P('Emmanuel Kenmogne','FV',21,64),
          P('Manasseh Ishiaku','FV',18,66), P('Peter Odemwingie','FV',20,68), P('Michaël Murcy','FV',22,64),
          P('Nicolas Ouédec','FV',29,65), P('David Van Hoyweghen','DEF',25,63), P('Sébastien Stassin','OS',23,62),
          P('Didier Dheedene','DEF',29,64), P('Olivier Suray','DEF',29,63), P('Benoît Thans','OS',36,62)
        ]
      },
      {
        id: 'BEL_LOM', short: 'LOM', name: 'Lommel SK', stadium: 'Soevereinstadion',
        reputation: 62, budget: 2.6, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Gert Davidts','KL',29,64), P('Mark Volders','KL',24,62), P('Kris Vincken','DEF',23,62),
          P('Daniël Nassen','DEF',34,63), P('Wim Mennes','OS',24,64), P('Richard Culek','OS',27,65),
          P('Vitālijs Astafjevs','OS',30,68), P('Miroslav Waligora','FV',31,66), P('Diogo','FV',25,65),
          P('David Crv','OS',24,62), P('Robbie Van Der Haegen','DEF',25,61), P('Jochen Janssen','FV',25,65),
          P('Davy Oyen','DEF',26,64), P('Gunter Thiebaut','FV',24,64), P('Wouter Degroote','OS',23,61),
          P('Peter Van Wambeke','DEF',38,60), P('Stijn Haeldermans','OS',26,63), P('Gert Cannaerts','OS',38,60)
        ]
      },
      {
        id: 'BEL_RWD', short: 'RWD', name: 'RWD Molenbeek', stadium: 'Edmond Machtens',
        reputation: 62, budget: 2.6, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Thierry Berghmans','KL',28,64), P('Patrick Nys','KL',32,63), P('Ibrahim Kargbo','DEF',19,64),
          P('Laurent Ciman','DEF',16,59), P('Aleksandr Maksimov','OS',25,63), P('Olivier Suray','DEF',29,63),
          P('Alan','FV',22,66), P('Patrick Dimbala','FV',19,64), P('Wim Raymaekers','DEF',16,58),
          P('Frédéric Peiremans','OS',28,65), P('Bartolomeo','OS',25,62), P('Davy Schollen','KL',23,62),
          P('Christophe Lauwers','FV',28,64), P('Jean-Paul Boeka-Lisasi','FV',27,63), P('Gertjan Martens','DEF',19,60),
          P('Sergei Serebrennikov','OS',24,65), P('Koen De Vleeschauwer','DEF',30,63), P('Michel Ngonge','FV',34,64)
        ]
      },
      {
        id: 'BEL_BEV', short: 'BEV', name: 'KSK Beveren', stadium: 'Freethiel',
        reputation: 63, budget: 2.8, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Erwin Lemmens','KL',25,68), P('Boubacar Barry Copa','KL',21,64), P('Emmanuel Eboué','DEF',18,65),
          P('Arthur Boka','DEF',18,64), P('Arsène Né','DEF',20,63), P('Igor Lolo','DEF',19,62),
          P('Yaya Touré','OS',18,68), P('Romaric','OS',18,65), P('Gilles Yapi Yapo','OS',19,67),
          P('Marco Né','OS',18,63), P('Koffi Ndri Romaric','OS',18,64), P('Remco Torken','FV',29,64),
          P('Tomas Danilevičius','FV',23,67), P('Björn De Wilde','FV',22,64), P('Johan Van Rumst','DEF',23,62),
          P('Geert De Vlieger','KL',29,69), P('Karel D\'Haene','DEF',21,63), P('Dieter Van Tornhout','FV',16,59)
        ]
      },
      {
        id: 'BEL_AAL', short: 'AAL', name: 'Eendracht Aalst', stadium: 'Pierre Cornelis',
        reputation: 60, budget: 2.4, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Kris Van Der Haegen','KL',32,63), P('Glenn Verbauwhede','KL',16,58), P('Predrag Filipović','DEF',26,64),
          P('Gunther Van Handenhove','DEF',22,63), P('Christophe Lauwers','FV',28,65), P('David Paas','FV',30,64),
          P('Sergej Jakirović','OS',24,63), P('Justice Wamfor','OS',20,62), P('Stefan Van Riel','DEF',30,61),
          P('Peter Van Houdt','FV',24,65), P('Koen De Vleeschauwer','DEF',30,62), P('Bart Van Den Eede','FV',23,64),
          P('Kris Mampaey','KL',30,61), P('Joost Volmer','DEF',27,62), P('Edwin van Ankeren','FV',33,63),
          P('Goran Lovre','OS',19,62), P('Tom Van Imschoot','OS',20,60), P('Stijn Meert','OS',23,61)
        ]
      }
    ]
  });
})(window.FGM);