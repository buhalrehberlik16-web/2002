(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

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
          P('Dimitris Eleftheropoulos','KL',24,78,87,1200,1855218,0,87,79),P('Aggelos Georgiou','KL',26,76,78,700,623226,0,79,54),P('Jorge Bermúdez','DEF',30,81,84,20000,958683,0,79,73),P('Giorgos Amanatidis','DEF',31,76,76,1500,1040538,0,83,70),P('Giorgos Anatolakis','DEF',27,74,77,2500,1128063,0,82,70),P('Predrag Djordjevic','OS',28,85,86,3000,2304459,0,87,56),P('Pär Zetterberg','OS',30,83,85,16000,2147167,0,86,77),P('Zé Elias','OS',24,83,85,2500,2811248,0,87,72),P('Christian Karembeu','OS',30,79,83,20000,2529644,0,81,81),P('Ilias Poursanidis','OS',29,77,77,2800,1284844,0,81,64),P('Christos Patsatzoglou','OS',22,76,80,1000,1939428,0,81,59),P('Giovanni','FV',29,84,89,9800,3784101,0,83,84),P('Alexandros Alexandris','FV',32,78,83,2900,1215768,0,84,75),P('Peter Ofori-Quaye','FV',21,77,77,3500,1057468,0,74,64),P('Zizi Roberts','FV',21,76,80,2800,2987163,0,79,64),P('Stelios Venetidis','OS',24,75,80,1250,1212277,0,78,63),P('Stelios Giannakopoulos','FV',26,74,76,2200,1874342,0,81,73),P('Gabriel Alves','FV',26,74,80,1200,547246,0,62,62)
        ]
      },
      {
        id: 'GRE_PAO', short: 'PAO', name: 'Panathinaikos', stadium: 'Apostolos Nikolaidis',
        reputation: 80, budget: 10, kit1: ['#15803d', '#ffffff'], kit2: ['#ffffff', '#15803d'], pattern: 'plain',
        players: [
          P('Antonis Nikopolidis','KL',29,77,78,1200,1564532,0,79,63),P('Panagiotis Barjokas','KL',25,63,63,720,311066,0,65,52),P('René Henriksen','DEF',31,79,80,2000,1508643,0,82,79),P('Giannis Goumas','DEF',26,76,77,1300,1272551,0,77,62),P('Leonidas Vokolos','DEF',30,74,74,750,921783,0,77,67),P('Sotiris Kirgiakos','DEF',21,67,76,550,635347,0,70,48),P('Paulo Sousa','OS',30,82,87,13503,2689851,0,79,82),P('Jan Michaelsen','OS',30,78,82,10000,1727479,0,81,71),P('Giorgos Karagounis','OS',24,77,83,800,2979306,0,80,65),P('Aggelos Basinas','OS',25,75,76,3858,1663690,0,78,62),P('Daniel Šarić','OS',28,74,76,1220,1173257,0,77,62),P('Fernando Galetto','OS',30,72,77,1250,1000213,0,75,59),P('Emmanuel Olisadebe','FV',22,84,87,1650,3029360,0,72,77),P('Nikos Liberopoulos','FV',25,79,82,800,2833590,0,82,74),P('Michalis Konstantinou','FV',23,79,85,1450,4107754,0,82,59),P('Joonas Kolkka','FV',26,78,84,1400,1917133,0,77,53),P('Goran Vlaović','FV',28,74,84,12000,3319879,0,81,81),P('Krzysztof Warzycha','FV',36,74,82,1200,77709,0,77,62)
        ]
      },
      {
        id: 'GRE_AEK', short: 'AEK', name: 'AEK Athens', stadium: 'Nikos Goumas',
        reputation: 78, budget: 9, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'stripe',
        players: [
          P('Ilias Atmatzidis','KL',32,78,80,2900,888457,0,81,70),P('Sotiris Liberopoulos','KL',24,71,78,1100,597960,0,74,60),P('Carlos Gamarra','DEF',30,83,88,32500,2883258,0,85,80),P('Michalis Kapsis','DEF',27,71,71,1900,920553,0,87,52),P('Vaios Karagiannis','DEF',33,69,77,1800,259973,0,70,52),P('Nikos Kostenoglou','DEF',30,69,69,1800,701211,0,81,55),P('Milen Petkov','OS',27,82,83,3600,1998539,0,84,78),P('Vasilis Tsartas','OS',28,82,85,1550,2523306,0,80,83),P('Michalis Kassapis','OS',29,76,76,5787,769287,0,77,67),P('Thodoris Zagorakis','OS',29,76,80,4000,1139454,0,77,70),P('Fernando Navas','OS',24,76,80,1290,1269263,0,74,55),P('Vasilis Lakis','OS',24,75,83,3100,1970839,0,87,70),P('Demis Nikolaidis','FV',27,79,82,9645,2442075,0,88,70),P('Grzegorz Mielcarski','FV',28,76,78,1300,905150,0,70,64),P('Christos Kostis','FV',29,75,75,1543,478141,0,64,54),P('Sotiris Konstantinidis','FV',24,74,78,3000,2080442,0,81,55),P('Eric Rabesandratana','OS',28,74,78,9000,921387,0,76,73),P('Christos Maladenis','FV',27,72,78,2400,1654610,0,83,55)
        ]
      },
      {
        id: 'GRE_PAO2', short: 'POK', name: 'PAOK', stadium: 'Toumba Stadium',
        reputation: 74, budget: 6, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Vagelis Pourliotopoulos','KL',31,74,74,3472,641748,0,77,62),P('Kyriakos Tochouroglou','KL',28,71,74,1900,492384,0,72,59),P('Tasos Katsambis','DEF',27,72,76,1400,614468,0,75,62),P('Dionisis Chasiotis','DEF',26,69,74,900,528488,0,72,59),P('Ifeani Udeze','DEF',20,69,83,900,722454,0,72,59),P('Vagelis Nastos','DEF',20,68,78,950,305829,0,71,55),P('Giorgos Koulakiotis','DEF',24,67,74,550,175351,0,70,57),P('Kofi Amponsah','DEF',23,67,74,800,422331,0,70,57),P('Omar Tetradze','OS',31,78,82,7716,746870,0,81,64),P('Vasilis Borbokis','OS',32,77,79,1250,605437,0,80,64),P('Iranildo','OS',24,77,81,0,2765077,0,80,74),P('Padelis Konstantinidis','OS',25,76,79,1500,1670539,0,79,64),P('Padelis Kafes','OS',23,74,78,6944,1433020,0,77,55),P('Engardo Antinolfi','OS',26,74,78,1200,683975,0,77,52),P('G.X. Geordiadis','FV',29,72,77,6500,1141976,0,75,70),P('Nikos Froussos','FV',27,72,77,1350,1340059,0,75,63),P('Giannakis Okkas','FV',24,71,83,850,1885718,0,74,48),P('Sladjan Spasic','FV',28,67,68,9200,710229,0,70,43)
        ]
      },
      {
        id: 'GRE_XAN', short: 'XAN', name: 'Skoda Xanthi', stadium: 'Xanthi Arena',
        reputation: 67, budget: 3.2, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Juraj Buček','KL',27,71,71,1300,457058,0,73,59),P('Giannis Tsakonakis','KL',25,62,68,400,98440,0,63,53),P('Herbert Garger','DEF',31,71,80,1100,200163,0,72,52),P('Alexandre','DEF',26,71,72,0,147945,0,61,38),P('Giannis Papadimitriou','DEF',25,69,70,700,298807,0,72,48),P('Nikos Kehagias','DEF',32,69,71,680,218278,0,73,52),P('Spyros Vallas','DEF',19,67,71,150,163913,0,70,48),P('Nikos Zapropoulos','DEF',22,60,67,380,113956,0,62,40),P('Abderrahim Ouakili','OS',30,74,78,700,370464,0,72,67),P('Jürgen Leitner','OS',25,73,75,1000,319411,0,68,52),P('Terrão','OS',24,68,72,0,304876,0,66,39),P('Stelios Sfakianakis','OS',25,67,68,900,313276,0,67,48),P('Dimitris Geladaris','OS',26,67,67,500,247187,0,68,56),P('Panagiotis Kordonouris','OS',25,64,64,600,141193,0,62,43),P('Stavros Labriakos','FV',25,74,74,1200,744187,0,77,62),P('Ismael Bah','FV',27,72,74,1300,697078,0,77,59),P('Paraschos Zouboulis','FV',30,69,69,1100,195989,0,71,48),P('Vagelis Kaunos','FV',23,64,67,780,419169,0,66,43)
        ]
      },
      {
        id: 'GRE_IRA', short: 'IRA', name: 'Iraklis', stadium: 'Kaftanzoglio',
        reputation: 69, budget: 4, kit1: ['#38bdf8', '#ffffff'], kit2: ['#ffffff', '#38bdf8'], pattern: 'plain',
        players: [
          P('Kostas Chalkias','KL',27,76,79,3858,758016,0,79,59),P('Panagiotis Dilberis','KL',26,71,74,1300,427985,0,74,52),P('Giorgos Xenidis','DEF',26,71,75,1300,489956,0,74,52),P('Giorgos Kiriazis','DEF',21,67,73,900,299236,0,70,48),P('Vladan Milojevic','DEF',31,64,78,700,164019,0,67,55),P('Giorgos Alexopoulos','DEF',24,64,67,550,185624,0,67,44),P('Antonis Natsouras','DEF',21,58,61,520,47265,0,59,37),P('Antonis Sapountzis','OS',29,78,78,1400,945860,0,81,64),P('Jovan Gojkovic','OS',26,78,85,1400,1130344,0,83,64),P('Ieroklis Stoltidis','OS',26,75,78,1500,852624,0,78,55),P('Panagiotis Drougas','OS',26,74,74,1200,711149,0,77,52),P('Ebenezer Hagan','OS',25,69,72,1000,728901,0,72,52),P('Altin Chatzi','OS',26,69,70,1150,535497,0,72,48),P('Éderson','FV',27,74,74,1200,633468,0,72,59),P('Sebastián Rambert','FV',27,73,80,1180,824692,0,78,67),P('Giorgos Nassiopoulos','FV',28,71,74,2314,759214,0,72,52),P('Kostas Kormaris','FV',28,67,67,540,264940,0,69,48),P('Christos Kelpekis','KL',27,69,69,1000,451535,0,72,52)
        ]
      },
      {
        id: 'GRE_PAN', short: 'PNS', name: 'Panionios', stadium: 'Nea Smyrni',
        reputation: 67, budget: 3.5, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Jaroslav Drobný','KL',21,68,75,950,152256,0,68,54),P('Timotheos Loutriotis','KL',19,60,69,600,69903,0,62,37),P('Petr Vlcek','DEF',27,71,78,2500,1216194,0,73,62),P('Apostolos Mantzios','DEF',31,70,74,1350,305130,0,73,52),P('Ilias Tsimopoulos','DEF',25,67,80,900,366445,0,70,48),P('Takis Giannopoulos','DEF',28,63,63,750,172034,0,66,43),P('Panagiotis Efthimiadis','DEF',26,62,62,700,175119,0,64,43),P('Giorgos Poulos','DEF',18,56,69,450,42032,0,57,37),P('Marcelinho Paulista','OS',27,76,80,1320,726580,0,75,52),P('Takis Gkonias','OS',29,74,78,1800,676877,0,77,67),P('Alen Raguel','OS',24,69,69,300,230189,0,72,59),P('Nikos Sakelaridis','OS',30,68,68,950,342186,0,71,58),P('Kostas Kafalis','OS',23,62,71,700,141278,0,64,48),P('Stelios Chasiotis','OS',29,62,62,700,156035,0,64,40),P('Sasa Jovanovic','FV',27,78,78,1400,1048343,0,79,64),P('Chris','FV',23,72,75,0,585759,0,70,38),P('Karim Mouzaoui','FV',25,71,71,1100,919925,0,74,60),P('Housein Benali','FV',31,69,74,1000,167016,0,72,53)
        ]
      },
      {
        id: 'GRE_OFI', short: 'OFI', name: 'OFI Crete', stadium: 'Theodoros Vardinogiannis',
        reputation: 66, budget: 3, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'plain',
        players: [
          P('Kostas Chaniotakis','KL',32,77,78,1350,406595,0,77,62),P('Arjan Beqaj','KL',25,64,74,1000,437824,0,67,51),P('Minas Pitsos','DEF',20,59,64,120,110284,0,60,40),P('Pavlos Adamos','DEF',28,58,71,600,92874,0,59,40),P('Ilias Kotsios','DEF',24,57,59,400,92852,0,58,37),P('Giorgos Simos','DEF',23,55,64,300,58962,0,55,39),P('Kostas Fragkioudakis','DEF',21,54,64,300,58134,0,54,37),P('Tomasz Wieszczycki','OS',29,76,79,1300,451893,0,67,67),P('Caldes Samson','OS',20,76,80,1300,988797,0,74,60),P('Nikos Nioblias','OS',36,75,80,1000,164095,0,83,66),P('Manolis Dermitzakis','OS',24,74,74,1100,690942,0,77,62),P('Wilson Muñoz','OS',26,69,75,750,269058,0,66,51),P('Kostas Stavrakakis','OS',22,68,75,800,278029,0,71,52),P('Ronald Gómez','FV',26,74,78,1200,1249492,0,77,55),P('Soares','FV',28,72,72,1150,942713,0,75,62),P('Nikos Iordanidis','FV',20,67,74,900,264487,0,70,43),P('Nkos Tzanetis','FV',22,60,71,150,377736,0,62,40),P('Kostas Kiassos','OS',25,67,74,650,357086,0,70,52)
        ]
      },
      {
        id: 'GRE_ARI', short: 'ARI', name: 'Aris Thessaloniki', stadium: 'Kleanthis Vikelidis',
        reputation: 68, budget: 3.8, kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'plain',
        players: [
          P('Fanis Katergiannakis','KL',27,74,76,578,1024064,0,77,62),P('Alexis Delios','KL',30,72,76,1300,437784,0,75,52),P('Nasief Morris','DEF',20,76,76,1000,244657,0,79,50),P('Nikos Papadopoulos','DEF',29,70,74,800,518211,0,73,46),P('Giannis Mallous','DEF',27,68,72,1100,373408,0,71,46),P('Andreas Skentzos','DEF',28,67,67,700,86380,0,59,40),P('Giorgos Koltsidas','DEF',30,67,70,1000,353474,0,70,46),P('Gilbert Prilasnig','OS',28,75,78,1280,300211,0,73,62),P('Saïd Chiba','OS',30,75,78,3000,855780,0,76,67),P('Nikos Kizeridis','OS',30,74,76,1200,824239,0,77,48),P('Kennedy','OS',28,74,77,1400,734785,0,76,61),P('Dimitris Markos','OS',30,72,74,2200,403239,0,80,52),P('Merkouros Karaliopoulos','OS',23,71,77,700,685266,0,74,48),P('Thomas Kiparissis','FV',31,75,75,1100,888549,0,79,63),P('Ilija Ivic','FV',30,73,78,9645,565607,0,75,52),P('Apostolos Liolidis','FV',23,71,74,1400,1211136,0,74,48),P('Marios Agathokleous','FV',26,68,74,1000,553030,0,71,58),P('Panagiotis Katsiaros','OS',23,70,75,964,423459,0,73,61)
        ]
      },
      {
        id: 'GRE_EGA', short: 'EGA', name: 'Egaleo FC', stadium: 'Stavros Mavrothalassitis',
        reputation: 64, budget: 2.5, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Dimitris Kottaras','KL',25,64,64,800,94788,0,67,46),P('Giannis Simeonidis','KL',26,62,62,700,133787,0,64,46),P('Nikos Piliouras','DEF',22,68,77,200,333240,0,71,48),P('Kostas Papoutsis','DEF',22,67,78,900,297208,0,70,52),P('Dimitris Meidanis','DEF',26,63,63,750,213517,0,66,43),P('Jean-Pierre Antonetti','DEF',21,63,67,750,163941,0,66,46),P('Giorgos Provatas','DEF',25,60,60,600,101462,0,62,48),P('Nikos Charitos','DEF',23,58,64,500,102066,0,59,40),P('Charis Kopitsis','OS',32,70,74,1700,470286,0,81,67),P('Olivier Makor','OS',27,69,80,1500,637696,0,77,62),P('Giorgos Sourlis','OS',33,66,66,850,72860,0,68,48),P('Thodoris Aggos','OS',25,66,66,850,320147,0,68,48),P('Deni Ouangka','OS',26,63,69,750,195631,0,66,50),P('Kostas Tavlaridis','OS',19,63,66,760,126892,0,66,50),P('Diope','FV',25,74,76,1400,910937,0,77,62),P('Nikos Nikolopoulos','FV',23,69,70,980,709989,0,71,53),P('Thomas Makris','FV',22,62,71,600,376314,0,64,43),P('Anestis Agritis','FV',20,59,67,550,164905,0,60,38)
        ]
      },
      {
        id: 'GRE_AKR', short: 'AKR', name: 'Akratitos', stadium: 'Yiannis Pathiakakis',
        reputation: 60, budget: 2, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Gintaras Stauce','KL',31,72,80,1140,352858,0,74,74),P('Dimitris Raptis','KL',31,58,58,500,28816,0,59,50),P('Lazaros Semos','DEF',25,71,74,800,351304,0,74,52),P('GS Georgiadis','DEF',30,68,77,900,238749,0,71,57),P('Nikos Meserdis','DEF',23,64,74,800,209118,0,67,48),P('Petre Tsvetanov','DEF',30,58,58,500,26908,0,59,43),P('Kostas Pozapalidis','DEF',34,57,62,480,14070,0,58,43),P('Giannis Efthimiou','DEF',25,55,55,380,23132,0,55,37),P('Juan José Borrelli','OS',30,73,79,1100,536602,0,78,68),P('Oliver Otto','OS',28,71,76,1100,337631,0,72,52),P('Martin Topouzov','OS',28,69,69,1000,173738,0,70,52),P('Makis Chavos','OS',31,68,70,500,232990,0,71,48),P('Vagelis Toyias','OS',28,67,67,900,213906,0,70,46),P('Giannis Tatsis','OS',28,66,66,850,239840,0,68,50),P('Stathis Stefanidis','FV',19,65,69,820,225437,0,67,51),P('Martin Zafirof','FV',27,62,67,700,48029,0,64,46),P('C.S. Iliopoulos','FV',24,62,76,700,142256,0,64,48),P('Panagiotis Ziakas','FV',27,59,59,550,71281,0,60,43)
        ]
      },
      {
        id: 'GRE_ION', short: 'ION', name: 'Ionikos', stadium: 'Neapoli Stadium',
        reputation: 63, budget: 2.4, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Fotis Strakosia','KL',36,74,74,1000,278464,0,77,55),P('Ilias Stogiannis','KL',25,69,74,1100,251487,0,72,52),P('Inge Haougland Tront','DEF',25,72,79,1200,462324,0,75,62),P('Michalis Vlachos','DEF',33,71,76,1100,103890,0,75,52),P('Giannis Xanthopoulos','DEF',34,68,68,950,83056,0,71,48),P('Antonio Lima','DEF',30,67,83,900,130722,0,70,50),P('Christos Mikes','DEF',29,67,67,900,134724,0,70,48),P('Sokratis Ofridopoulos','DEF',27,67,69,800,267752,0,70,48),P('Aggelos Vilanakis','OS',28,76,76,1000,806512,0,79,64),P('Harold Wallace','OS',25,75,79,0,612769,0,74,54),P('Mohamed Afash','OS',33,75,77,1500,334500,0,78,62),P('Samuel Okunowo','OS',22,75,77,0,2318768,0,74,68),P('Ramón Darío Delgado','OS',31,71,75,1070,407807,0,74,50),P('Alejandro Vilches Eousebio','OS',23,63,74,750,265757,0,66,46),P('Dimitris Tsakmakidis','FV',25,67,67,900,476683,0,70,48),P('João Peixe','FV',25,65,68,530,427848,0,67,43),P('Luis Curbelo','FV',29,64,69,800,69820,0,55,48),P('Edouardo Saketo Esteban','FV',22,60,67,600,184721,0,62,46)
        ]
      },
      {
        id: 'GRE_PCH', short: 'PCH', name: 'Panachaiki', stadium: 'Kostas Davourlis',
        reputation: 60, budget: 2, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Giannis Baltimas','KL',26,67,67,900,232597,0,70,46),P('Dimitris Sakelaropoulos','KL',29,66,66,850,154164,0,68,46),P('Michalis Lignos','DEF',27,71,71,1100,287758,0,74,52),P('Giorgos Mitsiopoulos','DEF',26,71,71,1100,247079,0,74,52),P('Panagiotis Gitsis','DEF',25,62,62,1000,121210,0,64,43),P('Kostas Badas','DEF',24,61,61,650,60910,0,63,40),P('Giannis Ioannou','DEF',17,60,67,600,78550,0,62,37),P('Vagelis Kefalas','DEF',27,60,60,620,46855,0,62,52),P('Paulinho Kobayashi','OS',31,70,70,750,281126,0,73,52),P('Giorgos Kostis','OS',28,67,67,900,114615,0,70,48),P('Dimitris Ioannou','OS',24,67,67,900,271189,0,67,48),P('Kostas Katsouranis','OS',22,66,71,850,301893,0,68,46),P('Kostas Dimitrios Lazaris','OS',20,64,69,780,235961,0,66,50),P('Fotis Gouziotis','OS',26,63,63,750,75559,0,66,43),P('Nenad Vukcevic','FV',26,75,75,1280,668956,0,75,64),P('Zoel Epale','FV',23,74,78,1200,901699,0,77,62),P('Dejan Pravica','FV',21,64,74,800,304604,0,67,48),P('Fotis Papadopoulos','FV',25,64,64,800,182930,0,67,46)
        ]
      },
      {
        id: 'GRE_ETH', short: 'ETH', name: 'Ethnikos Asteras', stadium: 'Michalis Kritikopoulos',
        reputation: 59, budget: 1.8, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Angelo Konstantinou','KL',22,61,61,0,0,0,50,37),P('Konstantinos Katsiadas','KL',26,61,69,0,0,0,67,51),P('Kostas Pavlopoulos','DEF',29,63,63,0,0,0,66,55),P('Giorgos Koutsoupias','DEF',27,63,76,0,0,0,56,37),P('Panagiotis Konstantinidis','DEF',31,63,64,0,0,0,67,55),P('Christos Koutsioubas','DEF',20,62,68,0,0,0,66,50),P('Dimitris Adamidis','DEF',24,62,71,0,0,0,64,54),P('Traianos Dellas','DEF',25,61,76,0,0,0,67,50),P('Panagiotis Bourikas','OS',19,63,66,0,0,0,65,50),P('Thanasis Papavasiliou','OS',24,63,71,0,0,0,67,55),P('Sotiris Zavogiannis','OS',34,63,63,0,0,0,66,52),P('Charalabos Zekeridis','OS',31,63,69,0,0,0,68,51),P('Thodoris Dalkidis','OS',30,62,72,0,0,0,68,57),P('Giorgos Zapadiotis','OS',31,62,69,0,0,0,66,50),P('Vas Kalogeracos','FV',26,63,71,0,0,0,59,40),P('Stelios Kozanidis','FV',28,63,67,0,0,0,70,59),P('Giorgos Papandreou','FV',32,62,68,0,0,0,71,54),P('Stelios Chantouris','FV',23,62,77,0,0,0,66,52)
        ]
      }
    ]
  });
})(window.FGM);

