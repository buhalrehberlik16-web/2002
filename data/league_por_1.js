(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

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
          P('Nélson','KL',25,77), P('Tiago','KL',27,68), P('Beto','DEF',25,77),
          P('André Cruz','DEF',32,76), P('Rui Jorge','DEF',28,76), P('César Prates','DEF',26,72),
          P('Phil Babb','DEF',30,70), P('Facundo Quiroga','DEF',23,71), P('Paulo Bento','OS',32,77),
          P('Pedro Barbosa','OS',31,78), P('Hugo Viana','OS',18,75), P('Ricardo Quaresma','OS',17,74),
          P('Rodrigo Tello','OS',21,70), P('Sá Pinto','FV',28,76), P('Mário Jardel','FV',27,85),
          P('João Pinto','FV',30,82), P('Marius Niculae','FV',20,72), P('Vitali Kutuzov','FV',21,68),
          P('Cristiano Ronaldo','OS',16,67)
        ]
      },
      {
        id: 'POR_BOA', short: 'BOA', name: 'Boavista', stadium: 'do Bessa',
        reputation: 77, budget: 7, kit1: ['#111827', '#ffffff'], kit2: ['#facc15', '#111827'], pattern: 'half',
        players: [
          P('Ricardo','KL',25,78), P('William','KL',28,66), P('Frechaut','DEF',23,73),
          P('Pedro Emanuel','DEF',26,74), P('Paulo Turra','DEF',27,72), P('Erivan','DEF',26,70),
          P('Ávalos','DEF',23,67), P('Bosingwa','DEF',19,67), P('Petit','OS',24,78),
          P('Rui Óscar','OS',25,70), P('Martelinho','OS',26,72), P('Duda','OS',21,71),
          P('Erwin Sánchez','OS',31,73), P('Glauber','DEF',24,67), P('Elpídio Silva','FV',26,75),
          P('Serginho','FV',26,72), P('Alexandre Goulart','FV',25,69), P('Jorge Couto','OS',31,70)
        ]
      },
      {
        id: 'POR_FCP', short: 'POR', name: 'FC Porto', stadium: 'das Antas',
        reputation: 83, budget: 15, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#facc15', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Vítor Baía','KL',31,83), P('Sérgio Leite','KL',22,66), P('Jorge Costa','DEF',29,81),
          P('Ricardo Carvalho','DEF',23,80), P('Nuno Valente','DEF',26,74), P('Carlos Secretário','DEF',31,74),
          P('Mário Silva','DEF',24,70), P('Jorge Andrade','DEF',23,76), P('Costinha','OS',26,78),
          P('Deco','OS',24,84), P('Dmitri Alenichev','OS',28,76), P('Capucho','OS',29,78),
          P('Carlos Paredes','OS',25,73), P('Clayton','OS',26,71), P('Pena','FV',27,78),
          P('Benni McCarthy','FV',23,78), P('Hélder Postiga','FV',19,72), P('Cândido Costa','OS',20,67),
          P('Rubens Júnior','DEF',26,68)
        ]
      },
      {
        id: 'POR_BEN', short: 'SLB', name: 'SL Benfica', stadium: 'da Luz',
        reputation: 81, budget: 14, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Robert Enke','KL',24,79), P('José Moreira','KL',19,69), P('Miguel','DEF',21,74),
          P('Argel','DEF',27,75), P('Júlio César','DEF',22,72), P('Marco Caneira','DEF',22,72),
          P('Diogo Luís','DEF',21,68), P('Emanuele Pesaresi','DEF',24,70), P('Fernando Meira','DEF',23,75),
          P('Petit','OS',24,75), P('Tiago Mendes','OS',20,74), P('João Manuel Pinto','DEF',28,72),
          P('Karel Poborský','OS',29,78), P('Simão Sabrosa','OS',21,81), P('Anders Andersson','OS',27,72),
          P('Carlitos','OS',24,70), P('Mantorras','FV',19,76), P('Tomislav Šokota','FV',24,75),
          P('Edgaras Jankauskas','FV',26,75)
        ]
      },
      {
        id: 'POR_BEL', short: 'BEL', name: 'Belenenses', stadium: 'do Restelo',
        reputation: 67, budget: 4, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Marco Aurélio','KL',30,68), P('Pedro Alves','KL',22,62), P('Filgueira','DEF',28,66),
          P('Wilson','DEF',29,66), P('Tuck','DEF',30,65), P('Sousa','DEF',26,66),
          P('César Peixoto','OS',21,68), P('Neca','OS',21,68), P('Verona','OS',24,64),
          P('Marco Paulo','OS',25,66), P('Lito Vidigal','OS',32,64), P('Marcão','FV',27,68),
          P('Cafú','FV',23,66), P('Dário','FV',23,67), P('Leonardo','FV',24,65),
          P('Fábio Januário','OS',21,62), P('Saná','DEF',26,62), P('Hugo Leal','OS',21,66)
        ]
      },
      {
        id: 'POR_MAR', short: 'MAR', name: 'Marítimo', stadium: 'dos Barreiros',
        reputation: 69, budget: 4.5, kit1: ['#16a34a', '#dc2626'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Gilmar','KL',31,70), P('Nélson Pereira','KL',25,65), P('Zé Carlos','DEF',26,66),
          P('Albertino','DEF',29,65), P('Vítor Pereira','DEF',23,64), P('Jorge Soares','DEF',29,67),
          P('Mitchell van der Gaag','DEF',29,68), P('Bino','OS',28,66), P('Mariano','OS',26,65),
          P('Ilian Iliev','OS',32,68), P('Bruno','OS',24,66), P('Kenedy','OS',27,68),
          P('Gaúcho','FV',26,71), P('Marius Șumudică','FV',30,69), P('Danny','FV',18,66),
          P('Rómulo','FV',24,64), P('Dinda','FV',24,65), P('Pepe','DEF',18,66)
        ]
      },
      {
        id: 'POR_LEI', short: 'LEI', name: 'União de Leiria', stadium: 'Dr. Magalhães Pessoa',
        reputation: 70, budget: 4.5, kit1: ['#ffffff', '#dc2626'], kit2: ['#111827', '#ffffff'], pattern: 'plain',
        players: [
          P('Costinha','KL',27,69), P('Helton','KL',23,72), P('Bilro','DEF',29,66),
          P('Luís Filipe','DEF',22,67), P('Renato','DEF',26,68), P('Paulo Duarte','DEF',32,66),
          P('Nuno Valente','DEF',26,71), P('Tiago','OS',20,71), P('Silas','OS',25,72),
          P('Maciel','OS',22,68), P('Jaques','OS',25,65), P('Éder Gaúcho','DEF',24,66),
          P('Derlei','FV',26,77), P('João Paulo','FV',21,66), P('Duah','FV',24,65),
          P('Leão','OS',27,64), P('Marco Almeida','DEF',24,63), P('Kikas','OS',22,62)
        ]
      },
      {
        id: 'POR_PAC', short: 'PAC', name: 'Paços de Ferreira', stadium: 'da Mata Real',
        reputation: 64, budget: 3.2, kit1: ['#facc15', '#16a34a'], kit2: ['#16a34a', '#facc15'], pattern: 'plain',
        players: [
          P('Pedro','KL',27,66), P('Pinheiro','KL',24,61), P('Júlio César','DEF',26,64),
          P('Adalberto','DEF',32,64), P('Beto','DEF',25,64), P('Pedrinha','OS',23,66),
          P('Everaldo','DEF',27,63), P('Rui Miguel','OS',18,60), P('Paulo Sousa','OS',25,63),
          P('Zé Manel','OS',26,68), P('Mário Sérgio','DEF',20,64), P('Beto Severo','OS',25,63),
          P('Leonardo','FV',26,67), P('Mauro','FV',27,68), P('Rafael','FV',22,65),
          P('Queirós','OS',24,62), P('Cadú','DEF',19,61), P('Geraldo','DEF',26,62)
        ]
      },
      {
        id: 'POR_VGU', short: 'VSC', name: 'Vitória de Guimarães', stadium: 'D. Afonso Henriques',
        reputation: 70, budget: 5, kit1: ['#ffffff', '#111827'], kit2: ['#111827', '#ffffff'], pattern: 'plain',
        players: [
          P('Nuno Santos','KL',28,70), P('Jean-François Palatsi','KL',30,66), P('Vítor Paneira','OS',35,66),
          P('Pedro Mendes','OS',22,74), P('Cléber','DEF',27,68), P('Abel Silva','DEF',31,66),
          P('Rui Marques','DEF',24,67), P('Nuno Assis','OS',23,70), P('Gunduz','OS',24,64),
          P('Flávio Meireles','OS',24,68), P('Fernando Meira','DEF',23,71), P('Fangueiro','OS',24,66),
          P('Riva','FV',27,69), P('Evandro','FV',26,69), P('Romeu','FV',26,68),
          P('Lixa','OS',24,67), P('Sion','DEF',26,64), P('Marco Ferreira','OS',23,67)
        ]
      },
      {
        id: 'POR_BRA', short: 'BRA', name: 'SC Braga', stadium: '1º de Maio',
        reputation: 70, budget: 5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Quim','KL',25,74), P('Marco','KL',27,63), P('Artur Jorge','DEF',29,66),
          P('Paulo Jorge','DEF',20,64), P('Idalécio','DEF',28,66), P('Zé Nuno Azevedo','DEF',32,65),
          P('Beto','DEF',24,65), P('Castanheira','OS',24,67), P('Andersen','OS',25,65),
          P('Barroso','OS',28,69), P('Miklós Fehér','FV',22,72), P('Wender','OS',26,70),
          P('Abílio','OS',30,66), P('Zé Roberto','FV',24,68), P('Riva','FV',26,66),
          P('Ricardo Rocha','DEF',22,69), P('Toni','FV',29,67), P('Telmo','DEF',27,64)
        ]
      },
      {
        id: 'POR_BEI', short: 'BEI', name: 'Beira-Mar', stadium: 'Mário Duarte',
        reputation: 64, budget: 3.2, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'stripe',
        players: [
          P('Nuno','KL',27,66), P('Rui Correia','KL',33,64), P('Cristiano','DEF',24,65),
          P('Lobão','DEF',27,63), P('Gila','DEF',34,63), P('Eusébio','DEF',34,63),
          P('Rui Dolores','OS',23,66), P('Dino','OS',25,63), P('Fernando Aguiar','OS',29,67),
          P('Fary Faye','FV',26,71), P('Detinho','FV',27,67), P('Ribeiro','OS',26,63),
          P('Juninho Petrolina','OS',26,65), P('Tonel','DEF',21,65), P('Sousa','OS',26,63),
          P('Ricardo Sousa','OS',22,69), P('António Carlos','DEF',22,61), P('Sérgio Brito','FV',23,63)
        ]
      },
      {
        id: 'POR_GIL', short: 'GIL', name: 'Gil Vicente', stadium: 'Adelino Ribeiro Novo',
        reputation: 64, budget: 3.2, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Paulo Jorge','KL',31,66), P('Sérgio','KL',24,61), P('Lemos','DEF',29,63),
          P('Paulo Gomes','DEF',26,63), P('Carlitos','DEF',25,65), P('Gaspar','DEF',25,64),
          P('Petit','OS',24,66), P('Nunes','DEF',24,63), P('Braíma','OS',26,64),
          P('Casquilha','OS',31,63), P('Paulo Alves','FV',31,69), P('Pinheiro','FV',27,65),
          P('Ali El Omari','OS',23,63), P('Luís Coentrão','OS',25,65), P('Nuno Amaro','FV',25,63),
          P('Vítor Castanheira','OS',24,64), P('Mário Carlos','OS',21,61), P('Duarte','DEF',26,61)
        ]
      },
      {
        id: 'POR_VSE', short: 'VFC', name: 'Vitória de Setúbal', stadium: 'do Bonfim',
        reputation: 64, budget: 3.5, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'hoop',
        players: [
          P('Marco Tábuas','KL',24,66), P('Hélio','KL',26,62), P('Auri','DEF',25,64),
          P('Mário Loja','DEF',23,65), P('Hugo Costa','DEF',28,65), P('Freitas','DEF',25,63),
          P('Sandro','OS',24,67), P('Hélio Sousa','OS',32,67), P('Mário Carlos','OS',21,61),
          P('Rui Miguel','OS',21,63), P('Jorginho','OS',24,67), P('Albert Meyong','FV',20,70),
          P('Mário Jorge','FV',25,65), P('Varela','FV',23,65), P('Carlos Pinto','OS',28,63),
          P('Chipenda','DEF',24,61), P('Costa','DEF',27,63), P('Chiquinho','OS',27,65)
        ]
      },
      {
        id: 'POR_SCL', short: 'SCL', name: 'Santa Clara', stadium: 'de São Miguel',
        reputation: 61, budget: 2.8, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Jorge Silva','KL',29,64), P('Sérgio','KL',24,59), P('Sérgio Nunes','DEF',27,61),
          P('Telmo','DEF',26,61), P('Kali','DEF',22,64), P('Portela','DEF',27,61),
          P('Glauber','DEF',24,63), P('Brandão','OS',25,62), P('Figueiredo','OS',29,63),
          P('Paulo Jorge','OS',26,63), P('Miner','OS',25,65), P('Toñito','OS',24,67),
          P('Paulinho','FV',26,65), P('João Pedro','FV',21,62), P('Rui Gregório','FV',25,63),
          P('Vitoriano','OS',24,61), P('Beto','DEF',26,61), P('Marco Paulo','FV',25,63)
        ]
      },
      {
        id: 'POR_VAR', short: 'VAR', name: 'Varzim', stadium: 'do Varzim',
        reputation: 60, budget: 2.5, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Paulo Santos','KL',28,65), P('Beto','KL',19,60), P('Nuno Mendes','DEF',23,61),
          P('Alexandre','DEF',25,61), P('Vítor Silva','DEF',27,61), P('Rui Correia','DEF',26,60),
          P('Marco Freitas','OS',29,63), P('Bastos','OS',27,61), P('Kiko','OS',25,62),
          P('Quim Berto','DEF',29,63), P('Bruno Alves','DEF',19,65), P('Mendonça','OS',24,65),
          P('Gilmar','FV',24,64), P('Rodolfo','FV',26,63), P('Rui Baião','FV',21,61),
          P('Nuno Sousa','OS',24,61), P('Rafael','FV',22,62), P('José António','DEF',25,59)
        ]
      },
      {
        id: 'POR_SAL', short: 'SAL', name: 'Salgueiros', stadium: 'Vidal Pinheiro',
        reputation: 60, budget: 2.6, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Sérgio Leite','KL',22,64), P('Mário Silva','KL',28,60), P('Litos','DEF',27,63),
          P('Paulo Sérgio','DEF',28,61), P('Nuno Gomes','DEF',25,61), P('Sérgio Duarte','DEF',24,61),
          P('Bessa','OS',25,62), P('Cao','OS',32,64), P('Mário Loja','DEF',24,61),
          P('Deco','OS',24,65), P('Pedro Reis','OS',26,63), P('Calado','OS',27,65),
          P('Toy','FV',24,66), P('Nandinho','FV',25,62), P('Binho','FV',24,62),
          P('Fábio','OS',22,60), P('Zé António','DEF',24,61), P('Kiko','FV',25,61)
        ]
      },
      {
        id: 'POR_FAR', short: 'FAR', name: 'Farense', stadium: 'São Luís',
        reputation: 60, budget: 2.5, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Fernando Brassard','KL',29,65), P('Ricardo','KL',24,60), P('Herrera','DEF',28,63),
          P('Vítor Moreno','DEF',20,61), P('Marco Silva','DEF',24,62), P('Rui Miguel','DEF',26,61),
          P('Kenedy','DEF',27,63), P('Bruno Alves','DEF',19,63), P('Carlos Fernandes','OS',23,62),
          P('Hassan Nader','FV',36,66), P('Rodrigão','FV',23,64), P('Patrick','FV',25,64),
          P('Djurdjević','OS',26,62), P('Mário Jorge','OS',26,62), P('Beto','OS',25,60),
          P('Rui Neves','OS',24,61), P('Cavaco','FV',25,62), P('Paulo Torres','DEF',29,62)
        ]
      },
      {
        id: 'POR_ALV', short: 'ALV', name: 'Alverca', stadium: 'Complexo de Alverca',
        reputation: 62, budget: 3, kit1: ['#1d4ed8', '#dc2626'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'half',
        players: [
          P('Paulo Santos','KL',28,66), P('Yannick','KL',24,62), P('Marco Caneira','DEF',22,67),
          P('Veríssimo','DEF',23,63), P('Ricardo Carvalho','DEF',23,69), P('Vítor Gazimba','DEF',25,61),
          P('Zé da Rocha','DEF',26,61), P('Maniche','OS',23,72), P('André Macanga','OS',23,65),
          P('Hugo Leal','OS',21,67), P('Tinaia','OS',26,63), P('Ramires','OS',25,64),
          P('Cajú','FV',24,66), P('Mantorras','FV',19,69), P('Zeferino','FV',23,64),
          P('Diogo Luís','DEF',21,62), P('Rui Borges','OS',27,61), P('Rui Correia','FV',24,61)
        ]
      }
    ]
  });
})(window.FGM);