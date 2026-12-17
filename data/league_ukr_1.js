(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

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
          P('Yury Virt','KL',27,78,83,0,264213,0,73,39),P('Dmitry Shutkov','KL',29,72,72,0,68761,0,71,39),P('Alexey Botvinjev','KL',20,67,78,0,91434,0,67,39),P('Isaak Okoronkwo','DEF',23,78,85,0,380548,0,80,53),P('Sergey Popov','DEF',30,75,77,0,208978,0,78,53),P('Mikhail Starostyak','DEF',27,72,75,0,104401,0,65,39),P('Dainius Gleveckas','DEF',24,71,77,0,218572,0,70,37),P('Andrey Orlaty','DEF',19,61,74,0,27699,0,48,38),P('Muamer Vugdalic','DEF',23,46,54,0,18293,0,37,37),P('Assane N\'Diaye','OS',26,79,90,0,412739,0,80,56),P('Daniel Florea','OS',25,76,79,0,312440,0,75,51),P('Anatoly Timoschuk','OS',22,75,82,0,439171,0,76,51),P('Alexey Bakharev','OS',24,75,82,0,509238,0,76,51),P('Igor Guzelov','OS',25,72,76,2650,151880,0,67,59),P('Marian Aliuță','OS',23,72,78,0,456918,0,72,50),P('Mariusz Lewandowski','OS',22,71,78,0,61641,0,59,48),P('Vitaly Abramov','OS',22,71,75,0,107184,0,62,52),P('Alexandr Alexeenko','OS',22,69,80,0,99910,0,62,38),P('Julius Aghahowa','FV',19,78,87,0,593365,0,77,54),P('Andrey Vorobey','FV',22,77,77,0,650171,0,79,52),P('Alexey Belik','FV',20,71,88,0,307180,0,70,38),P('Sergey Atelkin','FV',29,71,72,0,185749,0,67,55),P('Igor Strelkov','FV',19,67,74,0,97983,0,63,37),P('Alexey Gay','OS',18,64,75,0,147522,0,66,37)
        ]
      },
      {
        id: 'UKR_DYN', short: 'DYN', name: 'Dynamo Kyiv', stadium: 'Lobanovskyi Dynamo',
        reputation: 80, budget: 13, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1d4ed8', '#ffffff'], pattern: 'diag',
        players: [
          P('Alexandr Shovkovskiy','KL',26,80,84,0,259808,0,82,77),P('Alexandr Filimonov','KL',27,78,84,0,843381,0,80,77),P('Vitaly Reva','KL',26,70,73,0,49377,'UKR_ARS',62,38),P('Alexandr Holovko','DEF',29,80,85,0,594886,0,83,75),P('Vladislav Vaschuk','DEF',26,78,86,0,690422,0,83,71),P('Goran Gavrančić','DEF',22,73,74,190,408801,0,72,55),P('Harrison Omoko','DEF',19,67,77,0,107418,0,62,38),P('Valentin Belkevich','OS',28,79,90,0,844428,0,79,54),P('Florin Cernat','OS',22,78,78,0,563815,0,78,53),P('Dmitry Mikhailenko','OS',27,77,77,0,698515,0,81,68),P('Andrey Husin','OS',28,77,83,0,711659,0,78,64),P('Andrey Nesmachny','OS',22,76,84,0,610217,0,72,73),P('Yury Dmitrulin','OS',26,75,79,0,565909,0,83,72),P('Tiberiu Ghioane','OS',20,75,85,0,290953,0,68,39),P('Artem Yashkin','OS',26,75,78,0,555042,0,72,68),P('Alexandr Khatskevich','OS',27,75,84,0,810616,0,79,67),P('Alexandr Melaschenko','FV',22,76,83,0,989700,0,71,50),P('Sergey Serebrennikov','FV',24,74,79,0,534053,0,67,63),P('Maxim Shatskikh','FV',22,74,77,0,894455,0,72,70),P('Sergey Konovalov','FV',29,73,80,0,802028,0,78,52),P('Gennady Moroz','FV',26,73,78,0,779357,0,74,73),P('Oleg Venglinskiy','FV',23,72,78,0,706028,0,77,52),P('Georgi Peev','OS',22,74,80,1430,716589,0,70,46),P('Ramiz Mamedov','OS',28,74,77,0,376858,0,68,37),P('Alexey Gerasimenko','OS',31,73,78,0,464008,0,78,73),P('Sergey Fedorov','OS',26,73,80,0,451354,0,71,37)
        ]
      },
      {
        id: 'UKR_MDO', short: 'MDO', name: 'Metalurh Donetsk', stadium: 'Metalurh Stadium',
        reputation: 69, budget: 6, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Andrey Nikitin','KL',29,75,75,0,5656,0,66,39),P('Andrey Kuraev','KL',28,74,78,0,1770,0,66,38),P('Eugeny Kotov','DEF',22,76,81,0,22869,0,77,52),P('Vladimir Yaxmanitskiy','DEF',24,74,79,0,10804,0,71,37),P('Alexandr Koval','DEF',27,70,75,0,9732,0,71,38),P('Sergey Shischenko','OS',25,75,79,0,15872,0,68,39),P('Yury Seleznev','OS',25,74,79,0,15841,0,75,62),P('Valery Kriventsov','OS',27,73,77,0,8217,0,66,39),P('Alexandr Zotov','OS',26,72,77,0,21319,0,74,51),P('Andrus Gedgaudas','OS',22,71,77,0,3304,0,70,38),P('Albert Kovalev','OS',30,71,76,0,29998,0,74,51),P('Marius Skinderis','OS',26,64,69,0,4781,0,59,43),P('Sergey Dranov','FV',23,72,79,0,23086,0,72,39),P('Ara Akopyan','FV',20,69,78,0,12097,0,70,37),P('Vitaly Odintsov','FV',21,47,53,0,4086,0,42,39),P('Igor Kharkovschenko','DEF',34,63,66,0,0,0,62,57),P('Dmitry Yakovenko','DEF',30,59,71,0,0,0,64,37),P('Vadim Talaverov','DEF',30,53,55,0,0,0,43,37),P('Dmitry Topchiev','OS',34,55,76,0,0,0,60,38),P('Alexandr Matveev','OS',18,48,57,0,0,0,43,37),P('Dmitry Kovalev','OS',19,47,57,0,0,0,43,37),P('Andrey Kovalenko','OS',19,46,52,0,0,0,43,37),P('Vitaly Popov','FV',18,47,56,0,0,0,43,37),P('Vladimir Matyukhin','FV',18,46,56,0,0,0,43,37)
        ]
      },
      {
        id: 'UKR_MZA', short: 'MZA', name: 'Metalurh Zaporizhzhia', stadium: 'Slavutych-Arena',
        reputation: 67, budget: 4, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Andriy Hlushchenko','KL',27,68,68,0,0,0,45,40), P('Stanislav Bohush','KL',17,60,60,0,0,0,45,40), P('Andriy Demchenko','OS',25,68,68,0,0,0,45,40),
          P('Valentin Poltavets','OS',26,70,70,0,0,0,45,40), P('Ihor Luchkevych','OS',33,67,67,0,0,0,45,40), P('Oleh Ratyi','DEF',31,66,66,0,0,0,45,40),
          P('Oleksandr Melnychenko','DEF',27,65,65,0,0,0,45,40), P('Oleksandr Chyzhevskyi','DEF',30,67,67,0,0,0,45,40), P('Armen Akopyan','OS',21,67,67,0,0,0,45,40),
          P('Fabio Pereira','OS',24,68,68,0,0,0,45,40), P('Oleh Matvyeyev','FV',31,68,68,0,0,0,45,40), P('Oleksandr Spivak','OS',26,67,67,0,0,0,45,40),
          P('Vadym Melnyk','DEF',21,64,64,0,0,0,45,40), P('Taras Stepanenko','OS',12,55,55,0,0,0,45,40), P('Uroš Milosavljević','OS',19,64,64,0,0,0,45,40),
          P('Ruslan Bidnenko','OS',20,64,64,0,0,0,45,40), P('Dmytro Chyhrynskyi','DEF',14,57,57,0,0,0,45,40), P('Serhiy Klyuchyk','OS',27,64,64,0,0,0,45,40)
        ]
      },
      {
        id: 'UKR_MET', short: 'MKH', name: 'Metalist Kharkiv', stadium: 'Metalist OSC',
        reputation: 66, budget: 4, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Oleksandr Horyainov','KL',26,70,70,0,0,0,45,40), P('Ihor Shukhovtsev','KL',30,65,65,0,0,0,45,40), P('Ivan Hecko','FV',33,69,69,0,0,0,45,40),
          P('Oleksandr Palyanytsya','FV',29,69,69,0,0,0,45,40), P('Vitaliy Pushkutsa','FV',26,68,68,0,0,0,45,40), P('Serhiy Mizin','OS',28,69,69,0,0,0,45,40),
          P('Ruslan Kostyshyn','OS',24,67,67,0,0,0,45,40), P('Dmytro Topchiev','OS',34,66,66,0,0,0,45,40), P('Vadym Kharkivskyi','DEF',26,65,65,0,0,0,45,40),
          P('Viktor Ivanenko','DEF',30,65,65,0,0,0,45,40), P('Serhiy Kovalets','OS',32,68,68,0,0,0,45,40), P('Oleg Pecheriy','DEF',27,64,64,0,0,0,45,40),
          P('Oleksandr Kucher','DEF',18,62,62,0,0,0,45,40), P('Andriy Berezovchuk','DEF',20,63,63,0,0,0,45,40), P('Serhiy Kandaurov','OS',29,67,67,0,0,0,45,40),
          P('Vitaliy Rudytskyi','DEF',27,63,63,0,0,0,45,40), P('Roman Hryhorchuk','FV',36,64,64,0,0,0,45,40), P('Yevhen Nazarov','OS',29,65,65,0,0,0,45,40)
        ]
      },
      {
        id: 'UKR_DNI', short: 'DNI', name: 'Dnipro Dnipropetrovsk', stadium: 'Meteor Stadium',
        reputation: 71, budget: 6.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Maxim Startsev','KL',21,71,71,0,19083,0,63,38),P('Sergey Zadorozhny','DEF',25,74,78,0,43054,0,76,52),P('Roman Pasichnichenko','DEF',20,74,80,0,19083,0,71,39),P('Vladimir Yezerskiy','DEF',24,72,77,0,19083,0,68,37),P('Vladimir Geraschenko','DEF',33,71,77,0,15902,0,67,39),P('Valentin Poltavets','OS',26,76,80,0,19083,0,69,38),P('Bogdan Shershun','OS',20,75,75,0,16390,0,67,37),P('Sergey Valyaev','OS',22,74,74,0,19083,0,72,39),P('Oleg Shelaev','OS',24,74,80,0,58120,0,73,51),P('Roman Maximyuk','OS',27,70,77,0,19083,0,71,39),P('Vladimir Mazyar','FV',23,72,78,0,58978,0,72,50),P('Yury Slabyshev','FV',21,67,71,0,19083,0,62,38)
        ]
      },
      {
        id: 'UKR_TAV', short: 'TAV', name: 'Tavriya Simferopol', stadium: 'Lokomotiv Simferopol',
        reputation: 64, budget: 3, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Maksym Levytskyi','KL',28,67,67,0,0,0,45,40), P('Serhiy Velychko','KL',25,62,62,0,0,0,45,40), P('Oleksandr Haidash','FV',33,68,68,0,0,0,45,40),
          P('Vasyl Gigiadze','FV',24,70,70,0,0,0,45,40), P('Oleksandr Holovko','DEF',27,64,64,0,0,0,45,40), P('Ihor Cherevchenko','DEF',27,65,65,0,0,0,45,40),
          P('Serhiy Yesin','OS',26,65,65,0,0,0,45,40), P('Edmar','OS',21,67,67,0,0,0,45,40), P('Andriy Donets','DEF',20,62,62,0,0,0,45,40),
          P('Maksym Krypak','OS',23,62,62,0,0,0,45,40), P('Oleksandr Mytrofanov','OS',23,63,63,0,0,0,45,40), P('Oleksandr Zarutskyi','DEF',26,62,62,0,0,0,45,40),
          P('Serhiy Klyuchyk','OS',27,62,62,0,0,0,45,40), P('Aleksei Osipov','FV',25,65,65,0,0,0,45,40), P('Volodymyr Gomenyuk','FV',16,58,58,0,0,0,45,40),
          P('Yuriy Piskun','DEF',24,61,61,0,0,0,45,40), P('Andriy Oparin','OS',32,63,63,0,0,0,45,40), P('Vitaliy Smirnov','DEF',23,61,61,0,0,0,45,40)
        ]
      },
      {
        id: 'UKR_KAR', short: 'KAR', name: 'Karpaty Lviv', stadium: 'Ukraina Stadium',
        reputation: 66, budget: 3.5, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Bohdan Strontsytskyi','KL',33,68,68,0,0,0,45,40), P('Andriy Tlumak','KL',22,64,64,0,0,0,45,40), P('Serhiy Mizin','OS',28,69,69,0,0,0,45,40),
          P('Roman Tolochko','DEF',32,65,65,0,0,0,45,40), P('Yuriy Benyo','DEF',27,67,67,0,0,0,45,40), P('Serhiy Danilovskyi','OS',20,64,64,0,0,0,45,40),
          P('Ihor Khudobyak','OS',16,59,59,0,0,0,45,40), P('Volodymyr Sharan','OS',30,66,66,0,0,0,45,40), P('Taras Kabanov','FV',20,66,66,0,0,0,45,40),
          P('Oleksandr Poklonskyi','DEF',26,66,66,0,0,0,45,40), P('Roman Zubenko','DEF',24,63,63,0,0,0,45,40), P('Vasyl Shved','FV',29,67,67,0,0,0,45,40),
          P('Edward Anyamke','FV',23,65,65,0,0,0,45,40), P('Serhiy Kovalchuk','OS',19,65,65,0,0,0,45,40), P('Lyubomyr Vovchuk','OS',31,64,64,0,0,0,45,40),
          P('Oleh Yavorskyi','DEF',27,63,63,0,0,0,45,40), P('Maksym Feshchuk','FV',15,57,57,0,0,0,45,40), P('Andriy Sapuga','OS',24,64,64,0,0,0,45,40)
        ]
      },
      {
        id: 'UKR_ARS', short: 'ARK', name: 'Arsenal Kyiv', stadium: 'CSKA Kyiv',
        reputation: 65, budget: 3.8, kit1: ['#dc2626', '#1e3a8a'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Vitaliy Reva','KL',26,69,69,0,0,0,45,40), P('Vyacheslav Kernozenko','KL',25,68,68,0,0,'UKR_DYN',45,40), P('Mykola Volosyanko','DEF',29,65,65,0,0,0,45,40),
          P('Serhiy Bilozor','DEF',22,65,65,0,0,0,45,40), P('Oleksandr Maltsev','DEF',25,64,64,0,0,0,45,40), P('Serhiy Zakarlyuka','OS',25,71,71,0,0,0,45,40),
          P('Oleh Polischuk','OS',26,65,65,0,0,0,45,40), P('Valentin Slyusar','OS',23,66,66,0,0,0,45,40), P('Serhiy Konovalov','OS',29,68,68,0,0,0,45,40),
          P('Oleh Venglinskyi','FV',23,69,69,0,0,0,45,40), P('Oleksandr Kosyrin','FV',24,69,69,0,0,0,45,40), P('Emmanuel Okoduwa','FV',17,64,64,0,0,0,45,40),
          P('Viktor Ulyanytskyi','DEF',28,63,63,0,0,0,45,40), P('Andriy Annenkov','DEF',32,64,64,0,0,0,45,40), P('Ruslan Kostyshyn','OS',24,66,66,0,0,0,45,40),
          P('Yuriy Solovyenko','DEF',30,63,63,0,0,0,45,40), P('Serhiy Chernyak','OS',22,63,63,0,0,0,45,40), P('Oleh Yashchuk','FV',23,65,65,0,0,0,45,40)
        ]
      },
      {
        id: 'UKR_KRY', short: 'KRY', name: 'Kryvbas Kryvyi Rih', stadium: 'Metalurh Kryvyi Rih',
        reputation: 64, budget: 3.2, kit1: ['#dc2626', '#ffffff'], kit2: ['#111827', '#dc2626'], pattern: 'plain',
        players: [
          P('Oleksandr Lavrentsov','KL',28,67,67,0,0,0,45,40), P('Ihor Shukhovtsev','KL',30,65,65,0,0,0,45,40), P('Oleksandr Hranovskyi','DEF',25,66,66,0,0,0,45,40),
          P('Volodymyr Yezerskyi','DEF',24,68,68,0,0,0,45,40), P('Oleksandr Zotov','OS',26,67,67,0,0,0,45,40), P('Gennadiy Moroz','OS',26,67,67,0,0,0,45,40),
          P('Serhiy Mizernyi','DEF',26,63,63,0,0,0,45,40), P('Ivan Hecko','FV',33,67,67,0,0,0,45,40), P('Oleksandr Palyanytsya','FV',29,67,67,0,0,0,45,40),
          P('Valeriy Rymshyn','OS',28,64,64,0,0,0,45,40), P('Vitaliy Platonov','DEF',26,63,63,0,0,0,45,40), P('Oleksandr Kovalenko','OS',25,65,65,0,0,0,45,40),
          P('Roman Monaryov','FV',21,65,65,0,0,0,45,40), P('Volodymyr Ponomarenko','OS',28,64,64,0,0,0,45,40), P('Serhiy Yakovenko','OS',26,63,63,0,0,0,45,40),
          P('Andriy Anishchenko','DEF',26,63,63,0,0,0,45,40), P('Dmytro Semchuk','DEF',27,62,62,0,0,0,45,40), P('Yuriy Maksymov','OS',32,68,68,0,0,0,45,40)
        ]
      },
      {
        id: 'UKR_VOR', short: 'VOR', name: 'Vorskla Poltava', stadium: 'Vorskla Stadium',
        reputation: 63, budget: 3, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Andriy Kovtun','KL',33,66,66,0,0,0,45,40), P('Serhiy Dolhanskyi','KL',26,65,65,0,0,0,45,40), P('Vitaliy Kobzar','OS',29,65,65,0,0,0,45,40),
          P('Oleksandr Melashchenko','FV',22,67,67,0,0,0,45,40), P('Ihor Kostyuk','OS',25,66,66,0,0,0,45,40), P('Serhiy Onopko','OS',28,64,64,0,0,0,45,40),
          P('Volodymyr Maziar','FV',23,66,66,0,0,0,45,40), P('Andriy Khomyn','DEF',33,64,64,0,0,0,45,40), P('Oleksandr Omelchuk','OS',27,63,63,0,0,0,45,40),
          P('Serhiy Chuychenko','FV',32,66,66,0,0,0,45,40), P('Vasyl Sachko','FV',26,66,66,0,0,0,45,40), P('Oleh Krasnopyorov','OS',21,63,63,0,0,0,45,40),
          P('Gennadiy Medvedev','DEF',26,64,64,0,0,0,45,40), P('Oleksandr Peresunko','DEF',25,62,62,0,0,0,45,40), P('Dmytro Yesin','OS',21,63,63,0,0,0,45,40),
          P('Yuriy Tselykh','FV',22,64,64,0,0,0,45,40), P('Vitaliy Balytskyi','DEF',23,62,62,0,0,0,45,40), P('Roman Bezus','OS',11,54,54,0,0,0,45,40)
        ]
      },
      {
        id: 'UKR_MAR', short: 'MAR', name: 'Metalurh Mariupol', stadium: 'Illichivets',
        reputation: 63, budget: 3, kit1: ['#1d4ed8', '#dc2626'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Ihor Shukhovtsev','KL',30,66,66,0,0,0,45,40), P('Taras Lutsenko','KL',27,62,62,0,0,0,45,40), P('Serhiy Diryavka','DEF',30,65,65,0,0,0,45,40),
          P('Oleksandr Rykun','OS',23,70,70,0,0,0,45,40), P('Stepan Molokutsko','FV',22,67,67,0,0,0,45,40), P('Oleh Babenko','DEF',32,63,63,0,0,0,45,40),
          P('Yuriy Saka','OS',26,64,64,0,0,0,45,40), P('Andriy Annenkov','DEF',32,63,63,0,0,0,45,40), P('Serhiy Kolesnyk','OS',22,63,63,0,0,0,45,40),
          P('Oleksandr Haidash','FV',33,66,66,0,0,0,45,40), P('Kostyantyn Babych','FV',26,65,65,0,0,0,45,40), P('Serhiy Zakarlyuka','OS',25,67,67,0,0,0,45,40),
          P('Eduard Tsykhmeystruk','OS',28,67,67,0,0,0,45,40), P('Vitaliy Pantilov','OS',31,63,63,0,0,0,45,40), P('Serhiy Klyuchyk','DEF',27,62,62,0,0,0,45,40),
          P('Mykhaylo Potskhveriya','FV',26,64,64,0,0,0,45,40), P('Oleh Taran','DEF',24,61,61,0,0,0,45,40), P('Artem Yesypov','OS',22,61,61,0,0,0,45,40)
        ]
      },
      {
        id: 'UKR_OLE', short: 'OLE', name: 'Polihraftekhnika', stadium: 'Nika Stadium',
        reputation: 59, budget: 2.2, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'plain',
        players: [
          P('Taras Chopyk','KL',29,63,63,0,0,0,45,40), P('Yevhen Nemodruk','KL',29,60,60,0,0,0,45,40), P('Serhiy Chuychenko','FV',32,65,65,0,0,0,45,40),
          P('Volodymyr Sharan','OS',30,64,64,0,0,0,45,40), P('Oleksandr Babych','DEF',22,61,61,0,0,0,45,40), P('Vadym Zhukov','DEF',27,60,60,0,0,0,45,40),
          P('Viktor Mhlynets','OS',38,61,61,0,0,0,45,40), P('Ihor Plotko','OS',35,61,61,0,0,0,45,40), P('Oleksandr Kozakevych','FV',26,63,63,0,0,0,45,40),
          P('Maksym Shatskikh','FV',23,64,64,0,0,0,45,40), P('Yuriy Mokrytskyi','DEF',31,61,61,0,0,0,45,40), P('Serhiy Pervushin','FV',31,62,62,0,0,0,45,40),
          P('Oleksandr Martynenko','OS',24,60,60,0,0,0,45,40), P('Volodymyr Maksymov','DEF',25,60,60,0,0,0,45,40), P('Andriy Kravchenko','OS',23,59,59,0,0,0,45,40),
          P('Oleh Zhylin','DEF',30,60,60,0,0,0,45,40), P('Ruslan Yarosh','OS',22,60,60,0,0,0,45,40), P('Vitaliy Pervak','DEF',27,60,60,0,0,0,45,40)
        ]
      },
      {
        id: 'UKR_ZAK', short: 'ZAK', name: 'Zakarpattia Uzhhorod', stadium: 'Avanhard',
        reputation: 58, budget: 2, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Dmytro Babenko','KL',23,61,61,0,0,0,45,40), P('Serhiy Velychko','KL',25,60,60,0,0,0,45,40), P('Mykhaylo Kopynets','DEF',26,60,60,0,0,0,45,40),
          P('Vasyl Kobin','OS',16,58,58,0,0,0,45,40), P('Myroslav Bundash','OS',24,63,63,0,0,0,45,40), P('Oleksandr Pischur','FV',20,62,62,0,0,0,45,40),
          P('Valentyn Slyusar','OS',23,63,63,0,0,0,45,40), P('Ihor Prokopchuk','DEF',27,60,60,0,0,0,45,40), P('Yuriy Shturko','FV',17,58,58,0,0,0,45,40),
          P('Volodymyr Kornutyak','DEF',24,59,59,0,0,0,45,40), P('Taras Ilnytskyi','DEF',18,59,59,0,0,0,45,40), P('Serhiy Bogunov','OS',28,61,61,0,0,0,45,40),
          P('Ruslan Ermolenko','FV',24,61,61,0,0,0,45,40), P('Oleksandr Cherevko','DEF',25,59,59,0,0,0,45,40), P('Andriy Hryshchenko','FV',26,61,61,0,0,0,45,40),
          P('Mykhaylo Humenyuk','OS',24,59,59,0,0,0,45,40), P('Vladyslav Mykulyak','OS',17,57,57,0,0,0,45,40), P('Ivan Slyvka','DEF',26,59,59,0,0,0,45,40)
        ]
      }
    ]
  });
})(window.FGM);

