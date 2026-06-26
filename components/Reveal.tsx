'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Reveals every `.rv` element as it scrolls into view, driving the fade-up
 * defined in globals.css. Re-runs on each route change.
 *
 * Uses a `data-rv="on"` ATTRIBUTE rather than a class: React owns `className`
 * on client components and would strip an imperatively-added class on the next
 * re-render (e.g. opening an FAQ / clicking a filter), leaving those elements
 * stuck invisible. React doesn't manage `data-rv`, so it survives re-renders.
 */
export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reveal = (el: Element) => el.setAttribute('data-rv', 'on');
    let cleanup = () => {};

    // re-run after the new route's DOM has painted
    const id = window.requestAnimationFrame(() => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('.rv'));
      if (els.length === 0) return;

      if (!('IntersectionObserver' in window)) {
        els.forEach(reveal);
        return;
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              reveal(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0, rootMargin: '0px 0px -8% 0px' }
      );

      els.forEach((el) => {
        // anything already in (or above) the viewport reveals immediately
        if (el.getBoundingClientRect().top < window.innerHeight) reveal(el);
        else io.observe(el);
      });

      cleanup = () => io.disconnect();
    });

    return () => {
      window.cancelAnimationFrame(id);
      cleanup();
    };
  }, [pathname]);

  return null;
}
