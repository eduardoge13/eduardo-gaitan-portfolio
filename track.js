(() => {
  'use strict';

  // Conteo mínimo de visitas y descargas del CV, por enlace compartido (?r=<clave>).
  // Solo cuenta navegadores que ejecutan JavaScript: los escáneres de correo no lo hacen.
  // No guarda IP ni cookies; respeta "No rastrear" y Global Privacy Control.
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;

  const clean = (value) => String(value || '').toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 40);
  const KEY = 'eg-ref';
  let ref = '';
  try { ref = clean(new URLSearchParams(location.search).get('r')); } catch { /* sin URLSearchParams */ }
  try {
    if (ref) sessionStorage.setItem(KEY, ref);
    else ref = sessionStorage.getItem(KEY) || '';
  } catch { /* el almacenamiento puede no estar disponible */ }
  ref = ref || 'directo';

  const send = (event, detail) => {
    const params = new URLSearchParams({ e: event, r: ref });
    if (detail) params.set('c', clean(detail));
    const url = '/t?' + params.toString();
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(url)) return;
      fetch(url, { method: 'POST', keepalive: true });
    } catch { /* el rastreo nunca debe romper la página */ }
  };

  // Una visita por sesión de pestaña.
  let seen = false;
  try { seen = sessionStorage.getItem('eg-seen') === '1'; sessionStorage.setItem('eg-seen', '1'); } catch { /* ignorar */ }
  if (!seen) send('view', document.documentElement.lang || '');

  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (/\.pdf(\?|$)/i.test(href)) send('cv', href.split('?')[0].split('/').pop());
    else if (/^mailto:/i.test(href)) send('mail');
    else if (/linkedin\.com/i.test(href)) send('linkedin');
    else if (/github\.com/i.test(href)) send('github');
  }, { passive: true });
})();
