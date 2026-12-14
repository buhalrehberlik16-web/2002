(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

  FGM.Registry.registerCountry({
    id: 'GRE', name: { tr: 'Yunanistan', en: 'Greece' },
    isEuropean: true, uefaRank: 6, clSpots: 2, uefaSpots: 3
  });

  FGM.Registry.registerLeague({
    id: 'GRE_1', countryId: 'GRE', tier: 1,
    name: { tr: 'Yunanistan Alpha Ethniki', en: 'Alpha Ethniki' },
    reputation: 76, relegationCount: 2,
    clubs: [
      {
        id: 'GRE_OLY', short: 'OLY', name: 'Olympiacos', stadium: 'OAKA',
        reputation: 79, budget: 11, kit1: ['#dc2626', '#ffffff'], kit2: ['#1e3a8a', '#ffffff'], pattern: 'stripe',
        players: [
          P('Dimitrios Eleftheropoulos','KL',25,78), P('Angelos Georgiou','KL',26,66), P('Christos Patsatzoglou','DEF',22,74),
          P('Paraskevas Antzas','DEF',25,74), P('Stelios Venetidis','DEF',24,73), P('Grigoris Georgatos','DEF',28,78),
          P('Jorge Bermúdez','DEF',30,76), P('Anastasios Pantos','DEF',25,69), P('Zé Elias','OS',25,77),
          P('Predrag Đorđević','OS',29,81), P('Stelios Giannakopoulos','OS',27,79), P('Christian Karembeu','OS',30,78),
          P('Ieroklis Stoltidis','OS',26,74), P('Andreas Niniadis','OS',30,72), P('Giovanni','FV',29,82),
          P('Alexis Alexandris','FV',32,76), P('Lambros Choutos','FV',21,72), P('Zizi Roberts','FV',22,70)
        ]
      },
      {
        id: 'GRE_PAO', short: 'PAO', name: 'Panathinaikos', stadium: 'Apostolos Nikolaidis',
        reputation: 80, budget: 10, kit1: ['#15803d', '#ffffff'], kit2: ['#ffffff', '#15803d'], pattern: 'plain',
        players: [
          P('Antonis Nikopolidis','KL',30,80), P('Kostas Chalkias','KL',27,70), P('Giourkas Seitaridis','DEF',20,76),
          P('René Henriksen','DEF',32,76), P('Giannis Goumas','DEF',26,76), P('Takis Fyssas','DEF',28,76),
          P('Sotiris Kyrgiakos','DEF',22,74), P('Daniel Šarić','DEF',29,71), P('Angelos Basinas','OS',25,78),
          P('Giorgos Karagounis','OS',24,80), P('Paulo Sousa','OS',31,77), P('Joonas Kolkka','OS',26,74),
          P('Jan Michaelsen','OS',30,72), P('Derek Boateng','OS',18,69), P('Michalis Konstantinou','FV',23,78),
          P('Emmanuel Olisadebe','FV',22,79), P('Nikos Liberopoulos','FV',26,78), P('Goran Vlaović','FV',29,75)
        ]
      },
      {
        id: 'GRE_AEK', short: 'AEK', name: 'AEK Athens', stadium: 'Nikos Goumas',
        reputation: 78, budget: 9, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'stripe',
        players: [
          P('Dionisis Chiotis','KL',24,74), P('Elias Atmatsidis','KL',32,71), P('Michalis Kasapis','DEF',30,75),
          P('Carlos Gamarra','DEF',30,81), P('Traianos Dellas','DEF',25,76), P('Nikos Kostenoglou','DEF',30,71),
          P('Nikos Georgeas','DEF',24,69), P('Marinos Ouzounidis','DEF',32,69), P('Theodoros Zagorakis','OS',29,79),
          P('Vasilios Tsiartas','OS',28,81), P('Vasilios Lakis','OS',25,76), P('Akis Zikos','OS',27,76),
          P('Kostas Katsouranis','OS',22,72), P('Fernando Navas','OS',24,70), P('Demis Nikolaidis','FV',27,81),
          P('Sotiris Konstantinidis','FV',24,70), P('Ilie Iordache','OS',24,68), P('Christos Maladenis','OS',27,72)
        ]
      },
      {
        id: 'GRE_PAO2', short: 'POK', name: 'PAOK', stadium: 'Toumba Stadium',
        reputation: 74, budget: 6, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Kyriakos Tohouroglou','KL',29,72), P('Daniel Fernandes','KL',18,63), P('Vangelis Nastos','DEF',21,67),
          P('Ifeanyi Udeze','DEF',21,72), P('Stelios Venetidis','DEF',24,70), P('Mariusz Kukiełka','DEF',24,69),
          P('Loukas Karadimos','DEF',27,67), P('Pantelis Kafes','OS',23,73), P('Georgios Georgiadis','OS',29,76),
          P('Guy Feutchine','OS',24,70), P('Kostas Frantzeskos','OS',32,72), P('Sladan Spasić','OS',28,68),
          P('Ioannis Okkas','FV',24,76), P('Giaseemakis Giaseemi','FV',22,71), P('Zisis Vryzas','FV',27,73),
          P('Dimitris Salpingidis','FV',20,69), P('Nikos Frousos','FV',27,70), P('Panagiotis Engomitis','OS',29,69)
        ]
      },
      {
        id: 'GRE_XAN', short: 'XAN', name: 'Skoda Xanthi', stadium: 'Xanthi Arena',
        reputation: 67, budget: 3.2, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Juraj Buček','KL',27,69), P('Anastasios Tsakmakidis','KL',28,61), P('Kostas Korkis','DEF',26,64),
          P('Stylianos Sfakianakis','OS',25,65), P('Marinos Ouzounidis','DEF',32,67), P('Giannis Zapropoulos','DEF',27,64),
          P('Vasilis Torosidis','DEF',16,60), P('Petros Tengelidis','OS',27,64), P('Levent Kartop','OS',21,64),
          P('Luciano de Souza','OS',29,71), P('Abderrahim Ouakili','OS',30,70), P('Labros Vangelis','OS',19,63),
          P('Zdeněk Svoboda','OS',29,67), P('František Šťastný','FV',26,66), P('Ender Alkan','DEF',24,63),
          P('Nikos Kehagias','FV',32,66), P('Sokratis Bountouris','FV',24,65), P('Kelvin Sebwe','OS',29,66)
        ]
      },
      {
        id: 'GRE_IRA', short: 'IRA', name: 'Iraklis', stadium: 'Kaftanzoglio',
        reputation: 69, budget: 4, kit1: ['#38bdf8', '#ffffff'], kit2: ['#ffffff', '#38bdf8'], pattern: 'plain',
        players: [
          P('Georgios Ambaris','KL',19,64), P('Angelos Georgiou','KL',26,65), P('Takis Gonias','OS',29,68),
          P('Anastasios Katsabis','DEF',28,68), P('Nikos Karageorgiou','DEF',38,63), P('Ioannis Taralidis','OS',20,64),
          P('Christos Kostis','FV',29,68), P('Ieroklis Stoltidis','OS',26,71), P('Ederson Fofonka','FV',27,69),
          P('Ebenezer Hagan','OS',25,68), P('James Debbah','FV',31,68), P('Georgios Xenidis','DEF',26,65),
          P('Andreas Niniadis','OS',30,68), P('Miodrag Medan','FV',31,66), P('Dimitris Sialmas','FV',15,58),
          P('Panagiotis Lagos','OS',16,60), P('Georgios Kyriazis','DEF',21,64), P('Petros Kanakoudis','DEF',17,59)
        ]
      },
      {
        id: 'GRE_PAN', short: 'PNS', name: 'Panionios', stadium: 'Nea Smyrni',
        reputation: 67, budget: 3.5, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Jaroslav Drobný','KL',21,71), P('Georgios Souloganis','KL',28,61), P('Vangelis Mantzios','FV',18,63),
          P('Nikos Spyropoulos','DEF',17,62), P('Efthymis Kouloucheris','DEF',20,62), P('Giannis Kontis','DEF',27,64),
          P('Andreas Lagopatis','OS',26,64), P('Kostas Kiassos','OS',25,66), P('Marko Šimić','FV',26,66),
          P('Radek Onderka','FV',28,66), P('Erol Bulut','DEF',26,67), P('Georgios Tzavelas','DEF',13,54),
          P('Nikolaos Karabelas','DEF',16,58), P('Miodrag Stošić','DEF',20,62), P('Grigoris Makos','OS',14,56),
          P('Alexandros Tziolis','OS',16,60), P('Alain Raguel','DEF',25,65), P('Piotr Mosór','DEF',27,64)
        ]
      },
      {
        id: 'GRE_OFI', short: 'OFI', name: 'OFI Crete', stadium: 'Theodoros Vardinogiannis',
        reputation: 66, budget: 3, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Michalis Sifakis','KL',16,60), P('Kostas Chaniotakis','KL',33,64), P('Ilias Kotsios','DEF',24,64),
          P('Manolis Dermitzakis','DEF',25,63), P('Georgios Koltsis','DEF',26,63), P('Nikos Nioplias','OS',36,68),
          P('Ronald Gómez','FV',26,71), P('Mauricio Solís','OS',28,68), P('Wilson Muñoz','OS',26,65),
          P('Nikos Machlas','FV',28,70), P('Giannis Anastasiou','FV',28,68), P('Manolis Roubakis','DEF',22,62),
          P('Konstantinos Kiassos','OS',25,64), P('Christos Bourbos','DEF',18,60), P('Stavros Stavrakakis','OS',24,62),
          P('Georgios Digozis','OS',27,64), P('Michalis Fragoulakis','OS',18,59), P('Nikos Papadopoulos','DEF',30,63)
        ]
      },
      {
        id: 'GRE_ARI', short: 'ARI', name: 'Aris Thessaloniki', stadium: 'Kleanthis Vikelidis',
        reputation: 68, budget: 3.8, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'plain',
        players: [
          P('Fanis Katergiannakis','KL',27,72), P('Christos Lambakis','KL',22,61), P('Avraam Papadopoulos','DEF',16,60),
          P('Ioannis Mallous','DEF',27,64), P('Nikos Papadopoulos','DEF',30,65), P('Spyros Gogolos','DEF',23,64),
          P('Angelos Charisteas','FV',21,74), P('Georgios Kousas','DEF',19,61), P('Giorgos Koltsidas','DEF',30,64),
          P('Petros Passalis','OS',28,65), P('Saša Ćirić','FV',33,70), P('Dimitris Geladaris','DEF',26,63),
          P('Agisilaos Pasas','OS',23,63), P('Richard Knopper','OS',24,70), P('Nasief Morris','DEF',20,66),
          P('Georgios Theodoridis','OS',21,65), P('Fotis Kiskidis','OS',24,62), P('Sokratis Fytanidis','DEF',17,59)
        ]
      },
      {
        id: 'GRE_EGA', short: 'EGA', name: 'Egaleo FC', stadium: 'Stavros Mavrothalassitis',
        reputation: 64, budget: 2.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Luigi Cennamo','KL',21,64), P('Mahamadou Sidibé','KL',22,64), P('Giannis Skopelitis','OS',23,66),
          P('Anestis Agritis','FV',20,66), P('Dimitris Meidanis','DEF',26,62), P('Georgios Alexopoulos','DEF',24,65),
          P('Giannis Chloros','FV',22,64), P('Nikos Nikolopoulos','OS',25,63), P('Christos Papoutsis','DEF',24,62),
          P('Manolis Psomas','DEF',22,63), P('Georgios Fotakis','OS',19,63), P('Giorgos Barkoglou','OS',23,65),
          P('Danijel Cesarec','FV',18,62), P('Sotiris Antoniou','OS',25,62), P('Edusei','OS',22,63),
          P('Konstantinos Papoutsis','DEF',22,61), P('Nikos Tzanetopoulos','DEF',25,61), P('Christos Moustogiannis','OS',18,59)
        ]
      },
      {
        id: 'GRE_AKR', short: 'AKR', name: 'Akratitos', stadium: 'Yiannis Pathiakakis',
        reputation: 60, budget: 2, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Panagiotis Bartzokas','KL',24,62), P('Vasilis Karagounis','KL',25,59), P('Giannis Gitsis','DEF',26,61),
          P('Vangelis Kaounos','FV',23,63), P('Georgios Ziakas','OS',24,61), P('Georgios Poulopoulos','DEF',26,61),
          P('Ilias Ioannou','FV',21,62), P('Dimitris Ziogas','FV',20,61), P('Nektarios Alexandrou','OS',17,60),
          P('Thanasis Kostoulas','DEF',25,63), P('Panagiotis Kordonouris','DEF',25,61), P('Sotiris Tsatsos','OS',23,60),
          P('Bogdan Andone','OS',26,63), P('Bernardo Vasconcelos','FV',22,63), P('Piotr Świerczewski','OS',29,65),
          P('Konstantinos Louboutis','DEF',22,62), P('Christos Karipidis','DEF',18,60), P('Stavros Tziortziopoulos','DEF',23,62)
        ]
      },
      {
        id: 'GRE_ION', short: 'ION', name: 'Ionikos', stadium: 'Neapoli Stadium',
        reputation: 63, budget: 2.4, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Foto Strakosha','KL',36,68), P('Dimitris Sotiriou','KL',14,54), P('Giannis Xanthopoulos','DEF',34,62),
          P('Theodoros Pachatouridis','DEF',33,62), P('Giorgos Daraklitsas','DEF',29,62), P('Oliver Makor','OS',27,66),
          P('Craig Brewster','FV',34,65), P('Dimitris Deligiannis','OS',25,62), P('Gilles Domoraud','DEF',23,63),
          P('Marcelo Gutman','OS',26,63), P('Paulinho Kobayashi','FV',31,66), P('Nikos Frousos','FV',27,66),
          P('Savvas Poursaitidis','DEF',25,63), P('Konstantinos Mendrinos','OS',16,58), P('Zizi Roberts','FV',22,65),
          P('Vasilis Xanthopoulos','DEF',24,60), P('Christos Koutsospyros','FV',19,61), P('Panagiotis Fyssas','DEF',26,61)
        ]
      },
      {
        id: 'GRE_PCH', short: 'PCH', name: 'Panachaiki', stadium: 'Kostas Davourlis',
        reputation: 60, budget: 2, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Dimitris Konstantopoulos','KL',22,63), P('Antonis Voulgaris','KL',25,59), P('Kostas Katsouranis','OS',22,69),
          P('Grigoris Georgatos','DEF',28,67), P('Georgios Kyriazis','DEF',21,63), P('Nikos Ioannidis','DEF',26,61),
          P('Giorgos Vaitsis','FV',34,63), P('Ioannis Chrysafis','OS',20,61), P('Goran Šaula','DEF',31,64),
          P('Vasilis Borbokis','DEF',32,66), P('Makis Katsavakis','OS',25,61), P('Christos Karapitsos','FV',24,62),
          P('Zdeněk Bečka','DEF',31,62), P('Miltos Sapanis','OS',25,64), P('Giorgos Karakostas','DEF',17,58),
          P('Petros Marinakis','OS',33,64), P('Gilles M\'Bock','FV',23,62), P('Nikos Vazeos','OS',24,60)
        ]
      },
      {
        id: 'GRE_ETH', short: 'ETH', name: 'Ethnikos Asteras', stadium: 'Michalis Kritikopoulos',
        reputation: 59, budget: 1.8, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Nikos Michopoulos','KL',31,66), P('Giorgos Ambaris','KL',19,60), P('Stelios Giannakopoulos','OS',27,65),
          P('Fotis Papadopoulos','DEF',26,61), P('Lefteris Milos','DEF',28,60), P('Dimitris Kontodimos','DEF',19,60),
          P('Daniel Edusei','DEF',21,62), P('Nikos Chatzis','OS',25,61), P('Bledar Kola','OS',29,64),
          P('Georgios Kontopoulos','FV',24,62), P('Alekos Tatsis','FV',21,63), P('Siniša Gogić','FV',37,63),
          P('Rafik Djebbour','FV',17,59), P('Giannis Loukinas','FV',10,52), P('Panagiotis Giannopoulos','DEF',29,61),
          P('Stavros Labriakos','FV',25,63), P('Kostas Louboutis','DEF',22,61), P('Nikos Tsiblidis','OS',25,60)
        ]
      }
    ]
  });
})(window.FGM);