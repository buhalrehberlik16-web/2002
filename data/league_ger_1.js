(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

  FGM.Registry.registerCountry({
    id: 'GER', name: { tr: 'Almanya', en: 'Germany' },
    isEuropean: true, uefaRank: 4, clSpots: 4, uefaSpots: 3
  });

  FGM.Registry.registerLeague({
    id: 'GER_1', countryId: 'GER', tier: 1,
    name: { tr: 'Almanya Bundesliga', en: 'Bundesliga' },
    reputation: 84, relegationCount: 3,
    clubs: [
      {
        id: 'GER_BVB', short: 'BVB', name: 'Borussia Dortmund', stadium: 'Westfalenstadion',
        reputation: 85, budget: 18, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'plain',
        players: [
          P('Jens Lehmann','KL',31,84), P('Philipp Laux','KL',28,67), P('Evanílson','DEF',25,79),
          P('Christian Wörns','DEF',29,82), P('Jürgen Kohler','DEF',35,78), P('Christoph Metzelder','DEF',20,82),
          P('Dedê','DEF',23,82), P('Stefan Reuter','DEF',34,76), P('Jörg Heinrich','DEF',31,74),
          P('Torsten Frings','OS',24,81), P('Sebastian Kehl','OS',21,80), P('Tomáš Rosický','OS',20,85),
          P('Lars Ricken','OS',25,78), P('Sunday Oliseh','OS',26,76), P('Miroslav Stević','OS',31,72),
          P('Márcio Amoroso','FV',27,86), P('Jan Koller','FV',28,84), P('Ewerthon','FV',20,80),
          P('Heiko Herrlich','FV',29,72), P('Giuseppe Reina','FV',29,73)
        ]
      },
      {
        id: 'GER_LEV', short: 'LEV', name: 'Bayer Leverkusen', stadium: 'BayArena',
        reputation: 85, budget: 16, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Hans-Jörg Butt','KL',27,82), P('Frank Juric','KL',27,67), P('Lúcio','DEF',23,85),
          P('Jens Nowotny','DEF',27,84), P('Diego Placente','DEF',24,79), P('Zoltán Sebescen','DEF',25,73),
          P('Boris Živković','DEF',25,74), P('Thomas Kleine','DEF',23,68), P('Carsten Ramelow','OS',27,80),
          P('Michael Ballack','OS',24,87), P('Zé Roberto','OS',27,85), P('Bernd Schneider','OS',27,83),
          P('Yıldıray Baştürk','OS',22,83), P('Hanno Balitsch','OS',20,71), P('Anel Džaka','OS',20,65),
          P('Oliver Neuville','FV',28,81), P('Ulf Kirsten','FV',35,79), P('Dimitar Berbatov','FV',20,79),
          P('Thomas Brdarić','FV',26,73)
        ]
      },
      {
        id: 'GER_BAY', short: 'FCB', name: 'Bayern Munich', stadium: 'Olympiastadion',
        reputation: 90, budget: 28, kit1: ['#dc2626', '#ffffff'], kit2: ['#111827', '#dc2626'], pattern: 'plain',
        players: [
          P('Oliver Kahn','KL',32,90), P('Bernd Dreher','KL',34,68), P('Willy Sagnol','DEF',24,82),
          P('Samuel Kuffour','DEF',25,83), P('Robert Kovač','DEF',27,81), P('Bixente Lizarazu','DEF',31,84),
          P('Thomas Linke','DEF',31,78), P('Pablo Thiam','DEF',27,73), P('Stefan Effenberg','OS',33,84),
          P('Jens Jeremies','OS',27,81), P('Owen Hargreaves','OS',20,79), P('Mehmet Scholl','OS',30,83),
          P('Hasan Salihamidžić','OS',24,81), P('Niko Kovač','OS',29,76), P('Thorsten Fink','OS',33,73),
          P('Ciriaco Sforza','OS',31,76), P('Giovane Élber','FV',29,87), P('Claudio Pizarro','FV',22,84),
          P('Roque Santa Cruz','FV',20,81), P('Carsten Jancker','FV',27,77)
        ]
      },
      {
        id: 'GER_HER', short: 'BSC', name: 'Hertha BSC', stadium: 'Olympiastadion Berlin',
        reputation: 77, budget: 10, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#111827', '#38bdf8'], pattern: 'stripe',
        players: [
          P('Gábor Király','KL',25,79), P('Christian Fiedler','KL',26,68), P('Dick van Burik','DEF',27,73),
          P('Josip Šimunić','DEF',23,75), P('Eyjólfur Sverrisson','DEF',33,72), P('Michael Hartmann','DEF',27,71),
          P('Marko Rehmer','DEF',29,76), P('Arne Friedrich','DEF',22,73), P('Pál Dárdai','OS',25,73),
          P('Andreas Schmidt','OS',27,70), P('Sebastian Deisler','OS',21,82), P('Marcelinho','OS',26,82),
          P('Stefan Beinlich','OS',29,76), P('Bart Goor','OS',28,76), P('Andreas Neuendorf','OS',26,70),
          P('Michael Preetz','FV',34,77), P('Alex Alves','FV',26,76), P('Ilija Aračić','FV',30,68)
        ]
      },
      {
        id: 'GER_S04', short: 'S04', name: 'Schalke 04', stadium: 'Arena AufSchalke',
        reputation: 80, budget: 13, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Oliver Reck','KL',36,76), P('Frode Grodås','KL',36,68), P('Tomasz Hajto','DEF',28,75),
          P('Tomasz Wałdoch','DEF',30,76), P('Marco van Hoogdalem','DEF',29,73), P('Nico Van Kerckhoven','DEF',30,75),
          P('Niels Oude Kamphuis','DEF',23,72), P('Kristijan Đorđević','DEF',25,68), P('Andreas Möller','OS',34,79),
          P('Jörg Böhme','OS',27,78), P('Sven Kmetsch','OS',31,72), P('Marc Wilmots','OS',32,79),
          P('Gerald Asamoah','OS',22,77), P('Aníbal Matellán','DEF',24,70), P('Radoslav Látal','OS',31,71),
          P('Ebbe Sand','FV',29,83), P('Emile Mpenza','FV',23,81), P('Victor Agali','FV',22,74),
          P('Mike Hanke','FV',17,64)
        ]
      },
      {
        id: 'GER_SVW', short: 'SVW', name: 'Werder Bremen', stadium: 'Weserstadion',
        reputation: 78, budget: 10, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Frank Rost','KL',28,79), P('Pascal Borel','KL',22,66), P('Paul Stalteri','DEF',23,72),
          P('Mladen Krstajić','DEF',27,78), P('Frank Baumann','DEF',25,78), P('Razundara Tjikuzu','DEF',21,70),
          P('Viktor Skrypnyk','DEF',31,71), P('Mike Barten','DEF',27,67), P('Dieter Eilts','OS',36,72),
          P('Torsten Frings','OS',24,79), P('Fabian Ernst','OS',22,75), P('Krisztián Lisztes','OS',25,76),
          P('Marco Bode','OS',32,77), P('Tim Borowski','OS',21,71), P('Christian Schulz','DEF',18,65),
          P('Aílton','FV',28,82), P('Claudio Pizarro','FV',22,80), P('Ivan Klasnić','FV',21,74),
          P('Angelos Charisteas','FV',21,72)
        ]
      },
      {
        id: 'GER_FCK', short: 'FCK', name: '1. FC Kaiserslautern', stadium: 'Fritz-Walter-Stadion',
        reputation: 76, budget: 9, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Georg Koch','KL',29,75), P('Roman Weidenfeller','KL',21,69), P('Harry Koch','DEF',32,71),
          P('Murat Yakin','DEF',26,75), P('Hany Ramzy','DEF',32,73), P('Tomasz Kłos','DEF',28,74),
          P('Bill Tchato','DEF',26,70), P('Aleksander Knavs','DEF',25,72), P('Marian Hristov','OS',28,75),
          P('Ciriaco Sforza','OS',31,74), P('Mario Basler','OS',32,77), P('Lincoln','OS',22,78),
          P('Ratinho','OS',30,71), P('Markus Anfang','OS',27,68), P('Jeff Strasser','DEF',26,71),
          P('Miroslav Klose','FV',23,82), P('Vratislav Lokvenc','FV',27,76), P('Olaf Marschall','FV',35,72),
          P('Jörgen Pettersson','FV',25,71)
        ]
      },
      {
        id: 'GER_VFB', short: 'VFB', name: 'VfB Stuttgart', stadium: 'Gottlieb-Daimler-Stadion',
        reputation: 76, budget: 9.5, kit1: ['#ffffff', '#dc2626'], kit2: ['#dc2626', '#ffffff'], pattern: 'hoop',
        players: [
          P('Timo Hildebrand','KL',22,76), P('Thomas Ernst','KL',33,68), P('Andreas Hinkel','DEF',19,72),
          P('Marcelo Bordon','DEF',25,79), P('Fernando Meira','DEF',23,75), P('Heiko Gerber','DEF',29,70),
          P('Rui Marques','DEF',24,70), P('Steffen Dangelmayr','DEF',23,64), P('Zvonimir Soldo','OS',33,77),
          P('Krassimir Balakov','OS',35,81), P('Silvio Meißner','OS',28,73), P('Alexander Hleb','OS',20,76),
          P('Bradley Carnell','OS',24,70), P('Christian Tiffert','OS',19,70), P('Kevin Kurányi','FV',19,74),
          P('Ioan Ganea','FV',28,76), P('Sean Dundee','FV',28,71), P('Viorel Moldovan','FV',29,72)
        ]
      },
      {
        id: 'GER_M60', short: 'M60', name: '1860 Munich', stadium: 'Olympiastadion',
        reputation: 73, budget: 7.5, kit1: ['#38bdf8', '#ffffff'], kit2: ['#111827', '#38bdf8'], pattern: 'stripe',
        players: [
          P('Simon Jentzsch','KL',25,74), P('Michael Hofmann','KL',28,67), P('Marco Kurz','DEF',32,69),
          P('Torben Hoffmann','DEF',26,69), P('Martin Stranzl','DEF',21,71), P('Harald Cerny','OS',27,73),
          P('Filip Tapalović','OS',24,68), P('Thomas Häßler','OS',35,77), P('Daniel Borimirov','OS',31,72),
          P('Roman Týce','OS',24,69), P('Davor Šuker','FV',33,77), P('Martin Max','FV',33,78),
          P('Markus Schroth','FV',26,71), P('Paul Agostino','FV',26,70), P('Benjamin Lauth','FV',20,70),
          P('Erik Mykland','OS',30,72), P('Vidar Riseth','DEF',29,70), P('Andreas Görlitz','DEF',19,64)
        ]
      },
      {
        id: 'GER_WOB', short: 'WOB', name: 'VfL Wolfsburg', stadium: 'VfL-Stadion',
        reputation: 72, budget: 9, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Claus Reitmaier','KL',37,71), P('Sead Ramović','KL',22,66), P('Maik Franz','DEF',20,67),
          P('Marino Biliškov','DEF',25,69), P('Waldemar Kryger','DEF',32,67), P('Stefan Schnoor','DEF',30,69),
          P('Patrick Weiser','DEF',29,68), P('Dietmar Kühbauer','OS',30,71), P('Miroslav Karhan','OS',25,73),
          P('Dorinel Munteanu','OS',33,72), P('Robson Ponte','OS',24,74), P('Charles Akonnor','OS',27,70),
          P('Krzysztof Nowak','OS',25,73), P('Diego Klimowicz','FV',27,76), P('Tomislav Marić','FV',28,74),
          P('Andrzej Juskowiak','FV',30,72), P('Joshua Kennedy','FV',19,64), P('Martin Petrov','OS',22,76)
        ]
      },
      {
        id: 'GER_HSV', short: 'HSV', name: 'Hamburger SV', stadium: 'Volksparkstadion',
        reputation: 76, budget: 11, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1d4ed8', '#111827'], pattern: 'plain',
        players: [
          P('Martin Pieckenhagen','KL',29,74), P('Hans-Jörg Butt','KL',27,74), P('Ingo Hertzsch','DEF',24,72),
          P('Nico-Jan Hoogma','DEF',32,73), P('Tomáš Ujfaluši','DEF',23,76), P('Milan Fukal','DEF',26,71),
          P('Stig Tøfting','OS',32,72), P('Bernd Hollerbach','DEF',31,71), P('Rodolfo Cardoso','OS',32,74),
          P('Mehdi Mahdavikia','OS',24,77), P('Jörg Albertz','OS',30,76), P('Raphaël Wicky','OS',24,73),
          P('Christian Rahn','OS',22,70), P('Sergej Barbarez','FV',29,80), P('Bernardo Romeo','FV',24,76),
          P('Erik Meijer','FV',32,72), P('Roy Präger','FV',29,69), P('Marek Heinz','OS',24,69)
        ]
      },
      {
        id: 'GER_BMG', short: 'BMG', name: 'Borussia M\'gladbach', stadium: 'Bökelbergstadion',
        reputation: 70, budget: 6.5, kit1: ['#ffffff', '#16a34a'], kit2: ['#111827', '#16a34a'], pattern: 'plain',
        players: [
          P('Jörg Stiel','KL',33,73), P('Uwe Kamps','KL',37,67), P('Max Eberl','DEF',27,67),
          P('Marcelo Pletsch','DEF',25,69), P('Steffen Korell','DEF',29,66), P('Markus Münch','DEF',28,70),
          P('Bernd Korzynietz','DEF',21,67), P('Peer Kluge','OS',20,65), P('Markus Hausweiler','OS',25,67),
          P('Igor Demo','OS',25,72), P('Ivo Ulich','OS',26,70), P('Benjamin Auer','FV',20,66),
          P('Arie van Lent','FV',30,75), P('Peter Van Houdt','FV',24,71), P('Lawrence Aidoo','FV',19,65),
          P('Marcel Witeczek','OS',32,67), P('Thomas Rasmussen','OS',24,65), P('Joris Van Hout','FV',24,67)
        ]
      },
      {
        id: 'GER_COT', short: 'COT', name: 'Energie Cottbus', stadium: 'Stadion der Freundschaft',
        reputation: 64, budget: 3.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Tomislav Piplica','KL',32,69), P('André Lenz','KL',27,63), P('Vragel da Silva','DEF',27,68),
          P('János Mátyus','DEF',26,65), P('Rayk Schröder','DEF',26,63), P('Faruk Hujdurović','DEF',31,66),
          P('Bruno Akrapović','OS',33,66), P('Jörg Scherbe','OS',23,62), P('Laurențiu Reghecampf','OS',25,69),
          P('Vasile Miriuță','OS',32,72), P('Andrzej Kobylański','OS',31,66), P('Franklin Bittencourt','OS',32,66),
          P('Radosław Kałużny','OS',27,70), P('Marko Topić','FV',25,70), P('Antun Labak','FV',31,66),
          P('Sebastián Helbig','FV',24,65), P('Silvio Schröter','OS',22,64), P('Timo Rost','OS',22,64)
        ]
      },
      {
        id: 'GER_HRO', short: 'HRO', name: 'Hansa Rostock', stadium: 'Ostseestadion',
        reputation: 66, budget: 4, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Mathias Schober','KL',25,70), P('Perry Bräutigam','KL',38,64), P('Andreas Jakobsson','DEF',28,73),
          P('Uwe Möhrle','DEF',21,65), P('Marco Zallmann','DEF',33,64), P('René Rydlewicz','OS',28,69),
          P('Marcus Lantz','OS',25,71), P('Timo Lange','OS',33,66), P('Dietmar Hirsch','OS',29,65),
          P('Ronald Maul','DEF',28,68), P('Peter Wibrån','OS',32,69), P('Sławomir Majak','OS',32,67),
          P('Magnus Arvidsson','FV',28,71), P('Antonio Di Salvo','FV',22,68), P('Bachirou Salou','FV',30,68),
          P('Marco Vorbeck','FV',20,64), P('Delano Hill','DEF',26,65), P('Raymond Kalla','DEF',26,69)
        ]
      },
      {
        id: 'GER_FCN', short: 'FCN', name: '1. FC Nürnberg', stadium: 'Frankenstadion',
        reputation: 67, budget: 4.5, kit1: ['#7f1d1d', '#ffffff'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Darius Kampa','KL',24,69), P('Raphael Schäfer','KL',22,65), P('Frank Wiblishauser','DEF',23,65),
          P('Nils-Eric Johansson','DEF',21,67), P('Tomasz Kos','DEF',27,69), P('Marek Nikl','DEF',25,69),
          P('Tony Sanneh','DEF',30,71), P('Tommy Svindal Larsen','OS',28,70), P('Jacek Krzynówek','OS',25,74),
          P('Dieter Frey','OS',28,66), P('David Jarolím','OS',22,72), P('Kai Michalke','FV',25,66),
          P('Martin Driller','FV',31,68), P('Paulo Rink','FV',28,72), P('Cacau','FV',20,69),
          P('Louis Gomis','FV',26,66), P('Pavel Kuka','FV',33,70), P('Armin Störzenhofecker','OS',36,63)
        ]
      },
      {
        id: 'GER_SCF', short: 'SCF', name: 'SC Freiburg', stadium: 'Dreisamstadion',
        reputation: 68, budget: 4.5, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Richard Golz','KL',33,72), P('Timo Reus','KL',27,64), P('Stefan Müller','DEF',27,66),
          P('Boubacar Diarra','DEF',22,69), P('Oumar Kondé','DEF',22,67), P('Andreas Zeyer','OS',33,68),
          P('Levan Kobiashvili','OS',24,75), P('Sebastian Kehl','OS',21,75), P('Fabian Gerber','OS',21,66),
          P('Zlatan Bajramović','OS',22,69), P('Vladimir But','OS',23,70), P('Soumaila Coulibaly','OS',23,72),
          P('Adel Sellimi','FV',28,71), P('Aleksandre Iashvili','FV',23,74), P('Levan Tskitishvili','OS',24,70),
          P('Abder Ramdane','FV',27,66), P('Tobias Willi','DEF',21,64), P('Regis Dorn','FV',21,65)
        ]
      },
      {
        id: 'GER_KOE', short: 'KOE', name: '1. FC Köln', stadium: 'Müngersdorfer Stadion',
        reputation: 68, budget: 5.5, kit1: ['#ffffff', '#dc2626'], kit2: ['#dc2626', '#ffffff'], pattern: 'plain',
        players: [
          P('Markus Pröll','KL',22,71), P('Alexander Bade','KL',30,64), P('Moses Sichone','DEF',24,69),
          P('Rigobert Song','DEF',25,74), P('Carsten Cullmann','DEF',25,67), P('Thomas Cichon','DEF',25,67),
          P('Alexander Voigt','DEF',23,66), P('Dirk Lottner','OS',29,74), P('Matthias Scherz','OS',29,70),
          P('Jens Keller','DEF',30,69), P('Marco Reich','OS',23,69), P('Georgi Donkov','FV',31,66),
          P('Christian Timm','FV',22,69), P('Markus Kurth','FV',28,69), P('Christian Springer','OS',30,66),
          P('Lukas Podolski','FV',16,64), P('Andrew Sinkala','OS',22,65), P('Miroslav Baranek','OS',28,67)
        ]
      },
      {
        id: 'GER_STP', short: 'STP', name: 'FC St. Pauli', stadium: 'Millerntor',
        reputation: 62, budget: 3, kit1: ['#78350f', '#ffffff'], kit2: ['#ffffff', '#78350f'], pattern: 'plain',
        players: [
          P('Simon Henzler','KL',24,65), P('Tihomir Bulat','KL',27,64), P('Holger Stanislawski','DEF',31,66),
          P('Zlatko Bašić','DEF',25,62), P('Andrey Polunin','OS',30,64), P('André Trulsen','DEF',36,64),
          P('Henning Bürger','DEF',31,63), P('Thomas Meggle','OS',26,68), P('Cătălin Răcănel','OS',24,64),
          P('Bajram Fetai','FV',16,58), P('Christian Rahn','OS',22,68), P('Uğur İnceman','OS',20,65),
          P('Marcel Rath','FV',25,66), P('Nico Patschinski','FV',24,68), P('Deniz Barış','OS',24,66),
          P('Marcus Marin','FV',34,65), P('Cory Gibbs','DEF',22,64), P('Ivan Klasnić','FV',21,69)
        ]
      }
    ]
  });
})(window.FGM);