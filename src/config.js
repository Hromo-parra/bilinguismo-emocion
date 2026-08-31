export const CONFIG = Object.freeze({
  version: '0.1.0-piloto',
  timing: { fixationMs: 600, minReadingMs: 300 },
  categories: ['high', 'low', 'neutral'],
  languages: ['es', 'en'],
  comprehensionProbeRate: 0.25,
});

export const LABELS = Object.freeze({
  es: 'Español', en: 'English',
  high: 'Alta activación', low: 'Baja activación', neutral: 'Neutral',
});
