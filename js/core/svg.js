window.FGM = window.FGM || {};

(function (FGM) {
  function hexToRgb(hex) {
    const n = parseInt((hex || '#ffffff').slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function colorDist(h1, h2) {
    const [r1, g1, b1] = hexToRgb(h1);
    const [r2, g2, b2] = hexToRgb(h2);
    return Math.hypot(r1 - r2, g1 - g2, b1 - b2);
  }

  // Regionalliga Nord & Süd (2001/02) Gerçek Kulüp Renkleri ve Desenleri
  const CLUB_KIT_OVERRIDES = {
    GER_BRA: { kit1: ['#facc15', '#1d4ed8'], kit2: ['#1d4ed8', '#facc15'], pattern: 'stripe' }, // Eintracht Braunschweig (Sarı-Mavi)
    GER_LUB: { kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe' }, // VfB Lübeck (Yeşil-Beyaz)
    GER_RWE: { kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'half' },   // Rot-Weiss Essen (Kırmızı-Beyaz)
    GER_OSN: { kit1: ['#6d28d9', '#ffffff'], kit2: ['#ffffff', '#6d28d9'], pattern: 'plain' },  // VfL Osnabrück (Mor-Beyaz)
    GER_WAT: { kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe' }, // SG Wattenscheid 09 (Siyah-Beyaz)
    GER_UER: { kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#dc2626'], pattern: 'half' },   // KFC Uerdingen 05 (Kırmızı-Mavi)
    GER_CHE: { kit1: ['#38bdf8', '#ffffff'], kit2: ['#ffffff', '#38bdf8'], pattern: 'plain' },  // Chemnitzer FC (Gök Mavisi-Beyaz)
    GER_PAD: { kit1: ['#1d4ed8', '#111827'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe' }, // SC Paderborn 07 (Mavi-Siyah)
    GER_DUS: { kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'diag' },   // Fortuna Düsseldorf (Kırmızı-Beyaz)
    GER_ERZ: { kit1: ['#6d28d9', '#ffffff'], kit2: ['#ffffff', '#6d28d9'], pattern: 'stripe' }, // Erzgebirge Aue (Mor-Beyaz)
    GER_MAG: { kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe' }, // 1. FC Magdeburg (Mavi-Beyaz)
    GER_PRE: { kit1: ['#16a34a', '#111827'], kit2: ['#ffffff', '#16a34a'], pattern: 'stripe' }, // Preußen Münster (Yeşil-Siyah-Beyaz)
    GER_VER: { kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'half' },   // SC Verl (Siyah-Beyaz)
    GER_HOL: { kit1: ['#1d4ed8', '#dc2626'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'hoop' },   // Holstein Kiel (Mavi-Beyaz-Kırmızı)
    GER_DRE: { kit1: ['#facc15', '#111827'], kit2: ['#111827', '#facc15'], pattern: 'stripe' }, // Dresdner SC (Sarı-Siyah)
    GER_FOR: { kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'hoop' },   // Fortuna Köln (Kırmızı-Beyaz-Siyah)
    GER_LEV2: { kit1: ['#111827', '#dc2626'], kit2: ['#ffffff', '#dc2626'], pattern: 'diag' },  // Bayer Leverkusen II
    GER_WER2: { kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'plain' }, // Werder Bremen II
    GER_BUR: { kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'plain' },  // Wacker Burghausen (Siyah-Beyaz)
    GER_TRI: { kit1: ['#1d4ed8', '#111827'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'stripe' }, // Eintracht Trier (Mavi-Siyah)
    GER_REG: { kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'hoop' },   // Jahn Regensburg (Kırmızı-Beyaz)
    GER_AAL: { kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'stripe' }, // VfR Aalen (Siyah-Beyaz)
    GER_ERF: { kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe' }, // Rot-Weiß Erfurt (Kırmızı-Beyaz)
    GER_WEH: { kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe' }, // SV Wehen (Kırmızı-Siyah)
    GER_SIE: { kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'half' },   // Sportfreunde Siegen (Kırmızı-Beyaz)
    GER_OFF: { kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'diag' },   // Kickers Offenbach (Kırmızı-Beyaz)
    GER_STU2: { kit1: ['#dc2626', '#ffffff'], kit2: ['#ffffff', '#dc2626'], pattern: 'hoop' },  // VfB Stuttgart II
    GER_STG: { kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'plain' },  // Stuttgarter Kickers (Mavi-Beyaz)
    GER_HOF: { kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'half' },   // TSG Hoffenheim (Mavi-Beyaz)
    GER_ELV: { kit1: ['#111827', '#ffffff'], kit2: ['#ffffff', '#111827'], pattern: 'diag' },   // SV Elversberg (Siyah-Beyaz)
    GER_DAR: { kit1: ['#1d4ed8', '#ffffff'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'hoop' },   // SV Darmstadt 98 (Mavi-Beyaz)
    GER_FUL: { kit1: ['#dc2626', '#111827'], kit2: ['#ffffff', '#dc2626'], pattern: 'half' },   // Borussia Fulda (Kırmızı-Siyah)
    GER_ANS: { kit1: ['#16a34a', '#ffffff'], kit2: ['#ffffff', '#16a34a'], pattern: 'half' },   // SpVgg Ansbach (Yeşil-Beyaz)
    GER_KAI2: { kit1: ['#7f1d1d', '#ffffff'], kit2: ['#ffffff', '#7f1d1d'], pattern: 'plain' }, // 1. FC Kaiserslautern II
    GER_BAY2: { kit1: ['#dc2626', '#1d4ed8'], kit2: ['#ffffff', '#dc2626'], pattern: 'stripe' }, // Bayern München II
    GER_MAN2: { kit1: ['#1d4ed8', '#111827'], kit2: ['#ffffff', '#1d4ed8'], pattern: 'half' }   // Waldhof Mannheim II
  };

  function getResolvedClubVisual(club) {
    if (!club) return { kit1: ['#1d4ed8', '#ffffff'], kit2: ['#dc2626', '#ffffff'], pattern: 'stripe' };
    const ov = CLUB_KIT_OVERRIDES[club.id];
    if (ov) return ov;
    return {
      kit1: club.kit1 || ['#1d4ed8', '#ffffff'],
      kit2: club.kit2 || ['#dc2626', '#ffffff'],
      pattern: club.pattern || 'stripe'
    };
  }

  FGM.SVG = {
    flag(id, sizeClass = '') {
      const custom = FGM.NATION_FLAGS && FGM.NATION_FLAGS[id];
      if (custom) {
        return `<svg viewBox="0 0 30 20" class="flag-svg ${sizeClass}" aria-hidden="true">${custom}</svg>`;
      }
      // Mevcut switch(id) bloğu yedek olarak aynen kalabilir
      switch (id) {
        case 'TUR': body = `<rect width="30" height="20" fill="#dc2626"/><circle cx="12" cy="10" r="4.6" fill="#fff"/><circle cx="13.5" cy="10" r="3.7" fill="#dc2626"/><polygon points="18.5,8.2 19.1,9.7 20.6,9.7 19.4,10.6 19.9,12 18.5,11.1 17.1,12 17.6,10.6 16.4,9.7 17.9,9.7" fill="#fff"/>`; break;
        case 'ENG': body = `<rect width="30" height="20" fill="#fff"/><rect x="13" width="4" height="20" fill="#dc2626"/><rect y="8" width="30" height="4" fill="#dc2626"/>`; break;
        case 'ESP': body = `<rect width="30" height="5" fill="#dc2626"/><rect y="5" width="30" height="10" fill="#facc15"/><rect y="15" width="30" height="5" fill="#dc2626"/><rect x="6" y="7.5" width="3.5" height="5" fill="#b91c1c"/>`; break;
        case 'ITA': body = `<rect width="10" height="20" fill="#16a34a"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#dc2626"/>`; break;
        case 'GER': body = `<rect width="30" height="6.7" fill="#111"/><rect y="6.7" width="30" height="6.7" fill="#dc2626"/><rect y="13.3" width="30" height="6.7" fill="#facc15"/>`; break;
        case 'FRA': body = `<rect width="10" height="20" fill="#1d4ed8"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#dc2626"/>`; break;
        case 'RUS': body = `<rect width="30" height="6.7" fill="#fff"/><rect y="6.7" width="30" height="6.7" fill="#1d4ed8"/><rect y="13.3" width="30" height="6.7" fill="#dc2626"/>`; break;
        case 'NED': body = `<rect width="30" height="6.7" fill="#dc2626"/><rect y="6.7" width="30" height="6.7" fill="#fff"/><rect y="13.3" width="30" height="6.7" fill="#1d4ed8"/>`; break;
        case 'POR': body = `<rect width="12" height="20" fill="#15803d"/><rect x="12" width="18" height="20" fill="#dc2626"/><circle cx="12" cy="10" r="3.6" fill="#facc15" stroke="#b91c1c" stroke-width="0.8"/>`; break;
        case 'SCO': body = `<rect width="30" height="20" fill="#1d4ed8"/><path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" stroke-width="3.6"/>`; break;
        case 'BEL': body = `<rect width="10" height="20" fill="#111"/><rect x="10" width="10" height="20" fill="#facc15"/><rect x="20" width="10" height="20" fill="#dc2626"/>`; break;
        case 'GRE': body = `<rect width="30" height="20" fill="#1d4ed8"/><rect y="4" width="30" height="2.5" fill="#fff"/><rect y="9" width="30" height="2.5" fill="#fff"/><rect y="14" width="30" height="2.5" fill="#fff"/><rect width="12" height="11" fill="#1d4ed8"/><rect x="4.8" width="2.4" height="11" fill="#fff"/><rect y="4.3" width="12" height="2.4" fill="#fff"/>`; break;
        case 'UKR': body = `<rect width="30" height="10" fill="#2563eb"/><rect y="10" width="30" height="10" fill="#facc15"/>`; break;
        case 'CZE': body = `<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#dc2626"/><polygon points="0,0 14,10 0,20" fill="#1d4ed8"/>`; break;
        case 'DEN': body = `<rect width="30" height="20" fill="#dc2626"/><rect x="9" width="3.5" height="20" fill="#fff"/><rect y="8.2" width="30" height="3.5" fill="#fff"/>`; break;
        case 'NOR': body = `<rect width="30" height="20" fill="#dc2626"/><rect x="8.5" width="4.5" height="20" fill="#fff"/><rect y="7.7" width="30" height="4.5" fill="#fff"/><rect x="9.5" width="2.5" height="20" fill="#1e3a8a"/><rect y="8.7" width="30" height="2.5" fill="#1e3a8a"/>`; break;
        case 'SWE': body = `<rect width="30" height="20" fill="#1d4ed8"/><rect x="9" width="3.5" height="20" fill="#facc15"/><rect y="8.2" width="30" height="3.5" fill="#facc15"/>`; break;
        case 'SUI': body = `<rect width="30" height="20" fill="#dc2626"/><rect x="13" y="4" width="4" height="12" fill="#fff"/><rect x="9" y="8" width="12" height="4" fill="#fff"/>`; break;
        case 'AUT': body = `<rect width="30" height="6.7" fill="#dc2626"/><rect y="6.7" width="30" height="6.7" fill="#fff"/><rect y="13.3" width="30" height="6.7" fill="#dc2626"/>`; break;
        case 'CRO': body = `<rect width="30" height="6.7" fill="#dc2626"/><rect y="6.7" width="30" height="6.7" fill="#fff"/><rect y="13.3" width="30" height="6.7" fill="#1d4ed8"/><rect x="12" y="6.5" width="6" height="7" fill="#dc2626" stroke="#fff" stroke-width="0.7"/>`; break;
        case 'POL': body = `<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#dc2626"/>`; break;
      }
      return `<svg viewBox="0 0 30 20" class="flag-svg ${sizeClass}" aria-hidden="true">${body}</svg>`;
    },

    crest(club, sizeClass = '') {
      if (!club) return '';
      const vis = getResolvedClubVisual(club);
      const c1 = vis.kit1[0] || '#1d4ed8';
      const c2 = vis.kit1[1] || '#ffffff';
      const pat = vis.pattern || 'stripe';
      const clipId = `cr_${club.id}_${Math.random().toString(36).slice(2, 6)}`;
      let inner = `<rect width="40" height="44" fill="${c1}"/>`;
      if (pat === 'stripe') {
        inner += `<rect x="8" width="7" height="44" fill="${c2}"/><rect x="25" width="7" height="44" fill="${c2}"/>`;
      } else if (pat === 'half') {
        inner += `<rect x="20" width="20" height="44" fill="${c2}"/>`;
      } else if (pat === 'hoop') {
        inner += `<rect y="12" width="40" height="8" fill="${c2}"/><rect y="26" width="40" height="8" fill="${c2}"/>`;
      } else if (pat === 'diag') {
        inner += `<polygon points="0,34 34,0 40,0 40,8 8,44 0,44" fill="${c2}"/>`;
      } else {
        inner += `<circle cx="20" cy="22" r="11" fill="none" stroke="${c2}" stroke-width="3"/>`;
      }

      const label = (club.short || club.id.slice(0, 3)).toUpperCase().slice(0, 3);
      return `<svg viewBox="0 0 40 44" class="crest-svg ${sizeClass}" aria-hidden="true">
        <defs><clipPath id="${clipId}"><path d="M4,4 L36,4 L36,24 Q36,36 20,42 Q4,36 4,24 Z"/></clipPath></defs>
        <g clip-path="url(#${clipId})">${inner}</g>
        <path d="M4,4 L36,4 L36,24 Q36,36 20,42 Q4,36 4,24 Z" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
        <text x="20" y="25" text-anchor="middle" fill="#fff" font-family="Trebuchet MS,sans-serif" font-weight="900" font-size="10.5" style="paint-order:stroke;stroke:#040b12;stroke-width:3.2px;stroke-linejoin:round;">${label}</text>
      </svg>`;
    },

    resolveKits(homeClub, awayClub) {
      const vHome = getResolvedClubVisual(homeClub);
      const vAway = getResolvedClubVisual(awayClub);
      const kHome = vHome.kit1;
      let kAway = vAway.kit1;
      if (colorDist(kHome[0], kAway[0]) < 115) {
        kAway = vAway.kit2 || ['#ffffff', '#111827'];
        if (colorDist(kHome[0], kAway[0]) < 95 && colorDist(kHome[0], vAway.kit1[0]) > colorDist(kHome[0], kAway[0])) {
          kAway = vAway.kit1;
        }
      }
      return { kHome, kAway };
    }
  };
})(window.FGM);
