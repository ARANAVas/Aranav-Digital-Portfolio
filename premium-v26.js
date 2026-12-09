/* V26 small interaction polish: accessible responsive navigation close behaviour. */
(() => {
  'use strict';
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  if (!button || !nav) return;

  const isOpen = () => button.getAttribute('aria-expanded') === 'true' || nav.classList.contains('is-open');
  const close = ({ restoreFocus = false, forceFocus = false } = {}) => {
    const open = isOpen();
    if (open) {
      nav.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', 'Open menu');
    }
    if (restoreFocus && (open || forceFocus)) button.focus({ preventScroll: true });
  };

  // The original portfolio script owns the button click so keyboard focus stays on the
  // toggle; this layer adds outside-click, Escape focus restoration and breakpoint reset.

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const focusWasInMenu = nav.contains(document.activeElement) || document.activeElement === button;
    if (isOpen() || focusWasInMenu) {
      event.preventDefault();
      close({ restoreFocus: true, forceFocus: true });
    }
  });

  document.addEventListener('pointerdown', event => {
    if (!isOpen()) return;
    if (nav.contains(event.target) || button.contains(event.target)) return;
    close();
  }, { passive: true });

  nav.querySelectorAll('a[href]').forEach(link => link.addEventListener('click', () => close()));

  const desktopQuery = window.matchMedia('(min-width: 1061px)');
  const onBreakpoint = event => { if (event.matches) close(); };
  if (typeof desktopQuery.addEventListener === 'function') desktopQuery.addEventListener('change', onBreakpoint);
  else desktopQuery.addListener?.(onBreakpoint);
})();
