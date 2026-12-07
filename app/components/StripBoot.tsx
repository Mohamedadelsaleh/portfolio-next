'use client';

import { useEffect } from 'react';

/* The strip script (public/assets/work-strip.js) mounts itself on
   DOMContentLoaded, which fires before React hydrates this page; hydration then
   replaces the server HTML and takes the mounted cards with it. Re-run the
   mount after hydration, and only if the root is still empty. */
export default function StripBoot() {
  useEffect(() => {
    const w = window as unknown as { WorkStrip?: { boot: () => void } };
    if (!w.WorkStrip) return;
    document.querySelectorAll('[data-work-strip]').forEach((root) => {
      if (!root.querySelector('.ws')) w.WorkStrip!.boot();
    });
  }, []);
  return null;
}
