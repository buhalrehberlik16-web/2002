(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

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
          P('Ruslan Nigmatullin','KL',26,89,89,0,1199916,0,87,77),P('Platon Zakharchuk','KL',28,75,77,0,728315,0,77,68),P('Igor Chugainov','DEF',31,78,80,0,707906,0,85,71),P('Igor Tcherevchenko','DEF',26,75,78,0,553159,0,76,56),P('Gennady Nizhegorodov','DEF',24,75,75,0,830376,0,81,53),P('Oleg Pashinin','DEF',26,70,72,0,338143,0,67,51),P('Vladimir Kakashvili','DEF',20,61,75,0,134431,0,59,37),P('Ivan Telyatnikov','DEF',20,58,74,0,48566,0,47,36),P('Yury Drozdov','OS',29,78,80,0,759671,0,83,70),P('Dmitry Los\'kov','OS',27,78,83,0,1106442,0,80,64),P('Milan Obradovic','OS',23,78,83,0,1048143,0,77,71),P('Vadim Yevseev','OS',25,76,83,0,806725,0,77,52),P('Marat Izmailov','OS',18,76,76,0,985522,0,81,64),P('Jacob Lekgetho','OS',27,75,79,0,650740,0,75,64),P('Nemanja Vucicevic','FV',21,76,80,0,802897,0,74,60),P('Maxim Buznikin','FV',24,76,76,0,1145632,0,78,72),P('Zaza Djanashia','FV',25,75,79,0,1181184,0,81,72),P('James Obiorah','FV',22,74,78,0,984196,0,77,53)
        ]
      },
      {
        id: 'RUS_CSK', short: 'CSK', name: 'CSKA Moscow', stadium: 'Dynamo Stadium',
        reputation: 77, budget: 14, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Andrey Novosadov','KL',29,76,78,0,504712,0,77,52),P('Veniamin Mandrykin','KL',19,76,76,0,283257,0,77,72),P('Valery Min\'ko','DEF',29,74,77,0,375861,0,72,51),P('Maxim Bokov','DEF',27,73,78,0,413765,0,76,71),P('Rustem Bulatov','DEF',27,72,75,0,312454,0,73,61),P('Davronjan Faiziev','DEF',25,72,76,0,417455,0,72,73),P('Denis Yevsikov','DEF',20,71,75,0,223211,0,72,50),P('Alexandr Kovalev','DEF',19,55,55,0,28313,0,47,36),P('Igor Yanovskiy','OS',26,77,80,0,672622,0,78,77),P('Eugeny Varlamov','OS',25,77,82,0,528221,0,78,52),P('Oleg Kornaukhov','OS',26,76,76,0,535786,0,80,53),P('Stanislav Lysenko','OS',28,76,77,0,596877,0,77,64),P('Elver Rahimic','OS',25,76,79,0,485940,0,78,69),P('Juris Laizāns','OS',22,76,80,0,675737,0,77,74),P('Sergey Semak','FV',25,79,84,0,1331631,0,85,75),P('Spartak Gogniev','FV',20,76,76,0,596609,0,77,69),P('Predrag Randjelovic','FV',24,76,79,0,840011,0,76,71),P('Denis Popov','FV',22,76,76,0,928011,0,80,67)
        ]
      },
      {
        id: 'RUS_SPA', short: 'SPM', name: 'Spartak Moscow', stadium: 'Luzhniki',
        reputation: 79, budget: 11, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'hoop',
        players: [
          P('Maxim Levitskiy','KL',28,78,80,0,916680,0,79,70),P('Adnan Guso','KL',25,73,77,0,116741,0,75,62),P('Igor Mitreski','DEF',22,79,79,0,891747,0,77,72),P('Yury Kovtun','DEF',31,77,78,0,593418,0,80,74),P('Dmitry Ananko','DEF',27,76,78,0,533412,0,79,72),P('Mikhail Kupriyanov','DEF',28,74,77,0,411546,0,71,50),P('Kebe','DEF',22,73,80,0,458184,0,66,56),P('Anton Monakhov','DEF',19,66,77,0,283972,0,67,38),P('Yegor Titov','OS',25,83,89,0,2163121,0,82,84),P('Victor Bulatov','OS',29,79,80,0,1138303,0,80,78),P('Dmitry Parfenov','OS',26,79,85,0,897413,0,79,53),P('Eduard Tsikhmeystruck','OS',28,78,79,0,974069,0,77,70),P('Maxim Kalinichenko','OS',22,77,77,0,911877,0,79,69),P('Jerri Cristian Tchuisse','OS',26,76,78,0,802533,0,81,62),P('Vladimir Bestchastnykh','FV',27,78,81,0,1705634,0,83,79),P('Roman Vasilyuk','FV',22,77,83,0,1700903,0,71,67),P('Miroslav Romaschenko','FV',27,77,84,0,1014327,0,77,70),P('Artem Bezrodny','FV',22,76,81,0,1392919,0,77,75)
        ]
      },
      {
        id: 'RUS_TOR', short: 'TOR', name: 'Torpedo Moscow', stadium: 'Luzhniki',
        reputation: 70, budget: 6, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Roman Berezovskiy','KL',26,76,79,0,348764,0,81,79),P('Valery Vorobjov','KL',31,71,74,0,169263,0,70,59),P('Vyacheslav Daev','DEF',28,75,75,0,198639,0,79,48),P('Nikola Jolovic','DEF',22,75,79,1000,275006,0,78,63),P('Alexandr Lukhvich','DEF',31,74,74,0,138447,0,75,64),P('Alexey Bugaev','DEF',19,63,74,0,88221,0,64,37),P('Andrey Panferov','DEF',20,59,69,0,58601,0,62,37),P('Sergey Tsvetaev','DEF',18,51,69,0,25010,0,47,36),P('Dmitry Vyazmikin','OS',28,77,78,0,324149,0,77,64),P('Sergey Kormiltsev','OS',27,76,82,0,295338,0,75,53),P('Andrey Malay','OS',28,75,75,0,191938,0,77,53),P('Andrey Gashkin','OS',30,75,76,0,278091,0,75,66),P('Jovica Lakic','OS',26,74,77,600,219215,0,75,62),P('Igor Semshov','OS',23,74,80,0,347358,0,76,68),P('Alexandr Shirko','FV',24,76,76,0,415399,0,76,72),P('Vyacheslav Kamoltsev','FV',29,74,75,0,350603,0,76,52),P('Rimantas Zvingilas','FV',27,72,74,0,256544,0,70,61),P('Dmitry Skoblyakov','FV',21,72,76,0,222559,0,67,37)
        ]
      },
      {
        id: 'RUS_ZEN', short: 'ZEN', name: 'Zenit St. Petersburg', stadium: 'Petrovsky',
        reputation: 72, budget: 9, kit1: ['#38bdf8', '#ffffff'], kit2: ['#ffffff', '#38bdf8'], pattern: 'plain',
        players: [
          P('Vyacheslav Malafeev','KL',22,75,83,0,184604,0,77,64),P('Dmitry Borodin','KL',23,72,77,0,159394,0,75,51),P('Dmitry Davydov','DEF',26,74,77,0,214856,0,76,64),P('Igor Nedorezov','DEF',20,70,75,0,66013,0,60,59),P('Dmitry Vasiljev','DEF',18,52,66,0,24960,0,50,37),P('Alexandr Yevgrafov','DEF',17,50,68,0,24960,0,50,39),P('Valery Tsvetkov','OS',23,78,82,0,318950,0,77,63),P('Maxim Demenko','OS',25,76,79,0,430992,0,79,72),P('Alexey Igonin','OS',25,75,77,0,336208,0,78,62),P('Alexandr Gorshkov','OS',31,75,77,0,231083,0,76,58),P('Andrey Kobelev','OS',32,75,76,0,188713,0,72,61),P('Andrey Arshavin','OS',20,75,75,0,227357,0,73,55),P('Gennady Popovich','FV',28,75,75,0,343321,0,77,60),P('Alexandr Kerzhakov','FV',18,74,74,0,121376,0,61,37),P('Eugeny Tarasov','FV',22,74,78,0,252047,0,69,53),P('Maxim Astafjev','FV',18,71,71,0,169216,0,70,37),P('Sergey Osipov','OS',22,75,79,0,241551,0,78,67),P('Alexandr Spivak','OS',26,74,75,0,308990,0,74,66)
        ]
      },
      {
        id: 'RUS_KRY', short: 'KRY', name: 'Krylia Sovetov Samara', stadium: 'Metallurg',
        reputation: 69, budget: 6.5, kit1: ['#38bdf8', '#1d4ed8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Alexandr Lavrentsov','KL',29,77,77,0,242498,0,73,64),P('Alexey Polyakov','KL',27,67,70,0,337686,0,68,37),P('Karen Dokhoyan','DEF',24,75,77,0,270699,0,75,67),P('Alexandr Kiryukhin','DEF',26,71,75,0,249269,0,76,67),P('Artashes Bagdasarjan','DEF',17,56,59,0,19966,0,42,38),P('Alexandr Kondrashov','DEF',17,48,61,0,19966,0,41,39),P('Dmitry Polulekh','DEF',16,47,48,0,19966,0,43,38),P('Andrey Borisov','DEF',19,46,51,0,19966,0,42,39),P('Andrey Karyaka','OS',23,78,82,0,494674,0,79,62),P('Mirdjalol Kasymov','OS',30,76,83,0,392312,0,79,74),P('Andrey Konovalov','OS',26,74,74,0,300258,0,74,67),P('Vladimir Shuneiko','OS',27,74,78,0,189399,0,65,59),P('Eugeny Bushmanov','OS',29,73,78,0,224190,0,75,71),P('Alexandr Chaika','OS',25,73,81,0,395868,0,76,69),P('Andrey Tikhonov','FV',30,80,82,0,515225,0,80,77),P('Ângelo','FV',26,75,75,0,356808,0,74,52),P('Andrius Joksas','FV',21,70,76,0,213653,0,61,43),P('Ognien Lakic','FV',23,70,76,0,176471,0,61,52)
        ]
      },
      {
        id: 'RUS_SAT', short: 'SAT', name: 'Saturn Ramenskoye', stadium: 'Saturn',
        reputation: 67, budget: 6, kit1: ['#111827', '#1d4ed8'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Andrey Samorukov','KL',31,74,78,0,248100,0,77,73),P('Valery Chizhov','KL',26,70,70,0,120885,0,68,40),P('Adrian Sosnovskiy','DEF',24,74,75,0,287808,0,76,72),P('Vladimir Kuraev','DEF',32,69,74,0,103694,0,73,64),P('Andrey Sveshnikov','DEF',22,55,55,0,19976,0,55,40),P('Vladimir Popov','DEF',22,48,62,0,19976,0,44,36),P('Alexey Ilyushin','DEF',19,47,56,0,19976,0,44,39),P('Maxim Likhachev','DEF',18,46,53,0,19976,0,42,39),P('Eduard Mor','OS',23,75,80,0,240750,0,74,64),P('Radu Rebeja','OS',28,73,74,0,220281,0,73,68),P('Oleg Shishkin','OS',26,73,75,0,296698,0,78,63),P('Dmitry Lyapkin','OS',24,72,72,0,252130,0,70,40),P('Rolandas Dziaukstas','OS',23,72,73,0,219409,0,71,53),P('Eugeny Smertin','OS',32,71,76,0,169676,0,74,52),P('Samir Muratović','FV',25,77,82,0,400256,0,74,51),P('Valery Kechinov','FV',26,75,81,0,463797,0,78,75),P('Sergey Rogachev','FV',24,74,77,0,376557,0,75,69),P('Alexey Kutsenko','FV',28,71,71,0,180867,0,65,61)
        ]
      },
      {
        id: 'RUS_DYN', short: 'DYN', name: 'Dynamo Moscow', stadium: 'Dynamo Stadium',
        reputation: 70, budget: 7.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Dmitry Kramarenko','KL',26,75,78,0,463624,0,81,67),P('Vasily Khomutovskiy','KL',22,66,74,0,198279,0,69,39),P('Alexey Kozlov','DEF',25,72,75,0,315173,0,72,50),P('Mikhail Zharinov','DEF',26,72,72,0,238275,0,70,41),P('Alexandr Tochilin','DEF',27,71,75,0,436502,0,74,51),P('Darius Zutautas','DEF',22,71,76,0,420974,0,73,53),P('Kirill Novikov','DEF',20,69,76,0,200213,0,70,39),P('Andrey Bulatov','DEF',23,68,74,0,347379,0,73,39),P('Rolan Gusev','OS',23,79,87,0,1346255,0,86,78),P('Denis Kliouev','OS',27,74,78,0,512896,0,75,66),P('Deividas Šemberas','OS',22,73,76,0,547921,0,77,54),P('Petr Bystrov','OS',21,72,78,0,308043,0,72,40),P('Vitaly Grishin','OS',20,71,72,0,360617,0,76,64),P('Victor Voronkov','OS',26,68,70,0,281825,0,65,37),P('Dmitry Bulykin','FV',21,74,80,0,610102,0,73,74),P('Eugeny Kharlachev','FV',27,73,77,0,787127,0,79,71),P('Alexey Medvedev','FV',24,70,77,0,493179,0,69,58),P('Dmitry Podshivalov','FV',20,65,71,0,250742,0,62,40)
        ]
      },
      {
        id: 'RUS_ROT', short: 'ROT', name: 'Rotor Volgograd', stadium: 'Central Stadium',
        reputation: 65, budget: 4, kit1: ['#1d4ed8', '#38bdf8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Andrey Chichkin','KL',23,73,76,0,259541,0,75,64),P('Sergei Pareiko','KL',24,72,77,0,146645,0,72,56),P('Albert Borzenkov','DEF',28,72,76,0,230867,0,74,67),P('Nikolay Olenikov','DEF',26,70,71,0,135138,0,70,41),P('Roman Romanov','DEF',20,68,77,0,147615,0,71,39),P('Pavel Mogilevskiy','DEF',21,68,80,0,102152,0,66,59),P('Nikolay Samoilov','DEF',21,62,74,0,51040,0,56,38),P('Sergey Timofeev','DEF',20,56,59,0,23340,0,53,39),P('Vladimir Smirnov','OS',23,72,74,0,303186,0,77,51),P('Oleg Trifonov','OS',20,67,75,0,92715,0,62,38),P('Pavel Kotovenko','OS',22,67,72,0,171291,0,68,42),P('Maxim Tischenko','OS',26,66,74,0,263944,0,72,61),P('Eugeny Aldonin','OS',21,64,72,0,72038,0,59,38),P('Alexandr Gaidukov','OS',22,61,66,0,50417,0,59,39),P('Valery Yesipov','FV',29,78,79,0,381329,0,78,73),P('Denis Zubko','FV',26,72,76,0,376277,0,77,64),P('Roman Pavlyuchenko','FV',19,71,77,0,237718,0,70,37),P('Mikhail Mysin','FV',22,70,70,0,278448,0,68,55)
        ]
      },
      {
        id: 'RUS_ROS', short: 'RSM', name: 'Rostselmash', stadium: 'Olimp-2',
        reputation: 64, budget: 4, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Gennady Tumilovich','KL',29,78,83,0,294252,0,76,72),P('Ilya Bliznyuk','KL',27,70,71,0,136631,0,63,52),P('Otari Khizaneishvili','DEF',19,71,77,0,177397,0,69,53),P('Anton Rogochiy','DEF',19,69,69,0,68633,0,67,41),P('Alexandr Shmarko','DEF',35,68,73,0,37871,0,69,37),P('Alexandr Novikov','DEF',19,52,71,0,21660,0,44,39),P('Grigory Kenkishvili','DEF',21,50,72,0,21660,0,43,36),P('Yaroslav Pavlov','DEF',16,49,75,0,21660,0,48,38),P('Miloš Kruščić','OS',24,75,78,400,321564,0,75,62),P('Mikhail Osinov','OS',25,74,74,0,304565,0,76,62),P('Anatoly Bessmertny','OS',32,73,75,0,159680,0,74,50),P('Vladimir Mikitin','OS',31,72,76,0,285601,0,77,70),P('Andrey Akopyants','OS',23,71,75,0,257255,0,68,51),P('Sergey Datsenko','OS',23,71,72,0,157284,0,64,59),P('Dmitry Kirichenko','FV',24,75,79,0,387899,0,75,67),P('Roman Adamov','FV',19,71,78,0,204460,0,69,63),P('Baba Adamu','FV',21,68,68,0,335497,0,75,51),P('Arturas Fomenko','FV',24,68,74,0,347879,0,69,52)
        ]
      },
      {
        id: 'RUS_ALA', short: 'ALA', name: 'Alania Vladikavkaz', stadium: 'Spartak Stadium',
        reputation: 65, budget: 4.5, kit1: ['#dc2626', '#facc15'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Vladimir Gabulov','KL',17,70,73,0,115202,0,71,40),P('Pavel Bugalo','KL',26,70,73,0,228265,0,69,64),P('Nikolae Grigore','DEF',26,72,75,0,218129,0,77,52),P('Zurab Pophadze','DEF',29,70,71,0,146821,0,72,41),P('Vitaly Majevich','DEF',25,68,72,0,142116,0,67,51),P('Bosko Petrovic','DEF',26,68,72,0,90160,0,61,48),P('Alan Agaev','DEF',29,66,72,0,161065,0,73,51),P('Vitaly Chochiev','DEF',21,58,69,0,41522,0,58,37),P('Bakhva Tedeev','OS',31,72,79,0,255224,0,73,72),P('Ali Alchagirov','OS',35,72,72,0,41259,0,74,63),P('Arthur Pagaev','OS',29,71,80,0,185422,0,72,64),P('German Kutarba','OS',22,71,78,0,268561,0,72,64),P('Igor Tarlovskiy','OS',26,71,79,0,316631,0,77,67),P('Alan Kusov','OS',19,70,78,0,176639,0,73,41),P('Georgy Botsiev','FV',24,70,75,0,378366,0,76,52),P('Paulo Emílio','FV',29,70,71,0,236805,0,70,40),P('Anatoly Balaluev','FV',25,66,68,0,135425,0,61,39),P('Tamerlan Sikoev','FV',24,64,70,0,360169,0,72,51)
        ]
      },
      {
        id: 'RUS_ANZ', short: 'ANZ', name: 'Anzhi Makhachkala', stadium: 'Dynamo Makhachkala',
        reputation: 63, budget: 4, kit1: ['#16a34a', '#facc15'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Alexandr Zhidkov','KL',36,76,80,0,135378,0,78,51),P('Sergey Armishev','KL',25,72,74,0,148041,0,71,50),P('Pensée Billong','DEF',28,78,78,0,252225,0,78,71),P('Sergey Yaskovich','DEF',29,72,75,0,208488,0,76,51),P('Andrey Gordeev','DEF',26,72,72,0,147718,0,71,51),P('Nebojsha Stojkovic','DEF',27,71,74,0,197024,0,73,41),P('Ratko Nikolic','DEF',23,63,70,0,18280,0,41,37),P('Sergey Dmitriev','DEF',22,61,69,0,59232,0,60,39),P('Narvik Sirkhaev','OS',27,77,77,0,363308,0,73,71),P('Ruslan Agalarov','OS',27,74,75,0,257292,0,75,51),P('Denis Peremenin','OS',25,71,75,0,178845,0,64,51),P('Valery Likhobabenko','OS',25,71,72,0,289105,0,74,51),P('Anatoly Tebloev','OS',26,69,70,0,246858,0,72,42),P('Murad Ramazanov','OS',22,68,77,0,257059,0,70,64),P('Budun Budunov','FV',25,73,76,0,436319,0,77,68),P('Magomed Adiev','FV',23,71,75,0,430530,0,71,67),P('Ilya Tsymbalar','FV',32,64,84,0,135834,0,69,61),P('Gadji Bamatov','FV',19,62,72,0,87341,0,58,39)
        ]
      },
      {
        id: 'RUS_SOK', short: 'SOK', name: 'Sokol Saratov', stadium: 'Lokomotiv Saratov',
        reputation: 63, budget: 3.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Andrey Smetanin','KL',32,71,78,0,228366,0,78,72),P('Eugeny Plotnikov','KL',28,68,74,0,272643,0,76,63),P('Srdjan Pecelj','DEF',26,71,75,0,143397,0,64,39),P('Vyacheslav Tsarev','DEF',30,69,69,0,138844,0,74,51),P('Oleg Musin','DEF',26,67,70,0,135833,0,69,38),P('Dmitry Shirshakov','DEF',27,62,67,0,140488,0,75,52),P('Vadim Garin','DEF',21,62,76,0,67896,0,58,39),P('Denis Zabrodin','DEF',17,50,68,0,21626,0,49,37),P('Oleg Veretennikov','OS',31,74,83,0,290116,0,74,61),P('Yury Bavykin','OS',28,72,72,0,242405,0,72,40),P('Gennady Orbu','OS',30,72,76,0,142639,0,64,40),P('Vitaly Samoilov','OS',26,72,72,0,274909,0,72,64),P('Ruslan Baltiev','OS',22,72,75,0,209646,0,68,52),P('Alexey Kosolapov','OS',29,71,78,0,373565,0,69,78),P('Andrey Fed\'kov','FV',30,76,77,0,327298,0,75,72),P('Leonid Markevich','FV',27,71,73,0,202314,0,67,61),P('Sergey Yuminov','FV',31,70,72,0,168326,0,70,52),P('Mikhail Nikitin','FV',29,68,71,0,219383,0,69,39)
        ]
      },
      {
        id: 'RUS_SHN', short: 'SHN', name: 'Shinnik Yaroslavl', stadium: 'Shinnik',
        reputation: 62, budget: 3.5, kit1: ['#111827', '#1d4ed8'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Eugeny Kornyukhin','KL',34,71,76,0,145179,0,70,55),P('Alexandr Guteev','KL',34,62,72,0,78192,0,66,39),P('Rahmatullo Fuzailov','DEF',22,74,78,0,127900,0,68,59),P('Andrey Zhirov','DEF',30,71,71,0,138178,0,72,41),P('Marat Makhmutov','DEF',25,70,71,0,144941,0,68,46),P('Alexandr Lipko','DEF',25,67,72,0,223780,0,75,52),P('Sergey Grishin','OS',27,74,80,0,455175,0,73,67),P('Alexandr Grishin','OS',29,73,78,0,263682,0,74,51),P('Alexandr Kulchiy','OS',27,72,76,0,267137,0,74,68),P('Renat Dubinskiy','OS',22,71,78,0,222009,0,69,59),P('Dmitry Khomukha','OS',31,71,77,0,206386,0,76,70),P('Andrey Novgorodov','OS',32,70,74,0,174794,0,71,50),P('Alexey Bychkov','FV',28,69,70,0,288270,0,74,51),P('Alexey Vereschak','FV',25,67,75,0,235774,0,69,63),P('Igor Gavrilin','FV',29,67,69,0,143550,0,66,39),P('Andrey Bakalets','FV',29,63,63,0,87609,0,61,52),P('Victor Karpenko','OS',23,67,76,0,173401,0,66,38),P('Dmitry Vasiljev','OS',24,66,70,0,156184,0,65,39)
        ]
      },
      {
        id: 'RUS_TZL', short: 'TZL', name: 'Torpedo-ZIL Moscow', stadium: 'Eduard Streltsov',
        reputation: 61, budget: 3.5, kit1: ['#16a34a', '#ffffff'], kit2: ['#111827', '#16a34a'], pattern: 'plain',
        players: [
          P('Eugeny Panchenko','KL',26,62,62,0,0,0,40,37),P('Stanislav Rudenko','KL',38,61,71,0,0,0,48,52),P('Andrey Shkurin','DEF',29,62,70,0,0,0,38,37),P('Vyacheslav Timashov','DEF',25,62,62,0,0,0,41,37),P('Roman Studnev','DEF',23,61,66,0,0,0,40,37),P('Alexandr Lotkov','DEF',31,60,62,0,0,0,40,37),P('Alexey Strenadko','DEF',28,60,74,0,0,0,40,37),P('Odessoje Ajewole','DEF',18,59,72,0,0,0,40,37),P('Sergey Zhunenko','OS',31,63,70,0,0,0,50,57),P('Oleg Morozov','OS',35,63,72,0,0,0,45,37),P('Igor Makarov','OS',31,63,68,0,0,0,51,60),P('Maxim Bodrenko','OS',22,62,62,0,0,0,45,46),P('Dmitry Varfolomeev','OS',23,62,67,0,0,0,47,37),P('Eduard Sarkisov','OS',30,61,70,0,0,0,62,37),P('Igor Galstyan','FV',23,63,78,0,0,0,43,37),P('Oleg Ladygin','FV',31,63,77,0,0,0,43,37),P('Marchel Reshitka','FV',25,61,63,0,0,0,37,37),P('Mikhail Zubchuk','FV',33,60,69,0,0,0,59,37)
        ]
      },
      {
        id: 'RUS_URA', short: 'URA', name: 'Uralan Elista', stadium: 'Uralan',
        reputation: 61, budget: 3.8, kit1: ['#1d4ed8', '#facc15'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Taras Lutsenko','KL',27,72,76,0,205037,0,77,60),P('Yury Okroshidze','KL',30,71,72,0,124807,0,69,38),P('Norbert Nita','DEF',20,75,75,0,151463,0,76,52),P('Andrey Kondrashov','DEF',28,72,76,0,177096,0,72,62),P('Alexandr Gorbachev','DEF',30,70,71,0,147988,0,71,40),P('Sergey Burchenkov','DEF',23,68,74,0,149818,0,70,38),P('Alexey Khramtsov','DEF',25,62,63,0,72089,0,62,38),P('Vyacheslav Geraschenko','OS',28,72,78,0,364067,0,79,58),P('Oleg Kuzmin','OS',20,71,80,0,413638,0,72,50),P('Vladimir Kazakov','OS',30,71,74,0,142732,0,71,40),P('Oleg Solovjov','OS',27,70,74,0,311704,0,74,50),P('Victor Navochenko','OS',30,70,76,0,202590,0,73,39),P('Vadim Skripchenko','OS',25,70,76,0,214369,0,67,52),P('Dmitry Teterin','FV',21,71,78,0,229533,0,65,38),P('Arsen Avakov','FV',30,71,77,0,306161,0,76,55),P('Alexey Antyukhin','FV',29,70,72,0,207792,0,67,39),P('Zurab Tsiklauri','FV',27,70,71,0,222491,0,70,39),P('Ruslan Adjindjal','OS',27,70,74,0,296518,0,76,51)
        ]
      }
    ]
  });
})(window.FGM);

