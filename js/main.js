// ── Villa Aurum — main.js ─────────────────────────────────────────────────────
// Uses window.load (not DOMContentLoaded) because scripts are at bottom of
// body — A-Frame and components must be fully parsed before we query the scene.

window.addEventListener('load', () => {

  const scene  = document.querySelector('a-scene');
  const assets = document.querySelector('a-assets');
  const loader = document.getElementById('loading-screen');

  let dismissed = false;

  function dismissLoader() {
    if (dismissed) return;
    dismissed = true;
    loader.style.transition = 'opacity 1s ease';
    loader.style.opacity    = '0';
    setTimeout(() => { loader.style.display = 'none'; }, 1000);
  }

  // Scene fully rendered
  scene.addEventListener('loaded', () => {
    console.log('✅ Scene initialized');
    setTimeout(dismissLoader, 500);
  });

  // All assets loaded
  assets.addEventListener('loaded', () => {
    console.log('✅ All assets loaded');
    setTimeout(dismissLoader, 400);
  });

  // Individual asset failure — log but don't block the experience
  assets.addEventListener('error', (e) => {
    console.warn('⚠️ Asset failed:', e.detail ? e.detail.src : e);
  });

  // Hard fallback — dismiss after 15s no matter what
  setTimeout(dismissLoader, 15000);

});