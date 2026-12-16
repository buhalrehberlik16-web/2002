window.FGM = window.FGM || {};

(function (FGM) {
  FGM.lang = localStorage.getItem('fgm2002_lang') || 'tr';
  FGM.LANGUAGES = FGM.LANGUAGES || {};
  FGM.I18N = FGM.I18N || {};

  FGM.registerLang = function (code, meta, dict) {
    FGM.LANGUAGES[code] = Object.assign({
      code,
      label: code.toUpperCase(),
      locale: code === 'tr' ? 'tr-TR' : 'en-US'
    }, meta || {});
    FGM.I18N[code] = Object.assign(FGM.I18N[code] || {}, dict || {});
  };

  FGM.getLanguages = function () {
    return Object.values(FGM.LANGUAGES);
  };

  FGM.getLocale = function () {
    const info = FGM.LANGUAGES[FGM.lang];
    return (info && info.locale) || (FGM.lang === 'tr' ? 'tr-TR' : 'en-US');
  };

  FGM.L = function (key, vars = null) {
    let str = (FGM.I18N[FGM.lang] && FGM.I18N[FGM.lang][key] !== undefined)
      ? FGM.I18N[FGM.lang][key]
      : ((FGM.I18N.en && FGM.I18N.en[key] !== undefined)
        ? FGM.I18N.en[key]
        : ((FGM.I18N.tr && FGM.I18N.tr[key] !== undefined) ? FGM.I18N.tr[key] : key));

    if (vars && typeof str === 'string') {
      Object.keys(vars).forEach(k => { str = str.split(`{${k}}`).join(vars[k]); });
    }
    return str;
  };

  FGM.T = function (obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[FGM.lang] || obj.en || obj.tr || Object.values(obj)[0] || '';
  };
})(window.FGM);