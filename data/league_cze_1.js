(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

  FGM.Registry.registerCountry({
    id: 'CZE', name: { tr: 'Çekya', en: 'Czech Republic' },
    isEuropean: true, uefaRank: 13, clSpots: 2, uefaSpots: 2
  });

  FGM.Registry.registerLeague({
    id: 'CZE_1', countryId: 'CZE', tier: 1,
    name: { tr: 'Çekya Gambrinus Liga', en: 'Czech First League' },
    reputation: 74, relegationCount: 2,
    clubs: [
      {
        id: 'CZE_LIB', short: 'LIB', name: 'Slovan Liberec', stadium: 'U Nisy',
        reputation: 74, budget: 5.5, kit1: ['#38bdf8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Antonín Kinský','KL',26,76), P('Zbyněk Hauzr','KL',28,65), P('Bohuslav Pilný','DEF',28,68),
          P('Tomáš Janů','DEF',27,70), P('Petr Johana','DEF',24,72), P('Martin Zbončák','DEF',26,70),
          P('Lukáš Zelenka','OS',21,71), P('Jan Polák','OS',20,73), P('David Langer','OS',25,70),
          P('Ivan Hodúr','OS',21,71), P('Baffour Gyan','FV',21,73), P('Jiří Štajner','FV',25,79),
          P('Václav Koloušek','OS',25,74), P('Jan Nezmar','FV',24,74), P('Miroslav Holeňák','DEF',25,71),
          P('Tomáš Zápotočný','DEF',21,67), P('Filip Hološko','FV',17,64), P('Petr Papoušek','OS',24,69)
        ]
      },
      {
        id: 'CZE_SPA', short: 'SPA', name: 'Sparta Prague', stadium: 'Letná',
        reputation: 78, budget: 8, kit1: ['#991b1b', '#ffffff'], kit2: ['#facc15', '#991b1b'], pattern: 'plain',
        players: [
          P('Petr Čech','KL',19,81), P('Jaromír Blažek','KL',28,74), P('Tomáš Hübschman','DEF',20,75),
          P('Jiří Novotný','DEF',31,75), P('Zdeněk Grygera','DEF',21,78), P('Vladimír Labant','DEF',27,75),
          P('Radoslav Kováč','DEF',21,72), P('Jan Flachbart','DEF',23,69), P('Jiří Jarošík','OS',23,79),
          P('Lukáš Zelenka','OS',21,75), P('Martin Hašek','OS',31,74), P('Karel Poborský','OS',29,80),
          P('Libor Sionko','OS',24,76), P('Radek Mynář','OS',26,70), P('Marek Kincl','FV',28,74),
          P('Vratislav Lokvenc','FV',27,77), P('Michal Pospíšil','FV',22,70), P('Tomáš Jun','FV',18,71)
        ]
      },
      {
        id: 'CZE_ZIZ', short: 'ZIZ', name: 'Viktoria Žižkov', stadium: 'Seifertova',
        reputation: 68, budget: 3.2, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Petr Pižanowski','KL',27,69), P('Aleš Hruška','KL',15,57), P('Maroš Klimpl','DEF',21,67),
          P('Jan Buryán','DEF',24,66), P('Tomáš Hunal','DEF',28,67), P('Miroslav Mlejnek','DEF',25,65),
          P('Aleš Pikl','OS',26,69), P('Marcel Sabou','OS',36,66), P('Luděk Stracený','OS',24,68),
          P('Roman Janoušek','OS',25,65), P('Kennedy Chihuri','OS',32,68), P('Tomáš Oravec','FV',21,69),
          P('Petr Švancara','FV',23,70), P('Pavel Kuka','FV',33,70), P('Jiří Sabou','OS',26,66),
          P('Marek Kulič','FV',25,69), P('Radek Šírl','OS',20,66), P('Michal Ščasný','DEF',23,64)
        ]
      },
      {
        id: 'CZE_BOH', short: 'BOH', name: 'Bohemians Prague', stadium: 'Ďolíček',
        reputation: 67, budget: 2.8, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Kamil Čontofalský','KL',23,71), P('Radek Sňozík','KL',25,63), P('Marek Nikl','DEF',25,67),
          P('Pavel Mareš','DEF',25,69), P('Jiří Novák','DEF',27,64), P('Lukáš Hartig','FV',25,69),
          P('Karol Kisel','OS',24,70), P('Jan Rajnoch','DEF',19,64), P('Tomáš Poláček','OS',21,65),
          P('Radek Šírl','OS',20,66), P('Martin Horák','DEF',20,64), P('Kamil Matuszny','OS',26,64),
          P('Dalibor Slezák','FV',31,66), P('Marcel Melecký','FV',28,65), P('Petr Jendruščák','OS',23,63),
          P('David Zoubek','OS',27,64), P('Ondřej Szabo','DEF',22,61), P('Tomáš Michal','FV',24,63)
        ]
      },
      {
        id: 'CZE_SLA', short: 'SLA', name: 'Slavia Prague', stadium: 'Strahov',
        reputation: 75, budget: 6.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#111827', '#ffffff'], pattern: 'half',
        players: [
          P('Radek Černý','KL',27,76), P('Michal Václavík','KL',25,66), P('Adam Petrouš','DEF',23,73),
          P('Martin Müller','DEF',31,71), P('Radek Bejbl','DEF',29,75), P('Lukáš Došek','DEF',23,72),
          P('Tomáš Došek','FV',23,75), P('David Kalivoda','OS',19,66), P('Richard Dostálek','OS',27,74),
          P('Štěpán Vachoušek','OS',22,74), P('Rudolf Skácel','OS',22,73), P('Pavel Kuka','FV',33,76),
          P('Tomáš Hrdlička','OS',19,65), P('Ivo Ulich','OS',26,73), P('Karel Piták','OS',21,71),
          P('Adauto','FV',20,70), P('Evandro Adauto','FV',21,69), P('Martin Latka','DEF',16,62)
        ]
      },
      {
        id: 'CZE_BAN', short: 'BAN', name: 'Baník Ostrava', stadium: 'Bazaly',
        reputation: 68, budget: 3.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Jan Laštůvka','KL',19,70), P('Vít Baránek','KL',27,64), P('René Bolf','DEF',27,74),
          P('Zdeněk Pospěch','DEF',22,68), P('Marek Jankulovski','DEF',24,72), P('Radoslav Látal','OS',31,71),
          P('Martin Čížek','OS',27,69), P('Lubomír Kubica','OS',22,66), P('Radek Slončík','OS',28,69),
          P('Milan Baroš','FV',19,77), P('Marek Heinz','FV',24,72), P('Martin Lukeš','OS',23,70),
          P('Pavel Besta','DEF',19,64), P('Rostislav Kiša','OS',22,65), P('Mario Lička','OS',19,64),
          P('Martin Svěrkoš','FV',17,64), P('David Bystroň','DEF',18,63), P('Michal Papadopulos','FV',16,60)
        ]
      },
      {
        id: 'CZE_TEP', short: 'TEP', name: 'FK Teplice', stadium: 'Na Stínadlech',
        reputation: 67, budget: 3.5, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Tomáš Poštulka','KL',27,70), P('Patrik Kolář','KL',19,61), P('Pavel Horváth','OS',26,74),
          P('Pavel Verbíř','OS',28,73), P('Petr Voříšek','DEF',22,67), P('Michal Doležal','OS',24,66),
          P('Zdeněk Bečka','DEF',31,66), P('Karel Rada','DEF',30,70), P('Miroslav Rada','DEF',25,66),
          P('Petr Benát','OS',21,64), P('Dušan Tesařík','OS',26,65), P('Vladimír Leitner','DEF',27,66),
          P('Henrich Benčík','FV',22,68), P('Aleš Pikl','OS',26,66), P('Martin Klein','DEF',17,61),
          P('Tomáš Hunal','DEF',28,65), P('Marián Řízek','FV',25,65), P('Jan Rezek','FV',19,64)
        ]
      },
      {
        id: 'CZE_BRN', short: 'BRN', name: '1. FC Brno', stadium: 'Za Lužánkami',
        reputation: 66, budget: 3, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Luboš Přibyl','KL',36,66), P('Tomáš Belic','KL',23,63), P('Petr Křivánek','DEF',31,66),
          P('Jan Trousil','DEF',25,65), P('Aleš Schuster','DEF',19,62), P('Martin Živný','DEF',20,63),
          P('Petr Švancara','FV',23,69), P('Zdeněk Valnoha','OS',28,65), P('Milan Pacanda','FV',23,68),
          P('Libor Došek','FV',23,69), P('Pavel Zavadil','OS',23,65), P('Patrik Siegl','OS',25,66),
          P('Marek Zúbek','OS',26,68), P('Tomáš Abrahám','OS',22,64), P('Tomáš Polách','OS',24,64),
          P('Karel Kroupa','FV',21,63), P('Roman Drga','DEF',24,62), P('Lukáš Vácha','OS',12,53)
        ]
      },
      {
        id: 'CZE_SIG', short: 'SIG', name: 'Sigma Olomouc', stadium: 'Andrův',
        reputation: 67, budget: 3.2, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Martin Vaniak','KL',30,72), P('Tomáš Lovásik','KL',27,63), P('Tomáš Ujfaluši','DEF',23,72),
          P('Radim Kučera','DEF',27,70), P('Roman Hubník','DEF',17,62), P('Michal Kovář','DEF',27,66),
          P('Radoslav Kováč','DEF',21,68), P('Stanislav Vlček','FV',25,71), P('David Rozehnal','DEF',21,69),
          P('Aleš Urbánek','OS',21,66), P('Tomáš Randa','OS',27,66), P('Miroslav Baranek','OS',28,69),
          P('Michal Hubník','FV',18,62), P('Patrik Siegl','OS',25,66), P('Pavel Hapal','OS',32,70),
          P('Luboš Reiter','FV',26,69), P('David Kobylík','OS',20,66), P('Martin Vyskočil','OS',18,61)
        ]
      },
      {
        id: 'CZE_JAB', short: 'JAB', name: 'FK Jablonec 97', stadium: 'Střelnice',
        reputation: 64, budget: 2.6, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Petr Kouba','KL',31,70), P('Michal Špit','KL',26,64), P('Jiří Vávra','DEF',26,64),
          P('Marek Kulič','FV',25,68), P('Tomáš Čížek','OS',22,66), P('Tomáš Michálek','OS',23,65),
          P('Luboš Loučka','OS',19,62), P('Pavel Eliáš','DEF',14,55), P('Radim Nečas','OS',32,66),
          P('Richard Hrotek','DEF',28,63), P('Pavel Jirousek','OS',28,64), P('Josef Obajdin','OS',30,66),
          P('Petr Smíšek','FV',23,64), P('David Lafata','FV',19,64), P('Martin Švejnoha','DEF',23,63),
          P('Jaroslav Hřebík','DEF',26,61), P('Miroslav Miller','KL',21,61), P('Vojtěch Schulmeister','FV',18,59)
        ]
      },
      {
        id: 'CZE_PRI', short: 'PRI', name: 'Marila Příbram', stadium: 'Na Litavce',
        reputation: 64, budget: 2.5, kit1: ['#16a34a', '#111827'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Radek Sňozík','KL',25,65), P('Oldřich Pařízek','KL',29,63), P('Horst Siegl','FV',32,72),
          P('Radek Krejčík','DEF',27,64), P('Jiří Novotný','DEF',31,66), P('Marek Kulič','FV',25,67),
          P('Tomáš Zápotočný','DEF',21,64), P('Antonín Mlejnský','DEF',28,64), P('Lukáš Jarolím','OS',25,68),
          P('Rudolf Otepka','OS',27,67), P('Vítězslav Tuma','FV',30,68), P('Ivan Čabala','OS',27,63),
          P('František Koubek','FV',31,65), P('Martin Hašek','OS',31,66), P('Petr Šíma','OS',18,60),
          P('Jan Šimák','OS',22,68), P('Daniel Huňa','FV',22,63), P('Michal Macek','DEF',20,61)
        ]
      },
      {
        id: 'CZE_SYN', short: 'SYN', name: '1. FC Synot', stadium: 'Městský Stadion',
        reputation: 63, budget: 2.5, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1d4ed8', '#ffffff'], pattern: 'plain',
        players: [
          P('Petr Drobisz','KL',25,66), P('Miroslav Hrdina','KL',27,61), P('Petr Švancara','FV',23,66),
          P('Michal Kadlec','DEF',16,60), P('Miroslav Kadlec','DEF',37,69), P('Jiří Kowalík','FV',23,68),
          P('Tomáš Polách','OS',24,65), P('Libor Soldán','DEF',27,63), P('Petr Čoupek','DEF',19,61),
          P('Jan Palinek','DEF',32,64), P('Milan Petržela','OS',18,62), P('Luboš Blaha','FV',22,65),
          P('Pavel Němčický','DEF',24,63), P('Marek Kostoláni','OS',26,62), P('Václav Činčala','FV',26,64),
          P('Roman Hogen','FV',30,65), P('Aleš Besta','FV',18,61), P('Ondřej Herzán','OS',20,62)
        ]
      },
      {
        id: 'CZE_HRA', short: 'HRA', name: 'Hradec Králové', stadium: 'Všesportovní',
        reputation: 61, budget: 2, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Karel Podhajský','KL',28,64), P('Martin Svoboda','KL',26,60), P('Pavel Černý','FV',38,65),
          P('Michal Šmarda','DEF',29,63), P('David Zoubek','OS',27,64), P('Jan Kraus','FV',22,64),
          P('Tomáš Bouška','OS',23,62), P('Adrian Rolko','DEF',22,63), P('Jaroslav Dvořák','OS',25,62),
          P('Miroslav Zemánek','DEF',27,62), P('Vladimír Chaloupka','OS',25,61), P('Lukáš Zelenka','OS',21,63),
          P('Pavel Krmaš','DEF',21,63), P('Roman Gibala','OS',27,62), P('Tomáš Piták','FV',21,62),
          P('Václav Pilař','OS',12,53), P('Michal Lesák','DEF',25,61), P('Martin Vaniak','KL',30,62)
        ]
      },
      {
        id: 'CZE_BLS', short: 'BLS', name: 'Chmel Blšany', stadium: 'Blšany',
        reputation: 61, budget: 2, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Aleš Chvalovský','KL',22,66), P('Tomáš Grigar','KL',18,60), P('Jiří Němec','OS',35,70),
          P('Daniel Pudil','OS',15,57), P('Jan Velkoborský','DEF',25,65), P('Lukáš Pleško','DEF',24,63),
          P('Patrik Gedeon','OS',26,66), P('Radek Šírl','OS',20,64), P('Michal Pospíšil','FV',22,65),
          P('Tomáš Pešír','FV',20,63), P('Günter Bittengel','OS',35,64), P('Roman Týce','OS',24,65),
          P('Pavel Devátý','OS',22,62), P('Martin Ščasný','DEF',23,62), P('Ondřej Kušnír','DEF',17,58),
          P('Jakub Hottek','OS',21,61), P('Petr Vrabec','OS',38,61), P('Miroslav Svozil','FV',26,62)
        ]
      },
      {
        id: 'CZE_DRN', short: 'DRN', name: 'FK Drnovice', stadium: 'Sportovní Areál',
        reputation: 62, budget: 2.2, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Martin Vaniak','KL',30,66), P('Radovan Král','KL',24,60), P('Miroslav Holeňák','DEF',25,66),
          P('Zdeněk Grygera','DEF',21,67), P('René Formánek','DEF',26,63), P('Petr Veselý','DEF',30,64),
          P('Radek Slončík','OS',28,65), P('Luboš Kubík','DEF',37,65), P('Michal Nehoda','OS',25,64),
          P('Vítězslav Tuma','FV',30,67), P('Marcel Cupák','FV',27,65), P('Tomáš Randa','OS',27,64),
          P('Josef Jindřišek','OS',20,61), P('Roman Fischer','DEF',18,60), P('Marek Kulič','FV',25,65),
          P('Pavel Zavadil','OS',23,63), P('Jan Gruber','FV',25,62), P('Zdeněk Šenkeřík','FV',20,62)
        ]
      },
      {
        id: 'CZE_OPA', short: 'OPA', name: 'SFC Opava', stadium: 'Městský Opava',
        reputation: 60, budget: 1.8, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'stripe',
        players: [
          P('Michal Kosmál','KL',25,63), P('Petr Vašek','KL',22,60), P('Aleš Rozsypal','DEF',25,61),
          P('Jan Baránek','DEF',31,63), P('Zdeněk Pospěch','DEF',22,65), P('Libor Kozák','FV',12,53),
          P('Pavel Harazim','OS',26,62), P('Radim Grussmann','OS',28,63), P('Marek Poštulka','FV',31,64),
          P('Lukáš Magera','FV',18,60), P('Roman Janoušek','OS',25,62), P('Martin Metelka','OS',26,62),
          P('Alois Grussmann','OS',37,63), P('Radek Onderka','FV',28,64), P('Pavel Kukol','DEF',24,61),
          P('Tomáš Pečenka','DEF',23,60), P('Jakub Kafka','KL',24,59), P('František Metelka','OS',21,61)
        ]
      }
    ]
  });
})(window.FGM);