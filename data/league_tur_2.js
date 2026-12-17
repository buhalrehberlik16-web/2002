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
          P('Nihat Tümkaya','KL',29,69,71,0,611299,0,70,52),P('Aydın Dağdelen','KL',30,64,66,0,341961,0,65,49),P('Emrehan Ceylan','KL',21,63,68,0,240650,0,64,49),P('İlhan Akgül','DEF',31,68,73,0,341876,0,69,51),P('Çağdaş Atan','DEF',21,65,69,0,299662,0,65,50),P('Gökhan Baltaoğlu','DEF',25,65,68,0,344805,0,65,50),P('Yenal Dinçakman','DEF',22,63,66,0,263374,0,63,48),P('Mete Metin','DEF',21,63,67,0,277484,0,64,49),P('Şenol İbişi','DEF',22,63,66,0,201815,0,63,48),P('Oktay Kahraman','DEF',20,61,61,0,143313,0,61,48),P('Yakup Sertkaya','OS',22,71,75,0,750038,0,71,53),P('Mehmet Zengin','OS',29,70,75,0,792267,0,71,52),P('Toprak Kırtoğlu','OS',30,70,73,0,530359,0,71,52),P('Tahir Karapınar','OS',34,70,71,0,164875,0,71,52),P('Aytekin Vidüşlü','OS',22,68,72,0,573834,0,69,51),P('Hüseyin Nazlı','OS',29,68,71,0,611361,0,69,51),P('Ümit Aydın','OS',21,67,80,0,527283,0,67,50),P('Fatih Egedik','OS',19,66,72,0,568642,0,67,50),P('Murat Karakoç','OS',21,66,66,0,389704,0,67,50),P('Necati Ateş','FV',21,72,77,0,1072468,0,73,53),P('İnanç Gültekin','FV',26,72,76,0,1141795,0,73,53),P('Bülent Öztürk','FV',27,69,75,0,994773,0,70,52),P('Oktay Kuday','FV',21,66,69,0,601625,0,66,50),P('Sinan Kaloğlu','FV',20,64,69,0,587931,0,65,49),P('Onur Özörmenoğlu','FV',21,63,67,0,517860,0,63,49),P('Serkan Demir','OS',27,65,69,0,554604,0,66,50)
        ]
      },
      {
        id: 'TUR_ELA', short: 'ELA', name: 'Elazığspor', stadium: 'Elazığ Atatürk',
        reputation: 62, budget: 2.4, kit1: ['#7f1d1d', '#ffffff'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Orkun Uşak','KL',20,66,74,0,155836,0,68,60),P('İlker Avcıbay','KL',22,64,68,0,118325,0,65,49),P('Ümit Hatipoğlu','DEF',27,68,71,0,250860,0,71,52),P('Bülent Bal','DEF',23,66,69,0,191660,0,67,50),P('Osman Yeşilmeşe','DEF',22,66,70,0,152944,0,67,50),P('Murat Esen','DEF',27,65,68,0,147050,0,66,50),P('Mehmet Çolak','DEF',22,64,68,0,165768,0,64,49),P('Ersan Parlatan','OS',23,72,75,0,490070,0,72,70),P('Mehmet Altıparmak','OS',32,71,75,0,288958,0,72,53),P('Mehmet Deliorman','OS',23,71,75,0,315032,0,71,53),P('Doğan','OS',20,70,75,0,230191,0,70,64),P('Arif Durgut','OS',26,67,72,0,219808,0,68,51),P('Ali Uğur Balibey','OS',29,66,68,0,231442,0,66,50),P('Erdem Genç','OS',25,66,69,0,228179,0,66,50),P('Eren Kurnaz','OS',20,65,71,0,181937,0,66,50),P('Sedat Altıntaş','OS',27,65,69,0,182797,0,65,50),P('Hakan Saral','FV',28,69,74,0,380155,0,70,52),P('Hüseyin Yenikan','FV',30,67,70,0,254112,0,67,51),P('Abdullah Yeşilyurt','FV',21,65,68,0,251172,0,66,50),P('Eyyüp Yıldırım','FV',27,65,69,0,326555,0,66,50),P('Ömer Güneş','FV',21,59,64,0,109100,0,59,46),P('Akın Elmas','OS',27,65,68,0,286573,0,66,50),P('Hamdi Yurtlu','OS',21,64,70,0,176194,0,65,49)
        ]
      },
      {
        id: 'TUR_ADA', short: 'ADA', name: 'Adanaspor', stadium: 'Adana 5 Ocak',
        reputation: 63, budget: 2.6, kit1: ['#ea580c', '#ffffff'], kit2: ['#ffffff', '#ea580c'], pattern: 'stripe',
        players: [
          P('Murat Şahin','KL',25,71,75,0,682293,0,72,53),P('Atilla Küçüktaka','KL',29,67,71,0,521685,0,67,51),P('Timur Yanyalı','DEF',25,75,77,0,823920,0,75,54),P('Serkan Bekiroğlu','DEF',22,70,73,0,568286,0,71,52),P('Mehmet Ali Honca','DEF',30,68,71,0,405650,0,68,51),P('Erbil Uzel','DEF',27,68,73,0,648789,0,71,63),P('Burak Yarar','DEF',22,66,69,0,393100,0,67,50),P('Ersin Koyun','DEF',19,61,66,0,163610,0,61,48),P('Altan Aksoy','OS',25,74,77,0,1669111,0,77,67),P('Evren Turhan','OS',26,74,76,0,1129093,0,77,67),P('Hayati Köse','OS',27,69,72,0,645874,0,69,52),P('Mutlu Dervişoğlu','OS',23,68,74,0,839914,0,69,51),P('Mevlüt Can','OS',29,67,70,0,633026,0,68,51),P('İbrahim Yavuz','OS',18,67,75,0,415092,0,67,50),P('Ercan Yörük','OS',25,67,70,0,878800,0,68,51),P('Ekrem Onuk','OS',27,67,72,0,639415,0,68,51),P('Volkan Arslan','OS',22,66,69,0,486669,0,67,50),P('Ali Asım Balkaya','FV',27,74,77,0,1263197,0,74,54),P('Gökmen Yıldıran','FV',22,67,74,0,912695,'TUR_ALT',67,50),P('Ahmet Özen','FV',20,67,72,0,690695,0,67,50),P('Akın Kılıç','FV',24,63,66,0,495709,0,63,48),P('Mehmet Uskalelier','OS',20,65,70,0,306259,0,65,50),P('Engin Tahsin','OS',23,65,69,0,567690,0,66,50),P('Volkan Öztürk','OS',22,65,69,0,436946,0,65,50),P('Murat Özatak','OS',24,65,69,0,567682,0,66,50),P('Kurtuluş Öztürk','OS',21,65,71,0,369562,0,66,50)
        ]
      },
      {
        id: 'TUR_SEB', short: 'SEB', name: 'Akçaabat Sebatspor', stadium: 'Akçaabat Fatih',
        reputation: 59, budget: 1.8, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Kenan Sivrikaya','KL',35,66,67,0,73446,0,67,50),P('Ahmet Yilmazer','KL',21,64,67,0,70655,0,65,49),P('Ali Ufuk','KL',19,60,66,0,40009,0,60,47),P('Sedat Bayrak','DEF',20,66,70,0,85052,0,67,50),P('Abdurrahman Dereli','DEF',20,66,70,0,83861,0,66,50),P('Akın Sağlam','DEF',23,65,69,0,111515,0,66,50),P('Serkan Albayrak','DEF',21,64,67,0,87909,0,65,49),P('Ömer Yardım','DEF',23,64,68,0,98450,0,64,49),P('Hamza Gezmiş','DEF',22,64,68,0,97547,0,65,49),P('Ümit Sağır','DEF',22,63,68,0,90604,0,64,49),P('Yunus Keskinalemdar','DEF',20,60,65,0,45291,0,60,47),P('Fatih','OS',25,68,72,0,183320,0,69,51),P('Aydoğan Hacısalihoğlu','OS',22,67,72,0,194358,0,67,51),P('Mehmet Yılmaz','OS',19,66,70,0,139393,0,67,50),P('Muammer Vural','OS',30,65,65,0,96190,0,66,50),P('Fatih Akpınar','OS',20,64,70,0,103401,0,65,49),P('Adem Çak','OS',21,63,67,0,85791,0,63,48),P('Güner Cengiz','OS',18,63,68,0,88606,0,64,49),P('Ahmet Küçük','OS',20,63,69,0,77893,0,64,49),P('Ersin Güreler','OS',22,59,63,0,54506,0,59,46),P('Ragip Başdağ','FV',23,68,74,0,336407,0,69,51),P('İbrahim Parlayan','FV',23,67,73,0,270268,0,67,50),P('Hakan Bayraktar','FV',24,66,71,0,204597,0,66,50),P('Yakup Koç','FV',20,62,65,0,125553,0,62,48),P('Çağlar Bulak','KL',20,58,62,0,25125,0,57,45)
        ]
      },
      {
        id: 'TUR_KON', short: 'KON', name: 'Konyaspor', stadium: 'Konya Atatürk',
        reputation: 61, budget: 2.3, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Kubilay Aydın','KL',25,65,69,0,207599,0,66,50),P('Recep Öztürk','KL',24,64,67,0,152465,0,65,49),P('Fatih Oruç','KL',19,60,63,0,84132,0,60,47),P('Serkan Bensol','DEF',28,68,71,0,300147,0,69,52),P('Hayri Yılmaz','DEF',24,66,69,0,280528,0,66,50),P('Abdullah Çöl','DEF',27,66,70,0,246362,0,66,50),P('Ahmet Ünalan','DEF',24,64,68,0,221005,0,65,45),P('Ulaş Meyan','DEF',21,63,66,0,131417,0,63,48),P('Murat Demirci','DEF',20,59,63,0,86355,0,59,46),P('Mustafa Akhanım','OS',27,71,75,0,561337,0,72,53),P('Altay Can','OS',30,70,71,0,411620,0,71,52),P('Serhat Gülpınar','OS',22,69,72,0,376343,0,70,52),P('Cahit Paşa','OS',27,66,70,0,279650,0,66,50),P('Metin Karaca','OS',26,66,70,0,308063,0,66,50),P('Dursun Yeğen','OS',29,65,65,0,193164,0,65,50),P('Özgür Kaymaz','OS',29,65,68,0,234673,0,65,50),P('Volkan Şahinkol','OS',29,64,66,0,199256,0,65,49),P('Abdurrahman Elibol','OS',19,63,66,0,146269,0,64,49),P('Mustafa Özsöğüt','FV',27,72,74,0,852436,0,72,53),P('Serdar Samatyalı','FV',25,71,71,0,850502,0,71,53),P('Birol Aksancak','FV',22,68,73,0,606901,0,69,51),P('Yunus Altun','FV',23,68,72,0,674442,0,69,52),P('Çağdaş Çankaya','FV',19,59,64,0,159263,0,59,46),P('Yusuf Çevirici','OS',20,60,64,0,134476,0,60,47),P('Emre Yıldız','KL',18,58,62,0,54403,0,57,45)
        ]
      },
      {
        id: 'TUR_BBA', short: 'ANK', name: 'BB Ankaraspor', stadium: 'Aktepe',
        reputation: 60, budget: 2.5, kit1: ['#38bdf8', '#ffffff'], kit2: ['#1e3a8a', '#ffffff'], pattern: 'plain',
        players: [
          P('Habip Anapal','KL',30,64,67,0,143703,0,65,49),P('Salih Aydın','KL',30,63,66,0,131983,0,64,49),P('Levent Yenigün','KL',17,58,62,0,36096,0,57,45),P('Metin Özçınar','DEF',25,69,72,0,253489,0,70,52),P('Serkan Tuncel','DEF',24,68,72,0,294182,0,69,51),P('Mehmet Çetinkaya','DEF',28,67,72,0,194644,0,68,51),P('Mustafa Keçeli','DEF',22,67,69,0,166893,0,68,51),P('Mahir Nergiz','DEF',24,67,70,0,206056,0,67,50),P('Mehmet Diner','DEF',31,65,67,0,121856,0,66,50),P('Hakan Korkmaz','DEF',16,56,61,0,37551,0,56,45),P('Gökşin Çelik','OS',25,70,75,0,441713,0,71,52),P('Temel Altuntaş','OS',26,70,75,0,421648,0,71,52),P('Yılmaz Özen','OS',27,69,71,0,277993,0,69,52),P('Cahit Koç','OS',24,68,74,0,376326,0,69,51),P('Cengiz Morkoç','OS',21,66,75,0,173719,0,66,50),P('Levent Gündüz','OS',32,66,68,0,177944,0,67,50),P('Bülent Sevlü','OS',29,66,67,0,171847,0,66,50),P('Selahattin','OS',29,65,68,0,156891,0,65,50),P('Bülent Küçük','OS',23,63,67,0,218578,0,64,49),P('Abdullah Çelebi','FV',30,67,69,0,294061,0,67,50),P('Mustafa Alpacar','FV',28,66,71,0,340630,0,67,50),P('Bayram Çolak','FV',28,65,71,0,240587,0,66,50),P('Serkan Özel','FV',24,64,67,0,246476,0,65,49),P('Ali Kemal Yavuzyiğitoğlu','FV',21,64,68,0,230099,0,65,49),P('Musa Özer','FV',26,63,70,0,306212,0,64,49),P('Olcay Yörük','FV',21,63,66,0,240952,0,63,48)
        ]
      },
      {
        id: 'TUR_IBB', short: 'IBB', name: 'İstanbul BB', stadium: 'Çetin Emeç',
        reputation: 59, budget: 2.1, kit1: ['#ea580c', '#1e3a8a'], kit2: ['#ffffff', '#ea580c'], pattern: 'half',
        players: [
          P('Kenan Hasagic','KL',21,63,71,0,0,0,65,49),P('Turgay Karali','KL',27,62,64,0,0,0,62,52),P('Rüstem İsmailoğlu','KL',37,61,62,0,0,0,63,44),P('Ergün Turan','DEF',20,63,66,0,0,0,63,45),P('Murat Bayramoğulları','DEF',31,63,65,0,0,0,64,49),P('İlker Yanar','DEF',30,63,65,0,0,0,63,45),P('Gürsel Güneş','DEF',21,63,69,0,0,0,63,45),P('Olcay Çubukçu','DEF',25,63,65,0,0,0,63,45),P('Serhat Güller','DEF',32,63,63,0,0,0,63,48),P('Mustafa Özmen','DEF',25,63,70,0,0,0,67,55),P('Muzaffer Lale','DEF',22,63,68,0,0,0,64,45),P('Tolga Erdem','OS',26,63,66,0,0,0,63,45),P('Tahsin','OS',21,63,70,0,0,0,64,58),P('Kaan Demircan','OS',19,63,69,0,0,0,62,57),P('İbrahim Sarı','OS',20,63,71,0,0,0,65,43),P('Erkan Bulut','OS',24,63,65,0,0,0,63,45),P('Erhan Topçu','OS',28,63,66,0,0,0,63,45),P('Ozan Akbulut','OS',20,63,66,0,0,0,63,42),P('Yasin Kozak','OS',20,63,66,0,0,0,63,45),P('Aydın Yetgin','OS',26,63,65,0,0,0,63,48),P('Yücel Üstün','FV',29,63,67,0,0,0,65,45),P('Faruk Yiğit','FV',35,63,72,0,0,0,73,64),P('Cenk Cömert','FV',26,63,70,0,0,0,65,50),P('Murat Mert','FV',27,62,64,0,0,0,62,44),P('Burhan Kaba','FV',38,62,62,0,0,0,62,44),P('Hikmet Taşkömür','FV',30,62,66,0,0,0,64,45)
        ]
      },
      {
        id: 'TUR_KAY', short: 'KAY', name: 'Kayserispor', stadium: 'Kayseri Atatürk',
        reputation: 60, budget: 2.2, kit1: ['#facc15', '#dc2626'], kit2: ['#ffffff', '#dc2626'], pattern: 'half',
        players: [
          P('Özden Öngün','KL',22,67,74,0,492255,0,70,61),P('Cengiz Balcıoğlu','KL',27,65,68,0,272132,0,65,50),P('Erdinç Yavuz','DEF',22,71,76,0,419627,0,71,53),P('Seyit İçgül','DEF',31,66,69,0,198096,0,66,50),P('Ruşen Duranoğlu','DEF',23,65,68,0,311704,0,66,50),P('Abidin Çakmak','DEF',27,65,69,0,212027,0,66,50),P('Mehmet Güneş','DEF',21,64,70,0,200075,0,65,49),P('Kemal Dulda','DEF',24,64,67,0,267569,0,65,49),P('Bora Turan','DEF',20,62,65,0,139877,0,62,48),P('Serkan Sevinç','DEF',21,60,65,0,130774,0,60,47),P('Hakkı Daş','OS',24,70,73,0,686201,0,71,52),P('Alper Mehmetoğlu','OS',27,66,70,0,508626,0,66,50),P('Ertuğrul Aslan','OS',21,66,73,0,454316,0,67,50),P('Alper Doğan','OS',21,66,72,0,327423,0,66,50),P('Gökhan Gündüz','OS',27,66,70,0,333559,0,66,50),P('Ferhat Tunç','OS',20,66,72,0,348818,0,66,50),P('Ali Ravcı','OS',28,65,68,0,323337,0,65,50),P('Zafer Türkmen','OS',24,65,70,0,546355,0,66,50),P('Ali Yakışıklı','OS',20,60,64,0,151895,0,60,47),P('Özgür Nasuh','FV',23,74,76,0,1182106,0,74,54),P('Halim Karaköse','FV',24,71,76,0,1090305,0,72,53),P('Adem Akın','FV',22,66,72,0,526034,0,67,50),P('Hamit Işık','FV',24,65,65,0,563959,0,66,50),P('Mehmet Topuz','FV',17,64,70,0,349606,0,65,49),P('Fırat Akkoyun','FV',19,56,63,0,150504,0,56,45),P('Ergün Teber','OS',15,58,62,0,89903,0,57,45)
        ]
      },
      {
        id: 'TUR_SIV', short: 'SIV', name: 'Sivasspor', stadium: 'Sivas 4 Eylül',
        reputation: 59, budget: 1.9, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Abdullah Aslan','KL',34,67,69,0,101106,0,67,50),P('Ekrem Yaman','KL',23,64,68,0,68599,0,65,49),P('Tuna Tiftik','KL',21,64,68,0,55577,0,64,49),P('Muhammet Ali Karabaş','DEF',22,70,75,0,164997,0,71,52),P('Turgay Koçak','DEF',27,66,70,0,142863,0,67,50),P('Atila Çelik','DEF',24,65,67,0,101844,0,65,50),P('Orhan Eren','DEF',27,63,65,0,68568,0,63,48),P('Yusuf Bayraktar','OS',26,71,74,0,224694,0,71,53),P('Caner Yılmaz','OS',31,69,70,0,151316,0,69,52),P('Mahmut Hoşgiz','OS',25,67,71,0,206256,0,67,51),P('Bülent Daşdan','OS',28,66,69,0,171876,0,67,50),P('Ayhan Alemdaroğlu','OS',33,66,67,0,58940,0,66,50),P('Hüseyin Özcan','OS',26,66,71,0,168214,0,67,50),P('Ekrem Altunkaynak','OS',29,66,69,0,161779,0,66,50),P('Gökhan Çalışal','OS',21,65,68,0,117355,0,65,50),P('Adem Yaraş','OS',21,64,67,0,101292,0,65,49),P('Halil Gündüz','FV',25,71,75,0,343477,0,71,53),P('Emin Toplu','FV',30,68,70,0,213005,0,69,51),P('Erdal Tanhan','FV',22,67,70,0,255519,0,68,51),P('Hayrettin Yerlikaya','FV',19,64,68,0,128788,0,65,49),P('Önder Dalkıran','FV',23,63,67,0,165802,0,64,49),P('Erman Özcan','FV',23,63,68,0,157187,0,64,49),P('Muhammet Şeker','OS',20,63,66,0,65317,0,63,48),P('İbrahim Erdem','KL',23,63,64,0,56049,0,63,48),P('Sinan Hacıalioğlu','OS',34,63,64,0,40697,0,64,49),P('Fatih Kaya','OS',21,62,65,0,80184,0,62,48)
        ]
      },
      {
        id: 'TUR_SAK', short: 'SAK', name: 'Sakaryaspor', stadium: 'Sakarya Atatürk',
        reputation: 61, budget: 2.1, kit1: ['#16a34a', '#111827'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Hakan Olgun','KL',26,65,68,0,237470,0,66,50),P('Ünal Odabaş','KL',27,64,66,0,233668,0,65,49),P('Veysel Beşik','KL',32,62,64,0,161823,0,62,48),P('Yasin Çelik','DEF',26,68,72,0,397650,0,69,51),P('Çağlayan Gençcan','DEF',30,66,68,0,279216,0,66,50),P('Zafer Karagöz','DEF',26,64,66,0,279362,0,65,49),P('Zafer Kirli','DEF',25,64,67,0,251106,0,65,49),P('Hakan Özlü','DEF',21,64,69,0,241446,0,65,49),P('Murat Kefez','DEF',22,63,65,0,225666,0,63,48),P('Şaban Serin','DEF',21,63,68,0,197316,0,63,48),P('Talip Toprak','DEF',22,63,65,0,212236,0,63,48),P('Tuncay Şanlı','OS',19,74,85,0,692106,0,74,54),P('Tuna Aydın','OS',23,70,76,0,580188,0,71,52),P('Koray Cinel','OS',31,70,71,0,530809,0,71,52),P('Sinan Kahraman','OS',31,68,70,0,282982,0,69,51),P('Mehmet Ayaz','OS',21,67,75,0,1025163,'TUR_FB',67,55),P('Kadir Küreş','OS',31,67,68,0,365252,0,67,50),P('Gökhan Akdogan','OS',25,66,69,0,484192,0,66,50),P('Şener Binici','OS',25,66,70,0,211552,0,60,38),P('Mesut Ünal','OS',28,65,68,0,283674,0,66,50),P('Muhammet Ali Kurtuluş','FV',26,71,74,0,823135,0,71,53),P('Murat Yavaşgül','FV',28,68,70,0,589969,0,69,51),P('Çetin Limanoğlu','FV',24,68,72,0,660238,0,69,51),P('Sefer Yılmaz','FV',32,67,69,0,305672,0,67,50),P('Murat Deniz','FV',24,67,71,0,814398,0,68,51),P('Özgür Berkay','FV',23,66,70,0,712050,0,66,50)
        ]
      },
      {
        id: 'TUR_ERZ', short: 'ERZ', name: 'Erzurumspor', stadium: 'Cemal Gürsel',
        reputation: 51, budget: 1.9, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Milorad Korac','KL',32,67,70,0,415157,0,70,62),P('Armağan Vatanoğlu','KL',22,66,72,0,235793,0,67,50),P('Cengiz Yılmaz','KL',25,65,67,0,222245,0,65,50),P('Cenk Neşenli','DEF',25,68,72,0,353789,0,68,51),P('Cüneyt Kocabıçak','DEF',23,68,73,0,426580,0,69,52),P('Kürşat Karakaş','DEF',27,68,72,0,364813,0,69,51),P('Alparslan Tice','DEF',24,68,73,0,536523,0,69,52),P('Sohrab Bakhtiarizadeh','DEF',28,68,73,0,426991,0,71,65),P('Şenol Demir','DEF',30,67,68,0,246753,0,67,55),P('Eyüp Saka','DEF',22,66,70,0,393645,0,67,50),P('Hasan Vural','DEF',27,66,71,0,365559,0,69,60),P('Soner Neliker','OS',25,68,72,0,454305,0,69,51),P('Cengiz Alp','OS',32,68,70,0,237084,0,69,51),P('Zafer Demir','OS',24,68,72,0,606693,0,68,51),P('Kitutele Yvos','OS',23,68,75,0,652063,0,69,51),P('Faruk','OS',24,66,71,0,531412,0,66,50),P('Dejan Simicic','OS',26,66,66,0,130094,0,57,37),P('Hüseyin Topkaya','OS',27,66,68,0,328523,0,66,50),P('Ekrem Ekşioğlu','OS',23,66,73,0,350465,0,66,50),P('Yusuf Tokaç','OS',27,66,71,0,437579,0,67,50),P('Serkan Turhan','FV',22,66,72,0,662005,0,67,50),P('Yunus Söylemez','FV',20,59,64,0,237040,0,59,46),P('Emrah Erkan','FV',20,58,64,0,162972,0,57,45),P('Burak Gök','DEF',23,65,68,0,271255,0,66,50),P('Serhat Torun','OS',21,65,71,0,436874,0,66,50),P('Barış Özkan','OS',23,64,71,0,445723,0,65,49)
        ]
      },
      {
        id: 'TUR_SIR', short: 'SIR', name: 'Siirtspor', stadium: 'Siirt Atatürk',
        reputation: 59, budget: 1.8, kit1: ['#facc15', '#1d4ed8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Metin Akçevre','KL',34,72,74,0,420790,0,73,53),P('İbrahim Hasançebi','KL',30,66,70,0,343897,0,67,50),P('Serdar Erişen','KL',28,63,67,0,198457,0,64,49),P('Okan Özke','DEF',23,71,75,0,587324,0,72,53),P('Fikret Karadeniz','DEF',23,70,72,0,551403,0,71,52),P('Atilla Güneş','DEF',26,69,72,0,314139,0,69,52),P('Günal Akça','DEF',27,68,71,0,368148,0,69,51),P('Sedat Amcaoğlu','DEF',26,67,70,0,332211,0,68,51),P('Muhammet Özdin','DEF',22,65,68,0,248624,0,66,50),P('Kadri Sancak','DEF',34,64,66,0,93508,0,65,49),P('Kushan Ertunga','DEF',24,63,69,0,234804,0,62,54),P('Erkan Avseren','OS',30,72,75,0,520097,0,75,66),P('Semavi Uzun','OS',28,70,72,0,642360,0,71,52),P('Remzi Acet','OS',25,68,71,0,626806,0,69,51),P('Okan Çebi','OS',20,68,72,0,441905,0,69,51),P('Serdal Kurt','OS',23,68,71,0,562932,0,68,51),P('Serkan Kılıç','OS',20,66,71,0,406382,0,67,50),P('Taner Savut','OS',26,65,68,0,314479,0,65,50),P('Çetin Aydın','OS',25,64,71,0,404085,0,65,49),P('Hasan Batur','OS',20,63,63,0,226736,0,63,49),P('Hakikat Yıldırım','FV',25,72,75,0,926805,0,73,53),P('İlker Erdem','FV',28,68,70,0,643886,0,69,51),P('Ramazan Polatçı','FV',28,64,67,0,509467,0,65,49),P('Yunus Ekinci','DEF',23,62,66,0,166016,0,62,48),P('Levent Çınarlı','OS',21,60,66,0,188898,0,60,47),P('Kenan Özaltıntaş','DEF',17,60,63,0,92690,0,60,47)
        ]
      },
      {
        id: 'TUR_KAR', short: 'KRD', name: 'Karabükspor', stadium: 'Necmettin Şeyhoğlu',
        reputation: 58, budget: 1.7, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Taner Gül','KL',21,60,71,600,0,0,57,48),P('Altay Dağdelen','KL',31,60,68,0,0,0,66,50),P('Melih Zümrütova','KL',24,60,64,0,0,0,61,41),P('Zeki Akçakuş','DEF',22,63,66,0,0,0,63,45),P('Besim Durmuş','DEF',35,63,71,0,0,0,65,45),P('Ramazan Kurtulan','DEF',26,63,68,0,0,0,65,50),P('Abdurrahman Eskici','DEF',32,62,66,0,0,0,64,45),P('Engin Hasgül','DEF',28,62,64,0,0,0,62,44),P('Aydın Çıkal','DEF',28,62,65,0,0,0,62,42),P('Metin Aydemir','DEF',32,62,64,0,0,0,64,45),P('Yasin Tuncer','DEF',24,61,65,0,0,0,63,45),P('Ali Karael','OS',25,63,68,0,0,0,63,42),P('Hamdi Demirtaş','OS',28,63,72,0,0,0,67,46),P('Rıza Bulanık','OS',25,63,66,0,0,0,63,42),P('Serhat Bozkurt','OS',25,63,65,0,0,0,65,45),P('Uğur Taştan','OS',21,63,67,0,0,0,63,45),P('Mehmet Mutlu','OS',34,62,64,0,0,0,65,43),P('Tevfik Bağcı','OS',22,62,65,0,0,0,62,44),P('İbrahim Şenyüz','OS',29,62,65,0,0,0,62,44),P('Necati Erdoğan','OS',32,62,64,0,0,0,62,42),P('Halit Bulut','FV',25,62,65,0,0,0,62,44),P('Nezir Geyik','FV',27,62,68,0,0,0,65,45),P('İbrahim Çalışkan','FV',23,61,65,0,0,0,61,48),P('Soner Altınbaş','FV',22,61,65,0,0,0,63,44),P('Uğur Kulaksız','FV',27,61,64,0,0,0,61,48),P('Rifat Ünal','FV',26,61,69,0,0,0,66,46)
        ]
      },
      {
        id: 'TUR_SEK', short: 'SEK', name: 'Şekerspor', stadium: 'Ostim',
        reputation: 57, budget: 1.6, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Murat Akarsu','KL',30,65,68,0,184281,0,66,50),P('Yılmaz Bal','KL',29,64,66,0,126179,0,64,49),P('Orhan Altay','KL',23,64,71,0,115500,0,65,49),P('Targan Seymen','DEF',31,70,72,0,203017,0,71,52),P('Veysel Yılmaz','DEF',25,69,72,0,216762,0,70,52),P('Hakan Kurt','DEF',30,69,71,0,227817,0,69,52),P('Murat Erbaşaran','DEF',29,67,70,0,196592,0,68,51),P('Barış Bayram','DEF',24,67,70,0,248579,0,67,50),P('Yıldırım Aydın','DEF',24,66,70,0,196233,0,67,50),P('Hayri Adar','DEF',19,65,72,0,108440,0,65,50),P('Abdülkadir Saksak','OS',27,69,71,0,311519,0,70,52),P('İlhami Arslan','OS',26,69,71,0,281712,0,70,52),P('Muharrem Günay','OS',23,68,72,0,425274,0,69,51),P('Ümit Atasoy','OS',25,68,71,0,224771,0,69,51),P('Zafer Şahay','OS',26,68,72,0,480238,0,69,51),P('Taner Aykut','OS',23,67,70,0,266298,0,68,51),P('Mustafa Aksoy','OS',23,67,74,0,303336,0,67,50),P('Doğan Baykuş','OS',28,66,70,0,192327,0,66,50),P('Orçun Aktan','OS',20,64,70,0,134524,0,65,49),P('Yusuf Tokuş','FV',30,71,72,0,400041,0,72,53),P('İlhan Arslan','FV',29,69,71,0,344536,0,69,52),P('Mustafa Akucan','FV',26,68,73,0,329938,0,69,51),P('Serdar Karslı','FV',22,67,71,0,375459,0,67,50),P('Serkan Kestir','FV',21,66,75,0,290644,0,67,50),P('Hakan Sarı','FV',25,66,70,0,336700,0,66,50),P('Yılmaz Azgın','FV',20,65,70,0,270762,0,65,50)
        ]
      },
      {
        id: 'TUR_GUM', short: 'GUM', name: 'Gümüşhanespor', stadium: 'Yenişehir',
        reputation: 56, budget: 1.4, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Mehmet Kosovalı','KL',35,59,61,0,0,0,62,44),P('Zafer Kıroğlu','KL',25,59,62,0,0,0,59,43),P('Rahmi Avcı','KL',23,59,65,0,0,0,60,41),P('Yüksel Altay','DEF',34,61,64,0,0,0,65,43),P('Tayfun Hut','DEF',33,61,69,0,0,0,69,61),P('Turan Uzun','DEF',31,61,71,0,0,0,72,57),P('Tuncay Nadaroğlu','DEF',26,61,69,0,0,0,65,45),P('Mustafa Timurlenk','DEF',29,61,64,0,0,0,62,44),P('Doğan Pek','DEF',32,61,63,0,0,0,63,45),P('Ramazan Sancak','DEF',23,61,67,0,0,0,65,45),P('İsa Turan','DEF',31,61,66,0,0,0,65,49),P('Ozan Köprülü','OS',23,62,64,0,0,0,65,49),P('Ahmet Kilimcioğlu','OS',33,62,62,0,0,0,62,42),P('Şenol Çetin','OS',23,62,67,0,0,0,62,53),P('Barış Bilmiş','OS',22,62,67,0,0,0,64,45),P('Mustafa Katip','OS',25,62,66,0,0,0,62,44),P('Ayhan Bilir','OS',26,62,65,0,0,0,62,44),P('Mücahit Ak','OS',23,62,67,0,0,0,64,42),P('Ahmed Bouzidi','OS',24,62,70,0,0,0,64,45),P('Erdoğan Özcan','OS',30,62,64,0,0,0,62,42),P('Korhan Özen','FV',21,61,68,0,0,0,66,46),P('Serhan Hacıhüseyinoğlu','FV',33,60,63,0,0,0,64,45),P('Osman Çetin','FV',21,60,64,0,0,0,61,41),P('Gökhan Ünlü','FV',19,60,64,0,0,0,60,41),P('Selim Kayakent','FV',26,60,64,0,0,0,60,41),P('Haluk','FV',24,60,64,0,0,0,61,41)
        ]
      },
      {
        id: 'TUR_IZM', short: 'IZM', name: 'İzmirspor', stadium: 'Alsancak',
        reputation: 58, budget: 1.6, kit1: ['#1e3a8a', '#ffffff'], kit2: ['#ffffff', '#1e3a8a'], pattern: 'plain',
        players: [
          P('Reha Özmen','KL',26,66,69,0,161963,0,66,50),P('Eser Altın','KL',20,60,64,0,54575,0,60,47),P('Volkan Özkalyoncu','DEF',22,67,73,0,215859,0,67,50),P('İbrahim Çetin','DEF',27,67,70,0,174290,0,67,50),P('Hasan Gostak','DEF',22,66,71,0,183219,0,66,50),P('Fatih Kılıç','DEF',20,61,64,0,84918,0,62,48),P('Aziz Daş','OS',23,69,74,0,275475,0,70,52),P('Efe Inanç','OS',21,67,74,0,209488,0,67,50),P('Tufan Apaydın','OS',20,66,75,0,235636,0,66,50),P('Ali Yılmaz','OS',24,66,71,0,270392,0,66,50),P('Rahmi Şen','OS',20,65,72,0,166909,0,66,50),P('Cüneyt Gülsever','OS',27,65,69,0,184825,0,65,50),P('Barış Arslan','OS',23,64,69,0,277848,0,65,49),P('Okan Türkelli','OS',20,63,67,0,106015,0,64,49),P('Aziz Şen','OS',23,63,67,0,184912,0,64,49),P('İlkay Telkenar','FV',22,67,72,0,402640,0,67,51),P('Reşit Katışkan','FV',21,66,74,0,343075,0,67,50),P('Yalçın Oktay','FV',25,66,70,0,342376,0,66,50),P('Cüneyt Yis','FV',24,65,69,0,369405,0,65,50),P('Rasim Sezgi','FV',21,63,66,0,179588,0,63,48),P('Mutlu Kızıltan','FV',20,60,64,0,114269,0,60,47),P('Sami Uğurlu','OS',23,63,66,0,188693,0,63,48),P('Güner Özlük','OS',21,61,65,0,117284,0,62,48),P('Sevinç Ata','OS',21,61,65,0,111950,0,61,48),P('Zeki Mert','FV',23,60,64,0,174420,0,60,47),P('Bayram Kirazoğlu','FV',20,59,64,0,110042,0,59,46)
        ]
      },
      {
        id: 'TUR_DAR', short: 'DAR', name: 'Ç. Dardanelspor', stadium: '18 Mart',
        reputation: 58, budget: 1.8, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Sanver Göymen','KL',34,66,68,0,307891,0,68,51),P('Tolga Türkar','KL',23,63,64,0,159041,0,64,49),P('Fevzi Elmas','KL',18,63,68,0,178995,0,64,49),P('Gökhan Zan','DEF',19,70,70,0,327638,0,71,52),P('Tolga Seyhan','DEF',24,67,71,0,408540,0,68,51),P('Ünsal Aka','DEF',26,67,70,0,288436,0,67,50),P('Şerif Subaşı','DEF',19,65,70,0,177950,0,66,50),P('Mehmet Çoğum','DEF',18,64,67,0,155647,0,64,49),P('Ahmet Aşkın','DEF',21,63,69,0,206438,0,64,49),P('Tarık Anık','DEF',24,63,65,0,253565,0,63,48),P('Levent Kayatekin','DEF',22,63,67,0,200822,0,64,49),P('Okan Koç','OS',19,69,69,0,372176,0,70,52),P('Engin Şentürk','OS',27,68,70,0,518127,0,69,51),P('Bayram Toysal','OS',24,67,70,0,615660,0,68,51),P('Arif Gümüşdere','OS',22,66,72,0,483837,0,67,50),P('Murat Önür','OS',20,66,69,0,247292,0,67,50),P('Adem Başaran','OS',27,65,68,0,366503,0,66,50),P('Savaş Dede','OS',21,64,66,0,254963,0,65,49),P('Emirhan Özdemir','OS',19,64,70,0,278840,0,65,49),P('Murat Arslan','OS',19,62,69,0,222941,0,62,48),P('Halil Tosun','FV',21,66,71,0,505885,0,67,50),P('Ufuk Ateş','FV',22,66,68,0,500334,0,66,50),P('Sinan Ertan','FV',25,66,69,0,492286,0,67,50),P('İlkem Özkaynak','FV',19,66,72,0,465836,0,67,50),P('Mehmet Şen','FV',18,62,65,0,286069,0,63,48),P('Turan Özbay','FV',20,59,63,0,219845,0,59,47)
        ]
      },
      {
        id: 'TUR_ERC', short: 'ERC', name: 'K. Erciyesspor', stadium: 'Kayseri Atatürk',
        reputation: 57, budget: 1.5, kit1: ['#1d4ed8', '#111827'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Mehmet Ali Tunç','KL',19,65,65,0,57507,0,65,50),P('Bülent Aygün','KL',25,63,66,0,60552,0,63,48),P('Hamit Sayıcı','KL',22,62,65,0,51758,0,62,48),P('Mehmet Ali Aydemir','DEF',25,66,68,0,113203,0,66,50),P('Taylan Varol','DEF',20,64,68,0,71959,0,65,49),P('Kemal Severcan','DEF',22,64,70,0,99242,0,65,49),P('Gazi Mermer','DEF',22,64,67,0,86640,0,64,49),P('Doğan Doğan','DEF',22,60,64,0,49731,0,60,47),P('Selçuk Pekel','OS',23,67,73,0,189137,0,68,51),P('Tolgahan Kayıran','OS',21,66,71,0,117297,0,66,50),P('Hikmet Çapanoğlu','OS',24,65,69,0,148529,0,66,50),P('Uğur Bozkurt','OS',21,65,70,0,139999,0,66,50),P('Sezgin Karakaya','OS',21,64,67,0,100601,0,65,49),P('Tahirhan Kaya','OS',25,62,63,0,75495,0,62,48),P('Kamber Arslan','OS',21,62,67,0,83559,0,62,48),P('Serhat Karakayalar','OS',22,61,65,0,70291,0,61,48),P('Mustafa','OS',17,60,64,0,66207,0,60,47),P('Ferhat Timoçin','FV',27,67,72,0,252397,0,68,51),P('İlker Çubukçu','FV',22,66,69,0,182199,0,66,50),P('Serdar Akçay','FV',25,66,70,0,185945,0,67,50),P('Ahmet Küçüktalaşlı','FV',18,59,64,0,67388,0,59,46)
        ]
      },
      {
        id: 'TUR_AYD', short: 'AYD', name: 'Aydınspor', stadium: 'Adnan Menderes',
        reputation: 56, budget: 1.4, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Akın Vardar','KL',23,64,69,0,125595,0,65,49),P('Hüseyin Gökçetin','KL',20,59,64,0,50675,0,59,46),P('Özcan Çatalçam','KL',21,58,70,0,50962,0,57,45),P('Özgür Vurur','DEF',25,67,67,0,134639,0,62,37),P('Ahmet Çağıran','DEF',23,66,68,0,173343,0,67,50),P('Gürcan Çolak','DEF',26,65,69,0,231841,0,66,50),P('Hamdi Çam','OS',31,68,69,0,177053,0,69,51),P('Gökhan Doğan','OS',28,66,67,0,203799,0,66,50),P('Murat Arabacı','OS',26,66,69,0,222728,0,67,50),P('Mehmet Aksungur','OS',25,65,69,0,239258,0,66,50),P('Duman Tunç','OS',25,64,69,0,204429,0,65,49),P('Serkan Sayık','OS',25,64,68,0,163144,0,65,49),P('Sefa Ethem','OS',19,64,74,0,131063,0,64,49),P('Erhan Çatalçam','OS',20,60,64,0,88013,0,60,43),P('Serdar Meriç','FV',23,68,71,0,460918,0,68,51),P('Erdinç Pala','FV',29,67,72,0,330545,0,68,51),P('Bayram Oral','FV',27,66,76,0,350789,0,66,50),P('Engin Çalışkan','FV',25,66,70,0,356523,0,67,50),P('Serkan Ençetin','FV',24,66,68,0,294857,0,66,50),P('Alper Eser','FV',22,65,66,0,303014,0,66,50),P('Murat Akkan','FV',25,65,69,0,280631,0,65,50),P('Serdar Barışık','FV',19,58,66,0,96651,0,57,45)
        ]
      },
      {
        id: 'TUR_HAT', short: 'HAT', name: 'Hatayspor', stadium: 'Antakya Atatürk',
        reputation: 56, budget: 1.4, kit1: ['#7f1d1d', '#ffffff'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Erdal Elgörmüş','KL',28,68,70,0,221826,0,69,51),P('Mücahit Dönmez','KL',29,64,66,0,139658,0,64,49),P('Cem Kazaz','KL',25,64,67,0,112083,0,65,49),P('Erkan Akkoç','DEF',20,68,75,0,132151,0,69,52),P('Hakan Özyay','DEF',28,65,69,0,166514,0,66,50),P('Mehmet Balcı','DEF',21,65,70,0,186458,0,66,50),P('Ali Gürsoy','DEF',23,64,67,0,173512,0,65,49),P('Murat Yüksel','DEF',29,61,64,0,105866,0,61,48),P('Gökhan Sakar','OS',26,68,71,0,292832,0,68,51),P('İlhan Palut','OS',24,66,70,0,245176,0,66,50),P('Enver Şen','OS',28,66,69,0,251219,0,66,50),P('Kenan Askan','OS',20,65,73,0,203514,0,66,50),P('Yusuf Işık','OS',27,65,67,0,184114,0,65,50),P('Levent Öztürk','OS',25,65,68,0,214148,0,66,50),P('Ahmet Çalışır','OS',22,63,66,0,158152,0,64,49),P('Öksüz Aykan','OS',18,63,66,0,123878,0,63,49),P('Serkan Güney','OS',19,62,67,0,141235,0,62,48),P('Seyithan Kayar','FV',19,67,74,0,309963,0,67,51),P('Ferdi Top','FV',22,66,73,0,409542,0,67,50),P('Ayhan Tumani','FV',29,66,71,0,213100,0,63,51),P('Talip Uysal','FV',22,64,67,0,241991,0,65,49),P('Sertaç Şahin','FV',17,56,62,0,65193,0,56,45),P('Murat Polat','OS',26,62,64,0,127519,0,62,48),P('Mete Cebesoy','KL',23,62,65,0,77789,0,62,48),P('Rifat Avcu','OS',24,60,63,0,123476,0,60,47),P('Hasan Özcan','OS',20,60,63,0,84936,0,61,47)
        ]
      }
    ]
  });
})(window.FGM);

