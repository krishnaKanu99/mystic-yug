'use client';

import { useEffect } from 'react';

/**
 * Custom gold cursor dot + trailing ring.
 * Skipped on touch / coarse-pointer devices and when the user prefers
 * reduced motion. Only when active does it hide the native cursor.
 */
export default function Cursor() {
  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (coarse || reduced) return;

    const dot = document.getElementById('cur');
    const ring = document.getElementById('cur-ring');
    if (!dot || !ring) return;

    document.body.classList.add('cursor-custom');

    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0, raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      document.body.classList.remove('cursor-custom');
    };
  }, []);

  return (
    <>
      <div id="cur" aria-hidden="true" />
      <div id="cur-ring" aria-hidden="true" />
    </>
  );
}
