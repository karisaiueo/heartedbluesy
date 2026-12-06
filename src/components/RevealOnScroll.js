'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Reveals its children once they scroll into the viewport.
 * Keeps the markup server-rendered, then animates with a CSS transition.
 */
export default function RevealOnScroll({
  as: Tag = 'div',
  className = '',
  delay = 0,
  threshold = 0.2,
  variant = 'decorative',
  style,
  children,
  ...props
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!('IntersectionObserver' in window)) {
      const frame = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setShown(true);
          observer.disconnect();
        });
      },
      { threshold, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(el);

    // Safety net: if the observer never reports (some environments pause
    // rendering), still reveal anything already inside the viewport.
    const fallback = setTimeout(() => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setShown(true);
        observer.disconnect();
      }
    }, 1200);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, [threshold]);

  return (
    <Tag
      ref={ref}
      className={`${variant === 'section' ? 'section-reveal' : 'reveal-scroll'} ${shown ? 'is-visible' : ''} ${className}`.trim()}
      style={{ ...style, '--reveal-delay': `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  );
}
