'use client';

import { useEffect } from 'react';

/* public/assets/work-strip.js mounts itself on DOMContentLoaded, which fires
   before React hydrates this page. Hydration sometimes keeps that mounted tree
   and sometimes replaces it, so the strip can end up missing or duplicated.
   After hydration, reset the root and mount exactly once. */
export default function StripBoot() {
  useEffect(() => {
    const w = window as unknown as { WorkStrip?: { boot: () => void } };
    if (!w.WorkStrip) return;
    document.querySelectorAll('[data-work-strip]').forEach((root) => {
      const name = root.getAttribute('data-work-strip') || '';
      const self = root.getAttribute('data-work-self') || '';
      root.className = '';
      root.innerHTML = '';
      root.setAttribute('data-work-strip', name);
      root.setAttribute('data-work-self', self);
    });
    w.WorkStrip.boot();
  }, []);
  return null;
}
