(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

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
          P('Robert Douglas','KL',29,79,82,10000,2447941,0,82,72),P('Dmitri Kharine','KL',32,75,78,5000,1021171,0,78,66),P('Joos Valgaeren','DEF',25,82,84,13000,3350751,0,84,74),P('Dianbobo Baldé','DEF',25,79,82,16000,2429515,0,82,72),P('Tom Boyd','DEF',36,76,77,5000,355697,0,79,67),P('Olivier Tébily','DEF',25,76,78,4000,1556147,0,79,52),P('John Convery','DEF',21,68,77,750,576397,0,71,37),P('John Kennedy','DEF',17,67,82,750,945821,0,70,50),P('Paul Lambert','OS',31,83,84,10000,3752829,0,85,81),P('Johan Mjällby','OS',30,82,83,11000,2321668,0,84,72),P('Neil Lennon','OS',30,82,83,30000,3008324,0,83,74),P('Bobby Petta','OS',26,81,84,8000,4295487,0,84,79),P('Ľubomír Moravčík','OS',36,81,83,10000,446911,0,87,79),P('Alan Thompson','OS',27,80,82,14000,2679741,0,82,70),P('Henrik Larsson','FV',29,86,87,40000,7942358,0,89,85),P('Chris Sutton','FV',28,82,86,30000,4042391,0,83,71),P('John Hartson','FV',26,78,84,18000,4037479,0,82,74),P('Mohammed Sylla','FV',24,77,80,5000,3217323,0,74,48)
        ]
      },
      {
        id: 'SCO_RAN', short: 'RAN', name: 'Rangers', stadium: 'Ibrox Stadium',
        reputation: 80, budget: 12, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#dc2626', '#ffffff'], pattern: 'plain',
        players: [
          P('Stefan Klos','KL',29,82,86,27000,895945,0,82,74),P('Jesper Christiansen','KL',22,78,82,0,907885,0,76,52),P('Lorenzo Amoruso','DEF',30,82,83,27000,1941359,0,83,72),P('Craig Moore','DEF',25,79,83,22000,2399230,0,82,68),P('Scott Wilson','DEF',24,72,72,3000,734300,0,74,43),P('Robert Malcolm','DEF',20,70,79,400,576055,0,72,46),P('Paul Reid','DEF',19,68,84,2000,656382,0,72,40),P('Maurice Ross','DEF',20,68,77,500,507539,0,73,40),P('Arthur Numan','OS',31,80,85,14000,3064894,0,81,79),P('Claudio Reyna','OS',27,80,84,22000,3524889,0,82,77),P('Michael Ball','OS',21,79,83,14000,2658367,0,81,64),P('Barry Ferguson','OS',23,79,85,27500,5371701,0,86,74),P('Christian Nerlinger','OS',28,79,85,24000,3475945,0,79,79),P('Russell Latapy','OS',32,78,80,6000,2069333,0,77,50),P('Shota Arveladze','FV',28,83,85,0,4547344,0,81,78),P('Tore André Flo','FV',28,83,87,38000,4942500,0,86,79),P('Michael Mols','FV',30,83,85,20000,2670604,0,81,50),P('Ronald de Boer','FV',31,81,84,33000,5505710,0,84,83)
        ]
      },
      {
        id: 'SCO_LIV', short: 'LVG', name: 'Livingston', stadium: 'Almondvale',
        reputation: 67, budget: 3.5, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'plain',
        players: [
          P('Francisco Javier Sánchez Broto','KL',29,78,80,1500,1385299,0,79,68),P('David McEwan','KL',19,69,76,250,266639,0,70,38),P('Marvin Andrews','DEF',24,77,80,450,671251,0,78,52),P('Philippe Brinquin','DEF',30,76,80,0,1033495,0,79,38),P('Rubio','DEF',25,74,80,0,1176555,0,77,66),P('Gary Bollan','DEF',28,70,75,1500,1065430,0,77,48),P('Paul Deas','DEF',29,68,71,500,460252,0,71,38),P('Thomas Courts','DEF',19,67,67,200,340471,0,70,38),P('Carlos Dario Aurelio','OS',25,76,79,0,1638776,0,79,57),P('Stuart Lovell','OS',29,74,76,1500,1396001,0,79,44),P('Steven Tosh','OS',28,72,75,400,469596,0,70,50),P('John Anderson','OS',28,72,72,500,407637,0,70,38),P('Mark McCulloch','OS',26,71,73,500,821586,0,71,38),P('Michael Hart','OS',21,71,74,500,825846,0,70,50),P('David Fernández','FV',20,75,82,1000,1952676,0,77,43),P('Quino','FV',30,74,77,0,1687803,0,77,63),P('David Bingham','FV',30,74,75,600,1474203,0,77,38),P('Nathan Lowndes','FV',24,74,74,800,1619018,0,76,43)
        ]
      },
      {
        id: 'SCO_ABE', short: 'ABE', name: 'Aberdeen', stadium: 'Pittodrie',
        reputation: 69, budget: 4, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('David Preece','KL',24,72,76,1400,338723,0,73,46),P('Ryan Esson','KL',21,70,76,1500,731614,0,72,54),P('Derek Whyte','DEF',32,75,75,3000,765100,0,77,53),P('Russell Anderson','DEF',22,72,78,3000,1128952,0,75,55),P('Philip McGuire','DEF',21,71,81,2000,1068521,0,72,50),P('Thomas Solberg','DEF',31,69,71,2000,248175,0,70,52),P('Jamie McAllister','DEF',23,67,72,1500,415311,0,68,43),P('David Lilley','DEF',23,67,71,1000,289590,0,67,43),P('Kevin McNaughton','OS',18,74,74,2500,854820,0,75,54),P('Roberto Bisconti','OS',27,74,77,0,1323698,0,77,63),P('Darren Young','OS',22,72,79,2500,1532958,0,75,48),P('Rachid Belabed','OS',20,71,75,1000,540406,0,72,50),P('Ben Thornley','OS',26,71,77,0,1619325,0,74,54),P('Cato Guntveit','OS',25,71,75,1800,588053,0,70,55),P('Hicham Zerouali','FV',24,74,83,2500,1248135,0,74,50),P('Robbie Winters','FV',26,73,77,3000,2063039,0,76,54),P('Derek Young','FV',21,71,78,1500,1653002,0,72,54),P('Darren Mackie','FV',19,70,82,2000,1372750,0,72,52)
        ]
      },
      {
        id: 'SCO_HEA', short: 'HEA', name: 'Heart of Midlothian', stadium: 'Tynecastle',
        reputation: 70, budget: 4.5, kit1: ['#7f1d1d', '#ffffff'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Antti Niemi','KL',29,76,83,6000,1509039,0,77,70),P('Roddy McKenzie','KL',25,69,74,1500,409170,0,71,40),P('Kevin McKenna','DEF',21,72,78,0,1417595,0,75,52),P('Steven Pressley','DEF',27,71,80,8000,987493,0,70,55),P('Andy Webster','DEF',20,68,78,100,742971,0,70,37),P('Darren Goldie','DEF',20,67,71,500,430707,0,70,40),P('Paul Parkin','DEF',17,64,74,150,216181,0,66,37),P('Anton Smith','DEF',19,63,71,150,192521,0,65,37),P('Stéphane Mahé','OS',32,77,78,5000,563320,0,77,70),P('Robert Tomaschek','OS',28,75,80,6000,1778520,0,78,59),P('Steven Boyack','OS',24,72,76,0,1737331,0,75,48),P('Juanjo','OS',24,72,80,1500,1602218,0,73,59),P('Steve Fulton','OS',30,72,78,5000,627403,0,73,64),P('Stephen Simmons','OS',19,71,81,250,680380,0,74,37),P('Stéphane Adam','FV',32,76,77,9000,1235734,0,79,64),P('Gary McSwegan','FV',30,76,77,5000,805978,0,75,50),P('Scott Severin','FV',22,74,74,1500,2327696,0,78,40),P('Andy Kirk','FV',22,74,83,2500,3188858,0,72,42)
        ]
      },
      {
        id: 'SCO_DUN', short: 'DNF', name: 'Dunfermline Athletic', stadium: 'East End Park',
        reputation: 65, budget: 2.8, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Marco Ruitenbeek','KL',33,74,76,2000,1056944,0,79,48),P('Scott Thomson','KL',34,72,74,250,362653,0,71,40),P('Andrius Skerla','DEF',24,78,83,2000,1875779,0,79,53),P('Gus McPherson','DEF',32,72,74,2000,732445,0,75,40),P('Youssef Rossi','DEF',28,72,78,0,1124858,0,77,60),P('Rob Matthaei','DEF',34,70,70,800,134840,0,71,51),P('Michel Doesburg','DEF',32,69,72,1250,258576,0,73,53),P('John Paul Potter','DEF',21,66,76,500,300771,0,67,40),P('Barry Nicholson','OS',22,75,78,2500,1971655,0,79,48),P('Justin Skinner','OS',28,72,76,750,579153,0,74,37),P('Ian Ferguson','OS',34,71,80,3000,491238,0,77,54),P('Jason Dair','OS',27,70,78,350,1453822,0,75,52),P('David Nicholls','OS',29,70,74,1200,1205206,0,75,39),P('David Moss','OS',32,70,72,750,260687,0,72,40),P('Jack de Gier','FV',33,77,78,0,630285,0,75,51),P('Stephen Crawford','FV',27,74,80,4500,2115795,0,79,46),P('Lee Bullen','FV',28,71,76,1000,899784,0,71,46),P('Stewart Petrie','FV',31,71,74,1000,962415,0,75,42)
        ]
      },
      {
        id: 'SCO_DEE', short: 'DEE', name: 'Dundee FC', stadium: 'Dens Park',
        reputation: 67, budget: 3.5, kit1: ['#1e3a8a', '#ffffff'], kit2: ['#ffffff', '#1e3a8a'], pattern: 'plain',
        players: [
          P('Jamie Langfield','KL',21,76,80,600,1001504,0,79,52),P('Paul Mathers','KL',31,68,69,500,393347,0,66,37),P('Zurab Khizanishvili','DEF',19,76,83,0,1010153,0,75,74),P('Alberto Garrido','DEF',33,75,78,0,581385,0,74,51),P('Barry Smith','DEF',27,75,76,1500,1233144,0,78,55),P('Marco De Marchi','DEF',34,74,76,4500,160347,0,72,72),P('Richard Montgomery','DEF',19,63,73,150,293139,0,69,38),P('Steven Narey','DEF',17,47,71,0,140215,0,61,37),P('Georgy Nemsadze','OS',29,77,79,7500,1975117,0,78,74),P('Gavin Rae','OS',23,76,82,1500,2420381,0,80,63),P('Javier Artero','OS',26,75,82,5000,2108753,0,78,67),P('Allesandro Romano','OS',31,74,77,2000,1199928,0,73,50),P('Walter Del Rio','OS',25,74,80,2000,1289618,0,75,52),P('Patrizio Billio','OS',27,72,77,2000,668977,0,74,54),P('Fabián Caballero','FV',23,78,78,0,2254559,0,77,67),P('Juan Sara','FV',22,75,80,5000,2338655,0,79,64),P('Beto','FV',29,74,79,0,2192794,0,81,66),P('Michael Yates','FV',21,70,75,400,775920,0,71,46)
        ]
      },
      {
        id: 'SCO_KIL', short: 'KIL', name: 'Kilmarnock', stadium: 'Rugby Park',
        reputation: 66, budget: 3, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Gordon Marshall','KL',37,76,78,4000,289175,0,72,37),P('Colin Meldrum','KL',25,70,78,850,1061721,0,75,37),P('Frederic Dindeleux','DEF',27,76,76,2000,1534316,0,80,55),P('Sean Hessey','DEF',22,73,74,1000,1204347,0,74,37),P('Kevin McGowne','DEF',31,72,76,1600,993056,0,78,37),P('Martin Baker','DEF',27,71,75,1400,1152083,0,75,37),P('Chris Innes','DEF',24,69,78,1000,1481229,0,78,37),P('Robbie Henderson','DEF',18,67,75,300,617510,0,70,37),P('Andy McLaren','OS',28,76,83,3000,2282082,0,81,59),P('Iain Durrant','OS',34,75,79,4000,578630,0,78,64),P('Garry Hay','OS',23,74,74,1000,1480666,0,79,43),P('Alistair Mitchell','OS',32,73,76,2000,1314153,0,78,37),P('Antonio Calderón','OS',34,73,76,950,544204,0,78,55),P('Jesús García Sanjuán','OS',29,72,80,1000,1981680,0,79,55),P('Christophe Cocard','FV',33,75,78,2500,570677,0,74,55),P('Craig Dargo','FV',23,74,77,1000,2455900,0,77,48),P('Jerome Vareille','FV',27,72,75,1500,2057296,0,78,48),P('Paul Di Giacomo','FV',19,71,71,500,1547810,0,72,37)
        ]
      },
      {
        id: 'SCO_DUT', short: 'DUT', name: 'Dundee United', stadium: 'Tannadice Park',
        reputation: 65, budget: 2.8, kit1: ['#ea580c', '#111827'], kit2: ['#ffffff', '#ea580c'], pattern: 'plain',
        players: [
          P('Paul Gallacher','KL',21,77,83,1000,1041577,0,79,62),P('Alan Combe','KL',27,75,80,3500,962060,0,76,45),P('Jim Lauchlan','DEF',24,74,78,0,1265271,0,76,40),P('David McCracken','DEF',19,71,71,800,782497,0,74,40),P('David Partridge','DEF',22,70,74,1500,503467,0,75,46),P('Jean Licina','DEF',24,67,72,400,631271,0,63,42),P('Mark Wilson','DEF',18,67,79,100,481776,0,70,37),P('Colin Reilly','DEF',21,63,76,200,144764,0,57,40),P('Charlie Miller','OS',25,79,83,3000,3176340,0,81,64),P('Danny Griffin','OS',23,78,84,5000,2402966,0,81,71),P('Jamie Buchan','OS',24,75,79,1000,1739851,0,75,54),P('Craig Easton','OS',22,75,78,2000,1800300,0,79,52),P('Jamie McCunnie','OS',18,75,75,2000,918861,0,77,43),P('David Hannah','OS',26,75,77,0,1975610,0,79,55),P('Jim Hamilton','FV',25,76,78,1500,1415131,0,78,55),P('Jim McIntyre','FV',29,75,78,0,1904713,0,77,52),P('Derek Lilley','FV',27,74,77,0,1957425,0,76,48),P('Stephen Carson','FV',20,72,72,200,1509328,0,76,48)
        ]
      },
      {
        id: 'SCO_HIB', short: 'HIB', name: 'Hibernian', stadium: 'Easter Road',
        reputation: 68, budget: 3.8, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Nick Colgan','KL',27,77,78,1200,1193207,0,79,44),P('Mike Franks','KL',24,69,76,0,440216,0,72,37),P('Paul Fenwick','DEF',31,76,78,2000,832740,0,75,59),P('Gary Smith','DEF',30,74,76,1500,1026465,0,74,48),P('Liam O\'Sullivan','DEF',19,68,70,500,476064,0,66,43),P('Mark Dempsie','DEF',20,68,72,800,294294,0,72,46),P('Colin Morton','DEF',20,66,70,150,244831,0,63,38),P('Allan Dempsie','DEF',18,64,69,300,74069,0,54,37),P('Franck Sauzée','OS',35,79,79,6000,291682,0,77,67),P('John O\'Neil','OS',30,78,80,4000,1757057,0,80,43),P('Ulrik Laursen','OS',25,78,84,2000,1784983,0,77,40),P('Alen Orman','OS',22,77,80,0,1494054,0,77,55),P('Ulises de la Cruz','OS',27,77,80,0,1927917,0,78,56),P('Grant Brebner','OS',23,74,80,1750,2348024,0,75,46),P('Craig Brewster','FV',34,76,77,0,532524,0,77,62),P('David Zitelli','FV',32,75,79,4000,539658,0,74,62),P('Luna','FV',29,75,77,0,2298167,0,75,74),P('Allan Smart','FV',27,73,78,2500,465321,0,67,48)
        ]
      },
      {
        id: 'SCO_MOT', short: 'MOT', name: 'Motherwell', stadium: 'Fir Park',
        reputation: 63, budget: 2.5, kit1: ['#facc15', '#7f1d1d'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'hoop',
        players: [
          P('Mark Brown','KL',20,78,78,2000,573494,0,74,70),P('Steven Woods','KL',31,71,74,800,421753,0,71,67),P('Greg Strong','DEF',25,73,78,1500,665783,0,73,67),P('Karl Ready','DEF',28,73,75,2000,641003,0,71,70),P('Eddie Forrest','DEF',22,72,77,600,601685,0,69,67),P('Ange Oueifio','DEF',25,72,75,800,740366,0,74,67),P('Brian Dempsie','DEF',18,67,70,300,217414,0,66,64),P('Martyn Corrigan','OS',23,77,82,1000,1154566,0,74,70),P('Andy Dow','OS',28,76,78,2000,936852,0,74,71),P('Scott Leitch','OS',31,74,77,1000,706316,0,72,70),P('Stephen Pearson','OS',18,73,81,375,418487,0,72,67),P('Steven Hammell','OS',19,73,81,700,743843,0,72,70),P('Paul Harvey','OS',32,73,76,1100,220452,0,72,67),P('Stuart Elliott','FV',22,76,84,1200,2582387,0,72,72),P('Kevin Twaddle','FV',29,75,79,1700,1173566,0,73,70),P('David Kelly','FV',35,75,77,2250,139575,0,74,74),P('Derek Adams','FV',26,71,75,1400,1003885,0,70,67),P('Keith Lasley','OS',21,72,78,750,538523,0,70,67)
        ]
      },
      {
        id: 'SCO_STJ', short: 'STJ', name: 'St Johnstone', stadium: 'McDiarmid Park',
        reputation: 61, budget: 2.2, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Alan Main','KL',33,78,83,2500,1297512,0,81,52),P('Kevin Cuthbert','KL',18,66,76,200,454401,0,68,39),P('Benito Kemble','DEF',32,77,78,0,780747,0,80,57),P('Jim Weir','DEF',32,72,74,1200,679995,0,78,37),P('Ross Forsyth','DEF',17,71,79,200,384862,0,72,38),P('Darren Dods','DEF',26,71,75,1000,985589,0,75,40),P('Stuart McCluskey','DEF',23,70,76,650,478559,0,73,40),P('David McClune','DEF',18,69,79,200,686617,0,73,50),P('Paul Hartley','OS',24,75,78,1800,1166555,0,72,43),P('Nick Dasovic','OS',32,75,78,2000,897922,0,79,55),P('Paul Kane','OS',36,74,74,1000,176751,0,78,44),P('Grant Murray','OS',25,71,74,1750,1235118,0,78,46),P('Marc McCulloch','OS',21,68,74,300,628422,0,72,43),P('Brendan Crozier','OS',20,66,77,400,577443,0,70,40),P('Darren Jackson','FV',34,73,78,6000,466469,0,79,59),P('Kiegan Parker','FV',19,73,83,400,1761496,0,77,37),P('Craig Russell','FV',27,72,77,0,1808314,0,77,50),P('John Paul McBride','FV',22,72,75,1200,1387846,0,78,40)
        ]
      }
    ]
  });
})(window.FGM);

