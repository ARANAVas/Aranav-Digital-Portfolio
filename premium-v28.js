/* V28 performance guard: the existing V21/V24 scripts continue to own site navigation,
   theme persistence, skill-door state, reveal choreography and hero-video visibility. */
(() => {
  'use strict';
  const root = document.documentElement;
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
  const saveData = Boolean(connection && connection.saveData);
  const slowConnection = Boolean(connection && /^(slow-2g|2g)$/.test(connection.effectiveType || ''));
  const memory = Number(navigator.deviceMemory || 0);
  const cores = Number(navigator.hardwareConcurrency || 0);
  const lowPower = (memory > 0 && memory <= 4) || (cores > 0 && cores <= 4);

  const syncPerformanceMode = () => {
    root.classList.toggle('v28-motion-lite', motionQuery.matches || saveData || slowConnection || lowPower);
  };
  syncPerformanceMode();
  if (typeof motionQuery.addEventListener === 'function') motionQuery.addEventListener('change', syncPerformanceMode);
  else motionQuery.addListener?.(syncPerformanceMode);
  connection?.addEventListener?.('change', syncPerformanceMode);

  // Keep the hero as the only moving media element; supporting portrait/workspace media stays static.
  const hero = document.querySelector('.hero');
  const heroVideo = hero?.querySelector('video.hero-mark-video');
  document.querySelectorAll('video').forEach(video => {
    if (video !== heroVideo) {
      // Do not silently remove custom media. Mark any unexpected video for an explicit QA check.
      video.dataset.v28UnexpectedVideo = 'true';
    }
  });
  if (heroVideo) {
    // The first eligible <source> is selected by the browser. Keep mobile first;
    // leave desktop as the fallback for widths above 760px.
    const videoSources = Array.from(heroVideo.querySelectorAll('source'));
    const sourcePath = source => source?.dataset?.src || source?.getAttribute('src') || '';
    const mobileSource = videoSources.find(source => /mobile/i.test(sourcePath(source)));
    const desktopSource = videoSources.find(source => /desktop/i.test(sourcePath(source)));
    if (mobileSource && desktopSource && mobileSource !== desktopSource) {
      mobileSource.media = '(max-width: 760px)';
      desktopSource.removeAttribute('media');
      heroVideo.insertBefore(mobileSource, desktopSource);
    }
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    heroVideo.playsInline = true;
    heroVideo.setAttribute('muted', '');
    heroVideo.setAttribute('playsinline', '');
    heroVideo.setAttribute('disablepictureinpicture', '');
  }

  // Preserve all real supporting photos and let the browser decode them asynchronously.
  document.querySelectorAll('.story-image img, .story-gallery-photo img, .v28-restored-images img').forEach(image => {
    if (!image.loading) image.loading = 'lazy';
    if (!image.decoding) image.decoding = 'async';
  });
})();
