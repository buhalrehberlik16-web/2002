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
    document.documentElement.lang = FGM.lang || 'tr';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = FGM.L(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = FGM.L(el.dataset.i18nPlaceholder);
    });
    document.getElementById('btnSound').textContent = FGM.Audio.enabled ? FGM.L('soundOn') : FGM.L('soundOff');
  }

  function renderMenu() {
    FGM.MatchEngine.active = false;
    FGM.UI.showView('viewMenu');

    const leagues = FGM.Registry.getAllLeagues();
    const totalClubs = leagues.reduce((s, l) => s + l.clubs.length, 0);
    document.getElementById('menuMetaSummary').innerHTML = `<span class="meta-pill">🏆 ${leagues.length} ${FGM.L('leagueLabel')}</span><span class="meta-pill">🏟️ ${totalClubs} ${FGM.L('clubsWord')}</span>`;
    document.getElementById('menuLoadedLeagues').innerHTML = leagues.map(l => `<div class="loaded-league-item"><span>${FGM.SVG.flag(l.countryId)} <strong>${FGM.T(l.name)}</strong> (Tier ${l.tier})</span><span style="color:var(--gold);font-weight:800;">${l.clubs.length} ${FGM.L('clubsWord')}</span></div>`).join('') || `<div style="color:var(--muted);">-</div>`;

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
    const langs = FGM.getLanguages ? FGM.getLanguages() : [];
    if (langs.length) {
      langSel.innerHTML = langs.map(l => `<option value="${l.code}">${l.label}</option>`).join('');
    }
    if (!FGM.LANGUAGES[FGM.lang] && langs.length) FGM.lang = langs[0].code;
    langSel.value = FGM.lang;

    langSel.onchange = () => {
      FGM.lang = langSel.value;
      try { localStorage.setItem('fgm2002_lang', FGM.lang); } catch {}
      applyTexts();
      if (!document.getElementById('viewMenu').classList.contains('hidden')) renderMenu();
      else if (!document.getElementById('viewSelect').classList.contains('hidden')) FGM.UI.Select.render();
      else if (!document.getElementById('viewClub').classList.contains('hidden')) { FGM.UI.Hub.refreshHeaderAndTopBar(); FGM.UI.Hub.renderActiveTab(); }
      else if (!document.getElementById('viewMatch').classList.contains('hidden') && FGM.MatchEngine.active) { FGM.MatchEngine.updateHud(); }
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