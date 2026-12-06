'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Very small scroll parallax for decorative elements.
 * Add `data-parallax="0.08"` to an element to give it depth.
 * Prepared as a single global listener so every page stays cheap.
 */
export default function ParallaxScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const nodes = Array.from(document.querySelectorAll('[data-parallax]'));
    if (!nodes.length) return;

    let items = [];
    let frame = 0;

    const measure = () => {
      items = nodes.map((el) => {
        let top = 0;
        let parent = el;

        while (parent) {
          top += parent.offsetTop || 0;
          parent = parent.offsetParent;
        }

        return {
          el,
          speed: Number.parseFloat(el.dataset.parallax) || 0.08,
          top,
          height: el.offsetHeight,
        };
      });
    };

    const update = () => {
      frame = 0;
      const center = window.scrollY + window.innerHeight / 2;

      items.forEach((item) => {
        const raw = (center - (item.top + item.height / 2)) * item.speed;
        const offset = Math.max(-18, Math.min(18, raw));
        item.el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      });
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const remeasure = () => {
      measure();
      requestUpdate();
    };

    remeasure();
    update();

    const observer =
      'ResizeObserver' in window ? new ResizeObserver(remeasure) : null;
    observer?.observe(document.body);

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', remeasure);
    window.addEventListener('load', remeasure);

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', remeasure);
      window.removeEventListener('load', remeasure);
      nodes.forEach((el) => {
        el.style.transform = '';
      });
    };
  }, [pathname]);

  return null;
}
