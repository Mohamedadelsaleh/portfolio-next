'use client';

import { useEffect } from 'react';

/* public/assets/work-strip.js mounts itself on DOMContentLoaded, but React can
   hydrate before that script has executed, and a mount that runs before
   hydration makes React throw the page into a client render (errors 418/423).
   So the host div carries no data-work-strip attribute in the server HTML, and
   the strip is attached here, after hydration.

   The script may not be on the page yet when this runs, so wait for it instead
   of giving up: a missing window.WorkStrip used to leave the strip empty for
   good. Poll for up to 15s, mount once, then settle after load in case the
   script's own boot lands in between. */
export default function StripBoot() {
  useEffect(() => {
    const host = document.getElementById('work-strip');
    if (!host) return;

    let done = false;
    let tries = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const mount = () => {
      const w = window as unknown as { WorkStrip?: { boot: () => void } };
      if (!w.WorkStrip) return false;
      host.className = '';
      host.innerHTML = '';
      host.setAttribute('data-work-strip', host.getAttribute('data-strip-name') || 'portfolio');
      host.setAttribute('data-work-self', host.getAttribute('data-strip-name') || 'portfolio');
      w.WorkStrip.boot();
      return document.querySelectorAll('.ws-head').length === 1;
    };

    const attempt = () => {
      if (done) return;
      if (mount()) {
        done = true;
        return;
      }
      if (++tries > 60) return;
      timer = setTimeout(attempt, 250);
    };

    attempt();

    const settle = () => {
      if (document.querySelectorAll('.ws-head').length !== 1) {
        done = false;
        tries = 0;
        attempt();
      }
    };

    if (document.readyState === 'complete') settle();
    else window.addEventListener('load', settle, { once: true });

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);
  return null;
}
