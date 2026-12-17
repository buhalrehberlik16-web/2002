(function (FGM) {
  const P = (name, pos, age, ovr, pot, wage, val, loan, rep, wrep) => ({ name, pos, age, ovr, pot: pot||ovr, wage: wage||0, val: val||0, loan: loan||0, rep: rep||45, wrep: wrep||40 });

  FGM.Registry.registerCountry({
    id: 'TUR', name: { tr: 'Türkiye', en: 'Turkey' },
    isEuropean: true, uefaRank: 7, clSpots: 2, uefaSpots: 4
  });

  FGM.Registry.registerLeague({
    id: 'TUR_1', countryId: 'TUR', tier: 1,
    name: { tr: 'Türkiye Süper Lig', en: 'Turkish Süper Lig' },
    reputation: 74, relegationCount: 3,
    clubs: [
      {
        id: 'TUR_GS', short: 'GS', name: 'Galatasaray', stadium: 'Ali Sami Yen',
        reputation: 81, budget: 14, kit1: ['#dc2626', '#facc15'], kit2: ['#ffffff', '#dc2626'], pattern: 'half',
        players: [
          P('Faryd Mondragón','KL',30,79,83,8000,1915638,0,80,73),P('Kerem İnan','KL',21,72,80,0,1492648,0,78,68),P('Bülent Korkmaz','DEF',32,80,83,0,2414003,0,86,76),P('Capone','DEF',29,78,80,0,2070926,0,78,62),P('Emre Aşık','DEF',27,76,79,0,2205458,0,79,68),P('Vedat İnceefe','DEF',27,74,76,0,2034104,0,77,67),P('Tezcan Alper','DEF',21,67,70,0,776200,0,67,55),P('Savas Koç','DEF',23,63,66,0,747262,0,64,53),P('Hakan Ünsal','OS',28,79,82,0,2929132,0,85,75),P('Sergen Yalçın','OS',28,78,83,0,1155063,0,81,70),P('Pavel Horváth','OS',26,78,80,5400,3509262,0,79,62),P('Suat Kaya','OS',33,78,79,0,1381849,0,81,70),P('Ayhan Akman','OS',24,77,79,0,4104342,0,80,69),P('Ergün Penbe','OS',29,77,78,0,3143577,0,83,74),P('Ümit Karan','FV',24,79,84,0,6043201,0,82,71),P('Arif Erdem','FV',29,79,83,20000,4243108,0,85,75),P('Serkan Aykut','FV',26,78,79,0,4686038,0,81,70),P('Mbo Mpenza','FV',24,77,77,9800,4580253,0,80,66)
        ]
      },
      {
        id: 'TUR_FB', short: 'FB', name: 'Fenerbahçe', stadium: 'Şükrü Saracoğlu',
        reputation: 80, budget: 15, kit1: ['#facc15', '#1e3a8a'], kit2: ['#ffffff', '#1e3a8a'], pattern: 'stripe',
        players: [
          P('Rüştü Reçber','KL',28,82,86,0,3815631,0,87,77),P('Oğuz Dağlaroğlu','KL',21,72,75,0,1108229,0,72,59),P('Mustafa Doğan','DEF',25,78,82,0,2897103,0,81,70),P('Zoran Mirković','DEF',29,78,79,0,2280919,0,84,75),P('Uche','DEF',33,78,82,0,1221789,0,84,75),P('Mert Meriç','DEF',34,76,76,0,568206,0,76,61),P('Serkan Özsoy','DEF',22,74,75,0,1521570,0,74,60),P('Yildirim Erman','DEF',18,61,66,0,392802,0,62,52),P('Ümit Özat','OS',24,78,82,0,4029850,0,84,75),P('Nikola Lazetic','OS',23,78,80,0,4529833,0,81,70),P('Ogün Temizkanoğlu','OS',31,78,80,0,2431210,0,84,75),P('Abdullah Ercan','OS',29,78,82,0,3193889,0,84,75),P('Yusuf Şimşek','OS',25,77,80,0,3366371,0,77,62),P('Hakan Bayraktar','OS',24,77,82,0,3245705,0,80,69),P('Haim Revivo','FV',29,83,89,10000,5881679,0,85,80),P('Milan Rapaić','FV',27,83,86,0,4190217,0,80,72),P('Oktay Derelioğlu','FV',25,78,82,0,4692427,0,84,74),P('Kennet Andersson','FV',33,78,83,0,1680855,0,84,75)
        ]
      },
      {
        id: 'TUR_BJK', short: 'BJK', name: 'Beşiktaş', stadium: 'BJK İnönü',
        reputation: 79, budget: 12, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Peter Kjær','KL',35,79,80,0,1525038,0,79,74),P('Fevzi Tuncay','KL',23,78,84,9000,2765340,0,81,70),P('Sead Halilagic','DEF',29,79,82,0,1757702,0,79,63),P('Dmitry Khlestov','DEF',30,78,79,0,2050415,0,84,66),P('Ronaldo','DEF',27,77,78,0,1856099,0,77,64),P('Erman Güraçar','DEF',26,77,80,6500,2141504,0,77,62),P('Tamer Tuna','DEF',24,75,80,0,2211982,0,78,67),P('Ali Eren Beşerler','DEF',25,74,76,0,1872775,0,77,67),P('Tayfur Havutçu','OS',31,80,83,0,2966192,0,86,76),P('Zoubaier Baya','OS',30,78,82,0,3009517,0,78,67),P('İbrahim Üzülmez','OS',27,78,83,16000,2316751,0,78,62),P('Tümer Metin','OS',26,77,82,0,3665923,0,77,62),P('Ümit Bozkurt','OS',25,77,79,0,1925948,0,77,62),P('Yasin Sülün','OS',23,76,82,0,2681972,0,76,61),P('Nihat Kahveci','FV',21,79,84,0,5687974,0,85,75),P('İlhan Mansız','FV',25,78,82,0,3948998,0,77,63),P('Arild Stavrum','FV',29,77,78,12000,3951049,0,78,77),P('Ahmet Dursun','FV',23,76,80,0,4704996,0,79,68)
        ]
      },
      {
        id: 'TUR_TS', short: 'TS', name: 'Trabzonspor', stadium: 'Hüseyin Avni Aker',
        reputation: 73, budget: 6, kit1: ['#7f1d1d', '#38bdf8'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'stripe',
        players: [
          P('Metin Aktaş','KL',23,75,77,0,1837019,0,78,67),P('Murat Yiğiter','KL',30,69,72,0,1180207,0,70,57),P('Santiago Roberto Salazar','DEF',26,76,77,0,2076567,0,78,68),P('Güngör Öztürk','DEF',23,76,80,0,1794730,0,76,61),P('Osman Özköylü','DEF',29,76,79,0,1771312,0,79,68),P('Hasan Üçüncü','DEF',20,70,73,0,893466,0,71,58),P('Cem Beceren','DEF',24,69,69,0,1268192,0,70,57),P('Baser Tansel','DEF',23,60,66,0,448830,0,60,51),P('Gökdeniz Karadeniz','OS',21,79,83,0,3229659,0,85,73),P('Erhan Namlı','OS',26,77,80,0,2419130,0,77,62),P('Erman Özgür','OS',24,76,79,0,2818259,0,76,61),P('Hans Somers','OS',23,75,80,0,2467754,0,75,62),P('Aurelio','OS',23,74,76,0,1773375,0,74,60),P('Jarko Serafimovski','OS',30,74,79,0,3160859,0,79,71),P('Hami Mandıralı','FV',33,78,79,0,1496169,0,81,70),P('Zafer Demiray','FV',24,76,79,0,3256178,0,76,61),P('Da Silva','FV',25,75,76,0,2673835,0,75,60),P('Güven Macit','FV',20,73,75,0,2124458,0,74,59)
        ]
      },
      {
        id: 'TUR_ANK', short: 'ANK', name: 'MKE Ankaragücü', stadium: 'Ankara 19 Mayıs',
        reputation: 70, budget: 4.5, kit1: ['#facc15', '#1d4ed8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Roberto','KL',29,72,75,0,1184538,0,72,59),P('Özkan Karslı','KL',23,67,71,0,578479,0,67,55),P('Hakan Kutlu','DEF',29,74,77,0,1239592,0,74,60),P('Saglamtas Fatih','DEF',18,63,74,0,447996,0,64,53),P('Mehmet Türkmehmet','DEF',20,60,70,0,337237,0,61,51),P('Bakir Ali','DEF',17,58,65,0,215327,0,58,49),P('Ayazli Ugur','DEF',20,58,64,0,199972,0,57,49),P('Emre Güngör','DEF',16,58,70,0,226569,0,57,49),P('Yılmaz Özlem','OS',29,75,79,0,1733283,0,76,61),P('İsmet Taşdemir','OS',27,75,79,0,1573038,0,75,61),P('Niyazi Güney','OS',27,73,76,0,1334439,0,73,59),P('Ziya Şahin','OS',25,72,80,0,2041024,0,73,59),P('Domires Júnior','OS',25,71,74,0,1385105,0,71,37),P('Burak','OS',22,71,78,0,1528227,0,71,58),P('Ohene Kennedy','FV',28,77,82,0,2752501,0,77,62),P('Cafer Aydın','FV',29,76,77,0,2463899,0,79,68),P('Hakan Keleş','FV',29,74,78,0,2053561,0,75,60),P('Faruk Namdar','FV',27,74,78,0,2297957,0,74,60)
        ]
      },
      {
        id: 'TUR_DNZ', short: 'DNZ', name: 'Denizlispor', stadium: 'Denizli Atatürk',
        reputation: 69, budget: 4, kit1: ['#16a34a', '#111827'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Erkan Adnan','KL',33,77,78,0,1366177,0,80,69),P('Süleyman Küçük','KL',23,74,78,0,1038210,0,74,60),P('Abdelzaher El Saka','DEF',27,76,79,0,1734177,0,82,71),P('Sönmez Kemal','DEF',34,72,74,0,285806,0,73,59),P('Albayrak Dursun','DEF',28,71,72,0,1139161,0,72,57),P('Sert Mustafa','DEF',21,71,75,0,994775,0,72,57),P('İbrahim Çelik','DEF',21,67,71,0,717960,0,67,55),P('Hakan Çimen','DEF',27,66,72,0,773583,0,67,55),P('Ahmed Hassan','OS',26,76,80,0,2274311,0,82,71),P('Tolunay Kafkas','OS',33,74,76,0,747187,0,77,67),P('Ali Tandoğan','OS',23,74,76,0,1776801,0,74,60),P('Levent Kartop','OS',21,73,76,0,1557455,0,74,59),P('Boyraz Serdal','OS',25,72,74,0,932874,0,72,59),P('Beyazit Timuçin','OS',28,72,75,0,1789965,0,73,59),P('Coşkun Birdal','FV',27,76,80,0,2956182,0,76,61),P('Muzaffer Bilazer','FV',24,75,79,0,2591848,0,76,61),P('Fernand Coulibaly','FV',30,75,77,0,2237061,0,80,70),P('Veysel Cihan','FV',25,72,75,0,2055430,0,73,59)
        ]
      },
      {
        id: 'TUR_GAZ', short: 'GAZ', name: 'Gaziantepspor', stadium: 'Kamil Ocak',
        reputation: 70, budget: 5, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Ömer Çatkıç','KL',26,76,80,0,2733697,0,82,73),P('Gültang Hasan','KL',28,71,74,0,2025581,0,74,65),P('Mert Korkmaz','DEF',29,77,80,0,1776877,0,79,69),P('Ramazan Tunç','DEF',25,76,78,0,2463700,0,79,68),P('Köprülü Halit','DEF',23,74,76,0,1660524,0,74,60),P('Erik Yakhimovich','DEF',32,74,77,0,1455500,0,79,74),P('Mustafa Marangoz','DEF',21,63,70,0,446013,0,64,53),P('Dalyan Volkan','DEF',19,63,68,0,480461,0,64,53),P('Erhan Albayrak','OS',24,79,83,0,3292971,0,79,63),P('Batista','OS',26,77,80,0,2184765,0,77,62),P('Andrey Krivov','OS',24,75,75,0,1742849,0,75,61),P('Kemal Aslan','OS',19,75,77,0,2201932,0,80,72),P('Mehmet Polat','OS',23,75,79,0,2718820,0,80,72),P('Hossoy Engin','OS',27,74,77,0,1867249,0,74,60),P('Fatih Tekke','FV',23,78,78,0,4591176,0,81,70),P('Hasan Özer','FV',26,76,79,0,3807738,0,82,73),P('Mustafa Şahintürk','FV',22,75,77,0,2851129,0,75,61),P('Maxim Romaschenko','FV',25,74,78,0,2839527,0,80,73)
        ]
      },
      {
        id: 'TUR_GB', short: 'GB', name: 'Gençlerbirliği', stadium: 'Ankara 19 Mayıs',
        reputation: 69, budget: 4.5, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Patrick Nijs','KL',32,77,78,0,1511506,0,75,59),P('Hasan Sönmez','KL',24,66,69,0,606124,0,66,55),P('Tolga Doğantez','DEF',26,77,81,0,2577321,0,80,69),P('İsmail Güldüren','DEF',22,76,79,0,1935277,0,81,73),P('Beyhan Sümer','DEF',20,75,76,0,1423467,0,80,72),P('Ömer Topraktepe','DEF',20,71,72,0,752395,0,72,58),P('Ciminli Fatih','DEF',23,63,65,0,632851,0,64,53),P('Serdar Özbayraktar','DEF',19,60,64,0,289949,0,60,51),P('Thomas Zdebel','OS',28,78,79,0,2470015,0,79,64),P('Filip Daems','OS',22,74,80,0,1928062,0,74,68),P('Mustafa Gönden','OS',25,74,76,0,2093173,0,74,60),P('Nihat Baştürk','OS',27,74,76,0,1981395,0,74,60),P('Tatli Ferdi','OS',22,73,76,0,1677546,0,74,60),P('Engin Özdemir','OS',32,72,74,0,1143622,0,75,66),P('Marcel Mbayo','FV',23,75,80,0,4919728,0,79,71),P('Souleymane Youla','FV',19,75,79,0,3314169,0,74,64),P('Salgin Alper','FV',25,71,78,0,2406012,0,72,58),P('Gümüsdere Idris','FV',24,70,72,0,2602588,0,71,58)
        ]
      },
      {
        id: 'TUR_GOZ', short: 'GOZ', name: 'Göztepe', stadium: 'İzmir Atatürk',
        reputation: 64, budget: 3.2, kit1: ['#facc15', '#dc2626'], kit2: ['#ffffff', '#dc2626'], pattern: 'half',
        players: [
          P('Radosław Majdan','KL',29,79,84,0,509835,0,78,72),P('Bülent Ataman','KL',27,76,76,0,1650674,0,76,61),P('Göksel Akıncı','DEF',24,73,76,0,1595944,0,73,59),P('Güsar Emre','DEF',23,72,75,0,1141607,0,72,59),P('Cumhur','DEF',26,72,75,0,942459,0,73,59),P('Arayici Kenan','DEF',29,71,74,0,948773,0,72,58),P('Servet Çetin','DEF',20,68,75,0,676793,0,69,56),P('Dogru Emre','DEF',21,64,70,0,543202,0,65,55),P('Önür Mehmet','OS',23,76,82,0,2080044,0,76,61),P('Cem Baki','OS',23,73,75,0,1701962,0,73,59),P('Yungul Tayfun','OS',28,72,76,0,1427765,0,72,59),P('Metin Diyadin','OS',33,72,74,0,760363,0,73,59),P('Uysal Zafer','OS',25,71,75,0,1427515,0,72,58),P('Miroslaw Barcik','OS',23,71,73,0,1794742,0,72,58),P('Zafer Biryol','FV',25,75,78,0,2418758,0,75,60),P('Aksoy Ilkan','FV',27,74,76,0,2109642,0,74,60),P('Inal Ümit','FV',31,74,76,0,1231644,0,74,60),P('Ersen Martin','FV',22,74,75,0,1991178,0,74,60)
        ]
      },
      {
        id: 'TUR_IST', short: 'IST', name: 'İstanbulspor', stadium: 'Güngören Belediye',
        reputation: 67, budget: 4, kit1: ['#facc15', '#111827'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Zdravko Zdravkov','KL',30,78,80,0,2232020,0,84,74),P('Haluk Güngör','KL',31,74,74,0,1240720,0,74,60),P('Saffet Akbaş','DEF',32,75,78,0,1177265,0,78,67),P('Bekir Gür','DEF',29,72,75,0,863610,0,73,59),P('Niyazi Hüseyinoğlu','DEF',24,69,72,0,908726,0,70,57),P('Akpolat Kadir','DEF',20,64,69,0,450424,0,65,54),P('Ivailo Petkov','OS',25,76,78,0,1904919,0,76,61),P('Yagcioglu Ilker','OS',35,75,75,0,378508,0,78,67),P('Murat Erdoğan','OS',24,73,76,0,1878807,0,74,59),P('Zeki Önatlı','OS',32,72,73,0,796702,0,72,59),P('Güven Kocabal','OS',22,72,76,0,1303221,0,73,59),P('Fuat Buruk','OS',36,72,74,0,125485,0,73,59),P('Mehmet Yozgatlı','FV',22,76,76,0,3287982,0,82,73),P('Mithat Yavaş','FV',26,75,78,0,2325792,0,75,60),P('Alban Bushaj','FV',27,74,77,0,2136492,0,74,60),P('Bülent Üçüncü','FV',26,69,71,0,1726509,0,70,57),P('Alioum Saidou','OS',23,72,75,0,1580398,0,73,59),P('Selçuk Şahin','OS',20,70,74,0,1063644,0,71,58)
        ]
      },
      {
        id: 'TUR_BUR', short: 'BUR', name: 'Bursaspor', stadium: 'Bursa Atatürk',
        reputation: 67, budget: 3.8, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Şenol Karagöl','KL',27,74,74,0,1575530,0,74,60),P('Serdar Kulbilge','KL',21,62,71,0,403033,0,62,53),P('Erkan Özbey','DEF',23,74,76,0,1558299,0,75,60),P('Akpancar Ali','DEF',18,59,62,0,214055,0,59,50),P('John Moshoeu','OS',32,76,78,0,2098564,0,82,71),P('Yesil Sinan','OS',29,72,76,0,1751872,0,75,66),P('Kiliç Ömer','OS',29,71,74,0,1422211,0,74,65),P('Serkan Damla','OS',27,71,76,0,1369820,0,72,59),P('Hakan Demir','OS',25,69,73,0,1588116,0,70,57),P('Ilgin Adnan','OS',27,68,72,0,910063,0,68,56),P('Okan Yılmaz','FV',23,78,83,0,2763920,0,78,62),P('Murat Sözkesen','FV',26,77,82,0,2941839,0,77,62),P('Ender Alkan','FV',24,77,79,0,2862683,0,77,62),P('Fatih Şen','FV',21,75,78,0,2923518,0,81,72),P('Tayfun Seven','FV',21,73,75,0,2758264,0,78,70),P('Mustafa Er','FV',21,72,72,0,2044800,0,73,59),P('Murat Hacıoğlu','FV',22,71,73,0,2296926,0,72,66),P('Kocaadam Fatih','OS',24,67,71,0,916649,0,68,56)
        ]
      },
      {
        id: 'TUR_KOC', short: 'KOC', name: 'Kocaelispor', stadium: 'İsmetpaşa',
        reputation: 67, budget: 3.8, kit1: ['#16a34a', '#111827'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Ahmet Şahin','KL',23,74,78,0,1113166,0,74,60),P('Metin Mert','KL',36,72,72,0,706157,0,73,59),P('Orhan Ak','DEF',21,75,79,0,1545982,0,80,72),P('Milan Timko','DEF',28,75,76,0,1645583,0,81,72),P('Predrag Pažin','DEF',28,71,76,0,1028020,0,72,58),P('Faruk Sarman','DEF',29,71,74,0,1049473,0,72,58),P('Erdil Cihan','DEF',21,61,66,0,314307,0,61,52),P('Aleksandar Aleksandrov','OS',26,76,78,0,2932017,0,81,73),P('Hasan Yiğit','OS',26,76,78,0,1869831,0,76,61),P('Nuri Çolak','OS',25,75,76,0,1992056,0,78,67),P('Ahmet Arslaner','OS',30,74,75,0,1261972,0,74,60),P('Cem','OS',22,74,76,0,2026808,0,74,60),P('Cihan Haspolatlı','OS',21,72,77,0,2100817,0,78,70),P('Kaan Dobra','FV',29,76,78,0,2489336,0,76,61),P('Kwame Ayew','FV',27,76,79,6000,1406483,0,79,67),P('Serdar Topraktepe','FV',24,74,79,0,2970179,0,77,67),P('Zdravko Lazarov','FV',25,74,77,0,2477033,0,77,67),P('Özden Telat','FV',30,73,75,0,1728699,0,73,59)
        ]
      },
      {
        id: 'TUR_DIY', short: 'DIY', name: 'Diyarbakırspor', stadium: 'Diyarbakır Atatürk',
        reputation: 63, budget: 3, kit1: ['#dc2626', '#16a34a'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Yildirim Bahattin','KL',31,73,76,0,1207115,0,73,59),P('Cenk Tekelioğlu','KL',27,69,72,0,912273,0,69,57),P('Zafer Rahim','DEF',30,77,79,0,1385531,0,80,69),P('Murat Duman','DEF',27,74,76,0,1052700,0,75,60),P('Birol Demirhan','DEF',30,73,75,0,1178716,0,74,59),P('Hoshan Serdar','DEF',27,72,75,0,902701,0,72,59),P('Canik Aykut','DEF',33,71,71,0,397706,0,71,58),P('Ömer Erdoğan','DEF',24,69,72,0,945001,0,69,57),P('Dariusz Dźwigała','OS',32,77,78,0,311809,0,77,55),P('Murat Alaçayır','OS',27,76,77,0,1618062,0,76,61),P('Kolgu Deniz','OS',27,75,77,0,1528959,0,75,61),P('Mohammed Youssef','OS',30,75,78,0,1932737,0,78,68),P('Kartal Alpaslan','OS',24,73,73,0,1223107,0,73,59),P('Ergin Yücetaş','OS',22,69,72,0,1063797,0,70,57),P('Fazlı Ulusal','FV',27,77,79,0,2231001,0,77,62),P('André Kona','FV',31,77,78,0,2384022,0,83,71),P('Alp Küçükvardar','FV',24,75,78,0,2448503,0,75,61),P('Hasan Çelik','FV',33,72,74,0,696196,0,75,66)
        ]
      },
      {
        id: 'TUR_MAL', short: 'MAL', name: 'Malatyaspor', stadium: 'Malatya İnönü',
        reputation: 64, budget: 3.2, kit1: ['#dc2626', '#facc15'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Petar Miloševski','KL',27,75,78,0,1849318,0,80,72),P('Hakan Polat','KL',32,72,72,0,708704,0,72,59),P('Ömer Gündostu','DEF',25,74,76,0,854506,0,74,60),P('Mehmet Ipek','DEF',25,74,77,0,1061747,0,74,60),P('Çay Metin','DEF',24,73,75,0,977632,0,73,59),P('Sirin Ayhan','DEF',29,71,74,0,667871,0,71,58),P('Selçuk Tuncay','DEF',21,70,73,0,497441,0,70,57),P('Bican Fuat','DEF',20,63,66,0,273182,0,64,53),P('Demirci Abdülkadir','OS',28,75,78,0,1027160,0,75,60),P('Sasa Kovacevic','OS',28,75,76,0,1629504,0,78,67),P('Özgür Nesim','OS',28,75,78,0,1304941,0,79,57),P('Gündogdu Levent','OS',25,73,75,0,1676887,0,74,59),P('Palanci Hayati','OS',33,72,72,0,613124,0,72,59),P('Erhan Koç','OS',29,72,74,0,1073224,0,72,59),P('Alexander Löbe','FV',28,74,76,0,1515161,0,74,60),P('Ulusoy Fazli','FV',26,72,75,0,1608392,0,73,59),P('Küçük Hüseyin','FV',26,68,73,0,980095,0,69,56),P('Dege Resul','OS',25,72,75,0,999683,0,73,59)
        ]
      },
      {
        id: 'TUR_SAM', short: 'SAM', name: 'Samsunspor', stadium: 'Samsun 19 Mayıs',
        reputation: 66, budget: 3.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Alioum Boukar','KL',29,75,77,0,2165346,0,81,72),P('Göksel Gencer','KL',27,74,76,0,1726430,0,74,60),P('Ercan Koloğlu','DEF',32,76,76,0,1280194,0,79,68),P('Serkan Karababa','DEF',25,73,75,0,1435390,0,74,59),P('Kenan Yelek','DEF',25,72,75,0,1362710,0,72,59),P('Hosgör Mustafa','DEF',22,67,72,2000,685490,0,67,55),P('Uzun Yusuf','DEF',21,62,67,0,521323,0,62,52),P('Imdat Arslan','OS',31,75,76,0,1099654,0,75,60),P('Vural Korkmaz','OS',29,75,78,0,1763217,0,78,67),P('Musa Aydın','OS',20,75,82,0,1781826,0,75,60),P('Celil Sağır','OS',27,75,77,6500,2234469,0,78,68),P('Stephen Baidoo','OS',24,75,78,0,1768033,0,76,61),P('Serkan Dökme','OS',23,74,77,0,1880392,0,74,60),P('Ertuğrul Sağlam','FV',31,76,78,0,2106062,0,79,68),P('Mehmet Yılmaz','FV',22,74,78,0,1366988,0,74,54),P('Bastan Furkan','FV',18,71,71,0,1571394,0,72,58),P('Ersin Demir','FV',24,70,74,0,1914461,0,71,58),P('Mehmet Nas','OS',21,74,78,0,1812530,0,79,71)
        ]
      },
      {
        id: 'TUR_RIZ', short: 'RIZ', name: 'Çaykur Rizespor', stadium: 'Rize Atatürk',
        reputation: 62, budget: 2.8, kit1: ['#16a34a', '#1d4ed8'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Souleymanou Hamidou','KL',27,72,75,0,1223988,0,73,59),P('Kopuz Kiliçarslan','KL',24,70,72,0,777492,0,71,58),P('Kürşat Duymuş','DEF',22,76,80,0,1585763,0,82,71),P('Oumar Dieng','DEF',28,72,75,0,800080,0,72,59),P('Meida','DEF',20,71,75,0,834335,0,72,58),P('Koray','DEF',23,70,72,0,1127108,0,75,68),P('Haydar Özdemir','DEF',23,68,70,0,773007,0,69,56),P('Asil Recep','DEF',25,67,69,0,690349,0,67,55),P('Kazım Nas','OS',30,75,77,0,1188431,0,76,61),P('Ünal Alpuğan','OS',27,75,79,0,1505131,0,75,61),P('Devran Ayhan','OS',23,75,78,0,1512249,0,75,60),P('Keita Amadou','OS',24,75,77,0,1672764,0,76,61),P('Sezer Mutlu','OS',27,71,71,0,1446732,0,72,58),P('Serkan Özdemir','OS',25,69,71,0,1138200,0,70,57),P('Kazmaz Ümit','FV',24,78,82,0,2900850,0,78,62),P('Emmanuel Tetteh','FV',26,74,80,0,2608898,0,77,67),P('Okan Öztürk','FV',23,72,75,0,1632812,0,72,59),P('Şener Aşkaroğlu','FV',21,66,71,0,1141970,0,67,55)
        ]
      },
      {
        id: 'TUR_ANT', short: 'ANT', name: 'Antalyaspor', stadium: 'Antalya Atatürk',
        reputation: 62, budget: 2.8, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Adnan Karahan','KL',36,72,72,0,714567,0,73,59),P('Uçan Zeki','KL',22,63,67,0,356701,0,64,53),P('Kanburoglu Nuri','DEF',34,77,78,0,563135,0,77,62),P('Yildirim Ibrahim','DEF',22,67,70,8000,897113,0,67,56),P('Karaca Faruk','DEF',20,65,67,0,655481,0,66,55),P('Yilmaz Özkan','DEF',20,64,69,0,441401,0,65,54),P('Soy Fatih','DEF',21,61,66,0,498354,0,62,52),P('Degirmenci Osman','DEF',20,60,64,0,346005,0,60,51),P('Maurizio Gaudino','OS',34,77,85,0,934259,0,77,72),P('Gocho Guintchev','OS',32,76,77,5000,1361085,0,79,69),P('Burhan Saatcioğlu','OS',28,75,77,0,1853541,0,75,60),P('Hüseyin Çimşir','OS',22,75,78,0,1843031,0,80,72),P('Özalp Ramazan','OS',26,74,77,0,1347255,0,74,60),P('Şenol Yavaş','OS',28,74,76,0,834234,0,65,37),P('Selahattin Kınalı','FV',23,75,78,0,3967397,0,78,62),P('Birlik Attila','FV',23,74,79,5000,2782977,0,75,60),P('Yalçinkaya Mustafa','FV',19,69,73,0,1114042,0,69,57),P('Alexander Blessin','FV',28,66,74,0,1285233,0,64,39)
        ]
      },
      {
        id: 'TUR_YOZ', short: 'YOZ', name: 'Yimpaş Yozgatspor', stadium: 'Yozgat Bozok',
        reputation: 59, budget: 2.4, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'half',
        players: [
          P('Gökhan Tokgöz','KL',22,74,74,0,871270,0,79,71),P('Saliou Diallo','KL',24,73,75,0,534624,0,74,59),P('Cihat Arslan','DEF',31,77,78,0,950160,0,77,62),P('Selim Özer','DEF',32,75,77,0,775694,0,78,67),P('Karakayis Hüseyin','DEF',26,72,74,0,791213,0,73,59),P('Gökmen Barış','DEF',27,71,73,0,1013881,0,72,58),P('Alarçin Mehmet','DEF',28,66,69,0,465880,0,66,55),P('Özden Bayram','DEF',19,63,67,0,329927,0,64,53),P('İlyas Kahraman','OS',25,75,78,0,1363974,0,75,61),P('Sancarbarlaz Atakan','OS',28,74,76,0,1617342,0,74,60),P('Özer Mustafa','OS',31,73,75,0,852515,0,73,59),P('Cengizhan Hınçal','OS',27,72,75,0,1280800,0,73,59),P('Simsek Mehmet','OS',32,72,74,0,977352,0,73,59),P('İlker Dalçiçek','OS',24,71,74,0,1163491,0,71,58),P('Yaw Preko','FV',26,77,79,0,2153380,0,80,69),P('Mustafa Kocabey','FV',26,75,78,0,1941879,0,76,61),P('Müderrisoglu Ismail','FV',28,73,76,0,1568172,0,74,59),P('Cem Karaca','FV',25,68,73,0,1068958,0,69,56)
        ]
      }
    ]
  });
})(window.FGM);

