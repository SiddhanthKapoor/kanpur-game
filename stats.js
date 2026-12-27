// Visit counting, used by the game and by /about. Vercel counts visitors of /about, without cookies (numbers: the project's Analytics tab).
// Google Analytics adds what players do. ID is its Measurement ID; while it is empty nothing goes to Google.
if (location.hostname === 'gta-kanpur.vercel.app' && /^\/about/.test(location.pathname)) { // not on the game page: it costs requests there, and Google counts those visits
  const s = document.createElement('script'); s.defer = true; s.src = '/_vercel/insights/script.js'; document.head.append(s); }
(() => {
  const ID = 'G-YCLP1MJCWZ', test = /^(localhost|127\.|192\.168\.)/.test(location.hostname); window.stat = () => {}; if (!/^G-\w+$/.test(ID) || test) return;
  const q = window.dataLayer = window.dataLayer || []; function gtag() { q.push(arguments); } window.stat = (n, p) => gtag('event', n, p);
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }); // never used for ads
  gtag('consent', 'default', { analytics_storage: 'denied', region: ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH'] }); // no cookies without asking there
  gtag('js', new Date()); gtag('config', ID, { allow_google_signals: false }); const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.append(s);
  addEventListener('click', e => { const a = e.target.closest?.('a[href]'); if (a) window.stat(a.hostname === location.hostname ? 'link_click' : 'link_out', { to: a.href.slice(0, 100) }); });
})();
