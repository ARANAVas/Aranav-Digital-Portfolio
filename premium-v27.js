/* V27 motion preference gate. The V24 script continues to own media and reveal behaviour. */
(() => {
  'use strict';
  const root = document.documentElement;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
  const saveData = Boolean(connection && connection.saveData);
  const slowConnection = Boolean(connection && /^(slow-2g|2g)$/.test(connection.effectiveType || ''));
  const lowPower = (Number(navigator.deviceMemory) > 0 && Number(navigator.deviceMemory) <= 4) ||
    (Number(navigator.hardwareConcurrency) > 0 && Number(navigator.hardwareConcurrency) <= 4);

  root.classList.add('v27-enhanced');
  const syncMotion = () => {
    const lightweight = motion.matches || saveData || slowConnection || lowPower;
    root.classList.toggle('v27-motion-lite', lightweight);
  };
  syncMotion();
  if (typeof motion.addEventListener === 'function') motion.addEventListener('change', syncMotion);
  else motion.addListener?.(syncMotion);
  connection?.addEventListener?.('change', syncMotion);
})();
