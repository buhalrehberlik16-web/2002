window.FGM = window.FGM || {};

(function (FGM) {
  const SAVE_KEY = 'fgm2002_career_v2';

  const GUIDE_DATA = {
    tr: {
      btnGuide: '📖 Kural Kitabı',
      btnExport: '📤 Yedek İndir',
      btnImport: '📥 Yedek Yükle',
      toastNoSave: 'İndirilecek kayıtlı kariyer bulunamadı!',
      toastExportOk: '📤 Kariyer Yedeği İndirildi',
      toastImportOk: '📥 Kariyer Yedeği Yüklendi!',
      toastImportErr: '❌ Geçersiz veya bozuk kayıt dosyası!',
      title: '📖 2001–02 Avrupa Kulüpler Ligi — Kural Kitabı & Rehber',
      tabs: [
        {
          id: 'match',
          label: '⚽ Maç, Çubuk & Heatseeker',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">🕹️ Raket (Çubuk) Fiziği ve Kontrol</strong>
              • <strong>Genişlik & Hız:</strong> Raketinin genişliği (56–116 px) ve maksimum hızı, sahadaki <strong>canlı takım OVR</strong> değerine göre belirlenir. Kırmızı kart görmek canlı OVR'yi <strong>-8</strong> düşürür ve çubuğunu küçültüp yavaşlatır.<br>
              • <strong>Geri Çekilme Hızı (Kaleci Etkisi):</strong> Raketi ileri sürerken tam hızda hareket edersin; ancak <strong>geriye (kalene doğru)</strong> çekerken hızın <strong>İlk 11 Kalecinin (KL) OVR</strong> değerine göre sınırlandırılır. Yıldız kaleciler (82+ OVR) ekstra +%20 geri çekilme refleksi sağlar.<br>
              • <strong>Vuruş Açısı:</strong> Çubuğun orta bölgesi düz ve kontrollü pas/şut çıkarırken, sağ ve sol uç köşeleri topa keskin çapraz açı verir.
            </div>
            <div class="neg-box" style="border-color:#facc15;">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">🔥 Heatseeker (Isı Güdümlü Şut)</strong>
              • Her başarılı raket temasında topun hız çarpanı <strong>+0.05x</strong> artar.<br>
              • Hız çarpanı <strong>2.00x</strong> eşiğine (Karlı havada <strong>1.85x</strong>) ulaştığında top altın-kırmızı alev izi bırakarak <strong>Heatseeker (Isı Güdümlü)</strong> moduna geçer.<br>
              • Heatseeker aktifken top rakip yarı sahaya geçtiğinde veya yan duvardan sektiğinde <strong>otomatik olarak rakip kalenin köşelerine doğru kavis alır</strong>. Ralli uzadıkça (6+ vuruş) top kalenin en uzak köşelerine yönelir.
            </div>
            <div class="neg-box" style="border-color:#ef4444;">
              <strong style="color:#fca5a5;display:block;margin-bottom:6px;">🟨🟥 Yarı Sahada Top Tutma Kuralı (Hakem)</strong>
              • Top kendi yarı sahanda kaldığı sürece sağ paneldeki <strong>Hakem Sayacı</strong> dolar.<br>
              • Süre dolduğunda hakem zaman geçirme nedeniyle rastgele bir oyuncuna <strong>Sarı Kart</strong>, aynı oyuncuya ikinci kez denk gelirse <strong>Kırmızı Kart</strong> verir ve topu rakip yarı sahaya gönderir.<br>
              • <strong>Lig Kademesi Toleransı:</strong> 1. Lig'de limit <strong>1.90 sn</strong>'dir. Alt liglerde her kademe için <strong>+0.15 sn</strong> ek tolerans tanınır (2. Lig: 2.05 sn, 3. Lig: 2.20 sn, 4. Lig: 2.35 sn).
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
              • <strong>Maaş Kesintileri:</strong> Kadro maaşları ve TV/Sponsorluk gelirleri her hafta değil, <strong>Yaz ve Kış transfer dönemlerinin başında</strong> tek seferde kasaya işlenir.
            </div>
            <div class="neg-box" style="border-color:#38bdf8;">
              <strong style="color:#7dd3fc;display:block;margin-bottom:6px;">❄️🌧️☀️ Hava Koşullarının Maça Etkisi</strong>
              Hava durumu ev sahibi ülkenin iklim kuşağına (Kuzey/Soğuk, Ilıman, Akdeniz) ve maç tarihine göre belirlenir:<br>
              • <strong>🌤️ İdeal Hava:</strong> Standart fizik kuralları geçerlidir.<br>
              • <strong>❄️ Karlı Hava:</strong> Zemin ağırlaşır; raket hızı <strong>-%7</strong>, kaleci geri çekilmesi <strong>-%5</strong> ve şut hızı <strong>-%5</strong> düşer. Buna karşılık Heatseeker eşiği <strong>1.85x</strong> seviyesine iner (top daha çabuk alev alır) ve top turuncu renge döner.<br>
              • <strong>🌧️ Yağmurlu Hava:</strong> Islak zeminde top hızlanır (<strong>+%6 Şut Hızı</strong>), kaleci geri dönüşü <strong>-%5</strong> zorlaşır.<br>
              • <strong>☀️ Sıcak Hava (Yaz):</strong> Top <strong>+%5</strong> daha hızlı gider; ancak <strong>70. dakikadan itibaren</strong> sıcaktan dolayı raket hızın <strong>-%4</strong> düşer.
            </div>`
        },
        {
          id: 'squad',
          label: '📋 Takım OVR, Kaptan & Kondisyon',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">📊 Takım Overall (OVR) Nasıl Hesaplanır?</strong>
              • Takım OVR puanı <strong>%88 İlk 11 ortalaması</strong> + <strong>%12 Yedek kulübesindeki en iyi 5 oyuncunun ortalaması</strong> ile hesaplanır.<br>
              • <strong>Kaptanlık Bonusu (©️):</strong> İlk 11'de seçtiğin kaptan sahada olduğu sürece takıma <strong>+1 OVR</strong> (25 yaş altıysa +0.6 OVR) liderlik bonusu kazandırır.<br>
              • <strong>Yanlış Mevki Cezası:</strong> Oyuncuyu kendi mevkisi dışında oynatmak OVR düşürür (Komşu mevki: <strong>-6</strong>, DEF↔FV arası: <strong>-14</strong>, Kaleci↔Saha içi: <strong>-28</strong>).
            </div>
            <div class="neg-box" style="border-color:#22c55e;">
              <strong style="color:#86efac;display:block;margin-bottom:6px;">🔋 Kondisyon, Sakatlık ve Cezalar</strong>
              • Maç oynayan oyuncular yaşlarına göre her maç <strong>7–23 puan</strong> kondisyon kaybeder. Kondisyonu <strong>75'in altına</strong> inen oyuncular performans cezası alır; <strong>50'nin altına</strong> düşenler ise maça çıkamaz.<br>
              • Maç oynamayan yedekler her hafta dinlenerek kondisyon toplar.<br>
              • Ligde <strong>4 Sarı Kart</strong> biriktiren veya <strong>Kırmızı Kart</strong> gören oyuncu 1 maç cezalı duruma düşer.
            </div>`
        },
        {
          id: 'transfer',
          label: '💼 Transfer, İtibar & Kiralık',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">🌟 Transferde İtibar (Repütasyon) Neden Önemli?</strong>
              • Her oyuncunun kendi prestij beklentisi vardır. Kulübünün itibarı (ve liginin UEFA katsayı sırası) oyuncunun seviyesinin çok altındaysa, bütçen yetse bile oyuncu teklifini reddeder.<br>
              • <strong>Top 5 Lig Kuralı:</strong> UEFA sıralamasında ilk 5'te yer alan liglerdeki 85+ OVR süperstarlar, ilk 5 lig dışındaki kulüplere (itibarı 87+ değilse) transfer olmayı veya kiralık gitmeyi kabul etmez.<br>
              • <strong>İtibar Artırma:</strong> Lig şampiyonluğu, üst lige yükselme, ulusal kupa zaferi ve Avrupa kupalarında tur atlamak kulüp itibarını kalıcı olarak yükseltir.
            </div>
            <div class="neg-box" style="border-color:#38bdf8;">
              <strong style="color:#7dd3fc;display:block;margin-bottom:6px;">🤝 Kiralık ve Bosman Kuralları</strong>
              • <strong>Kiralık Türleri:</strong> Kulüpler genç oyuncuları (≤23 yaş) <em>Gelişim Kiralığı</em> (0 € ücret + %50+ maaş) ile kolayca verirken, yüksek maaşlı yedeklerde %85+ maaş paylaşımı, değerli oyuncularda ise kiralama bedeli ister.<br>
              • <strong>Sezon Sonu Dönüş:</strong> Kiralık oyuncular sezon sonunda asıl kulüplerine döner. Asıl kulübü veritabanında olmayan (<code>EXT</code>) kiralıklar 1 sezon kendi ülkelerinde oynayıp gelişir ve sonraki sezon serbest oyuncu havuzuna katılır.<br>
              • <strong>Bosman Kuralı:</strong> Ocak ayından itibaren sözleşmesinin son yılındaki oyunculara bonservis ödemeden imza parasıyla ön-sözleşme imzalatabilirsin; oyuncu 1 Temmuz'da kadrona katılır.
            </div>`
        }
      ]
    },
    en: {
      btnGuide: '📖 Rulebook',
      btnExport: '📤 Export Save',
      btnImport: '📥 Import Save',
      toastNoSave: 'No saved career found to export!',
      toastExportOk: '📤 Career Backup Downloaded',
      toastImportOk: '📥 Career Backup Loaded!',
      toastImportErr: '❌ Invalid or corrupted save file!',
      title: '📖 2001–02 European Club League — Rulebook & Guide',
      tabs: [
        {
          id: 'match',
          label: '⚽ Match, Paddle & Heatseeker',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">🕹️ Paddle Physics & Controls</strong>
              • <strong>Width & Speed:</strong> Your paddle width (56–116 px) and top speed scale with your <strong>live team OVR</strong>. Receiving a red card drops live OVR by <strong>-8</strong>, shrinking and slowing your paddle.<br>
              • <strong>Retreat Speed (GK Impact):</strong> Moving forward uses full speed, while <strong>retreating toward your goal</strong> is capped by your <strong>Starting GK's OVR</strong>. Star keepers (82+ OVR) grant a +20% retreat reflex bonus.<br>
              • <strong>Shot Angles:</strong> The center of the paddle hits straight/controlled passes, while the outer edges produce sharp diagonal angles.
            </div>
            <div class="neg-box" style="border-color:#facc15;">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">🔥 Heatseeker Shots</strong>
              • Every paddle hit increases the ball speed multiplier by <strong>+0.05x</strong>.<br>
              • Reaching <strong>2.00x</strong> (or <strong>1.85x</strong> in Snow) ignites the ball into <strong>Heatseeker</strong> mode with a gold-crimson flame trail.<br>
              • While active, the ball automatically curves toward the opponent's goal corners once it enters their half or bounces off a side wall. Longer rallies (6+ hits) aim closer to the far corners.
            </div>
            <div class="neg-box" style="border-color:#ef4444;">
              <strong style="color:#fca5a5;display:block;margin-bottom:6px;">🟨🟥 Own-Half Holding Rule (Referee)</strong>
              • Keeping the ball in your own half fills the <strong>Referee Holding Meter</strong>.<br>
              • When full, a random outfield player receives a <strong>Yellow Card</strong> (or <strong>Red Card</strong> on a second offense) for time-wasting, and the ball is cleared forward.<br>
              • <strong>Tier Tolerance:</strong> Tier 1 limit is <strong>1.90s</strong>. Lower tiers grant <strong>+0.15s</strong> per tier (Tier 2: 2.05s, Tier 3: 2.20s, Tier 4: 2.35s).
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
              Weather is generated based on the home country's climate zone and match date:<br>
              • <strong>🌤️ Ideal Weather:</strong> Standard match physics.<br>
              • <strong>❄️ Snow:</strong> Heavy pitch reduces paddle speed (<strong>-7%</strong>), GK retreat (<strong>-5%</strong>), and shot speed (<strong>-5%</strong>), while lowering the Heatseeker threshold to <strong>1.85x</strong> and turning the ball orange.<br>
              • <strong>🌧️ Rain:</strong> Slick turf boosts ball speed (<strong>+6% Shot</strong>) and slightly reduces GK retreat (<strong>-5%</strong>).<br>
              • <strong>☀️ Hot & Dry:</strong> Ball travels <strong>+5%</strong> faster, and heat fatigue slows your paddle by <strong>-4%</strong> after minute 70.
            </div>`
        },
        {
          id: 'squad',
          label: '📋 Team OVR, Captain & Fitness',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">📊 How Team OVR is Calculated</strong>
              • Team OVR combines <strong>88% Starting XI average</strong> + <strong>12% Top 5 Bench players average</strong>.<br>
              • <strong>Captaincy Bonus (©️):</strong> Your designated captain gives a <strong>+1 OVR</strong> leadership boost while on the pitch (+0.6 if under age 25).<br>
              • <strong>Out-of-Position Penalty:</strong> Playing out of position reduces effective OVR (Adjacent: <strong>-6</strong>, DEF↔FV: <strong>-14</strong>, GK↔Outfield: <strong>-28</strong>).
            </div>
            <div class="neg-box" style="border-color:#22c55e;">
              <strong style="color:#86efac;display:block;margin-bottom:6px;">🔋 Fitness, Injuries & Bans</strong>
              • Playing matches drains <strong>7–23 fitness</strong> depending on age. Players below <strong>75 fitness</strong> suffer OVR penalties, and players below <strong>50 fitness</strong> are unavailable.<br>
              • Benched players recover fitness each week. Accumulating <strong>4 Yellow Cards</strong> in the league or receiving a <strong>Red Card</strong> triggers a 1-match suspension.
            </div>`
        },
        {
          id: 'transfer',
          label: '💼 Transfers, Reputation & Loans',
          html: `
            <div class="neg-box">
              <strong style="color:var(--gold);display:block;margin-bottom:6px;">🌟 Why Club Reputation Matters</strong>
              • Every player has a prestige threshold. If your club reputation and league UEFA rank are too low, players will reject offers even if you have the budget.<br>
              • <strong>Top 5 League Rule:</strong> Superstars (85+ OVR) in UEFA Top 5 leagues refuse transfers or loans outside the Top 5 unless the buyer has 87+ reputation.<br>
              • <strong>Growing Reputation:</strong> Winning titles, promotions, domestic cups, and European knockout ties permanently boosts your club's reputation.
            </div>
            <div class="neg-box" style="border-color:#38bdf8;">
              <strong style="color:#7dd3fc;display:block;margin-bottom:6px;">🤝 Loans & Bosman Rules</strong>
              • <strong>Loan Stances:</strong> Clubs loan youth prospects (≤23) for €0 fee + 50%+ wages, expect 85%+ wage cover for high-earners, and demand a loan fee for key squad assets.<br>
              • <strong>Season-End Returns:</strong> Loaned players return to their parent clubs at season end. External loans (<code>EXT</code>) spend 1 season developing abroad before entering Free Agency.<br>
              • <strong>Bosman Rule:</strong> Starting in January, sign players in their final contract year for €0 transfer fee plus a signing bonus; they join on July 1st.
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

      const btnExport = document.createElement('button');
      btnExport.id = 'btnExportSaveFile';
      btnExport.textContent = t.btnExport;
      btnExport.onclick = () => this.exportSaveFile();

      const btnImport = document.createElement('button');
      btnImport.id = 'btnImportSaveFile';
      btnImport.textContent = t.btnImport;

      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.id = 'importSaveFileInput';
      fileInput.accept = '.json,application/json';
      fileInput.className = 'hidden';
      fileInput.onchange = e => this.importSaveFile(e);

      btnImport.onclick = () => fileInput.click();

      const soundBtn = document.getElementById('btnSound');
      if (soundBtn) {
        bar.insertBefore(btnGuide, soundBtn);
        bar.insertBefore(btnExport, soundBtn);
        bar.insertBefore(btnImport, soundBtn);
        bar.insertBefore(fileInput, soundBtn);
      } else {
        bar.appendChild(btnGuide);
        bar.appendChild(btnExport);
        bar.appendChild(btnImport);
        bar.appendChild(fileInput);
      }
    },

    refreshButtonLabels() {
      const t = this.getTexts();
      const g = document.getElementById('btnOpenGuidebook');
      const ex = document.getElementById('btnExportSaveFile');
      const im = document.getElementById('btnImportSaveFile');
      if (g) g.textContent = t.btnGuide;
      if (ex) ex.textContent = t.btnExport;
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

    exportSaveFile() {
      const t = this.getTexts();
      if (FGM.Career && FGM.Career.state) FGM.Career.save();
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) {
        FGM.Utils.showToast(t.toastNoSave, '');
        return;
      }
      const clubShort = FGM.Career?.getUserClub()?.short || 'CAREER';
      const yr = (FGM.Career?.state?.yearLabel || '2001_02').replace(/[^0-9]/g, '_');
      const fileName = `FGM2002_${clubShort}_${yr}.json`;

      const blob = new Blob([raw], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      FGM.Utils.showToast(t.toastExportOk, fileName);
    },

    importSaveFile(e) {
      const t = this.getTexts();
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;

      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const text = String(ev.target.result || '');
          const parsed = JSON.parse(text);
          if (!parsed || !parsed.clubs || !parsed.players || !parsed.userClubId) {
            throw new Error('Invalid structure');
          }
          localStorage.setItem(SAVE_KEY, text);
          if (FGM.Career && FGM.Career.load()) {
            FGM.Utils.showToast(t.toastImportOk, `${FGM.Career.getUserClub()?.name || ''} • ${FGM.Career.state.yearLabel}`);
            if (FGM.UI && FGM.UI.Hub) FGM.UI.Hub.show();
          } else {
            throw new Error('Hydrate failed');
          }
        } catch {
          FGM.Utils.showToast(t.toastImportErr, '');
        }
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
