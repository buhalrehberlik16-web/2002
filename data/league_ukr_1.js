(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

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
          P('Yuriy Virt','KL',27,74), P('Wojciech Kowalewski','KL',24,73), P('Dainius Gleveckas','DEF',24,72),
          P('Assane N\'Diaye','DEF',27,73), P('Mykhaylo Starostyak','DEF',27,73), P('Daniel Florea','DEF',25,73),
          P('Serhiy Popov','DEF',30,72), P('Predrag Pažin','DEF',28,71), P('Anatoliy Tymoshchuk','OS',22,79),
          P('Hennadiy Zubov','OS',23,76), P('Mariusz Lewandowski','OS',22,75), P('Alexei Bakharev','OS',24,73),
          P('Igor Duljaj','OS',21,74), P('Marian Aliuță','OS',23,74), P('Andriy Vorobey','FV',22,78),
          P('Julius Aghahowa','FV',19,78), P('Brandão','FV',21,75), P('Olexiy Belik','FV',20,74)
        ]
      },
      {
        id: 'UKR_DYN', short: 'DYN', name: 'Dynamo Kyiv', stadium: 'Lobanovskyi Dynamo',
        reputation: 80, budget: 13, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1d4ed8', '#ffffff'], pattern: 'diag',
        players: [
          P('Oleksandr Shovkovskyi','KL',26,80), P('Vitaliy Reva','KL',26,74), P('Andriy Nesmachnyi','DEF',22,75),
          P('Vladyslav Vashchuk','DEF',26,78), P('Oleksandr Holovko','DEF',29,76), P('Serhiy Fedorov','DEF',26,74),
          P('Yuriy Dmytrulin','DEF',26,74), P('Goran Gavrančić','DEF',23,76), P('Andriy Husin','OS',28,77),
          P('Valyantsin Byalkevich','OS',28,80), P('Alyaksandr Khatskevich','OS',27,76), P('Tiberiu Ghioane','OS',20,73),
          P('Florin Cernat','OS',21,76), P('Georgi Peev','OS',22,74), P('Diogo Rincón','OS',21,74),
          P('Maksim Shatskikh','FV',23,79), P('Lucky Idahor','FV',21,73), P('Oleksandr Melashchenko','FV',22,73)
        ]
      },
      {
        id: 'UKR_MDO', short: 'MDO', name: 'Metalurh Donetsk', stadium: 'Metalurh Stadium',
        reputation: 69, budget: 6, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Andriy Nikitin','KL',29,69), P('Yuriy Virt','KL',27,67), P('Vyacheslav Checher','DEF',20,69),
          P('Oleksandr Zotov','OS',26,70), P('Volodymyr Yaksmanitskyi','DEF',24,68), P('Serhiy Shyshchenko','OS',24,72),
          P('Volodymyr Pyatenko','DEF',27,67), P('Oleksandr Kovalenko','OS',25,68), P('Yuriy Seleznyov','OS',25,69),
          P('Roman Pylypchuk','FV',34,67), P('Serhiy Atelkin','FV',29,70), P('Serhiy Tkachenko','OS',22,69),
          P('Albert Kotsar','DEF',26,66), P('Oleksandr Voskoboynyk','FV',25,67), P('Yaya Touré','OS',18,68),
          P('Georgi Demetradze','FV',24,72), P('Ilia Kandelaki','DEF',19,64), P('Andriy Konyushenko','DEF',24,66)
        ]
      },
      {
        id: 'UKR_MZA', short: 'MZA', name: 'Metalurh Zaporizhzhia', stadium: 'Slavutych-Arena',
        reputation: 67, budget: 4, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Andriy Hlushchenko','KL',27,68), P('Stanislav Bohush','KL',17,60), P('Andriy Demchenko','OS',25,68),
          P('Valentin Poltavets','OS',26,70), P('Ihor Luchkevych','OS',33,67), P('Oleh Ratyi','DEF',31,66),
          P('Oleksandr Melnychenko','DEF',27,65), P('Oleksandr Chyzhevskyi','DEF',30,67), P('Armen Akopyan','OS',21,67),
          P('Fabio Pereira','OS',24,68), P('Oleh Matvyeyev','FV',31,68), P('Oleksandr Spivak','OS',26,67),
          P('Vadym Melnyk','DEF',21,64), P('Taras Stepanenko','OS',12,55), P('Uroš Milosavljević','OS',19,64),
          P('Ruslan Bidnenko','OS',20,64), P('Dmytro Chyhrynskyi','DEF',14,57), P('Serhiy Klyuchyk','OS',27,64)
        ]
      },
      {
        id: 'UKR_MET', short: 'MKH', name: 'Metalist Kharkiv', stadium: 'Metalist OSC',
        reputation: 66, budget: 4, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Oleksandr Horyainov','KL',26,70), P('Ihor Shukhovtsev','KL',30,65), P('Ivan Hecko','FV',33,69),
          P('Oleksandr Palyanytsya','FV',29,69), P('Vitaliy Pushkutsa','FV',26,68), P('Serhiy Mizin','OS',28,69),
          P('Ruslan Kostyshyn','OS',24,67), P('Dmytro Topchiev','OS',34,66), P('Vadym Kharkivskyi','DEF',26,65),
          P('Viktor Ivanenko','DEF',30,65), P('Serhiy Kovalets','OS',32,68), P('Oleg Pecheriy','DEF',27,64),
          P('Oleksandr Kucher','DEF',18,62), P('Andriy Berezovchuk','DEF',20,63), P('Serhiy Kandaurov','OS',29,67),
          P('Vitaliy Rudytskyi','DEF',27,63), P('Roman Hryhorchuk','FV',36,64), P('Yevhen Nazarov','OS',29,65)
        ]
      },
      {
        id: 'UKR_DNI', short: 'DNI', name: 'Dnipro Dnipropetrovsk', stadium: 'Meteor Stadium',
        reputation: 71, budget: 6.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Mykola Medin','KL',29,71), P('Artem Kusliy','KL',20,65), P('Volodymyr Yezerskyi','DEF',24,72),
          P('Andriy Rusol','DEF',18,68), P('Serhiy Matyukhin','DEF',22,68), P('Oleksandr Poklonskyi','DEF',26,68),
          P('Dmytro Mykhaylenko','OS',28,71), P('Ruslan Rotan','OS',19,73), P('Oleh Shelayev','OS',24,72),
          P('Serhiy Nazarenko','OS',21,72), P('Valentin Moskvin','OS',33,67), P('Serhiy Kornilenko','FV',18,67),
          P('Oleh Venhlinskyi','FV',23,72), P('Oleksandr Haidash','FV',33,68), P('Oleksandr Kosyrin','FV',24,71),
          P('Volodymyr Gerashchenko','DEF',33,66), P('Roman Maksymyuk','OS',27,70), P('Ihor Kostyuk','OS',25,68)
        ]
      },
      {
        id: 'UKR_TAV', short: 'TAV', name: 'Tavriya Simferopol', stadium: 'Lokomotiv Simferopol',
        reputation: 64, budget: 3, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Maksym Levytskyi','KL',28,67), P('Serhiy Velychko','KL',25,62), P('Oleksandr Haidash','FV',33,68),
          P('Vasyl Gigiadze','FV',24,70), P('Oleksandr Holovko','DEF',27,64), P('Ihor Cherevchenko','DEF',27,65),
          P('Serhiy Yesin','OS',26,65), P('Edmar','OS',21,67), P('Andriy Donets','DEF',20,62),
          P('Maksym Krypak','OS',23,62), P('Oleksandr Mytrofanov','OS',23,63), P('Oleksandr Zarutskyi','DEF',26,62),
          P('Serhiy Klyuchyk','OS',27,62), P('Aleksei Osipov','FV',25,65), P('Volodymyr Gomenyuk','FV',16,58),
          P('Yuriy Piskun','DEF',24,61), P('Andriy Oparin','OS',32,63), P('Vitaliy Smirnov','DEF',23,61)
        ]
      },
      {
        id: 'UKR_KAR', short: 'KAR', name: 'Karpaty Lviv', stadium: 'Ukraina Stadium',
        reputation: 66, budget: 3.5, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Bohdan Strontsytskyi','KL',33,68), P('Andriy Tlumak','KL',22,64), P('Serhiy Mizin','OS',28,69),
          P('Roman Tolochko','DEF',32,65), P('Yuriy Benyo','DEF',27,67), P('Serhiy Danilovskyi','OS',20,64),
          P('Ihor Khudobyak','OS',16,59), P('Volodymyr Sharan','OS',30,66), P('Taras Kabanov','FV',20,66),
          P('Oleksandr Poklonskyi','DEF',26,66), P('Roman Zubenko','DEF',24,63), P('Vasyl Shved','FV',29,67),
          P('Edward Anyamke','FV',23,65), P('Serhiy Kovalchuk','OS',19,65), P('Lyubomyr Vovchuk','OS',31,64),
          P('Oleh Yavorskyi','DEF',27,63), P('Maksym Feshchuk','FV',15,57), P('Andriy Sapuga','OS',24,64)
        ]
      },
      {
        id: 'UKR_ARS', short: 'ARK', name: 'Arsenal Kyiv', stadium: 'CSKA Kyiv',
        reputation: 65, budget: 3.8, kit1: ['#dc2626', '#1e3a8a'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Vitaliy Reva','KL',26,69), P('Vyacheslav Kernozenko','KL',25,68), P('Mykola Volosyanko','DEF',29,65),
          P('Serhiy Bilozor','DEF',22,65), P('Oleksandr Maltsev','DEF',25,64), P('Serhiy Zakarlyuka','OS',25,71),
          P('Oleh Polischuk','OS',26,65), P('Valentin Slyusar','OS',23,66), P('Serhiy Konovalov','OS',29,68),
          P('Oleh Venglinskyi','FV',23,69), P('Oleksandr Kosyrin','FV',24,69), P('Emmanuel Okoduwa','FV',17,64),
          P('Viktor Ulyanytskyi','DEF',28,63), P('Andriy Annenkov','DEF',32,64), P('Ruslan Kostyshyn','OS',24,66),
          P('Yuriy Solovyenko','DEF',30,63), P('Serhiy Chernyak','OS',22,63), P('Oleh Yashchuk','FV',23,65)
        ]
      },
      {
        id: 'UKR_KRY', short: 'KRY', name: 'Kryvbas Kryvyi Rih', stadium: 'Metalurh Kryvyi Rih',
        reputation: 64, budget: 3.2, kit1: ['#dc2626', '#ffffff'], kit2: ['#111827', '#dc2626'], pattern: 'plain',
        players: [
          P('Oleksandr Lavrentsov','KL',28,67), P('Ihor Shukhovtsev','KL',30,65), P('Oleksandr Hranovskyi','DEF',25,66),
          P('Volodymyr Yezerskyi','DEF',24,68), P('Oleksandr Zotov','OS',26,67), P('Gennadiy Moroz','OS',26,67),
          P('Serhiy Mizernyi','DEF',26,63), P('Ivan Hecko','FV',33,67), P('Oleksandr Palyanytsya','FV',29,67),
          P('Valeriy Rymshyn','OS',28,64), P('Vitaliy Platonov','DEF',26,63), P('Oleksandr Kovalenko','OS',25,65),
          P('Roman Monaryov','FV',21,65), P('Volodymyr Ponomarenko','OS',28,64), P('Serhiy Yakovenko','OS',26,63),
          P('Andriy Anishchenko','DEF',26,63), P('Dmytro Semchuk','DEF',27,62), P('Yuriy Maksymov','OS',32,68)
        ]
      },
      {
        id: 'UKR_VOR', short: 'VOR', name: 'Vorskla Poltava', stadium: 'Vorskla Stadium',
        reputation: 63, budget: 3, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Andriy Kovtun','KL',33,66), P('Serhiy Dolhanskyi','KL',26,65), P('Vitaliy Kobzar','OS',29,65),
          P('Oleksandr Melashchenko','FV',22,67), P('Ihor Kostyuk','OS',25,66), P('Serhiy Onopko','OS',28,64),
          P('Volodymyr Maziar','FV',23,66), P('Andriy Khomyn','DEF',33,64), P('Oleksandr Omelchuk','OS',27,63),
          P('Serhiy Chuychenko','FV',32,66), P('Vasyl Sachko','FV',26,66), P('Oleh Krasnopyorov','OS',21,63),
          P('Gennadiy Medvedev','DEF',26,64), P('Oleksandr Peresunko','DEF',25,62), P('Dmytro Yesin','OS',21,63),
          P('Yuriy Tselykh','FV',22,64), P('Vitaliy Balytskyi','DEF',23,62), P('Roman Bezus','OS',11,54)
        ]
      },
      {
        id: 'UKR_MAR', short: 'MAR', name: 'Metalurh Mariupol', stadium: 'Illichivets',
        reputation: 63, budget: 3, kit1: ['#1d4ed8', '#dc2626'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Ihor Shukhovtsev','KL',30,66), P('Taras Lutsenko','KL',27,62), P('Serhiy Diryavka','DEF',30,65),
          P('Oleksandr Rykun','OS',23,70), P('Stepan Molokutsko','FV',22,67), P('Oleh Babenko','DEF',32,63),
          P('Yuriy Saka','OS',26,64), P('Andriy Annenkov','DEF',32,63), P('Serhiy Kolesnyk','OS',22,63),
          P('Oleksandr Haidash','FV',33,66), P('Kostyantyn Babych','FV',26,65), P('Serhiy Zakarlyuka','OS',25,67),
          P('Eduard Tsykhmeystruk','OS',28,67), P('Vitaliy Pantilov','OS',31,63), P('Serhiy Klyuchyk','DEF',27,62),
          P('Mykhaylo Potskhveriya','FV',26,64), P('Oleh Taran','DEF',24,61), P('Artem Yesypov','OS',22,61)
        ]
      },
      {
        id: 'UKR_OLE', short: 'OLE', name: 'Polihraftekhnika', stadium: 'Nika Stadium',
        reputation: 59, budget: 2.2, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'plain',
        players: [
          P('Taras Chopyk','KL',29,63), P('Yevhen Nemodruk','KL',29,60), P('Serhiy Chuychenko','FV',32,65),
          P('Volodymyr Sharan','OS',30,64), P('Oleksandr Babych','DEF',22,61), P('Vadym Zhukov','DEF',27,60),
          P('Viktor Mhlynets','OS',38,61), P('Ihor Plotko','OS',35,61), P('Oleksandr Kozakevych','FV',26,63),
          P('Maksym Shatskikh','FV',23,64), P('Yuriy Mokrytskyi','DEF',31,61), P('Serhiy Pervushin','FV',31,62),
          P('Oleksandr Martynenko','OS',24,60), P('Volodymyr Maksymov','DEF',25,60), P('Andriy Kravchenko','OS',23,59),
          P('Oleh Zhylin','DEF',30,60), P('Ruslan Yarosh','OS',22,60), P('Vitaliy Pervak','DEF',27,60)
        ]
      },
      {
        id: 'UKR_ZAK', short: 'ZAK', name: 'Zakarpattia Uzhhorod', stadium: 'Avanhard',
        reputation: 58, budget: 2, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Dmytro Babenko','KL',23,61), P('Serhiy Velychko','KL',25,60), P('Mykhaylo Kopynets','DEF',26,60),
          P('Vasyl Kobin','OS',16,58), P('Myroslav Bundash','OS',24,63), P('Oleksandr Pischur','FV',20,62),
          P('Valentyn Slyusar','OS',23,63), P('Ihor Prokopchuk','DEF',27,60), P('Yuriy Shturko','FV',17,58),
          P('Volodymyr Kornutyak','DEF',24,59), P('Taras Ilnytskyi','DEF',18,59), P('Serhiy Bogunov','OS',28,61),
          P('Ruslan Ermolenko','FV',24,61), P('Oleksandr Cherevko','DEF',25,59), P('Andriy Hryshchenko','FV',26,61),
          P('Mykhaylo Humenyuk','OS',24,59), P('Vladyslav Mykulyak','OS',17,57), P('Ivan Slyvka','DEF',26,59)
        ]
      }
    ]
  });
})(window.FGM);