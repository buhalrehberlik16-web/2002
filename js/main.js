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

async function renderMenu() {
    FGM.MatchEngine.active = false;
    FGM.UI.showView('viewMenu');

    const leagues = FGM.Registry.getAllLeagues();
    const totalClubs = leagues.reduce((s, l) => s + l.clubs.length, 0);
    const countries = FGM.Registry.getCountries();
    const tierBuckets = [];
    countries.forEach(c => {
      FGM.Registry.getTierGroupsByCountry(c.id).forEach(tb => {
        tierBuckets.push({ countryId: c.id, tb });
      });
    });

    document.getElementById('menuMetaSummary').innerHTML = `<span class="meta-pill">🏆 ${leagues.length} ${FGM.L('leagueLabel')}</span><span class="meta-pill">🏟️ ${totalClubs} ${FGM.L('clubsWord')}</span>`;

    const menuBox = document.getElementById('menuLoadedLeagues');
    menuBox.innerHTML = tierBuckets.map(({ countryId, tb }, idx) => {
      if (!tb.isMulti) {
        const l = tb.leagues[0];
        return `<div class="loaded-league-item"><span>${FGM.SVG.flag(countryId)} <strong>${FGM.T(l.name)}</strong> (${FGM.L('tierWord')} ${tb.tier})</span><span style="color:var(--gold);font-weight:800;">${tb.totalClubs} ${FGM.L('clubsWord')}</span></div>`;
      }
      const subHtml = tb.leagues.map(l => {
        const gLbl = FGM.Registry.getGroupLabel(l, tb.parentName);
        return `<div style="display:flex;justify-content:space-between;padding:3px 6px;font-size:0.75rem;color:var(--silver);border-top:1px solid rgba(255,255,255,0.05);"><span>↳ ${gLbl}</span><span style="color:var(--gold);">${l.clubs.length} ${FGM.L('clubsWord')}</span></div>`;
      }).join('');
      return `<div class="loaded-league-item" style="flex-direction:column;align-items:stretch;gap:4px;">
        <div data-menutoggle="mlg_${idx}" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
          <span>${FGM.SVG.flag(countryId)} <strong>${tb.parentName}</strong> (${FGM.L('tierWord')} ${tb.tier} • ${tb.leagues.length} ${FGM.L('groupsWord')}) ▾</span>
          <span style="color:var(--gold);font-weight:800;">${tb.totalClubs} ${FGM.L('clubsWord')}</span>
        </div>
        <div id="mlg_${idx}" class="hidden" style="padding-left:14px;">${subHtml}</div>
      </div>`;
    }).join('') || `<div style="color:var(--muted);">-</div>`;

    menuBox.querySelectorAll('[data-menutoggle]').forEach(el => {
      el.onclick = () => {
        const tgt = document.getElementById(el.dataset.menutoggle);
        if (tgt) tgt.classList.toggle('hidden');
      };
    });

    const hasSave = FGM.Career.hasSave();
    const contBtn = document.getElementById('menuCardContinue');
    contBtn.classList.toggle('hidden', !hasSave);
    if (hasSave && (await FGM.Career.loadAsync())) {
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
    document.getElementById('btnSaveCareer').onclick = async () => {
      const ok = await FGM.Career.saveToPickedFile(false);
      if (ok) {
        const fname = FGM.Career._saveFileHandle?.name || '';
        FGM.Utils.showToast(FGM.L('savedToast'), fname);
      }
    };
    document.getElementById('menuCardContinue').onclick = async () => {
      if (await FGM.Career.loadAsync()) FGM.UI.Hub.show();
    };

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
      const next = FGM.Career.getUserNextMatch();
      const nextComp = next ? (next.comp === 'CUP' ? 'CUP' : (next.comp === 'CL' ? 'CL' : (next.comp === 'UEFA' ? 'UEFA' : 'LEAGUE'))) : null;
      FGM.Rating.autoPickXI(club, FGM.Career.state.players, nextComp);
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