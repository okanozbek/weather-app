const ALIASES = { UK: 'GB' }; // yaygın alias
const FALLBACK_TR = { XK: 'Kosova' }; // Intl’de çıkmayabilir

export function getCountryName(code, locale = 'tr') {
  if (!code) return '';
  let cc = String(code).toUpperCase();
  if (ALIASES[cc]) cc = ALIASES[cc];

  try {
    const dn = new Intl.DisplayNames([locale, 'en'], { type: 'region' });
    return dn.of(cc) || FALLBACK_TR[cc] || cc;
  } catch {
    return FALLBACK_TR[cc] || cc;
  }
}