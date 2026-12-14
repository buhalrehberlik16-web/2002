(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

  FGM.Registry.registerCountry({
    id: 'ENG', name: { tr: 'İngiltere', en: 'England' },
    isEuropean: true, uefaRank: 3, clSpots: 4, uefaSpots: 3
  });

  FGM.Registry.registerLeague({
    id: 'ENG_1', countryId: 'ENG', tier: 1,
    name: { tr: 'İngiltere Premier League', en: 'FA Premier League' },
    reputation: 86, relegationCount: 3,
    clubs: [
      {
        id: 'ENG_ARS', short: 'ARS', name: 'Arsenal', stadium: 'Highbury',
        reputation: 87, budget: 24, kit1: ['#dc2626', '#ffffff'], kit2: ['#facc15', '#1e3a8a'], pattern: 'plain',
        players: [
          P('David Seaman','KL',37,83), P('Richard Wright','KL',23,74), P('Stuart Taylor','KL',20,66),
          P('Lauren','DEF',24,79), P('Sol Campbell','DEF',26,85), P('Tony Adams','DEF',34,82),
          P('Martin Keown','DEF',35,78), P('Ashley Cole','DEF',20,81), P('Oleg Luzhny','DEF',33,71),
          P('Pascal Cygan','DEF',27,72), P('Patrick Vieira','OS',25,88), P('Fredrik Ljungberg','OS',24,84),
          P('Robert Pires','OS',27,86), P('Ray Parlour','OS',28,79), P('Edu','OS',23,75),
          P('Giovanni van Bronckhorst','OS',26,78), P('Thierry Henry','FV',24,89), P('Dennis Bergkamp','FV',32,85),
          P('Sylvain Wiltord','FV',27,81), P('Nwankwo Kanu','FV',25,77), P('Francis Jeffers','FV',20,71)
        ]
      },
      {
        id: 'ENG_MU', short: 'MUN', name: 'Manchester United', stadium: 'Old Trafford',
        reputation: 90, budget: 35, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Fabien Barthez','KL',30,84), P('Roy Carroll','KL',23,71), P('Raimond van der Gouw','KL',38,68),
          P('Gary Neville','DEF',26,82), P('Laurent Blanc','DEF',35,82), P('Wes Brown','DEF',21,77),
          P('Mikaël Silvestre','DEF',24,79), P('Denis Irwin','DEF',35,75), P('Phil Neville','DEF',24,75),
          P('John O\'Shea','DEF',20,71), P('David Beckham','OS',26,88), P('Roy Keane','OS',30,87),
          P('Juan Sebastián Verón','OS',26,87), P('Paul Scholes','OS',26,86), P('Ryan Giggs','OS',27,86),
          P('Nicky Butt','OS',26,79), P('Quinton Fortune','OS',24,72), P('Ruud van Nistelrooy','FV',25,88),
          P('Ole Gunnar Solskjær','FV',28,83), P('Andy Cole','FV',29,80), P('Diego Forlán','FV',22,74)
        ]
      },
      {
        id: 'ENG_LIV', short: 'LIV', name: 'Liverpool', stadium: 'Anfield',
        reputation: 86, budget: 22, kit1: ['#dc2626', '#ffffff'], kit2: ['#facc15', '#111827'], pattern: 'plain',
        players: [
          P('Jerzy Dudek','KL',28,83), P('Chris Kirkland','KL',20,72), P('Pegguy Arphexad','KL',28,67),
          P('Markus Babbel','DEF',28,79), P('Sami Hyypiä','DEF',27,85), P('Stéphane Henchoz','DEF',26,80),
          P('Jamie Carragher','DEF',23,79), P('John Arne Riise','DEF',20,79), P('Abel Xavier','DEF',28,74),
          P('Steven Gerrard','OS',21,85), P('Dietmar Hamann','OS',28,82), P('Danny Murphy','OS',24,79),
          P('Gary McAllister','OS',36,75), P('Vladimír Šmicer','OS',28,77), P('Patrik Berger','OS',27,78),
          P('Nick Barmby','OS',27,74), P('Michael Owen','FV',21,88), P('Emile Heskey','FV',23,80),
          P('Robbie Fowler','FV',26,81), P('Jari Litmanen','FV',30,80), P('Nicolas Anelka','FV',22,81)
        ]
      },
      {
        id: 'ENG_NEW', short: 'NEW', name: 'Newcastle United', stadium: 'St James\' Park',
        reputation: 81, budget: 18, kit1: ['#111827', '#ffffff'], kit2: ['#38bdf8', '#111827'], pattern: 'stripe',
        players: [
          P('Shay Given','KL',25,82), P('Steve Harper','KL',26,71), P('Aaron Hughes','DEF',21,73),
          P('Andy O\'Brien','DEF',22,73), P('Nikos Dabizas','DEF',28,74), P('Sylvain Distin','DEF',23,74),
          P('Olivier Bernard','DEF',21,70), P('Robbie Elliott','DEF',27,69), P('Kieron Dyer','OS',22,80),
          P('Gary Speed','OS',31,79), P('Nolberto Solano','OS',26,79), P('Laurent Robert','OS',26,80),
          P('Rob Lee','OS',35,73), P('Jermaine Jenas','OS',18,71), P('Clarence Acuña','OS',26,72),
          P('Alan Shearer','FV',31,85), P('Craig Bellamy','FV',22,80), P('Shola Ameobi','FV',19,69),
          P('Lomana LuaLua','FV',20,70), P('Carl Cort','FV',23,71)
        ]
      },
      {
        id: 'ENG_LEE', short: 'LEE', name: 'Leeds United', stadium: 'Elland Road',
        reputation: 82, budget: 16, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1e3a8a', '#facc15'], pattern: 'plain',
        players: [
          P('Nigel Martyn','KL',35,82), P('Paul Robinson','KL',21,74), P('Danny Mills','DEF',24,76),
          P('Rio Ferdinand','DEF',22,85), P('Jonathan Woodgate','DEF',21,80), P('Dominic Matteo','DEF',27,76),
          P('Ian Harte','DEF',24,78), P('Lucas Radebe','DEF',32,76), P('Gary Kelly','DEF',27,74),
          P('Lee Bowyer','OS',24,80), P('Olivier Dacourt','OS',26,80), P('David Batty','OS',32,74),
          P('Harry Kewell','OS',22,83), P('Seth Johnson','OS',22,73), P('Eirik Bakke','OS',23,74),
          P('Jason Wilcox','OS',30,71), P('Mark Viduka','FV',25,84), P('Robbie Keane','FV',21,80),
          P('Alan Smith','FV',20,78), P('Michael Bridges','FV',23,72)
        ]
      },
      {
        id: 'ENG_CHE', short: 'CHE', name: 'Chelsea', stadium: 'Stamford Bridge',
        reputation: 83, budget: 20, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Carlo Cudicini','KL',27,82), P('Ed de Goey','KL',34,73), P('Mario Melchiot','DEF',24,76),
          P('Marcel Desailly','DEF',32,84), P('John Terry','DEF',20,79), P('William Gallas','DEF',24,79),
          P('Graeme Le Saux','DEF',32,76), P('Celestine Babayaro','DEF',23,76), P('Albert Ferrer','DEF',31,73),
          P('Frank Lampard','OS',23,80), P('Emmanuel Petit','OS',30,81), P('Slaviša Jokanović','OS',33,73),
          P('Boudewijn Zenden','OS',25,79), P('Jesper Grønkjær','OS',24,78), P('Sam Dalla Bona','OS',20,71),
          P('Mario Stanić','OS',29,75), P('Jimmy Floyd Hasselbaink','FV',29,85), P('Eiður Guðjohnsen','FV',22,80),
          P('Gianfranco Zola','FV',35,82), P('Mikael Forssell','FV',20,72)
        ]
      },
      {
        id: 'ENG_WHU', short: 'WHU', name: 'West Ham United', stadium: 'Upton Park',
        reputation: 75, budget: 10, kit1: ['#7f1d1d', '#38bdf8'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('David James','KL',31,77), P('Shaka Hislop','KL',32,71), P('Sébastien Schemmel','DEF',26,71),
          P('Christian Dailly','DEF',27,71), P('Tomáš Řepka','DEF',27,75), P('Nigel Winterburn','DEF',37,69),
          P('Ian Pearce','DEF',27,70), P('Hayden Foxe','DEF',24,67), P('Trevor Sinclair','OS',28,76),
          P('Michael Carrick','OS',20,75), P('Joe Cole','OS',19,78), P('Don Hutchison','OS',30,72),
          P('Steve Lomas','OS',27,71), P('John Moncur','OS',34,68), P('Paolo Di Canio','FV',33,82),
          P('Frédéric Kanouté','FV',23,78), P('Jermain Defoe','FV',18,74), P('Svetoslav Todorov','FV',23,68),
          P('Paul Kitson','FV',30,66)
        ]
      },
      {
        id: 'ENG_AVL', short: 'AVL', name: 'Aston Villa', stadium: 'Villa Park',
        reputation: 76, budget: 12, kit1: ['#7f1d1d', '#38bdf8'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Peter Schmeichel','KL',37,80), P('Peter Enckelman','KL',24,69), P('Mark Delaney','DEF',25,73),
          P('Olof Mellberg','DEF',23,78), P('Alpay Özalan','DEF',28,76), P('Steve Staunton','DEF',32,72),
          P('Jlloyd Samuel','DEF',20,69), P('Alan Wright','DEF',29,71), P('George Boateng','OS',25,75),
          P('Paul Merson','OS',33,76), P('Lee Hendrie','OS',24,74), P('Gareth Barry','OS',20,76),
          P('Mustapha Hadji','OS',29,75), P('Hassan Kachloul','OS',28,71), P('Ian Taylor','OS',33,70),
          P('Juan Pablo Ángel','FV',25,78), P('Darius Vassell','FV',21,75), P('Dion Dublin','FV',32,73),
          P('Peter Crouch','FV',20,69)
        ]
      },
      {
        id: 'ENG_TOT', short: 'TOT', name: 'Tottenham Hotspur', stadium: 'White Hart Lane',
        reputation: 77, budget: 14, kit1: ['#ffffff', '#1e3a8a'], kit2: ['#1e3a8a', '#ffffff'], pattern: 'plain',
        players: [
          P('Neil Sullivan','KL',31,75), P('Kasey Keller','KL',31,76), P('Stephen Carr','DEF',25,76),
          P('Dean Richards','DEF',27,74), P('Ledley King','DEF',20,77), P('Chris Perry','DEF',28,72),
          P('Mauricio Taricco','DEF',28,72), P('Christian Ziege','DEF',29,78), P('Goran Bunjevčević','DEF',28,71),
          P('Darren Anderton','OS',29,77), P('Gustavo Poyet','OS',33,78), P('Tim Sherwood','OS',32,74),
          P('Steffen Freund','OS',31,73), P('Simon Davies','OS',21,72), P('Matthew Etherington','OS',20,68),
          P('Øyvind Leonhardsen','OS',31,70), P('Teddy Sheringham','FV',35,80), P('Les Ferdinand','FV',34,76),
          P('Serhii Rebrov','FV',27,78), P('Steffen Iversen','FV',24,73)
        ]
      },
      {
        id: 'ENG_BLA', short: 'BLA', name: 'Blackburn Rovers', stadium: 'Ewood Park',
        reputation: 74, budget: 10, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#dc2626', '#111827'], pattern: 'half',
        players: [
          P('Brad Friedel','KL',30,80), P('Alan Kelly','KL',33,69), P('Lucas Neill','DEF',23,72),
          P('Henning Berg','DEF',31,75), P('Craig Short','DEF',33,70), P('Stig Inge Bjørnebye','DEF',31,71),
          P('Martin Taylor','DEF',21,67), P('Nils-Eric Johansson','DEF',21,68), P('Garry Flitcroft','OS',28,72),
          P('Tugay Kerimoğlu','OS',31,78), P('David Dunn','OS',21,77), P('Damien Duff','OS',22,81),
          P('Keith Gillespie','OS',26,71), P('Jason McAteer','OS',30,70), P('Andy Cole','FV',29,79),
          P('Matt Jansen','FV',23,75), P('Dwight Yorke','FV',29,77), P('Corrado Grabbi','FV',26,69),
          P('Marcus Bent','FV',23,68)
        ]
      },
      {
        id: 'ENG_SOU', short: 'SOU', name: 'Southampton', stadium: 'St Mary\'s',
        reputation: 72, budget: 8, kit1: ['#dc2626', '#ffffff'], kit2: ['#facc15', '#1e3a8a'], pattern: 'stripe',
        players: [
          P('Antti Niemi','KL',29,76), P('Paul Jones','KL',34,71), P('Jason Dodd','DEF',30,70),
          P('Claus Lundekvam','DEF',28,72), P('Dean Richards','DEF',27,71), P('Wayne Bridge','DEF',21,75),
          P('Paul Telfer','DEF',29,68), P('Taher El Khalej','DEF',33,67), P('Chris Marsden','OS',32,71),
          P('Anders Svensson','OS',25,75), P('Rory Delap','OS',25,70), P('Matt Oakley','OS',24,71),
          P('Matthew Le Tissier','OS',32,76), P('Fabrice Fernandes','OS',21,70), P('Jo Tessem','OS',29,67),
          P('Marian Pahars','FV',25,76), P('James Beattie','FV',23,76), P('Brett Ormerod','FV',24,68),
          P('Agustín Delgado','FV',26,70)
        ]
      },
      {
        id: 'ENG_MID', short: 'MID', name: 'Middlesbrough', stadium: 'Riverside',
        reputation: 73, budget: 11, kit1: ['#dc2626', '#ffffff'], kit2: ['#1e3a8a', '#ffffff'], pattern: 'plain',
        players: [
          P('Mark Schwarzer','KL',28,78), P('Mark Crossley','KL',32,68), P('Robbie Stockdale','DEF',21,67),
          P('Gareth Southgate','DEF',30,78), P('Ugo Ehiogu','DEF',28,76), P('Franck Queudrue','DEF',23,72),
          P('Colin Cooper','DEF',34,69), P('Gianluca Festa','DEF',32,71), P('Paul Ince','OS',33,77),
          P('Robbie Mustoe','OS',33,69), P('Jonathan Greening','OS',22,71), P('Allan Johnston','OS',27,69),
          P('Carlos Marinelli','OS',19,70), P('Mark Wilson','OS',22,67), P('Luke Wilkshire','OS',19,65),
          P('Alen Bokšić','FV',31,79), P('Szilárd Németh','FV',24,71), P('Hamilton Ricard','FV',27,71),
          P('Noel Whelan','FV',26,68)
        ]
      },
      {
        id: 'ENG_FUL', short: 'FUL', name: 'Fulham', stadium: 'Craven Cottage',
        reputation: 72, budget: 13, kit1: ['#ffffff', '#111827'], kit2: ['#111827', '#ffffff'], pattern: 'plain',
        players: [
          P('Edwin van der Sar','KL',30,83), P('Maik Taylor','KL',29,69), P('Steve Finnan','DEF',25,76),
          P('Alain Goma','DEF',28,73), P('Andy Melville','DEF',32,71), P('Rufus Brevett','DEF',31,69),
          P('Zat Knight','DEF',21,66), P('Abdeslam Ouaddou','DEF',22,69), P('Steed Malbranque','OS',21,76),
          P('Sylvain Legwinski','OS',27,72), P('Sean Davis','OS',21,71), P('John Collins','OS',33,71),
          P('Lee Clark','OS',28,71), P('Luís Boa Morte','OS',24,73), P('Bjarne Goldbæk','OS',32,69),
          P('Louis Saha','FV',23,78), P('Steve Marlet','FV',27,76), P('Barry Hayles','FV',29,70),
          P('Collins John','FV',16,62)
        ]
      },
      {
        id: 'ENG_CHA', short: 'CHA', name: 'Charlton Athletic', stadium: 'The Valley',
        reputation: 69, budget: 6.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Dean Kiely','KL',30,74), P('Ben Roberts','KL',26,64), P('Luke Young','DEF',22,70),
          P('Jorge Costa','DEF',29,75), P('Richard Rufus','DEF',26,71), P('Chris Powell','DEF',31,71),
          P('Jonathan Fortune','DEF',21,65), P('Mark Fish','DEF',27,72), P('Scott Parker','OS',20,74),
          P('Mark Kinsella','OS',29,73), P('Claus Jensen','OS',24,74), P('Graham Stuart','OS',30,69),
          P('John Robinson','OS',29,69), P('Paul Konchesky','DEF',20,68), P('Jason Euell','FV',24,73),
          P('Jonatan Johansson','FV',26,71), P('Shaun Bartlett','FV',28,71), P('Kevin Lisbie','FV',22,67),
          P('Mathias Svensson','FV',26,67)
        ]
      },
      {
        id: 'ENG_EVE', short: 'EVE', name: 'Everton', stadium: 'Goodison Park',
        reputation: 73, budget: 8, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Paul Gerrard','KL',28,70), P('Steve Simonsen','KL',22,66), P('Steve Watson','DEF',27,70),
          P('David Weir','DEF',31,73), P('Alan Stubbs','DEF',29,73), P('David Unsworth','DEF',27,71),
          P('Alessandro Pistone','DEF',26,70), P('Gary Naysmith','DEF',22,69), P('Tony Hibbert','DEF',20,66),
          P('Thomas Gravesen','OS',25,77), P('Scot Gemmill','OS',30,69), P('Mark Pembridge','OS',30,69),
          P('Tobias Linderoth','OS',22,71), P('Niclas Alexandersson','OS',29,71), P('Jesper Blomqvist','OS',27,70),
          P('Kevin Campbell','FV',31,74), P('Duncan Ferguson','FV',29,75), P('Tomasz Radzinski','FV',27,74),
          P('Wayne Rooney','FV',16,69)
        ]
      },
      {
        id: 'ENG_BOL', short: 'BOL', name: 'Bolton Wanderers', stadium: 'Reebok Stadium',
        reputation: 67, budget: 6, kit1: ['#ffffff', '#1e3a8a'], kit2: ['#1e3a8a', '#facc15'], pattern: 'plain',
        players: [
          P('Jussi Jääskeläinen','KL',26,74), P('Kevin Poole','KL',38,63), P('Anthony Barness','DEF',28,65),
          P('Gudni Bergsson','DEF',36,68), P('Mike Whitlow','DEF',33,66), P('Simon Charlton','DEF',29,67),
          P('Bruno N\'Gotty','DEF',30,72), P('Colin Hendry','DEF',35,66), P('Per Frandsen','OS',31,71),
          P('Kevin Nolan','OS',19,71), P('Ricardo Gardner','OS',22,70), P('Stig Tøfting','OS',32,71),
          P('Youri Djorkaeff','OS',33,79), P('Jermaine Johnson','OS',21,67), P('Gareth Farrelly','OS',26,65),
          P('Michael Ricketts','FV',22,74), P('Henrik Pedersen','FV',26,68), P('Fredi Bobic','FV',29,74),
          P('Dean Holdsworth','FV',32,66)
        ]
      },
      {
        id: 'ENG_SUN', short: 'SUN', name: 'Sunderland', stadium: 'Stadium of Light',
        reputation: 70, budget: 7.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Thomas Sørensen','KL',25,77), P('Jürgen Macho','KL',24,66), P('Bernt Haas','DEF',23,69),
          P('Jody Craddock','DEF',26,69), P('Emerson Thome','DEF',29,71), P('Michael Gray','DEF',27,71),
          P('Darren Williams','DEF',24,66), P('George McCartney','DEF',20,66), P('Gavin McCann','OS',23,71),
          P('Claudio Reyna','OS',28,76), P('Julio Arca','OS',20,71), P('Jason McAteer','OS',30,69),
          P('Stefan Schwarz','OS',32,70), P('Kevin Kilbane','OS',24,71), P('Paul Thirlwell','OS',22,65),
          P('Kevin Phillips','FV',28,79), P('Niall Quinn','FV',34,73), P('Patrick Mboma','FV',30,74),
          P('Lilian Laslandes','FV',30,70)
        ]
      },
      {
        id: 'ENG_IPS', short: 'IPS', name: 'Ipswich Town', stadium: 'Portman Road',
        reputation: 68, budget: 6, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Matteo Sereni','KL',26,72), P('Andy Marshall','KL',26,66), P('Fabian Wilnis','DEF',31,67),
          P('Mark Venus','DEF',34,67), P('Titus Bramble','DEF',20,69), P('Hermann Hreiðarsson','DEF',27,73),
          P('Jamie Clapham','DEF',25,68), P('John McGreal','DEF',29,67), P('Matt Holland','OS',27,75),
          P('Jim Magilton','OS',32,70), P('Finidi George','OS',30,74), P('Jermaine Wright','OS',25,67),
          P('Martijn Reuser','OS',26,69), P('Tommy Miller','OS',22,67), P('Sixto Peralta','OS',22,68),
          P('Marcus Stewart','FV',28,74), P('Alun Armstrong','FV',26,68), P('Richard Naylor','FV',24,65),
          P('Darren Bent','FV',17,63)
        ]
      },
      {
        id: 'ENG_DER', short: 'DER', name: 'Derby County', stadium: 'Pride Park',
        reputation: 65, budget: 5, kit1: ['#ffffff', '#111827'], kit2: ['#111827', '#ffffff'], pattern: 'plain',
        players: [
          P('Mart Poom','KL',29,74), P('Andy Oakes','KL',24,63), P('Chris Riggott','DEF',20,67),
          P('Danny Higginbotham','DEF',22,67), P('Horacio Carbonari','DEF',27,68), P('Warren Barton','DEF',32,66),
          P('Luciano Zavagno','DEF',24,66), P('Youl Mawéné','DEF',22,64), P('Seth Johnson','OS',22,69),
          P('Rob Lee','OS',35,69), P('Georgi Kinkladze','OS',28,73), P('Stefano Eranio','OS',34,67),
          P('Darryl Powell','OS',29,65), P('Craig Burley','OS',29,67), P('Adam Murray','OS',19,61),
          P('Fabrizio Ravanelli','FV',32,74), P('Malcolm Christie','FV',22,70), P('Deon Burton','FV',24,65),
          P('Benito Carbone','FV',30,71)
        ]
      },
      {
        id: 'ENG_LEI', short: 'LEI', name: 'Leicester City', stadium: 'Filbert Street',
        reputation: 65, budget: 5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#facc15', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Ian Walker','KL',29,71), P('Simon Royce','KL',29,64), P('Frank Sinclair','DEF',29,68),
          P('Matt Elliott','DEF',32,71), P('Gerry Taggart','DEF',30,68), P('Callum Davidson','DEF',25,67),
          P('Gary Rowett','DEF',27,66), P('Andy Impey','DEF',29,66), P('Robbie Savage','OS',26,72),
          P('Muzzy Izzet','OS',26,75), P('Dennis Wise','OS',34,71), P('Stefan Oakes','OS',22,64),
          P('Lee Marshall','OS',22,64), P('Junior Lewis','OS',27,61), P('Matt Piper','OS',19,65),
          P('Ade Akinbiyi','FV',26,68), P('Brian Deane','FV',33,67), P('James Scowcroft','FV',25,68),
          P('Trevor Benjamin','FV',22,64)
        ]
      }
    ]
  });
})(window.FGM);