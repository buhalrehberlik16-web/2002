(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

  FGM.Registry.registerLeague({
    id: 'TUR_2', countryId: 'TUR', tier: 2,
    name: { tr: 'Türkiye 2. Lig A Kategorisi', en: 'Turkish 2. Lig Category A' },
    reputation: 61, promotionCount: 3, relegationCount: 3,
    clubs: [
      {
        id: 'TUR_ALT', short: 'ALT', name: 'Altay', stadium: 'Alsancak',
        reputation: 63, budget: 2.5, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Ramazan Kurşunlu','KL',20,64), P('Altay Dağdelen','KL',29,61), P('İbrahim Yavuz','DEF',19,62),
          P('Toprak Kırtoğlu','DEF',27,63), P('Haydar Özdemir','DEF',26,61), P('Murat Karakoç','DEF',22,63),
          P('Kenan Aslanoğlu','OS',19,61), P('Bülent Bölükbaşı','OS',25,65), P('Yakup Sertkaya','OS',22,63),
          P('Fatih Egedik','OS',19,60), P('Mehmet Zengin','OS',24,61), P('İlhan Şahin','FV',21,63),
          P('Sinan Kaloğlu','FV',20,65), P('Necati Ateş','FV',21,67), P('Murat Hacıoğlu','FV',22,64),
          P('Ahmet Çağıran','DEF',24,60), P('Çağdaş Atan','DEF',21,63)
        ]
      },
      {
        id: 'TUR_ELA', short: 'ELA', name: 'Elazığspor', stadium: 'Elazığ Atatürk',
        reputation: 62, budget: 2.4, kit1: ['#7f1d1d', '#ffffff'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Richard Kingston','KL',23,66), P('Orkun Uşak','KL',20,61), P('Cem Beceren','DEF',26,63),
          P('Kürşat Duymuş','DEF',22,64), P('Sedat Yeşilkaya','DEF',21,62), P('Hüseyin Yoğurtçu','DEF',18,59),
          P('Ümit Hatipoğlu','OS',28,64), P('Erhan Namlı','OS',27,65), P('Mehmet Altıparmak','OS',32,63),
          P('Mert Meriç','OS',25,61), P('Çetin Güner','OS',24,63), P('Eren Aydın','DEF',19,60),
          P('Lubomír Meszároš','FV',22,67), P('Murat Gürkan Zora','FV',23,61), P('Hakan Saral','FV',25,62),
          P('İbrahim Parlayan','FV',26,61), P('Ferhat Odabaşı','KL',18,57)
        ]
      },
      {
        id: 'TUR_ADA', short: 'ADA', name: 'Adanaspor', stadium: 'Adana 5 Ocak',
        reputation: 63, budget: 2.6, kit1: ['#ea580c', '#ffffff'], kit2: ['#ffffff', '#ea580c'], pattern: 'stripe',
        players: [
          P('Atilla Koca','KL',21,64), P('Murat Şahin','KL',25,63), P('Ercan Ünal','DEF',24,62),
          P('Timur Yanyalı','DEF',26,63), P('Gökmen Barış','DEF',26,62), P('Hayati Köse','DEF',28,61),
          P('Volkan Kürşat Bekiroğlu','OS',23,65), P('Altan Aksoy','OS',25,67), P('Ali Asım Balkaya','OS',26,62),
          P('Murat Özatak','OS',25,61), P('Evren Nuri Turhan','OS',27,63), P('Cenk İşler','FV',27,68),
          P('Cafer Aydın','FV',29,66), P('Ali Öztürk','FV',24,62), P('Svetoslav Petrov','OS',23,63),
          P('Güven Varol','OS',20,60), P('Mehmet Kakil','DEF',25,60)
        ]
      },
      {
        id: 'TUR_SEB', short: 'SEB', name: 'Akçaabat Sebatspor', stadium: 'Akçaabat Fatih',
        reputation: 59, budget: 1.8, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Metin Aktaş','KL',24,64), P('Bayram Olgun','KL',20,57), P('Hamza Gezmiş','DEF',22,62),
          P('Hakan Çimen','DEF',28,61), P('Abdullah Çoban','DEF',25,60), P('Tuncay Maldan','DEF',26,60),
          P('Selahattin Kınalı','OS',23,63), P('Erman Özgür','OS',24,65), P('Semavi Uzun','OS',24,60),
          P('Yusuf Şimşek','OS',26,63), P('İsmet Taşdemir','OS',27,61), P('Orhan Kaynak','FV',31,66),
          P('Oktay Derelioğlu','FV',25,65), P('Tunç Kip','FV',24,60), P('Ali Bayraktar','FV',23,59),
          P('Kadir Arı','DEF',24,58)
        ]
      },
      {
        id: 'TUR_KON', short: 'KON', name: 'Konyaspor', stadium: 'Konya Atatürk',
        reputation: 61, budget: 2.3, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Özden Öngün','KL',23,64), P('Recep Öztürk','KL',24,60), P('Cengiz Alp','DEF',32,62),
          P('Ömer Gündostu','DEF',27,61), P('Yasin Çelik','DEF',26,61), P('Murat Duman','DEF',27,61),
          P('Alper Akıcı','OS',24,63), P('Zafer Demir','OS',24,62), P('Muhammet Akagündüz','FV',23,63),
          P('Tayfun Türkmen','OS',23,62), P('Birol Aksancak','FV',22,62), P('Murat Bölükbaşı','FV',27,63),
          P('Cem Karaca','OS',25,62), P('Erkan Çakır','OS',26,60), P('Adem Akın','FV',24,61),
          P('Sedat Ağçay','OS',19,60), P('Haydar Özdemir','DEF',26,60)
        ]
      },
      {
        id: 'TUR_BBA', short: 'ANK', name: 'BB Ankaraspor', stadium: 'Aktepe',
        reputation: 60, budget: 2.5, kit1: ['#38bdf8', '#ffffff'], kit2: ['#1e3a8a', '#ffffff'], pattern: 'plain',
        players: [
          P('Hakan Arıkan','KL',19,61), P('Şenol Karagöl','KL',27,61), P('Özgür Bayer','DEF',22,63),
          P('Faruk Sarman','DEF',27,63), P('Radoslav Batak','DEF',24,63), P('Hamza Hamzaoğlu','OS',31,64),
          P('Vedat Vatansever','OS',31,62), P('İhsan Burak Özsaraç','DEF',22,61), P('Tamer Coşkun','OS',26,61),
          P('Hüseyin Kartal','FV',19,61), P('Mustafa Özkan','FV',26,65), P('Alp Küçükvardar','FV',25,63),
          P('Gökmen Yıldıran','KL',24,59), P('Mehmet Yılmaz','FV',22,63), P('Saffet Akyüz','FV',31,63),
          P('İlker Dalçiçek','OS',25,60)
        ]
      },
      {
        id: 'TUR_IBB', short: 'IBB', name: 'İstanbul BB', stadium: 'Çetin Emeç',
        reputation: 59, budget: 2.1, kit1: ['#ea580c', '#1e3a8a'], kit2: ['#ffffff', '#ea580c'], pattern: 'half',
        players: [
          P('Haluk Güngör','KL',31,63), P('Hasagić','KL',21,62), P('Mert Korkmaz','DEF',30,63),
          P('Metin Depe','DEF',20,60), P('Efe İnanç','OS',21,60), P('Ekrem Ekşioğlu','DEF',23,61),
          P('Fuat Nihat','OS',24,61), P('Zeki Önatlı','OS',32,62), P('Mustafa Şahintürk','OS',26,62),
          P('Bülent Üçüncü','OS',26,62), P('Yunus Altun','FV',24,64), P('İlhan Şahin','FV',21,62),
          P('Fazlı Ulusal','FV',27,63), P('Gökhan Kök','DEF',20,59), P('Serkan Özdemir','FV',25,61),
          P('Turan Bilge','DEF',25,59)
        ]
      },
      {
        id: 'TUR_KAY', short: 'KAY', name: 'Kayserispor', stadium: 'Kayseri Atatürk',
        reputation: 60, budget: 2.2, kit1: ['#facc15', '#dc2626'], kit2: ['#ffffff', '#dc2626'], pattern: 'half',
        players: [
          P('Metin Mert','KL',36,64), P('Vedat Kapurtu','KL',23,60), P('Ramazan Tunç','DEF',26,63),
          P('Aydın Tuna','DEF',25,60), P('Bülent Bölükbaşı','OS',25,64), P('Hakkı Daş','OS',24,60),
          P('İlhan Özbay','OS',18,61), P('Müslim Can','DEF',26,61), P('Kemal Dulda','DEF',25,60),
          P('Yunus Altun','FV',24,65), P('Serkan Aykut','FV',26,66), P('Mustafa Kocabey','FV',26,63),
          P('Mehmet Topuz','OS',17,60), P('Ragıp Başdağ','OS',23,61), P('Gökhan Ünal','FV',19,61),
          P('Levent Kartop','OS',21,61)
        ]
      },
      {
        id: 'TUR_SIV', short: 'SIV', name: 'Sivasspor', stadium: 'Sivas 4 Eylül',
        reputation: 59, budget: 1.9, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Akın Vardar','KL',23,62), P('Volkan Ünlü','KL',18,58), P('Hayrettin Yerlikaya','DEF',19,62),
          P('Murat Sözgelmez','DEF',16,58), P('Hakkı Hocaoğlu','OS',26,62), P('Muhammet Ali Kurtuluş','OS',27,64),
          P('Gökhan Bozkaya','OS',20,61), P('Cem Baki','OS',26,61), P('Adnan Güngör','OS',21,61),
          P('Mehmet Yıldız','FV',19,63), P('Ertuğrul Arslan','OS',21,60), P('Hasan Özer','FV',26,64),
          P('İlhan Ummak','DEF',22,60), P('İsmail Güldüren','DEF',22,62), P('Serdar Topraktepe','OS',25,63),
          P('Uğur Kavuk','DEF',21,60)
        ]
      },
      {
        id: 'TUR_SAK', short: 'SAK', name: 'Sakaryaspor', stadium: 'Sakarya Atatürk',
        reputation: 61, budget: 2.1, kit1: ['#16a34a', '#111827'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Şenol Karagöl','KL',27,62), P('Recep Biler','KL',20,60), P('Mahmut Hanefi Erdoğdu','DEF',18,62),
          P('Aytaç Ak','DEF',16,59), P('Fatih Sezer','DEF',25,61), P('İbrahim Yavuz','DEF',19,61),
          P('Tuncay Şanlı','FV',19,68), P('Burak Akdiş','FV',24,65), P('Murat Bölükbaşı','FV',27,63),
          P('Yusuf Tokaç','OS',27,62), P('Ragıp Başdağ','OS',23,62), P('Mesut Ünal','OS',28,61),
          P('Cemil Kanal','OS',24,60), P('Abdülkadir Şakşak','OS',23,60), P('Tarık Daşgün','OS',27,63),
          P('Engin Öztonga','DEF',23,62)
        ]
      },
      {
        id: 'TUR_ERZ', short: 'ERZ', name: 'Erzurumspor', stadium: 'Cemal Gürsel',
        reputation: 60, budget: 1.9, kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Altay Dağdelen','KL',29,63), P('Bora Körk','KL',21,59), P('Muzaffer Bilazer','DEF',24,62),
          P('Emrah Eren','DEF',22,62), P('Saffet Akbaş','DEF',33,63), P('Cüneyt Tiryaki','DEF',27,60),
          P('Zafer Demiray','OS',24,64), P('Kürşat Duymuş','DEF',22,62), P('Alparslan Tice','OS',24,61),
          P('Soner Boz','OS',31,62), P('Mutlu Dervişoğlu','OS',24,60), P('Coşkun Birdal','FV',27,64),
          P('Sertan Eser','FV',27,64), P('İbrahim Ülüm','FV',18,59), P('Ergin Yücetaş','OS',27,61),
          P('Ali Şen Kandil','DEF',21,59)
        ]
      },
      {
        id: 'TUR_SIR', short: 'SIR', name: 'Siirtspor', stadium: 'Siirt Atatürk',
        reputation: 59, budget: 1.8, kit1: ['#facc15', '#1d4ed8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain',
        players: [
          P('Cenk Tekelioğlu','KL',28,63), P('Özkan Karslı','KL',23,59), P('Hamza Gezmiş','DEF',22,61),
          P('Gürol Azer','DEF',27,60), P('Bekir Gür','DEF',29,62), P('Niyazi Güney','OS',27,61),
          P('Ersen Martin','FV',22,65), P('Okan Öztürk','FV',23,65), P('Taner Gülleri','FV',25,64),
          P('Alp Küçükvardar','FV',25,63), P('Serkan Özdemir','FV',25,62), P('Şevki Koç','OS',24,60),
          P('Gökhan Sakar','OS',24,60), P('Turgay Bahadır','FV',17,58), P('Adem Dursun','DEF',21,61),
          P('Erhan Albayrak','OS',24,64)
        ]
      },
      {
        id: 'TUR_KAR', short: 'KRD', name: 'Karabükspor', stadium: 'Necmettin Şeyhoğlu',
        reputation: 58, budget: 1.7, kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Ahmet Şahin','KL',23,62), P('Şener Aşkaroğlu','KL',21,58), P('Erdoğan Yılmaz','DEF',25,61),
          P('Burhan Saatcioğlu','DEF',27,61), P('Nuri Kamburoğlu','DEF',33,61), P('Birol Demirhan','DEF',26,60),
          P('Hakan Keleş','OS',29,64), P('Şenol Yavaş','OS',28,60), P('Murat Alaçayır','OS',27,61),
          P('Celalettin Koçak','OS',23,62), P('Ufuk Talay','OS',25,62), P('Sedat Yeşilkaya','DEF',21,60),
          P('Atilla Birlik','FV',23,63), P('Uğur Yasan','FV',23,61), P('Yusuf Tokuş','FV',26,61),
          P('Mustafa Gürsel','OS',26,61)
        ]
      },
      {
        id: 'TUR_SEK', short: 'SEK', name: 'Şekerspor', stadium: 'Ostim',
        reputation: 57, budget: 1.6, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain',
        players: [
          P('Bora Körk','KL',21,60), P('Atilla Küçüktaka','KL',29,60), P('Çağdaş Atan','DEF',21,63),
          P('Savaş Kaya','DEF',24,59), P('Mehmet Aksu','DEF',21,60), P('Ziya Şahin','DEF',25,60),
          P('Sinan Tanış','OS',23,61), P('Kemal Yıldırım','OS',26,60), P('Devran Ayhan','OS',23,61),
          P('Kazım Nas','OS',28,60), P('Mithat Yavaş','OS',26,61), P('Fazlı Ulusal','FV',27,62),
          P('Bülent Karaman','FV',21,62), P('Serdar Samatyalı','FV',25,61), P('Ferdi Yanık','OS',20,59),
          P('Gökmen Barış','DEF',26,60)
        ]
      },
      {
        id: 'TUR_GUM', short: 'GUM', name: 'Gümüşhanespor', stadium: 'Yenişehir',
        reputation: 56, budget: 1.4, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Özkan Karslı','KL',23,60), P('Süleyman Küçük','KL',23,59), P('Muammer Sürmeli','DEF',28,60),
          P('Önder Deniz Kolgu','DEF',27,61), P('Murat Onur','DEF',23,58), P('Tayfun Özkan','DEF',27,60),
          P('Kamil Çakır','OS',28,59), P('Cüneyt Yis','OS',27,60), P('Hakan Şimşek','OS',24,60),
          P('Deniz Uygar','OS',26,59), P('Mehmet Gönülaçar','OS',29,60), P('İbrahim Parlayan','FV',26,62),
          P('Mustafa Kocabey','FV',26,63), P('Caner Altın','FV',18,59), P('Murat İnce','OS',24,58),
          P('Beyhan Sümer','DEF',27,59)
        ]
      },
      {
        id: 'TUR_IZM', short: 'IZM', name: 'İzmirspor', stadium: 'Alsancak',
        reputation: 58, budget: 1.6, kit1: ['#1e3a8a', '#ffffff'], kit2: ['#ffffff', '#1e3a8a'], pattern: 'plain',
        players: [
          P('Bülent Ataman','KL',27,64), P('Adnan Karahan','KL',31,61), P('Cumhur Bozacı','DEF',27,61),
          P('Sinan Demircioğlu','DEF',26,60), P('Remzi Acet','DEF',25,59), P('Tuncay Akgün','DEF',29,61),
          P('Göksel Akıncı','OS',25,62), P('Metin Diyadin','OS',33,62), P('Ünal Alpuğan','OS',27,62),
          P('Cem Karaca','OS',25,62), P('Güven Kocabal','OS',23,59), P('Zafer Biryol','FV',24,65),
          P('Bülent Uygun','FV',30,63), P('Saffet Sancaklı','FV',35,63), P('Ahmet Arslaner','OS',27,60),
          P('Ender Alkan','DEF',24,61)
        ]
      },
      {
        id: 'TUR_DAR', short: 'DAR', name: 'Ç. Dardanelspor', stadium: '18 Mart',
        reputation: 58, budget: 1.8, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Mehmet Bölükbaşı','KL',23,61), P('Fevzi Tuncay','KL',23,63), P('Tolga Seyhan','DEF',24,64),
          P('Gökhan Zan','DEF',19,63), P('Mehmet Topal','OS',15,57), P('Selçuk İnan','OS',16,58),
          P('Tamer Tuna','OS',25,64), P('Ünal Sarı','OS',26,61), P('Emre Toraman','DEF',22,61),
          P('Hakan Bayraktar','OS',25,63), P('Hasan Kabze','FV',19,62), P('Uğur Yasan','FV',23,61),
          P('Murat Sözkesen','FV',26,63), P('Mustafa Er','DEF',21,60), P('Tayfun Seven','OS',21,60),
          P('Sinan Kaloğlu','FV',20,63)
        ]
      },
      {
        id: 'TUR_ERC', short: 'ERC', name: 'K. Erciyesspor', stadium: 'Kayseri Atatürk',
        reputation: 57, budget: 1.5, kit1: ['#1d4ed8', '#111827'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Vedat Kapurtu','KL',23,60), P('Gökmen Yıldıran','KL',24,60), P('Ömer Erdoğan','DEF',24,63),
          P('Cihat Arslan','DEF',31,61), P('Selim Özer','DEF',32,60), P('Cengizhan Hınçal','DEF',27,60),
          P('İlyas Kahraman','OS',25,62), P('Bülent Baturman','OS',25,60), P('Mustafa Gönden','OS',25,61),
          P('Nihat Baştürk','OS',27,61), P('Kamil Çakır','OS',28,59), P('Saffet Akyüz','FV',31,63),
          P('Fazlı Ulusal','FV',27,62), P('Yusuf Tokuş','FV',26,60), P('Metin Aydın','DEF',25,59),
          P('Serdar Samatyalı','FV',25,61)
        ]
      },
      {
        id: 'TUR_AYD', short: 'AYD', name: 'Aydınspor', stadium: 'Adnan Menderes',
        reputation: 56, budget: 1.4, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Adnan Karahan','KL',31,62), P('Şener Aşkaroğlu','KL',21,58), P('Serkan Damla','DEF',28,61),
          P('Ümit Şahin','DEF',26,61), P('Hakan Çimen','DEF',28,60), P('Murat Onur','DEF',23,59),
          P('Cem Sinan Vergül','OS',22,60), P('Özgür Yıldırım','OS',22,61), P('Şevki Koç','OS',24,59),
          P('Murat Erdoğan','OS',25,63), P('Taner Demirbaş','FV',22,63), P('Coşkun Birdal','FV',27,63),
          P('Atilla Birlik','FV',23,62), P('Gökhan Kök','DEF',20,59), P('Fatih Şen','OS',22,59),
          P('Bülent Karaman','FV',21,61)
        ]
      },
      {
        id: 'TUR_HAT', short: 'HAT', name: 'Hatayspor', stadium: 'Antakya Atatürk',
        reputation: 56, budget: 1.4, kit1: ['#7f1d1d', '#ffffff'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain',
        players: [
          P('Süleyman Küçük','KL',23,60), P('Atilla Küçüktaka','KL',29,59), P('Mehmet Kakil','DEF',25,61),
          P('Ekrem Ekşioğlu','DEF',23,60), P('Birol Demirhan','DEF',26,60), P('Ramazan Tunç','DEF',26,61),
          P('Mithat Yavaş','OS',26,61), P('Selahattin Göksel','OS',26,59), P('Murat İnce','OS',24,59),
          P('Hakan Şimşek','OS',24,59), P('Mehmet Türkmehmet','OS',20,59), P('Yunus Altun','FV',24,62),
          P('Uğur Yasan','FV',23,60), P('Bülent Karaman','FV',21,60), P('Alp Küçükvardar','FV',25,61),
          P('Mustafa Er','DEF',21,59)
        ]
      }
    ]
  });
})(window.FGM);