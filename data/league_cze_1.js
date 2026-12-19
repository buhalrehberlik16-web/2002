(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep, status, secPen) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40, status: status||4, secPen: secPen||0 });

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
          P('Antonín Kinský','KL',26,75,76,0,174336,0,73,63,1,0),P('Zbyněk Hauzr','KL',28,74,76,0,317059,0,73,55,2,0),P('Petr Johana','DEF',24,75,79,0,362605,0,79,70,1,0),P('Bohuslav Pilný','DEF',28,74,77,0,289511,0,76,68,1,0),P('Jozef Valachovic','DEF',25,72,74,0,397777,0,74,67,1,0),P('Vlastimil Vidlicka','DEF',20,64,85,0,148261,0,68,60,1,0),P('Roman Klimes','DEF',28,56,57,0,0,0,60,37,2,0),P('Jiri Kostriba','DEF',23,50,54,0,0,0,52,37,3,0),P('Miroslav Holeňák','OS',25,77,78,0,411421,0,75,66,1,0),P('Tomáš Janů','OS',27,76,78,0,415949,0,75,66,1,0),P('David Langer','OS',25,72,75,0,304963,0,73,64,1,0),P('Robert Neumann','OS',28,72,74,0,382750,0,73,62,2,0),P('Ivan Hodúr','OS',21,72,76,0,252871,0,71,55,1,0),P('Jan Marosi','OS',35,61,72,0,0,0,57,37,2,0),P('Ales Paldrman','OS',20,55,61,0,0,0,43,37,3,0),P('Jan Obermajer','OS',19,46,48,0,0,0,43,37,3,0),P('Jiří Štajner','FV',25,76,79,0,660988,0,77,68,1,0),P('Baffour Gyan','FV',21,72,79,0,658136,0,74,66,1,0),P('Vladimir Kozuch','FV',25,68,72,0,437182,0,73,64,2,0),P('Miroslav Dvorak','FV',18,47,56,0,0,0,37,37,3,0)
        ]
      },
      {
        id: 'CZE_SPA', short: 'SPA', name: 'Sparta Prague', stadium: 'Letná',
        reputation: 78, budget: 8, kit1: ['#991b1b', '#ffffff'], kit2: ['#facc15', '#991b1b'], pattern: 'plain',
        players: [
          P('Jaromír Blažek','KL',28,78,80,0,786148,0,79,72,1,0),P('Michal Špit','KL',26,75,78,0,269826,0,74,64,2,0),P('Petr Cech','KL',19,71,91,0,164419,0,72,60,3,0),P('Jiří Novotný','DEF',31,77,80,0,381450,0,82,72,1,0),P('Vladimír Labant','DEF',27,76,82,0,604121,0,81,72,1,0),P('Patrice Etong Abanda','DEF',22,71,76,0,458966,0,74,68,1,0),P('Tomas Hübschmann','DEF',19,68,85,0,88982,0,71,60,1,0),P('Martin Klein','DEF',17,63,85,0,31666,0,64,37,3,0),P('Jiří Jarošík','OS',23,78,83,0,1015219,0,80,72,1,0),P('Lukáš Zelenka','OS',21,76,83,0,258285,0,77,62,1,0),P('Zdeněk Grygera','OS',21,76,85,0,395406,0,79,70,1,0),P('Radek Slončík','OS',30,76,79,0,422208,0,79,70,1,0),P('Rastislav Michalik','OS',27,75,78,0,440575,0,77,67,2,0),P('Zdeněk Svoboda','OS',29,75,80,0,386628,0,78,67,2,0),P('Martin Hašek','OS',31,74,78,0,346866,0,79,70,3,0),P('Petr Papoušek','FV',24,78,80,0,653019,0,77,66,1,0),P('Libor Sionko','FV',24,76,82,0,1041683,0,79,72,1,0),P('Josef Obajdin','FV',30,75,76,0,534524,0,79,70,2,0),P('Radim Holub','FV',25,75,78,0,473525,0,77,68,2,0),P('Marek Kincl','FV',28,72,75,0,491865,0,77,67,3,0),P('Peter Babnic','FV',24,70,75,0,637338,0,73,64,3,0),P('Tomas Jun','FV',18,66,85,0,340710,0,72,63,3,0)
        ]
      },
      {
        id: 'CZE_ZIZ', short: 'ZIZ', name: 'Viktoria Žižkov', stadium: 'Seifertova',
        reputation: 68, budget: 3.2, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Petr Pižanowski','KL',27,69,69,0,0,0,45,40,1,0),P('Aleš Hruška','KL',15,57,57,0,0,0,45,40,4,0),P('Maroš Klimpl','DEF',21,67,67,0,0,0,45,40,1,0),P('Tomáš Hunal','DEF',28,67,67,0,0,0,45,40,1,0),P('Jan Buryán','DEF',24,66,66,0,0,0,45,40,1,0),P('Miroslav Mlejnek','DEF',25,65,65,0,0,0,45,40,1,0),P('Michal Ščasný','DEF',23,64,64,0,0,0,45,40,3,0),P('Marcel Sabou','OS',36,72,72,0,0,0,45,40,1,0),P('Kennedy Chihuri','OS',32,72,74,0,0,0,45,40,1,0),P('Aleš Pikl','OS',26,69,69,0,0,0,45,40,1,0),P('Luděk Stracený','OS',24,68,68,0,0,0,45,40,1,0),P('Jiří Sabou','OS',26,66,66,0,0,0,45,40,2,0),P('Radek Šírl','OS',20,66,66,0,0,0,45,40,3,0),P('Roman Janoušek','OS',25,65,65,0,0,0,45,40,3,0),P('Pavel Kuka','FV',33,78,84,0,0,0,45,40,1,0),P('Petr Švancara','FV',23,70,70,0,0,0,45,40,1,0),P('Tomáš Oravec','FV',21,69,69,0,0,0,45,40,2,0),P('Marek Kulič','FV',25,69,69,0,0,0,45,40,2,0)
        ]
      },
      {
        id: 'CZE_BOH', short: 'BOH', name: 'Bohemians Prague', stadium: 'Ďolíček',
        reputation: 67, budget: 2.8, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Kamil Čontofalský','KL',23,71,71,0,0,0,45,40,1,0),P('Radek Sňozík','KL',25,63,63,0,0,0,45,40,3,0),P('Pavel Mareš','DEF',25,69,69,0,0,0,45,40,1,0),P('Jiří Novák','DEF',27,64,64,0,0,0,45,40,1,0),P('Jan Rajnoch','DEF',19,64,64,0,0,0,45,40,1,0),P('Martin Horák','DEF',20,64,64,0,0,'CZE_SIG',45,40,1,0),P('Ondřej Szabo','DEF',22,61,61,0,0,0,45,40,4,0),P('Karol Kisel','OS',24,71,75,0,0,0,45,40,1,0),P('Kamil Matuszny','OS',26,67,70,0,0,0,45,40,1,0),P('Radek Šírl','OS',20,66,66,0,0,0,45,40,1,0),P('Tomáš Poláček','OS',21,65,65,0,0,0,45,40,1,0),P('Petr Jendruščák','OS',23,63,63,0,0,0,45,40,3,0),P('Lukáš Hartig','FV',25,69,69,0,0,0,45,40,1,0),P('Dalibor Slezák','FV',31,66,66,0,0,0,45,40,1,0),P('Marcel Melecký','FV',28,65,65,0,0,0,45,40,2,0),P('Michal Tomáš','FV',24,63,63,0,0,0,45,40,3,0),P('Marek Nikl','DEF/OS',25,74,78,0,0,0,45,40,2,-1),P('David Zoubek','FV/OS',27,66,70,0,0,0,45,40,2,-5)
        ]
      },
      {
        id: 'CZE_SLA', short: 'SLA', name: 'Slavia Prague', stadium: 'Strahov',
        reputation: 75, budget: 6.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#111827', '#ffffff'], pattern: 'half',
        players: [
          P('Radek Černý','KL',25,78,80,0,484619,0,80,72,1,0),P('Michal Václavík','KL',25,76,78,0,159079,0,72,63,2,0),P('Lubos Kozel','DEF',30,71,76,0,143908,0,78,64,1,0),P('Goran Sankovic','DEF',22,71,75,0,233960,0,74,66,1,0),P('Jiri Lerch','DEF',29,70,72,0,210078,0,75,67,1,0),P('Jan Suchoparek','DEF',31,68,79,0,221512,0,80,72,1,0),P('Martin Hysky','DEF',25,68,72,0,153611,0,73,63,3,0),P('Pavel Novotny','DEF',27,68,74,0,283754,0,75,67,3,0),P('Richard Dostálek','OS',27,77,80,0,420445,0,78,71,1,0),P('Lukáš Došek','OS',22,76,80,0,400679,0,79,68,1,0),P('Patrik Gedeon','OS',25,75,78,0,215827,0,77,59,1,0),P('Tomas Kuchar','OS',24,74,78,0,411686,0,77,68,1,0),P('Lumir Sedlacek','OS',23,72,76,0,332434,0,75,66,2,0),P('Ivo Svoboda','OS',24,70,74,0,153693,0,71,55,3,0),P('Jan Kozak','OS',21,66,76,0,189905,0,70,62,5,0),P('Pavel Kuka','FV',32,78,84,0,311575,0,82,72,1,0),P('Tomáš Došek','FV',22,76,80,0,592176,0,78,68,1,0),P('Ludek Zelenka','FV',27,74,75,0,388411,0,78,67,2,0)
        ]
      },
      {
        id: 'CZE_BAN', short: 'BAN', name: 'Baník Ostrava', stadium: 'Bazaly',
        reputation: 68, budget: 3.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Jan Laštůvka','KL',19,70,70,0,0,0,45,40,1,0),P('Vít Baránek','KL',27,64,64,0,0,0,45,40,2,0),P('René Bolf','DEF',27,74,74,0,0,0,45,40,1,0),P('Zdeněk Pospěch','DEF',22,68,68,0,0,0,45,40,1,0),P('Lubomír Kubica','DEF',22,64,71,0,0,0,45,40,1,0),P('David Bystroň','DEF',18,63,63,0,0,0,45,40,1,0),P('Pavel Besta','DEF',19,57,74,0,0,0,45,40,5,0),P('Marek Jankulovski','OS',24,72,82,0,0,0,45,40,1,0),P('Radoslav Látal','OS',31,71,71,0,0,0,45,40,1,0),P('Martin Lukeš','OS',23,70,70,0,0,0,45,40,1,0),P('Martin Čížek','OS',27,69,69,0,0,0,45,40,1,0),P('Radek Slončík','OS',28,69,69,0,0,0,45,40,2,0),P('Rostislav Kiša','OS',22,65,65,0,0,0,45,40,2,0),P('Mario Lička','OS',19,64,64,0,0,0,45,40,3,0),P('Milan Baroš','FV',19,77,77,0,0,0,45,40,1,0),P('Marek Heinz','FV',24,77,82,0,0,0,45,40,1,0),P('Martin Svěrkoš','FV',17,64,64,0,0,0,45,40,3,0),P('Michal Papadopulos','FV',16,60,60,0,0,0,45,40,3,0)
        ]
      },
      {
        id: 'CZE_TEP', short: 'TEP', name: 'FK Teplice', stadium: 'Na Stínadlech',
        reputation: 67, budget: 3.5, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Tomáš Poštulka','KL',27,70,70,0,0,0,45,40,1,0),P('Patrik Kolář','KL',19,61,61,0,0,0,45,40,4,0),P('Karel Rada','DEF',30,74,80,0,0,0,45,40,1,0),P('Miroslav Rada','DEF',25,68,75,0,0,0,45,40,1,0),P('Vladimír Leitner','DEF',27,68,72,0,0,0,45,40,1,0),P('Petr Voříšek','DEF',22,67,67,0,0,0,45,40,1,0),P('Zdeněk Bečka','DEF',31,66,66,0,0,0,45,40,2,0),P('Tomáš Hunal','DEF',28,65,65,0,0,0,45,40,2,0),P('Martin Klein','DEF',17,63,85,0,0,0,45,40,3,0),P('Pavel Horváth','OS',26,74,74,0,0,0,45,40,1,0),P('Pavel Verbíř','OS',28,73,73,0,0,0,45,40,1,0),P('Michal Doležal','OS',24,66,66,0,0,0,45,40,1,0),P('Aleš Pikl','OS',26,66,66,0,0,0,45,40,1,0),P('Dušan Tesařík','OS',26,65,65,0,0,0,45,40,2,0),P('Petr Benát','OS',21,64,64,0,0,0,45,40,3,0),P('Henrich Benčík','FV',22,68,68,0,0,0,45,40,1,0),P('Marián Řízek','FV',25,65,65,0,0,0,45,40,1,0),P('Jan Rezek','FV',19,64,64,0,0,0,45,40,3,0)
        ]
      },
      {
        id: 'CZE_BRN', short: 'BRN', name: '1. FC Brno', stadium: 'Za Lužánkami',
        reputation: 66, budget: 3, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Luboš Přibyl','KL',36,66,66,0,0,0,45,40,1,0),P('Tomáš Belic','KL',23,63,63,0,0,0,45,40,3,0),P('Petr Křivánek','DEF',31,66,66,0,0,0,45,40,1,0),P('Martin Živný','DEF',20,63,63,0,0,0,45,40,1,0),P('Aleš Schuster','DEF',19,62,62,0,0,0,45,40,1,0),P('Jan Trousil','DEF',25,61,66,0,0,0,45,40,1,0),P('Patrik Siegl','OS',25,72,75,0,0,0,45,40,1,0),P('Pavel Zavadil','OS',23,70,75,0,0,0,45,40,1,0),P('Marek Zúbek','OS',26,68,68,0,0,0,45,40,1,0),P('Zdeněk Valnoha','OS',28,65,65,0,0,0,45,40,1,0),P('Tomáš Abrahám','OS',22,64,64,0,0,0,45,40,2,0),P('Tomáš Polách','OS',24,64,64,0,0,0,45,40,2,0),P('Lukáš Vácha','OS',12,53,53,0,0,0,45,40,4,0),P('Milan Pacanda','FV',23,70,76,0,0,0,45,40,1,0),P('Petr Švancara','FV',23,69,69,0,0,0,45,40,1,0),P('Libor Došek','FV',23,69,69,0,0,0,45,40,2,0),P('Karel Kroupa','FV',21,60,70,0,0,0,45,40,3,0),P('Roman Drga','DEF/OS',24,59,63,0,0,0,45,40,3,0)
        ]
      },
      {
        id: 'CZE_SIG', short: 'SIG', name: 'Sigma Olomouc', stadium: 'Andrův',
        reputation: 67, budget: 3.2, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Martin Vaniak','KL',30,74,75,0,0,0,45,40,1,0),P('Tomáš Lovásik','KL',27,63,63,0,0,0,45,40,3,0),P('Tomáš Ujfaluši','DEF',23,72,72,0,0,0,45,40,1,0),P('Radim Kučera','DEF',27,70,70,0,0,0,45,40,1,0),P('Radoslav Kováč','DEF',21,68,68,0,0,0,45,40,1,0),P('Michal Kovář','DEF',27,66,66,0,0,0,45,40,2,0),P('David Rozehnal','DEF',21,66,72,0,0,0,45,40,1,0),P('Roman Hubník','DEF',17,62,62,0,0,0,45,40,3,0),P('David Kobylík','OS',20,74,85,0,0,0,45,40,1,0),P('Patrik Siegl','OS',25,72,75,0,0,0,45,40,1,0),P('Aleš Urbánek','OS',21,66,66,0,0,0,45,40,1,0),P('Tomáš Randa','OS',27,66,66,0,0,0,45,40,1,0),P('Martin Vyskočil','OS',18,61,61,0,0,0,45,40,4,0),P('Pavel Hapal','FV',32,74,79,0,0,0,45,40,1,0),P('Stanislav Vlček','FV',25,71,71,0,0,0,45,40,1,0),P('Luboš Reiter','FV',26,69,69,0,0,0,45,40,2,0),P('Michal Hubník','FV',18,62,62,0,0,0,45,40,3,0),P('Miroslav Baranek','FV/OS',28,77,83,0,0,0,45,40,2,-3)
        ]
      },
      {
        id: 'CZE_JAB', short: 'JAB', name: 'FK Jablonec 97', stadium: 'Střelnice',
        reputation: 64, budget: 2.6, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Petr Kouba','KL',31,72,76,0,0,0,45,40,1,0),P('Michal Špit','KL',26,64,64,0,0,0,45,40,2,0),P('Miroslav Miller','KL',21,53,61,0,0,0,45,40,5,0),P('Jiří Vávra','DEF',26,64,64,0,0,0,45,40,1,0),P('Martin Švejnoha','DEF',23,63,63,0,0,0,45,40,1,0),P('Jaroslav Hřebík','DEF',26,61,61,0,0,0,45,40,1,0),P('Richard Hrotek','DEF',28,57,61,0,0,0,45,40,1,0),P('Pavel Eliáš','DEF',14,55,55,0,0,0,45,40,3,0),P('Pavel Jirousek','OS',28,68,71,0,0,0,45,40,1,0),P('Tomáš Čížek','OS',22,66,66,0,0,0,45,40,1,0),P('Radim Nečas','OS',32,66,66,0,0,0,45,40,1,0),P('Tomáš Michálek','OS',23,65,65,0,0,0,45,40,1,0),P('Luboš Loučka','OS',19,62,62,0,0,0,45,40,3,0),P('Josef Obajdin','FV',30,75,76,0,0,0,45,40,1,0),P('Marek Kulič','FV',25,68,68,0,0,0,45,40,1,0),P('Petr Smíšek','FV',23,64,64,0,0,0,45,40,2,0),P('David Lafata','FV',19,63,84,0,0,0,45,40,2,0),P('Vojtěch Schulmeister','FV',18,59,59,0,0,0,45,40,3,0)
        ]
      },
      {
        id: 'CZE_PRI', short: 'PRI', name: 'Marila Příbram', stadium: 'Na Litavce',
        reputation: 64, budget: 2.5, kit1: ['#16a34a', '#111827'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Radek Sňozík','KL',25,65,65,0,0,0,45,40,1,0),P('Oldřich Pařízek','KL',29,63,63,0,0,0,45,40,2,0),P('Jiří Novotný','DEF',31,66,66,0,0,0,45,40,1,0),P('Radek Krejčík','DEF',27,64,64,0,0,0,45,40,1,0),P('Tomáš Zápotočný','DEF',21,64,64,0,0,0,45,40,1,0),P('Antonín Mlejnský','DEF',28,64,64,0,0,0,45,40,1,0),P('Rudolf Otepka','OS',27,71,76,0,0,0,45,40,1,0),P('Lukáš Jarolím','OS',25,68,68,0,0,0,45,40,1,0),P('Jan Šimák','OS',22,68,68,0,0,0,45,40,1,0),P('Martin Hašek','OS',31,66,66,0,0,0,45,40,1,0),P('Ivan Čabala','OS',27,63,63,0,0,0,45,40,3,0),P('Petr Šíma','OS',18,60,60,0,0,0,45,40,4,0),P('Horst Siegl','FV',32,68,75,0,0,0,45,40,1,0),P('Vítězslav Tuma','FV',30,68,68,0,0,0,45,40,1,0),P('Marek Kulič','FV',25,67,67,0,0,0,45,40,2,0),P('František Koubek','FV',31,65,65,0,0,0,45,40,2,0),P('Daniel Huňa','FV',22,63,63,0,0,0,45,40,3,0),P('Michal Macek','FV',20,61,74,0,0,0,45,40,3,0)
        ]
      },
      {
        id: 'CZE_SYN', short: 'SYN', name: '1. FC Synot', stadium: 'Městský Stadion',
        reputation: 63, budget: 2.5, kit1: ['#ffffff', '#1d4ed8'], kit2: ['#1d4ed8', '#ffffff'], pattern: 'plain',
        players: [
          P('Petr Drobisz','KL',25,71,74,0,0,0,45,40,1,0),P('Miroslav Hrdina','KL',27,61,61,0,0,0,45,40,3,0),P('Miroslav Kadlec','DEF',37,71,79,0,0,0,45,40,1,0),P('Jan Palinek','DEF',32,67,70,0,0,0,45,40,1,0),P('Libor Soldán','DEF',27,63,63,0,0,0,45,40,1,0),P('Pavel Němčický','DEF',24,63,63,0,0,0,45,40,1,0),P('Petr Čoupek','DEF',19,61,61,0,0,0,45,40,3,0),P('Michal Kadlec','DEF',16,60,60,0,0,0,45,40,4,0),P('Tomáš Polách','OS',24,65,65,0,0,0,45,40,1,0),P('Milan Petržela','OS',18,62,62,0,0,0,45,40,1,0),P('Marek Kostoláni','OS',26,62,62,0,0,0,45,40,1,0),P('Ondřej Herzán','OS',20,62,62,0,0,0,45,40,1,0),P('Jiří Kowalík','FV',23,68,68,0,0,0,45,40,1,0),P('Petr Švancara','FV',23,66,66,0,0,0,45,40,1,0),P('Luboš Blaha','FV',22,65,65,0,0,0,45,40,2,0),P('Václav Činčala','FV',26,64,64,0,0,0,45,40,2,0),P('Roman Hogen','FV',30,64,67,0,0,0,45,40,2,0),P('Aleš Besta','FV',18,61,61,0,0,0,45,40,3,0)
        ]
      },
      {
        id: 'CZE_HRA', short: 'HRA', name: 'Hradec Králové', stadium: 'Všesportovní',
        reputation: 61, budget: 2, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Karel Podhajský','KL',28,64,64,0,0,0,45,40,1,0),P('Martin Vaniak','KL',30,62,62,0,0,0,45,40,2,0),P('Martin Svoboda','KL',26,60,66,0,0,0,45,40,3,0),P('Michal Šmarda','DEF',29,63,63,0,0,0,45,40,1,0),P('Pavel Krmaš','DEF',21,63,63,0,0,0,45,40,1,0),P('Miroslav Zemánek','DEF',27,62,62,0,0,0,45,40,1,0),P('Michal Lesák','DEF',25,61,61,0,0,0,45,40,1,0),P('Adrian Rolko','DEF',22,56,64,0,0,0,45,40,3,0),P('Roman Gibala','OS',27,66,68,0,0,0,45,40,1,0),P('Lukáš Zelenka','OS',21,63,63,0,0,0,45,40,1,0),P('Tomáš Bouška','OS',23,62,62,0,0,0,45,40,1,0),P('Jaroslav Dvořák','OS',25,62,62,0,0,0,45,40,1,0),P('Václav Pilař','OS',12,53,53,0,0,0,45,40,4,0),P('Jan Kraus','FV',22,67,75,0,0,0,45,40,1,0),P('Pavel Černý','FV',38,65,65,0,0,0,45,40,1,0),P('Tomáš Piták','FV',21,62,62,0,0,0,45,40,2,0),P('Vladimír Chaloupka','FV',25,60,68,0,0,0,45,40,3,0),P('David Zoubek','FV/OS',27,66,70,0,0,0,45,40,2,-5)
        ]
      },
      {
        id: 'CZE_BLS', short: 'BLS', name: 'Chmel Blšany', stadium: 'Blšany',
        reputation: 61, budget: 2, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'plain',
        players: [
          P('Aleš Chvalovský','KL',22,66,66,0,0,0,45,40,1,0),P('Tomáš Grigar','KL',18,60,60,0,0,0,45,40,3,0),P('Jan Velkoborský','DEF',25,65,65,0,0,0,45,40,1,0),P('Lukáš Pleško','DEF',24,63,63,0,0,0,45,40,1,0),P('Martin Ščasný','DEF',23,62,62,0,0,0,45,40,1,0),P('Ondřej Kušnír','DEF',17,58,58,0,0,0,45,40,1,0),P('Patrik Gedeon','OS',26,75,78,0,0,0,45,40,1,0),P('Jiří Němec','OS',35,70,70,0,0,0,45,40,1,0),P('Roman Týce','OS',24,65,65,0,0,0,45,40,1,0),P('Radek Šírl','OS',20,64,64,0,0,0,45,40,1,0),P('Günter Bittengel','OS',35,64,64,0,0,0,45,40,2,0),P('Pavel Devátý','OS',22,62,62,0,0,0,45,40,2,0),P('Jakub Hottek','OS',21,61,61,0,0,0,45,40,3,0),P('Petr Vrabec','OS',38,61,61,0,0,0,45,40,3,0),P('Daniel Pudil','OS',15,57,57,0,0,0,45,40,4,0),P('Michal Pospíšil','FV',22,65,65,0,0,0,45,40,1,0),P('Tomáš Pešír','FV',20,63,63,0,0,'CZE_SLA',45,40,1,0),P('Miroslav Svozil','FV',26,62,62,0,0,0,45,40,2,0)
        ]
      },
      {
        id: 'CZE_DRN', short: 'DRN', name: 'FK Drnovice', stadium: 'Sportovní Areál',
        reputation: 62, budget: 2.2, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Martin Vaniak','KL',30,74,75,0,0,0,45,40,1,0),P('Radovan Král','KL',24,60,60,0,0,0,45,40,3,0),P('Zdeněk Grygera','DEF',21,67,67,0,0,0,45,40,1,0),P('Miroslav Holeňák','DEF',25,66,66,0,0,0,45,40,1,0),P('Luboš Kubík','DEF',37,65,65,0,0,0,45,40,1,0),P('Petr Veselý','DEF',30,64,64,0,0,0,45,40,1,0),P('René Formánek','DEF',26,63,63,0,0,0,45,40,2,0),P('Roman Fischer','DEF',18,60,60,0,0,0,45,40,4,0),P('Pavel Zavadil','OS',23,70,75,0,0,0,45,40,1,0),P('Radek Slončík','OS',28,65,65,0,0,0,45,40,1,0),P('Tomáš Randa','OS',27,64,64,0,0,0,45,40,1,0),P('Josef Jindřišek','OS',20,61,61,0,0,0,45,40,1,0),P('Vítězslav Tuma','FV',30,67,67,0,0,0,45,40,1,0),P('Marcel Cupák','FV',27,65,65,0,0,0,45,40,1,0),P('Marek Kulič','FV',25,65,65,0,0,0,45,40,2,0),P('Michal Nehoda','FV',25,63,67,0,0,0,45,40,2,0),P('Jan Gruber','FV',25,62,62,0,0,0,45,40,3,0),P('Zdeněk Šenkeřík','FV',20,62,62,0,0,0,45,40,3,0)
        ]
      },
      {
        id: 'CZE_OPA', short: 'OPA', name: 'SFC Opava', stadium: 'Městský Opava',
        reputation: 60, budget: 1.8, kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'stripe',
        players: [
          P('Michal Kosmál','KL',25,63,63,0,0,0,45,40,2,0),P('Jakub Kafka','KL',24,63,70,0,0,0,45,40,1,0),P('Petr Vašek','KL',22,60,60,0,0,0,45,40,3,0),P('Zdeněk Pospěch','DEF',22,65,65,0,0,0,45,40,1,0),P('Jan Baránek','DEF',31,63,63,0,0,0,45,40,1,0),P('Aleš Rozsypal','DEF',25,61,61,0,0,0,45,40,1,0),P('Pavel Kukol','DEF',24,61,61,0,0,0,45,40,1,0),P('Tomáš Pečenka','DEF',23,60,60,0,0,0,45,40,3,0),P('Radim Grussmann','OS',28,63,63,0,0,0,45,40,1,0),P('Alois Grussmann','OS',37,63,63,0,0,0,45,40,1,0),P('Pavel Harazim','OS',26,62,62,0,0,0,45,40,1,0),P('Roman Janoušek','OS',25,62,62,0,0,0,45,40,1,0),P('Martin Metelka','OS',26,62,62,0,0,0,45,40,2,0),P('František Metelka','OS',21,61,61,0,0,0,45,40,2,0),P('Radek Onderka','FV',28,67,72,0,0,0,45,40,1,0),P('Marek Poštulka','FV',31,64,64,0,0,0,45,40,1,0),P('Lukáš Magera','FV',18,60,60,0,0,0,45,40,3,0),P('Libor Kozák','FV',12,53,53,0,0,0,45,40,4,0)
        ]
      }
    ]
  });
})(window.FGM);

