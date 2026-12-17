(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

  FGM.Registry.registerLeague({
    id: 'TUR_2', countryId: 'TUR', tier: 2,
    name: { tr: 'Türkiye 2. Lig A Kategorisi', en: 'Turkish 2. Lig Category A' },
    reputation: 61, promotionCount: 3, relegationCount: 3,
    clubs: [
      {
        id: 'TUR_ALT', short: 'ALT', name: 'Altay', stadium: 'Alsancak',
        reputation: 63, budget: 2.5, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Tümkaya Nihat','KL',29,69,71,0,611299,0,70,52),P('Dagdelen Aydin','KL',30,64,66,0,341961,0,65,49),P('Akgül Ilhan','DEF',31,68,73,0,341876,0,69,51),P('Çağdaş Atan','DEF',21,65,69,0,299662,0,65,50),P('Baltaoglu Gökhan','DEF',25,65,68,0,344805,0,65,50),P('Dinçakman Yenal','DEF',22,63,66,0,263374,0,63,48),P('Metin Mete','DEF',21,63,67,0,277484,0,64,49),P('Ibisi Senol','DEF',22,63,66,0,201815,0,63,48),P('Yakup Sertkaya','OS',22,71,75,0,750038,0,71,53),P('Mehmet Zengin','OS',29,70,75,0,792267,0,71,52),P('Toprak Kırtoğlu','OS',30,70,73,0,530359,0,71,52),P('Karapinar Tahir','OS',34,70,71,0,164875,0,71,52),P('Viduslu Aytekin','OS',22,68,72,0,573834,0,69,51),P('Nazli Hüseyin','OS',29,68,71,0,611361,0,69,51),P('Necati Ateş','FV',21,72,77,0,1072468,0,73,53),P('Gültekin Inanç','FV',26,72,76,0,1141795,0,73,53),P('Bülent Öztürk','FV',27,69,75,0,994773,0,70,52),P('Kuday Oktay','FV',21,66,69,0,601625,0,66,50)
        ]
      },
      {
        id: 'TUR_ELA', short: 'ELA', name: 'Elazığspor', stadium: 'Elazığ Atatürk',
        reputation: 62, budget: 2.4, kit1: ['#7f1d1d', '#ffffff'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Orkun Uşak','KL',20,66,74,0,155836,0,68,60),P('Avcibay Ilker','KL',22,64,68,0,118325,0,65,49),P('Ümit Hatipoğlu','DEF',27,68,71,0,250860,0,71,52),P('Bülent Bal','DEF',23,66,69,0,191660,0,67,50),P('Yesilmese Osman','DEF',22,66,70,0,152944,0,67,50),P('Esen Murat','DEF',27,65,68,0,147050,0,66,50),P('Mehmet Çolak','DEF',22,64,68,0,165768,0,64,49),P('Parlatan Ersan','OS',23,72,75,0,490070,0,72,70),P('Mehmet Altıparmak','OS',32,71,75,0,288958,0,72,53),P('Deliorman Mehmet','OS',23,71,75,0,315032,0,71,53),P('Dogan','OS',20,70,75,0,230191,0,70,64),P('Durgut Arif','OS',26,67,72,0,219808,0,68,51),P('Balibey Ali Ugur','OS',29,66,68,0,231442,0,66,50),P('Hakan Saral','FV',28,69,74,0,380155,0,70,52),P('Yenikan Hüseyin','FV',30,67,70,0,254112,0,67,51),P('Yesilyurt Abdullah','FV',21,65,68,0,251172,0,66,50),P('Yildirim Eyyüp','FV',27,65,69,0,326555,0,66,50),P('Genç Erdem','OS',25,66,69,0,228179,0,66,50)
        ]
      },
      {
        id: 'TUR_ADA', short: 'ADA', name: 'Adanaspor', stadium: 'Adana 5 Ocak',
        reputation: 63, budget: 2.6, kit1: ['#ea580c', '#ffffff'], kit2: ['#ffffff', '#ea580c'], pattern: 'stripe',
        players: [
          P('Murat Şahin','KL',25,71,75,0,682293,0,72,53),P('Atilla Küçüktaka','KL',29,67,71,0,521685,0,67,51),P('Timur Yanyalı','DEF',25,75,77,0,823920,0,75,54),P('Bekiroglu Serkan','DEF',22,70,73,0,568286,0,71,52),P('Honca Mehmet Ali','DEF',30,68,71,0,405650,0,68,51),P('Uzel Erbil','DEF',27,68,73,0,648789,0,71,63),P('Yarar Burak','DEF',22,66,69,0,393100,0,67,50),P('Koyun Ersin','DEF',19,61,66,0,163610,0,61,48),P('Altan Aksoy','OS',25,74,77,0,1669111,0,77,67),P('Turhan Evren','OS',26,74,76,0,1129093,0,77,67),P('Hayati Köse','OS',27,69,72,0,645874,0,69,52),P('Mutlu Dervişoğlu','OS',23,68,74,0,839914,0,69,51),P('Can Mevlüt','OS',29,67,70,0,633026,0,68,51),P('İbrahim Yavuz','OS',18,67,75,0,415092,0,67,50),P('Ali Asım Balkaya','FV',27,74,77,0,1263197,0,74,54),P('Gökmen Yıldıran','FV',22,67,74,0,912695,0,67,50),P('Özen Ahmet','FV',20,67,72,0,690695,0,67,50),P('Kiliç Akin','FV',24,63,66,0,495709,0,63,48)
        ]
      },
      {
        id: 'TUR_SEB', short: 'SEB', name: 'Akçaabat Sebatspor', stadium: 'Akçaabat Fatih',
        reputation: 59, budget: 1.8, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Sivrikaya Kenan','KL',35,66,67,0,73446,0,67,50),P('Yilmazer Ahmet','KL',21,64,67,0,70655,0,65,49),P('Bayrak Sedat','DEF',20,66,70,0,85052,0,67,50),P('Dereli Abdurrahman','DEF',20,66,70,0,83861,0,66,50),P('Saglam Akin','DEF',23,65,69,0,111515,0,66,50),P('Albayrak Serkan','DEF',21,64,67,0,87909,0,65,49),P('Yardim Ömer','DEF',23,64,68,0,98450,0,64,49),P('Hamza Gezmiş','DEF',22,64,68,0,97547,0,65,49),P('Fatih','OS',25,68,72,0,183320,0,69,51),P('Hacisalihoglu Aydogan','OS',22,67,72,0,194358,0,67,51),P('Mehmet Yılmaz','OS',19,66,70,0,139393,0,67,50),P('Vural Muammer','OS',30,65,65,0,96190,0,66,50),P('Akpinar Fatih','OS',20,64,70,0,103401,0,65,49),P('Çak Adem','OS',21,63,67,0,85791,0,63,48),P('Ragıp Başdağ','FV',23,68,74,0,336407,0,69,51),P('İbrahim Parlayan','FV',23,67,73,0,270268,0,67,50),P('Hakan Bayraktar','FV',24,66,71,0,204597,0,66,50),P('Yakup Koç','FV',20,62,65,0,125553,0,62,48)
        ]
      },
      {
        id: 'TUR_KON', short: 'KON', name: 'Konyaspor', stadium: 'Konya Atatürk',
        reputation: 61, budget: 2.3, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Kubilay Aydın','KL',25,65,69,0,207599,0,66,50),P('Recep Öztürk','KL',24,64,67,0,152465,0,65,49),P('Bensol Serkan','DEF',28,68,71,0,300147,0,69,52),P('Yilmaz Hayri','DEF',24,66,69,0,280528,0,66,50),P('Çöl Abdullah','DEF',27,66,70,0,246362,0,66,50),P('Ünalan Ahmet','DEF',24,64,68,0,221005,0,65,45),P('Meyan Ulas','DEF',21,63,66,0,131417,0,63,48),P('Demirci Murat','DEF',20,59,63,0,86355,0,59,46),P('Akhanim Mustafa','OS',27,71,75,0,561337,0,72,53),P('Altay Can','OS',30,70,71,0,411620,0,71,52),P('Gülpinar Serhat','OS',22,69,72,0,376343,0,70,52),P('Pasa Cahit','OS',27,66,70,0,279650,0,66,50),P('Metin Karaca','OS',26,66,70,0,308063,0,66,50),P('Yegen Dursun','OS',29,65,65,0,193164,0,65,50),P('Özsögüt Mustafa','FV',27,72,74,0,852436,0,72,53),P('Serdar Samatyalı','FV',25,71,71,0,850502,0,71,53),P('Birol Aksancak','FV',22,68,73,0,606901,0,69,51),P('Yunus Altun','FV',23,68,72,0,674442,0,69,52)
        ]
      },
      {
        id: 'TUR_BBA', short: 'ANK', name: 'BB Ankaraspor', stadium: 'Aktepe',
        reputation: 60, budget: 2.5, kit1: ['#38bdf8', '#ffffff'], kit2: ['#1e3a8a', '#ffffff'], pattern: 'plain',
        players: [
          P('Anapal Habip','KL',30,64,67,0,143703,0,65,49),P('Aydin Salih','KL',30,63,66,0,131983,0,64,49),P('Özçinar Metin','DEF',25,69,72,0,253489,0,70,52),P('Tuncel Serkan','DEF',24,68,72,0,294182,0,69,51),P('Çetinkaya Mehmet','DEF',28,67,72,0,194644,0,68,51),P('Mustafa Keçeli','DEF',22,67,69,0,166893,0,68,51),P('Nergiz Mahir','DEF',24,67,70,0,206056,0,67,50),P('Diner Mehmet','DEF',31,65,67,0,121856,0,66,50),P('Çelik Göksin','OS',25,70,75,0,441713,0,71,52),P('Altuntas Temel','OS',26,70,75,0,421648,0,71,52),P('Özen Yilmaz','OS',27,69,71,0,277993,0,69,52),P('Cahit Koç','OS',24,68,74,0,376326,0,69,51),P('Morkoç Cengiz','OS',21,66,75,0,173719,0,66,50),P('Gündüz Levent','OS',32,66,68,0,177944,0,67,50),P('Çelebi Abdullah','FV',30,67,69,0,294061,0,67,50),P('Alpacar Mustafa','FV',28,66,71,0,340630,0,67,50),P('Çolak Bayram','FV',28,65,71,0,240587,0,66,50),P('Özel Serkan','FV',24,64,67,0,246476,0,65,49)
        ]
      },
      {
        id: 'TUR_IBB', short: 'IBB', name: 'İstanbul BB', stadium: 'Çetin Emeç',
        reputation: 59, budget: 2.1, kit1: ['#ea580c', '#1e3a8a'], kit2: ['#ffffff', '#ea580c'], pattern: 'half',
        players: [
          P('Çevik Semih','KL',27,57,62,0,0,0,58,40),P('Sengel Sedat','KL',30,57,62,0,0,0,60,40),P('Gündogan Korkut','DEF',21,58,63,0,0,0,57,43),P('Bulduk Mehmet','DEF',31,58,60,0,0,0,59,43),P('Bilir Erdal','DEF',28,58,67,0,0,0,63,42),P('Durak Nusret','DEF',24,58,63,0,0,0,58,50),P('Yüceulu Ahmet','DEF',20,58,64,0,0,0,60,47),P('Yavuzol Cemal','DEF',31,58,66,0,0,0,64,45),P('Karaçam Yavuz','OS',34,60,60,0,0,0,60,44),P('Yokus Dinçer','OS',30,60,64,0,0,0,62,42),P('Civelek Hayrettin','OS',29,60,64,0,0,0,62,44),P('Akyol Osman','OS',31,60,64,0,0,0,64,49),P('Üstün Özdemir','OS',29,60,66,0,0,0,63,42),P('Faruk Avcı','OS',21,60,67,0,0,0,62,42),P('Yilmaz Kurthan','FV',31,59,66,0,0,0,65,54),P('Dereli Ufuk','FV',23,59,62,0,0,0,59,47),P('Sahman Fikret','FV',28,59,66,0,0,0,63,42),P('Dumlupinar Cüneyt','FV',20,59,64,0,0,0,60,44)
        ]
      },
      {
        id: 'TUR_KAY', short: 'KAY', name: 'Kayserispor', stadium: 'Kayseri Atatürk',
        reputation: 60, budget: 2.2, kit1: ['#facc15', '#dc2626'], kit2: ['#ffffff', '#dc2626'], pattern: 'half',
        players: [
          P('Özden Öngün','KL',22,67,74,0,492255,0,70,61),P('Balcioglu Cengiz','KL',27,65,68,0,272132,0,65,50),P('Erdinç Yavuz','DEF',22,71,76,0,419627,0,71,53),P('Içgül Seyit','DEF',31,66,69,0,198096,0,66,50),P('Duranoglu Rusen','DEF',23,65,68,0,311704,0,66,50),P('Çakmak Abidin','DEF',27,65,69,0,212027,0,66,50),P('Günes Mehmet','DEF',21,64,70,0,200075,0,65,49),P('Kemal Dulda','DEF',24,64,67,0,267569,0,65,49),P('Hakkı Daş','OS',24,70,73,0,686201,0,71,52),P('Mehmetoglu Alper','OS',27,66,70,0,508626,0,66,50),P('Ertugrul Aslan','OS',21,66,73,0,454316,0,67,50),P('Dogan Alper','OS',21,66,72,0,327423,0,66,50),P('Gündüz Gökhan','OS',27,66,70,0,333559,0,66,50),P('Tunç Ferhat','OS',20,66,72,0,348818,0,66,50),P('Nasuh Özgür','FV',23,74,76,0,1182106,0,74,54),P('Karaköse Halim','FV',24,71,76,0,1090305,0,72,53),P('Adem Akın','FV',22,66,72,0,526034,0,67,50),P('Isik Hamit','FV',24,65,65,0,563959,0,66,50)
        ]
      },
      {
        id: 'TUR_SIV', short: 'SIV', name: 'Sivasspor', stadium: 'Sivas 4 Eylül',
        reputation: 59, budget: 1.9, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Abdullah Aslan','KL',34,67,69,0,101106,0,67,50),P('Yaman Ekrem','KL',23,64,68,0,68599,0,65,49),P('Karabas Muhammet Ali','DEF',22,70,75,0,164997,0,71,52),P('Koçak Turgay','DEF',27,66,70,0,142863,0,67,50),P('Atila Çelik','DEF',24,65,67,0,101844,0,65,50),P('Eren Orhan','DEF',27,63,65,0,68568,0,63,48),P('Bayraktar Yusuf','OS',26,71,74,0,224694,0,71,53),P('Yilmaz Caner','OS',31,69,70,0,151316,0,69,52),P('Hosgiz Mahmut','OS',25,67,71,0,206256,0,67,51),P('Dasdan Bülent','OS',28,66,69,0,171876,0,67,50),P('Alemdaroglu Ayhan','OS',33,66,67,0,58940,0,66,50),P('Özcan Hüseyin','OS',26,66,71,0,168214,0,67,50),P('Gündüz Halil','FV',25,71,75,0,343477,0,71,53),P('Toplu Emin','FV',30,68,70,0,213005,0,69,51),P('Tanhan Erdal','FV',22,67,70,0,255519,0,68,51),P('Hayrettin Yerlikaya','FV',19,64,68,0,128788,0,65,49),P('Altunkaynak Ekrem','OS',29,66,69,0,161779,0,66,50),P('Çalisal Gökhan','OS',21,65,68,0,117355,0,65,50)
        ]
      },
      {
        id: 'TUR_SAK', short: 'SAK', name: 'Sakaryaspor', stadium: 'Sakarya Atatürk',
        reputation: 61, budget: 2.1, kit1: ['#16a34a', '#111827'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Olgun Hakan','KL',26,65,68,0,237470,0,66,50),P('Odabas Ünal','KL',27,64,66,0,233668,0,65,49),P('Yasin Çelik','DEF',26,68,72,0,397650,0,69,51),P('Gençcan Çaglayan','DEF',30,66,68,0,279216,0,66,50),P('Karagöz Zafer','DEF',26,64,66,0,279362,0,65,49),P('Kirli Zafer','DEF',25,64,67,0,251106,0,65,49),P('Özlü Hakan','DEF',21,64,69,0,241446,0,65,49),P('Kefez Murat','DEF',22,63,65,0,225666,0,63,48),P('Tuncay Şanlı','OS',19,74,85,0,692106,0,74,54),P('Aydın Tuna','OS',23,70,76,0,580188,0,71,52),P('Cinel Koray','OS',31,70,71,0,530809,0,71,52),P('Kahraman Sinan','OS',31,68,70,0,282982,0,69,51),P('Ayaz Mehmet','OS',21,67,75,0,1025163,0,67,55),P('Kures Kadir','OS',31,67,68,0,365252,0,67,50),P('Muhammet Ali Kurtuluş','FV',26,71,74,0,823135,0,71,53),P('Yavasgül Murat','FV',28,68,70,0,589969,0,69,51),P('Limanoglu Çetin','FV',24,68,72,0,660238,0,69,51),P('Yilmaz Sefer','FV',32,67,69,0,305672,0,67,50)
        ]
      },
      {
        id: 'TUR_ERZ', short: 'ERZ', name: 'Erzurumspor', stadium: 'Cemal Gürsel',
        reputation: 51, budget: 1.9, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Milorad Korać','KL',32,67,70,0,415157,0,70,62),P('Vatanoglu Armagan','KL',22,66,72,0,235793,0,67,50),P('Nesenli Cenk','DEF',25,68,72,0,353789,0,68,51),P('Cüneyt Kocabicak','DEF',23,68,73,0,426580,0,69,52),P('Karakas Kürsat','DEF',27,68,72,0,364813,0,69,51),P('Alparslan Tice','DEF',24,68,73,0,536523,0,69,52),P('Sohrab Bakhtiarizadeh','DEF',28,68,73,0,426991,0,71,65),P('Senol Demir','DEF',30,67,68,0,246753,0,67,55),P('Neliker Soner','OS',25,68,72,0,454305,0,69,51),P('Cengiz Alp','OS',32,68,70,0,237084,0,69,51),P('Zafer Demir','OS',24,68,72,0,606693,0,68,51),P('Yvos Kitutele','OS',23,68,75,0,652063,0,69,51),P('Faruk','OS',24,66,71,0,531412,0,66,50),P('Dejan Simicic','OS',26,66,66,0,130094,0,57,37),P('Serkan Turhan','FV',22,66,72,0,662005,0,67,50),P('Söylemez Yunus','FV',20,59,64,0,237040,0,59,46),P('Erkan Emrah','FV',20,58,64,0,162972,0,57,45),P('Saka Eyüp','DEF',22,66,70,0,393645,0,67,50)
        ]
      },
      {
        id: 'TUR_SIR', short: 'SIR', name: 'Siirtspor', stadium: 'Siirt Atatürk',
        reputation: 59, budget: 1.8, kit1: ['#facc15', '#1d4ed8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Akçevre Metin','KL',34,72,74,0,420790,0,73,53),P('Hasançebi Ibrahim','KL',30,66,70,0,343897,0,67,50),P('Özke Okan','DEF',23,71,75,0,587324,0,72,53),P('Fikret Karadeniz','DEF',23,70,72,0,551403,0,71,52),P('Atilla Güneş','DEF',26,69,72,0,314139,0,69,52),P('Akça Günal','DEF',27,68,71,0,368148,0,69,51),P('Amcaoglu Sedat','DEF',26,67,70,0,332211,0,68,51),P('Özdin Muhammet','DEF',22,65,68,0,248624,0,66,50),P('Avseren Erkan','OS',30,72,75,0,520097,0,75,66),P('Semavi Uzun','OS',28,70,72,0,642360,0,71,52),P('Remzi Acet','OS',25,68,71,0,626806,0,69,51),P('Çebi Okan','OS',20,68,72,0,441905,0,69,51),P('Serdal Kurt','OS',23,68,71,0,562932,0,68,51),P('Kiliç Serkan','OS',20,66,71,0,406382,0,67,50),P('Yildirim Hakikat','FV',25,72,75,0,926805,0,73,53),P('Ilker Erdem','FV',28,68,70,0,643886,0,69,51),P('Polatçi Ramazan','FV',28,64,67,0,509467,0,65,49),P('Savut Taner','OS',26,65,68,0,314479,0,65,50)
        ]
      },
      {
        id: 'TUR_KAR', short: 'KRD', name: 'Karabükspor', stadium: 'Necmettin Şeyhoğlu',
        reputation: 58, budget: 1.7, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Yildiz Zafer','KL',26,57,63,0,0,0,60,41),P('Faruk Demir','KL',21,57,63,0,0,0,58,46),P('Sen Tuncay','DEF',25,58,61,0,0,0,57,49),P('Tabak Ugur','DEF',28,58,63,0,0,0,60,40),P('Durunesil Ali','DEF',28,58,65,0,0,0,63,44),P('Cem Özat','DEF',23,58,62,0,0,0,59,40),P('Özbay Murat','DEF',24,57,67,0,0,0,64,49),P('Ümit Aslan','DEF',21,57,63,0,0,0,59,40),P('Turan Evren','OS',20,60,67,0,0,0,64,45),P('Cengiz Ibrahim','OS',26,60,64,0,0,0,62,44),P('Kalkan Abdurrahman','OS',27,60,65,0,0,0,62,44),P('Ersoy Hakan','OS',28,60,66,0,0,0,63,45),P('Seydanlioglu Yusuf','OS',32,60,63,0,0,0,63,45),P('Sarican Suat','OS',36,60,60,0,0,0,60,40),P('Okan','FV',26,58,62,0,0,0,57,40),P('Çabuk Yücel','FV',23,58,67,0,0,0,65,54),P('Demirel Ayhan','FV',26,58,66,0,0,0,63,45),P('Bayergi Yasar','FV',22,58,64,0,0,0,62,44)
        ]
      },
      {
        id: 'TUR_SEK', short: 'SEK', name: 'Şekerspor', stadium: 'Ostim',
        reputation: 57, budget: 1.6, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Akarsu Murat','KL',30,65,68,0,184281,0,66,50),P('Bal Yilmaz','KL',29,64,66,0,126179,0,64,49),P('Seymen Targan','DEF',31,70,72,0,203017,0,71,52),P('Yilmaz Veysel','DEF',25,69,72,0,216762,0,70,52),P('Hakan Kurt','DEF',30,69,71,0,227817,0,69,52),P('Erbasan Murat','DEF',29,67,70,0,196592,0,68,51),P('Bayram Baris','DEF',24,67,70,0,248579,0,67,50),P('Yildirim Aydin','DEF',24,66,70,0,196233,0,67,50),P('Abdülkadir Şakşak','OS',27,69,71,0,311519,0,70,52),P('Ilhami Arslan','OS',26,69,71,0,281712,0,70,52),P('Günay Muharrem','OS',23,68,72,0,425274,0,69,51),P('Atasoy Ümit','OS',25,68,71,0,224771,0,69,51),P('Sahay Zafer','OS',26,68,72,0,480238,0,69,51),P('Aykut Taner','OS',23,67,70,0,266298,0,68,51),P('Yusuf Tokuş','FV',30,71,72,0,400041,0,72,53),P('Ilhan Arslan','FV',29,69,71,0,344536,0,69,52),P('Akucan Mustafa','FV',26,68,73,0,329938,0,69,51),P('Karsli Serdar','FV',22,67,71,0,375459,0,67,50)
        ]
      },
      {
        id: 'TUR_GUM', short: 'GUM', name: 'Gümüşhanespor', stadium: 'Yenişehir',
        reputation: 56, budget: 1.4, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Sapmaz Emre','KL',20,57,60,0,0,0,56,42),P('Berber Serhat','KL',23,57,61,0,0,0,58,40),P('Hot Resat','DEF',24,57,64,0,0,0,62,44),P('Yavas Bilal','DEF',29,57,62,0,0,0,58,46),P('Yurtkoru Orkan','DEF',26,57,68,0,0,0,65,45),P('Börklü Mehmet','DEF',24,57,61,0,0,0,57,43),P('Sesen Ruknettin','DEF',28,57,61,0,0,0,58,43),P('Basut Hasan','DEF',31,57,61,0,0,0,59,43),P('Tetik Gökhan','OS',31,60,65,0,0,0,63,42),P('Erdem Yunus Emre','OS',24,60,64,0,0,0,60,43),P('Yasar Gökhan','OS',29,60,65,0,0,0,62,42),P('Candar Sevket','OS',35,60,62,0,0,0,62,44),P('Nalbantoglu Çetin','OS',28,60,68,0,0,0,66,46),P('Vurhan Erkan','OS',21,60,66,0,0,0,61,44),P('Torunoglu Ramazan','FV',33,58,67,0,0,0,66,50),P('Yavuz Ahmet','FV',25,58,60,0,0,0,57,40),P('Sedat','FV',21,58,63,0,0,0,58,50),P('Yasa Mustafa','FV',26,58,66,0,0,0,63,45)
        ]
      },
      {
        id: 'TUR_IZM', short: 'IZM', name: 'İzmirspor', stadium: 'Alsancak',
        reputation: 58, budget: 1.6, kit1: ['#1e3a8a', '#ffffff'], kit2: ['#ffffff', '#1e3a8a'], pattern: 'plain',
        players: [
          P('Özmen Reha','KL',26,66,69,0,161963,0,66,50),P('Eser Altın','KL',20,60,64,0,54575,0,60,47),P('Özkalyoncu Volkan','DEF',22,67,73,0,215859,0,67,50),P('Ibrahim Çetin','DEF',27,67,70,0,174290,0,67,50),P('Gostak Hasan','DEF',22,66,71,0,183219,0,66,50),P('Kiliç Fatih','DEF',20,61,64,0,84918,0,62,48),P('Das Aziz','OS',23,69,74,0,275475,0,70,52),P('Efe İnanç','OS',21,67,74,0,209488,0,67,50),P('Apaydin Tufan','OS',20,66,75,0,235636,0,66,50),P('Yilmaz Ali','OS',24,66,71,0,270392,0,66,50),P('Sen Rahmi','OS',20,65,72,0,166909,0,66,50),P('Gülsever Cüneyt','OS',27,65,69,0,184825,0,65,50),P('Telkenar Ilkay','FV',22,67,72,0,402640,0,67,51),P('Katiskan Resit','FV',21,66,74,0,343075,0,67,50),P('Oktay Yalçin','FV',25,66,70,0,342376,0,66,50),P('Cüneyt Yis','FV',24,65,69,0,369405,0,65,50),P('Baris Arslan','OS',23,64,69,0,277848,0,65,49),P('Sezgi Rasim','FV',21,63,66,0,179588,0,63,48)
        ]
      },
      {
        id: 'TUR_DAR', short: 'DAR', name: 'Ç. Dardanelspor', stadium: '18 Mart',
        reputation: 58, budget: 1.8, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Göymen Sanver','KL',34,66,68,0,307891,0,68,51),P('Türkar Tolga','KL',23,63,64,0,159041,0,64,49),P('Gökhan Zan','DEF',19,70,70,0,327638,0,71,52),P('Tolga Seyhan','DEF',24,67,71,0,408540,0,68,51),P('Aka Ünsal','DEF',26,67,70,0,288436,0,67,50),P('Subasi Serif','DEF',19,65,70,0,177950,0,66,50),P('Çogum Mehmet','DEF',18,64,67,0,155647,0,64,49),P('Askin Ahmet','DEF',21,63,69,0,206438,0,64,49),P('Okan Koç','OS',19,69,69,0,372176,0,70,52),P('Sentürk Engin','OS',27,68,70,0,518127,0,69,51),P('Toysal Bayram','OS',24,67,70,0,615660,0,68,51),P('Gümüsdere Arif','OS',22,66,72,0,483837,0,67,50),P('Murat Onur','OS',20,66,69,0,247292,0,67,50),P('Basaran Adem','OS',27,65,68,0,366503,0,66,50),P('Tosun Halil','FV',21,66,71,0,505885,0,67,50),P('Ates Ufuk','FV',22,66,68,0,500334,0,66,50),P('Ertan Sinan','FV',25,66,69,0,492286,0,67,50),P('Özkaynak Ilkem','FV',19,66,72,0,465836,0,67,50)
        ]
      },
      {
        id: 'TUR_ERC', short: 'ERC', name: 'K. Erciyesspor', stadium: 'Kayseri Atatürk',
        reputation: 57, budget: 1.5, kit1: ['#1d4ed8', '#111827'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Tunç Mehmet Ali','KL',19,65,65,0,57507,0,65,50),P('Aygün Bülent','KL',25,63,66,0,60552,0,63,48),P('Aydemir Mehmet Ali','DEF',25,66,68,0,113203,0,66,50),P('Varol Taylan','DEF',20,64,68,0,71959,0,65,49),P('Severcan Kemal','DEF',22,64,70,0,99242,0,65,49),P('Mermer Gazi','DEF',22,64,67,0,86640,0,64,49),P('Dogan Dogan','DEF',22,60,64,0,49731,0,60,47),P('Pekel Selçuk','OS',23,67,73,0,189137,0,68,51),P('Kayiran Tolgahan','OS',21,66,71,0,117297,0,66,50),P('Çapanoglu Hikmet','OS',24,65,69,0,148529,0,66,50),P('Bozkurt Ugur','OS',21,65,70,0,139999,0,66,50),P('Karakaya Sezgin','OS',21,64,67,0,100601,0,65,49),P('Kaya Tahirhan','OS',25,62,63,0,75495,0,62,48),P('Timoçin Ferhat','FV',27,67,72,0,252397,0,68,51),P('Çubukçu Ilker','FV',22,66,69,0,182199,0,66,50),P('Akçay Serdar','FV',25,66,70,0,185945,0,67,50),P('Küçüktalasli Ahmet','FV',18,59,64,0,67388,0,59,46),P('Kamber Arslan','OS',21,62,67,0,83559,0,62,48)
        ]
      },
      {
        id: 'TUR_AYD', short: 'AYD', name: 'Aydınspor', stadium: 'Adnan Menderes',
        reputation: 56, budget: 1.4, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Akın Vardar','KL',23,64,69,0,125595,0,65,49),P('Gökçetin Hüseyin','KL',20,59,64,0,50675,0,59,46),P('Vurur Özgür','DEF',25,67,67,0,134639,0,62,37),P('Ahmet Çağıran','DEF',23,66,68,0,173343,0,67,50),P('Çolak Gürcan','DEF',26,65,69,0,231841,0,66,50),P('Çam Hamdi','OS',31,68,69,0,177053,0,69,51),P('Dogan Gökhan','OS',28,66,67,0,203799,0,66,50),P('Arabaci Murat','OS',26,66,69,0,222728,0,67,50),P('Aksungur Mehmet','OS',25,65,69,0,239258,0,66,50),P('Duman Tunç','OS',25,64,69,0,204429,0,65,49),P('Sayik Serkan','OS',25,64,68,0,163144,0,65,49),P('Meriç Serdar','FV',23,68,71,0,460918,0,68,51),P('Pala Erdinç','FV',29,67,72,0,330545,0,68,51),P('Oral Bayram','FV',27,66,76,0,350789,0,66,50),P('Çaliskan Engin','FV',25,66,70,0,356523,0,67,50),P('Ençetin Serkan','FV',24,66,68,0,294857,0,66,50),P('Akkan Murat','FV',25,65,69,0,280631,0,65,50),P('Eser Alper','FV',22,65,66,0,303014,0,66,50)
        ]
      },
      {
        id: 'TUR_HAT', short: 'HAT', name: 'Hatayspor', stadium: 'Antakya Atatürk',
        reputation: 56, budget: 1.4, kit1: ['#7f1d1d', '#ffffff'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Elgörmüs Erdal','KL',28,68,70,0,221826,0,69,51),P('Dönmez Mücahit','KL',29,64,66,0,139658,0,64,49),P('Akkoç Erkan','DEF',20,68,75,0,132151,0,69,52),P('Özyay Hakan','DEF',28,65,69,0,166514,0,66,50),P('Mehmet Balcı','DEF',21,65,70,0,186458,0,66,50),P('Gürsoy Ali','DEF',23,64,67,0,173512,0,65,49),P('Yüksel Murat','DEF',29,61,64,0,105866,0,61,48),P('Gökhan Sakar','OS',26,68,71,0,292832,0,68,51),P('Palut Ilhan','OS',24,66,70,0,245176,0,66,50),P('Sen Enver','OS',28,66,69,0,251219,0,66,50),P('Askan Kenan','OS',20,65,73,0,203514,0,66,50),P('Isik Yusuf','OS',27,65,67,0,184114,0,65,50),P('Levent Öztürk','OS',25,65,68,0,214148,0,66,50),P('Kayar Seyithan','FV',19,67,74,0,309963,0,67,51),P('Top Ferdi','FV',22,66,73,0,409542,0,67,50),P('Tumani Ayhan','FV',29,66,71,0,213100,0,63,51),P('Uysal Talip','FV',22,64,67,0,241991,0,65,49),P('Kazaz Cem','KL',25,64,67,0,112083,0,65,49)
        ]
      }
    ]
  });
})(window.FGM);

