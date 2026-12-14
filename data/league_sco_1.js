(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

  FGM.Registry.registerCountry({
    id: 'SCO', name: { tr: 'İskoçya', en: 'Scotland' },
    isEuropean: true, uefaRank: 10, clSpots: 2, uefaSpots: 2
  });

  FGM.Registry.registerLeague({
    id: 'SCO_1', countryId: 'SCO', tier: 1,
    name: { tr: 'İskoçya Premier Ligi', en: 'Scottish Premier League' },
    reputation: 75, relegationCount: 1,
    clubs: [
      {
        id: 'SCO_CEL', short: 'CEL', name: 'Celtic', stadium: 'Celtic Park',
        reputation: 80, budget: 12, kit1: ['#16a34a', '#ffffff'], kit2: ['#eab308', '#111827'], pattern: 'hoop',
        players: [
          P('Rab Douglas','KL',29,76), P('Jonathan Gould','KL',33,70), P('Didier Agathe','DEF',26,75),
          P('Johan Mjällby','DEF',30,78), P('Bobo Baldé','DEF',25,76), P('Joos Valgaeren','DEF',25,76),
          P('Tom Boyd','DEF',35,71), P('Jackie McNamara','DEF',27,73), P('Neil Lennon','OS',30,77),
          P('Paul Lambert','OS',32,78), P('Stiliyan Petrov','OS',22,79), P('Alan Thompson','OS',27,76),
          P('Ľubomír Moravčík','OS',36,75), P('Momo Sylla','OS',24,70), P('Colin Healy','OS',21,69),
          P('Henrik Larsson','FV',29,85), P('Chris Sutton','FV',28,80), P('John Hartson','FV',26,77),
          P('Shaun Maloney','FV',18,69)
        ]
      },
      {
        id: 'SCO_RAN', short: 'RAN', name: 'Rangers', stadium: 'Ibrox Stadium',
        reputation: 80, budget: 12, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#dc2626', '#ffffff'], pattern: 'plain',
        players: [
          P('Stefan Klos','KL',30,81), P('Allan McGregor','KL',19,67), P('Fernando Ricksen','DEF',25,75),
          P('Lorenzo Amoruso','DEF',30,79), P('Craig Moore','DEF',25,76), P('Arthur Numan','DEF',31,77),
          P('Bert Konterman','DEF',30,73), P('Tony Vidmar','DEF',31,72), P('Barry Ferguson','OS',23,81),
          P('Ronald de Boer','OS',31,80), P('Andrei Kanchelskis','OS',32,74), P('Claudio Reyna','OS',28,77),
          P('Mikel Arteta','OS',19,74), P('Neil McCann','OS',27,74), P('Tore André Flo','FV',28,78),
          P('Claudio Caniggia','FV',34,77), P('Shota Arveladze','FV',28,79), P('Peter Løvenkrands','FV',21,74),
          P('Billy Dodds','FV',32,73)
        ]
      },
      {
        id: 'SCO_LIV', short: 'LVG', name: 'Livingston', stadium: 'Almondvale',
        reputation: 67, budget: 3.5, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'plain',
        players: [
          P('Javier Sánchez Broto','KL',30,70), P('Nick Culkin','KL',23,62), P('Oscar Rubio','DEF',27,67),
          P('Marvin Andrews','DEF',25,68), P('Philippe Brinquin','DEF',30,66), P('Gary Bollan','DEF',28,65),
          P('Didier Santini','DEF',32,64), P('Stuart Lovell','OS',29,68), P('Quino','OS',30,68),
          P('Guillermo Amor','OS',33,70), P('Barry Wilson','OS',29,67), P('Francisco Quino','OS',27,66),
          P('Lee Makel','OS',28,66), P('David Fernández','FV',25,72), P('Davide Xausa','FV',25,67),
          P('Rolando Zarate','FV',23,69), P('Nathan Lowndes','FV',24,64), P('Derek Lilley','FV',27,64)
        ]
      },
      {
        id: 'SCO_ABE', short: 'ABE', name: 'Aberdeen', stadium: 'Pittodrie',
        reputation: 69, budget: 4, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Ryan Esson','KL',21,65), P('Peter Kjaer','KL',35,68), P('Phil McGuire','DEF',21,65),
          P('Thomas Solberg','DEF',31,66), P('Russell Anderson','DEF',22,68), P('Kevin McNaughton','DEF',19,67),
          P('Derek Whyte','DEF',33,66), P('Jamie McAllister','DEF',23,64), P('Cato Guntveit','OS',26,67),
          P('Derek Young','OS',21,66), P('Darren Young','OS',22,66), P('Roberto Bisconti','OS',28,68),
          P('Eugene Dadi','FV',28,67), P('Robbie Winters','FV',26,71), P('Darren Mackie','FV',19,66),
          P('Hicham Zerouali','FV',24,70), P('Ben Thornley','OS',26,65), P('Fergus Tiernan','OS',19,60)
        ]
      },
      {
        id: 'SCO_HEA', short: 'HEA', name: 'Heart of Midlothian', stadium: 'Tynecastle',
        reputation: 70, budget: 4.5, kit1: ['#7f1d1d', '#ffffff'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Antti Niemi','KL',29,74), P('Rudi Skácel','OS',22,68), P('Alan Maybury','DEF',23,66),
          P('Steven Pressley','DEF',27,71), P('Kevin McKenna','DEF',21,68), P('Austin McCann','DEF',21,64),
          P('Stephen Simmons','OS',19,63), P('Scott Severin','OS',22,69), P('Colin Cameron','OS',28,72),
          P('Thomas Flögel','OS',30,68), P('Robert Tomaschek','OS',29,67), P('Stéphane Adam','FV',32,68),
          P('Gary Wales','FV',22,66), P('Ricardo Fuller','FV',21,70), P('Andy Kirk','FV',22,67),
          P('Gordon Durie','FV',35,66), P('Paul Ritchie','DEF',26,66), P('Craig Gordon','KL',18,62)
        ]
      },
      {
        id: 'SCO_DUN', short: 'DNF', name: 'Dunfermline Athletic', stadium: 'East End Park',
        reputation: 65, budget: 2.8, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Marco Ruitenbeek','KL',33,65), P('Derek Stillie','KL',27,63), P('Andrius Skerla','DEF',24,67),
          P('Scott Thomson','DEF',34,64), P('Scott Wilson','DEF',24,64), P('Gus MacPherson','DEF',32,63),
          P('Barry Nicholson','OS',23,67), P('Gary Mason','OS',21,64), P('Ian Ferguson','OS',34,65),
          P('Jason Dair','OS',27,64), P('Stewart Petrie','OS',31,64), P('Stevie Crawford','FV',27,70),
          P('Jack de Gier','FV',33,66), P('Craig Brewster','FV',34,67), P('Colin Nish','FV',20,62),
          P('Lee Bullen','DEF',30,63), P('David Moss','OS',32,62), P('Noel Hunt','FV',18,60)
        ]
      },
      {
        id: 'SCO_DEE', short: 'DEE', name: 'Dundee FC', stadium: 'Dens Park',
        reputation: 67, budget: 3.5, kit1: ['#1e3a8a', '#ffffff'], kit2: ['#ffffff', '#1e3a8a'], pattern: 'plain',
        players: [
          P('Julián Speroni','KL',22,69), P('Jamie Langfield','KL',21,62), P('Zurab Khizanishvili','DEF',19,68),
          P('Lee Wilkie','DEF',21,66), P('Fan Zhiyi','DEF',31,70), P('Dave Mackay','DEF',21,63),
          P('Georgi Nemsadze','OS',29,71), P('Temuri Ketsbaia','OS',33,72), P('Gavin Rae','OS',23,68),
          P('Betinho','OS',26,67), P('Javier Artero','OS',26,65), P('Beto Carranza','OS',29,67),
          P('Fabián Caballero','FV',23,70), P('Juan Sara','FV',25,69), P('Steven Milne','FV',21,64),
          P('Marcello Marrocco','DEF',29,63), P('Steve Tweed','DEF',29,64), P('Jonay Hernández','DEF',22,63)
        ]
      },
      {
        id: 'SCO_KIL', short: 'KIL', name: 'Kilmarnock', stadium: 'Rugby Park',
        reputation: 66, budget: 3, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Gordon Marshall','KL',37,67), P('Colin Meldrum','KL',25,61), P('Greg Shields','DEF',24,65),
          P('Chris Innes','DEF',25,65), P('Frederic Dindeleux','DEF',27,66), P('Garry Hay','DEF',24,65),
          P('Sean Hessey','DEF',22,63), P('Ian Durrant','OS',34,66), P('Ally Mitchell','OS',33,64),
          P('Alan Mahood','OS',28,65), P('Jesus Sanjuan','OS',27,66), P('Gary Locke','OS',26,64),
          P('Kris Boyd','FV',18,65), P('Andy McLaren','FV',28,67), P('Christophe Cocard','FV',33,67),
          P('Craig Dargo','FV',23,66), P('Tommy Johnson','FV',30,66), P('Peter Canero','OS',20,64)
        ]
      },
      {
        id: 'SCO_DUT', short: 'DUT', name: 'Dundee United', stadium: 'Tannadice Park',
        reputation: 65, budget: 2.8, kit1: ['#ea580c', '#111827'], kit2: ['#ffffff', '#ea580c'], pattern: 'plain',
        players: [
          P('Paul Gallacher','KL',22,67), P('Alan Combe','KL',27,64), P('Jamie McCunnie','DEF',18,61),
          P('Hasney Aljofree','DEF',23,64), P('Daniele Chiarini','DEF',24,63), P('Jim Lauchlan','DEF',24,63),
          P('David Partridge','DEF',22,63), P('Charlie Miller','OS',25,68), P('Jim Paterson','OS',21,64),
          P('Jamie Fullarton','OS',27,64), P('Tassos Venetis','OS',21,63), P('Jim McIntyre','FV',29,67),
          P('Derek Lilley','FV',27,65), P('Steven Thompson','FV',22,68), P('David Hannah','OS',28,64),
          P('Stephen O\'Donnell','OS',18,60), P('Danny Griffin','DEF',24,65), P('Hugh Davidson','OS',30,62)
        ]
      },
      {
        id: 'SCO_HIB', short: 'HIB', name: 'Hibernian', stadium: 'Easter Road',
        reputation: 68, budget: 3.8, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Nick Colgan','KL',27,68), P('Tony Caig','KL',27,63), P('Ulrik Laursen','DEF',25,68),
          P('Franck Sauzée','DEF',35,73), P('Gary Smith','DEF',30,65), P('Paul Fenwick','DEF',32,65),
          P('Mathias Jack','DEF',32,65), P('Alen Orman','OS',21,64), P('John O\'Neil','OS',30,67),
          P('Grant Brebner','OS',23,67), P('Ian Murray','OS',20,66), P('Frederic Arpinon','OS',32,66),
          P('Paco Luna','FV',30,68), P('Garry O\'Connor','FV',18,65), P('Derek Townsley','OS',28,64),
          P('Tam McManus','FV',20,65), P('mixu Paatelainen','FV',34,67), P('Scott Brown','OS',16,60)
        ]
      },
      {
        id: 'SCO_MOT', short: 'MOT', name: 'Motherwell', stadium: 'Fir Park',
        reputation: 63, budget: 2.5, kit1: ['#facc15', '#7f1d1d'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'hoop',
        players: [
          P('Stevie Woods','KL',31,64), P('François Dubourdeau','KL',20,60), P('Greg Strong','DEF',26,63),
          P('Karl Ready','DEF',29,64), P('Steven Hammell','DEF',19,64), P('Martyn Corrigan','DEF',24,63),
          P('Keith Lasley','OS',21,64), P('Scott Leitch','OS',31,64), P('Derek Adams','OS',26,64),
          P('Ange Oueifio','DEF',25,62), P('Roberto Martínez','OS',28,66), P('Stuart Elliott','OS',23,67),
          P('James McFadden','FV',18,69), P('Dirk Lehmann','FV',30,65), P('David Kelly','FV',35,64),
          P('Andy Dow','DEF',28,62), P('Stephen Pearson','OS',18,62), P('Paul Harvey','OS',33,61)
        ]
      },
      {
        id: 'SCO_STJ', short: 'STJ', name: 'St Johnstone', stadium: 'McDiarmid Park',
        reputation: 61, budget: 2.2, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Alan Main','KL',33,65), P('Kevin Cuthbert','KL',19,59), P('Darren Dods','DEF',26,63),
          P('Jim Weir','DEF',32,62), P('John McQuillan','DEF',31,61), P('Marc McCulloch','DEF',21,60),
          P('Nick Dasovic','OS',32,64), P('Paul Hartley','OS',24,65), P('Paul Kane','OS',36,62),
          P('Tommy Lovenkrands','OS',27,63), P('David Hannah','OS',28,63), P('Keigan Parker','FV',19,62),
          P('Peter MacDonald','FV',20,62), P('Paddy Connolly','FV',31,62), P('Graeme Jones','FV',31,63),
          P('Christopher Jackson','FV',27,62), P('Danny Griffin','DEF',24,63), P('Ross Forsyth','DEF',18,58)
        ]
      }
    ]
  });
})(window.FGM);