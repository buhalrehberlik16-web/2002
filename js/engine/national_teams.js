window.FGM = window.FGM || {};

(function (FGM) {
  const { clamp, shuffle } = FGM.Utils;

  const NATION_CONFIG = [
    // UEFA (51 Ülke)
    { id: 69, ids: [69, 68], iso: 'FRA', conf: 'UEFA', rep: 94 },
    { id: 94, ids: [94], iso: 'ITA', conf: 'UEFA', rep: 91 },
    { id: 171, ids: [171], iso: 'ESP', conf: 'UEFA', rep: 90 },
    { id: 73, ids: [73], iso: 'GER', conf: 'UEFA', rep: 89 },
    { id: 60, ids: [60], iso: 'ENG', conf: 'UEFA', rep: 89 },
    { id: 83, ids: [83], iso: 'NED', conf: 'UEFA', rep: 88 },
    { id: 149, ids: [149], iso: 'POR', conf: 'UEFA', rep: 86 },
    { id: 50, ids: [50], iso: 'CZE', conf: 'UEFA', rep: 82 },
    { id: 179, ids: [179], iso: 'SWE', conf: 'UEFA', rep: 80 },
    { id: 209, ids: [209], iso: 'SRB', conf: 'UEFA', rep: 80 },
    { id: 47, ids: [47], iso: 'CRO', conf: 'UEFA', rep: 79 },
    { id: 52, ids: [52, 51], iso: 'DEN', conf: 'UEFA', rep: 79 },
    { id: 192, ids: [192], iso: 'TUR', conf: 'UEFA', rep: 78 },
    { id: 154, ids: [154], iso: 'RUS', conf: 'UEFA', rep: 78 },
    { id: 153, ids: [153], iso: 'ROU', conf: 'UEFA', rep: 77 },
    { id: 138, ids: [138], iso: 'NOR', conf: 'UEFA', rep: 76 },
    { id: 19, ids: [19], iso: 'BEL', conf: 'UEFA', rep: 76 },
    { id: 92, ids: [92], iso: 'IRL', conf: 'UEFA', rep: 76 },
    { id: 148, ids: [148], iso: 'POL', conf: 'UEFA', rep: 75 },
    { id: 200, ids: [200], iso: 'UKR', conf: 'UEFA', rep: 75 },
    { id: 160, ids: [160], iso: 'SCO', conf: 'UEFA', rep: 74 },
    { id: 75, ids: [75], iso: 'GRE', conf: 'UEFA', rep: 73 },
    { id: 180, ids: [180], iso: 'SUI', conf: 'UEFA', rep: 73 },
    { id: 12, ids: [12], iso: 'AUT', conf: 'UEFA', rep: 72 },
    { id: 30, ids: [30], iso: 'BUL', conf: 'UEFA', rep: 72 },
    { id: 166, ids: [166], iso: 'SVN', conf: 'UEFA', rep: 71 },
    { id: 165, ids: [165], iso: 'SVK', conf: 'UEFA', rep: 70 },
    { id: 68, ids: [68], iso: 'FIN', conf: 'UEFA', rep: 69 },
    { id: 86, ids: [86], iso: 'HUN', conf: 'UEFA', rep: 68 },
    { id: 93, ids: [93], iso: 'ISR', conf: 'UEFA', rep: 68 },
    { id: 25, ids: [25], iso: 'BIH', conf: 'UEFA', rep: 67 },
    { id: 207, ids: [207], iso: 'WAL', conf: 'UEFA', rep: 67 },
    { id: 128, ids: [128, 137], iso: 'NIR', conf: 'UEFA', rep: 65 },
    { id: 87, ids: [87], iso: 'ISL', conf: 'UEFA', rep: 65 },
    { id: 72, ids: [72], iso: 'GEO', conf: 'UEFA', rep: 64 },
    { id: 65, ids: [65], iso: 'MKD', conf: 'UEFA', rep: 62 },
    { id: 18, ids: [18], iso: 'BLR', conf: 'UEFA', rep: 61 },
    { id: 110, ids: [110], iso: 'LTU', conf: 'UEFA', rep: 60 },
    { id: 49, ids: [49], iso: 'CYP', conf: 'UEFA', rep: 59 },
    { id: 104, ids: [104], iso: 'LVA', conf: 'UEFA', rep: 59 },
    { id: 1, ids: [1], iso: 'ALB', conf: 'UEFA', rep: 58 },
    { id: 63, ids: [63], iso: 'EST', conf: 'UEFA', rep: 57 },
    { id: 9, ids: [9], iso: 'ARM', conf: 'UEFA', rep: 55 },
    { id: 122, ids: [122], iso: 'MDA', conf: 'UEFA', rep: 54 },
    { id: 13, ids: [13], iso: 'AZE', conf: 'UEFA', rep: 52 },
    { id: 66, ids: [66], iso: 'FRO', conf: 'UEFA', rep: 48 },
    { id: 118, ids: [118], iso: 'MLT', conf: 'UEFA', rep: 47 },
    { id: 109, ids: [109], iso: 'LIE', conf: 'UEFA', rep: 45 },
    { id: 111, ids: [111], iso: 'LUX', conf: 'UEFA', rep: 45 },
    { id: 4, ids: [4], iso: 'AND', conf: 'UEFA', rep: 43 },
    { id: 157, ids: [157], iso: 'SMR', conf: 'UEFA', rep: 41 },

    // CONMEBOL (10 Ülke)
    { id: 27, ids: [27], iso: 'BRA', conf: 'CONMEBOL', rep: 95 },
    { id: 8, ids: [8], iso: 'ARG', conf: 'CONMEBOL', rep: 93 },
    { id: 43, ids: [43], iso: 'COL', conf: 'CONMEBOL', rep: 82 },
    { id: 201, ids: [201, 198], iso: 'URU', conf: 'CONMEBOL', rep: 81 },
    { id: 144, ids: [144], iso: 'PAR', conf: 'CONMEBOL', rep: 80 },
    { id: 41, ids: [41], iso: 'CHI', conf: 'CONMEBOL', rep: 78 },
    { id: 57, ids: [57], iso: 'ECU', conf: 'CONMEBOL', rep: 76 },
    { id: 146, ids: [146, 145], iso: 'PER', conf: 'CONMEBOL', rep: 74 },
    { id: 24, ids: [24], iso: 'BOL', conf: 'CONMEBOL', rep: 68 },
    { id: 204, ids: [204], iso: 'VEN', conf: 'CONMEBOL', rep: 62 },

    // CAF (Afrika)
    { id: 35, ids: [35], iso: 'CMR', conf: 'CAF', rep: 81 },
    { id: 136, ids: [136], iso: 'NGA', conf: 'CAF', rep: 80 },
    { id: 169, ids: [169], iso: 'RSA', conf: 'CAF', rep: 76 },
    { id: 125, ids: [125], iso: 'MAR', conf: 'CAF', rep: 76 },
    { id: 191, ids: [191], iso: 'TUN', conf: 'CAF', rep: 75 },
    { id: 58, ids: [58], iso: 'EGY', conf: 'CAF', rep: 75 },
    { id: 161, ids: [161], iso: 'SEN', conf: 'CAF', rep: 75 },
    { id: 95, ids: [95], iso: 'CIV', conf: 'CAF', rep: 74 },
    { id: 74, ids: [74], iso: 'GHA', conf: 'CAF', rep: 74 },
    { id: 2, ids: [2], iso: 'ALG', conf: 'CAF', rep: 71 },
    { id: 44, ids: [44, 56], iso: 'COD', conf: 'CAF', rep: 69 },
    { id: 5, ids: [5], iso: 'ANG', conf: 'CAF', rep: 68 },
    { id: 117, ids: [117], iso: 'MLI', conf: 'CAF', rep: 68 },
    { id: 211, ids: [211], iso: 'ZAM', conf: 'CAF', rep: 67 },
    { id: 79, ids: [79], iso: 'GUI', conf: 'CAF', rep: 66 },
    { id: 188, ids: [188, 187], iso: 'TOG', conf: 'CAF', rep: 65 },
    { id: 31, ids: [31], iso: 'BFA', conf: 'CAF', rep: 64 },
    { id: 107, ids: [107], iso: 'LBR', conf: 'CAF', rep: 64 },
    { id: 212, ids: [212], iso: 'ZIM', conf: 'CAF', rep: 64 },
    { id: 126, ids: [126], iso: 'MOZ', conf: 'CAF', rep: 61 },
    { id: 152, ids: [152], iso: 'CGO', conf: 'CAF', rep: 61 },
    { id: 70, ids: [70], iso: 'GAB', conf: 'CAF', rep: 60 },
    { id: 100, ids: [100], iso: 'KEN', conf: 'CAF', rep: 59 },
    { id: 129, ids: [129], iso: 'NAM', conf: 'CAF', rep: 58 },
    { id: 163, ids: [163], iso: 'SLE', conf: 'CAF', rep: 58 },
    { id: 37, ids: [37], iso: 'CPV', conf: 'CAF', rep: 57 },
    { id: 71, ids: [71], iso: 'GMB', conf: 'CAF', rep: 56 },
    { id: 21, ids: [21], iso: 'BEN', conf: 'CAF', rep: 56 },
    { id: 80, ids: [80], iso: 'GNB', conf: 'CAF', rep: 55 },
    { id: 135, ids: [135], iso: 'NIG', conf: 'CAF', rep: 54 },
    { id: 155, ids: [155], iso: 'RWA', conf: 'CAF', rep: 52 },
    { id: 32, ids: [32], iso: 'BDI', conf: 'CAF', rep: 51 },
    { id: 61, ids: [61], iso: 'EQG', conf: 'CAF', rep: 50 },
    { id: 119, ids: [119], iso: 'MTN', conf: 'CAF', rep: 49 },
    { id: 120, ids: [120], iso: 'MRI', conf: 'CAF', rep: 49 },
    { id: 39, ids: [39], iso: 'CTA', conf: 'CAF', rep: 48 },
    { id: 40, ids: [40], iso: 'CHA', conf: 'CAF', rep: 48 },
    { id: 158, ids: [158], iso: 'STP', conf: 'CAF', rep: 46 },
    { id: 168, ids: [168], iso: 'SOM', conf: 'CAF', rep: 44 },
    { id: 62, ids: [62], iso: 'ERI', conf: 'CAF', rep: 45 },
    { id: 64, ids: [64], iso: 'ETH', conf: 'CAF', rep: 50 },
    { id: 176, ids: [176], iso: 'SDN', conf: 'CAF', rep: 51 },
    { id: 195, ids: [195], iso: 'UGA', conf: 'CAF', rep: 52 },
    { id: 185, ids: [185], iso: 'TAN', conf: 'CAF', rep: 50 },
    { id: 114, ids: [114], iso: 'MWI', conf: 'CAF', rep: 51 },
    { id: 26, ids: [26], iso: 'BOT', conf: 'CAF', rep: 49 },
    { id: 106, ids: [106], iso: 'LES', conf: 'CAF', rep: 46 },
    { id: 178, ids: [178], iso: 'SWZ', conf: 'CAF', rep: 46 },
    { id: 113, ids: [113], iso: 'MAD', conf: 'CAF', rep: 48 },
    { id: 162, ids: [162], iso: 'SEY', conf: 'CAF', rep: 44 },
    { id: 53, ids: [53], iso: 'DJI', conf: 'CAF', rep: 43 },
    { id: 108, ids: [108], iso: 'LBY', conf: 'CAF', rep: 55 },

    // AFC (Asya)
    { id: 97, ids: [97], iso: 'JPN', conf: 'AFC', rep: 78 },
    { id: 170, ids: [170], iso: 'KOR', conf: 'AFC', rep: 77 },
    { id: 90, ids: [90], iso: 'IRN', conf: 'AFC', rep: 75 },
    { id: 159, ids: [159], iso: 'KSA', conf: 'AFC', rep: 73 },
    { id: 42, ids: [42], iso: 'CHN', conf: 'AFC', rep: 70 },
    { id: 202, ids: [202], iso: 'UZB', conf: 'AFC', rep: 66 },
    { id: 197, ids: [197], iso: 'UAE', conf: 'AFC', rep: 65 },
    { id: 91, ids: [91], iso: 'IRQ', conf: 'AFC', rep: 64 },
    { id: 101, ids: [101], iso: 'KUW', conf: 'AFC', rep: 63 },
    { id: 151, ids: [151], iso: 'QAT', conf: 'AFC', rep: 62 },
    { id: 99, ids: [99], iso: 'KAZ', conf: 'AFC', rep: 60 },
    { id: 186, ids: [186], iso: 'THA', conf: 'AFC', rep: 59 },
    { id: 181, ids: [181], iso: 'SYR', conf: 'AFC', rep: 58 },
    { id: 105, ids: [105], iso: 'LBN', conf: 'AFC', rep: 57 },
    { id: 98, ids: [98], iso: 'JOR', conf: 'AFC', rep: 56 },
    { id: 139, ids: [139], iso: 'OMA', conf: 'AFC', rep: 56 },
    { id: 15, ids: [15], iso: 'BHR', conf: 'AFC', rep: 55 },
    { id: 193, ids: [193], iso: 'TKM', conf: 'AFC', rep: 56 },
    { id: 184, ids: [184], iso: 'TJK', conf: 'AFC', rep: 54 },
    { id: 102, ids: [102], iso: 'KGZ', conf: 'AFC', rep: 52 },
    { id: 88, ids: [88], iso: 'IND', conf: 'AFC', rep: 52 },
    { id: 89, ids: [89], iso: 'IDN', conf: 'AFC', rep: 53 },
    { id: 205, ids: [205], iso: 'VIE', conf: 'AFC', rep: 52 },
    { id: 115, ids: [115], iso: 'MAS', conf: 'AFC', rep: 51 },
    { id: 164, ids: [164], iso: 'SIN', conf: 'AFC', rep: 50 },
    { id: 208, ids: [208], iso: 'YEM', conf: 'AFC', rep: 50 },
    { id: 141, ids: [141], iso: 'PLE', conf: 'AFC', rep: 49 },
    { id: 85, ids: [85], iso: 'HKG', conf: 'AFC', rep: 48 },
    { id: 172, ids: [172], iso: 'SRI', conf: 'AFC', rep: 46 },
    { id: 140, ids: [140], iso: 'PAK', conf: 'AFC', rep: 47 },
    { id: 16, ids: [16], iso: 'BAN', conf: 'AFC', rep: 45 },
    { id: 127, ids: [127], iso: 'MYA', conf: 'AFC', rep: 47 },
    { id: 130, ids: [130], iso: 'NEP', conf: 'AFC', rep: 44 },
    { id: 116, ids: [116], iso: 'MDV', conf: 'AFC', rep: 43 },
    { id: 33, ids: [33, 34], iso: 'CAM', conf: 'AFC', rep: 44 },
    { id: 103, ids: [103], iso: 'LAO', conf: 'AFC', rep: 43 },
    { id: 123, ids: [123], iso: 'MNG', conf: 'AFC', rep: 42 },
    { id: 29, ids: [29], iso: 'BRU', conf: 'AFC', rep: 42 },
    { id: 23, ids: [23], iso: 'BHU', conf: 'AFC', rep: 40 },
    { id: 183, ids: [183], iso: 'TPE', conf: 'AFC', rep: 45 },
    { id: 112, ids: [112], iso: 'MAC', conf: 'AFC', rep: 42 },
    { id: 77, ids: [77], iso: 'GUM', conf: 'AFC', rep: 40 },
    { id: 147, ids: [147], iso: 'PHI', conf: 'AFC', rep: 44 },

    // CONCACAF (Kuzey & Orta Amerika)
    { id: 121, ids: [121], iso: 'MEX', conf: 'CONCACAF', rep: 82 },
    { id: 196, ids: [196, 199], iso: 'USA', conf: 'CONCACAF', rep: 80 },
    { id: 46, ids: [46], iso: 'CRC', conf: 'CONCACAF', rep: 74 },
    { id: 84, ids: [84], iso: 'HON', conf: 'CONCACAF', rep: 72 },
    { id: 96, ids: [96], iso: 'JAM', conf: 'CONCACAF', rep: 71 },
    { id: 190, ids: [190, 189], iso: 'TRI', conf: 'CONCACAF', rep: 69 },
    { id: 36, ids: [36], iso: 'CAN', conf: 'CONCACAF', rep: 68 },
    { id: 78, ids: [78], iso: 'GUA', conf: 'CONCACAF', rep: 64 },
    { id: 142, ids: [142], iso: 'PAN', conf: 'CONCACAF', rep: 63 },
    { id: 59, ids: [59], iso: 'SLV', conf: 'CONCACAF', rep: 62 },
    { id: 82, ids: [82], iso: 'HAI', conf: 'CONCACAF', rep: 58 },
    { id: 48, ids: [48], iso: 'CUB', conf: 'CONCACAF', rep: 57 },
    { id: 177, ids: [177], iso: 'SUR', conf: 'CONCACAF', rep: 56 },
    { id: 17, ids: [17], iso: 'BRB', conf: 'CONCACAF', rep: 53 },
    { id: 22, ids: [22], iso: 'BER', conf: 'CONCACAF', rep: 52 },
    { id: 76, ids: [76], iso: 'GRN', conf: 'CONCACAF', rep: 51 },
    { id: 175, ids: [175], iso: 'VIN', conf: 'CONCACAF', rep: 50 },
    { id: 173, ids: [173], iso: 'SKN', conf: 'CONCACAF', rep: 49 },
    { id: 174, ids: [174], iso: 'LCA', conf: 'CONCACAF', rep: 48 },
    { id: 81, ids: [81], iso: 'GUY', conf: 'CONCACAF', rep: 48 },
    { id: 131, ids: [131], iso: 'ANT', conf: 'CONCACAF', rep: 49 },
    { id: 134, ids: [134], iso: 'NCA', conf: 'CONCACAF', rep: 47 },
    { id: 55, ids: [55], iso: 'DOM', conf: 'CONCACAF', rep: 47 },
    { id: 38, ids: [38], iso: 'CAY', conf: 'CONCACAF', rep: 46 },
    { id: 7, ids: [7], iso: 'ATG', conf: 'CONCACAF', rep: 46 },
    { id: 20, ids: [20], iso: 'BLZ', conf: 'CONCACAF', rep: 45 },
    { id: 14, ids: [14], iso: 'BAH', conf: 'CONCACAF', rep: 44 },
    { id: 10, ids: [10], iso: 'ARU', conf: 'CONCACAF', rep: 44 },
    { id: 54, ids: [54], iso: 'DMA', conf: 'CONCACAF', rep: 44 },
    { id: 150, ids: [150], iso: 'PUR', conf: 'CONCACAF', rep: 45 },
    { id: 6, ids: [6], iso: 'AIA', conf: 'CONCACAF', rep: 41 },
    { id: 28, ids: [28], iso: 'VGB', conf: 'CONCACAF', rep: 41 },
    { id: 206, ids: [206], iso: 'VIR', conf: 'CONCACAF', rep: 41 },
    { id: 194, ids: [194], iso: 'TCA', conf: 'CONCACAF', rep: 41 },
    { id: 124, ids: [124], iso: 'MSR', conf: 'CONCACAF', rep: 40 },

    // OFC (Okyanusya)
    { id: 11, ids: [11], iso: 'AUS', conf: 'OFC', rep: 76 },
    { id: 133, ids: [133], iso: 'NZL', conf: 'OFC', rep: 64 },
    { id: 67, ids: [67], iso: 'FIJ', conf: 'OFC', rep: 48 },
    { id: 182, ids: [182], iso: 'TAH', conf: 'OFC', rep: 47 },
    { id: 167, ids: [167], iso: 'SOL', conf: 'OFC', rep: 46 },
    { id: 203, ids: [203], iso: 'VAN', conf: 'OFC', rep: 45 },
    { id: 143, ids: [143], iso: 'PNG', conf: 'OFC', rep: 45 },
    { id: 132, ids: [132], iso: 'NCL', conf: 'OFC', rep: 45 },
    { id: 156, ids: [156], iso: 'SAM', conf: 'OFC', rep: 42 },
    { id: 188, ids: [188], iso: 'TGA', conf: 'OFC', rep: 42 },
    { id: 45, ids: [45], iso: 'COK', conf: 'OFC', rep: 41 },
    { id: 3, ids: [3], iso: 'ASA', conf: 'OFC', rep: 40 }
  ];

  // 21 Lig Ülkesi için Tarihi & Coğrafi Diaspora Havuzu (+ %5 Küresel Havuz)
  const DIASPORA_MAP = {
    FRA: { chance: 0.16, pool: [2, 125, 191, 161, 95, 35, 117, 44, 79, 152, 188, 21, 70, 31, 82, 113, 182, 132, 205, 33, 103] },
    NED: { chance: 0.15, pool: [177, 125, 89, 131, 192, 74, 37, 10, 136, 58] },
    POR: { chance: 0.15, pool: [27, 5, 37, 126, 80, 158, 112, 88, 204, 169] },
    ENG: { chance: 0.14, pool: [92, 96, 136, 74, 190, 160, 207, 128, 11, 36, 88, 140, 16, 169, 212, 100, 17, 22, 76, 174, 175, 173, 81, 38, 85, 49, 118] },
    GER: { chance: 0.14, pool: [192, 148, 47, 25, 209, 75, 94, 154, 99, 74, 191, 125, 90, 105, 205] },
    BEL: { chance: 0.13, pool: [125, 44, 192, 94, 2, 191, 155, 32, 74, 136] },
    ESP: { chance: 0.11, pool: [8, 27, 201, 43, 57, 146, 41, 204, 24, 144, 61, 125, 48, 55, 84, 59, 46, 78, 134, 142, 147] },
    SWE: { chance: 0.10, pool: [25, 209, 68, 192, 91, 90, 181, 105, 41, 71, 136, 168, 62] },
    NOR: { chance: 0.10, pool: [140, 25, 209, 91, 90, 168, 205, 192, 172, 71, 41] },
    RUS: { chance: 0.10, pool: [200, 18, 99, 202, 72, 9, 13, 184, 193, 102, 122, 42, 170, 123, 205] },
    ITA: { chance: 0.09, pool: [8, 27, 1, 153, 125, 191, 58, 161, 136, 74, 47, 166, 146, 57, 172, 147, 157] },
    SUI: { chance: 0.11, pool: [209, 1, 25, 47, 192, 149, 94, 171, 172, 109, 44, 35] },
    AUT: { chance: 0.10, pool: [209, 25, 47, 192, 86, 50, 165, 148, 153, 58, 136] },
    DEN: { chance: 0.09, pool: [192, 25, 209, 91, 105, 90, 140, 168, 66, 87, 71] },
    SCO: { chance: 0.08, pool: [92, 128, 60, 207, 11, 36, 88, 140, 190, 96] },
    TUR: { chance: 0.07, pool: [25, 30, 1, 65, 209, 13, 90, 91, 181, 159, 98, 105, 141, 101, 151, 197, 15, 139, 208, 72, 193, 202, 99, 102] },
    GRE: { chance: 0.07, pool: [1, 30, 72, 9, 49, 154, 200, 58, 181, 136] },
    UKR: { chance: 0.06, pool: [154, 18, 122, 72, 9, 13, 202, 99, 148, 205] },
    CZE: { chance: 0.05, pool: [165, 148, 200, 154, 205, 25, 47] },
    POL: { chance: 0.04, pool: [200, 18, 110, 154, 73, 205, 136] },
    CRO: { chance: 0.05, pool: [25, 166, 209, 1, 65, 11] }
  };

  const BY_ID = {};
  NATION_CONFIG.forEach(n => { BY_ID[n.id] = n; });

  FGM.National = {
    NATION_CONFIG,
    DIASPORA_MAP,
    MAX_SQUAD: 23,

    getNationMeta(natId) {
      const nid = Number(natId) || 0;
      return BY_ID[nid] || NATION_CONFIG.find(n => n.ids.includes(nid)) || null;
    },

    getAllNations() {
      return NATION_CONFIG.map(n => Object.assign({}, n, {
        name: (FGM.Career && FGM.Career.getNationName) ? FGM.Career.getNationName(n.id) : n.iso
      })).sort((a, b) => a.name.localeCompare(b.name, (FGM.lang || 'tr')));
    },

    // Altyapı genci için göçmen/diaspora ikinci uyruğu seçer (%95 kendi diasporası, %5 küresel havuz)
    rollAcademyHeritage(clubCountryId, domNatId) {
      const cfg = DIASPORA_MAP[clubCountryId] || { chance: 0.03, pool: [] };
      if (Math.random() >= cfg.chance) return 0;

      if (Math.random() < 0.05 || !cfg.pool.length) {
        const allIds = NATION_CONFIG.map(n => n.id).filter(id => id !== domNatId);
        return allIds[Math.floor(Math.random() * allIds.length)] || 0;
      }
      const cands = cfg.pool.filter(id => id !== domNatId);
      return cands[Math.floor(Math.random() * cands.length)] || 0;
    },

    // 23 yaşına gelmiş ve ana ülkesinde A milli olmamış çift uyruklu oyuncuların milli takım tercihi değiştirmesi
    processDualNationalitySwitches(state) {
      if (!state || !state.players) return;
      Object.values(state.players).forEach(p => {
        if (!p || !p.secNat || (p.natCaps || 0) > 0 || (p.age || 17) < 23) return;
        const primaryMeta = this.getNationMeta(p.nat);
        const secMeta = this.getNationMeta(p.secNat);
        if (!primaryMeta || !secMeta) return;

        // Ana ülkenin o mevkideki en iyi 5 oyuncusunun ortalamasına bak
        const primPos = FGM.Rating.parsePosParts(p.pos).primary;
        const samePosTop5 = this.getEligiblePool(primaryMeta.id, state)
          .filter(x => FGM.Rating.parsePosParts(x.pos).primary === primPos)
          .sort((a, b) => (b.ovr || 50) - (a.ovr || 50))
          .slice(0, 5);
        const avgTop5 = samePosTop5.length
          ? samePosTop5.reduce((s, x) => s + (x.ovr || 50), 0) / samePosTop5.length
          : primaryMeta.rep;

        const playerCeiling = Math.max(p.ovr || 50, p.pot || p.ovr || 50);
        if (playerCeiling < avgTop5 - 3 || p.age >= 25) {
          const oldName = FGM.Career.getNationName(primaryMeta.id);
          const newName = FGM.Career.getNationName(secMeta.id);
          p.nat = secMeta.id;
          p.secNat = 0;
          if (p.clubId === state.userClubId || state.manager?.natTeamId === secMeta.id || (state.watchlist || []).includes(p.id)) {
            FGM.Transfer.addNews(state, 'TRANSFER', FGM.L('newsNatSwitch', { player: p.name, age: p.age, oldNat: oldName, newNat: newName }), [p.id]);
          }
        }
      });
    },
	
	 // Milli maçtan 1 hafta önce veya turnuva başlangıcında kadro bildirimi zorunlu mu kontrol eder
 isSquadDeadlineDue(state) {
   const userNatId = Number(state?.manager?.natTeamId) || 0;
   if (!userNatId || !state?.national) return false;
   const nt = state.national.teams?.[userNatId];
   if (!nt) return false;
   if (nt.squadLocked && (nt.squad || []).length >= 23) return false;

   if (state.national.phase === 'FINALS') return true;
   const curSlot = FGM.Career?.getCurrentCalendarSlot?.();
   if (!curSlot || curSlot.type !== 'LEAGUE') return false;

   const natBreakWIdxs = new Set([3, 7, 11, 24, 30]);
   // Milli maç haftasından 1 hafta önce (wIdx + 1) veya maç haftasının kendisi
   const isOneWeekBefore = natBreakWIdxs.has(curSlot.wIdx + 1) && !natBreakWIdxs.has(curSlot.wIdx);
   const isMatchWeek = natBreakWIdxs.has(curSlot.wIdx);
   return isOneWeekBefore || isMatchWeek;
 },

    buildNatPoolIndex(state) {
      const idxMap = {};
      Object.values(state.players || {}).forEach(p => {
        if (!p || p.retiringEndOfSeason) return;
        const nid = Number(p.nat) || 0;
        if (!nid) return;
        if (!idxMap[nid]) idxMap[nid] = [];
        idxMap[nid].push(p);
      });
      this._poolIdx = idxMap;
    },

    getEligiblePool(natId, state) {
      const meta = this.getNationMeta(natId);
      if (!meta || !state || !state.players) return [];
      if (this._poolIdx) {
        const res = [];
        meta.ids.forEach(id => { if (this._poolIdx[id]) res.push(...this._poolIdx[id]); });
        return res;
      }
      const idSet = new Set(meta.ids);
      return Object.values(state.players).filter(p =>
        p && !p.retiringEndOfSeason && idSet.has(Number(p.nat))
      );
    },

    ensureLocalPool(natId, state, fullPool = false) {
      const meta = this.getNationMeta(natId);
      if (!meta || !state || !state.players) return;
      const nt = state.national?.teams?.[meta.id];
      if (!fullPool && nt && nt._poolReady) return;
      if (fullPool && nt && nt._fullPoolReady) return;

      const existing = this.getEligiblePool(meta.id, state);
      const minQuotas = fullPool
        ? { KL: 10, DEF: 16, OS: 16, FV: 10 }
        : { KL: 3, DEF: 8, OS: 8, FV: 4 };

      const counts = { KL: 0, DEF: 0, OS: 0, FV: 0 };
      existing.forEach(p => {
        const pr = FGM.Rating.parsePosParts(p.pos).primary;
        if (counts[pr] !== undefined) counts[pr]++;
      });

      const needsAny = ['KL', 'DEF', 'OS', 'FV'].some(pos => counts[pos] < minQuotas[pos]);
      if (!needsAny) {
        if (nt) { nt._poolReady = true; if (fullPool) nt._fullPoolReady = true; }
        return;
      }

      if (!this._usedNamesCache) {
        this._usedNamesCache = new Set(Object.values(state.players || {}).map(p => String(p?.name || '').toLowerCase()));
      }
      const usedNames = this._usedNamesCache;

      const realOvrs = existing.filter(p => !p.isNatOnly).map(p => p.ovr || 50).sort((a, b) => b - a);
      const realTopAvg = realOvrs.length
        ? Math.round(realOvrs.slice(0, 11).reduce((s, v) => s + v, 0) / Math.min(11, realOvrs.length))
        : meta.rep;
      const baseRefOvr = Math.max(meta.rep, realTopAvg);

      const dualPosMap = {
        DEF: ['DEF/OS'],
        OS: ['OS/DEF', 'OS/FV'],
        FV: ['FV/OS']
      };
      const namePool = (FGM.Career && FGM.Career.getDynamicNamePool)
        ? FGM.Career.getDynamicNamePool(meta.iso, meta.id)
        : { first: [meta.iso], last: ['Player'] };

      let idx = 1;
      let starBudget = existing.some(p => p.isNatOnly && (p.ovr || 50) > baseRefOvr + 1) ? 0 : 2;

      ['KL', 'DEF', 'OS', 'FV'].forEach(pos => {
        while (counts[pos] < minQuotas[pos]) {
          while (state.players[`nat_${meta.id}_loc_${idx}`]) idx++;
          const pid = `nat_${meta.id}_loc_${idx++}`;

          let finalPos = pos;
          if (pos !== 'KL' && Math.random() < 0.32 && dualPosMap[pos]) {
            const opts = dualPosMap[pos];
            finalPos = opts[Math.floor(Math.random() * opts.length)];
          }

          let ovr;
          const roll = Math.random();
          if (starBudget > 0 && roll < 0.12) {
            ovr = clamp(Math.round(baseRefOvr + 2 + Math.random() * 4), 46, 82);
            starBudget--;
          } else if (roll < 0.34) {
            ovr = clamp(Math.round(baseRefOvr * (0.81 + Math.random() * 0.07)), 41, 74);
          } else {
            ovr = clamp(Math.round(baseRefOvr * (0.86 + Math.random() * 0.13) + (Math.random() * 4 - 2)), 43, 79);
          }

          // O(1) Benzersiz İsim Üretimi (Hiçbir isim tekrar etmez)
          let fullName = '';
          for (let attempt = 0; attempt < 60; attempt++) {
            const fn = namePool.first[Math.floor(Math.random() * namePool.first.length)];
            const ln = namePool.last[Math.floor(Math.random() * namePool.last.length)];
            const cand = attempt < 40 ? `${fn} ${ln}` : `${fn} ${ln} ${['Jr.', 'II', 'III'][attempt % 3]}`;
            if (!usedNames.has(cand.toLowerCase())) {
              fullName = cand;
              break;
            }
          }
          if (!fullName) fullName = `${namePool.first[0]} ${namePool.last[0]} #${idx}`;
          usedNames.add(fullName.toLowerCase());

          const age = 18 + Math.floor(Math.random() * 15);
          const np = {
            id: pid, name: fullName, pos: finalPos, age, ovr,
            pot: clamp(ovr + (age <= 22 ? (2 + Math.floor(Math.random() * 5)) : 0), 42, 84),
            basePot: ovr, peakOvr: ovr, seasonStartOvr: ovr,
            nat: meta.id, clubId: null, isNatOnly: true,
            injuredWeeks: 0, fitness: 100, status: 3,
            natCaps: 0, natGoals: 0, natAssists: 0,
            seasonNatApps: 0, seasonNatGoals: 0, seasonNatAssists: 0
          };
          state.players[pid] = np;
          if (this._poolIdx) {
            if (!this._poolIdx[meta.id]) this._poolIdx[meta.id] = [];
            this._poolIdx[meta.id].push(np);
          }
          counts[pos]++;
        }
      });
      if (nt) { nt._poolReady = true; if (fullPool) nt._fullPoolReady = true; }
    },	
    // Kullanıcının kadro seçim ekranı için mevki başına en iyi 10 KL, 16 DEF, 16 OS, 10 FV (max 52) havuzu
    getSelectablePool(natId, state) {
      const meta = this.getNationMeta(natId);
      if (!meta) return [];
      this.ensureLocalPool(meta.id, state);
      const nt = state.national?.teams?.[meta.id];
      const curSet = new Set(nt?.squad || []);

      // Sıradaki milli maça kaç hafta kaldığını hesapla (maça kadar iyileşecek sakatlar havuzda görünür)
      const natBreakWIdxs = [3, 7, 11, 24, 30];
      const curSlot = FGM.Career?.getCurrentCalendarSlot?.();
      let weeksToMatch = 0;
      if (state.national?.phase !== 'FINALS' && curSlot) {
        const nextWIdx = natBreakWIdxs.find(w => w >= curSlot.wIdx);
        if (nextWIdx !== undefined) weeksToMatch = Math.max(0, nextWIdx - curSlot.wIdx);
      }

      const all = this.getEligiblePool(meta.id, state).filter(p =>
        curSet.has(p.id) || (p.injuredWeeks || 0) <= weeksToMatch
      );

      const limits = { KL: 10, DEF: 16, OS: 16, FV: 10 };
      const pickedIds = new Set(curSet);
      ['KL', 'DEF', 'OS', 'FV'].forEach(pos => {
        const cands = all
          .filter(p => FGM.Rating.parsePosParts(p.pos).primary === pos)
          .sort((a, b) => (b.ovr || 50) - (a.ovr || 50));
        cands.slice(0, limits[pos]).forEach(p => pickedIds.add(p.id));
      });

      return all.filter(p => pickedIds.has(p.id));
    },

    // 3 KL, 8 DEF, 8 OS, 4 FV (Toplam 23) kuralına göre otomatik milli kadro seçer
    autoSelectSquad(natId, state) {
      const meta = this.getNationMeta(natId);
      if (!meta) return [];
      this.ensureLocalPool(meta.id, state);
      const pool = this.getEligiblePool(meta.id, state)
        .filter(p => (p.injuredWeeks || 0) <= 0)
        .sort((a, b) => (b.ovr || 50) - (a.ovr || 50));

      const picked = [];
      const quotas = { KL: 3, DEF: 8, OS: 8, FV: 4 };
      ['KL', 'DEF', 'OS', 'FV'].forEach(pos => {
        const cands = pool.filter(p => FGM.Rating.parsePosParts(p.pos).primary === pos);
        for (let i = 0; i < Math.min(quotas[pos], cands.length); i++) picked.push(cands[i].id);
      });
      pool.forEach(p => {
        if (picked.length < this.MAX_SQUAD && !picked.includes(p.id)) picked.push(p.id);
      });
      return picked.slice(0, this.MAX_SQUAD);
    },
	
    // Yeni Turnuva Döngüsü Başlat (2002 WC -> EURO 2004 -> 2006 WC...)
    initCycle(state) {
		this._usedNamesCache = null;
      const yr = 2000 + (state.season || 1);
      const isWc = (state.season === 1) || (state.season % 4 === 0) || (state.season % 4 === 1);
      const tourneyType = isWc ? 'WC' : 'EURO';
      const tourneyYear = state.season === 1 ? 2002 : (yr + (yr % 2 === 1 ? 1 : 2));

      const teams = {};
      NATION_CONFIG.forEach(n => {
        teams[n.id] = {
          natId: n.id, iso: n.iso, conf: n.conf, rep: n.rep,
          squad: [], lineup: [], captainId: null,
          boardTarget: n.rep >= 85 ? 'SF' : (n.rep >= 75 ? 'QUALIFY' : 'COMPETE'),
          boardConfidence: 75
        };
      });

      const qualifiers = {};
      ['UEFA', 'CONMEBOL', 'CAF', 'AFC', 'CONCACAF', 'OFC'].forEach(conf => {
        if (tourneyType === 'EURO' && conf !== 'UEFA') return;
        let list = NATION_CONFIG.filter(n => n.conf === conf).map(n => n.id);
        if (tourneyType === 'WC' && tourneyYear === 2002) {
          list = list.filter(id => id !== 69 && id !== 97 && id !== 170); // Fransa, Japonya, G. Kore otomatik
        }
        list = shuffle(list);

        const groupCount = conf === 'UEFA' ? (tourneyType === 'EURO' ? 10 : 9)
          : (conf === 'CONMEBOL' ? 1
          : (conf === 'CAF' ? 8
          : (conf === 'AFC' ? 6
          : (conf === 'CONCACAF' ? 6 : 2))));
        const groups = {};
        for (let g = 0; g < groupCount; g++) groups[String.fromCharCode(65 + g)] = [];
        list.forEach((nid, idx) => {
          const gk = String.fromCharCode(65 + (idx % groupCount));
          groups[gk].push({ natId: nid, o: 0, g: 0, b: 0, m: 0, gf: 0, ga: 0, pts: 0 });
        });

        const fixtures = {};
        Object.keys(groups).forEach(gk => {
          const ids = groups[gk].map(r => r.natId);
          fixtures[gk] = ids.length <= 10 ? FGM.Career.buildDoubleRoundRobin(ids) : FGM.Career.buildSingleRoundRobin(ids);
        });

        qualifiers[conf] = { conf, groups, fixtures, round: 0, finished: false };
      });

      state.national = {
        tourneyType, tourneyYear,
        phase: 'QUALIFIERS',
        teams, qualifiers, finals: null,
        history: (state.national && state.national.history) || []
      };
      const userNatId = Number(state.manager?.natTeamId) || 0;
      if (userNatId) {
        this.ensureLocalPool(userNatId, state, true);
      }

      return state.national;
    },
	    // Bir ülkenin milli takım OVR'sini hesaplar
    calcNationalRating(natId, state) {
      const nt = state.national?.teams?.[natId];
      if (!nt) return 55;
      if (!nt.squad || nt.squad.length < 11) nt.squad = this.autoSelectSquad(natId, state);
      const squadObjs = nt.squad.map(id => state.players[id]).filter(Boolean);
      if (!squadObjs.length) return nt.rep || 55;
      if (!nt.lineup || nt.lineup.length !== 11) {
        const fakeClub = { roster: nt.squad, lineup: nt.lineup || [], captainId: nt.captainId, reputation: nt.rep };
        FGM.Rating.autoPickXI(fakeClub, state.players);
        nt.lineup = fakeClub.lineup;
        nt.captainId = fakeClub.captainId;
      }
      const xi = nt.lineup.map(id => state.players[id]).filter(Boolean);
      const avg = xi.length ? xi.reduce((s, p) => s + (p.ovr || 55), 0) / xi.length : (nt.rep || 55);
      return Math.round(clamp(avg, 40, 96));
    },

    // Milli maçta oynayan oyuncuların istatistik, kondisyon ve sakatlıklarını işler
    recordNationalAppearance(natId, goalsFor, goalsAgainst, state, excludePid = null) {
      const nt = state.national?.teams?.[natId];
      if (!nt) return;
      const xi = (nt.lineup || []).map(id => state.players[id]).filter(Boolean);
      xi.forEach((p, idx) => {
        p.natCaps = (p.natCaps || 0) + 1;
        p.seasonNatApps = (p.seasonNatApps || 0) + 1;
        if (idx === 0 && goalsAgainst === 0) {
          p.natCleanSheets = (p.natCleanSheets || 0) + 1;
        }
        // Kulüp oyuncularına gerçekçi yorgunluk ve düşük sakatlık riski uygula
        if (!p.isNatOnly && p.clubId) {
          const drain = p.age >= 31 ? 11 : 8;
          p.fitness = clamp((p.fitness !== undefined ? p.fitness : 100) - drain, 35, 100);
          if ((p.injuredWeeks || 0) === 0 && Math.random() < 0.045) {
            const dur = 1 + Math.floor(Math.random() * 3);
            p.injuredWeeks = dur;
            p.injuredDays = dur * 7;
            p.injuryType = 'injNameL1';
            p.injurySeverity = 'injSevLight';
            if (p.clubId === state.userClubId) {
              FGM.Transfer.addNews(state, 'RETIRE', FGM.L('newsNatInjury', { player: p.name, dur }), [p.id]);
            }
          }
        }
      });

      // Gol & Asist dağıtımı
      const outPool = xi.filter(p => FGM.Rating.parsePosParts(p.pos).primary !== 'KL');
      for (let g = 0; g < goalsFor; g++) {
        if (!outPool.length) break;
        const sc = outPool[Math.floor(Math.random() * outPool.length)];
        if (sc && sc.id !== excludePid) {
          sc.natGoals = (sc.natGoals || 0) + 1;
          sc.seasonNatGoals = (sc.seasonNatGoals || 0) + 1;
        }
        if (Math.random() < 0.65 && outPool.length > 1) {
          const as = outPool.find(x => x.id !== sc?.id) || outPool[0];
          if (as) {
            as.natAssists = (as.natAssists || 0) + 1;
            as.seasonNatAssists = (as.seasonNatAssists || 0) + 1;
          }
        }
      }
    },

    simNationalMatch(idA, idB, knockout, state) {
      const ovrA = this.calcNationalRating(idA, state);
      const ovrB = this.calcNationalRating(idB, state);
      const diff = (ovrA + (knockout ? 0 : 1.5) - ovrB) / 8.5;
      const lamA = clamp(1.30 * Math.exp(diff * 0.52), 0.25, 3.8);
      const lamB = clamp(1.15 * Math.exp(-diff * 0.52), 0.25, 3.6);

      const sample = lam => {
        let g = 0, p = Math.exp(-lam), sum = p, u = Math.random();
        while (u > sum && g < 8) { g++; p *= lam / g; sum += p; }
        return g;
      };
      let sA = sample(lamA), sB = sample(lamB);
      if (!knockout || sA !== sB) {
        return { sA, sB, winnerId: sA > sB ? idA : (sB > sA ? idB : null), note: '' };
      }
      const pA = clamp(0.5 + (lamA - lamB) * 0.14, 0.22, 0.78);
      if (Math.random() < 0.58) {
        if (Math.random() < pA) sA++; else sB++;
        return { sA, sB, winnerId: sA > sB ? idA : idB, note: 'GG' };
      }
      return { sA, sB, winnerId: Math.random() < pA ? idA : idB, note: 'PEN' };
    },

    // Milli ara haftasında tüm konfederasyonların 1 tur eleme maçını oynatır
    simulateQualifierWindow(state, userMatchResult = null) {
      const nat = state.national;
      if (!nat || nat.phase !== 'QUALIFIERS') return;
	  this.buildNatPoolIndex(state);
      const userNatId = state.manager?.natTeamId || 0;

      // Tüm AI milli takımların kadro & 11'lerini hazırla (oyuncular "Milli Takımda" görünsün)
      state._onNationalDuty = new Set();
      Object.values(nat.teams).forEach(nt => {
        if (nt.natId !== userNatId) {
          nt.squad = this.autoSelectSquad(nt.natId, state);
          const fake = { roster: nt.squad, lineup: [], captainId: null, reputation: nt.rep };
          FGM.Rating.autoPickXI(fake, state.players);
          nt.lineup = fake.lineup;
          nt.captainId = fake.captainId;
        }
        (nt.squad || []).forEach(pid => state._onNationalDuty.add(pid));
      });

      Object.values(nat.qualifiers || {}).forEach(q => {
        if (q.finished) return;
        let anyPlayed = false;
        Object.keys(q.groups).forEach(gk => {
          const roundMatches = q.fixtures[gk]?.[q.round];
          if (!roundMatches) return;
          anyPlayed = true;
          roundMatches.forEach(pair => {
            const [a, b] = pair;
            let sA, sB;
            if (userMatchResult && (a === userNatId || b === userNatId)) {
              sA = a === userNatId ? userMatchResult.uG : userMatchResult.oG;
              sB = b === userNatId ? userMatchResult.uG : userMatchResult.oG;
            } else {
              const res = this.simNationalMatch(a, b, false, state);
              sA = res.sA; sB = res.sB;
            }
            pair[2] = sA; pair[3] = sB;
            const rA = q.groups[gk].find(r => r.natId === a);
            const rB = q.groups[gk].find(r => r.natId === b);
            if (rA && rB) {
              rA.o++; rB.o++; rA.gf += sA; rA.ga += sB; rB.gf += sB; rB.ga += sA;
              if (sA > sB) { rA.g++; rA.pts += 3; rB.m++; }
              else if (sB > sA) { rB.g++; rB.pts += 3; rA.m++; }
              else { rA.b++; rB.b++; rA.pts++; rB.pts++; }
              q.groups[gk].sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf);
            }
            this.recordNationalAppearance(a, sA, sB, state);
            this.recordNationalAppearance(b, sB, sA, state);
          });
        });
        if (anyPlayed) q.round++;
        const maxR = Math.max(...Object.values(q.fixtures).map(f => f.length), 0);
        if (q.round >= maxR) q.finished = true;
      });
	  Object.values(nat.teams || {}).forEach(nt => { nt.squadLocked = false; });
	  this._poolIdx = null;
    },

    // Yaz Turnuvası (Dünya Kupası Son 32 veya EURO Son 16) Kurasını Çeker
    buildFinalsTournament(state) {
      const nat = state.national;
      if (!nat) return;
      // Kalan eleme turları varsa hızlıca tamamla
      let safety = 0;
      while (Object.values(nat.qualifiers || {}).some(q => !q.finished) && safety++ < 25) {
        this.simulateQualifierWindow(state, null);
      }

      const qualified = [];
      const addQ = nid => { if (nid && !qualified.includes(nid)) qualified.push(nid); };

      if (nat.tourneyType === 'EURO') {
        const uefa = nat.qualifiers.UEFA;
        const runners = [];
        Object.values(uefa.groups).forEach(rows => {
          if (rows[0]) addQ(rows[0].natId);
          if (rows[1]) runners.push(rows[1]);
        });
        runners.sort((a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga));
        runners.slice(0, 6).forEach(r => addQ(r.natId));
      } else {
        // 2002 WC: Ev sahipleri + Son Şampiyon
        if (nat.tourneyYear === 2002) { addQ(69); addQ(97); addQ(170); }
        // UEFA (14)
        const uefa = nat.qualifiers.UEFA, uefaRun = [];
        Object.values(uefa.groups).forEach(rows => {
          if (rows[0]) addQ(rows[0].natId);
          if (rows[1]) uefaRun.push(rows[1]);
        });
        uefaRun.sort((a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga));
        uefaRun.slice(0, nat.tourneyYear === 2002 ? 5 : 4).forEach(r => addQ(r.natId));

        // CONMEBOL (5)
        (nat.qualifiers.CONMEBOL?.groups?.A || []).slice(0, 5).forEach(r => addQ(r.natId));
        // CAF (5)
        Object.values(nat.qualifiers.CAF?.groups || {}).forEach(rows => { if (rows[0]) addQ(rows[0].natId); });
        // AFC (2 veya 4)
        const afcNeed = nat.tourneyYear === 2002 ? 2 : 4;
        const afcCands = [];
        Object.values(nat.qualifiers.AFC?.groups || {}).forEach(rows => {
          if (rows[0]) addQ(rows[0].natId);
          if (rows[1]) afcCands.push(rows[1]);
        });
        afcCands.slice(0, Math.max(0, afcNeed - 2)).forEach(r => addQ(r.natId));
        // CONCACAF (3)
        (nat.qualifiers.CONCACAF?.groups?.A || []).slice(0, 3).forEach(r => addQ(r.natId));
        // Eksik kaldıysa en yüksek repütasyonlu ülkelerden tamamla
        NATION_CONFIG.slice().sort((a, b) => b.rep - a.rep).forEach(n => {
          if (qualified.length < 32) addQ(n.id);
        });
      }

      const targetSize = nat.tourneyType === 'EURO' ? 16 : 32;
      const finalTeams = shuffle(qualified.slice(0, targetSize));
      const groupCount = targetSize / 4;
      const groups = {}, fixtures = {};
      for (let g = 0; g < groupCount; g++) {
        const gk = String.fromCharCode(65 + g);
        const ids = finalTeams.slice(g * 4, (g + 1) * 4);
        groups[gk] = ids.map(nid => ({ natId: nid, o: 0, g: 0, b: 0, m: 0, gf: 0, ga: 0, pts: 0 }));
        fixtures[gk] = [
          [[ids[0], ids[1]], [ids[2], ids[3]]],
          [[ids[0], ids[2]], [ids[1], ids[3]]],
          [[ids[0], ids[3]], [ids[1], ids[2]]]
        ];
      }

      nat.phase = 'FINALS';
      nat.finals = {
        stage: 'GROUP', // GROUP | R16 | QF | SF | FINAL | DONE
        round: 0,
        groups,
        fixtures,
        r16: [], qf: [], sf: [], final: null,
        championId: null
      };

      // Turnuvaya katılan takımların kadrolarını çağır
      state._onNationalDuty = new Set();
      finalTeams.forEach(nid => {
        const nt = nat.teams[nid];
        if (nt && nid !== state.manager?.natTeamId) {
          nt.squad = this.autoSelectSquad(nid, state);
          const fake = { roster: nt.squad, lineup: [], captainId: null, reputation: nt.rep };
          FGM.Rating.autoPickXI(fake, state.players);
          nt.lineup = fake.lineup;
          nt.captainId = fake.captainId;
        }
        (nt?.squad || []).forEach(pid => state._onNationalDuty.add(pid));
      });
    },
	    // Milli takım forma renkleri (Air Hockey çubukları için)
    getNationKit(iso) {
      const kits = {
        TUR: ['#dc2626', '#ffffff'], BRA: ['#facc15', '#15803d'], ARG: ['#38bdf8', '#ffffff'],
        FRA: ['#1d4ed8', '#ffffff'], GER: ['#ffffff', '#111827'], ITA: ['#2563eb', '#ffffff'],
        ESP: ['#dc2626', '#facc15'], ENG: ['#ffffff', '#1e3a8a'], NED: ['#f97316', '#ffffff'],
        POR: ['#dc2626', '#15803d'], CRO: ['#dc2626', '#ffffff'], SRB: ['#dc2626', '#1d4ed8'],
        RUS: ['#ffffff', '#1d4ed8'], UKR: ['#facc15', '#1d4ed8'], SWE: ['#facc15', '#1d4ed8'],
        DEN: ['#dc2626', '#ffffff'], NOR: ['#dc2626', '#1e3a8a'], POL: ['#ffffff', '#dc2626'],
        CZE: ['#dc2626', '#1d4ed8'], BEL: ['#dc2626', '#111827'], SCO: ['#1e3a8a', '#ffffff'],
        GRE: ['#1d4ed8', '#ffffff'], SUI: ['#dc2626', '#ffffff'], AUT: ['#dc2626', '#ffffff'],
        JPN: ['#1d4ed8', '#ffffff'], KOR: ['#dc2626', '#111827'], KSA: ['#15803d', '#ffffff'],
        IRN: ['#ffffff', '#15803d'], CHN: ['#dc2626', '#facc15'], AUS: ['#facc15', '#15803d'],
        USA: ['#ffffff', '#1e3a8a'], MEX: ['#15803d', '#ffffff'], CMR: ['#15803d', '#dc2626'],
        NGA: ['#15803d', '#ffffff'], SEN: ['#ffffff', '#15803d'], RSA: ['#facc15', '#15803d'],
        MAR: ['#dc2626', '#15803d'], TUN: ['#dc2626', '#ffffff'], EGY: ['#dc2626', '#ffffff']
      };
      return kits[iso] || ['#1d4ed8', '#facc15'];
    },

    // Air Hockey MatchEngine için geçici milli takım kulüp sarmalayıcısı oluşturur
    buildTempClubWrapper(natId, state) {
      const meta = this.getNationMeta(natId) || { id: natId, iso: 'UNK', conf: 'FIFA', rep: 65 };
      const nt = state.national?.teams?.[natId] || { natId, rep: meta.rep, squad: [], lineup: [], captainId: null };
      if (!nt.squad || nt.squad.length < 11) nt.squad = this.autoSelectSquad(natId, state);
      const fake = {
        id: `NAT_${natId}`,
        natId,
        name: FGM.Career.getNationName(natId),
        short: meta.iso,
        countryId: meta.iso,
        leagueId: 'NAT',
        reputation: nt.rep || meta.rep,
        roster: nt.squad,
        lineup: nt.lineup || [],
        captainId: nt.captainId,
        kit1: this.getNationKit(meta.iso),
        kit2: ['#ffffff', '#111827'],
        stadium: `${FGM.Career.getNationName(natId)} National Stadium`,
        isNationalWrapper: true
      };
      if (!fake.lineup || fake.lineup.length !== 11) {
        FGM.Rating.autoPickXI(fake, state.players);
        nt.lineup = fake.lineup;
        nt.captainId = fake.captainId;
      }
      return fake;
    },

    // Kullanıcının milli takımı için sıradaki maçı (Eleme veya Yaz Turnuvası) bulur
    getUserNextNationalMatch(state) {
      const nat = state?.national;
      const userNatId = Number(state?.manager?.natTeamId) || 0;
      if (!nat || !userNatId) return null;

      if (nat.phase === 'QUALIFIERS') {
        const meta = this.getNationMeta(userNatId);
        const q = meta ? nat.qualifiers?.[meta.conf] : null;
        if (!q || q.finished) return null;
        for (const gk of Object.keys(q.groups || {})) {
          const roundMatches = q.fixtures?.[gk]?.[q.round] || [];
          const pair = roundMatches.find(m => m[0] === userNatId || m[1] === userNatId);
          if (pair && pair[2] === undefined) {
            const isHome = pair[0] === userNatId;
            const oppNatId = isHome ? pair[1] : pair[0];
            return {
              isNational: true,
              phase: 'QUALIFIERS',
              conf: meta.conf,
              groupKey: gk,
              round: q.round,
              homeNatId: pair[0],
              awayNatId: pair[1],
              oppNatId,
              isHome,
              knockout: false,
              comp: 'NAT_Q',
              stadium: `${FGM.Career.getNationName(pair[0])} National Stadium`
            };
          }
        }
      } else if (nat.phase === 'FINALS' && nat.finals) {
        const f = nat.finals;
        if (f.stage === 'GROUP') {
          for (const gk of Object.keys(f.groups || {})) {
            const roundMatches = f.fixtures?.[gk]?.[f.round] || [];
            const pair = roundMatches.find(m => m[0] === userNatId || m[1] === userNatId);
            if (pair && pair[2] === undefined) {
              const isHome = pair[0] === userNatId;
              return {
                isNational: true, phase: 'FINALS', stage: 'GROUP', groupKey: gk, round: f.round,
                homeNatId: pair[0], awayNatId: pair[1], oppNatId: isHome ? pair[1] : pair[0],
                isHome, knockout: false, comp: nat.tourneyType,
                stadium: `${nat.tourneyType === 'EURO' ? 'EURO' : 'World Cup'} Stadium`
              };
            }
          }
        } else {
          const stageArr = f.stage === 'FINAL' ? (f.final ? [f.final] : []) : (f[f.stage.toLowerCase()] || []);
          const m = stageArr.find(x => (x.a === userNatId || x.b === userNatId) && x.winner === undefined);
          if (m) {
            const isHome = m.a === userNatId;
            return {
              isNational: true, phase: 'FINALS', stage: f.stage,
              homeNatId: m.a, awayNatId: m.b, oppNatId: isHome ? m.b : m.a,
              isHome, knockout: true, comp: nat.tourneyType,
              stadium: `${nat.tourneyType === 'EURO' ? 'EURO' : 'World Cup'} Arena`
            };
          }
        }
      }
      return null;
    },

    // Yaz Turnuvası (Dünya Kupası / EURO Finalleri) 1 turunu ilerletir (kullanıcı maç sonucu varsa işler)
    advanceFinalsStep(state, userRes = null) {
      const nat = state?.national;
      const f = nat?.finals;
      if (!nat || nat.phase !== 'FINALS' || !f || f.stage === 'DONE') return;
      const userNatId = Number(state?.manager?.natTeamId) || 0;

      if (f.stage === 'GROUP') {
        Object.keys(f.groups).forEach(gk => {
          const roundMatches = f.fixtures[gk]?.[f.round] || [];
          roundMatches.forEach(pair => {
            if (pair[2] !== undefined) return;
            const [a, b] = pair;
            let sA, sB;
            if (userRes && (a === userNatId || b === userNatId)) {
              sA = a === userNatId ? userRes.uG : userRes.oG;
              sB = b === userNatId ? userRes.uG : userRes.oG;
            } else {
              const r = this.simNationalMatch(a, b, false, state);
              sA = r.sA; sB = r.sB;
            }
            pair[2] = sA; pair[3] = sB;
            const rA = f.groups[gk].find(r => r.natId === a);
            const rB = f.groups[gk].find(r => r.natId === b);
            if (rA && rB) {
              rA.o++; rB.o++; rA.gf += sA; rA.ga += sB; rB.gf += sB; rB.ga += sA;
              if (sA > sB) { rA.g++; rA.pts += 3; rB.m++; }
              else if (sB > sA) { rB.g++; rB.pts += 3; rA.m++; }
              else { rA.b++; rB.b++; rA.pts++; rB.pts++; }
              f.groups[gk].sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf);
            }
            this.recordNationalAppearance(a, sA, sB, state, userRes?.userScorerId);
            this.recordNationalAppearance(b, sB, sA, state);
          });
        });

        f.round++;
        if (f.round >= 3) {
          const gKeys = Object.keys(f.groups).sort();
          const firsts = gKeys.map(gk => f.groups[gk][0]?.natId).filter(Boolean);
          const seconds = gKeys.map(gk => f.groups[gk][1]?.natId).filter(Boolean);

          // Çapraz eşleşme: A1 vs B2, C1 vs D2 ... ve B1 vs A2, D1 vs C2 ... (Aynı gruptan çıkanlar eşleşmez)
          const pairs = [];
          for (let i = 0; i < firsts.length; i += 2) {
            if (firsts[i] && seconds[i + 1]) pairs.push({ a: firsts[i], b: seconds[i + 1] });
            if (firsts[i + 1] && seconds[i]) pairs.push({ a: firsts[i + 1], b: seconds[i] });
          }

          if (pairs.length >= 8) {
            f.r16 = pairs;
            f.stage = 'R16';
          } else {
            f.qf = pairs;
            f.stage = 'QF';
          }
        }
        return;
      }

      // Eleme Turları (R16 -> QF -> SF -> FINAL -> DONE)
      const key = f.stage.toLowerCase();
      const list = f.stage === 'FINAL' ? [f.final] : (f[key] || []);
      const winners = [];

      list.forEach(m => {
        if (!m) return;
        if (!m.winner) {
          if (userRes && (m.a === userNatId || m.b === userNatId)) {
            m.sA = m.a === userNatId ? userRes.uG : userRes.oG;
            m.sB = m.b === userNatId ? userRes.uG : userRes.oG;
            m.winner = userRes.winnerNatId || (m.sA > m.sB ? m.a : m.b);
            m.note = userRes.note || '';
          } else {
            const res = this.simNationalMatch(m.a, m.b, true, state);
            m.sA = res.sA; m.sB = res.sB; m.winner = res.winnerId; m.note = res.note;
          }
          this.recordNationalAppearance(m.a, m.sA, m.sB, state);
          this.recordNationalAppearance(m.b, m.sB, m.sA, state);
        }
        winners.push(m.winner);
      });

      if (f.stage === 'R16') {
        f.qf = [];
        for (let i = 0; i < winners.length; i += 2) f.qf.push({ a: winners[i], b: winners[i + 1] });
        f.stage = 'QF';
      } else if (f.stage === 'QF') {
        f.sf = [];
        for (let i = 0; i < winners.length; i += 2) f.sf.push({ a: winners[i], b: winners[i + 1] });
        f.stage = 'SF';
      } else if (f.stage === 'SF') {
        f.final = { a: winners[0], b: winners[1] };
        f.stage = 'FINAL';
      } else if (f.stage === 'FINAL') {
        f.championId = winners[0];
        f.stage = 'DONE';
        nat.phase = 'DONE';
        state._onNationalDuty = new Set();
        const champName = FGM.Career.getNationName(f.championId);
        nat.history.push({ year: nat.tourneyYear, type: nat.tourneyType, championId: f.championId, championName: champName });
        FGM.Transfer.addNews(state, 'TRANSFER', `🏆 ${nat.tourneyType === 'EURO' ? FGM.L('euroChampName') : FGM.L('worldCupName')} ${nat.tourneyYear}: ${champName}!`);
        if (f.championId === userNatId && FGM.Career.awardManagerRep) {
          FGM.Career.awardManagerRep(6, 10, userNatId);
        }
      }
    }
  };
})(window.FGM);
