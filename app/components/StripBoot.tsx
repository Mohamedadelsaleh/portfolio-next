'use client';

import { useEffect } from 'react';

/* public/assets/work-strip.js mounts itself on DOMContentLoaded. If that lands
   before React hydrates, React sees DOM it did not render and the whole page
   falls back to a client render (React errors 418/423). So the host div carries
   no data-work-strip attribute in the server HTML: the attribute is added here,
   after hydration, and the strip is mounted once. The post-load settle covers
   the case where the script's own boot runs between hydration and load. */
export default function StripBoot() {
  useEffect(() => {
    const w = window as unknown as { WorkStrip?: { boot: () => void } };
    if (!w.WorkStrip) return;

    const host = document.getElementById('work-strip');
    if (!host) return;

    const reset = () => {
      host.className = '';
      host.innerHTML = '';
      host.setAttribute('data-work-strip', host.getAttribute('data-strip-name') || 'portfolio');
      host.setAttribute('data-work-self', host.getAttribute('data-strip-name') || 'portfolio');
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
