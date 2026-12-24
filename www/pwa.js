/* instalar THE O|F desde la web: botón "Instalar" (Android/PC) o instrucciones (iPhone) */
(() => {
  if (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) return;
  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
  const instalada = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone;
  if (instalada && /cenizas/.test(location.pathname)) addEventListener('pointerdown', function lk() { try { screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {}); } catch (e) {} removeEventListener('pointerdown', lk); });
  const b = document.getElementById('pwa-b'); if (!b || instalada) return;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent); let ev = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; b.hidden = false; });
  if (ios) b.hidden = false;
  b.onclick = async () => {
    if (ev) { ev.prompt(); const r = await ev.userChoice; if (r && r.outcome === 'accepted') b.hidden = true; ev = null; return; }
    alert(ios ? 'En iPhone: tocá el botón Compartir (el cuadrado con la flecha) y después "Agregar a inicio". Queda como una app, en pantalla completa.' : 'Abrí el menú del navegador (los tres puntitos) y elegí "Instalar app" o "Agregar a la pantalla principal".');
  };
  addEventListener('appinstalled', () => { b.hidden = true; });
})();
