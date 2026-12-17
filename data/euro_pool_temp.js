(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

  FGM.Registry.registerEuroPool([
    {
      id: 'EU_PORTO', short: 'POR', name: 'FC Porto', countryId: 'POR', reputation: 83, budget: 14,
      kit1: ['#1d4ed8', '#ffffff'], kit2: ['#facc15', '#1d4ed8'], pattern: 'stripe',
      players: [
        P('Vítor Baía','KL',31,84), P('Jorge Costa','DEF',29,82), P('Ricardo Carvalho','DEF',23,80),
        P('Nuno Valente','DEF',26,77), P('Secretário','DEF',31,77), P('Costinha','OS',26,80),
        P('Deco','OS',24,84), P('Dmitri Alenichev','OS',28,79), P('Capucho','OS',29,80),
        P('Pena','FV',27,80), P('Benni McCarthy','FV',23,80), P('Hélder Postiga','FV',19,75),
        P('Paulo Ferreira','DEF',22,76), P('Mário Silva','DEF',24,75), P('Clayton','OS',26,76),
        P('Sérgio Leite','KL',22,71), P('Cândido Costa','OS',20,73), P('Marek Čech','DEF',18,69)
      ]
    },
    {
      id: 'EU_SPORTING', short: 'SCP', name: 'Sporting CP', countryId: 'POR', reputation: 80, budget: 11,
      kit1: ['#16a34a', '#ffffff'], kit2: ['#111827', '#16a34a'], pattern: 'hoop',
      players: [
        P('Nélson','KL',25,79), P('Beto','DEF',25,79), P('André Cruz','DEF',32,79),
        P('Rui Jorge','DEF',28,78), P('César Prates','DEF',26,76), P('Paulo Bento','OS',32,79),
        P('Pedro Barbosa','OS',31,80), P('Hugo Viana','OS',18,77), P('Ricardo Quaresma','OS',17,77),
        P('Mário Jardel','FV',27,86), P('João Pinto','FV',30,83), P('Marius Niculae','FV',20,76),
        P('Tiago','KL',27,73), P('Phil Babb','DEF',30,74), P('Rodrigo Tello','OS',21,75),
        P('Diogo','DEF',21,72), P('Kutuzov','FV',21,74), P('Cristiano Ronaldo','OS',16,71)
      ]
    },
    {
      id: 'EU_BOAVISTA', short: 'BOA', name: 'Boavista', countryId: 'POR', reputation: 76, budget: 6,
      kit1: ['#111827', '#ffffff'], kit2: ['#facc15', '#111827'], pattern: 'half',
      players: [
        P('Ricardo','KL',25,80), P('Frechaut','DEF',23,76), P('Pedro Emanuel','DEF',26,77),
        P('Paulo Turra','DEF',27,76), P('Erivan','DEF',26,75), P('Petit','OS',24,79),
        P('Rui Óscar','OS',25,75), P('Martelinho','OS',26,76), P('Duda','OS',21,76),
        P('Silva','FV',25,77), P('Serginho','FV',26,76), P('Sánchez','OS',27,77),
        P('William','KL',28,71), P('Ávalos','DEF',23,73), P('Glauber','DEF',24,72),
        P('Alexandre Goulart','FV',25,74), P('Bosingwa','OS',19,72), P('Marcio Santos','DEF',32,75)
      ]
    },
    {
      id: 'EU_AJAX', short: 'AJX', name: 'Ajax', countryId: 'NED', reputation: 84, budget: 18,
      kit1: ['#ffffff', '#dc2626'], kit2: ['#1e3a8a', '#ffffff'], pattern: 'half',
      players: [
        P('Fred Grim','KL',36,78), P('Hatem Trabelsi','DEF',24,80), P('Cristian Chivu','DEF',20,83),
        P('Petri Pasanen','DEF',20,78), P('Maxwell','DEF',20,78), P('Tomáš Galásek','OS',28,80),
        P('Rafael van der Vaart','OS',18,82), P('Wesley Sneijder','OS',17,74), P('Steven Pienaar','OS',19,76),
        P('Zlatan Ibrahimović','FV',19,81), P('Mido','FV',18,79), P('Shota Arveladze','FV',28,80),
        P('Joey Didulica','KL',23,75), P('John Heitinga','DEF',17,74), P('Andy van der Meyde','OS',21,79),
        P('Nikos Machlas','FV',28,78), P('Wamberto','FV',26,77), P('Richard Witschge','OS',31,76)
      ]
    },
    {
      id: 'EU_FEYENOORD', short: 'FEY', name: 'Feyenoord', countryId: 'NED', reputation: 81, budget: 12,
      kit1: ['#dc2626', '#ffffff'], kit2: ['#111827', '#eab308'], pattern: 'half',
      players: [
        P('Edwin Zoetebier','KL',31,78), P('Christian Gyan','DEF',22,76), P('Kees van Wonderen','DEF',32,78),
        P('Patrick Paauwe','DEF',25,79), P('Tomasz Rząsa','DEF',28,77), P('Paul Bosvelt','OS',31,80),
        P('Shinji Ono','OS',21,81), P('Brett Emerton','OS',22,80), P('Bonaventure Kalou','OS',23,79),
        P('Pierre van Hooijdonk','FV',31,84), P('Jon Dahl Tomasson','FV',25,82), P('Robin van Persie','FV',18,76),
        P('Henk Timmer','KL',29,75), P('Ferry de Haan','DEF',29,74), P('Igor Korneev','OS',33,75),
        P('Johan Elmander','FV',20,75), P('Leonardo','OS',18,74), P('Glenn Loovens','DEF',17,71)
      ]
    },
    {
      id: 'EU_PSV', short: 'PSV', name: 'PSV Eindhoven', countryId: 'NED', reputation: 82, budget: 14,
      kit1: ['#dc2626', '#ffffff'], kit2: ['#1e293b', '#facc15'], pattern: 'stripe',
      players: [
        P('Ronald Waterreus','KL',31,80), P('Kasper Bøgelund','DEF',20,76), P('Kevin Hofland','DEF',22,80),
        P('André Ooijer','DEF',27,79), P('Jan Heintze','DEF',38,77), P('Mark van Bommel','OS',24,84),
        P('Johann Vogel','OS',24,79), P('John de Jong','OS',24,77), P('Dennis Rommedahl','OS',23,79),
        P('Mateja Kežman','FV',22,83), P('Jan Vennegoor of Hesselink','FV',22,79), P('Arnold Bruggink','FV',24,78),
        P('Patrick Lodewijks','KL',34,74), P('Wilfred Bouma','DEF',23,78), P('Theo Lucius','OS',24,75),
        P('Adil Ramzi','OS',24,76), P('Arjen Robben','OS',17,75), P('Ernest Faber','DEF',30,75)
      ]
    },
    {
      id: 'EU_CELTIC', short: 'CEL', name: 'Celtic', countryId: 'SCO', reputation: 79, budget: 12,
      kit1: ['#16a34a', '#ffffff'], kit2: ['#eab308', '#111827'], pattern: 'hoop',
      players: [
        P('Rab Douglas','KL',29,77), P('Didier Agathe','DEF',26,77), P('Johan Mjällby','DEF',30,79),
        P('Baldé Bobo','DEF',25,78), P('Joos Valgaeren','DEF',25,78), P('Neil Lennon','OS',30,79),
        P('Paul Lambert','OS',32,79), P('Stiliyan Petrov','OS',22,80), P('Alan Thompson','OS',27,78),
        P('Henrik Larsson','FV',29,86), P('Chris Sutton','FV',28,81), P('John Hartson','FV',26,79),
        P('Jonathan Gould','KL',33,74), P('Tom Boyd','DEF',35,75), P('Jackie McNamara','DEF',27,76),
        P('Ľubomír Moravčík','OS',36,78), P('Momo Sylla','OS',24,74), P('Shaun Maloney','FV',18,72)
      ]
    },
    {
      id: 'EU_RANGERS', short: 'RAN', name: 'Rangers', countryId: 'SCO', reputation: 79, budget: 12,
      kit1: ['#1d4ed8', '#ffffff'], kit2: ['#dc2626', '#ffffff'], pattern: 'plain',
      players: [
        P('Stefan Klos','KL',30,82), P('Fernando Ricksen','DEF',25,78), P('Lorenzo Amoruso','DEF',30,80),
        P('Craig Moore','DEF',25,78), P('Arthur Numan','DEF',31,79), P('Barry Ferguson','OS',23,82),
        P('Ronald de Boer','OS',31,81), P('Andrei Kanchelskis','OS',32,77), P('Claudio Reyna','OS',28,79),
        P('Tore André Flo','FV',28,80), P('Claudio Caniggia','FV',34,79), P('Shota Arveladze','FV',28,80),
        P('Allan McGregor','KL',19,71), P('Bert Konterman','DEF',30,76), P('Mikel Arteta','OS',19,76),
        P('Neil McCann','OS',27,76), P('Billy Dodds','FV',32,76), P('Peter Løvenkrands','FV',21,76)
      ]
    },
    {
      id: 'EU_ANDERLECHT', short: 'AND', name: 'Anderlecht', countryId: 'BEL', reputation: 77, budget: 9,
      kit1: ['#6d28d9', '#ffffff'], kit2: ['#ffffff', '#6d28d9'], pattern: 'plain',
      players: [
        P('Filip De Wilde','KL',37,77), P('Bertrand Crasson','DEF',29,76), P('Glen De Boeck','DEF',30,78),
        P('Aleksandar Ilić','DEF',32,75), P('Olivier Deschacht','DEF',20,74), P('Yves Vanderhaeghe','OS',31,78),
        P('Walter Baseggio','OS',23,79), P('Bart Goor','OS',28,79), P('Alin Stoica','OS',21,77),
        P('Jan Koller','FV',28,82), P('Gilles De Bilde','FV',30,78), P('Aruna Dindane','FV',20,78),
        P('Zvonko Milojević','KL',30,74), P('Marc Hendrikx','OS',27,75), P('Besnik Hasi','OS',29,75),
        P('Nenad Jestrović','FV',25,77), P('Oleg Iachtchouk','FV',23,75), P('Vincent Kompany','DEF',15,70)
      ]
    },
    {
      id: 'EU_BRUGGE', short: 'BRU', name: 'Club Brugge', countryId: 'BEL', reputation: 76, budget: 8,
      kit1: ['#1d4ed8', '#111827'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
      players: [
        P('Dany Verlinden','KL',38,77), P('Birger Maertens','DEF',21,73), P('Philippe Clement','DEF',27,77),
        P('Marek Špilár','DEF',26,75), P('Peter Van Der Heyden','DEF',25,77), P('Timmy Simons','OS',24,79),
        P('Gaëtan Englebert','OS',25,77), P('Nastja Čeh','OS',23,78), P('Gert Verheyen','FV',30,79),
        P('Andrés Mendoza','FV',23,79), P('Rune Lange','FV',24,77), P('Sandy Martens','FV',28,76),
        P('Stijn Stijnen','KL',20,71), P('Olivier De Cock','DEF',26,75), P('Alin Stoica','OS',21,76),
        P('Josip Šimić','FV',24,75), P('Bengt Sæternes','FV',26,75), P('Ivan Gvozdenović','DEF',23,74)
      ]
    },
    {
      id: 'EU_DYNAMO', short: 'DYN', name: 'Dynamo Kyiv', countryId: 'UKR', reputation: 79, budget: 11,
      kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1d4ed8', '#ffffff'], pattern: 'diag',
      players: [
        P('Oleksandr Shovkovskyi','KL',26,81), P('Andriy Nesmachnyi','DEF',22,77), P('Vladyslav Vashchuk','DEF',26,79),
        P('Oleksandr Holovko','DEF',29,78), P('Serhiy Fedorov','DEF',26,77), P('Andriy Husin','OS',28,79),
        P('Valyantsin Byalkevich','OS',28,81), P('Alyaksandr Khatskevich','OS',27,78), P('Tiberiu Ghioane','OS',20,76),
        P('Maksim Shatskikh','FV',23,80), P('Lucky Idahor','FV',21,76), P('Florin Cernat','OS',21,78),
        P('Vitaliy Reva','KL',26,76), P('Yuriy Dmytrulin','DEF',26,76), P('Goran Gavrančić','DEF',23,78),
        P('Oleksandr Melashchenko','FV',22,76), P('Georgi Peev','OS',22,77), P('Diogo Rincón','OS',21,76)
      ]
    },
    {
      id: 'EU_SHAKHTAR', short: 'SHK', name: 'Shakhtar Donetsk', countryId: 'UKR', reputation: 77, budget: 14,
      kit1: ['#ea580c', '#111827'], kit2: ['#ffffff', '#ea580c'], pattern: 'stripe',
      players: [
        P('Yuriy Virt','KL',27,76), P('Dainius Gleveckas','DEF',24,75), P('Assane N\'Diaye','DEF',27,76),
        P('Mykhaylo Starostyak','DEF',27,76), P('Daniel Florea','DEF',25,76), P('Anatoliy Tymoshchuk','OS',22,80),
        P('Hennadiy Zubov','OS',23,78), P('Mariusz Lewandowski','OS',22,77), P('Alexei Bakharev','OS',24,76),
        P('Andriy Vorobey','FV',22,79), P('Julius Aghahowa','FV',19,79), P('Brandão','FV',21,77),
        P('Wojciech Kowalewski','KL',24,75), P('Serhiy Popov','DEF',30,75), P('Igor Duljaj','OS',21,76),
        P('Olexiy Belik','FV',20,76), P('Marian Aliuță','OS',23,76), P('Predrag Pažin','DEF',28,75)
      ]
    },
    {
      id: 'EU_OLYMPIACOS', short: 'OLY', name: 'Olympiacos', countryId: 'GRE', reputation: 78, budget: 10,
      kit1: ['#dc2626', '#ffffff'], kit2: ['#1e3a8a', '#ffffff'], pattern: 'stripe',
      players: [
        P('Dimitrios Eleftheropoulos','KL',25,79), P('Christos Patsatzoglou','DEF',22,77), P('Paraskevas Antzas','DEF',25,77),
        P('Stelios Venetidis','DEF',24,76), P('Grigoris Georgatos','DEF',28,80), P('Elias Zé','OS',25,79),
        P('Predrag Đorđević','OS',29,82), P('Stelios Giannakopoulos','OS',27,80), P('Christian Karembeu','OS',30,80),
        P('Giovanni','FV',29,83), P('Alexis Alexandris','FV',32,78), P('Lambros Choutos','FV',21,76),
        P('Angelos Georgiou','KL',26,73), P('Jorge Bermúdez','DEF',30,78), P('Ieroklis Stoltidis','OS',26,77),
        P('Andreas Niniadis','OS',30,76), P('Zizi Roberts','FV',22,75), P('Anastasios Pantos','DEF',25,74)
      ]
    },
    {
      id: 'EU_PANATHINAIKOS', short: 'PAO', name: 'Panathinaikos', countryId: 'GRE', reputation: 78, budget: 9,
      kit1: ['#15803d', '#ffffff'], kit2: ['#ffffff', '#15803d'], pattern: 'plain',
      players: [
        P('Antonis Nikopolidis','KL',30,81), P('Giourkas Seitaridis','DEF',20,78), P('René Henriksen','DEF',32,78),
        P('Giannis Goumas','DEF',26,78), P('Takis Fyssas','DEF',28,78), P('Angelos Basinas','OS',25,80),
        P('Giorgos Karagounis','OS',24,81), P('Paulo Sousa','OS',31,79), P('Joonas Kolkka','OS',26,77),
        P('Michalis Konstantinou','FV',23,80), P('Emmanuel Olisadebe','FV',22,80), P('Nikos Liberopoulos','FV',26,80),
        P('Kostas Chalkias','KL',27,75), P('Sotiris Kyrgiakos','DEF',22,77), P('Jan Michaelsen','OS',30,76),
        P('Goran Vlaović','FV',29,78), P('Daniel Šarić','DEF',29,75), P('Derek Boateng','OS',18,74)
      ]
    },
    {
      id: 'EU_SPARTA', short: 'SPA', name: 'Sparta Prague', countryId: 'CZE', reputation: 77, budget: 7,
      kit1: ['#991b1b', '#ffffff'], kit2: ['#facc15', '#991b1b'], pattern: 'plain',
      players: [
        P('Petr Čech','KL',19,82), P('Tomáš Hübschman','DEF',20,77), P('Jiří Novotný','DEF',31,77),
        P('Zdeněk Grygera','DEF',21,79), P('Vladimír Labant','DEF',27,77), P('Jiří Jarošík','OS',23,80),
        P('Lukáš Zelenka','OS',21,77), P('Martin Hašek','OS',31,77), P('Karel Poborský','OS',29,81),
        P('Libor Sionko','OS',24,78), P('Marek Kincl','FV',28,77), P('Vratislav Lokvenc','FV',27,79),
        P('Jaromír Blažek','KL',28,77), P('Radoslav Kováč','DEF',21,75), P('Michal Pospíšil','FV',22,74),
        P('Radek Mynář','OS',26,74), P('Jan Flachbart','DEF',23,74), P('Jun Tomáš','FV',18,74)
      ]
    },
    {
      id: 'EU_ROSENBORG', short: 'ROS', name: 'Rosenborg', countryId: 'NOR', reputation: 76, budget: 6,
      kit1: ['#ffffff', '#111827'], kit2: ['#111827', '#ffffff'], pattern: 'plain',
      players: [
        P('Árni Gautur Arason','KL',26,77), P('Christer Basma','DEF',29,76), P('Erik Hoftun','DEF',32,78),
        P('Ståle Stensaas','DEF',30,75), P('Bent Inge Johnsen','OS',29,75), P('Ørjan Berg','OS',33,78),
        P('Roar Strand','OS',31,79), P('Fredrik Winsnes','OS',25,76), P('Frode Johnsen','FV',27,79),
        P('Harald Brattbakk','FV',30,78), P('Jan Derek Sørensen','OS',29,76), P('Azar Karadas','FV',20,76),
        P('Espen Johnsen','KL',21,73), P('Vidar Riseth','DEF',29,76), P('Dagfinn Enerly','OS',28,75),
        P('Christer George','FV',22,74), P('Morten Knutsen','OS',23,73), P('Torjus Hansén','DEF',27,73)
      ]
    },
    {
      id: 'EU_BASEL', short: 'BAS', name: 'FC Basel', countryId: 'SUI', reputation: 75, budget: 8,
      kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#dc2626'], pattern: 'half',
      players: [
        P('Pascal Zuberbühler','KL',30,77), P('Philipp Degen','DEF',18,73), P('Murat Yakin','DEF',26,80),
        P('Marco Zwyssig','DEF',29,75), P('Atouba Thimothée','DEF',19,75), P('Benjamin Huggel','OS',24,76),
        P('Mario Cantaluppi','OS',27,76), P('Hakan Yakin','OS',24,81), P('Scott Chipperfield','OS',25,77),
        P('Christian Giménez','FV',26,79), P('Julio Hernán Rossi','FV',24,78), P('Hervé Tum','FV',22,76),
        P('Ivan Ergic','OS',20,77), P('Bernt Haas','DEF',23,76), P('Alexandre Quennoz','DEF',22,73),
        P('Sébastien Barberis','OS',29,73), P('George Koumantarakis','FV',27,74), P('Eric Rapo','KL',29,71)
      ]
    },
    {
      id: 'EU_AEK', short: 'AEK', name: 'AEK Athens', countryId: 'GRE', reputation: 76, budget: 7,
      kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'stripe',
      players: [
        P('Dionisis Chiotis','KL',24,76), P('Michalis Kasapis','DEF',30,77), P('Carlos Gamarra','DEF',30,82),
        P('Traianos Dellas','DEF',25,79), P('Nikos Kostenoglou','DEF',30,75), P('Theodoros Zagorakis','OS',29,80),
        P('Vasilios Tsiartas','OS',28,82), P('Vasilios Lakis','OS',25,78), P('Zikos Akis','OS',27,78),
        P('Demis Nikolaidis','FV',27,82), P('Sotiris Konstantinidis','FV',24,75), P('Ilie Iordache','OS',24,74),
        P('Elias Atmatsidis','KL',32,75), P('Nikos Georgeas','DEF',24,74), P('Rodrigo Ferrugem','OS',21,74),
        P('Kostas Katsouranis','OS',22,76), P('Fernando Navas','OS',24,75), P('Marinos Ouzounidis','DEF',32,74)
      ]
    },
    {
      id: 'EU_WISLA', short: 'WIS', name: 'Wisła Kraków', countryId: 'POL', reputation: 74, budget: 5,
      kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
      players: [
        P('Artur Sarnat','KL',31,74), P('Marcin Baszczyński','DEF',24,76), P('Arkadiusz Głowacki','DEF',22,77),
        P('Bogdan Zając','DEF',28,74), P('Maciej Stolarczyk','DEF',29,75), P('Kamil Kosowski','OS',24,79),
        P('Mirosław Szymkowiak','OS',24,78), P('Kazimierz Moskal','OS',34,74), P('Grzegorz Pater','OS',27,74),
        P('Maciej Żurawski','FV',25,80), P('Tomasz Frankowski','FV',27,79), P('Daniel Dubicki','FV',26,74),
        P('Angelo Hugues','KL',28,73), P('Mariusz Jop','DEF',23,74), P('Mauro Cantoro','OS',25,76),
        P('Radosław Kałużny','OS',27,77), P('Paweł Brożek','FV',18,73), P('Łukasz Nawotczyński','DEF',19,71)
      ]
    },
    {
      id: 'EU_BRONDBY', short: 'BRO', name: 'Brøndby IF', countryId: 'DEN', reputation: 74, budget: 5,
      kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
      players: [
        P('Mogens Krogh','KL',37,75), P('Dan Anton Johansen','DEF',22,74), P('Per Nielsen','DEF',27,76),
        P('Auri Skarbalius','DEF',28,74), P('Søren Colding','DEF',29,76), P('Kim Daugaard','OS',27,75),
        P('Morten Wieghorst','OS',30,76), P('Martin Retov','OS',21,74), P('Peter Madsen','FV',23,78),
        P('Ruben Bagger','FV',29,76), P('Mattias Jonson','FV',27,78), P('Mads Jørgensen','OS',22,76),
        P('Casper Ankergren','KL',21,72), P('Krister Nordin','OS',33,74), P('Mikkel Jensen','OS',24,73),
        P('Thomas Lindrup','OS',25,73), P('Kaspar Dalgas','FV',25,75), P('Rafal Niżnik','OS',27,73)
      ]
    }
  ]);
})(window.FGM);