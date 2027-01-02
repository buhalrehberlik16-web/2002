window.FGM = window.FGM || {};
FGM.UI = FGM.UI || {};

(function (FGM) {
  FGM.UI.showView = function (viewId) {
    ['viewMenu', 'viewManagerCreate', 'viewSelect', 'viewClub', 'viewMatch'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('hidden', id !== viewId);
    });
    if (viewId === 'viewMenu' || viewId === 'viewManagerCreate' || viewId === 'viewSelect') {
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
      const st = FGM.Career.state;
      const c = FGM.Career.getUserClub();
      const natId = Number(st?.manager?.natTeamId) || 0;
      const label = c
        ? c.name
        : (natId ? FGM.Career.getNationName(natId) : (st?.manager?.name || 'Manager'));
      document.getElementById('mtContinueBadge').textContent = `${label} • ${st.yearLabel}`;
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
	  else if (!document.getElementById('viewManagerCreate').classList.contains('hidden')) openManagerCreate();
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

    let mgrDraft = {
      name: 'Alex Hunter',
      dob: '1968-06-15',
      nat1: 192,
      hasNat2: false,
      nat2: 73,
      mode: 'CLUB_ONLY',
      allowClubOffers: true,
      manMgt: 10,
      tacKnow: 10,
      motivating: 10,
      discipline: 10,
      youngsters: 10,
      business: 10
    };

    const openManagerCreate = () => {
      FGM.UI.showView('viewManagerCreate');
      const nations = FGM.National ? FGM.National.getAllNations() : [];
      const optsHtml = nations.map(n => `<option value="${n.id}">${n.name}</option>`).join('');

      const s1 = document.getElementById('selMgrNat1');
      const s2 = document.getElementById('selMgrNat2');
      const chk2 = document.getElementById('chkMgrNat2');
      const box2 = document.getElementById('mgrNat2RepBox');
      const descBox = document.getElementById('mgrModeDescBox');
      const clubOffWrap = document.getElementById('mgrNatClubOfferWrap');

      if (s1 && optsHtml) {
        s1.innerHTML = optsHtml;
        s1.value = String(mgrDraft.nat1 || 192);
      }
      if (s2 && optsHtml) {
        s2.innerHTML = optsHtml;
        s2.value = String(mgrDraft.nat2 || 73);
      }

      const syncNat2 = () => {
        mgrDraft.hasNat2 = chk2.checked;
        s2.disabled = !chk2.checked;
        s2.style.opacity = chk2.checked ? '1' : '0.5';
        box2.classList.toggle('hidden', !chk2.checked);
      };
      chk2.checked = mgrDraft.hasNat2;
      syncNat2();
      chk2.onchange = syncNat2;

      // Başlangıç: 6 özellik otomatik 10'ar puan dağıtılmış (Toplam 60, Taban 6, Maks 14)
      const attrDefs = [
        { key: 'manMgt', lblKey: 'attrManMgt', infoKey: 'attrInfoManMgt' },
        { key: 'tacKnow', lblKey: 'attrTacKnow', infoKey: 'attrInfoTacKnow' },
        { key: 'motivating', lblKey: 'attrMotivating', infoKey: 'attrInfoMotivating' },
        { key: 'discipline', lblKey: 'attrDiscipline', infoKey: 'attrInfoDiscipline' },
        { key: 'youngsters', lblKey: 'attrYoungsters', infoKey: 'attrInfoYoungsters' },
        { key: 'business', lblKey: 'attrBusiness', infoKey: 'attrInfoBusiness' }
      ];
      attrDefs.forEach(a => {
        if (mgrDraft[a.key] === undefined) mgrDraft[a.key] = 10;
      });
      const TOTAL_CAP = 60;
      let activeInfoKey = null;

      const renderAttrAllocator = () => {
        const usedTotal = attrDefs.reduce((sum, a) => sum + (mgrDraft[a.key] ?? 10), 0);
        const pointsLeft = TOTAL_CAP - usedTotal;
        const pill = document.getElementById('mgrPointsLeftPill');
        if (pill) {
          pill.textContent = `${FGM.L('mgrPointsLeftLbl')}: ${pointsLeft}`;
          pill.style.background = pointsLeft === 0 ? 'rgba(34,197,94,0.25)' : 'rgba(245,197,24,0.22)';
          pill.style.color = pointsLeft === 0 ? '#86efac' : 'var(--gold)';
        }
        const grid = document.getElementById('mgrAttrAllocGrid');
        if (!grid) return;
        grid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(280px, 1fr))';

        const infoHtml = activeInfoKey
          ? `<div style="grid-column:1 / -1;background:rgba(14,116,144,0.22);border:1px solid var(--sky);border-radius:6px;padding:8px 11px;font-size:0.8rem;color:#bae6fd;line-height:1.4;">
              ℹ️ ${FGM.L(activeInfoKey)}
            </div>`
          : '';

        grid.innerHTML = attrDefs.map(a => {
          const val = mgrDraft[a.key] ?? 10;
          const isOpen = activeInfoKey === a.infoKey;
          return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;background:rgba(4,11,18,0.7);border:1px solid ${isOpen ? 'var(--sky)' : 'var(--border)'};padding:7px 10px;border-radius:6px;">
            <span style="font-size:0.8rem;font-weight:800;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;">
              <span>${FGM.L(a.lblKey)}</span>
              <button type="button" data-attr-info="${a.infoKey}" title="Bilgi" style="flex-shrink:0;width:18px;height:18px;padding:0;display:inline-flex;align-items:center;justify-content:center;font-size:0.7rem;border-radius:50%;background:${isOpen ? 'var(--sky)' : 'rgba(56,189,248,0.18)'};color:${isOpen ? '#04111d' : '#7dd3fc'};border:1px solid var(--sky);">i</button>
            </span>
            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
              <button type="button" class="sm-btn" data-attr-dec="${a.key}" ${val <= 6 ? 'disabled' : ''}>−</button>
              <strong style="min-width:22px;text-align:center;color:var(--gold);font-size:0.95rem;">${val}</strong>
              <button type="button" class="sm-btn" data-attr-inc="${a.key}" ${(val >= 14 || pointsLeft <= 0) ? 'disabled' : ''}>+</button>
            </div>
          </div>`;
        }).join('') + infoHtml;

        grid.querySelectorAll('[data-attr-info]').forEach(btn => {
          btn.onclick = () => {
            const ik = btn.dataset.attrInfo;
            activeInfoKey = (activeInfoKey === ik) ? null : ik;
            renderAttrAllocator();
          };
        });
        grid.querySelectorAll('[data-attr-dec]').forEach(btn => {
          btn.onclick = () => {
            const k = btn.dataset.attrDec;
            if ((mgrDraft[k] ?? 10) > 6) { mgrDraft[k]--; renderAttrAllocator(); }
          };
        });
        grid.querySelectorAll('[data-attr-inc]').forEach(btn => {
          btn.onclick = () => {
            const k = btn.dataset.attrInc;
            const curSum = attrDefs.reduce((s, x) => s + (mgrDraft[x.key] ?? 10), 0);
            if ((mgrDraft[k] ?? 10) < 14 && curSum < TOTAL_CAP) { mgrDraft[k]++; renderAttrAllocator(); }
          };
        });
      };
      renderAttrAllocator();

      const syncMode = () => {
        document.querySelectorAll('#mgrModeTabs .tab-btn').forEach(b => {
          b.classList.toggle('active', b.dataset.mgrmode === mgrDraft.mode);
        });
        clubOffWrap.classList.toggle('hidden', mgrDraft.mode !== 'NATIONAL_ONLY');
        const descKey = mgrDraft.mode === 'NATIONAL_ONLY'
          ? 'mgrModeNatDesc'
          : (mgrDraft.mode === 'BOTH'
            ? 'mgrModeBothDesc'
            : (mgrDraft.mode === 'UNEMPLOYED' ? 'unemployedDesc' : 'mgrModeClubDesc'));
        descBox.innerHTML = FGM.L(descKey);
      };
      syncMode();

      document.querySelectorAll('#mgrModeTabs .tab-btn').forEach(btn => {
        btn.onclick = () => {
          mgrDraft.mode = btn.dataset.mgrmode;
          syncMode();
        };
      });

      document.getElementById('btnMgrBackMenu').onclick = () => renderMenu();
      document.getElementById('btnMgrProceed').onclick = () => {
        mgrDraft.name = (document.getElementById('inpMgrName').value || '').trim() || 'Manager';
        mgrDraft.dob = document.getElementById('inpMgrDob').value || '1968-06-15';
        mgrDraft.nat1 = Number(s1.value) || 192;
        mgrDraft.nat2 = chk2.checked ? (Number(s2.value) || 0) : 0;
        if (mgrDraft.nat2 === mgrDraft.nat1) mgrDraft.nat2 = 0;
        mgrDraft.allowClubOffers = document.getElementById('chkAllowClubOffers').checked;

        if (mgrDraft.mode === 'UNEMPLOYED') {
          FGM.Audio.init();
          FGM.Career.startNewCareer(null, Object.assign({}, mgrDraft));
          FGM.UI.Hub.show();
          return;
        }

        const pickTarget = mgrDraft.mode === 'NATIONAL_ONLY' ? 'NATIONAL' : 'CLUB';
        FGM.UI.Select.show(pickTarget, Object.assign({}, mgrDraft));
      };
    };

    document.getElementById('menuCardNewCareer').onclick = openManagerCreate;

    document.getElementById('btnConfirmClub').onclick = () => {
      const selId = FGM.UI.Select.selectedClubId;
      if (!selId) return;
      FGM.Audio.init();
      FGM.Career.startNewCareer(selId, FGM.UI.Select.managerDraft || mgrDraft);
      FGM.UI.Hub.show();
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