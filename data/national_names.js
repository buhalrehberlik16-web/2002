window.FGM = window.FGM || {};

(function (FGM) {
  // Bölgesel / Kültürel İsim Havuzları (Milli Takımlar & Diaspora Altyapıları İçin)
  const GROUPS = {
    ARABIC: {
      first: ['Mohammed', 'Ahmed', 'Ali', 'Omar', 'Khalid', 'Youssef', 'Tariq', 'Hassan', 'Hussein', 'Sami', 'Nasser', 'Salem', 'Faisal', 'Fahad', 'Ibrahim', 'Ismail', 'Mustafa', 'Karim', 'Walid', 'Rami', 'Bilal', 'Ziad', 'Yasser', 'Adel', 'Mansour', 'Abdulaziz', 'Sultan', 'Bader', 'Hamad', 'Majed', 'Nawaf', 'Saad', 'Tamer', 'Hatem', 'Amr', 'Mahmoud', 'Khaled', 'Mido', 'Marwan', 'Ayman'],
      last: ['Al-Qahtani', 'Al-Dossari', 'Al-Jaber', 'Al-Shahrani', 'Al-Muwallad', 'Al-Harbi', 'Al-Ghamdi', 'Al-Otaibi', 'Al-Shehri', 'Al-Faraj', 'Al-Sulaiman', 'Al-Kuwari', 'Al-Thani', 'Al-Hajri', 'Al-Mansoori', 'Al-Ahbabi', 'Hassan', 'Ibrahim', 'Mansour', 'Saleh', 'Abdallah', 'Soliman', 'El-Hadary', 'Gomaa', 'Barakat', 'Aboutrika', 'Zidan', 'Benatia', 'Boussoufa', 'Belhanda', 'Mahrez', 'Feghouli', 'Slimani', 'Brahimi', 'Msakni', 'Khazri', 'Jaziri', 'Trabelsi', 'Al-Soma', 'Al-Khatib']
    },
    PERSIAN_CENTRAL: {
      first: ['Ali', 'Mehdi', 'Reza', 'Hossein', 'Mohammad', 'Javad', 'Karim', 'Vahid', 'Sardar', 'Alireza', 'Ehsan', 'Ashkan', 'Masoud', 'Omid', 'Saeid', 'Morteza', 'Milad', 'Server', 'Odil', 'Eldor', 'Jaloliddin', 'Igor', 'Timur', 'Anzur', 'Maksim', 'Mirjalol', 'Jafar', 'Baktiyar', 'Ruslan', 'Samat', 'Bauyrzhan', 'Azat', 'Marat', 'Davron'],
      last: ['Daei', 'Mahdavikia', 'Karimi', 'Bagheri', 'Hashemian', 'Nekounam', 'Shojaei', 'Azmoun', 'Taremi', 'Jahanbakhsh', 'Ansarifard', 'Rezaei', 'Hosseini', 'Mohammadi', 'Rahmati', 'Beiranvand', 'Djeparov', 'Ahmedov', 'Shomurodov', 'Masharipov', 'Shatskikh', 'Kasymov', 'Kapadze', 'Geynrikh', 'Denisov', 'Ismailov', 'Khomukha', 'Baltiev', 'Smakov', 'Islamkhan', 'Zaynutdinov', 'Nurgaliyev']
    },
    WEST_AFRICA: {
      first: ['Mamadou', 'Ibrahima', 'Ousmane', 'Sadio', 'Kalidou', 'Idrissa', 'Cheikhou', 'Ismaila', 'Moussa', 'Abdoulaye', 'Boubacar', 'Seydou', 'Adama', 'Bakary', 'Lassana', 'Souleymane', 'Amadou', 'Modibo', 'Salif', 'Habib', 'El-Hadji', 'Pape', 'Khalilou', 'Henri', 'Nwankwo', 'Jay-Jay', 'Sunday', 'Taribo', 'Celestine', 'Julius', 'Finidi', 'Yakubu', 'Obafemi', 'Victor', 'Kelechi', 'Wilfred', 'Samuel', 'Rigobert', 'Patrick', 'Geremi', 'Salomon', 'Didier', 'Yaya', 'Kolo', 'Gervinho', 'Wilfried', 'Asamoah', 'Michael', 'Stephen', 'Sulley', 'Andre', 'Jordan', 'Thomas', 'Emmanuel'],
      last: ['Diallo', 'Traoré', 'Keita', 'Coulibaly', 'Diarra', 'Cissé', 'Touré', 'Sissoko', 'Konaté', 'Camara', 'Fofana', 'Kouyaté', 'Ndiaye', 'Mané', 'Koulibaly', 'Gueye', 'Sarr', 'Diouf', 'Fadiga', 'Beye', 'Kanu', 'Okocha', 'Oliseh', 'West', 'Babayaro', 'Aghahowa', 'Martins', 'Osimhen', 'Ndidi', 'Iheanacho', 'Eto\'o', 'Song', 'Mboma', 'Olembe', 'Wome', 'Makoun', 'Drogba', 'Zokora', 'Kalou', 'Bony', 'Gyan', 'Essien', 'Appiah', 'Muntari', 'Ayew', 'Partey', 'Mensah', 'Boateng', 'Adebayor', 'Kallon']
    },
    EAST_SOUTH_AFRICA: {
      first: ['Lucas', 'Benni', 'Steven', 'Quinton', 'Sibusiso', 'Shaun', 'Mark', 'Aaron', 'Teko', 'Siphiwe', 'Itumeleng', 'Percy', 'Knowledge', 'Benjani', 'Peter', 'Khama', 'Marvelous', 'Kalusha', 'Christopher', 'Stoppila', 'Patson', 'Enock', 'Victor', 'Michael', 'Dennis', 'McDonald', 'Mbwana', 'Simon', 'Farouk', 'Denis', 'Riyad', 'Razundara', 'Collin', 'Dipsy'],
      last: ['Radebe', 'McCarthy', 'Pienaar', 'Fortune', 'Zuma', 'Bartlett', 'Fish', 'Mokoena', 'Modise', 'Tshabalala', 'Khune', 'Tau', 'Musona', 'Mwaruwari', 'Ndlovu', 'Billiat', 'Nakamba', 'Bwalya', 'Katongo', 'Sunzu', 'Daka', 'Mwepu', 'Wanyama', 'Olunga', 'Oliech', 'Mariga', 'Samatta', 'Msuva', 'Miya', 'Onyango', 'Tjikuzu', 'Benjamin', 'Selolwane']
    },
    EAST_ASIA: {
      first: ['Hidetoshi', 'Shunsuke', 'Shinji', 'Junichi', 'Takayuki', 'Naohiro', 'Yoshikatsu', 'Seigo', 'Tsuneyasu', 'Yuji', 'Koji', 'Keisuke', 'Yuto', 'Maya', 'Takefusa', 'Kaoru', 'Ji-Sung', 'Jung-Hwan', 'Young-Pyo', 'Ki-Hyeon', 'Sang-Chul', 'Myung-Bo', 'Woon-Jae', 'Dong-Gook', 'Heung-Min', 'Min-Jae', 'Kang-In', 'Zhiyi', 'Jihai', 'Tie', 'Weifeng', 'Haidong', 'Chen', 'Shao', 'Zhi', 'Lei', 'Kiatisuk', 'Teerasil', 'Chanathip', 'Cong Vinh', 'Quang Hai'],
      last: ['Nakata', 'Nakamura', 'Ono', 'Inamoto', 'Suzuki', 'Takahara', 'Kawaguchi', 'Narazaki', 'Miyamoto', 'Nakazawa', 'Nakata', 'Honda', 'Nagatomo', 'Yoshida', 'Kubo', 'Mitoma', 'Park', 'Ahn', 'Lee', 'Seol', 'Yoo', 'Hong', 'Kim', 'Hwang', 'Son', 'Cho', 'Fan', 'Sun', 'Li', 'Hao', 'Yang', 'Zheng', 'Wu', 'Zhang', 'Wang', 'Liu', 'Senamuang', 'Dangda', 'Songkrasin', 'Le', 'Nguyen']
    },
    BALKAN_CAUCASUS: {
      first: ['Igor', 'Dario', 'Zvonimir', 'Davor', 'Robert', 'Alen', 'Milan', 'Niko', 'Luka', 'Ivan', 'Mario', 'Dejan', 'Siniša', 'Predrag', 'Savo', 'Mateja', 'Nemanja', 'Aleksandar', 'Dušan', 'Sergej', 'Hasan', 'Elvir', 'Edin', 'Miralem', 'Vedran', 'Goran', 'Darko', 'Goce', 'Artim', 'Lorik', 'Igli', 'Altin', 'Erjon', 'Gheorghe', 'Adrian', 'Cristian', 'Cosmin', 'Dorinel', 'Dimitar', 'Stiliyan', 'Martin', 'Krasimir', 'Kakha', 'Shota', 'Temuri', 'Levan', 'Henrikh', 'Roman', 'Gurban', 'Rashad'],
      last: ['Tudor', 'Šimić', 'Boban', 'Šuker', 'Prosinečki', 'Bokšić', 'Rapaić', 'Kovač', 'Modrić', 'Rakitić', 'Mandžukić', 'Stanković', 'Mihajlović', 'Mijatović', 'Milošević', 'Kežman', 'Vidić', 'Kolarov', 'Tadić', 'Salihamidžić', 'Bolić', 'Barbarez', 'Džeko', 'Pjanić', 'Pandev', 'Pančev', 'Sedloski', 'Šakiri', 'Cana', 'Tare', 'Lala', 'Bogdani', 'Hagi', 'Mutu', 'Chivu', 'Contra', 'Munteanu', 'Berbatov', 'Petrov', 'Balakov', 'Kaladze', 'Arveladze', 'Ketsbaia', 'Kobiashvili', 'Mkhitaryan', 'Berezovsky', 'Gurbanov', 'Sadygov']
    },
    LATIN_CARIBBEAN: {
      first: ['Carlos', 'Juan', 'Diego', 'Luis', 'José', 'Javier', 'Fernando', 'Alejandro', 'Gabriel', 'Pablo', 'Martín', 'Sebastián', 'Álvaro', 'Nicolás', 'Roque', 'Celso', 'Julio', 'Claudio', 'Nolberto', 'Jefferson', 'Paolo', 'Iván', 'Radamel', 'James', 'Juan Carlos', 'Cuauhtémoc', 'Rafael', 'Jared', 'Guillermo', 'Hirving', 'Paulo', 'Bryan', 'Keylor', 'David', 'Wilson', 'Dwight', 'Stern', 'Shaka', 'Ricardo', 'Theodore', 'Lomana', 'Jason', 'Shaun'],
      last: ['Gamarra', 'Santa Cruz', 'Ayala', 'Acuña', 'Cardozo', 'Valdez', 'Pizarro', 'Solano', 'Farfán', 'Guerrero', 'Palacios', 'Hurtado', 'Kaviedes', 'Delgado', 'Valencia', 'Méndez', 'Etcheverry', 'Sánchez', 'Peña', 'Moreno', 'Arango', 'Rondón', 'Maldonado', 'Blanco', 'Márquez', 'Borgetti', 'Ochoa', 'Guardado', 'Lozano', 'Wanchope', 'Ruiz', 'Navas', 'Suazo', 'Pavón', 'Palacios', 'Yorke', 'John', 'Hislop', 'Gardner', 'Whitmore', 'Fuller', 'Roberts', 'Goater']
    },
    NORDIC_BALTIC: {
      first: ['Jari', 'Sami', 'Mikael', 'Teemu', 'Joonas', 'Hannu', 'Antti', 'Lukas', 'Eidur', 'Hermann', 'Rúnar', 'Gylfi', 'Kolbeinn', 'Todi', 'Jákup', 'Fróði', 'Mart', 'Andres', 'Ragnar', 'Konstantin', 'Marians', 'Māris', 'Juris', 'Vitālijs', 'Edgaras', 'Tomas', 'Deividas', 'Arvydas'],
      last: ['Litmanen', 'Hyypiä', 'Forssell', 'Pukki', 'Kolkka', 'Tihinen', 'Niemi', 'Hrádecký', 'Gudjohnsen', 'Hreidarsson', 'Kristinsson', 'Sigurðsson', 'Sigþórsson', 'Jónsson', 'Mikkelsen', 'Benjaminsen', 'Poom', 'Oper', 'Klavan', 'Vassiljev', 'Pahars', 'Verpakovskis', 'Laizāns', 'Astafjevs', 'Jankauskas', 'Danilevičius', 'Šemberas', 'Novikovas']
    },
    OCEANIA_PACIFIC: {
      first: ['Harry', 'Mark', 'Tim', 'Brett', 'Craig', 'Lucas', 'Scott', 'John', 'Mile', 'Josip', 'Vince', 'Danny', 'Ivan', 'Ryan', 'Chris', 'Wynton', 'Shane', 'Winston', 'Esala', 'Roy', 'Marama', 'Teaonui', 'Henry', 'Commins', 'Benjamin', 'Richard', 'Seule', 'Reginald'],
      last: ['Kewell', 'Viduka', 'Cahill', 'Emerton', 'Moore', 'Neill', 'Chipperfield', 'Aloisi', 'Sterjovski', 'Skoko', 'Grella', 'Hay', 'Vicelich', 'Nelsen', 'Wood', 'Rufer', 'Smeltz', 'Reid', 'Masi', 'Krishna', 'Vahirua', 'Tehau', 'Fa\'arodo', 'Menapi', 'Totori', 'Batram', 'Iwai', 'Davani']
    }
  };

  // Nation ID -> Grup Eşleşmesi
  const ID_TO_GROUP = {};
  const bind = (ids, grp) => ids.forEach(id => { ID_TO_GROUP[id] = grp; });

  bind([2, 15, 58, 91, 98, 101, 105, 108, 119, 125, 139, 141, 151, 159, 176, 181, 191, 197, 208], GROUPS.ARABIC);
  bind([9, 13, 90, 99, 102, 184, 193, 202], GROUPS.PERSIAN_CENTRAL);
  bind([5, 21, 26, 31, 32, 35, 37, 39, 40, 44, 53, 56, 61, 62, 64, 70, 71, 74, 79, 80, 95, 107, 113, 117, 120, 126, 135, 136, 152, 155, 158, 161, 162, 163, 168, 187, 188], GROUPS.WEST_AFRICA);
  bind([100, 106, 114, 129, 169, 178, 185, 195, 211, 212], GROUPS.EAST_SOUTH_AFRICA);
  bind([16, 23, 29, 33, 34, 42, 77, 85, 88, 89, 97, 103, 112, 115, 116, 123, 127, 130, 140, 147, 164, 170, 172, 183, 186, 205], GROUPS.EAST_ASIA);
  bind([1, 25, 30, 47, 65, 72, 153, 165, 166, 209], GROUPS.BALKAN_CAUCASUS);
  bind([6, 7, 8, 10, 14, 17, 20, 22, 24, 28, 38, 41, 43, 46, 48, 54, 55, 57, 59, 76, 78, 81, 82, 84, 96, 121, 124, 131, 134, 142, 144, 145, 146, 150, 173, 174, 175, 177, 189, 190, 194, 198, 201, 204, 206], GROUPS.LATIN_CARIBBEAN);
  bind([63, 66, 68, 87, 104, 110], GROUPS.NORDIC_BALTIC);
  bind([3, 11, 45, 67, 132, 133, 143, 156, 167, 182, 203], GROUPS.OCEANIA_PACIFIC);

  FGM.NATIONAL_NAMES = {
    getPool(natId) {
      return ID_TO_GROUP[Number(natId)] || null;
    }
  };
})(window.FGM);
