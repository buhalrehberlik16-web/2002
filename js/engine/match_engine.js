window.FGM = window.FGM || {};

(function (FGM) {
  const { clamp } = FGM.Utils;

  let canvas, ctx;
  const W = 960, H = 1360, WALL_PAD = 20, GOAL_W = 330;
  const GOAL_L = (W - GOAL_W) / 2, GOAL_R = (W + GOAL_W) / 2;
  const GOAL_TOP_Y = 38, GOAL_BOT_Y = H - 38, POST_R = 11;
  const LANE_X = { LEFT: GOAL_L + 58, CENTER: W / 2, RIGHT: GOAL_R - 58 };

  FGM.MatchEngine = {
    active: false, state: 'IDLE', matchInfo: null, userClub: null, oppClub: null, kits: null,
    isAwayMatch: false,
    concurrent: { list: [], preSimMap: {} }, pScore: 0, aScore: 0, period: 'NORMAL',
    clockElapsed: 0, matchDuration: 45, etDuration: 15, pauseTimer: 0, rafId: null,
    lastTime: 0, lastRenderedLiveMin: -1,
    weather: { key: 'CLEAR', labelKey: 'weatherClear', padMult: 1, retreatMult: 1, shotMult: 1 },
    heatThreshold: 2.00, particles: [],

    userBaseOvr: 75, oppBaseOvr: 75, userGkOvr: 75, oppGkOvr: 75,
    userRedCards: 0, userYellowCount: 0, holdTimer: 0, holdLimit: 1.9, holdCooldown: 0,
    bannedPlayerIds: [], matchYellowIds: [], yellowPlayerIds: [],
    aiRedCards: 0, aiYellowCount: 0, aiHoldTimer: 0, aiHoldLimit: 2.2, aiHoldCooldown: 0,
    aiBannedPlayerIds: [], aiMatchYellowIds: [], aiYellowPlayerIds: [],
    kickoffSide: 'PLAYER', kickoffPending: false,

    player: { x: W / 2, y: H - 150, vx: 0, vy: 0, targetX: W / 2, targetY: H - 150, w: 84, h: 20, hitCd: 0 },
    ai: { x: W / 2, y: 150, vx: 0, vy: 0, w: 84, h: 20, hitCd: 0, tacticKey: 'tacBal', aimBias: 0 },
    ball: { x: W / 2, y: H / 2, vx: 0, vy: 0, r: 13, baseSpeed: 640, mult: 1.0, heatHits: 0, angle: 0, lastTouch: null, bouncedWall: false, trail: [] },
    metrics: { postHits: 0, userScorers: [], oppScorers: [] },
    bannerText: '', bannerColor: '#f5c518',
    pen: { turn: 'PLAYER', phase: 'CHOOSE', round: 0, pResults: [], aResults: [], animT: 0, startX: W / 2, startY: 265, targetX: W / 2, targetY: GOAL_TOP_Y, keeperStartX: W / 2, keeperTargetX: W / 2, scored: false, resultLabel: '', timer: 0 },

    initDom() {
      if (canvas) return;
      canvas = document.getElementById('pitch');
      ctx = canvas.getContext('2d');
      canvas.width = W;
      canvas.height = H;

      const setTargetFromClient = (clientX, clientY, offsetY = 0) => {
        const r = canvas.getBoundingClientRect();
        if (!r.width || !r.height) return;
        this.player.targetX = (clientX - r.left) * (W / r.width);
        this.player.targetY = (clientY - r.top) * (H / r.height) + offsetY;
      };

      // Sahaya tıklandığında imleci saha içine kilitle (maç aktifken ve penaltıda değilken)
      canvas.addEventListener('click', () => {
        if (!this.active || this.state === 'PEN_PLAY' || this.state === 'ET_WAIT' || this.state === 'PEN_WAIT' || this.state === 'FINISHED') return;
        if (document.pointerLockElement !== canvas && canvas.requestPointerLock) {
          canvas.requestPointerLock();
        }
      });

      // Mouse hareketini hem Pointer Lock (göreli hareket) hem normal imleç (sınırlandırılmış) için destekle
      document.addEventListener('mousemove', e => {
        if (!this.active || this.state === 'PEN_PLAY') return;
        if (document.pointerLockElement === canvas) {
          const r = canvas.getBoundingClientRect();
          const scaleX = r.width ? (W / r.width) : 1;
          const scaleY = r.height ? (H / r.height) : 1;
          this.player.targetX = clamp(this.player.targetX + e.movementX * scaleX, 0, W);
          this.player.targetY = clamp(this.player.targetY + e.movementY * scaleY, H / 2, H);
        } else {
          setTargetFromClient(e.clientX, e.clientY, 0);
        }
      });

      const onTouch = e => {
        if (!this.active || this.state === 'PEN_PLAY') return;
        if (e.cancelable) e.preventDefault();
        const t = e.touches && e.touches[0];
        if (t) setTargetFromClient(t.clientX, t.clientY, -170);
      };
      [canvas, document.getElementById('mobileTouchPad')].forEach(el => {
        if (!el) return;
        el.addEventListener('touchstart', onTouch, { passive: false });
        el.addEventListener('touchmove', onTouch, { passive: false });
      });

      document.querySelectorAll('.pen-choice-btn').forEach(btn => {
        btn.onclick = () => this.submitPenaltyChoice(btn.dataset.lane);
      });
    },

    getLiveUserOvr() { return clamp(this.userBaseOvr - this.userRedCards * 8, 30, 99); },
    getLiveOppOvr() { return clamp(this.oppBaseOvr - this.aiRedCards * 8, 30, 99); },
    computePaddleWidth(ovr) { return Math.round(clamp(56 + ((ovr - 50) / 40) * 58, 56, 116)); },
    computePaddleMaxSpeed(ovr) { return Math.round(clamp(700 + (ovr - 50) * 18, 660, 1480)); },

    computeGkRetreatMult(gkOvr) {
      let mult = gkOvr < 56
        ? clamp(0.48 + (gkOvr - 40) * 0.012, 0.45, 0.65)
        : clamp(0.70 + ((gkOvr - 56) / 34) * 0.40, 0.70, 1.12);
      if (FGM.Rating.getTier(gkOvr) === 'star') mult *= 1.20;
      return +mult.toFixed(3);
    },

    computeShotMult(ovr) { return clamp(0.90 + ((ovr - 55) / 35) * 0.22, 0.88, 1.14); },

    pickPitchPattern(stadiumName = '') {
      const patterns = [
        'STRIPE_H', 'CHECKER', 'CIRCLE', 'DIAG', 'STRIPE_V_SOFT',
        'DIAMOND', 'CHEVRON', 'ZEBRA_BOLD', 'BORDER_FRAME', 'SUNBURST', 'PLAIN_VELVET'
      ];
      let hash = 0;
      for (let i = 0; i < stadiumName.length; i++) hash = ((hash << 5) - hash + stadiumName.charCodeAt(i)) | 0;
      return patterns[Math.abs(hash) % patterns.length];
    },

    computeMatchWeather(matchInfo, state) {
      const d = FGM.Career.getWeekDateObj(state) || new Date(2001, 7, 10);
      const m = d.getMonth(), day = d.getDate();
      const homeClub = state.clubs[matchInfo.homeId];
      const cid = homeClub?.countryId || 'ENG';

      const coldC = ['RUS', 'NOR', 'SWE', 'UKR', 'POL', 'CZE', 'DEN', 'SCO', 'AUT', 'SUI'];
      const tempC = ['ENG', 'GER', 'FRA', 'NED', 'BEL'];
      const zone = coldC.includes(cid) ? 'COLD' : (tempC.includes(cid) ? 'TEMP' : 'MED');

      let key = 'CLEAR';
      const r = Math.random();
      if (m >= 6 && m <= 8) {
        key = (zone === 'MED' ? r < 0.78 : (zone === 'TEMP' ? r < 0.45 : r < 0.35)) ? 'HOT_DRY' : (r > 0.85 ? 'RAIN' : 'CLEAR');
      } else if (zone === 'COLD' && ((m === 9 && day >= 20) || m === 10 || m === 11 || m <= 2)) {
        const snowP = (m === 11 || m === 0 || m === 1) ? 0.62 : 0.30;
        key = r < snowP ? 'SNOW' : (r < snowP + 0.25 ? 'RAIN' : 'CLEAR');
      } else if (zone === 'TEMP' && (m === 11 || m === 0 || m === 1)) {
        key = r < 0.28 ? 'SNOW' : (r < 0.68 ? 'RAIN' : 'CLEAR');
      } else if (zone === 'MED' && ((m === 10 && day >= 22) || m === 11 || m === 0 || m === 1 || (m === 2 && day <= 18))) {
        const snowP = (m === 11 || m === 0 || m === 1) ? 0.24 : 0.12;
        key = r < snowP ? 'SNOW' : (r < snowP + 0.34 ? 'RAIN' : 'CLEAR');
      } else {
        const rainP = zone === 'TEMP' ? 0.42 : 0.26;
        key = r < rainP ? 'RAIN' : 'CLEAR';
      }

      if (key === 'SNOW') return { key, labelKey: 'weatherSnow', padMult: 0.93, retreatMult: 0.95, shotMult: 0.95 };
      if (key === 'RAIN') return { key, labelKey: 'weatherRain', padMult: 1.0, retreatMult: 0.95, shotMult: 1.06 };
      if (key === 'HOT_DRY') return { key, labelKey: 'weatherHot', padMult: 1.0, retreatMult: 1.0, shotMult: 1.05 };
      return { key: 'CLEAR', labelKey: 'weatherClear', padMult: 1.0, retreatMult: 1.0, shotMult: 1.0 };
    },

    initWeatherParticles() {
      this.particles = [];
      const count = this.weather.key === 'RAIN' ? 75 : (this.weather.key === 'SNOW' ? 60 : 0);
      for (let i = 0; i < count; i++) {
        this.particles.push({ x: Math.random() * W, y: Math.random() * H, sp: 0.6 + Math.random() * 0.7, sz: 2 + Math.random() * 3 });
      }
    },

    drawPitchTurf() {
      const pat = this.pitchPattern || 'STRIPE_H';
      if (pat === 'CHECKER') {
        const cols = 8, rows = 12, cw = W / cols, ch = H / rows;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            ctx.fillStyle = (r + c) % 2 === 0 ? '#15803d' : '#166534';
            ctx.fillRect(c * cw, r * ch, cw + 0.5, ch + 0.5);
          }
        }
      } else if (pat === 'CIRCLE') {
        ctx.fillStyle = '#166534';
        ctx.fillRect(0, 0, W, H);
        const step = 95;
        for (let r = Math.ceil(Math.hypot(W, H) / step) * step; r > 0; r -= step) {
          ctx.beginPath();
          ctx.arc(W / 2, H / 2, r, 0, Math.PI * 2);
          ctx.fillStyle = Math.round(r / step) % 2 === 0 ? '#15803d' : '#166534';
          ctx.fill();
        }
      } else if (pat === 'DIAG') {
        ctx.fillStyle = '#166534';
        ctx.fillRect(0, 0, W, H);
        ctx.save();
        ctx.translate(W / 2, H / 2);
        ctx.rotate(-Math.PI / 4);
        const sw = 105;
        for (let x = -1400; x < 1400; x += sw * 2) {
          ctx.fillStyle = '#15803d';
          ctx.fillRect(x, -1400, sw, 2800);
        }
        ctx.restore();
      } else if (pat === 'STRIPE_V_SOFT') {
        const sw = W / 8;
        for (let i = 0; i < 8; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#15803d' : '#167439';
          ctx.fillRect(i * sw, 0, sw + 0.5, H);
        }
      
	  } else if (pat === 'DIAMOND') {
        ctx.fillStyle = '#166534';
        ctx.fillRect(0, 0, W, H);
        ctx.save();
        ctx.translate(W / 2, H / 2);
        ctx.rotate(-Math.PI / 4);
        const sw = 105;
        ctx.fillStyle = 'rgba(21, 128, 61, 0.55)';
        for (let x = -1400; x < 1400; x += sw * 2) ctx.fillRect(x, -1400, sw, 2800);
        ctx.rotate(Math.PI / 2);
        for (let x = -1400; x < 1400; x += sw * 2) ctx.fillRect(x, -1400, sw, 2800);
        ctx.restore();
      } else if (pat === 'CHEVRON') {
        ctx.fillStyle = '#166534';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#15803d';
        const step = 115;
        for (let y = -step; y < H + step; y += step) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(W / 2, y + 85);
          ctx.lineTo(W, y);
          ctx.lineTo(W, y + step / 2);
          ctx.lineTo(W / 2, y + 85 + step / 2);
          ctx.lineTo(0, y + step / 2);
          ctx.closePath();
          ctx.fill();
        }
      } else if (pat === 'ZEBRA_BOLD') {
        const sw = W / 8;
        for (let i = 0; i < 8; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#14532d';
          ctx.fillRect(i * sw, 0, sw + 0.5, H);
        }
      } else if (pat === 'BORDER_FRAME') {
        ctx.fillStyle = '#166534';
        ctx.fillRect(0, 0, W, H);
        const insets = [75, 150, 225, 300];
        insets.forEach((ins, idx) => {
          ctx.fillStyle = idx % 2 === 0 ? '#15803d' : '#166534';
          ctx.fillRect(ins, ins * 1.35, W - ins * 2, H - ins * 2.7);
        });
      } else if (pat === 'SUNBURST') {
        ctx.fillStyle = '#166534';
        ctx.fillRect(0, 0, W, H);
        ctx.save();
        ctx.translate(W / 2, H / 2);
        const slices = 16;
        const angleStep = (Math.PI * 2) / slices;
        for (let i = 0; i < slices; i += 2) {
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, 1200, i * angleStep, (i + 1) * angleStep);
          ctx.closePath();
          ctx.fillStyle = '#15803d';
          ctx.fill();
        }
        ctx.restore();
      } else if (pat === 'PLAIN_VELVET') {
        ctx.fillStyle = '#15803d';
        ctx.fillRect(0, 0, W, H);
		}
	  else {
        const sh = H / 12;
        for (let i = 0; i < 12; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#15803d' : '#166534';
          ctx.fillRect(0, i * sh, W, sh + 0.5);
        }
      }
    },

    startMatch(matchInfo) {
	  if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
   	  this.active = false;
	  this.state = 'IDLE';
      this.initDom();
      const s = FGM.Career.state;
      this.matchInfo = matchInfo;
      if (matchInfo.isNational && FGM.National) {
        const userNatId = Number(s.manager?.natTeamId);
        this.userClub = FGM.National.buildTempClubWrapper(userNatId, s);
        this.oppClub = FGM.National.buildTempClubWrapper(matchInfo.oppNatId, s);
        this.isAwayMatch = !matchInfo.isHome;
        const homeClub = matchInfo.isHome ? this.userClub : this.oppClub;
        const awayClub = matchInfo.isHome ? this.oppClub : this.userClub;
        const resolved = FGM.SVG.resolveKits(homeClub, awayClub);
        this.kits = matchInfo.isHome ? resolved : { kHome: resolved.kAway, kAway: resolved.kHome };
        this.concurrent = { list: [], preSimMap: {} };
      } else {
        this.userClub = s.clubs[s.userClubId];
        this.oppClub = s.clubs[matchInfo.oppId];
        this.isAwayMatch = !matchInfo.isHome;
        const homeClub = s.clubs[matchInfo.homeId], awayClub = s.clubs[matchInfo.awayId];
        const resolved = FGM.SVG.resolveKits(homeClub, awayClub);
        this.kits = matchInfo.isHome ? resolved : { kHome: resolved.kAway, kAway: resolved.kHome };
        this.concurrent = FGM.Career.prepareConcurrentMatches(matchInfo);
      }
      this.userBaseOvr = FGM.Rating.calcClubRating(this.userClub, s.players);
      this.oppBaseOvr = FGM.Rating.calcClubRating(this.oppClub, s.players);
      this.userGkOvr = FGM.Rating.getLineupGkRating(this.userClub, s.players);
      this.oppGkOvr = FGM.Rating.getLineupGkRating(this.oppClub, s.players);

      this.userRedCards = 0; this.userYellowCount = 0; this.holdTimer = 0; this.holdCooldown = 0;
      this.bannedPlayerIds = []; this.yellowPlayerIds = []; this.matchYellowIds = [];
      this.aiRedCards = 0; this.aiYellowCount = 0; this.aiHoldTimer = 0; this.aiHoldCooldown = 0;
      this.aiBannedPlayerIds = []; this.aiYellowPlayerIds = []; this.aiMatchYellowIds = [];
	  
	  const uLg = FGM.Career.getLeagueMeta(FGM.Career.getClubActiveLeagueId(this.userClub)) || FGM.Registry.getLeague(this.userClub.leagueId);
      const oLg = FGM.Career.getLeagueMeta(FGM.Career.getClubActiveLeagueId(this.oppClub)) || FGM.Registry.getLeague(this.oppClub.leagueId);
      const uTier = Math.max(1, uLg?.tier || 1);
      const oTier = Math.max(1, oLg?.tier || 1);

	   this.userStarBonuses = FGM.Rating.getLineupStarBonuses(this.userClub, s.players);
	   this.oppStarBonuses = FGM.Rating.getLineupStarBonuses(this.oppClub, s.players);

	   const baseUserHold = +(2.2 + (uTier - 1) * 0.15).toFixed(2);
	   const baseAiHold = +(2.5 + (oTier - 1) * 0.15).toFixed(2);
	   this.holdLimit = +(baseUserHold * (1 + (this.userStarBonuses.defHoldPct || 0) / 100)).toFixed(2);
	   this.aiHoldLimit = +(baseAiHold * (1 + (this.oppStarBonuses.defHoldPct || 0) / 100)).toFixed(2);

      this.pScore = 0; this.aScore = 0; this.period = 'NORMAL'; this.clockElapsed = 0; this.lastRenderedLiveMin = -1;
      this.metrics = { postHits: 0, userScorers: [], oppScorers: [] };
      this.ai.aimBias = 0;
      const pHome = matchInfo.isNational ? (matchInfo.isHome ? this.userClub : this.oppClub) : s.clubs[matchInfo.homeId];
      this.pitchPattern = pHome?.turfPattern || this.pickPitchPattern(matchInfo.stadium || this.userClub.name);
      this.weather = this.computeMatchWeather(matchInfo, s);
      this.applyPaddleRatings();
      this.heatThreshold = this.weather.key === 'SNOW' ? 1.85 : 2.00;
      this.initWeatherParticles();

      this.updateScoreboardUI();
      document.getElementById('matchStadiumBanner').textContent = matchInfo.stadium;
      document.getElementById('matchScorersLog').innerHTML = '';
      canvas.classList.remove('pen-mode');
      document.getElementById('penControlsBar').classList.add('hidden');
      document.getElementById('penaltyHudCard').classList.add('hidden');
      document.getElementById('matchOverlay').classList.add('hidden');

      const lgMeta = matchInfo.comp === 'LEAGUE'
        ? (FGM.Career.getLeagueMeta(matchInfo.leagueId) || FGM.Registry.getLeague(matchInfo.leagueId))
        : null;
      const hObj = matchInfo.isNational ? (matchInfo.isHome ? this.userClub : this.oppClub) : s.clubs[matchInfo.homeId];
      const aObj = matchInfo.isNational ? (matchInfo.isHome ? this.oppClub : this.userClub) : s.clubs[matchInfo.awayId];
      const compLbl = matchInfo.isNational
        ? (s.national?.tourneyType === 'EURO' ? FGM.L('euroChampName') : FGM.L('worldCupName'))
        : (matchInfo.comp === 'LEAGUE'
          ? (lgMeta ? FGM.T(lgMeta.name) : FGM.L('leagueLabel'))
          : (matchInfo.comp === 'CUP'
            ? (matchInfo.stageLabel || FGM.L('domCupWord'))
            : (matchInfo.comp === 'CL' ? FGM.L('clLabel') : FGM.L('uefaLabel'))));
      document.getElementById('matchStageInfo').textContent = `${compLbl} | ${hObj.name} vs ${aObj.name}`;

      this.resetKickoff(matchInfo.isHome ? 'PLAYER' : 'AI');
      this.renderLiveScores(1);
      this.active = true; this.lastTime = performance.now();
      FGM.Audio.whistle();
      if (this.rafId) cancelAnimationFrame(this.rafId);
	  this.render();
      this.loop(this.lastTime);
    },

    applyPaddleRatings() {
      const liveU = this.getLiveUserOvr();
      const liveA = this.getLiveOppOvr();
      this.player.w = this.computePaddleWidth(liveU);
      this.ai.w = this.computePaddleWidth(liveA);
      document.getElementById('matchPhysicsStats').innerHTML = `
        <div class="phys-chip"><span>${this.userClub.short} OVR</span><strong>${liveU}</strong></div>
        <div class="phys-chip"><span>${this.oppClub.short} OVR</span><strong>${liveA}</strong></div>
        <div class="phys-chip" style="grid-column:1 / -1;"><span>${FGM.L('weatherLbl')}</span><strong>${FGM.L(this.weather.labelKey)}</strong></div>`;
    },

    resetKickoff(serveTo = 'RANDOM') {
      this.kickoffSide = serveTo === 'PLAYER' ? 'PLAYER' : (serveTo === 'AI' ? 'AI' : (Math.random() < 0.5 ? 'PLAYER' : 'AI'));
      this.kickoffPending = true;
      this.player.x = W / 2; this.player.y = H - 175;
      this.player.targetX = W / 2; this.player.targetY = H - 175;
	  this.player.y = H - 220; this.player.targetY = H - 220;
      this.ai.x = W / 2; this.ai.y = 175;

      // AI santra yapacaksa sabit bir vuruş açısı seçsin (Sol çapraz, Sağ çapraz veya Hafif merkez)
      const kRoll = Math.random();
      if (kRoll < 0.40) this.aiKickoffOffset = -(24 + Math.random() * 12);      // Sol köşe kesme
      else if (kRoll < 0.80) this.aiKickoffOffset = (24 + Math.random() * 12);  // Sağ köşe kesme
      else this.aiKickoffOffset = (Math.random() * 16) - 8;                     // Kontrollü merkez

      this.ball.x = W / 2;
      this.ball.y = this.kickoffSide === 'PLAYER' ? (H / 2 + 44) : (H / 2 - 44);
      this.ball.vx = 0; this.ball.vy = 0;
      this.ball.mult = 1.0; this.ball.heatHits = 0; this.ball.lastTouch = null; this.ball.bouncedWall = false; this.ball.trail = [];
      this.holdTimer = 0; this.aiHoldTimer = 0;
      this.state = 'COUNTDOWN';
      this.pauseTimer = 0.75;
      const who = this.kickoffSide === 'PLAYER' ? this.userClub.short : this.oppClub.short;
      this.bannerText = `${this.period === 'ET' ? FGM.L('etKickoff') : FGM.L('kickoff')} (${who})`;
      this.bannerColor = '#f5c518';
      this.updateHud();
    },


    launchServe() { this.state = 'PLAYING'; this.bannerText = ''; },

    updateScoreboardUI() {
      const leftClub = this.isAwayMatch ? this.oppClub : this.userClub;
      const rightClub = this.isAwayMatch ? this.userClub : this.oppClub;
      const leftScore = this.isAwayMatch ? this.aScore : this.pScore;
      const rightScore = this.isAwayMatch ? this.pScore : this.aScore;
      document.getElementById('sbPlayerName').textContent = leftClub.short || leftClub.id;
      document.getElementById('sbAiName').textContent = rightClub.short || rightClub.id;
      document.getElementById('sbPlayerCrest').innerHTML = FGM.SVG.crest(leftClub);
      document.getElementById('sbAiCrest').innerHTML = FGM.SVG.crest(rightClub);
      document.getElementById('sbPlayerScore').textContent = leftScore;
      document.getElementById('sbAiScore').textContent = rightScore;
    },

    currentMinute() {
      if (this.period === 'NORMAL') return Math.min(90, Math.max(1, Math.ceil((this.clockElapsed / this.matchDuration) * 90)));
      if (this.period === 'ET') return Math.min(120, 90 + Math.max(1, Math.ceil((this.clockElapsed / this.etDuration) * 30)));
      return 120;
    },

    updateHud() {
      document.getElementById('msPosts').textContent = this.metrics.postHits;
      const tacEl = document.getElementById('hudAiTactic');
      tacEl.textContent = FGM.L(this.ai.tacticKey);
      tacEl.className = 'tactic-pill ' + (this.ai.tacticKey === 'tacOff' ? 'tactic-off' : (this.ai.tacticKey === 'tacDef' ? 'tactic-def' : 'tactic-bal'));

      const curMin = this.currentMinute();
      document.getElementById('sbClock').textContent = this.period === 'NORMAL' ? `${curMin}' | ${FGM.L('normalTime')}` : (this.period === 'ET' ? `${curMin}' | ${FGM.L('etTime')}` : FGM.L('penTime'));

      const pct = Math.min(100, Math.round((this.holdTimer / this.holdLimit) * 100));
      document.getElementById('holdBarFill').style.width = `${pct}%`;
      const cardSt = document.getElementById('holdCardStatus');
      if (this.userRedCards > 0) cardSt.textContent = `${FGM.L('redStatus')} (${this.userRedCards})`;
      else if (this.userYellowCount > 0) cardSt.textContent = FGM.L('yellowStatus');
      else if (pct >= 65) cardSt.textContent = FGM.L('warnStatus');
      else cardSt.textContent = FGM.L('cleanStatus');

      if (curMin !== this.lastRenderedLiveMin) { this.lastRenderedLiveMin = curMin; this.renderLiveScores(curMin); }
    },

    renderLiveScores(curMin) {
      const container = document.getElementById('liveScoresList'), list = this.concurrent.list;
      if (!list.length) { container.innerHTML = `<div style="font-size:0.8rem;color:var(--muted);">${FGM.L('noLive')}</div>`; return; }
      const clubs = FGM.Career.state.clubs;
      container.innerHTML = list.map(m => {
        const cA = clubs[m.idA], cB = clubs[m.idB]; let sA = 0, sB = 0, just = false;
        m.events.forEach(ev => { if (ev.min <= curMin) { if (ev.side === 'A') sA++; else sB++; if (curMin - ev.min <= 2 && curMin <= 96) just = true; } });
        return `<div class="live-score-item ${just ? 'goal-flash' : ''}"><div class="live-meta"><span>${m.label}</span><span style="color:${just ? '#4ade80' : 'var(--gold)'}">${curMin >= 90 ? FGM.L('ftShort') : curMin + "'"}</span></div><div class="live-row"><div class="live-t">${FGM.SVG.crest(cA, 'sm')} ${cA.short}</div><div class="live-sc">${sA} - ${sB}</div><div class="live-t r">${cB.short} ${FGM.SVG.crest(cB, 'sm')}</div></div></div>`;
      }).join('');
    },

    loop(now) {
      if (!this.active) return;
      const dt = Math.min(0.033, (now - this.lastTime) / 1000);
      this.lastTime = now;
      this.update(dt); this.render();
      this.rafId = requestAnimationFrame(t => this.loop(t));
    },

    update(dt) {
      if (this.particles.length) {
        const isRain = this.weather.key === 'RAIN';
        this.particles.forEach(pt => {
          pt.y += (isRain ? 720 : 95) * pt.sp * dt;
          pt.x += (isRain ? -140 : Math.sin(pt.y * 0.02) * 30) * dt;
          if (pt.y > H) { pt.y = -10; pt.x = Math.random() * W; }
          if (pt.x < 0) pt.x += W; if (pt.x > W) pt.x -= W;
        });
      }
      if (this.state === 'COUNTDOWN') {
        const p = this.computePlayerStep(dt); this.player.x += p.dx; this.player.y += p.dy;
        if ((this.pauseTimer -= dt) <= 0) this.launchServe();
        return;
      }
      if (this.state === 'GOAL_PAUSE') {
        const p = this.computePlayerStep(dt); this.player.x += p.dx; this.player.y += p.dy;
        if ((this.pauseTimer -= dt) <= 0) {
          if (this.period === 'ET') { this.finishMatch(this.pScore > this.aScore ? this.userClub.id : this.oppClub.id, 'GG'); return; }
          this.resetKickoff(this.lastConceded);
        }
        return;
      }
      if (this.state === 'PLAYING') {
        if (!this.kickoffPending) {
          this.clockElapsed += dt;
          const limit = this.period === 'NORMAL' ? this.matchDuration : this.etDuration;
          if (this.clockElapsed >= limit) { this.clockElapsed = limit; this.updateHud(); this.onTimeExpired(); return; }
        }

        if (this.holdCooldown > 0) this.holdCooldown -= dt;
        if (!this.kickoffPending && this.ball.y > H / 2 + 12 && this.holdCooldown <= 0) {
          this.holdTimer += dt;
          if (this.holdTimer >= this.holdLimit) this.triggerOwnHalfCard();
        } else {
          this.holdTimer = Math.max(0, this.holdTimer - dt * 1.8);
        }

        if (this.aiHoldCooldown > 0) this.aiHoldCooldown -= dt;
        if (!this.kickoffPending && this.ball.y < H / 2 - 12 && this.aiHoldCooldown <= 0) {
          this.aiHoldTimer += dt;
          if (this.aiHoldTimer >= this.aiHoldLimit) this.triggerAiOwnHalfCard();
        } else {
          this.aiHoldTimer = Math.max(0, this.aiHoldTimer - dt * 1.8);
        }

        const pStep = this.computePlayerStep(dt), aStep = this.computeAiStep(dt);
        const steps = 8, subDt = dt / steps;
        this.player.vx = pStep.dx / Math.max(0.001, dt); this.player.vy = pStep.dy / Math.max(0.001, dt);
        this.ai.vx = aStep.dx / Math.max(0.001, dt); this.ai.vy = aStep.dy / Math.max(0.001, dt);

        for (let i = 0; i < steps; i++) {
          this.player.x += pStep.dx / steps; this.player.y += pStep.dy / steps;
          this.ai.x += aStep.dx / steps; this.ai.y += aStep.dy / steps;
          if (this.player.hitCd > 0) this.player.hitCd = Math.max(0, this.player.hitCd - subDt);
          if (this.ai.hitCd > 0) this.ai.hitCd = Math.max(0, this.ai.hitCd - subDt);
          this.stepPhysics(subDt);
          if (this.state !== 'PLAYING') break;
        }
        this.updateHud();
        return;
      }
      if (this.state === 'PEN_PLAY') this.updatePenalty(dt);
    },

    triggerOwnHalfCard() {
      this.holdTimer = 0; this.holdCooldown = 1.6;
      const min = this.currentMinute(), s = FGM.Career.state;
      const xiIds = (this.userClub.lineup || []).filter(pid => pid !== this.userClub.lineup[0] && !this.bannedPlayerIds.includes(pid));
      if (!xiIds.length) return;

      let targetPid = this.yellowPlayerIds.find(pid => xiIds.includes(pid));
      const isSecondYellow = !!targetPid && this.userYellowCount >= 1;

      if (isSecondYellow) {
        this.userRedCards++; this.bannedPlayerIds.push(targetPid);
        this.yellowPlayerIds = this.yellowPlayerIds.filter(id => id !== targetPid);
        FGM.Audio.card(true);
        const pName = s.players[targetPid]?.name || FGM.L('tblPlayer');
        this.bannerText = `${FGM.L('redBanner')} (${pName})`; this.bannerColor = '#ef4444';
        const row = document.createElement('div'); row.innerHTML = `🟥 <strong>${min}'</strong> ${pName} (${this.userClub.short})`;
        document.getElementById('matchScorersLog').prepend(row);
        this.applyPaddleRatings();
      } else {
        targetPid = xiIds[Math.floor(Math.random() * xiIds.length)];
        this.userYellowCount++; this.yellowPlayerIds.push(targetPid); this.matchYellowIds.push(targetPid);
        FGM.Audio.card(false);
        const pName = s.players[targetPid]?.name || FGM.L('tblPlayer');
        this.bannerText = `${FGM.L('yellowBanner')} (${pName})`; this.bannerColor = '#facc15';
        const row = document.createElement('div'); row.innerHTML = `🟨 <strong>${min}'</strong> ${pName} (${this.userClub.short})`;
        document.getElementById('matchScorersLog').prepend(row);
      }
      //this.ball.vy = -Math.max(480, Math.abs(this.ball.vy));
      setTimeout(() => { if (this.state === 'PLAYING') this.bannerText = ''; }, 1400);
    },

    triggerAiOwnHalfCard() {
      this.aiHoldTimer = 0; this.aiHoldCooldown = 1.6;
      const min = this.currentMinute(), s = FGM.Career.state;
      const xiIds = (this.oppClub.lineup || []).filter(pid => pid !== this.oppClub.lineup[0] && !this.aiBannedPlayerIds.includes(pid));
      if (!xiIds.length) {
        //this.ball.vy = Math.max(480, Math.abs(this.ball.vy));
        return;
      }

      let targetPid = this.aiYellowPlayerIds.find(pid => xiIds.includes(pid));
      const isSecondYellow = !!targetPid && this.aiYellowCount >= 1;

      if (isSecondYellow) {
        this.aiRedCards++; this.aiBannedPlayerIds.push(targetPid);
        this.aiYellowPlayerIds = this.aiYellowPlayerIds.filter(id => id !== targetPid);
        FGM.Audio.card(true);
        const pName = s.players[targetPid]?.name || FGM.L('tblPlayer');
        this.bannerText = `${FGM.L('redBanner')} (${this.oppClub.short}: ${pName})`; this.bannerColor = '#ef4444';
        const row = document.createElement('div'); row.innerHTML = `🟥 <strong>${min}'</strong> ${pName} (${this.oppClub.short})`;
        document.getElementById('matchScorersLog').prepend(row);
        this.applyPaddleRatings();
      } else {
        targetPid = xiIds[Math.floor(Math.random() * xiIds.length)];
        this.aiYellowCount++; this.aiYellowPlayerIds.push(targetPid); this.aiMatchYellowIds.push(targetPid);
        FGM.Audio.card(false);
        const pName = s.players[targetPid]?.name || FGM.L('tblPlayer');
        this.bannerText = `${FGM.L('yellowBanner')} (${this.oppClub.short}: ${pName})`; this.bannerColor = '#facc15';
        const row = document.createElement('div'); row.innerHTML = `🟨 <strong>${min}'</strong> ${pName} (${this.oppClub.short})`;
        document.getElementById('matchScorersLog').prepend(row);
      }
      //this.ball.vy = Math.max(480, Math.abs(this.ball.vy));
      setTimeout(() => { if (this.state === 'PLAYING') this.bannerText = ''; }, 1400);
    },

    computePlayerStep(dt) {
      const p = this.player, hw = p.w / 2, hh = p.h / 2, liveOvr = this.getLiveUserOvr();
      const minY = (this.kickoffPending && this.kickoffSide === 'AI') ? (H / 2 + 300) : (H / 2 + hh + 2);
      const tx = clamp(p.targetX, WALL_PAD + hw, W - WALL_PAD - hw);
      const ty = clamp(p.targetY, minY, GOAL_BOT_Y - hh - 4);
      const rawDx = tx - p.x, rawDy = ty - p.y, dist = Math.hypot(rawDx, rawDy);
      if (dist < 0.5) return { dx: 0, dy: 0 };

      const hotFatigue = (this.weather.key === 'HOT_DRY' && this.currentMinute() >= 70) ? 0.96 : 1.0;
      const maxSpd = this.computePaddleMaxSpeed(liveOvr) * (this.weather?.padMult || 1) * hotFatigue;
      const maxStep = maxSpd * dt;
      const scale = dist > maxStep ? (maxStep / dist) : 1.0;
      let dx = rawDx * scale, dy = rawDy * scale;
      if (dy > 0) {
        const maxBack = maxSpd * this.computeGkRetreatMult(this.userGkOvr) * (this.weather?.retreatMult || 1) * dt;
        if (dy > maxBack) dy = maxBack;
      }
      return { dx, dy };
    },

    computeAiStep(dt) {
      const ai = this.ai, liveOpp = this.getLiveOppOvr();
      const rNorm = clamp((liveOpp - 50) / 40, 0, 1);
      const gap = liveOpp - this.getLiveUserOvr();
      const scoreDiff = this.aScore - this.pScore;
      const min = this.currentMinute();
      const ko = !!this.matchInfo.knockout;

      let mode = 'tacBal';
      if (gap >= 5) {
        mode = scoreDiff >= 2 ? 'tacBal' : 'tacOff';
      } else if (gap <= -5) {
        mode = ((scoreDiff === -1 && min >= 72) || (ko && scoreDiff < 0 && min >= 58)) ? 'tacOff' : 'tacDef';
      } else {
        if (scoreDiff >= 1) mode = 'tacDef';
        else if ((scoreDiff < 0 && min >= 68) || (scoreDiff <= -2 && min >= 50) || (ko && scoreDiff < 0 && min >= 55)) mode = 'tacOff';
        else mode = 'tacBal';
      }
      ai.tacticKey = mode;

      const lateUrgency = (scoreDiff < 0 && min >= 75) ? 1.07 : 1.0;

      const hw = ai.w / 2, hh = ai.h / 2;
      const minX = WALL_PAD + hw, maxX = W - WALL_PAD - hw;
      const minY = GOAL_TOP_Y + hh + 12;
      const maxY = (this.kickoffPending && this.kickoffSide === 'PLAYER') ? (H / 2 - 150) : (H / 2 - hh - 2);
      const maxSpeed = (340 + rNorm * 425 + (mode === 'tacOff' ? 30 : 0)) * (this.weather?.padMult || 1) * lateUrgency;

      const b = this.ball;
      if (this.kickoffPending) {
        let tx = W / 2, ty = 175;
        if (this.kickoffSide === 'AI') {
          tx = b.x + (this.aiKickoffOffset || 0);
          if (Math.abs(ai.x - tx) > 5) {
            ty = Math.min(maxY, b.y - 36);
          } else {
            ty = Math.min(maxY, b.y - 6);
          }
        }
        const dx = tx - ai.x, dy = ty - ai.y, dist = Math.hypot(dx, dy);
        if (dist <= 1) return { dx: 0, dy: 0 };
        const step = Math.min(dist, maxSpeed * 0.90 * dt);
        return { dx: (dx / dist) * step, dy: (dy / dist) * step };
      }

      let aimX = b.x;
      if (b.vy < -30 && b.y < H * 0.80) {
        const ttr = Math.max(0, (b.y - ai.y) / Math.abs(b.vy));
        aimX = b.x + b.vx * Math.min(0.65, ttr) * (0.35 + rNorm * 0.55);
        if (aimX < WALL_PAD + 20) aimX = 2 * (WALL_PAD + 20) - aimX;
        if (aimX > W - WALL_PAD - 20) aimX = 2 * (W - WALL_PAD - 20) - aimX;
      }

      let homeY = 178, engageY = H / 2 + 20, maxAtkY = H * 0.34;
      if (mode === 'tacDef') { homeY = 148; engageY = H * 0.45; maxAtkY = H * 0.28; }
      else if (mode === 'tacOff') { homeY = 248; engageY = H / 2 + 70; maxAtkY = H * 0.44; }

      // Kendi yarı sahasında süre dolmaya başlamadan erken saldırganlaş (kart yememek için)
      const clearingUrgency = this.aiHoldTimer >= 0.65;
      if (clearingUrgency) {
        engageY = H / 2 + 45;
        maxAtkY = H * 0.48;
      }

      const heatThreat = b.mult >= 1.70 && b.vy < 0 && !clearingUrgency;
      if (heatThreat) { homeY = Math.min(homeY, 152); maxAtkY = Math.min(maxAtkY, 210); }

      let tx = W / 2, ty = homeY;
      if (b.y < engageY) {
        if (b.y < ai.y - 4) {
          // Top çubuğun arkasındaysa kenardan hızla dolanıp topu öne çıkar
          const goRight = b.x < W / 2;
          tx = goRight ? Math.min(maxX, b.x + hw + 38) : Math.max(minX, b.x - hw - 38);
          ty = Math.max(minY, b.y - 34);
        } else {
          tx = aimX + (clearingUrgency ? 0 : ai.aimBias);
          ty = Math.min(maxAtkY, Math.max(homeY, b.y - 26));
          if (Math.abs(b.x - ai.x) < (hw + 24) && b.y > ai.y && b.y - ai.y < 130) {
            ty = Math.min(maxAtkY, b.y + 18);
          }
        }
      } else {
        tx = W / 2 + (b.x - W / 2) * (mode === 'tacOff' ? 0.58 : (mode === 'tacDef' ? 0.36 : 0.46));
        ty = homeY;
      }

      tx = clamp(tx, minX, maxX); ty = clamp(ty, minY, maxY);
      const dx = tx - ai.x, dy = ty - ai.y, dist = Math.hypot(dx, dy);
      if (dist <= 1) return { dx: 0, dy: 0 };

      const effSpeed = clearingUrgency ? maxSpeed * 1.03 : maxSpeed;
      const stepX = (dx / dist) * Math.min(dist, effSpeed * dt);
      let stepY = (dy / dist) * Math.min(dist, effSpeed * dt);
      if (stepY < 0 && !clearingUrgency && b.y >= ai.y) {
        stepY *= Math.max(0.75, this.computeGkRetreatMult(this.oppGkOvr)) * (this.weather?.retreatMult || 1);
      }
      return { dx: stepX, dy: stepY };
    },

    stepPhysics(dt) {
      const b = this.ball;
      b.x += b.vx * dt; b.y += b.vy * dt;
      const spd = Math.hypot(b.vx, b.vy);
      b.angle += (spd * dt) / b.r * (b.vx >= 0 ? 1 : -1);

      if (b.mult >= (this.heatThreshold - 0.01) && b.lastTouch) {
        const extraHeat = Math.max(0, (b.heatHits || 0) - 5);
        const inOppZone = (b.lastTouch === 'PLAYER' && b.y < H * 0.46) || (b.lastTouch === 'AI' && b.y > H * 0.54);
        if (b.bouncedWall || inOppZone) {
          let txG = W / 2;
          if (extraHeat > 0) {
            const projX = b.x + b.vx * 0.14;
            const sideDir = projX >= W / 2 ? 1 : -1;
            const cornerOffset = Math.min(92, 42 + extraHeat * 10);
            txG = W / 2 + sideDir * cornerOffset;
          }
          const tyG = b.lastTouch === 'PLAYER' ? GOAL_TOP_Y : GOAL_BOT_Y;
          const dx = txG - b.x, dy = tyG - b.y, dist = Math.hypot(dx, dy);
          if (dist > 1 && spd > 1) {
            const steerRate = 5.1 + Math.min(2.6, extraHeat * 0.45);
            const tx = dx / dist, ty = dy / dist, cdx = b.vx / spd, cdy = b.vy / spd, steer = Math.min(1, dt * steerRate);
            const nx = cdx + (tx - cdx) * steer, ny = cdy + (ty - cdy) * steer, nMag = Math.hypot(nx, ny) || 1;
            b.vx = (nx / nMag) * spd; b.vy = (ny / nMag) * spd;
          }
        }
        if (Math.random() < 0.55) { b.trail.push({ x: b.x, y: b.y, life: 1.0 }); if (b.trail.length > 28) b.trail.shift(); }
      }
      for (let i = b.trail.length - 1; i >= 0; i--) { b.trail[i].life -= dt * 3.0; if (b.trail[i].life <= 0) b.trail.splice(i, 1); }

      this.collideCapsule(this.player, true);
      this.collideCapsule(this.ai, false);

      if (b.x - b.r < WALL_PAD) { b.x = WALL_PAD + b.r; b.vx = Math.abs(b.vx); b.bouncedWall = true; FGM.Audio.wall(); }
      else if (b.x + b.r > W - WALL_PAD) { b.x = W - WALL_PAD - b.r; b.vx = -Math.abs(b.vx); b.bouncedWall = true; FGM.Audio.wall(); }

      if (b.y - b.r < GOAL_TOP_Y) {
        if (b.x > GOAL_L + 4 && b.x < GOAL_R - 4) { if (b.y < GOAL_TOP_Y - 6) { this.onGoal('PLAYER'); return; } }
        else if (b.x <= GOAL_L || b.x >= GOAL_R) { b.y = GOAL_TOP_Y + b.r; b.vy = Math.abs(b.vy); FGM.Audio.wall(); }
      }
      if (b.y + b.r > GOAL_BOT_Y) {
        if (b.x > GOAL_L + 4 && b.x < GOAL_R - 4) { if (b.y > GOAL_BOT_Y + 6) { this.onGoal('AI'); return; } }
        else if (b.x <= GOAL_L || b.x >= GOAL_R) { b.y = GOAL_BOT_Y - b.r; b.vy = -Math.abs(b.vy); FGM.Audio.wall(); }
      }

      for (const [px, py] of [[GOAL_L, GOAL_TOP_Y], [GOAL_R, GOAL_TOP_Y], [GOAL_L, GOAL_BOT_Y], [GOAL_R, GOAL_BOT_Y]]) {
        const dx = b.x - px, dy = b.y - py, dist = Math.hypot(dx, dy), minD = b.r + POST_R;
        if (dist < minD && dist > 0.001) {
          const nx = dx / dist, ny = dy / dist; b.x = px + nx * (minD + 0.5); b.y = py + ny * (minD + 0.5);
          const dot = b.vx * nx + b.vy * ny;
          if (dot < 0) { b.vx -= 2 * dot * nx; b.vy -= 2 * dot * ny; this.metrics.postHits++; FGM.Audio.post(); }
        }
      }

      if (!this.kickoffPending) {
        const hitterOvr = b.lastTouch === 'PLAYER' ? this.getLiveUserOvr() : (b.lastTouch === 'AI' ? this.getLiveOppOvr() : 72);
        const targetSpd = b.baseSpeed * b.mult * this.computeShotMult(hitterOvr) * (this.weather?.shotMult || 1);
        const curSpd = Math.hypot(b.vx, b.vy);
        if (curSpd > 0.01) {
          if (b.mult < (this.heatThreshold - 0.01) && Math.abs(b.vy) < curSpd * 0.14) b.vy += (b.y < H / 2 ? 1 : -1) * curSpd * 0.12;
          const ns = Math.hypot(b.vx, b.vy); b.vx = (b.vx / ns) * targetSpd; b.vy = (b.vy / ns) * targetSpd;
        }
      }
    },

        collideCapsule(pad, isPlayer) {
      const b = this.ball, capR = pad.h / 2, segHalf = pad.w / 2 - capR;
      const clampedX = clamp(b.x, pad.x - segHalf, pad.x + segHalf);
      const dx = b.x - clampedX, dy = b.y - pad.y, dist = Math.hypot(dx, dy), minD = b.r + capR;
      if (dist < minD) {
        this.kickoffPending = false;
        let nx = 0, ny = isPlayer ? -1 : 1;
        if (dist > 0.001) { nx = dx / dist; ny = dy / dist; }
        b.x = clampedX + nx * (minD + 1.8); b.y = pad.y + ny * (minD + 1.8);

        const sb = isPlayer ? (this.userStarBonuses || {}) : (this.oppStarBonuses || {});
        const curveMult = 1 + ((sb.midCurvePct || 0) / 100) * 0.35;
        const accelStep = +(0.05 * (1 + (sb.fwdAccelPct || 0) / 100)).toFixed(4);

        const relX = clamp(b.x - pad.x, -pad.w / 2, pad.w / 2), zoneHalf = pad.w / 6, outDirY = isPlayer ? -1 : 1;
        let theta = 0;
        if (relX < -zoneHalf) theta = -(0.72 + ((-relX - zoneHalf) / (pad.w / 2 - zoneHalf)) * 0.22) * curveMult;
        else if (relX > zoneHalf) theta = (0.72 + ((relX - zoneHalf) / (pad.w / 2 - zoneHalf)) * 0.22) * curveMult;
        else theta = (relX / zoneHalf) * 0.14 * curveMult;
        theta = clamp(theta, -1.12, 1.12);

        b.lastTouch = isPlayer ? 'PLAYER' : 'AI'; b.bouncedWall = false;
        if (pad.hitCd <= 0) {
          pad.hitCd = 0.09;
          if (b.mult < 2.30) b.mult = Math.min(2.30, +(b.mult + accelStep).toFixed(3));
          else if ((b.heatHits || 0) >= 6) b.mult = Math.min(2.90, +(b.mult + 0.03).toFixed(3));
          if (b.mult >= (this.heatThreshold - 0.01)) b.heatHits = (b.heatHits || 0) + 1;
          FGM.Audio.hit(b.mult);
          if (!isPlayer) {
            const weakUserGk = (this.userGkOvr || 75) < 72;
            const cornerSpread = (b.mult >= 1.75 || weakUserGk) ? 38 : 24;
            this.ai.aimBias = [-cornerSpread, 0, cornerSpread][Math.floor(Math.random() * 3)];
          }
       }
        const hitterOvr = isPlayer ? this.getLiveUserOvr() : this.getLiveOppOvr();
        const targetSpd = b.baseSpeed * b.mult * this.computeShotMult(hitterOvr) * (this.weather?.shotMult || 1);
        b.vx = Math.sin(theta) * targetSpd; b.vy = Math.cos(theta) * targetSpd * outDirY;
      }
    },

    onGoal(scorer) {
      FGM.Audio.goal();
      const s = FGM.Career.state, min = this.currentMinute();
      const clubObj = scorer === 'PLAYER' ? this.userClub : this.oppClub;
      const excludedIds = scorer === 'PLAYER' ? this.bannedPlayerIds : this.aiBannedPlayerIds;
      const sc = FGM.Rating.pickGoalScorer(clubObj, s.players, excludedIds);
      if (sc) { if (scorer === 'PLAYER') this.metrics.userScorers.push(sc.id); else this.metrics.oppScorers.push(sc.id); }
      const scName = sc ? sc.name : clubObj.short;
      const row = document.createElement('div'); row.innerHTML = `⚽ <strong>${min}'</strong> ${scName} (${clubObj.short})`;
      document.getElementById('matchScorersLog').prepend(row);

      if (scorer === 'PLAYER') { this.pScore++; this.lastConceded = 'AI'; this.bannerText = `${FGM.L('goalTxt')} ${scName} ${min}'`; this.bannerColor = '#22c55e'; }
      else { this.aScore++; this.lastConceded = 'PLAYER'; this.bannerText = `${FGM.L('concededTxt')} ${scName} ${min}'`; this.bannerColor = '#ef4444'; }
      this.updateScoreboardUI(); this.state = 'GOAL_PAUSE'; this.pauseTimer = 1.35;
    },

    onTimeExpired() {
	  if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
      FGM.Audio.whistle();
      if (this.pScore !== this.aScore) { this.finishMatch(this.pScore > this.aScore ? this.userClub.id : this.oppClub.id, ''); return; }
      if (!this.matchInfo.knockout) { this.finishMatch(null, ''); return; }
      if (this.period === 'NORMAL') {
        this.state = 'ET_WAIT';
        this.showOverlay(FGM.L('t90Title'), FGM.L('t90Desc'), FGM.L('startET'), () => {
          document.getElementById('matchOverlay').classList.add('hidden');
          this.period = 'ET'; this.clockElapsed = 0; FGM.Audio.whistle(); this.resetKickoff('RANDOM');
        });
      } else if (this.period === 'ET') {
        this.state = 'PEN_WAIT';
        this.showOverlay(FGM.L('t120Title'), FGM.L('t120Desc'), FGM.L('startPen'), () => {
          document.getElementById('matchOverlay').classList.add('hidden'); this.startPenaltyShootout();
        });
      }
    },

    startPenaltyShootout() {
      this.period = 'PEN'; this.state = 'PEN_PLAY'; canvas.classList.add('pen-mode');
      this.pen = { turn: 'PLAYER', phase: 'CHOOSE', round: 0, pResults: [], aResults: [], animT: 0, startX: W / 2, startY: 265, targetX: W / 2, targetY: GOAL_TOP_Y, keeperStartX: W / 2, keeperTargetX: W / 2, scored: false, resultLabel: '', timer: 0 };
      document.getElementById('penaltyHudCard').classList.remove('hidden'); this.renderPenaltyDots(); this.setupPenaltyKick(); this.updateHud();
    },

    setupPenaltyKick() {
      this.ball.mult = 1.0; this.ball.heatHits = 0; this.ball.lastTouch = null; this.ball.bouncedWall = false; this.ball.trail = [];
      this.ball.vx = 0; this.ball.vy = 0; this.pen.phase = 'CHOOSE';
      const bar = document.getElementById('penControlsBar'), title = document.getElementById('penBarTitle'), btns = bar.querySelectorAll('.pen-choice-btn');
      if (this.pen.turn === 'PLAYER') {
        this.ball.x = W / 2; this.ball.y = 265; this.player.x = W / 2; this.player.y = 330; this.ai.x = W / 2; this.ai.y = GOAL_TOP_Y + 22;
        this.bannerText = FGM.L('penShootBanner'); this.bannerColor = '#f5c518'; title.textContent = FGM.L('penShootQ');
        btns[0].textContent = FGM.L('pL'); btns[1].textContent = FGM.L('pC'); btns[2].textContent = FGM.L('pR');
      } else {
        this.ball.x = W / 2; this.ball.y = H - 265; this.player.x = W / 2; this.player.y = GOAL_BOT_Y - 22; this.ai.x = W / 2; this.ai.y = H - 330;
        this.bannerText = FGM.L('penSaveBanner'); this.bannerColor = '#38bdf8'; title.textContent = FGM.L('penSaveQ');
        btns[0].textContent = FGM.L('dL'); btns[1].textContent = FGM.L('dC'); btns[2].textContent = FGM.L('dR');
      }
      document.getElementById('penPrompt').textContent = FGM.L('penChoose'); bar.classList.remove('hidden'); FGM.Audio.whistle();
    },

    submitPenaltyChoice(lane) {
      if (this.state !== 'PEN_PLAY' || this.pen.phase !== 'CHOOSE') return;
      document.getElementById('penControlsBar').classList.add('hidden');
      const lanes = ['LEFT', 'CENTER', 'RIGHT'], aiLane = lanes[Math.floor(Math.random() * 3)], p = this.pen;
      p.phase = 'ANIMATING'; p.animT = 0; p.startX = this.ball.x; p.startY = this.ball.y; this.bannerText = '';
      if (p.turn === 'PLAYER') {
        p.targetX = LANE_X[lane]; p.targetY = GOAL_TOP_Y - 8; p.keeperStartX = this.ai.x; p.keeperTargetX = LANE_X[aiLane];
        p.scored = lane !== aiLane; p.resultLabel = p.scored ? FGM.L('penGoal') : FGM.L('penSavedAi');
      } else {
        p.targetX = LANE_X[aiLane]; p.targetY = GOAL_BOT_Y + 8; p.keeperStartX = this.player.x; p.keeperTargetX = LANE_X[lane];
        p.scored = lane !== aiLane; p.resultLabel = p.scored ? FGM.L('penConceded') : FGM.L('penSavedYou');
      }
      FGM.Audio.hit(1.4);
    },

    updatePenalty(dt) {
      const p = this.pen;
      if (p.phase === 'ANIMATING') {
        p.animT = Math.min(1, p.animT + dt / 0.42); const ease = 1 - Math.pow(1 - p.animT, 2);
        if (p.turn === 'PLAYER') this.ai.x = p.keeperStartX + (p.keeperTargetX - p.keeperStartX) * ease;
        else this.player.x = p.keeperStartX + (p.keeperTargetX - p.keeperStartX) * ease;
        if (!p.scored && p.animT > 0.85) { this.ball.x = p.targetX; this.ball.y = p.turn === 'PLAYER' ? GOAL_TOP_Y + 34 : GOAL_BOT_Y - 34; }
        else { this.ball.x = p.startX + (p.targetX - p.startX) * p.animT; this.ball.y = p.startY + (p.targetY - p.startY) * p.animT; }
        this.ball.angle += 0.25;
        if (p.animT >= 1) {
          if (p.scored) FGM.Audio.goal(); else FGM.Audio.hit(1.1);
          if (p.turn === 'PLAYER') { p.pResults.push(p.scored); this.bannerColor = p.scored ? '#22c55e' : '#ef4444'; }
          else { p.aResults.push(p.scored); this.bannerColor = p.scored ? '#ef4444' : '#22c55e'; }
          this.bannerText = p.resultLabel; p.phase = 'NEXT'; p.timer = 1.05; this.renderPenaltyDots();
        }
      } else if (p.phase === 'NEXT') {
        if ((p.timer -= dt) <= 0) { if (this.checkPenaltyWinner()) return; if (p.turn === 'PLAYER') p.turn = 'AI'; else { p.turn = 'PLAYER'; p.round++; } this.setupPenaltyKick(); }
      }
    },

    renderPenaltyDots() {
      const mk = (arr, id) => {
        const el = document.getElementById(id); el.innerHTML = '';
        for (let i = 0; i < Math.max(5, arr.length); i++) { const d = document.createElement('div'); d.className = 'pen-dot' + (i < arr.length ? (arr[i] ? ' hit' : ' miss') : ''); el.appendChild(d); }
      };
      mk(this.pen.pResults, 'penPlayerDots'); mk(this.pen.aResults, 'penAiDots');
    },

    checkPenaltyWinner() {
      const pG = this.pen.pResults.filter(Boolean).length, aG = this.pen.aResults.filter(Boolean).length;
      const pT = this.pen.pResults.length, aT = this.pen.aResults.length;
      if (pT <= 5 && aT <= 5) {
        if (pG > aG + (5 - aT)) { this.finishMatch(this.userClub.id, 'PEN'); return true; }
        if (aG > pG + (5 - pT)) { this.finishMatch(this.oppClub.id, 'PEN'); return true; }
        if (pT === 5 && aT === 5 && pG !== aG) { this.finishMatch(pG > aG ? this.userClub.id : this.oppClub.id, 'PEN'); return true; }
      } else if (pT === aT && pG !== aG) { this.finishMatch(pG > aG ? this.userClub.id : this.oppClub.id, 'PEN'); return true; }
      return false;
    },

    finishMatch(winnerId, extraNote) {
	  if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
      this.state = 'FINISHED'; this.active = false; canvas.classList.remove('pen-mode');
      document.getElementById('penControlsBar').classList.add('hidden'); this.renderLiveScores(120);

      const s = FGM.Career.state;
      if (this.matchInfo.isNational && FGM.National) {
        const userNatId = Number(s.manager?.natTeamId);
        const oppNatId = Number(this.matchInfo.oppNatId);
        const winNatId = winnerId === this.userClub.id ? userNatId : (winnerId === this.oppClub.id ? oppNatId : null);
        // Gol atan kullanıcı oyuncularının milli gollerini işle
        (this.metrics.userScorers || []).forEach(pid => {
          if (s.players[pid]) {
            s.players[pid].natGoals = (s.players[pid].natGoals || 0) + 1;
            s.players[pid].seasonNatGoals = (s.players[pid].seasonNatGoals || 0) + 1;
          }
        });
        if (this.matchInfo.phase === 'FINALS') {
          FGM.National.advanceFinalsStep(s, { uG: this.pScore, oG: this.aScore, winnerNatId: winNatId, note: extraNote, userScorerId: this.metrics.userScorers[0] || null });
        } else {
          FGM.Career.completeWeek(this.matchInfo, this.pScore, this.aScore, winnerId, extraNote, { isLiveMatch: true });
        }
        FGM.Career.save();
      } else {
        FGM.Career.completeWeek(
          this.matchInfo, this.pScore, this.aScore, winnerId, extraNote,
          {
            isLiveMatch: true,
            userScorers: this.metrics.userScorers,
            oppScorers: this.metrics.oppScorers,
            userYellowIds: this.matchYellowIds,
            bannedPlayerIds: this.bannedPlayerIds,
            oppYellowIds: this.aiMatchYellowIds,
            oppBannedPlayerIds: this.aiBannedPlayerIds
          },
          this.concurrent.preSimMap
        );
      }

      let title = FGM.L('drawTitle');
      if (winnerId === this.userClub.id) title = FGM.L('wonTitle');
      else if (winnerId === this.oppClub.id) title = FGM.L('lostTitle');

      const homeClub = this.matchInfo.isNational ? (this.matchInfo.isHome ? this.userClub : this.oppClub) : s.clubs[this.matchInfo.homeId];
      const awayClub = this.matchInfo.isNational ? (this.matchInfo.isHome ? this.oppClub : this.userClub) : s.clubs[this.matchInfo.awayId];
      const hScore = this.matchInfo.isHome ? this.pScore : this.aScore;
      const aScore = this.matchInfo.isHome ? this.aScore : this.pScore;
      const penStr = extraNote === 'PEN' ? `<br>${FGM.L('penTime')}: ${this.pen.pResults.filter(Boolean).length} - ${this.pen.aResults.filter(Boolean).length}` : '';
      const totalBans = this.bannedPlayerIds.length + this.aiBannedPlayerIds.length;
      const banStr = totalBans ? `<br><span style="color:#fca5a5;">${FGM.L('redCardCount', { n: totalBans })}</span>` : '';
      this.showOverlay(title, `<strong>${homeClub.name} ${hScore} - ${aScore} ${awayClub.name}</strong>${extraNote ? ` (${extraNote})` : ''}${penStr}${banStr}<br>${FGM.L('postsLbl')} ${this.metrics.postHits}`, FGM.L('backHub'), () => FGM.UI.Hub.show());
    },

    showOverlay(title, htmlBody, btnText, onClick) {
      document.getElementById('overlayContent').innerHTML = `<h2>${title}</h2><div style="color:var(--silver);font-size:0.9rem;margin-bottom:14px;">${htmlBody}</div><button id="ovActionBtn" class="primary">${btnText}</button>`;
      document.getElementById('matchOverlay').classList.remove('hidden');
      document.getElementById('ovActionBtn').onclick = onClick;
    },

    render() {
      this.drawPitchTurf();
      ctx.strokeStyle = 'rgba(255,255,255,0.68)'; ctx.lineWidth = 4;
      ctx.strokeRect(WALL_PAD, GOAL_TOP_Y, W - WALL_PAD * 2, GOAL_BOT_Y - GOAL_TOP_Y);
      ctx.beginPath(); ctx.moveTo(WALL_PAD, H / 2); ctx.lineTo(W - WALL_PAD, H / 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(W / 2, H / 2, 115, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.arc(W / 2, H / 2, 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeRect(W / 2 - 245, GOAL_TOP_Y, 490, 200); ctx.strokeRect(W / 2 - 245, GOAL_BOT_Y - 200, 490, 200);
      ctx.strokeRect(GOAL_L - 24, GOAL_TOP_Y, GOAL_W + 48, 76); ctx.strokeRect(GOAL_L - 24, GOAL_BOT_Y - 76, GOAL_W + 48, 76);
      ctx.beginPath(); ctx.arc(W / 2, 265, 6, 0, Math.PI * 2); ctx.arc(W / 2, H - 265, 6, 0, Math.PI * 2); ctx.fill();
      this.drawGoalNet(GOAL_L, 0, GOAL_W, GOAL_TOP_Y); this.drawGoalNet(GOAL_L, GOAL_BOT_Y, GOAL_W, H - GOAL_BOT_Y);

      for (const [px, py] of [[GOAL_L, GOAL_TOP_Y], [GOAL_R, GOAL_TOP_Y], [GOAL_L, GOAL_BOT_Y], [GOAL_R, GOAL_BOT_Y]]) {
        ctx.beginPath(); ctx.fillStyle = '#f8fafc'; ctx.arc(px, py, POST_R, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3; ctx.stroke();
      }
      if (this.ball.trail.length > 0) {
        const cols = ['#facc15', '#dc2626', '#1f2937', '#f59e0b'];
        this.ball.trail.forEach((pt, idx) => {
          ctx.save(); ctx.globalAlpha = Math.max(0, pt.life * 0.68); ctx.fillStyle = cols[idx % 4];
          ctx.beginPath(); ctx.arc(pt.x, pt.y, this.ball.r * (0.45 + 0.55 * pt.life), 0, Math.PI * 2); ctx.fill(); ctx.restore();
        });
      }

      this.drawCapsulePaddle(this.ai, this.kits.kAway, this.oppClub.short || 'AWAY');
      this.drawCapsulePaddle(this.player, this.kits.kHome, this.userClub.short || 'HOME');
      this.drawFevernova(this.ball.x, this.ball.y, this.ball.r, this.ball.angle, this.ball.mult >= (this.heatThreshold - 0.01));

      if (this.weather.key === 'SNOW') {
        ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        this.particles.forEach(pt => { ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.sz, 0, Math.PI * 2); ctx.fill(); });
      } else if (this.weather.key === 'RAIN') {
        ctx.fillStyle = 'rgba(6,18,32,0.16)'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(186,230,253,0.45)'; ctx.lineWidth = 1.6;
        this.particles.forEach(pt => { ctx.beginPath(); ctx.moveTo(pt.x, pt.y); ctx.lineTo(pt.x - 5, pt.y + 18); ctx.stroke(); });
      }

      if (this.bannerText) {
        ctx.save(); ctx.fillStyle = 'rgba(6,16,26,0.88)';
        ctx.beginPath(); ctx.roundRect(W / 2 - 310, H / 2 - 44, 620, 88, 12); ctx.fill();
        ctx.strokeStyle = this.bannerColor; ctx.lineWidth = 4; ctx.stroke();
        ctx.fillStyle = this.bannerColor; ctx.font = '900 26px Trebuchet MS,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(this.bannerText, W / 2, H / 2 + 2); ctx.restore();
      }
    },

    drawGoalNet(x, y, w, h) {
      ctx.save(); ctx.fillStyle = 'rgba(4,13,9,0.58)'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1.5;
      for (let gx = x; gx <= x + w; gx += 18) { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); }
      for (let gy = y; gy <= y + h; gy += 12) { ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke(); }
      ctx.restore();
    },

    drawCapsulePaddle(pad, kit, label) {
      const x = pad.x - pad.w / 2, y = pad.y - pad.h / 2, r = pad.h / 2, zw = pad.w / 3;
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(x + 3, y + 5, pad.w, pad.h, r); ctx.fill();
      ctx.beginPath(); ctx.roundRect(x, y, pad.w, pad.h, r); ctx.clip();
      ctx.fillStyle = kit[0]; ctx.fillRect(x, y, pad.w, pad.h);
      ctx.fillStyle = kit[1]; ctx.fillRect(pad.x - 14, y, 28, pad.h);
      ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + zw, y); ctx.lineTo(x + zw, y + pad.h); ctx.moveTo(x + zw * 2, y); ctx.lineTo(x + zw * 2, y + pad.h); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(x, y, pad.w, pad.h * 0.42);
      ctx.restore();
      ctx.beginPath(); ctx.roundRect(x, y, pad.w, pad.h, r);
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.font = '900 10px Segoe UI,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.strokeStyle = 'rgba(0,0,0,0.9)'; ctx.lineWidth = 2.5;
      ctx.strokeText(label, pad.x, pad.y + 0.5); ctx.fillText(label, pad.x, pad.y + 0.5);
    },

    drawFevernova(x, y, r, angle, isMax) {
      const ballFill = (this.weather?.key === 'SNOW') ? '#fb923c' : '#fefce8';
      ctx.save(); ctx.translate(x, y); if (isMax) { ctx.shadowColor = '#facc15'; ctx.shadowBlur = 24; }
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = ballFill; ctx.fill(); ctx.lineWidth = 1.8; ctx.strokeStyle = '#1e293b'; ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r - 0.5, 0, Math.PI * 2); ctx.clip(); ctx.rotate(angle);
      for (let i = 0; i < 3; i++) {
        ctx.save(); ctx.rotate((i * Math.PI * 2) / 3);
        ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(r * 0.72, -r * 0.55, r * 0.92, 0); ctx.quadraticCurveTo(r * 0.45, r * 0.15, 0, -2); ctx.fillStyle = '#eab308'; ctx.fill();
        ctx.beginPath(); ctx.moveTo(2, -1); ctx.quadraticCurveTo(r * 0.55, -r * 0.34, r * 0.7, -0.5); ctx.quadraticCurveTo(r * 0.35, r * 0.08, 2, -1); ctx.fillStyle = '#dc2626'; ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.78, r * 0.36, 2.3, 0, Math.PI * 2); ctx.fillStyle = '#1f2937'; ctx.fill(); ctx.restore();
      }
      ctx.restore();
      const grad = ctx.createRadialGradient(-r * 0.35, -r * 0.35, 1, 0, 0, r);
      grad.addColorStop(0, 'rgba(255,255,255,0.55)'); grad.addColorStop(0.5, 'rgba(255,255,255,0)'); grad.addColorStop(1, 'rgba(0,0,0,0.22)');
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = grad; ctx.fill(); ctx.restore();
    }
  };
})(window.FGM);