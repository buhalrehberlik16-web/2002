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
              İlk 11'de <strong>kendi doğal mevkisinde</strong> oynayan her <strong>82+ OVR</strong> yıldız oyuncu takım fiziğine doğrudan bonus sağlar:<br>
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
              • <strong>Lig Kademesi Toleransı:</strong> 1. Lig'de baz limit <strong>2.00 sn</strong>'dir; alt liglerde her kademe için <strong>+0.15 sn</strong> ek tolerans tanınır.
            </div>`
        },
        {
          id: 'weather',
          label: '🌦️ Mevsimler & Hava Durumu',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">📅 Sezon Takvimi ve Dönemler</strong>
              • <strong>Temmuz – Ağustos (Yaz Transferi):</strong> İlk 2 hafta sezon öncesi hazırlık dönemidir, ardından ligler ve Avrupa ön elemeleri başlar.<br>
              • <strong>Ocak (Kış Tatili & Ara Transfer):</strong> Ocak ayında 3 haftalık kış tatili ve ara transfer penceresi açılır. Aynı zamanda sözleşmesinin bitimine ≤6 ay kalan oyuncularla <strong>Bosman</strong> ön-sözleşmesi imzalanabilir.<br>
              • <strong>Maaş Kesintileri:</strong> Kadro maaşları ve TV/Sponsorluk gelirleri <strong>Yaz ve Kış transfer dönemlerinin başında</strong> kasaya işlenir.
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
          label: '📋 Kadro, Sağlık & Cezalar',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">📊 Takım OVR, Kaptanlık & İkincil Mevki</strong>
              • Takım OVR puanı <strong>%88 İlk 11 ortalaması</strong> + <strong>%12 Yedek kulübesindeki en iyi 5 oyuncunun ortalaması</strong> ile hesaplanır.<br>
              • <strong>Kaptanlık Bonusu (©️):</strong> İlk 11'de seçtiğin kaptan sahada olduğu sürece takıma <strong>+1 OVR</strong> (25 yaş altıysa +0.6 OVR) liderlik bonusu kazandırır.<br>
              • <strong>Mevki Cezası:</strong> Doğal mevkisinde oynayan oyuncu ceza almaz. Çift mevkili oyuncular ikincil mevkisinde daha düşük ceza alırken; uyumsuz mevkilerde <strong>-8 ile -28</strong> arası OVR düşüşü yaşanır.
            </div>
            <div class="neg-box" style="border-color:#22c55e;">
              <strong style="color:#86efac;display:block;margin-bottom:6px;">🔋 Kondisyon, Sakatlık & Turnuva Bazlı Cezalar</strong>
              • Maç oynayan oyuncular her maç <strong>7–23 puan</strong> kondisyon kaybeder. Kondisyonu <strong>75'in altına</strong> inenler performans cezası alır; <strong>50'nin altına</strong> düşenler maça çıkamaz.<br>
              • <strong>Takvim Bazlı Sakatlık İyileşmesi:</strong> Sakatlık süreleri maç sayısına değil <strong>takvimdeki gerçek gün sayısına</strong> bağlıdır (kış tatili ve maçsız haftalarda da iyileşme sürer). Uzun süreli sakatlıklardan (3+ hafta) dönen oyuncular <strong>%60–70</strong>, hafif sakatlıklardan dönenler <strong>%75–85</strong> kondisyonla sahalara döner.<br>
              • <strong>Turnuva Bazlı Kart Cezaları:</strong> Her kart yalnızca görüldüğü turnuvada geçerlidir (Ligde <strong>4 Sarı</strong>, Kupa/CL/UEFA'da <strong>3 Sarı</strong> veya <strong>Kırmızı Kart</strong> = o turnuvada 1 maç ceza). Şampiyonlar Ligi'nde cezalı olan oyuncu hafta sonu lig maçında oynayabilir.
            </div>`
        },
        {
          id: 'transfer',
          label: '💼 Transfer, Fesih & Mali Kurallar',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">🌟 Kadro Sınırları, Kiralık & İnatçı Oyuncular</strong>
              • <strong>Kadro & Kiralık Kotası:</strong> Kadroda en az <strong>16 bonservisli oyuncu</strong> bulunmalıdır (kiralıklar sayılmaz) ve aynı sezonda en fazla <strong>5 kiralık oyuncu</strong> alınabilir.<br>
              • <strong>İnatçı / Emekli Oyuncular (🚫):</strong> Yaşı ilerlemiş (33+) veya sezon sonu futbolu bırakacak oyuncuların bir kısmı o sezon boyunca <strong>transfer, kiralık veya sözleşme feshini kesinlikle reddeder</strong>.<br>
              • <strong>Top 5 Lig & İtibar:</strong> UEFA ilk 5 ligindeki 85+ süperstarlar itibar 87+ olmadıkça ilk 5 lig dışına gitmez.
            </div>
            <div class="neg-box" style="border-color:#38bdf8;">
              <strong style="color:#7dd3fc;display:block;margin-bottom:6px;">✂️ Karşılıklı Sözleşme Feshi Pazarlığı</strong>
              • Finans ekranından sözleşmeli oyunculara fesih tazminatı teklif edebilirsin. Oyuncular kalan toplam maaş alacakları üzerinden pazarlığa başlar: <strong>33+ yaş (%50)</strong>, <strong>30–32 yaş (%33)</strong>, <strong>30 yaş altı (%25)</strong>.<br>
              • Gizli kabul eşiği üzerinden <strong>3 deneme hakkın</strong> vardır. 3 denemede anlaşma sağlanamazsa oyuncu görüşmeyi sonlandırır ve <strong>4 hafta (1 ay)</strong> boyunca yeniden fesih teklifi yapılamaz.
            </div>
            <div class="neg-box" style="border-color:#ef4444;">
              <strong style="color:#fca5a5;display:block;margin-bottom:6px;">🚨 Borç Durumu, Mali İhlal (-3 Puan) & Kovulma</strong>
              • Transfer dönemi açıldığında maaş ödemeleri nedeniyle kasa eksiye düşerse simülasyon otomatik durur ve oyuncu satarak/feshederek kasayı artıya geçirmen beklenir.<br>
              • <strong>Mali Kurtarma Yaptırımı:</strong> Transfer penceresi kapandığında kasa hâlâ eksiyse oyun kilitlenmez; ancak federasyon <strong>-3 Puan Silme</strong> ve <strong>-3 Kulüp İtibarı</strong> cezası keser.<br>
              • <strong>Yönetim Yaptırımı:</strong> Oluşan mali zarar <em>sezon başı bütçenin</em> <strong>%100'üne ulaşırsa yönetim seni doğrudan kovar</strong>; <strong>%50'si kadarsa</strong> güven kovulma eşiğine iner; <strong>%25 ve altındaysa</strong> zararın oranında yönetim güveni düşer.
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
              Every <strong>82+ OVR</strong> star player in your Starting XI playing in their <strong>natural position</strong> grants a direct physics bonus:<br>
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
              • <strong>Tier Tolerance:</strong> Tier 1 base limit is <strong>2.00s</strong>; lower tiers grant <strong>+0.15s</strong> per tier.
            </div>`
        },
        {
          id: 'weather',
          label: '🌦️ Seasons & Weather',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">📅 Season Calendar & Windows</strong>
              • <strong>July – August (Summer Window):</strong> Starts with 2 pre-season weeks followed by league kickoffs and European qualifiers.<br>
              • <strong>January (Winter Break & Mid-Season Window):</strong> Includes a 3-week winter break, open transfer window, and <strong>Bosman</strong> pre-contracts for players with ≤6 months left.<br>
              • <strong>Wage Deductions:</strong> Squad wages and TV/Sponsorship income are processed once at the start of the <strong>Summer and Winter windows</strong>.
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
          label: '📋 Squad, Health & Bans',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">📊 Team OVR, Captaincy & Secondary Positions</strong>
              • Team OVR combines <strong>88% Starting XI average</strong> + <strong>12% Top 5 Bench players average</strong>.<br>
              • <strong>Captaincy Bonus (©️):</strong> Your designated captain gives a <strong>+1 OVR</strong> leadership boost while on the pitch (+0.6 if under age 25).<br>
              • <strong>Position Penalty:</strong> Natural positions receive 0 penalty. Dual-position players take a reduced penalty in their secondary role, while mismatched roles incur <strong>-8 to -28</strong> OVR penalties.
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
          label: '💼 Transfers, Termination & Debt Rules',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">🌟 Squad Limits, Loans & Stubborn Veterans</strong>
              • <strong>Owned & Loan Quotas:</strong> You must maintain at least <strong>16 owned players</strong> (loans do not count) and can have at most <strong>5 loaned-in players</strong> per season.<br>
              • <strong>Refusing Exit (🚫):</strong> Some veterans (33+) or retiring players refuse all <strong>transfers, loans, and contract terminations</strong> for the entire season.<br>
              • <strong>Top 5 League Rule:</strong> Superstars (85+ OVR) in UEFA Top 5 leagues refuse moves outside the Top 5 unless the buyer has 87+ reputation.
            </div>
            <div class="neg-box" style="border-color:#38bdf8;">
              <strong style="color:#7dd3fc;display:block;margin-bottom:6px;">✂️ Mutual Contract Termination</strong>
              • In the Finances tab, you can negotiate a mutual termination with contracted players. Initial demands are based on total remaining contract wages: <strong>Age 33+ (50%)</strong>, <strong>Age 30–32 (33%)</strong>, <strong>Under 30 (25%)</strong>.<br>
              • You get <strong>3 negotiation attempts</strong> against a hidden acceptance threshold. If all 3 fail, talks collapse and termination is locked for <strong>4 weeks (1 month)</strong>.
            </div>
            <div class="neg-box" style="border-color:#ef4444;">
              <strong style="color:#fca5a5;display:block;margin-bottom:6px;">🚨 Debt, Financial Bailout (-3 Pts) & Sacking</strong>
              • If wage deductions push your balance into debt during a transfer window, calendar simulation automatically stops so you can sell or release players.<br>
              • <strong>Window-Close Bailout:</strong> If you remain in debt when the transfer window closes, the game prevents a soft-lock by resetting cash to €0, deducting <strong>-3 League Points</strong>, and lowering club reputation by <strong>-3</strong>.<br>
              • <strong>Board Punishment:</strong> If the debt reaches <strong>100% of your season-start budget</strong>, the board sacks you immediately; at <strong>50%+</strong>, confidence drops to the brink of sacking; at <strong>25% or less</strong>, confidence drops proportionally.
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
        if (!parsed || !parsed.clubs || !parsed.players || !parsed.userClubId) {
          throw new Error('Invalid structure');
        }
        if (FGM.Career && FGM.Career.importSaveFromJson) {
          FGM.Career.importSaveFromJson(text);
          FGM.Career._saveFileHandle = fileHandle;
          FGM.Utils.showToast(t.toastImportOk, `${FGM.Career.getUserClub()?.name || ''} • ${FGM.Career.state.yearLabel}`);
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
