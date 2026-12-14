(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

  FGM.Registry.registerCountry({
    id: 'RUS', name: { tr: 'Rusya', en: 'Russia' },
    isEuropean: true, uefaRank: 9, clSpots: 2, uefaSpots: 3
  });

  FGM.Registry.registerLeague({
    id: 'RUS_1', countryId: 'RUS', tier: 1,
    name: { tr: 'Rusya Premier Ligi', en: 'Russian Premier League' },
    reputation: 73, relegationCount: 2,
    clubs: [
      {
        id: 'RUS_LOK', short: 'LOK', name: 'Lokomotiv Moscow', stadium: 'Lokomotiv Stadium',
        reputation: 78, budget: 12, kit1: ['#16a34a', '#dc2626'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Sergey Ovchinnikov','KL',30,80), P('Ruslan Nigmatullin','KL',26,78), P('Vadim Evseev','DEF',25,74),
          P('Sergei Ignashevich','DEF',22,77), P('Jacob Lekgetho','DEF',27,73), P('Gennadiy Nizhegorodov','DEF',24,73),
          P('Dmitri Sennikov','DEF',25,73), P('Oleg Pashinin','DEF',26,71), P('Dmitri Loskov','OS',27,82),
          P('Vladimir Maminov','OS',26,75), P('Marat Izmailov','OS',18,78), P('James Obiorah','OS',23,74),
          P('Albert Sarkisyan','OS',26,70), P('Narvik Sirkhayev','OS',27,72), P('Maksim Buznikin','FV',24,74),
          P('Ruslan Pimenov','FV',19,74), P('Baba Adamu','FV',21,67), P('Bennett Mnguni','OS',25,68)
        ]
      },
      {
        id: 'RUS_CSK', short: 'CSK', name: 'CSKA Moscow', stadium: 'Dynamo Stadium',
        reputation: 77, budget: 14, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Veniamin Mandrykin','KL',20,73), P('Serhiy Perkhun','KL',23,71), P('Deividas Šemberas','DEF',23,74),
          P('Evgeni Varlamov','DEF',26,71), P('Oleg Kornaukhov','DEF',26,69), P('Vyacheslav Dayev','DEF',28,72),
          P('Andrei Solomatin','DEF',25,72), P('Aleksei Berezutski','DEF',19,69), P('Vasili Berezutski','DEF',19,68),
          P('Elvir Rahimić','OS',25,77), P('Sergei Semak','OS',25,80), P('Rolan Gusev','OS',23,78),
          P('Juris Laizāns','OS',22,73), P('Igor Yanovsky','OS',27,74), P('Denis Popov','FV',22,72),
          P('Spartak Gogniyev','FV',20,70), P('Dmitri Kirichenko','FV',24,76), P('Igor Akinfeev','KL',15,63)
        ]
      },
      {
        id: 'RUS_SPA', short: 'SPM', name: 'Spartak Moscow', stadium: 'Luzhniki',
        reputation: 79, budget: 11, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'hoop',
        players: [
          P('Aleksandr Filimonov','KL',27,76), P('Maksim Levitsky','KL',28,71), P('Yuri Kovtun','DEF',31,74),
          P('Igor Mitreski','DEF',22,72), P('Dmytro Parfyonov','DEF',26,74), P('Jerry-Christian Tchuissé','DEF',26,71),
          P('Aleksandr Ananko','DEF',27,69), P('Eduard Mor','DEF',23,67), P('Yegor Titov','OS',25,82),
          P('Viktor Bulatov','OS',29,74), P('Maksym Kalynychenko','OS',22,74), P('Vasili Baranov','OS',28,72),
          P('Aleksandr Pavlenko','OS',16,64), P('Dmitri Sychev','FV',17,75), P('Vladimir Beschastnykh','FV',27,78),
          P('Luis Robson','FV',26,75), P('Aleksandr Shirko','FV',24,72), P('Danis','FV',20,66)
        ]
      },
      {
        id: 'RUS_TOR', short: 'TOR', name: 'Torpedo Moscow', stadium: 'Luzhniki',
        reputation: 70, budget: 6, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Valeri Vorobyov','KL',31,71), P('Dmitri Borodin','KL',23,65), P('Igor Cherevchenko','DEF',27,68),
          P('Marat Makhmutov','DEF',26,67), P('Andrei Malay','DEF',28,67), P('Yuri Drozdov','DEF',29,69),
          P('Vladimir Leonchenko','OS',29,71), P('Igor Semshov','OS',23,75), P('Konstantin Zyryanov','OS',23,72),
          P('Sergei Kormiltsev','OS',27,69), P('Arsen Akayev','OS',30,65), P('Aleksandr Shirko','FV',24,71),
          P('Dmitri Vyazmikin','FV',28,72), P('Vitaliy Volkov','OS',20,64), P('Aleksandr Lukhvich','DEF',31,67),
          P('Maksim Aristarkhov','FV',21,65), P('Andrei Gashkin','OS',30,67), P('Sergey Budylin','OS',21,64)
        ]
      },
      {
        id: 'RUS_ZEN', short: 'ZEN', name: 'Zenit St. Petersburg', stadium: 'Petrovsky',
        reputation: 72, budget: 9, kit1: ['#38bdf8', '#ffffff'], kit2: ['#ffffff', '#38bdf8'], pattern: 'plain',
        players: [
          P('Vyacheslav Malafeev','KL',22,74), P('Dmitri Borodin','KL',23,66), P('Aleksei Igonin','DEF',25,70),
          P('Konstantin Lepyokhin','DEF',25,70), P('Aleksei Katulsky','DEF',24,67), P('Sargis Hovsepyan','DEF',28,71),
          P('Valeri Tsvetkov','DEF',23,67), P('Vladimir Bystrov','OS',17,67), P('Aleksandr Spivak','OS',26,72),
          P('Aleksandr Gorshkov','OS',31,72), P('Igor Denisov','OS',17,66), P('Andrey Arshavin','OS',20,76),
          P('Denis Ugarov','OS',25,67), P('Barys Haravoy','OS',27,67), P('Aleksandr Kerzhakov','FV',18,76),
          P('Gennadiy Popovich','FV',28,71), P('Maksim Astafyev','FV',18,64), P('Sergei Osipov','OS',23,67)
        ]
      },
      {
        id: 'RUS_KRY', short: 'KRY', name: 'Krylia Sovetov Samara', stadium: 'Metallurg',
        reputation: 69, budget: 6.5, kit1: ['#38bdf8', '#1d4ed8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Aleksandr Lavrentsov','KL',28,70), P('Aleksei Polyakov','KL',27,65), P('Olexandr Oreshnikov','DEF',28,65),
          P('Rafael Schmitz','DEF',20,66), P('Patrick Ovie','DEF',23,68), P('Aleksandr Anyukov','DEF',18,67),
          P('Sergey Ignashevich','DEF',22,71), P('Andrei Karyaka','OS',23,76), P('Andrei Tikhonov','OS',30,77),
          P('Denis Kovba','OS',22,68), P('Anton Bober','OS',18,66), P('Mirjalol Qosimov','OS',30,72),
          P('Oumar Dieng','DEF',28,67), P('Robertas Poškus','FV',22,70), P('Ângelo','FV',26,68),
          P('Sergei Vinogradov','FV',19,66), P('Leandro Samarone','OS',30,66), P('Karen Dokhoyan','DEF',24,66)
        ]
      },
      {
        id: 'RUS_SAT', short: 'SAT', name: 'Saturn Ramenskoye', stadium: 'Saturn',
        reputation: 67, budget: 6, kit1: ['#111827', '#1d4ed8'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Valeri Chizhov','KL',26,70), P('Aleksei Zuyev','KL',20,63), P('Andrian Sosnovschi','DEF',24,66),
          P('Viktor Bukiyevskiy','DEF',22,63), P('Eduard Mor','DEF',23,66), P('Rolan Gusev','OS',23,71),
          P('Aleksei Medvedev','FV',24,68), P('Sergei Rogaciov','FV',24,72), P('Andrei Movsesyan','FV',25,69),
          P('Samir Muratović','OS',25,68), P('Valery Kechinov','OS',27,69), P('Pyotr Bystrov','OS',22,66),
          P('Prince Amoako','OS',27,66), P('Roman Shirokov','OS',20,62), P('Radu Rebeja','OS',28,69),
          P('Mikhail Solovyov','DEF',27,65), P('Andrei Afanasyev','DEF',37,63), P('Vladislav Ternavski','DEF',32,65)
        ]
      },
      {
        id: 'RUS_DYN', short: 'DYN', name: 'Dynamo Moscow', stadium: 'Dynamo Stadium',
        reputation: 70, budget: 7.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Roman Berezovsky','KL',27,72), P('Dmitri Kramarenko','KL',26,65), P('Aleksandr Tochilin','DEF',27,69),
          P('Deividas Česnauskis','OS',20,69), P('Yuri Kovtun','DEF',31,71), P('Radoslav Batak','DEF',24,67),
          P('Vitali Grishin','OS',20,65), P('Maksim Romaschenko','OS',25,73), P('Rolan Gusev','OS',23,74),
          P('Olexandr Hrytsay','OS',24,66), P('Pyotr Bystrov','OS',22,66), P('Ognjen Koroman','OS',22,70),
          P('Anton Khazov','FV',22,70), P('Spartak Gogniyev','FV',20,66), P('Vitali Bulyga','FV',21,66),
          P('Erik Korchagin','FV',22,66), P('Andrei Dyatel','OS',21,65), P('Denis Kolodin','DEF',19,65)
        ]
      },
      {
        id: 'RUS_ROT', short: 'ROT', name: 'Rotor Volgograd', stadium: 'Central Stadium',
        reputation: 65, budget: 4, kit1: ['#1d4ed8', '#38bdf8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Andrei Chichkin','KL',23,67), P('Sergei Pareiko','KL',24,64), P('Nikolai Olenikov','DEF',26,65),
          P('Roman Romanov','DEF',20,60), P('Albert Borzenkov','DEF',28,64), P('Pavel Mogilevskiy','DEF',21,62),
          P('Evgeni Aldonin','OS',21,70), P('Valeri Yesipov','OS',29,73), P('Oleg Trifonov','OS',20,64),
          P('Vladimir Smirnov','OS',24,64), P('Mikhail Mysin','OS',22,65), P('Maksim Tishchenko','OS',26,64),
          P('Roman Pavlyuchenko','FV',19,70), P('Denis Zubko','FV',26,66), P('Oleg Veretennikov','OS',31,71),
          P('Mikhail Zelenov','FV',24,62), P('Aleksei Gerasimenko','FV',30,64), P('Vitali Abramov','OS',27,62)
        ]
      },
      {
        id: 'RUS_ROS', short: 'RSM', name: 'Rostselmash', stadium: 'Olimp-2',
        reputation: 64, budget: 4, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Ilya Bliznyuk','KL',28,67), P('Vladimir Savchenko','KL',28,62), P('Sergei Dadu','FV',20,62),
          P('Mikhail Kupriyanov','DEF',28,64), P('Nikolai Shirshov','DEF',27,66), P('Miloš Kruščić','DEF',24,65),
          P('Matthew Booth','DEF',24,65), P('Sergei Kolotovkin','DEF',35,61), P('Andrei Akopyants','OS',24,68),
          P('Mikhail Osinov','OS',25,69), P('Yuri Matveyev','FV',34,65), P('Aleksandr Maslov','FV',31,66),
          P('Roman Adamov','FV',19,64), P('Essau Kanyenda','FV',18,64), P('Gift Kampamba','OS',22,63),
          P('Rowan Hendricks','OS',21,61), P('Dmitri Kirichenko','FV',24,71), P('Andrei Koblikov','OS',24,61)
        ]
      },
      {
        id: 'RUS_ALA', short: 'ALA', name: 'Alania Vladikavkaz', stadium: 'Spartak Stadium',
        reputation: 65, budget: 4.5, kit1: ['#dc2626', '#facc15'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Dmitri Khomich','KL',16,59), P('Veniamin Mandrykin','KL',20,68), P('Igor Tarnovsky','DEF',25,62),
          P('Alan Kusov','OS',20,64), P('Artur Pagayev','DEF',29,65), P('Oleg Korniyenko','DEF',28,64),
          P('Georgi Bazaev','OS',22,66), P('Bakhva Tedeyev','OS',31,67), P('Igor Yanovsky','OS',27,68),
          P('Tarlan Akhmedov','DEF',29,63), P('Paulo Emílio','OS',29,65), P('Robert Bittencourt','OS',24,63),
          P('Georgi Demetradze','FV',24,72), P('Valery Gorokhov','FV',23,61), P('Tamerlan Sikoyev','FV',25,63),
          P('Vitali Chochiyev','OS',21,61), P('Mikheil Ashvetia','FV',23,67), P('Yuri Drozdov','DEF',29,63)
        ]
      },
      {
        id: 'RUS_ANZ', short: 'ANZ', name: 'Anzhi Makhachkala', stadium: 'Dynamo Makhachkala',
        reputation: 63, budget: 4, kit1: ['#16a34a', '#facc15'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Sergey Armishev','KL',25,66), P('Aleksandr Zhidkov','KL',36,61), P('Michel Pensée','DEF',28,65),
          P('Sergey Yaskovich','DEF',29,64), P('Nebojša Stojković','DEF',27,63), P('Andrei Gordeyev','DEF',26,61),
          P('Narvik Sirkhayev','OS',27,69), P('Ruslan Agalarov','OS',27,67), P('Murad Ramazanov','OS',22,63),
          P('Elshan Gambarov','OS',27,61), P('Arsen Akayev','OS',30,62), P('Gadzhi Bamatov','FV',19,59),
          P('Predrag Ranđelović','FV',24,69), P('Budun Budunov','FV',25,67), P('Magomed Adiev','FV',24,63),
          P('Valeri Alekseyev','OS',22,61), P('Dzhambulat Khubiyev','DEF',24,59), P('Eduard Tsymbalar','OS',25,61)
        ]
      },
      {
        id: 'RUS_SOK', short: 'SOK', name: 'Sokol Saratov', stadium: 'Lokomotiv Saratov',
        reputation: 63, budget: 3.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Andrei Smetanin','KL',32,66), P('Platon Zakharchuk','KL',28,62), P('Dmitri Bugakov','DEF',22,61),
          P('Oleg Musin','DEF',26,63), P('Aleksandr Chernyshov','DEF',25,61), P('Dmitri Khlestov','DEF',30,68),
          P('Ruslan Baltiev','OS',22,66), P('Vitali Samoylov','OS',26,63), P('Oleg Veretennikov','OS',31,70),
          P('Yuri Bavykin','OS',28,63), P('Gennadi Bliznyuk','FV',21,64), P('Andrei Fedkov','FV',30,72),
          P('Leonid Markevich','FV',28,63), P('Mikhail Nikitin','FV',29,63), P('Aleksandr Zhidkov','OS',24,61),
          P('Vladimir Fedotov','DEF',34,60), P('Vadim Garin','DEF',21,59), P('Sergei Orlov','OS',24,59)
        ]
      },
      {
        id: 'RUS_SHN', short: 'SHN', name: 'Shinnik Yaroslavl', stadium: 'Shinnik',
        reputation: 62, budget: 3.5, kit1: ['#111827', '#1d4ed8'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Evgeni Kornyukhin','KL',34,66), P('Igor Khomutov','KL',24,60), P('Valeri Kechinov','OS',27,67),
          P('Sergei Grishin','OS',27,67), P('Aleksei Bykov','DEF',23,61), P('Rahmatullo Fuzaylov','DEF',24,62),
          P('Dmitri Vasilyev','DEF',24,62), P('Renat Dubinskiy','DEF',22,62), P('Vladimir Skokov','OS',29,64),
          P('Denis Klyuyev','OS',27,64), P('Aleksei Vereshchak','OS',25,62), P('Artyom Yenin','OS',25,62),
          P('Viktor Berko','FV',22,64), P('Aleksei Bychkov','FV',28,64), P('Aleksandr Kulchy','OS',27,68),
          P('Dmytro Khomukha','OS',32,67), P('Andrei Zhirov','DEF',30,60), P('Oleg Kornaukhov','DEF',26,62)
        ]
      },
      {
        id: 'RUS_TZL', short: 'TZL', name: 'Torpedo-ZIL Moscow', stadium: 'Eduard Streltsov',
        reputation: 61, budget: 3.5, kit1: ['#16a34a', '#ffffff'], kit2: ['#111827', '#16a34a'], pattern: 'plain',
        players: [
          P('Aleksandr Pomazun','KL',29,65), P('Sergei Kozko','KL',26,63), P('Andrei Novosadov','KL',29,60),
          P('Vadim Garanin','DEF',30,59), P('Mikhail Sinev','DEF',29,62), P('Vasili Berezutski','DEF',19,63),
          P('Aleksei Berezutski','DEF',19,63), P('Sergei Shustikov','OS',30,66), P('Andrei Konovalov','OS',27,64),
          P('Maksim Beletskiy','OS',21,62), P('Dmitri Smirnov','OS',20,62), P('Sergei Kulichenko','OS',23,60),
          P('Aleksandr Borodkin','DEF',29,62), P('Evgeni Durnev','FV',29,64), P('Mikheil Kavelashvili','FV',30,68),
          P('Valeri Klimov','FV',27,64), P('Oleg Piskunov','FV',25,60), P('Igor Piyuk','FV',19,62)
        ]
      },
      {
        id: 'RUS_URA', short: 'URA', name: 'Uralan Elista', stadium: 'Uralan',
        reputation: 61, budget: 3.8, kit1: ['#1d4ed8', '#facc15'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Aleksandr Filimonov','KL',27,69), P('Yuri Okroshidze','KL',31,63), P('Dmitri Semyonov','DEF',24,60),
          P('Akhrik Tsveiba','DEF',34,64), P('Oleg Kuzmin','DEF',20,62), P('Gennadi Nizhegorodov','DEF',24,64),
          P('Denis Kolodin','DEF',19,62), P('Aleksei Smertin','OS',26,68), P('Yuri Aksyonov','OS',28,62),
          P('Zourab Tsiklauri','FV',26,66), P('Arsen Avakov','FV',30,64), P('Semion Semenenko','DEF',20,60),
          P('Dmitri Vyazmikin','FV',28,66), P('Ruslan Adzhindzhal','OS',27,66), P('Beslan Adzhindzhal','OS',27,64),
          P('Aleksandr Ovsyannikov','OS',27,60), P('Igor Kazakov','OS',25,60), P('Garri Chichikashvili','FV',24,62)
        ]
      }
    ]
  });
})(window.FGM);