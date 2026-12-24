(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep, status, secPen, nat, cmId) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40, status: status||4, secPen: secPen||0, nat: nat||0, cmId: cmId||0 });

  FGM.Registry.registerCountry({
    id: 'UKR', name: { tr: 'Ukrayna', en: 'Ukraine' },
    isEuropean: true, uefaRank: 12, clSpots: 2, uefaSpots: 2
  });

  FGM.Registry.registerLeague({
    id: 'UKR_1', countryId: 'UKR', tier: 1,
    name: { tr: 'Ukrayna Premier Ligi', en: 'Ukrainian Top League' },
    reputation: 72, relegationCount: 2,
    clubs: [
      {
        id: 'UKR_SHK', short: 'SHK', name: 'Shakhtar Donetsk', stadium: 'Shakhtar Stadium',
        reputation: 78, budget: 15, kit1: ['#ea580c', '#111827'], kit2: ['#ffffff', '#ea580c'], pattern: 'stripe',
        players: [
          P('Yury Virt','KL',27,76,82,0,264213,0,73,39,1,0,200,120827),P('Dmitry Shutkov','KL',29,69,70,0,68761,0,71,39,2,0,200,120743),P('Alexey Botvinjev','KL',20,63,76,0,91434,0,67,39,3,0,154,101382),P('Assane N\'Diaye','DEF',26,78,89,0,412739,0,80,56,1,0,161,9336),P('Isaak Okoronkwo','DEF',23,76,84,0,380548,0,80,53,1,0,136,8961),P('Daniel Florea','DEF',25,73,78,0,312440,0,75,51,1,0,153,100534),P('Sergey Popov','DEF',30,72,75,0,208978,0,78,53,1,0,200,42232),P('Mikhail Starostyak','DEF',27,70,73,0,104401,0,65,39,2,0,200,120768),P('Igor Guzelov','DEF',25,69,74,0,151880,0,67,59,2,0,65,87884),P('Dainius Gleveckas','DEF',24,68,75,0,218572,0,70,37,3,0,110,87542),P('Mariusz Lewandowski','DEF',22,68,76,0,61641,0,59,48,3,0,148,95444),P('Muamer Vugdalic','DEF',23,58,62,0,18293,0,37,37,4,0,166,107425),P('Andrey Orlaty','DEF',19,56,71,0,27699,0,48,38,5,0,200,120664),P('Alexey Bakharev','OS',24,72,80,0,509238,0,76,51,1,0,154,101127),P('Marian Aliuță','OS',23,72,78,0,456918,0,72,50,1,0,153,100389),P('Vitaly Abramov','OS',22,67,73,0,107184,0,62,52,1,0,154,100872),P('Alexandr Alexeenko','OS',22,66,79,0,99910,0,62,38,1,0,200,100959),P('Alexey Gay','OS',18,60,84,0,147522,0,66,37,3,0,200,53922),P('Andrey Vorobey','FV',22,75,91,0,650171,0,79,52,1,0,200,120832),P('Alexey Belik','FV',20,68,91,0,307180,0,70,38,1,0,200,116901),P('Sergey Atelkin','FV',29,68,69,0,185749,0,67,55,3,0,200,120401),P('Igor Strelkov','FV',19,63,84,0,97983,0,63,37,3,0,154,105122),P('Julius Aghahowa','FV/OS',19,76,87,0,593365,0,77,54,2,-5,136,8349),P('Anatoly Timoschuk','DEF/OS',22,72,80,0,439171,0,76,51,2,-5,200,120799)
        ]
      },
      {
        id: 'UKR_DYN', short: 'DYN', name: 'Dynamo Kyiv', stadium: 'Lobanovskyi Dynamo',
        reputation: 80, budget: 13, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1d4ed8', '#ffffff'], pattern: 'diag',
        players: [
          P('Alexandr Shovkovskiy','KL',26,78,83,0,259808,0,82,77,1,0,200,120740),P('Alexandr Filimonov','KL',27,76,83,0,843381,0,80,77,2,0,154,101884),P('Vitaly Reva','KL',26,67,70,0,49377,'UKR_ARS',62,38,4,0,200,104383),P('Alexandr Holovko','DEF',29,79,84,0,594886,0,83,75,1,0,200,120514),P('Vladislav Vaschuk','DEF',26,76,86,0,690422,0,83,71,1,0,200,120821),P('Andrey Nesmachny','DEF',22,74,83,0,610217,0,72,73,1,0,200,120655),P('Goran Gavrančić','DEF',22,73,74,0,408801,0,72,55,1,0,209,121485),P('Yury Dmitrulin','DEF',26,72,78,0,565909,0,83,72,2,0,200,120459),P('Ramiz Mamedov','DEF',28,71,75,0,376858,0,68,37,3,0,154,35906),P('Alexey Gerasimenko','DEF',31,71,76,0,464008,0,78,73,3,0,154,101992),P('Sergey Fedorov','DEF',26,70,78,0,451354,0,71,37,4,0,200,20138),P('Harrison Omoko','DEF',19,63,74,0,107418,0,62,38,5,0,136,8986),P('Valentin Belkevich','OS',28,78,89,0,844428,0,79,54,1,0,18,40839),P('Florin Cernat','OS',22,76,83,0,563815,0,78,53,1,0,153,100464),P('Dmitry Mikhailenko','OS',27,75,77,0,698515,0,81,68,2,0,200,103607),P('Andrey Husin','OS',28,75,82,0,711659,0,78,64,1,0,200,19197),P('Tiberiu Ghioane','OS',20,75,85,0,290953,0,68,39,1,0,200,902649),P('Artem Yashkin','OS',26,72,76,0,555042,0,72,68,2,0,200,120841),P('Alexandr Khatskevich','OS',27,72,83,0,810616,0,79,67,2,0,18,40944),P('Alexandr Melaschenko','FV',22,74,82,0,989700,0,71,50,1,0,200,120627),P('Sergey Serebrennikov','FV',24,72,78,0,534053,0,67,63,1,0,200,120724),P('Maxim Shatskikh','FV',22,71,75,0,894455,0,72,70,3,0,202,20201),P('Oleg Venglinskiy','FV',23,70,76,0,706028,0,77,52,4,0,200,120823),P('Gennady Moroz','FV/OS',26,71,76,0,779357,0,74,73,3,-5,200,87440),P('Georgi Peev','OS/FV',22,71,85,0,716589,0,70,46,3,-6,30,42191),P('Sergey Konovalov','OS/FV',29,70,78,0,802028,0,78,52,3,-5,200,102813)
        ]
      },
      {
        id: 'UKR_MDO', short: 'MDO', name: 'Metalurh Donetsk', stadium: 'Metalurh Stadium',
        reputation: 69, budget: 6, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Andrey Nikitin','KL',29,72,75,0,5656,0,66,39,1,0,200,103849),P('Andrey Kuraev','KL',28,71,76,0,1770,0,66,38,2,0,200,103105),P('Eugeny Kotov','DEF',22,74,79,0,22869,0,77,52,1,0,200,102919),P('Vladimir Yaxmanitskiy','DEF',24,71,78,0,10804,0,71,37,1,0,200,120842),P('Yury Seleznev','DEF',25,71,78,0,15841,0,75,62,1,0,200,104646),P('Alexandr Koval','DEF',27,66,73,0,9732,0,71,38,1,0,200,102927),P('Igor Kharkovschenko','DEF',34,62,62,0,0,0,62,57,2,0,200,120536),P('Dmitry Yakovenko','DEF',30,53,68,0,0,0,64,37,3,0,200,105722),P('Vadim Talaverov','DEF',30,49,51,0,0,0,43,37,3,0,200,120782),P('Sergey Shischenko','OS',25,72,78,0,15872,0,68,39,1,0,200,120734),P('Valery Kriventsov','OS',27,70,75,0,8217,0,66,39,1,0,200,120575),P('Alexandr Zotov','OS',26,70,75,0,21319,0,74,51,1,0,200,106077),P('Andrus Gedgaudas','OS',22,68,75,0,3304,0,70,38,1,0,110,87540),P('Albert Kovalev','OS',30,68,74,0,29998,0,74,51,2,0,200,102931),P('Marius Skinderis','OS',26,60,66,0,4781,0,59,43,2,0,110,87627),P('Dmitry Topchiev','OS',34,56,74,0,0,0,60,38,2,0,200,120805),P('Alexandr Matveev','OS',18,48,57,0,0,0,43,37,3,0,154,103529),P('Dmitry Kovalev','OS',19,47,57,0,0,0,43,37,3,0,154,102932),P('Andrey Kovalenko','OS',19,46,52,0,0,0,43,37,5,0,200,902650),P('Sergey Dranov','FV',23,70,78,0,23086,0,72,39,1,0,200,120467),P('Ara Akopyan','FV',20,66,76,0,12097,0,70,37,1,0,9,34778),P('Vitaly Odintsov','FV',21,47,53,0,4086,0,42,39,3,0,200,103908),P('Vitaly Popov','FV',18,47,56,0,0,0,43,37,3,0,200,902651),P('Vladimir Matyukhin','FV',18,46,56,0,0,0,43,37,6,0,200,902652)
        ]
      },
      {
        id: 'UKR_MZA', short: 'MZA', name: 'Metalurh Zaporizhzhia', stadium: 'Slavutych-Arena',
        reputation: 67, budget: 4, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Andriy Hlushchenko','KL',27,68,68,0,0,0,45,40,1,0,200,902653),P('Stanislav Bohush','KL',17,60,60,0,0,0,45,40,3,0,200,120430),P('Oleksandr Chyzhevskyi','DEF',30,67,67,0,0,0,45,40,1,0,200,902654),P('Oleh Ratyi','DEF',31,66,66,0,0,0,45,40,1,0,200,120699),P('Oleksandr Melnychenko','DEF',27,65,65,0,0,0,45,40,1,0,200,902655),P('Vadym Melnyk','DEF',21,64,64,0,0,0,45,40,1,0,200,902656),P('Dmytro Chyhrynskyi','DEF',14,57,57,0,0,0,45,40,3,0,200,902657),P('Valentin Poltavets','OS',26,74,79,0,0,0,45,40,1,0,200,104203),P('Andriy Demchenko','OS',25,68,68,0,0,0,45,40,1,0,154,101647),P('Armen Akopyan','OS',21,68,76,0,0,0,45,40,1,0,200,34779),P('Fabio Pereira','OS',24,68,68,0,0,0,45,40,1,0,27,3325),P('Ihor Luchkevych','OS',33,67,67,0,0,0,45,40,1,0,200,902658),P('Oleksandr Gordon','OS',26,67,67,0,0,0,45,40,2,0,200,903384),P('Uroš Milosavljević','OS',19,64,64,0,0,0,45,40,2,0,209,121976),P('Ruslan Bidnenko','OS',20,64,64,0,0,0,45,40,2,0,200,902660),P('Serhiy Klyuchyk','OS',27,64,64,0,0,0,45,40,3,0,200,902661),P('Taras Stepanenko','OS',12,55,55,0,0,0,45,40,4,0,200,902662),P('Oleh Matvyeyev','FV',31,68,68,0,0,0,45,40,1,0,200,902663)
        ]
      },
      {
        id: 'UKR_MET', short: 'MKH', name: 'Metalist Kharkiv', stadium: 'Metalist OSC',
        reputation: 66, budget: 4, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Oleksandr Horyainov','KL',26,70,70,0,0,0,45,40,1,0,200,120498),P('Ihor Shukhovtsev','KL',30,65,65,0,0,0,45,40,2,0,200,120742),P('Vadym Kharkivskyi','DEF',26,65,65,0,0,0,45,40,1,0,200,902664),P('Viktor Ivanenko','DEF',30,65,65,0,0,0,45,40,1,0,200,102327),P('Oleg Pecheriy','DEF',27,64,64,0,0,0,45,40,1,0,200,902665),P('Andriy Berezovchuk','DEF',20,63,63,0,0,0,45,40,1,0,200,120417),P('Vitaliy Rudytskyi','DEF',27,63,63,0,0,0,45,40,3,0,200,902666),P('Oleksandr Kucher','DEF',18,62,62,0,0,0,45,40,4,0,200,902667),P('Serhiy Mizin','OS',28,69,69,0,0,0,45,40,1,0,200,120638),P('Serhiy Kovalets','OS',32,68,68,0,0,0,45,40,1,0,200,120565),P('Ruslan Kostyshyn','OS',24,67,67,0,0,0,45,40,1,0,200,902668),P('Serhiy Osipov','OS',29,67,67,0,0,0,45,40,1,0,200,903385),P('Dmytro Popovich','OS',34,66,66,0,0,0,45,40,2,0,200,903386),P('Yevhen Nazarov','OS',29,65,65,0,0,0,45,40,3,0,200,19938),P('Ivan Hecko','FV',33,69,69,0,0,0,45,40,1,0,200,902671),P('Oleksandr Palyanytsya','FV',29,69,69,0,0,0,45,40,1,0,200,902672),P('Vitaliy Shevchenko','FV',26,68,68,0,0,0,45,40,2,0,200,903387),P('Roman Hryhorchuk','FV',36,64,64,0,0,0,45,40,3,0,200,902674)
        ]
      },
      {
        id: 'UKR_DNI', short: 'DNI', name: 'Dnipro Dnipropetrovsk', stadium: 'Meteor Stadium',
        reputation: 71, budget: 6.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Maxim Startsev','KL',21,68,84,0,19083,0,63,38,1,0,200,120769),P('Nikolay Pavlenko','KL',22,50,54,0,0,0,71,66,3,0,200,104044),P('Bogdan Shershun','DEF',20,72,84,0,16390,0,67,37,1,0,200,120732),P('Sergey Zadorozhny','DEF',25,71,76,0,43054,0,76,52,1,0,200,120850),P('Roman Pasichnichenko','DEF',20,71,84,0,19083,0,71,39,1,0,200,120676),P('Vladimir Yezerskiy','DEF',24,69,75,0,19083,0,68,37,1,0,200,120846),P('Vladimir Geraschenko','DEF',33,68,75,0,15902,0,67,39,2,0,154,40910),P('Igor Ivanov','DEF',34,62,62,0,0,0,71,66,3,0,200,903388),P('Valentin Poltavets','OS',26,74,79,0,19083,0,69,38,1,0,200,67102),P('Sergey Valyaev','OS',22,71,84,0,19083,0,72,39,1,0,200,120820),P('Oleg Shelaev','OS',24,71,79,0,58120,0,73,51,1,0,200,104774),P('Roman Maximyuk','OS',27,67,75,0,19083,0,71,39,1,0,200,120624),P('Andrey Polunin','OS',30,62,73,0,0,0,71,66,2,0,200,104209),P('Alexey Choban','OS',25,61,69,0,0,0,71,66,3,0,200,120445),P('Vladimir Mazyar','FV',23,69,76,0,58978,0,72,50,1,0,200,120625),P('Yury Slabyshev','FV',21,63,68,0,19083,0,62,38,2,0,200,120755),P('Sergey Borisenko','FV',27,63,70,0,0,0,71,66,1,0,200,120431)
        ]
      },
      {
        id: 'UKR_TAV', short: 'TAV', name: 'Tavriya Simferopol', stadium: 'Lokomotiv Simferopol',
        reputation: 64, budget: 3, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Maksym Levytskyi','KL',28,67,67,0,0,0,45,40,1,0,200,902676),P('Serhiy Velychko','KL',25,62,62,0,0,0,45,40,2,0,200,902677),P('Ihor Cherevchenko','DEF',27,65,65,0,0,0,45,40,1,0,200,902678),P('Oleksandr Holovko','DEF',27,64,64,0,0,0,45,40,1,0,200,120515),P('Andriy Donets','DEF',20,62,62,0,0,0,45,40,1,0,200,120462),P('Oleksandr Zarutskyi','DEF',26,62,62,0,0,0,45,40,1,0,200,902679),P('Yuriy Piskun','DEF',24,61,61,0,0,0,45,40,3,0,200,902680),P('Vitaliy Smirnov','DEF',23,61,61,0,0,0,45,40,3,0,154,59528),P('Serhiy Yesin','OS',26,65,65,0,0,0,45,40,1,0,200,105841),P('Edmar','OS',21,63,70,0,0,0,45,40,1,0,27,127854),P('Oleksandr Mytrofanov','OS',23,63,63,0,0,0,45,40,1,0,200,902681),P('Andriy Oparin','OS',32,63,63,0,0,0,45,40,1,0,200,120662),P('Maksym Krypak','OS',23,62,62,0,0,0,45,40,2,0,200,902682),P('Serhiy Klyuchyk','OS',27,62,62,0,0,0,45,40,3,0,200,902683),P('Vasyl Gigiadze','FV',24,70,70,0,0,0,45,40,1,0,72,67381),P('Oleksandr Haidash','FV',33,68,68,0,0,0,45,40,1,0,200,120479),P('Aleksei Osipov','FV',25,65,65,0,0,0,45,40,2,0,154,18526),P('Volodymyr Gomenyuk','FV',16,58,58,0,0,0,45,40,4,0,200,902684)
        ]
      },
      {
        id: 'UKR_KAR', short: 'KAR', name: 'Karpaty Lviv', stadium: 'Ukraina Stadium',
        reputation: 66, budget: 3.5, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Bohdan Strontsytskyi','KL',33,68,68,0,0,0,45,40,1,0,200,120776),P('Andriy Tlumak','KL',22,64,64,0,0,0,45,40,2,0,200,120800),P('Yuriy Benyo','DEF',27,67,67,0,0,0,45,40,1,0,200,120632),P('Oleksandr Poklonskyi','DEF',26,66,66,0,0,0,45,40,1,0,200,120685),P('Roman Zubenko','DEF',24,63,63,0,0,0,45,40,1,0,200,120677),P('Oleh Yavorskyi','DEF',27,63,63,0,0,0,45,40,1,0,200,120632),P('Serhiy Husin','OS',28,69,69,0,0,0,45,40,1,0,200,903389),P('Volodymyr Sharan','OS',30,66,66,0,0,0,45,40,1,0,200,120729),P('Serhiy Nazarov','OS',19,65,65,0,0,0,45,40,1,0,200,903390),P('Serhiy Danilovskyi','OS',20,64,64,0,0,0,45,40,1,0,200,120451),P('Lyubomyr Vovchuk','OS',31,64,64,0,0,0,45,40,2,0,200,120834),P('Andriy Ponomarev','OS',24,64,64,0,0,0,45,40,3,0,200,903391),P('Roman Tolochko','OS',32,60,60,0,0,0,45,40,3,0,200,120803),P('Ihor Khudobyak','OS',16,59,59,0,0,0,45,40,3,0,200,902688),P('Edward Anyamke','FV',23,68,84,0,0,0,45,40,1,0,136,8406),P('Vasyl Shved','FV',29,67,67,0,0,0,45,40,1,0,200,120744),P('Taras Kabanov','FV',20,66,78,0,0,0,45,40,2,0,200,102356),P('Maksym Feshchuk','FV',15,57,57,0,0,0,45,40,4,0,200,902689)
        ]
      },
      {
        id: 'UKR_ARS', short: 'ARK', name: 'Arsenal Kyiv', stadium: 'CSKA Kyiv',
        reputation: 65, budget: 3.8, kit1: ['#dc2626', '#1e3a8a'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Vyacheslav Kernozenko','KL',25,72,76,0,0,'UKR_DYN',45,40,1,0,200,120534),P('Vitaliy Fedorov','KL',26,69,69,0,0,0,45,40,2,0,200,903392),P('Mykola Volosyanko','DEF',29,65,65,0,0,0,45,40,1,0,200,120830),P('Serhiy Bilozor','DEF',22,65,65,0,0,0,45,40,1,0,200,120424),P('Oleksandr Maltsev','DEF',25,64,64,0,0,0,45,40,1,0,200,103442),P('Andriy Annenkov','DEF',32,64,64,0,0,0,45,40,1,0,200,120396),P('Viktor Ulyanytskyi','DEF',28,63,63,0,0,0,45,40,3,0,200,902691),P('Yuriy Solovyenko','DEF',30,63,63,0,0,0,45,40,3,0,200,902692),P('Serhiy Zakarlyuka','OS',25,71,71,0,0,0,45,40,1,0,200,120852),P('Serhiy Polyakov','OS',29,68,68,0,0,0,45,40,1,0,200,903393),P('Valentin Slyusar','OS',23,66,71,0,0,0,45,40,1,0,200,120756),P('Ruslan Kostyshyn','OS',24,66,66,0,0,0,45,40,1,0,200,902694),P('Oleh Polischuk','OS',26,65,65,0,0,0,45,40,2,0,200,104190),P('Serhiy Chernyak','OS',22,63,63,0,0,0,45,40,4,0,200,902695),P('Oleh Shulga','FV',23,69,69,0,0,0,45,40,1,0,200,903394),P('Oleksandr Kosyrin','FV',24,69,69,0,0,0,45,40,1,0,200,120560),P('Oleh Yashchuk','FV',23,65,65,0,0,0,45,40,2,0,200,902697),P('Emmanuel Okoduwa','FV',17,64,64,0,0,0,45,40,3,0,200,902698)
        ]
      },
      {
        id: 'UKR_KRY', short: 'KRY', name: 'Kryvbas Kryvyi Rih', stadium: 'Metalurh Kryvyi Rih',
        reputation: 64, budget: 3.2, kit1: ['#dc2626', '#ffffff'], kit2: ['#111827', '#dc2626'], pattern: 'plain',
        players: [
          P('Oleksandr Lavrinenko','KL',28,67,67,0,0,0,45,40,1,0,200,903395),P('Ihor Akopyan','KL',30,65,65,0,0,0,45,40,2,0,200,903396),P('Volodymyr Bagirov','DEF',24,68,68,0,0,0,45,40,1,0,200,903397),P('Oleksandr Hranovskyi','DEF',25,66,66,0,0,0,45,40,1,0,200,120500),P('Serhiy Mizernyi','DEF',26,63,63,0,0,0,45,40,1,0,200,902702),P('Vitaliy Platonov','DEF',26,63,63,0,0,0,45,40,1,0,200,902703),P('Andriy Anishchenko','DEF',26,63,63,0,0,0,45,40,3,0,200,902704),P('Dmytro Semchuk','DEF',27,62,62,0,0,0,45,40,4,0,200,902705),P('Yuriy Baranov','OS',32,68,68,0,0,0,45,40,1,0,200,903398),P('Oleksandr Goncharenko','OS',26,67,67,0,0,0,45,40,1,0,200,903399),P('Gennadiy Kuznetsov','OS',26,67,67,0,0,0,45,40,1,0,200,903400),P('Oleksandr Kovalenko','OS',25,65,65,0,0,0,45,40,1,0,200,32274),P('Valeriy Rymshyn','OS',28,64,64,0,0,0,45,40,2,0,200,902709),P('Volodymyr Ponomarenko','OS',28,64,64,0,0,0,45,40,3,0,200,120688),P('Serhiy Mazur','OS',26,63,63,0,0,0,45,40,3,0,200,903401),P('Ivan Hecko','FV',33,67,67,0,0,0,45,40,1,0,200,902711),P('Oleksandr Palyanytsya','FV',29,67,67,0,0,0,45,40,1,0,200,902712),P('Roman Monaryov','FV',21,65,65,0,0,0,45,40,2,0,200,902713)
        ]
      },
      {
        id: 'UKR_VOR', short: 'VOR', name: 'Vorskla Poltava', stadium: 'Vorskla Stadium',
        reputation: 63, budget: 3, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Andriy Kovtun','KL',33,66,66,0,0,0,45,40,1,0,200,102948),P('Serhiy Dolhanskyi','KL',26,65,65,0,0,0,45,40,2,0,200,120461),P('Andriy Khomyn','DEF',33,64,64,0,0,0,45,40,1,0,200,902714),P('Gennadiy Medvedev','DEF',26,64,64,0,0,0,45,40,1,0,200,103566),P('Oleksandr Peresunko','DEF',25,62,62,0,0,0,45,40,1,0,200,101760),P('Vitaliy Balytskyi','DEF',23,62,62,0,0,0,45,40,1,0,200,902715),P('Ihor Kostyuk','OS',25,66,66,0,0,0,45,40,1,0,200,120557),P('Vitaliy Kobzar','OS',29,65,65,0,0,0,45,40,1,0,200,120544),P('Serhiy Onopko','OS',28,64,64,0,0,0,45,40,1,0,200,103940),P('Oleksandr Omelchuk','OS',27,63,63,0,0,0,45,40,1,0,200,120659),P('Oleh Krasnopyorov','OS',21,63,63,0,0,0,45,40,3,0,200,102089),P('Dmytro Yesin','OS',21,63,63,0,0,0,45,40,3,0,200,105840),P('Roman Bezus','OS',11,54,54,0,0,0,45,40,4,0,200,902716),P('Oleksandr Melashchenko','FV',22,67,67,0,0,0,45,40,1,0,200,120546),P('Volodymyr Maziar','FV',23,66,66,0,0,0,45,40,1,0,200,120420),P('Serhiy Chuychenko','FV',32,66,66,0,0,0,45,40,2,0,200,902717),P('Vasyl Sachko','FV',26,66,66,0,0,0,45,40,2,0,200,120608),P('Yuriy Tselykh','FV',22,64,64,0,0,0,45,40,3,0,200,105421)
        ]
      },
      {
        id: 'UKR_MAR', short: 'MAR', name: 'Metalurh Mariupol', stadium: 'Illichivets',
        reputation: 63, budget: 3, kit1: ['#1d4ed8', '#dc2626'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Taras Morozov','KL',27,70,74,0,0,0,45,40,1,0,200,903402),P('Ihor Petrov','KL',30,66,66,0,0,0,45,40,2,0,200,903403),P('Serhiy Diryavka','DEF',30,65,65,0,0,0,45,40,1,0,200,120458),P('Oleh Babenko','DEF',32,63,63,0,0,0,45,40,1,0,200,902720),P('Andriy Mikhailov','DEF',32,63,63,0,0,0,45,40,1,0,200,903404),P('Serhiy Klyuchyk','DEF',27,62,62,0,0,0,45,40,1,0,200,902722),P('Oleh Taran','DEF',24,61,61,0,0,0,45,40,3,0,200,902723),P('Oleksandr Rykun','OS',23,70,70,0,0,0,45,40,1,0,200,120712),P('Serhiy Popov','OS',25,67,67,0,0,0,45,40,1,0,200,903405),P('Eduard Tsykhmeystruk','OS',28,67,67,0,0,0,45,40,1,0,200,902725),P('Yuriy Saka','OS',26,64,64,0,0,0,45,40,1,0,138,93857),P('Serhiy Kolesnyk','OS',22,63,63,0,0,0,45,40,3,0,200,902726),P('Vitaliy Pantilov','OS',31,63,63,0,0,0,45,40,3,0,200,120670),P('Artem Yesypov','OS',22,61,61,0,0,0,45,40,4,0,200,902727),P('Stepan Molokutsko','FV',22,71,78,0,0,0,45,40,1,0,200,120642),P('Oleksandr Altman','FV',33,66,66,0,0,0,45,40,1,0,200,903406),P('Kostyantyn Babych','FV',26,65,65,0,0,0,45,40,2,0,200,902729),P('Mykhaylo Potskhveriya','FV',26,64,64,0,0,0,45,40,2,0,200,902730)
        ]
      },
      {
        id: 'UKR_OLE', short: 'OLE', name: 'Polihraftekhnika', stadium: 'Nika Stadium',
        reputation: 59, budget: 2.2, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'plain',
        players: [
          P('Taras Chopyk','KL',29,63,63,0,0,0,45,40,1,0,200,902731),P('Yevhen Nemodruk','KL',29,60,60,0,0,0,45,40,2,0,200,902732),P('Oleksandr Babych','DEF',22,61,61,0,0,0,45,40,1,0,200,902733),P('Yuriy Mokrytskyi','DEF',31,61,61,0,0,0,45,40,1,0,200,902734),P('Vadym Zhukov','DEF',27,60,60,0,0,0,45,40,1,0,200,106035),P('Volodymyr Maksymov','DEF',25,60,60,0,0,0,45,40,1,0,200,902735),P('Oleh Zhylin','DEF',30,60,60,0,0,0,45,40,3,0,200,902736),P('Vitaliy Pervak','DEF',27,60,60,0,0,0,45,40,3,0,200,902737),P('Volodymyr Spevak','OS',30,64,64,0,0,0,45,40,1,0,200,903407),P('Viktor Mhlynets','OS',38,61,61,0,0,0,45,40,1,0,200,902739),P('Ihor Plotko','OS',35,61,61,0,0,0,45,40,1,0,200,120683),P('Oleksandr Martynenko','OS',24,60,60,0,0,0,45,40,1,0,200,120615),P('Ruslan Yarosh','OS',22,60,60,0,0,0,45,40,3,0,200,902740),P('Andriy Kravchenko','OS',23,59,59,0,0,0,45,40,4,0,200,902741),P('Serhiy Chuychenko','FV',32,65,65,0,0,0,45,40,1,0,200,902742),P('Maksym Irismetov','FV',23,64,64,0,0,0,45,40,1,0,202,903408),P('Oleksandr Kozakevych','FV',26,63,63,0,0,0,45,40,2,0,200,902744),P('Serhiy Pervushin','FV',31,62,62,0,0,0,45,40,2,0,154,104087)
        ]
      },
      {
        id: 'UKR_ZAK', short: 'ZAK', name: 'Zakarpattia Uzhhorod', stadium: 'Avanhard',
        reputation: 58, budget: 2, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Dmytro Babenko','KL',23,61,61,0,0,0,45,40,1,0,200,902745),P('Serhiy Velychko','KL',25,60,60,0,0,0,45,40,2,0,200,902746),P('Mykhaylo Kopynets','DEF',26,60,60,0,0,0,45,40,1,0,200,902747),P('Ihor Prokopchuk','DEF',27,60,60,0,0,0,45,40,1,0,200,902748),P('Volodymyr Kornutyak','DEF',24,59,59,0,0,0,45,40,1,0,200,902749),P('Taras Ilnytskyi','DEF',18,59,59,0,0,0,45,40,1,0,200,902750),P('Oleksandr Cherevko','DEF',25,59,59,0,0,0,45,40,2,0,200,902751),P('Ivan Slyvka','DEF',26,59,59,0,0,0,45,40,3,0,200,902752),P('Myroslav Bundash','OS',24,63,63,0,0,0,45,40,1,0,200,120439),P('Valentyn Gay','OS',23,63,63,0,0,0,45,40,1,0,200,903409),P('Serhiy Bogunov','OS',28,61,61,0,0,0,45,40,1,0,200,902754),P('Mykhaylo Humenyuk','OS',24,59,59,0,0,0,45,40,1,0,200,902755),P('Vasyl Kobin','OS',16,58,58,0,0,0,45,40,3,0,200,902756),P('Vladyslav Mykulyak','OS',17,57,57,0,0,0,45,40,4,0,200,902757),P('Oleksandr Pischur','FV',20,62,62,0,0,0,45,40,1,0,200,902758),P('Ruslan Ermolenko','FV',24,61,61,0,0,0,45,40,1,0,200,902759),P('Andriy Hryshchenko','FV',26,61,61,0,0,0,45,40,2,0,200,902760),P('Yuriy Shturko','FV',17,58,58,0,0,0,45,40,3,0,200,902761)
        ]
      }
    ]
  });
})(window.FGM);

