'use client';
import { useEffect, useRef, useState } from 'react';

const STAR_PATH =
  'M50 0 C53 36 64 47 100 50 C64 53 53 64 50 100 C47 64 36 53 0 50 C36 47 47 36 50 0 Z';

const SPAM_WINDOW = 350; // ms: klik lebih cepat dari ini dianggap spam
const MAX_STARS = 40;

const rand = (min, max) => Math.random() * (max - min) + min;

export default function GlobalClickSparkle() {
  const [stars, setStars] = useState([]);
  const idRef = useRef(0);
  const lastClickRef = useRef(0);

  useEffect(() => {
    const onClick = (e) => {
      const now = Date.now();
      const isSpam = now - lastClickRef.current < SPAM_WINDOW;
      lastClickRef.current = now;

      const star = isSpam
        ? {
            id: idRef.current++,
            type: 'fall',
            x: e.clientX,
            y: e.clientY,
            size: Math.round(rand(14, 42)),
            dx: Math.round(rand(-35, 35)),
            fall: Math.round(rand(120, 260)),
            rot: Math.round(rand(-120, 120)),
            dur: Math.round(rand(900, 1400)),
          }
        : {
            id: idRef.current++,
            type: 'blink',
            x: e.clientX,
            y: e.clientY,
            size: 34,
          };

      setStars((prev) => [...prev.slice(-(MAX_STARS - 1)), star]);
    };

    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, []);

  const remove = (id) => setStars((prev) => prev.filter((s) => s.id !== id));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: 9999 }}
    >
      {stars.map((s) => (
        <svg
          key={s.id}
          viewBox="0 0 100 100"
          onAnimationEnd={() => remove(s.id)}
          className={`sparkle-star absolute ${s.type === 'fall' ? 'is-fall' : 'is-blink'}`}
          style={{
            left: s.x,
            top: s.y,
            width: s.size,
            height: s.size,
            '--dx': `${s.dx ?? 0}px`,
            '--fall': `${s.fall ?? 0}px`,
            '--rot': `${s.rot ?? 0}deg`,
            '--dur': `${s.dur ?? 600}ms`,
          }}
        >
          <path d={STAR_PATH} fill="#fff1b8" />
        </svg>
      ))}

      <style>{`
        .sparkle-star {
          opacity: 0;
          transform: translate(-50%, -50%) scale(0);
          filter: drop-shadow(0 0 3px rgba(255, 236, 160, 0.9))
                  drop-shadow(0 0 8px rgba(255, 226, 140, 0.45));
        }
        .sparkle-star.is-blink {
          animation: sparkle-blink 600ms ease-out forwards;
        }
        .sparkle-star.is-fall {
          animation: sparkle-fall var(--dur) cubic-bezier(0.4, 0, 0.9, 0.6) forwards;
        }
        @keyframes sparkle-blink {
          0%   { opacity: 0;    transform: translate(-50%, -50%) scale(0)   rotate(0deg); }
          30%  { opacity: 0.95; transform: translate(-50%, -50%) scale(1.1) rotate(20deg); }
          55%  { opacity: 0.6;  transform: translate(-50%, -50%) scale(0.9) rotate(35deg); }
          70%  { opacity: 0.9;  transform: translate(-50%, -50%) scale(1)   rotate(45deg); }
          100% { opacity: 0;    transform: translate(-50%, -50%) scale(0)   rotate(70deg); }
        }
        @keyframes sparkle-fall {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
          }
          12% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1) rotate(0deg);
          }
          100% {
            opacity: 0;
            transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--fall)))
                       scale(0.6) rotate(var(--rot));
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .sparkle-star.is-blink,
          .sparkle-star.is-fall { animation-duration: 1ms; }
        }
      `}</style>
    </div>
  );
}