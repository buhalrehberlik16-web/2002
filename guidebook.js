window.FGM = window.FGM || {};

(function (FGM) {
  const GUIDE_DATA = {
    tr: {
      btnGuide: '📖 Kural Kitabı',
      btnImport: '📥 Yedek Yükle',
      toastImportOk: '📥 Kariyer Yedeği Yüklendi!',
      toastImportErr: '❌ Geçersiz veya bozuk kayıt dosyası!',
      title: '📖 2001–02 Avrupa Kulüpler Ligi — Kural Kitabı & Rehber',
      tabs: [
        {
          id: 'match',
          label: '⚽ Maç, Yıldızlar & Heatseeker',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">🕹️ Raket (Çubuk) Fiziği ve Kontrol</strong>
              • <strong>Genişlik & Hız:</strong> Raketinin genişliği (56–116 px) ve maksimum hızı, sahadaki <strong>canlı takım OVR</strong> değerine göre belirlenir. Kırmızı kart görmek canlı OVR'yi <strong>-8</strong> düşürür ve çubuğunu küçültüp yavaşlatır.<br>
              • <strong>Geri Çekilme Hızı (Kaleci Etkisi):</strong> Raketi ileri sürerken tam hızda hareket edersin; ancak <strong>geriye (kalene doğru)</strong> çekerken hızın <strong>İlk 11 Kalecinin (KL) OVR</strong> değerine göre sınırlandırılır.<br>
              • <strong>Vuruş Açısı:</strong> Çubuğun orta bölgesi düz ve kontrollü pas/şut çıkarırken, sağ ve sol uç köşeleri topa keskin çapraz açı verir.
            </div>
            <div class="neg-box" style="border-color:#a855f7;">
              <strong style="color:#e9d5ff;display:block;margin-bottom:6px;">⭐ 4-4-2 Yıldız Bölge Bonusları (82+ OVR)</strong>
              İlk 11'de <strong>kendi doğal mevkisinde</strong> oynayan her <strong>82+ OVR</strong> yıldız oyuncu hem canlı maçta hem simülasyonlarda takıma doğrudan bonus sağlar:<br>
              • <strong>🧤 Kaleci (KL - 1 Slot):</strong> Geri çekilme refleks hızını <strong>+%20</strong> artırır.<br>
              • <strong>🛡️ Defans (DEF - 4 Slot):</strong> Her yıldız savunmacı yarı sahada top tutma süresini <strong>+%5</strong> uzatır (4 yıldızda <strong>+%20</strong>).<br>
              • <strong>⚙️ Orta Saha (OS - 4 Slot):</strong> Her yıldız orta saha şut açısı ve falsosunu <strong>+%25</strong> artırır (4 yıldızda <strong>+%100</strong>).<br>
              • <strong>🔥 Forvet (FV - 2 Slot):</strong> Her yıldız forvet vuruş başına top hızlanmasını <strong>+%50</strong> artırır (0.05x → 0.075x → 2 yıldızda 0.10x, yani Heatseeker'a iki kat hızlı ulaşır).
            </div>
            <div class="neg-box" style="border-color:#facc15;">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">🔥 Heatseeker (Isı Güdümlü Şut)</strong>
              • Hız çarpanı <strong>2.00x</strong> eşiğine (Karlı havada <strong>1.85x</strong>) ulaştığında top altın-kırmızı alev izi bırakarak <strong>Heatseeker (Isı Güdümlü)</strong> moduna geçer.<br>
              • Heatseeker aktifken top rakip yarı sahaya geçtiğinde veya yan duvardan sektiğinde <strong>otomatik olarak rakip kalenin köşelerine doğru kavis alır</strong>.
            </div>
            <div class="neg-box" style="border-color:#ef4444;">
              <strong style="color:#fca5a5;display:block;margin-bottom:6px;">🟨🟥 Yarı Sahada Top Tutma Kuralı (Hakem)</strong>
              • Top kendi yarı sahanda kaldığı sürece sağ paneldeki <strong>Hakem Sayacı</strong> dolar. Süre dolduğunda hakem zaman geçirme nedeniyle rastgele bir oyuncuna <strong>Sarı Kart</strong> (ikinci kez denk gelirse <strong>Kırmızı Kart</strong>) verir.<br>
              • <strong>Lig Kademesi Toleransı:</strong> 1. Lig'de baz limit <strong>2.20 sn</strong>'dir; alt liglerde her kademe için <strong>+0.15 sn</strong> ek tolerans tanınır.
            </div>`
        },
        {
          id: 'national',
          label: '🌍 Milli Takımlar & Menajer Kariyeri',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">👔 4 Kariyer Modu, Çift Uyruk & İtibar Sistemi</strong>
              • <strong>Kariyer Modları:</strong> Oyuna <strong>Sadece Kulüp</strong>, <strong>Sadece Milli Takım</strong>, <strong>Kulüp + Milli Takım</strong> veya <strong>💼 İşsiz Başla</strong> seçenekleriyle başlayabilirsin.<br>
              • <strong>Yerel & Global İtibar:</strong> Seçtiğin <strong>1. Uyruk (30 Yerel İtibar)</strong> ve varsa <strong>2. Uyruk (20 Yerel İtibar)</strong> kendi ülkelerindeki kulüplerden teklif alma şansını artırır; <strong>Global İtibar (10)</strong> ise dünya genelindeki kulüp ve milli takımların kapısını açar.
            </div>
            <div class="neg-box" style="border-color:#38bdf8;">
              <strong style="color:#7dd3fc;display:block;margin-bottom:6px;">📋 52 Kişilik Geniş Havuz, 23 Kişilik Kadro & Bildirim Kilidi</strong>
              • <strong>Aday Havuzu:</strong> Her ülke için mevkisine göre en iyi <strong>10 KL, 16 DEF, 16 OS ve 10 FV (52 oyuncu)</strong> listelenir; içinden <strong>23 kişilik</strong> resmi kadronu belirlersin.<br>
              • <strong>Zorunlu Kadro Bildirimi (Deadline):</strong> Milli maç haftalarından <strong>1 hafta önce</strong> kadro bildirim uyarısı çıkar (takvimli simülasyon da bu tarihte otomatik durur). Kadronu bildirdikten sonra maç haftasında kilitlenir; eleme maçı öncesi sakatlık olursa değişiklik yapılabilir ancak <strong>Yaz Turnuvası başladıktan sonra sakatlık değişimi yapılmaz</strong>.
            </div>
            <div class="neg-box" style="border-color:#22c55e;">
              <strong style="color:#86efac;display:block;margin-bottom:6px;">🏆 Kıta Elemeleri & Yaz Turnuvaları (31 Mayıs – 4 Temmuz)</strong>
              • <strong>Turnuva Takvimi:</strong> Dünya Kupası (2002, 2006...) ve Avrupa Şampiyonası (2004, 2008...) yıllarında kulüp sezonu <strong>31 Mayıs</strong> tarihinde kapanır. <strong>1 Haziran – 4 Temmuz</strong> arasında yaz turnuvası oynanır ve yeni kulüp sezonu <strong>5 Temmuz</strong>'da başlar.<br>
              • <strong>Çapraz Eleme Eşleşmeleri:</strong> Gruplarda ilk 2 sırayı alan ülkeler çapraz eşleşmeyle (A1 vs B2, B1 vs A2...) eleme turlarına yükselir; tüm milli maçlar doğrudan Air Hockey sahasında oynanabilir veya simüle edilebilir.
            </div>
            <div class="neg-box" style="border-color:#facc15;">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">📩 Gerçekçi İş Teklifleri & İstifa Sistemi</strong>
              • <strong>Performans Bazlı Teklifler:</strong> Liginde ilk 3'te giden veya hedefine ulaşan başarılı AI kulüpleri hoca aramaz; yalnızca <strong>beklentilerin altında kalan / kötü gidişat yaşayan</strong> kulüplerden ve boşalan milli takımlardan teklif gelir.<br>
              • <strong>Önizleme & İstifa:</strong> Teklifi kabul etmeden önce kulübün bütçesini, maaş yükünü, yönetim beklentisini ve kadrosunu inceleyebilir; <strong>👔 Menajer</strong> sekmesinden dilediğin zaman mevcut görevinden istifa edebilirsin.
            </div>`
        },
        {
          id: 'weather',
          label: '🌦️ Mevsimler & Hava Durumu',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">📅 Sezon Takvimi ve Dönemler</strong>
              • <strong>Temmuz – Ağustos (Yaz Transferi):</strong> İlk 2 hafta sezon öncesi hazırlık dönemidir, ardından ligler ve Avrupa ön elemeleri başlar.<br>
              • <strong>Ocak (Kış Tatili & Ara Transfer):</strong> Ocak ayında 3 haftalık kış tatili ve ara transfer penceresi açılır. Aynı zamanda sözleşmesinin bitimine ≤1 yıl kalan oyuncularla <strong>Bosman</strong> ön-sözleşmesi imzalanabilir.<br>
              • <strong>Maç & Dönem Gelirleri:</strong> Kadro maaşları ve TV/Sponsorluk gelirleri Yaz ve Kış dönemlerinin başında işlenir; tüm kulüpler (AI dahil) her maçtan turnuva ve itibarına göre <strong>İç Saha Gişe</strong> ile <strong>Galibiyet/Beraberlik Primi</strong> kazanır.
            </div>
            <div class="neg-box" style="border-color:#38bdf8;">
              <strong style="color:#7dd3fc;display:block;margin-bottom:6px;">❄️🌧️☀️ Hava Koşullarının Maça Etkisi</strong>
              • <strong>🌤️ İdeal Hava:</strong> Standart fizik kuralları geçerlidir.<br>
              • <strong>❄️ Karlı Hava:</strong> Zemin ağırlaşır; raket hızı <strong>-%7</strong>, kaleci geri çekilmesi <strong>-%5</strong> ve şut hızı <strong>-%5</strong> düşer. Buna karşılık Heatseeker eşiği <strong>1.85x</strong> seviyesine iner ve top turuncu renge döner.<br>
              • <strong>🌧️ Yağmurlu Hava:</strong> Islak zeminde top hızlanır (<strong>+%6 Şut Hızı</strong>), kaleci geri dönüşü <strong>-%5</strong> zorlaşır.<br>
              • <strong>☀️ Sıcak Hava (Yaz):</strong> Top <strong>+%5</strong> daha hızlı gider; ancak <strong>70. dakikadan itibaren</strong> sıcaktan dolayı raket hızın <strong>-%4</strong> düşer.
            </div>`
        },
        {
          id: 'squad',
          label: '📋 Kadro, Rol & Cezalar',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">📊 Takım OVR, Kaptanlık & Kadro Rolleri</strong>
              • Takım OVR puanı <strong>%88 İlk 11 ortalaması</strong> + <strong>%12 Yedek kulübesindeki en iyi 5 oyuncunun ortalaması</strong> ile hesaplanır.<br>
              • <strong>Kaptanlık Bonusu (©️):</strong> İlk 11'de seçtiğin kaptan sahada olduğu sürece takıma <strong>+1 OVR</strong> (25 yaş altıysa +0.6 OVR) liderlik bonusu kazandırır.<br>
              • <strong>Kadro Rolü & Huzursuzluk:</strong> Kilit/As Takım sözü verilen veya 30 yaş altı potansiyelli oyuncular uzun süre yedek kalırsa <strong>⚠️ Rol Huzursuzluğu</strong> yaşar ve çözümlenmezse transfer listesine konulmayı talep eder. Sözleşmelerde beklenenden düşük rol vermek maaş talebini artırırken, daha yüksek rol vaat etmek oyuncuyu ikna etmeyi kolaylaştırır.
            </div>
            <div class="neg-box" style="border-color:#22c55e;">
              <strong style="color:#86efac;display:block;margin-bottom:6px;">🔋 Kondisyon, Sakatlık & Turnuva Bazlı Cezalar</strong>
              • Maç oynayan oyuncular her maç <strong>7–23 puan</strong> kondisyon kaybeder. Kondisyonu <strong>75'in altına</strong> inenler performans cezası alır; <strong>50'nin altına</strong> düşenler maça çıkamaz.<br>
              • <strong>Takvim Bazlı Sakatlık İyileşmesi:</strong> Sakatlık süreleri maç sayısına değil <strong>takvimdeki gerçek gün sayısına</strong> bağlıdır (kış tatili ve maçsız haftalarda da iyileşme sürer). Uzun süreli sakatlıklardan (3+ hafta) dönen oyuncular <strong>%60–70</strong>, hafif sakatlıklardan dönenler <strong>%75–85</strong> kondisyonla sahalara döner.<br>
              • <strong>Turnuva Bazlı Kart Cezaları:</strong> Her kart yalnızca görüldüğü turnuvada geçerlidir (Ligde <strong>4 Sarı</strong>, Kupa/CL/UEFA'da <strong>3 Sarı</strong> veya <strong>Kırmızı Kart</strong> = o turnuvada 1 maç ceza).
            </div>`
        },
        {
          id: 'transfer',
          label: '💼 Transfer, Pazarlık & Mali Kurallar',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">📤 Giden Teklifler, Ön Protokol & 4 Aşamalı Pazarlık</strong>
              • <strong>1 Haftalık Teklif Süreci:</strong> Kulüplere gönderdiğin bonservis, kiralama ve takas teklifleri <strong>📤 Giden Teklifler</strong> sekmesine düşer ve <strong>1 hafta sonra</strong> yanıtlanır. Bu sürede rakip kulüpler de devreye girerse karşı teklif gelebilir.<br>
              • <strong>Son Hafta Ön Protokolü:</strong> Transfer penceresinin son haftasında kabul edilen bir teklifin sözleşmesi pencere kapandıktan sonra imzalanırsa, oyuncu <strong>bir sonraki transfer dönemi açıldığı gün</strong> kadroya katılır.<br>
              • <strong>Oyuncu Sabrı (4 Teklif):</strong> Sözleşme görüşmesinde oyuncunun reddettiği her teklif sabrını azaltır (<strong>2. Teklif → 3. Teklif → 4. Son Teklif</strong>). 4. teklif de reddedilirse oyuncu masadan kalkar.<br>
              • <strong>Menajer Önerileri (🎩):</strong> 1 sezon boyunca kulüpsüz kalan serbest oyuncular beklentilerini düşürerek menajerleri aracılığıyla kulüplere önerilir; <strong>2 sezon kulüp bulamayanlar</strong> futbolu bırakır.
            </div>
            <div class="neg-box" style="border-color:#a855f7;">
              <strong style="color:#e9d5ff;display:block;margin-bottom:6px;">🌟 Kadro Sınırları, Yabancı Kuralı & İtibar Tavanı</strong>
              • <strong>Kadro & Kiralık Kotası:</strong> Kadroda en az <strong>16 bonservisli oyuncu</strong> bulunmalıdır ve aynı sezonda en fazla <strong>5 kiralık oyuncu</strong> alınabilir (6 aylık veya 1 yıllık kiralama seçilebilir).<br>
              • <strong>3. ve 4. Lig Yabancı Yasağı:</strong> 3. ve 4. Lig statüsündeki kulüpler yabancı uyruklu oyuncu transfer edemez veya kiralayamaz.<br>
              • <strong>İtibar Tavanı (80 / 83 / 97):</strong> Yerel lig ve kupa başarıları kulüp itibarını en fazla <strong>80</strong>'e, Avrupa kupalarında tur atlamak en fazla <strong>83</strong>'e çıkarabilir. <strong>84–97</strong> arası dünya elit itibarına yalnızca <strong>Şampiyonlar Ligi veya UEFA Kupası şampiyonu</strong> olarak ulaşılabilir.
            </div>
            <div class="neg-box" style="border-color:#38bdf8;">
              <strong style="color:#7dd3fc;display:block;margin-bottom:6px;">✂️ Karşılıklı Sözleşme Feshi & Satılık Baskısı</strong>
              • Finans ekranından sözleşmeli oyunculara fesih tazminatı teklif edebilirsin (<strong>33+ yaş %50</strong>, <strong>30–32 yaş %33</strong>, <strong>30 yaş altı %25</strong> kalan alacak üzerinden 3 deneme hakkı).<br>
              • Ayrılmak isteyip satılamayan oyuncular yeni sezona <strong>kilitli satılık listesinde</strong> başlar (yeni sözleşmeye ikna edilmedikçe listeden çıkarılamaz). Gelen teklifleri 2+ kez reddedersen oyuncu yeni sözleşme imzalamayı reddeder.
            </div>
            <div class="neg-box" style="border-color:#ef4444;">
              <strong style="color:#fca5a5;display:block;margin-bottom:6px;">🚨 Borç Durumu, Mali İhlal (-3 Puan) & Kovulma</strong>
              • Transfer dönemi açıldığında maaş ödemeleri nedeniyle kasa eksiye düşerse simülasyon otomatik durur ve oyuncu satarak/feshederek kasayı artıya geçirmen beklenir.<br>
              • <strong>Mali Kurtarma Yaptırımı:</strong> Transfer penceresi kapandığında kasa hâlâ eksiyse federasyon <strong>-3 Puan Silme</strong> ve <strong>-3 Kulüp İtibarı</strong> cezası keser; zarar sezon başı bütçenin <strong>%100'üne ulaşırsa yönetim seni doğrudan kovar</strong>.
            </div>`
        }
      ]
    },
    en: {
      btnGuide: '📖 Rulebook',
      btnImport: '📥 Import Save',
      toastImportOk: '📥 Career Backup Loaded!',
      toastImportErr: '❌ Invalid or corrupted save file!',
      title: '📖 2001–02 European Club League — Rulebook & Guide',
      tabs: [
        {
          id: 'match',
          label: '⚽ Match, Stars & Heatseeker',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">🕹️ Paddle Physics & Controls</strong>
              • <strong>Width & Speed:</strong> Your paddle width (56–116 px) and top speed scale with your <strong>live team OVR</strong>. Receiving a red card drops live OVR by <strong>-8</strong>, shrinking and slowing your paddle.<br>
              • <strong>Retreat Speed (GK Impact):</strong> Moving forward uses full speed, while <strong>retreating toward your goal</strong> is capped by your <strong>Starting GK's OVR</strong>.<br>
              • <strong>Shot Angles:</strong> The center of the paddle hits straight/controlled passes, while the outer edges produce sharp diagonal angles.
            </div>
            <div class="neg-box" style="border-color:#a855f7;">
              <strong style="color:#e9d5ff;display:block;margin-bottom:6px;">⭐ 4-4-2 Star Zone Bonuses (82+ OVR)</strong>
              Every <strong>82+ OVR</strong> star player in your Starting XI playing in their <strong>natural position</strong> grants a direct physics bonus in both live and simulated matches:<br>
              • <strong>🧤 Goalkeeper (GK - 1 Slot):</strong> Boosts backward retreat reflex speed by <strong>+20%</strong>.<br>
              • <strong>🛡️ Defenders (DEF - 4 Slots):</strong> Each star defender extends own-half ball holding time by <strong>+5%</strong> (up to <strong>+20%</strong> with 4 stars).<br>
              • <strong>⚙️ Midfielders (MID - 4 Slots):</strong> Each star midfielder increases shot curve and angle sharpness by <strong>+25%</strong> (up to <strong>+100%</strong>).<br>
              • <strong>🔥 Forwards (FWD - 2 Slots):</strong> Each star forward increases ball speed buildup per hit by <strong>+50%</strong> (0.05x → 0.075x → 0.10x with 2 stars, igniting Heatseeker twice as fast).
            </div>
            <div class="neg-box" style="border-color:#facc15;">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">🔥 Heatseeker Shots</strong>
              • Reaching <strong>2.00x</strong> (or <strong>1.85x</strong> in Snow) ignites the ball into <strong>Heatseeker</strong> mode with a gold-crimson flame trail.<br>
              • While active, the ball automatically curves toward the opponent's goal corners once it enters their half or bounces off a side wall.
            </div>
            <div class="neg-box" style="border-color:#ef4444;">
              <strong style="color:#fca5a5;display:block;margin-bottom:6px;">🟨🟥 Own-Half Holding Rule (Referee)</strong>
              • Keeping the ball in your own half fills the <strong>Referee Holding Meter</strong>. When full, a random outfield player receives a <strong>Yellow Card</strong> (or <strong>Red Card</strong> on a second offense) for time-wasting.<br>
              • <strong>Tier Tolerance:</strong> Tier 1 base limit is <strong>2.20s</strong>; lower tiers grant <strong>+0.15s</strong> per tier.
            </div>`
        },
        {
          id: 'national',
          label: '🌍 National Teams & Manager Career',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">👔 4 Career Modes, Dual Nationality & Reputation</strong>
              • <strong>Career Modes:</strong> Start your career in <strong>Club Only</strong>, <strong>National Team Only</strong>, <strong>Club + National Team</strong>, or <strong>💼 Start Unemployed</strong> mode.<br>
              • <strong>Local & Global Reputation:</strong> Your <strong>Primary Nationality (30 Local Rep)</strong> and optional <strong>Secondary Nationality (20 Local Rep)</strong> boost job interest from domestic clubs, while <strong>Global Rep (10)</strong> unlocks international clubs and national teams.
            </div>
            <div class="neg-box" style="border-color:#38bdf8;">
              <strong style="color:#7dd3fc;display:block;margin-bottom:6px;">📋 52-Man Selection Pool, 23-Man Squad & Submission Deadline</strong>
              • <strong>Selection Pool:</strong> Each nation's pool features its top <strong>10 GK, 16 DEF, 16 MID, and 10 FWD (52 players)</strong>, from which you select your official <strong>23-man</strong> squad.<br>
              • <strong>Mandatory Squad Submission:</strong> <strong>1 week before</strong> international fixtures, a mandatory squad submission notice appears (calendar simulation also pauses automatically). Once submitted, the squad locks for the match week; pre-match injury swaps are allowed during qualifiers, while <strong>no injury replacements are permitted once summer tournament finals begin</strong>.
            </div>
            <div class="neg-box" style="border-color:#22c55e;">
              <strong style="color:#86efac;display:block;margin-bottom:6px;">🏆 Continental Qualifiers & Summer Tournaments (May 31 – July 4)</strong>
              • <strong>Tournament Schedule:</strong> In World Cup (2002, 2006...) and European Championship (2004, 2008...) years, the club season concludes on <strong>May 31</strong>. Summer finals run from <strong>June 1 to July 4</strong>, and the new club season begins on <strong>July 5</strong>.<br>
              • <strong>Cross-Group Knockouts:</strong> Top 2 teams from each group advance into cross-group knockout ties (A1 vs B2, B1 vs A2...); every international match can be played live on the Air Hockey pitch or simulated.
            </div>
            <div class="neg-box" style="border-color:#facc15;">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">📩 Performance-Based Job Offers & Resignation</strong>
              • <strong>Realistic Club Offers:</strong> AI clubs sitting in the top 3 or meeting expectations never sack their manager; offers arrive only from <strong>underperforming clubs</strong> or vacant national teams matching your reputation.<br>
              • <strong>Preview & Resign:</strong> Inspect a club's budget, wage bill, board expectations, and squad before signing, or resign from your current role anytime in the <strong>👔 Manager</strong> tab.
            </div>`
        },
        {
          id: 'weather',
          label: '🌦️ Seasons & Weather',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">📅 Season Calendar & Windows</strong>
              • <strong>July – August (Summer Window):</strong> Starts with 2 pre-season weeks followed by league kickoffs and European qualifiers.<br>
              • <strong>January (Winter Break & Mid-Season Window):</strong> Includes a 3-week winter break, open transfer window, and <strong>Bosman</strong> pre-contracts for players with ≤1 year left.<br>
              • <strong>Match & Window Finances:</strong> Squad wages and TV/Sponsorship income are processed at the start of the Summer and Winter windows; all clubs (including AI) earn <strong>Home Gate</strong> and <strong>Win/Draw Bonuses</strong> scaled by competition and reputation.
            </div>
            <div class="neg-box" style="border-color:#38bdf8;">
              <strong style="color:#7dd3fc;display:block;margin-bottom:6px;">❄️🌧️☀️ Weather Effects</strong>
              • <strong>🌤️ Ideal Weather:</strong> Standard match physics.<br>
              • <strong>❄️ Snow:</strong> Heavy pitch reduces paddle speed (<strong>-7%</strong>), GK retreat (<strong>-5%</strong>), and shot speed (<strong>-5%</strong>), while lowering the Heatseeker threshold to <strong>1.85x</strong> and turning the ball orange.<br>
              • <strong>🌧️ Rain:</strong> Slick turf boosts ball speed (<strong>+6% Shot</strong>) and slightly reduces GK retreat (<strong>-5%</strong>).<br>
              • <strong>☀️ Hot & Dry:</strong> Ball travels <strong>+5%</strong> faster, and heat fatigue slows your paddle by <strong>-4%</strong> after minute 70.
            </div>`
        },
        {
          id: 'squad',
          label: '📋 Squad, Roles & Bans',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">📊 Team OVR, Captaincy & Squad Roles</strong>
              • Team OVR combines <strong>88% Starting XI average</strong> + <strong>12% Top 5 Bench players average</strong>.<br>
              • <strong>Captaincy Bonus (©️):</strong> Your designated captain gives a <strong>+1 OVR</strong> leadership boost while on the pitch (+0.6 if under age 25).<br>
              • <strong>Squad Role & Unhappiness:</strong> Key/First Team players or under-30 prospects left on the bench develop <strong>⚠️ Role Unhappiness</strong> and will eventually request a transfer. Offering a lower squad role increases wage demands, while promising a higher role boosts acceptance.
            </div>
            <div class="neg-box" style="border-color:#22c55e;">
              <strong style="color:#86efac;display:block;margin-bottom:6px;">🔋 Fitness, Injuries & Competition-Specific Bans</strong>
              • Playing matches drains <strong>7–23 fitness</strong>. Players below <strong>75 fitness</strong> suffer OVR penalties, and players below <strong>50 fitness</strong> cannot play.<br>
              • <strong>Calendar-Based Injury Recovery:</strong> Injury durations are tracked in <strong>real calendar days</strong> (including winter breaks and bye weeks). Players returning from long injuries (3+ weeks) return at <strong>60–70%</strong> fitness, while minor injuries return at <strong>75–85%</strong>.<br>
              • <strong>Competition-Specific Suspensions:</strong> Cards apply strictly to the competition where they were earned (<strong>4 Yellows</strong> in League, <strong>3 Yellows</strong> in Cup/CL/UEFA, or any <strong>Red Card</strong> = 1-match ban in that tournament only).
            </div>`
        },
        {
          id: 'transfer',
          label: '💼 Transfers, Negotiations & Debt Rules',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">📤 Outgoing Offers, Pre-Agreements & 4-Step Talks</strong>
              • <strong>1-Week Offer Reply:</strong> Buy, loan, and swap offers sent to clubs go to <strong>📤 Outgoing Offers</strong> and resolve after <strong>1 week</strong>. Rival clubs may enter a bidding war during that week.<br>
              • <strong>Deadline Pre-Agreements:</strong> If an offer accepted on the final week is signed after the window closes, the player joins on the <strong>opening day of the next transfer window</strong>.<br>
              • <strong>Player Patience (4 Offers):</strong> Each rejected contract offer lowers the player's patience (<strong>2nd Offer → 3rd Offer → 4th Final Offer</strong>). If the 4th offer fails, talks collapse.<br>
              • <strong>Agent Offers (🎩):</strong> Free agents who remain unattached for 1 season lower their demands and are pitched via <strong>🎩 Agent Offers</strong>; players unattached for <strong>2 full seasons</strong> retire.
            </div>
            <div class="neg-box" style="border-color:#a855f7;">
              <strong style="color:#e9d5ff;display:block;margin-bottom:6px;">🌟 Squad Limits, Foreign Ban & Reputation Caps</strong>
              • <strong>Owned & Loan Quotas:</strong> Maintain at least <strong>16 owned players</strong> and at most <strong>5 loaned-in players</strong> per season (6-month or 1-year loans available).<br>
              • <strong>Tier 3 & 4 Foreign Ban:</strong> Clubs in Tier 3 and Tier 4 leagues cannot sign or loan foreign players.<br>
              • <strong>Reputation Caps (80 / 83 / 97):</strong> Domestic titles cap reputation at <strong>80</strong>, and European knockout progress caps at <strong>83</strong>. Reaching <strong>84–97</strong> elite world reputation requires winning the <strong>Champions League or UEFA Cup</strong>.
            </div>
            <div class="neg-box" style="border-color:#38bdf8;">
              <strong style="color:#7dd3fc;display:block;margin-bottom:6px;">✂️ Contract Termination & Forced Transfer Listing</strong>
              • In the Finances tab, negotiate mutual contract terminations based on remaining wages (<strong>Age 33+ 50%</strong>, <strong>30–32 33%</strong>, <strong>Under 30 25%</strong>; 3 attempts).<br>
              • Players demanding a transfer who remain unsold start the next season on a <strong>locked transfer list</strong> until sold or convinced to sign a new contract. Rejecting 2+ incoming offers makes the player refuse contract renewals.
            </div>
            <div class="neg-box" style="border-color:#ef4444;">
              <strong style="color:#fca5a5;display:block;margin-bottom:6px;">🚨 Debt, Financial Bailout (-3 Pts) & Sacking</strong>
              • If wage deductions push your balance into debt during a transfer window, calendar simulation automatically stops so you can sell or release players.<br>
              • <strong>Window-Close Bailout:</strong> Remaining in debt when the window closes triggers a <strong>-3 League Points</strong> and <strong>-3 Reputation</strong> penalty; debt reaching <strong>100% of your season-start budget</strong> results in immediate sacking.
            </div>`
        }
      ]
    }
  };

  FGM.Guidebook = {
    activeTab: 'match',

    getTexts() {
      return GUIDE_DATA[FGM.lang] || GUIDE_DATA.en;
    },

    injectHeaderButtons() {
      const bar = document.querySelector('.header-actions');
      if (!bar || document.getElementById('btnOpenGuidebook')) return;

      const t = this.getTexts();

      const btnGuide = document.createElement('button');
      btnGuide.id = 'btnOpenGuidebook';
      btnGuide.textContent = t.btnGuide;
      btnGuide.onclick = () => this.openModal();

      const btnImport = document.createElement('button');
      btnImport.id = 'btnImportSaveFile';
      btnImport.textContent = t.btnImport;

      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.id = 'importSaveFileInput';
      fileInput.accept = '.json,application/json';
      fileInput.className = 'hidden';
      fileInput.onchange = e => this.importSaveFile(e);

      btnImport.onclick = async () => {
        if (window.showOpenFilePicker) {
          try {
            const [handle] = await window.showOpenFilePicker({
              types: [{
                description: 'FGM Save File (.json)',
                accept: { 'application/json': ['.json'] }
              }]
            });
            const file = await handle.getFile();
            const text = await file.text();
            if (this.applyImportedJson(text, handle)) return;
          } catch (err) {
            if (err && err.name === 'AbortError') return;
          }
        }
        fileInput.click();
      };

      const soundBtn = document.getElementById('btnSound');
      if (soundBtn) {
        bar.insertBefore(btnGuide, soundBtn);
        bar.insertBefore(btnImport, soundBtn);
        bar.insertBefore(fileInput, soundBtn);
      } else {
        bar.appendChild(btnGuide);
        bar.appendChild(btnImport);
        bar.appendChild(fileInput);
      }
    },

    refreshButtonLabels() {
      const t = this.getTexts();
      const g = document.getElementById('btnOpenGuidebook');
      const im = document.getElementById('btnImportSaveFile');
      if (g) g.textContent = t.btnGuide;
      if (im) im.textContent = t.btnImport;
    },

    openModal() {
      const modal = document.getElementById('transferModal');
      const body = document.getElementById('transferModalBody');
      if (!modal || !body) return;

      const render = () => {
        const t = this.getTexts();
        const curTab = t.tabs.find(x => x.id === this.activeTab) || t.tabs[0];
        body.innerHTML = `
          <h2>${t.title}</h2>
          <div class="pill-tabs" style="margin-bottom:12px;">
            ${t.tabs.map(tab => `<button type="button" class="tab-btn ${tab.id === curTab.id ? 'active' : ''}" data-gtab="${tab.id}">${tab.label}</button>`).join('')}
          </div>
          <div style="max-height:60vh;overflow-y:auto;padding-right:4px;line-height:1.5;">
            ${curTab.html}
          </div>
          <div class="modal-actions">
            <button type="button" id="btnCloseGuideModal" class="primary">${FGM.L('btnClose')}</button>
          </div>`;

        body.querySelectorAll('button[data-gtab]').forEach(b => {
          b.onclick = () => {
            this.activeTab = b.dataset.gtab;
            render();
          };
        });
        document.getElementById('btnCloseGuideModal').onclick = () => modal.classList.add('hidden');
      };

      modal.classList.remove('hidden');
      render();
    },

    applyImportedJson(text, fileHandle = null) {
      const t = this.getTexts();
      try {
        const parsed = JSON.parse(text);
        if (!parsed || !parsed.clubs || !parsed.players || (!parsed.userClubId && !parsed.manager && !parsed.national)) {
          throw new Error('Invalid structure');
        }
        if (FGM.Career && FGM.Career.importSaveFromJson) {
          FGM.Career.importSaveFromJson(text);
          FGM.Career._saveFileHandle = fileHandle;
          const st = FGM.Career.state;
          const uCl = FGM.Career.getUserClub();
          const nid = Number(st?.manager?.natTeamId) || 0;
          const label = uCl ? uCl.name : (nid ? FGM.Career.getNationName(nid) : (st?.manager?.name || 'Manager'));
          FGM.Utils.showToast(t.toastImportOk, `${label} • ${st.yearLabel}`);
          if (FGM.UI && FGM.UI.Hub) FGM.UI.Hub.show();
          return true;
        }
        throw new Error('Career module missing');
      } catch {
        FGM.Utils.showToast(t.toastImportErr, '');
        return false;
      }
    },

    importSaveFile(e) {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;

      const reader = new FileReader();
      reader.onload = ev => {
        this.applyImportedJson(String(ev.target.result || ''), null);
      };
      reader.readAsText(file, 'utf-8');
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    FGM.Guidebook.injectHeaderButtons();
    const langSel = document.getElementById('langSelect');
    if (langSel) {
      langSel.addEventListener('change', () => {
        FGM.lang = langSel.value;
        FGM.Guidebook.refreshButtonLabels();
      });
    }
  });
})(window.FGM);
