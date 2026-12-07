'use client';

import { useEffect } from 'react';

/* public/assets/work-strip.js mounts itself on DOMContentLoaded. React hydrates
   this page either before or after that event, so the strip can end up missing
   (hydration wiped it) or doubled (script mounted, then we mounted). Reset the
   root and mount exactly once after hydration, then re-check once the page has
   finished loading, which is the last moment the script's own mount can land. */
export default function StripBoot() {
  useEffect(() => {
    const w = window as unknown as { WorkStrip?: { boot: () => void } };
    if (!w.WorkStrip) return;

    const reset = () => {
      document.querySelectorAll('[data-work-strip]').forEach((root) => {
        const name = root.getAttribute('data-work-strip') || '';
        const self = root.getAttribute('data-work-self') || '';
        root.className = '';
        root.innerHTML = '';
        root.setAttribute('data-work-strip', name);
        root.setAttribute('data-work-self', self);
      });
    };

    const mount = () => {
      reset();
      w.WorkStrip!.boot();
    };

    mount();

    const settle = () => {
      if (document.querySelectorAll('.ws-head').length !== 1) mount();
    };

    if (document.readyState === 'complete') settle();
    else window.addEventListener('load', settle, { once: true });
  }, []);
  return null;
}
