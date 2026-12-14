window.FGM = window.FGM || {};
FGM.UI = FGM.UI || {};

(function (FGM) {
  FGM.UI.showView = function (viewId) {
    ['viewMenu', 'viewSelect', 'viewClub', 'viewMatch'].forEach(id => {
      document.getElementById(id).classList.toggle('hidden', id !== viewId);
    });
    if (viewId === 'viewMenu' || viewId === 'viewSelect') {
      document.getElementById('hdrClubStatus').classList.add('hidden');
      document.getElementById('btnSaveCareer').classList.add('hidden');
    }
  };

  function applyTexts() {
    document.getElementById('hdrTitleMain').textContent = FGM.L('hdrTitle');
    document.getElementById('btnHomeMenu').textContent = FGM.L('homeMenu');
    document.getElementById('btnSaveCareer').textContent = FGM.L('saveBtn');
    document.getElementById('btnSound').textContent = FGM.Audio.enabled ? FGM.L('soundOn') : FGM.L('soundOff');

    document.getElementById('menuHeroTitle').textContent = FGM.L('menuTitle');
    document.getElementById('menuHeroSub').textContent = FGM.L('menuSub');
    document.getElementById('mtContinueTitle').textContent = FGM.L('mtContinueT');
    document.getElementById('mtContinueDesc').textContent = FGM.L('mtContinueD');
    document.getElementById('mtNewTitle').textContent = FGM.L('mtNewT');
    document.getElementById('mtNewDesc').textContent = FGM.L('mtNewD');
    document.getElementById('lblLoadedLeagues').textContent = FGM.L('loadedLeagues');

    document.getElementById('selHeroTitle').textContent = FGM.L('selTitle');
    document.getElementById('selHeroSub').textContent = FGM.L('selSub');
    document.getElementById('btnConfirmClub').textContent = FGM.L('confirmClub');
    document.getElementById('lblSelectCountry').textContent = FGM.L('selCountry');
    document.getElementById('lblSelectLeague').textContent = FGM.L('selLeague');

    document.getElementById('tabBtnOverview').textContent = FGM.L('tabOverview');
    document.getElementById('tabBtnSquad').textContent = FGM.L('tabSquad');
    document.getElementById('tabBtnTransfer').textContent = FGM.L('tabTransfer');
    document.getElementById('tabBtnFinances').textContent = FGM.L('tabFinances');
    document.getElementById('tabBtnLeagues').textContent = FGM.L('tabLeagues');
    document.getElementById('tabBtnEuro').textContent = FGM.L('tabEuro');

    document.getElementById('lblNextMatch').textContent = FGM.L('nextMatch');
    document.getElementById('lblClubStatsTitle').textContent = FGM.L('seasonSummary');
    document.getElementById('lblMiniStandings').textContent = FGM.L('miniStandings');
    document.getElementById('lblClubSchedule').textContent = FGM.L('clubSchedule');
    document.getElementById('lblFormationTitle').textContent = FGM.L('formationTitle');
    document.getElementById('btnAutoPickXI').textContent = FGM.L('autoPickXI');
    document.getElementById('lblFullSquad').textContent = FGM.L('fullSquad');
    document.getElementById('lblLineupHint').textContent = FGM.L('lineupHint');
    document.getElementById('lblTransferTitle').textContent = FGM.L('transferTitle');
    document.getElementById('trSearchInput').placeholder = FGM.L('searchPlaceholder');
    document.getElementById('lblWageListTitle').textContent = FGM.L('wageListTitle');
    document.getElementById('lblFinanceLogTitle').textContent = FGM.L('financeLogTitle');
    document.getElementById('lTabTable').textContent = FGM.L('lTable');
    const lStatsEl = document.getElementById('lTabStats');
    if (lStatsEl) lStatsEl.textContent = FGM.lang === 'en' ? '📊 League Stats' : '📊 Lig İstatistikleri';
    document.getElementById('lTabFixtures').textContent = FGM.L('lFixtures');
    document.getElementById('eTabCL').textContent = FGM.L('eCL');
    document.getElementById('eTabUEFA').textContent = FGM.L('eUEFA');
    document.getElementById('eTabHistory').textContent = FGM.L('eHist');

    document.getElementById('lblMatchCenter').textContent = FGM.L('matchCenter');
    document.getElementById('lblHoldMeter').textContent = FGM.L('holdMeter');
    document.getElementById('lblAiTactic').textContent = FGM.L('aiTactic');
    document.getElementById('lblPosts').textContent = FGM.L('postsLbl');
    document.getElementById('lblLiveScores').textContent = FGM.L('liveScores');
    document.getElementById('lblPenHudTitle').textContent = FGM.L('penTitle');
    document.getElementById('lblPenYou').textContent = FGM.L('you');
    document.getElementById('lblPenOpp').textContent = FGM.L('opp');
  }

  function renderMenu() {
    FGM.MatchEngine.active = false;
    FGM.UI.showView('viewMenu');

    const leagues = FGM.Registry.getAllLeagues();
    const totalClubs = leagues.reduce((s, l) => s + l.clubs.length, 0);
    document.getElementById('menuMetaSummary').innerHTML = `<span class="meta-pill">🏆 ${leagues.length} Lig</span><span class="meta-pill">🏟️ ${totalClubs} ${FGM.L('clubsWord')}</span>`;
    document.getElementById('menuLoadedLeagues').innerHTML = leagues.map(l => `<div class="loaded-league-item"><span>${FGM.SVG.flag(l.countryId)} <strong>${FGM.T(l.name)}</strong> (Tier ${l.tier})</span><span style="color:var(--gold);font-weight:800;">${l.clubs.length} ${FGM.L('clubsWord')}</span></div>`).join('') || `<div style="color:var(--muted);">Henüz lig yüklenmedi.</div>`;

    const hasSave = FGM.Career.hasSave();
    const contBtn = document.getElementById('menuCardContinue');
    contBtn.classList.toggle('hidden', !hasSave);
    if (hasSave && FGM.Career.load()) {
      const c = FGM.Career.getUserClub();
      document.getElementById('mtContinueBadge').textContent = c ? `${c.name} • ${FGM.Career.state.yearLabel}` : 'Saved Career';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const langSel = document.getElementById('langSelect');
    langSel.value = FGM.lang;
    langSel.onchange = () => {
      FGM.lang = langSel.value;
      try { localStorage.setItem('fgm2002_lang', FGM.lang); } catch {}
      applyTexts();
      if (!document.getElementById('viewMenu').classList.contains('hidden')) renderMenu();
      else if (!document.getElementById('viewSelect').classList.contains('hidden')) FGM.UI.Select.render();
      else if (!document.getElementById('viewClub').classList.contains('hidden')) { FGM.UI.Hub.refreshHeaderAndTopBar(); FGM.UI.Hub.renderActiveTab(); }
    };

    document.getElementById('btnSound').onclick = () => {
      FGM.Audio.enabled = !FGM.Audio.enabled;
      document.getElementById('btnSound').textContent = FGM.Audio.enabled ? FGM.L('soundOn') : FGM.L('soundOff');
    };

    document.getElementById('btnHomeMenu').onclick = () => { if (!FGM.MatchEngine.active) renderMenu(); };
    document.getElementById('btnSaveCareer').onclick = () => { FGM.Career.save(); FGM.Utils.showToast(FGM.L('savedToast'), ''); };
    document.getElementById('menuCardContinue').onclick = () => { if (FGM.Career.load()) FGM.UI.Hub.show(); };
    document.getElementById('menuCardNewCareer').onclick = () => FGM.UI.Select.show();

    document.getElementById('btnConfirmClub').onclick = () => {
      const cid = FGM.UI.Select.selectedClubId; if (!cid) return;
      FGM.Audio.init(); FGM.Career.startNewCareer(cid); FGM.UI.Hub.show();
    };

    document.querySelectorAll('#hubNavTabs .tab-btn').forEach(btn => { btn.onclick = () => FGM.UI.Hub.switchTab(btn.dataset.tab); });

	document.querySelectorAll('#transferModeBtns .tab-btn').forEach(btn => {
      btn.onclick = () => {
        FGM.UI.Transfer.mode = btn.dataset.trmode;
        FGM.UI.Transfer.render();
      };
    });

    document.getElementById('trFilterMode').onchange = e => {
      if (e.target.value) {
        FGM.UI.Transfer.mode = e.target.value;
        FGM.UI.Transfer.render();
      }
    };

    document.getElementById('btnSquadAcademy').onclick = () => {
      FGM.UI.Hub.openAcademyModal();
    };

    document.getElementById('trAffordSub').onchange = () => FGM.UI.Transfer.render();
    ['trFilterLeague', 'trFilterPos'].forEach(id => { document.getElementById(id).onchange = () => FGM.UI.Transfer.render(); });

    document.querySelectorAll('#leagueSubTabs .tab-btn').forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll('#leagueSubTabs .tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active'); FGM.UI.Hub.leagueTab = btn.dataset.ltab; FGM.UI.Hub.renderLeaguesTab();
      };
    });

    document.querySelectorAll('#euroSubTabs .tab-btn').forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll('#euroSubTabs .tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active'); FGM.UI.Hub.euroTab = btn.dataset.etab; FGM.UI.Hub.renderEuroTab();
      };
    });
	
	document.querySelectorAll('#cupSubTabs .tab-btn').forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll('#cupSubTabs .tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active'); FGM.UI.Hub.cupTab = btn.dataset.ctab; FGM.UI.Hub.renderCupTab();
      };
    });

    document.querySelectorAll('#newsFilterTabs .tab-btn').forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll('#newsFilterTabs .tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active'); FGM.UI.Hub.newsFilter = btn.dataset.nf; FGM.UI.Hub.renderNewsTab();
      };
    });

    document.getElementById('btnAutoPickXI').onclick = () => {
      const club = FGM.Career.getUserClub();
      FGM.Rating.autoPickXI(club, FGM.Career.state.players);
      FGM.Career.save(); FGM.UI.Hub.refreshHeaderAndTopBar(); FGM.UI.Squad.render();
    };
	
	document.getElementById('btnSquadStatsView').onclick = () => {
      FGM.UI.Squad.toggleStatsMode();
    };

    document.getElementById('trSearchInput').oninput = () => FGM.UI.Transfer.render();

    applyTexts();
    renderMenu();
  });
})(window.FGM);