(function (FGM) {
  const P = (name, pos, age, ovr) => ({ name, pos, age, ovr });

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
          P('Faryd Mondragón','KL',30,82), P('Kerem İnan','KL',21,67), P('Bülent Korkmaz','DEF',32,80),
          P('Emre Aşık','DEF',27,75), P('Vedat İnceefe','DEF',27,69), P('Capone','DEF',29,75),
          P('Gustavo Victoria','DEF',21,69), P('Hakan Ünsal','DEF',28,76), P('Ergün Penbe','OS',29,78),
          P('Suat Kaya','OS',34,76), P('Andrés Fleurquin','OS',26,75), P('João Batista','OS',26,73),
          P('Hasan Şaş','OS',25,83), P('Sergen Yalçın','OS',28,82), P('Bülent Akın','OS',23,69),
          P('Ayhan Akman','OS',24,74), P('Berkant Göktan','OS',20,72), P('Arif Erdem','FV',29,80),
          P('Ümit Karan','FV',24,80), P('Radu Niculescu','FV',26,70), P('Murat Sözkesen','FV',26,67)
        ]
      },
      {
        id: 'TUR_FB', short: 'FB', name: 'Fenerbahçe', stadium: 'Şükrü Saracoğlu',
        reputation: 80, budget: 15, kit1: ['#facc15', '#1e3a8a'], kit2: ['#ffffff', '#1e3a8a'], pattern: 'stripe',
        players: [
          P('Rüştü Reçber','KL',28,85), P('Oğuz Dağlaroğlu','KL',22,64), P('Recep Biler','KL',20,62),
          P('Ogün Temizkanoğlu','DEF',31,77), P('Mustafa Doğan','DEF',25,75), P('Zoran Mirković','DEF',29,76),
          P('Uche Okechukwu','DEF',33,74), P('Ümit Özat','DEF',24,76), P('Abdullah Ercan','DEF',29,75),
          P('Fatih Akyel','DEF',23,77), P('Samuel Johnson','OS',28,76), P('Haim Revivo','OS',29,83),
          P('Milan Rapaić','OS',28,80), P('Yusuf Şimşek','OS',26,75), P('Ceyhun Eriş','OS',24,74),
          P('Ali Güneş','OS',22,71), P('Hakan Bayraktar','OS',25,69), P('Simão','OS',21,67),
          P('Serhat Akın','FV',20,79), P('Kennet Andersson','FV',33,79), P('Oktay Derelioğlu','FV',25,74)
        ]
      },
      {
        id: 'TUR_BJK', short: 'BJK', name: 'Beşiktaş', stadium: 'BJK İnönü',
        reputation: 79, budget: 12, kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Thomas Myhre','KL',27,77), P('Fevzi Tuncay','KL',23,68), P('Mattias Asper','KL',27,72),
          P('Ronaldo Guiaro','DEF',27,78), P('Erman Güraçar','DEF',27,69), P('Ali Eren Beşerler','DEF',25,69),
          P('Ahmet Yıldırım','DEF',27,73), P('İbrahim Üzülmez','DEF',27,75), P('Dmitri Khlestov','DEF',30,71),
          P('Tayfur Havutçu','OS',31,77), P('Tamer Tuna','OS',25,71), P('Tümer Metin','OS',26,79),
          P('Zoubeir Baya','OS',30,76), P('Yasin Sülün','OS',23,68), P('Bayram Bektaş','OS',27,68),
          P('Nihat Kahveci','OS',21,79), P('İlhan Mansız','FV',26,83), P('Ahmet Dursun','FV',23,76),
          P('Arild Stavrum','FV',29,71), P('Sertan Eser','FV',27,68), P('Necati Ateş','FV',21,67)
        ]
      },
      {
        id: 'TUR_TS', short: 'TS', name: 'Trabzonspor', stadium: 'Hüseyin Avni Aker',
        reputation: 73, budget: 6, kit1: ['#7f1d1d', '#38bdf8'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'stripe',
        players: [
          P('Metin Aktaş','KL',24,69), P('Petar Miloševski','KL',27,71), P('Osman Özköylü','DEF',30,68),
          P('Erdinç Yavuz','DEF',22,67), P('Güngör Öztürk','DEF',24,65), P('Cem Beceren','DEF',26,64),
          P('Eduardo Suisso','DEF',26,66), P('Marco Aurélio','OS',23,76), P('Gökdeniz Karadeniz','OS',21,77),
          P('Hüseyin Çimşir','OS',22,69), P('Hans Somers','OS',23,69), P('Erman Özgür','OS',24,70),
          P('Zafer Demiray','OS',24,67), P('Hasan Üçüncü','OS',20,64), P('Hami Mandıralı','FV',33,75),
          P('Fatih Tekke','FV',23,75), P('Mehmet Yılmaz','FV',22,71), P('Alban Bushi','FV',28,69),
          P('Da Silva','FV',26,66)
        ]
      },
      {
        id: 'TUR_ANK', short: 'ANK', name: 'MKE Ankaragücü', stadium: 'Ankara 19 Mayıs',
        reputation: 70, budget: 4.5, kit1: ['#facc15', '#1d4ed8'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe',
        players: [
          P('Zafer Özgültekin','KL',26,73), P('Özkan Karslı','KL',23,61), P('Hakan Kutlu','DEF',29,67),
          P('Adem Dursun','DEF',21,66), P('Gökmen Barış','DEF',26,65), P('Stephen Baidoo','DEF',25,68),
          P('Burak Özsaraç','DEF',22,64), P('Yılmaz Özlem','OS',29,70), P('İsmet Taşdemir','OS',27,68),
          P('Hakan Keleş','OS',29,73), P('Özgür Yıldırım','OS',22,66), P('Faruk Namdar','OS',27,68),
          P('Niyazi Güney','OS',27,64), P('Tarık Daşgün','OS',27,66), P('Augustine Ahinful','FV',26,76),
          P('Kennedy Simiyu','FV',21,68), P('Cafer Aydın','FV',29,71), P('Ohene Kennedy','FV',28,69),
          P('Mehmet Türkmehmet','OS',20,61)
        ]
      },
      {
        id: 'TUR_DNZ', short: 'DNZ', name: 'Denizlispor', stadium: 'Denizli Atatürk',
        reputation: 69, budget: 4, kit1: ['#16a34a', '#111827'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Abdoulaye Soulama','KL',21,69), P('Süleyman Küçük','KL',23,62), P('Roman Kratochvíl','DEF',27,72),
          P('Servet Çetin','DEF',20,69), P('Janne Hietanen','DEF',23,66), P('Hakan Çimen','DEF',28,64),
          P('Bülent Ertuğrul','DEF',22,66), P('Mustafa Keçeli','DEF',22,66), P('Ali Tandoğan','OS',23,72),
          P('Tolunay Kafkas','OS',33,67), P('Timuçin Bayazıt','OS',28,70), P('Levent Kartop','OS',21,66),
          P('İlyas Kahraman','OS',25,66), P('Ahmed Hassan','OS',26,76), P('Veysel Cihan','FV',25,73),
          P('Mustafa Özkan','FV',26,73), P('Coşkun Birdal','FV',27,67), P('Fernand Coulibaly','FV',30,66),
          P('Alper Akıcı','OS',24,62)
        ]
      },
      {
        id: 'TUR_GAZ', short: 'GAZ', name: 'Gaziantepspor', stadium: 'Kamil Ocak',
        reputation: 70, budget: 5, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Ömer Çatkıç','KL',26,75), P('Muharrem Kırbaş','KL',24,61), P('İbrahim Toraman','DEF',19,72),
          P('Mehmet Polat','DEF',23,70), P('Mert Korkmaz','DEF',30,68), P('Hasan Yiğit','DEF',26,67),
          P('Bülent Bölükbaşı','DEF',25,66), P('Kemal Aslan','OS',19,70), P('Maksim Romaschenko','OS',25,75),
          P('Erhan Albayrak','OS',24,72), P('Mustafa Şahintürk','OS',26,66), P('İlhan Özbay','OS',18,64),
          P('Murat Erdoğan','OS',25,70), P('Yaw Preko','FV',27,72), P('Júlio César','FV',21,70),
          P('Fatih Tekke','FV',23,74), P('Viola','FV',32,71), P('Zdravko Lazarov','FV',25,71),
          P('Alper Akıcı','OS',24,63)
        ]
      },
      {
        id: 'TUR_GB', short: 'GB', name: 'Gençlerbirliği', stadium: 'Ankara 19 Mayıs',
        reputation: 69, budget: 4.5, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Patrick Nijs','KL',36,69), P('Gökhan Tokgöz','KL',22,64), P('Ümit Bozkurt','DEF',25,68),
          P('Tolga Doğantez','DEF',26,68), P('İsmail Güldüren','DEF',22,68), P('Filip Daems','DEF',22,70),
          P('Beyhan Sümer','DEF',27,65), P('Deniz Barış','OS',24,70), P('Tomasz Zdebel','OS',28,72),
          P('Marcel Mbayo','OS',23,69), P('Serkan Balcı','OS',18,66), P('Ferdi Yanık','OS',20,62),
          P('Nihat Baştürk','OS',27,66), P('Mustafa Gönden','OS',25,65), P('Ahmed Hassan','OS',26,75),
          P('Souleymane Youla','FV',19,73), P('Okan Öztürk','FV',23,70), P('Bülent Karaman','FV',21,64),
          P('Veysel Cihan','FV',25,72)
        ]
      },
      {
        id: 'TUR_GOZ', short: 'GOZ', name: 'Göztepe', stadium: 'İzmir Atatürk',
        reputation: 64, budget: 3.2, kit1: ['#facc15', '#dc2626'], kit2: ['#ffffff', '#dc2626'], pattern: 'half',
        players: [
          P('Bülent Ataman','KL',27,66), P('Bora Körk','KL',21,59), P('Koray Avcı','DEF',23,65),
          P('Cumhur Bozacı','DEF',27,63), P('Gökhan Kök','DEF',20,62), P('Tayfun Özkan','DEF',27,63),
          P('Sinan Demircioğlu','DEF',26,61), P('Remzi Acet','DEF',25,60), P('Göksel Akıncı','OS',25,66),
          P('Helman Mkhalele','OS',31,67), P('Metin Diyadin','OS',33,64), P('Cüneyt Yis','OS',27,62),
          P('Hakan Şimşek','OS',24,61), P('Zafer Biryol','FV',24,69), P('Mustafa Özkan','FV',26,70),
          P('Ersen Martin','FV',22,67), P('Alp Küçükvardar','FV',25,64), P('Şevki Koç','OS',24,60),
          P('Murat Onur','DEF',23,58)
        ]
      },
      {
        id: 'TUR_IST', short: 'IST', name: 'İstanbulspor', stadium: 'Güngören Belediye',
        reputation: 67, budget: 4, kit1: ['#facc15', '#111827'], kit2: ['#ffffff', '#111827'], pattern: 'stripe',
        players: [
          P('Zdravko Zdravkov','KL',31,72), P('Haluk Güngör','KL',31,61), P('Bekir Gür','DEF',29,66),
          P('Saffet Akbaş','DEF',33,66), P('Ivaylo Petkov','DEF',25,70), P('Niyazi Hüseyinoğlu','DEF',27,63),
          P('Emre Toraman','DEF',22,62), P('Alioum Saidou','OS',23,71), P('Selçuk Şahin','OS',20,69),
          P('Bülent Üçüncü','OS',26,65), P('Zeki Önatlı','OS',32,64), P('Murat Erdoğan','OS',25,69),
          P('Güven Kocabal','OS',23,61), P('Mithat Yavaş','OS',26,63), P('Mehmet Yozgatlı','OS',22,69),
          P('Alban Bushi','FV',28,69), P('Elvir Bolić','FV',29,73), P('Fazlı Ulusal','FV',27,65),
          P('Fuat Nihat','OS',24,60)
        ]
      },
      {
        id: 'TUR_BUR', short: 'BUR', name: 'Bursaspor', stadium: 'Bursa Atatürk',
        reputation: 67, budget: 3.8, kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Marián Kelemen','KL',21,69), P('Şenol Karagöl','KL',27,61), P('Ömer Erdoğan','DEF',24,69),
          P('Serkan Damla','DEF',28,65), P('Ümit Şahin','DEF',26,64), P('Ender Alkan','DEF',24,64),
          P('Mustafa Er','DEF',21,62), P('Fatih Şen','OS',22,62), P('Tayfun Seven','OS',21,63),
          P('John Moshoeu','OS',35,71), P('Tamer Coşkun','OS',26,63), P('Yakup Sertkaya','OS',22,63),
          P('Júnior','OS',25,68), P('Alparslan Tice','OS',24,61), P('Okan Yılmaz','FV',23,75),
          P('Murat Hacıoğlu','FV',22,69), P('Murat Sözkesen','FV',26,67), P('Hasan Özer','FV',26,67),
          P('Sinan Kaloğlu','FV',20,62)
        ]
      },
      {
        id: 'TUR_KOC', short: 'KOC', name: 'Kocaelispor', stadium: 'İsmetpaşa',
        reputation: 67, budget: 3.8, kit1: ['#16a34a', '#111827'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Metin Mert','KL',36,68), P('Ahmet Şahin','KL',23,62), P('Nuri Çolak','DEF',26,67),
          P('Faruk Sarman','DEF',27,64), P('Engin Öztonga','DEF',23,65), P('Orhan Ak','DEF',21,68),
          P('Cihan Haspolatlı','OS',21,70), P('Ayman Abdelaziz','OS',22,70), P('Cem Sinan Vergül','OS',22,63),
          P('Kaan Dobra','OS',29,71), P('Serdar Topraktepe','OS',25,70), P('Ahmet Arslaner','OS',27,62),
          P('Bülent Baturman','OS',25,62), P('Alexandru Yordanov','OS',26,65), P('Zdravko Lazarov','FV',25,71),
          P('Kwame Ayew','FV',27,70), P('Sabin Ilie','FV',26,67), P('Uğur Yasan','FV',23,62),
          P('Ahmet Dursun','FV',23,72)
        ]
      },
      {
        id: 'TUR_DIY', short: 'DIY', name: 'Diyarbakırspor', stadium: 'Diyarbakır Atatürk',
        reputation: 63, budget: 3, kit1: ['#dc2626', '#16a34a'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Cenk Tekelioğlu','KL',28,65), P('Şenol Karagöl','KL',27,59), P('Murat Duman','DEF',27,63),
          P('Birol Demirhan','DEF',26,62), P('Muammer Sürmeli','DEF',28,62), P('Önder Deniz Kolgu','DEF',27,64),
          P('Ramazan Tunç','DEF',26,64), P('Murat Alaçayır','OS',27,63), P('Deniz Uygar','OS',26,61),
          P('Celalettin Koçak','OS',23,65), P('Ergin Yücetaş','OS',27,63), P('Dariusz Dźwigała','OS',32,65),
          P('Kamil Çakır','OS',28,60), P('Gökhan Sakar','OS',24,59), P('André Kona','FV',31,70),
          P('Saffet Akyüz','FV',31,66), P('Fazlı Ulusal','FV',27,65), P('Alp Küçükvardar','FV',25,63),
          P('Mehmet Gönülaçar','OS',29,61)
        ]
      },
      {
        id: 'TUR_MAL', short: 'MAL', name: 'Malatyaspor', stadium: 'Malatya İnönü',
        reputation: 64, budget: 3.2, kit1: ['#dc2626', '#facc15'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Milorad Korać','KL',32,68), P('Vedat Kapurtu','KL',23,59), P('Mert Korkmaz','DEF',30,66),
          P('Tolga Seyhan','DEF',24,66), P('Mehmet Aksu','DEF',21,62), P('Ömer Gündostu','DEF',27,62),
          P('Ziya Şahin','DEF',25,61), P('Klodian Duro','OS',23,69), P('Selahattin Kınalı','OS',23,63),
          P('Mithat Yavaş','OS',26,63), P('İlyas Kahraman','OS',25,65), P('Erhan Namlı','OS',27,65),
          P('Celil Sağır','OS',27,67), P('Murat İnce','OS',24,59), P('Sertan Eser','FV',27,68),
          P('Hasan Özer','FV',26,67), P('Fazlı Ulusal','FV',27,65), P('Yunus Altun','FV',24,65),
          P('Ufuk Talay','OS',25,62)
        ]
      },
      {
        id: 'TUR_SAM', short: 'SAM', name: 'Samsunspor', stadium: 'Samsun 19 Mayıs',
        reputation: 66, budget: 3.5, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'plain',
        players: [
          P('Alioum Boukar','KL',29,72), P('Göksel Gencer','KL',27,61), P('Ercan Koloğlu','DEF',33,67),
          P('Vural Korkmaz','DEF',29,65), P('Kenan Yelek','DEF',26,65), P('Müslim Can','DEF',26,63),
          P('Adnan Güngör','OS',21,63), P('Celil Sağır','OS',27,69), P('Mehmet Nas','OS',21,67),
          P('Hakkı Hocaoğlu','OS',26,63), P('Musa Aydın','OS',20,61), P('Caner Altın','FV',18,59),
          P('Ertuğrul Sağlam','FV',31,71), P('Serkan Aykut','FV',26,74), P('Philemon Masinga','FV',32,67),
          P('İlhan Şahin','FV',21,62), P('Mehmet Yılmaz','FV',22,67), P('Güngör Öztürk','DEF',24,62),
          P('Tümer Metin','OS',26,71)
        ]
      },
      {
        id: 'TUR_RIZ', short: 'RIZ', name: 'Çaykur Rizespor', stadium: 'Rize Atatürk',
        reputation: 62, budget: 2.8, kit1: ['#16a34a', '#1d4ed8'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe',
        players: [
          P('Murat Şahin','KL',25,66), P('Şener Aşkaroğlu','KL',21,58), P('Kürşat Duymuş','DEF',22,65),
          P('Oumar Dieng','DEF',28,67), P('Cengiz Alp','DEF',32,61), P('Fatih Sezer','DEF',25,61),
          P('Turan Bilge','DEF',25,60), P('Koray Avcı','OS',23,64), P('Ünal Alpuğan','OS',27,65),
          P('Devran Ayhan','OS',23,63), P('Gürol Azer','OS',27,61), P('Kazım Nas','OS',28,61),
          P('Cem Baki','OS',26,60), P('Emmanuel Tetteh','FV',26,69), P('Okan Öztürk','FV',23,67),
          P('Serkan Özdemir','FV',25,63), P('Saffet Akyüz','FV',31,64), P('Murat Sözkesen','FV',26,65),
          P('Mutlu Dervişoğlu','OS',24,59)
        ]
      },
      {
        id: 'TUR_ANT', short: 'ANT', name: 'Antalyaspor', stadium: 'Antalya Atatürk',
        reputation: 62, budget: 2.8, kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe',
        players: [
          P('Adnan Karahan','KL',31,64), P('Richard Kingson','KL',23,68), P('Burhan Saatcioğlu','DEF',27,63),
          P('Nuri Kamburoğlu','DEF',33,62), P('Gocho Guintchev','DEF',32,65), P('Vedin Musić','DEF',28,67),
          P('Kamil Çakır','DEF',28,60), P('Ramazan Tunç','DEF',26,63), P('Mustafa Gürsel','OS',26,64),
          P('Hüseyin Çimşir','OS',22,65), P('Maurizio Gaudino','OS',34,66), P('Yusuf Tokaç','OS',27,63),
          P('Selahattin Göksel','OS',26,61), P('Şenol Yavaş','OS',28,60), P('Atilla Birlik','FV',23,66),
          P('Uğur Yasan','FV',23,62), P('Fazlı Ulusal','FV',27,65), P('Saffet Akyüz','FV',31,64),
          P('Atilla Küçüktaka','KL',29,59)
        ]
      },
      {
        id: 'TUR_YOZ', short: 'YOZ', name: 'Yimpaş Yozgatspor', stadium: 'Yozgat Bozok',
        reputation: 59, budget: 2.4, kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'half',
        players: [
          P('Gökmen Yıldıran','KL',24,62), P('Murat Yiğiter','KL',30,63), P('Cihat Arslan','DEF',31,63),
          P('Selim Özer','DEF',32,61), P('Cengizhan Hınçal','DEF',27,61), P('Savaş Kaya','DEF',24,58),
          P('Aydın Tuna','DEF',25,58), P('Cem Karaca','OS',25,64), P('Tarık Daşgün','OS',27,63),
          P('İlker Dalçiçek','OS',25,60), P('Hakan Bayraktar','OS',25,64), P('Mehmet Gönülaçar','OS',29,61),
          P('İlyas Kahraman','OS',25,63), P('Mutlu Dervişoğlu','OS',24,59), P('Yaw Preko','FV',27,68),
          P('Kwame Ayew','FV',27,67), P('Mustafa Kocabey','FV',26,64), P('Murat Hacıoğlu','FV',22,64),
          P('Yusuf Tokuş','FV',26,60)
        ]
      }
    ]
  });
})(window.FGM);