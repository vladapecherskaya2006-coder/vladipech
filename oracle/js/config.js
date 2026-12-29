/* Koi Oracle — settings for the store / web version.
   aiEndpoint: address of the Ming Xin server (see server/ming-xin-worker.js). Empty = chat works only inside Claude. */
window.KOI_CONFIG = {
  aiEndpoint: ''
};

/* As long as no AI server is connected, Ming Xin answers from the app's own texts, so she is not called an AI anywhere.
   Once aiEndpoint is filled in (or inside Claude), the full wording comes back by itself: people must be told that they talk to an AI. */
window.KoiPlain = function (s) {
  if ((window.claude && typeof window.claude.use === 'function') || window.KOI_CONFIG.aiEndpoint) return s;
  [['ИИ-помощница', 'помощница'], ['ШІ-помічниця', 'помічниця'], ['die KI-Begleiterin', 'die Begleiterin'], ['Deine KI-Begleiterin', 'Deine Begleiterin'], ['the AI guide', 'the guide'], ['Your AI guide', 'Your guide'], ['la guía de IA de', 'la guía de'], ['Tu guía de IA', 'Tu guía'], ['la guida IA di', 'la guida di'], ['La tua guida IA', 'La tua guida']].forEach(([a, b]) => { s = s.replace(a, b); });
  return s.charAt(0).toUpperCase() + s.slice(1);
};
