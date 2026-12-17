(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

  FGM.Registry.registerCountry({
    id: 'POR', name: { tr: 'Portekiz', en: 'Portugal' },
    isEuropean: true, uefaRank: 6, clSpots: 2, uefaSpots: 3
  });

  FGM.Registry.registerLeague({
    id: 'POR_1', countryId: 'POR', tier: 1,
    name: { tr: 'Portekiz Primeira Liga', en: 'Primeira Liga' },
    reputation: 78, relegationCount: 3,
    clubs: [
      {
        id: 'POR_SCP', short: 'SCP', name: 'Sporting CP', stadium: 'José Alvalade',
        reputation: 81, budget: 12, kit1: ['#16a34a', '#ffffff'], kit2: ['#111827', '#16a34a'], pattern: 'hoop',
        players: [
          P('Nélson','KL',25,76,78,2300,807796,0,74,59),P('Tiago','KL',26,75,78,3800,1079941,0,78,59),P('Beto','DEF',25,82,85,11000,2248932,0,83,77),P('César Prates','DEF',26,79,80,11000,1309484,0,80,73),P('André Cruz','DEF',32,78,80,14000,877707,0,81,74),P('Manuel Dimas','DEF',32,78,79,10000,772824,0,81,74),P('Facundo Quiroga','DEF',23,77,82,4400,941371,0,81,66),P('Phil Babb','DEF',30,75,76,6000,546338,0,75,68),P('Pedro Barbosa','OS',30,82,83,20000,2517284,0,84,75),P('Rui Jorge','OS',28,79,80,8000,1355659,0,82,66),P('Rui Bento','OS',29,79,80,6000,1346341,0,81,69),P('Paulo Bento','OS',32,78,79,6000,1252251,0,81,74),P('Luís Filipe','OS',22,77,83,2900,1931677,0,77,64),P('Ricardo Quaresma','OS',17,76,84,2650,1293604,0,77,59),P('Jardel','FV',27,85,86,22000,6294556,0,88,81),P('João Pinto','FV',29,84,85,22000,6855547,0,87,83),P('Marius Niculae','FV',20,81,85,15000,5756041,0,84,64),P('Sá Pinto','FV',28,78,80,17000,3087110,0,83,74)
        ]
      },
      {
        id: 'POR_BOA', short: 'BOA', name: 'Boavista', stadium: 'do Bessa',
        reputation: 77, budget: 7, kit1: ['#111827', '#ffffff'], kit2: ['#facc15', '#111827'], pattern: 'half',
        players: [
          P('Ricardo','KL',25,78,80,1900,921582,0,80,60),P('William','KL',33,77,80,3600,931383,0,82,62),P('Rui Óscar','DEF',25,76,79,1500,1086528,0,78,54),P('Paulo Turra','DEF',27,75,78,0,629346,0,72,59),P('Pedro Emanuel','DEF',26,75,78,1400,732340,0,75,63),P('Mário Loja','DEF',23,72,75,650,757319,0,75,52),P('Petit','OS',24,81,82,3700,2635086,0,82,59),P('Erwin Sánchez','OS',31,80,80,4500,1331810,0,82,73),P('Martelinho','OS',26,78,80,1800,1838004,0,80,57),P('Glauber','OS',26,77,80,1900,1170808,0,79,52),P('Luis Pedrosa','OS',29,76,77,2500,803572,0,77,52),P('Jorge Couto','OS',31,76,78,3500,1235276,0,79,64),P('Duda','FV',27,80,83,3700,2853686,0,82,52),P('Elpídio Silva','FV',25,79,83,3000,2960441,0,82,68),P('Serginho','FV',23,75,78,0,1456991,0,72,46),P('Márcio','FV',26,75,78,0,2353980,0,79,71),P('Frechaut','OS',23,76,78,2300,2088531,0,80,57),P('Rui Lima','OS',26,76,80,1400,1524415,0,74,50)
        ]
      },
      {
        id: 'POR_FCP', short: 'POR', name: 'FC Porto', stadium: 'das Antas',
        reputation: 83, budget: 15, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#facc15', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Vítor Baía','KL',31,82,82,20000,1399368,0,84,79),P('Sergei Ovchinnikov','KL',30,79,80,7500,1413454,0,81,72),P('Jorge Costa','DEF',29,83,84,10000,1673178,0,86,77),P('Jorge Andrade','DEF',23,80,84,3500,2199689,0,82,67),P('Ricardo Silva','DEF',25,77,80,3900,1257705,0,79,59),P('Fernando Nélson','DEF',29,75,77,6000,901415,0,78,59),P('Ricardo Carvalho','DEF',23,75,78,1750,1091603,0,78,59),P('Sousa','DEF',23,75,78,1200,798054,0,75,59),P('Deco','OS',23,84,87,9000,2898529,0,85,64),P('Paredes','OS',24,83,83,6000,3068762,0,85,72),P('Capucho','OS',30,82,83,9000,824658,0,83,73),P('Dmitry Alenichev','OS',28,82,84,15000,3308662,0,83,78),P('Hugo Ibarra','OS',27,80,84,0,1323082,0,79,67),P('Fredrik Söderström','OS',28,78,80,4000,1604450,0,81,62),P('Pena','FV',27,79,81,9500,2677089,0,81,59),P('Juan Eduardo Esnáider','FV',28,78,80,0,3383033,0,81,77),P('Rafael','FV',27,78,81,4000,3012100,0,80,48),P('Miklós Fehér','FV',21,77,80,1750,3684544,0,80,57)
        ]
      },
      {
        id: 'POR_BEN', short: 'SLB', name: 'SL Benfica', stadium: 'da Luz',
        reputation: 81, budget: 14, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Robert Enke','KL',23,79,83,4000,1061307,0,73,48),P('Argel','DEF',26,79,83,0,1445126,0,81,66),P('Júlio César','DEF',22,78,82,1000,2423833,0,80,75),P('Paulo Madeira','DEF',30,77,79,8000,897723,0,80,67),P('Paulo Cabral','DEF',29,74,76,2300,788436,0,79,55),P('João Manuel Pinto','DEF',28,74,75,2400,766707,0,75,64),P('Toni','DEF',21,74,79,0,769294,0,77,52),P('Zlatko Zahovic','OS',30,81,82,11000,4063234,0,83,80),P('Ljubinko Drulovic','OS',32,80,80,12000,1572072,0,83,72),P('Simão','OS',21,79,83,22000,3766843,0,82,70),P('Fernando Meira','OS',23,79,84,12500,2766880,0,82,67),P('Ednilson','OS',18,78,82,8000,1618223,0,79,60),P('Abdelsatar Sabry','OS',27,78,81,8000,1484008,0,81,63),P('Mantorras','FV',19,82,86,6000,5077893,0,84,67),P('Carlitos','FV',24,77,80,3400,2641580,0,75,55),P('Tomislav Šokota','FV',24,76,80,9500,3798311,0,78,62),P('Hugo Porfírio','FV',27,75,77,3000,2068022,0,77,62),P('Anders Andersson','OS',27,77,78,2300,1498517,0,78,62)
        ]
      },
      {
        id: 'POR_BEL', short: 'BEL', name: 'Belenenses', stadium: 'do Restelo',
        reputation: 67, budget: 4, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Marco Aurélio','KL',31,76,77,1450,741097,0,79,59),P('Luis Ferreira','KL',28,64,67,800,70886,0,60,43),P('Pedro Henriques','DEF',26,73,74,920,548272,0,74,52),P('Wilson','DEF',32,73,74,1000,319883,0,77,59),P('Filgueira','DEF',34,72,74,1300,141070,0,74,55),P('Gerson','DEF',26,63,67,650,124147,0,64,43),P('Parracho','DEF',22,53,77,380,43037,0,45,41),P('Bruno Fernandes','DEF',22,53,67,0,7595,0,41,38),P('Verona','OS',27,75,77,1250,636502,0,77,50),P('Marco Paulo','OS',28,74,76,650,772869,0,73,48),P('Neca','OS',21,73,73,700,462117,0,74,52),P('Tuck','OS',31,72,73,1200,577821,0,75,57),P('Guin','OS',24,70,75,0,162385,0,55,43),P('Djair','OS',24,70,75,0,758783,0,70,38),P('Jesús Seba','FV',27,73,75,1500,1273948,0,77,54),P('Marcão','FV',32,72,72,1000,344220,0,72,48),P('Afonso Zé','FV',29,68,70,0,197411,0,55,46),P('Fábio','FV',20,47,51,0,15870,0,46,40)
        ]
      },
      {
        id: 'POR_MAR', short: 'MAR', name: 'Marítimo', stadium: 'dos Barreiros',
        reputation: 69, budget: 4.5, kit1: ['#16a34a', '#dc2626'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Gilmar','KL',31,71,72,0,407486,0,72,46),P('Nélson','KL',33,66,68,600,265433,0,67,43),P('Mitchell van der Gaag','DEF',29,75,77,0,199320,0,64,52),P('Eusébio','DEF',27,71,75,660,504363,0,74,50),P('Jorge Soares','DEF',29,67,69,700,436449,0,72,60),P('Briguel','DEF',22,62,77,0,22289,0,43,39),P('Ezequias','DEF',21,46,50,0,16647,0,48,41),P('Ilian Iliev','OS',33,77,78,1000,620878,0,81,67),P('Bruno','OS',27,76,79,1500,1286759,0,77,60),P('Dinda','OS',28,75,78,1450,1149806,0,78,52),P('Lino','OS',24,75,78,850,1266169,0,75,50),P('Kenedy','OS',27,72,75,1400,821301,0,77,55),P('Albertino','OS',29,71,71,900,355128,0,70,46),P('Gaúcho','FV',28,75,77,1100,1665926,0,78,52),P('Rubén Ferrer','FV',25,74,79,0,502870,0,67,55),P('Quim','FV',27,73,75,600,747738,0,70,48),P('Fábio','FV',21,69,75,750,667406,0,67,43),P('Joel Santos','OS',26,70,75,0,700266,0,70,46)
        ]
      },
      {
        id: 'POR_LEI', short: 'LEI', name: 'União de Leiria', stadium: 'Dr. Magalhães Pessoa',
        reputation: 70, budget: 4.5, kit1: ['#ffffff', '#dc2626'], kit2: ['#111827', '#ffffff'], pattern: 'plain',
        players: [
          P('Costinha','KL',27,71,73,3000,472548,0,72,66),P('Fernando Baptista','KL',30,69,70,500,558642,0,72,45),P('Nuno Valente','DEF',26,74,76,1400,540444,0,75,63),P('Renato','DEF',28,72,75,2800,474207,0,76,57),P('Éder','DEF',23,72,77,0,596134,0,74,45),P('Nuno Mendes','DEF',25,70,74,0,534080,0,72,48),P('Paulo Duarte','DEF',32,70,71,600,233955,0,72,52),P('João Paulo','DEF',20,63,77,0,30770,0,42,39),P('João Manuel','OS',33,75,76,730,342032,0,76,48),P('Leão','OS',30,75,76,1700,593561,0,77,57),P('Luis Vouzela','OS',27,74,76,1000,733723,0,77,48),P('Bilro','OS',30,74,75,740,539379,0,77,57),P('Silas','OS',24,73,77,0,317339,0,67,55),P('Tiago','OS',26,73,76,1600,496760,0,77,55),P('Derlei','FV',25,75,78,980,1610731,0,77,48),P('Emmanuel Duah','FV',24,75,78,1750,2180057,0,78,67),P('Rafael Jacques','FV',29,72,78,0,577589,0,67,59),P('Tózé','FV',23,72,86,600,952045,0,64,43)
        ]
      },
      {
        id: 'POR_PAC', short: 'PAC', name: 'Paços de Ferreira', stadium: 'da Mata Real',
        reputation: 64, budget: 3.2, kit1: ['#facc15', '#16a34a'], kit2: ['#16a34a', '#facc15'], pattern: 'plain',
        players: [
          P('Pedro','KL',26,74,77,500,526220,0,77,50),P('Pinho','KL',29,47,62,0,19035,0,50,40),P('Nando Zé','DEF',25,72,76,890,390555,0,70,52),P('Paulito','DEF',33,69,70,650,78540,0,66,46),P('João Armando','DEF',28,67,69,640,221131,0,70,46),P('Filó','DEF',29,67,69,1200,189971,0,67,40),P('Adalberto','DEF',32,67,70,600,77111,0,64,47),P('Bruno Carneiro','DEF',23,47,52,0,7105,0,43,39),P('Everaldo','OS',27,75,78,600,929345,0,78,48),P('Mauro','OS',27,73,75,650,395604,0,64,44),P('Pedrinha','OS',23,70,76,670,136899,0,52,40),P('Beto','OS',24,70,74,0,47362,0,44,41),P('Rui Mendes','OS',22,70,79,650,441247,0,67,50),P('Paulo Sousa','OS',26,69,69,450,330282,0,67,43),P('Leonardo','FV',32,75,76,0,348472,0,72,46),P('José Manuel','FV',26,74,77,400,1166316,0,77,50),P('Carlos Carneiro','FV',26,68,70,450,340562,0,64,44),P('Jurandir','FV',22,66,75,0,478104,0,63,37)
        ]
      },
      {
        id: 'POR_VGU', short: 'VSC', name: 'Vitória de Guimarães', stadium: 'D. Afonso Henriques',
        reputation: 70, budget: 5, kit1: ['#ffffff', '#111827'], kit2: ['#111827', '#ffffff'], pattern: 'plain',
        players: [
          P('Jerome Palatsi','KL',31,75,77,500,619289,0,79,50),P('Vítor Nuno','KL',26,67,71,0,98233,0,55,40),P('Marco','DEF',26,74,79,800,253155,0,62,43),P('Adriano Bessa','DEF',24,72,76,800,513113,0,70,48),P('Flamarion','DEF',27,71,74,500,84394,0,52,43),P('William','DEF',33,70,71,0,194229,0,74,62),P('Abel','DEF',22,70,75,860,117681,0,55,40),P('Rogério Matias','DEF',26,66,68,0,379088,0,68,45),P('Guga','OS',24,76,78,2500,1497995,0,79,52),P('Cléber','OS',27,75,77,700,1004140,0,79,52),P('Hugo Cunha','OS',24,74,77,680,1011173,0,77,52),P('Franck Rabarivony','OS',30,74,75,2500,502203,0,74,59),P('André','OS',29,74,76,650,970695,0,74,48),P('Carlos Fangueiro','OS',24,73,76,630,745553,0,72,48),P('Romano Sion','FV',30,76,77,2000,574050,0,75,72),P('Lixa','FV',24,75,79,660,1682277,0,78,50),P('Romeu','FV',26,75,77,2600,1588775,0,77,53),P('Nandinho','FV',28,74,78,2000,613616,0,77,55)
        ]
      },
      {
        id: 'POR_BRA', short: 'BRA', name: 'SC Braga', stadium: '1º de Maio',
        reputation: 70, budget: 5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Quim','KL',25,78,81,1400,1239312,0,81,63),P('Rui Rêgo','KL',21,57,71,0,42303,0,50,40),P('Artur Jorge','DEF',29,76,77,1560,702301,0,79,59),P('Odair','DEF',27,76,78,1300,798948,0,80,66),P('Ricardo Rocha','DEF',22,74,78,450,609547,0,74,48),P('José Nuno Azevedo','DEF',33,73,74,940,308730,0,78,54),P('Armando','DEF',25,72,77,700,617077,0,74,46),P('Idalécio','DEF',27,68,68,750,355986,0,71,50),P('Zé Roberto','OS',23,78,84,0,1435082,0,80,52),P('Paulo Gomes','OS',26,75,78,0,593406,0,75,51),P('Barroso','OS',30,75,77,1000,880374,0,80,66),P('Castanheira','OS',23,74,77,1000,1201474,0,75,52),P('Tito','OS',29,73,75,1000,416984,0,73,54),P('Tiago','OS',20,72,76,380,327060,0,67,48),P('Barata','FV',29,75,80,0,4247647,0,78,72),P('Riva','FV',30,74,76,1900,895748,0,77,57),P('Bakero','FV',23,73,76,1300,3800611,0,72,59),P('Michael Curcija','FV',24,69,75,0,213773,0,59,37)
        ]
      },
      {
        id: 'POR_BEI', short: 'BEI', name: 'Beira-Mar', stadium: 'Mário Duarte',
        reputation: 64, budget: 3.2, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'stripe',
        players: [
          P('Nuno Santos','KL',28,71,74,1600,334218,0,72,48),P('Avelino','KL',25,68,74,725,328334,0,70,48),P('Filipe','DEF',27,72,74,775,316841,0,70,43),P('Cristiano','DEF',24,72,76,750,485984,0,76,50),P('Vítor Silva','DEF',32,69,70,1100,259665,0,73,61),P('Jorge Neves','DEF',31,67,67,680,156176,0,67,43),P('Casal','DEF',21,63,78,100,26924,0,46,40),P('Lobão','DEF',29,63,64,700,167795,0,67,43),P('Rui Dolores','OS',23,74,77,525,1138205,0,77,48),P('Luis Manuel','OS',30,72,74,1700,684764,0,77,55),P('Fernando Aguiar','OS',29,71,71,650,198986,0,72,52),P('Areias','OS',24,71,76,110,36915,0,44,40),P('Hugo','OS',28,71,73,800,591086,0,75,53),P('Marcelinho','OS',22,69,77,0,110914,0,54,43),P('Juninho Petrolina','FV',26,76,79,4500,1573665,0,68,38),P('Demétrios','FV',30,75,78,1300,1515482,0,78,55),P('Fary','FV',26,71,72,725,946761,0,72,52),P('Jorge Gamboa','FV',28,69,71,8000,944656,0,72,50)
        ]
      },
      {
        id: 'POR_GIL', short: 'GIL', name: 'Gil Vicente', stadium: 'Adelino Ribeiro Novo',
        reputation: 64, budget: 3.2, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Paulo Jorge','KL',31,71,72,650,232079,0,70,46),P('Vitor Oliveira','KL',19,51,65,0,12006,0,43,39),P('Sérgio Lomba','DEF',27,68,72,700,236698,0,69,45),P('Lemos','DEF',29,67,68,700,205808,0,71,43),P('Ivo','DEF',21,67,70,0,32075,0,55,41),P('Joca','DEF',21,67,76,600,84685,0,57,43),P('Rui Guerreiro','DEF',26,67,74,500,185978,0,67,47),P('Jorge Casquilha','OS',32,76,77,600,429014,0,75,48),P('Ricardo Nascimento','OS',27,74,77,0,489590,0,72,52),P('Luís Loureiro','OS',24,72,77,700,268346,0,67,43),P('Nilton','OS',22,72,77,700,450922,0,64,46),P('Ricardo','OS',23,71,76,2200,557064,0,73,43),P('Ali','OS',23,69,77,0,283050,0,64,46),P('Marco Nuno','FV',26,73,76,700,520278,0,72,50),P('Rudolph Douala','FV',22,73,77,1600,2053737,0,77,52),P('Maki','FV',22,72,75,500,373117,0,66,48),P('Paulo Alves','FV',31,70,71,790,287610,0,74,54),P('Sérgio Gameiro','OS',25,69,74,530,201402,0,62,46)
        ]
      },
      {
        id: 'POR_VSE', short: 'VFC', name: 'Vitória de Setúbal', stadium: 'do Bonfim',
        reputation: 64, budget: 3.5, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'hoop',
        players: [
          P('Carlos Bossio','KL',27,75,78,0,269242,0,67,57),P('Marco Tábuas','KL',24,72,76,620,553677,0,77,43),P('Eliseu','DEF',32,74,74,650,360676,0,75,48),P('Fernando Mendes','DEF',34,74,74,1300,238490,0,78,68),P('Paulo Ferreira','DEF',22,74,78,0,817942,0,74,48),P('Hugo Costa','DEF',27,73,75,1000,659553,0,77,59),P('Hugo','DEF',21,72,86,0,47740,0,41,38),P('Nélson Veiga','DEF',23,71,75,0,169369,0,64,43),P('Ico','OS',28,74,77,730,1057109,0,74,48),P('Hélio','OS',31,74,75,930,726873,0,78,55),P('Sandro','OS',24,73,78,0,421971,0,75,54),P('Nuno Campos','OS',26,71,74,700,857632,0,74,50),P('Costa','OS',27,71,75,1200,291218,0,70,55),P('Marco Ferreira','OS',23,71,78,330,180869,0,52,42),P('Meyong','FV',20,75,78,0,1119517,0,70,67),P('Hugo Henrique','FV',26,75,79,1000,1933297,0,77,54),P('Rui Miguel','FV',26,72,78,1000,1496961,0,74,55),P('Jean Paulista','FV',23,67,67,800,422941,0,75,43)
        ]
      },
      {
        id: 'POR_SCL', short: 'SCL', name: 'Santa Clara', stadium: 'de São Miguel',
        reputation: 61, budget: 2.8, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Jorge Silva','KL',29,74,76,1000,502423,0,77,55),P('Adir','KL',29,68,71,0,220472,0,72,46),P('Sérgio Nunes','DEF',26,74,77,3100,230648,0,63,44),P('Telmo','DEF',26,73,75,0,233556,0,70,43),P('José Leal','DEF',36,71,72,1300,30938,0,73,52),P('Rui Gregório','DEF',32,68,69,780,126851,0,71,48),P('Nuno Portela','DEF',25,68,71,400,77159,0,57,42),P('Cláudio Abreu','DEF',30,64,66,600,76540,0,63,44),P('Paulo Figueiredo','OS',28,75,76,1100,538561,0,74,48),P('Toñito','OS',24,75,77,4500,1589200,0,78,59),P('Paiva','OS',28,74,74,1300,473217,0,78,52),P('Vitor Vieira','OS',28,74,76,1000,582910,0,77,60),P('Mauricio Hanuch','OS',24,73,75,4300,882081,0,67,59),P('Idrissa Keita','OS',24,73,77,2800,1674814,0,77,72),P('George','FV',23,74,77,720,742535,0,77,43),P('Idebrando Brandão','FV',31,74,74,570,415244,0,77,48),P('Flávio Galvão','FV',23,70,74,0,517006,0,73,51),P('Toni','FV',34,70,71,750,42608,0,73,52)
        ]
      },
      {
        id: 'POR_VAR', short: 'VAR', name: 'Varzim', stadium: 'do Varzim',
        reputation: 60, budget: 2.5, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Hilário','KL',25,75,78,1750,809029,0,75,66),P('Litos','KL',27,72,77,750,32251,0,52,40),P('Alexandre','DEF',27,73,74,1100,371932,0,71,48),P('Paulo Sérgio','DEF',32,72,74,670,274307,0,75,46),P('Sérgio','DEF',24,67,81,300,56129,0,52,43),P('Christophe Jouault','DEF',26,66,70,0,214337,0,67,37),P('Roland','DEF',20,46,50,0,13548,0,43,41),P('Paulo Piedade','OS',31,76,76,1100,657563,0,77,48),P('Víctor Manuel Torres Mestre','OS',30,76,78,0,811504,0,79,78),P('Gilmar','OS',27,75,78,800,407101,0,67,43),P('Mariano','OS',25,75,80,1100,550131,0,73,54),P('Vitor Manuel','OS',30,73,75,650,665904,0,77,52),P('Margarido','OS',31,72,74,800,241227,0,64,40),P('Mendonça','FV',18,76,80,550,1167522,0,72,52),P('Marco Freitas','FV',24,75,79,900,524218,0,70,48),P('Dimitri Prokopenko','FV',29,72,76,900,743989,0,73,59),P('Toni Vidigal','FV',26,70,74,550,258491,0,70,46),P('Medeiros','OS',24,71,71,400,25541,0,44,40)
        ]
      },
      {
        id: 'POR_SAL', short: 'SAL', name: 'Salgueiros', stadium: 'Vidal Pinheiro',
        reputation: 60, budget: 2.6, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Rui Correia','KL',33,75,76,2900,590208,0,79,64),P('Ivo','KL',20,69,69,260,19370,0,43,39),P('Emerson','DEF',23,72,77,0,509165,0,71,52),P('Nandinho','DEF',25,68,74,0,264538,0,64,43),P('Carlos Andrade','DEF',20,67,71,0,60176,0,59,43),P('Ricardo Fernandes','DEF',23,67,71,500,207713,0,64,40),P('Nélson','DEF',25,67,73,800,283120,0,67,46),P('Ivan Litera','OS',25,72,72,0,790330,0,72,48),P('Marco Freitas','OS',28,72,74,3300,957003,0,75,55),P('Edu','OS',24,72,77,0,204198,0,55,41),P('Bodunha','OS',26,71,73,400,357308,0,70,45),P('Nuno Carrasqueira','OS',23,71,77,0,419229,0,74,51),P('Rui Ferreira','OS',28,71,74,700,455353,0,70,47),P('João Pedro','FV',26,74,76,670,1183874,0,74,46),P('Aristides Masi','FV',24,74,78,0,281065,0,55,52),P('Caló','FV',25,73,76,0,1178613,0,72,46),P('Basílio Almeida','FV',29,71,74,900,926906,0,74,52),P('Carlos Ferreira','OS',30,70,72,830,442899,0,71,46)
        ]
      },
      {
        id: 'POR_FAR', short: 'FAR', name: 'Farense', stadium: 'São Luís',
        reputation: 60, budget: 2.5, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Raúl Iglesias','KL',26,69,75,900,340038,0,70,65),P('Zoran Mijanovic','KL',27,68,72,750,194965,0,71,54),P('Sebastián Herrera','DEF',32,75,75,0,299699,0,74,57),P('Carlos Fernandes','DEF',23,74,78,900,701828,0,77,54),P('Hugo Laranjo','DEF',25,69,70,0,188154,0,63,38),P('Roberto','DEF',21,48,54,0,15095,0,46,41),P('Clemente','DEF',19,48,71,350,8172,0,40,37),P('Carlos Costa','OS',34,71,72,900,149107,0,74,48),P('Ivan Djurdjevic','OS',24,70,74,650,699119,0,72,54),P('Mozer','OS',29,70,71,0,538997,0,74,50),P('Rodri','OS',24,70,74,1000,548503,0,70,46),P('Paulo Ferreira','OS',27,70,72,1000,650802,0,73,55),P('Sabugo','OS',24,67,69,660,189387,0,64,43),P('Hassan','FV',36,72,74,1250,75812,0,75,63),P('Cavaco','FV',29,67,68,600,395273,0,69,52),P('Everson','FV',25,67,75,400,390872,0,62,41),P('Patrick','FV',22,66,67,400,111259,0,52,46),P('Fábio','OS',19,52,76,300,44684,0,46,40)
        ]
      },
      {
        id: 'POR_ALV', short: 'ALV', name: 'Alverca', stadium: 'Complexo de Alverca',
        reputation: 62, budget: 3, kit1: ['#1d4ed8', '#dc2626'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'half',
        players: [
          P('Yannick Quesnel','KL',27,71,72,0,439857,0,74,55),P('Ernesto','KL',21,63,74,0,25397,0,46,40),P('Nicolas Paviot','DEF',26,73,75,1000,373063,0,75,50),P('Nélson Veríssimo','DEF',24,71,76,1000,440381,0,74,52),P('Correia','DEF',22,70,77,500,430532,0,74,59),P('Marco Almeida','DEF',24,69,71,950,436043,0,74,52),P('Gaspar','DEF',26,69,72,900,330615,0,72,54),P('Rui Capucho','DEF',28,67,71,700,65381,0,66,43),P('Ronald García','OS',20,76,83,0,1038187,0,72,52),P('Rui Borges','OS',27,76,78,700,758089,0,77,55),P('Ricardo Ramires','OS',25,75,77,1600,844484,0,77,55),P('Poejo','OS',27,72,75,0,504370,0,77,55),P('Cristian Zárate','OS',21,72,78,0,48522,0,55,46),P('José António','OS',24,71,71,900,498319,0,72,48),P('Anderson','FV',23,75,78,700,1083428,0,77,43),P('Cajú','FV',24,75,77,1000,1130942,0,77,59),P('Quinzinho','FV',27,71,76,900,873893,0,74,52),P('Vargas','FV',22,70,76,1000,609632,0,72,43)
        ]
      }
    ]
  });
})(window.FGM);

