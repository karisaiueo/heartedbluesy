'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

const STEP = 26; // ms per character
const START_DELAY = 500; // pause before the first keystroke
const LINE_PAUSE = 180; // extra pause when moving to a new line
const CARET_WIDTH = 1.4;

/**
 * Hard typewriter effect for SVG text. Every character appears instantly
 * on its turn, and a blinking caret follows the last typed character.
 * Typing starts when the note scrolls into view.
 */
export default function TypingNote({
  title,
  lines,
  titleX,
  titleY,
  titleSize,
  titleFill,
  titleClassName,
  lineX,
  firstLineY,
  lineHeight,
  lineSize,
  lineFill,
  lineClassName,
}) {
  const plan = useMemo(() => {
    const rows = [
      {
        key: 'title',
        text: title,
        x: titleX,
        y: titleY,
        anchor: 'start',
        size: titleSize,
        fill: titleFill,
        className: titleClassName,
      },
      ...lines.map((text, index) => ({
        key: `line-${index}`,
        text,
        x: lineX,
        y: firstLineY + index * lineHeight,
        anchor: 'middle',
        size: lineSize,
        fill: lineFill,
        className: lineClassName,
      })),
    ];

    let total = 0;
    const items = rows.map((row) => {
      const chars = Array.from(row.text);
      const item = { ...row, chars, start: total };
      total += chars.length;
      return item;
    });

    return {
      items,
      total,
      lineStarts: new Set(items.slice(1).map((item) => item.start)),
    };
  }, [
    title,
    lines,
    titleX,
    titleY,
    titleSize,
    titleFill,
    titleClassName,
    lineX,
    firstLineY,
    lineHeight,
    lineSize,
    lineFill,
    lineClassName,
  ]);

  const [typed, setTyped] = useState(0);
  const hostRef = useRef(null);
  const caretRef = useRef(null);
  const textRefs = useRef([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const timer = window.setTimeout(() => setTyped(plan.total), 0);
      return () => window.clearTimeout(timer);
    }

    let cancelled = false;
    let timer = 0;

    const run = () => {
      if (cancelled) return;
      let count = 0;

      const tick = () => {
        if (cancelled) return;
        count += 1;
        setTyped(count);
        if (count >= plan.total) return;

        const lineBreak = plan.lineStarts.has(count) ? LINE_PAUSE : 0;
        timer = window.setTimeout(tick, STEP + lineBreak);
      };

      timer = window.setTimeout(tick, START_DELAY);
    };

    const host = hostRef.current;

    if (host && typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer.disconnect();
            run();
          }
        },
        { threshold: 0.3 }
      );

      observer.observe(host);

      return () => {
        cancelled = true;
        window.clearTimeout(timer);
        observer.disconnect();
      };
    }

    run();

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [plan]);

  useLayoutEffect(() => {
    const caret = caretRef.current;
    if (!caret) return;

    const lastIndex = Math.min(typed, plan.total) - 1;
    let itemIndex = 0;
    let localIndex = -1;

    if (lastIndex >= 0) {
      const found = plan.items.findIndex(
        (item) => lastIndex >= item.start && lastIndex < item.start + item.chars.length
      );
      itemIndex = found === -1 ? plan.items.length - 1 : found;
      localIndex =
        found === -1
          ? plan.items[itemIndex].chars.length - 1
          : lastIndex - plan.items[itemIndex].start;
    }

    const item = plan.items[itemIndex];
    const textEl = textRefs.current[itemIndex];
    if (!item || !textEl) return;

    let x;

    try {
      if (localIndex < 0) {
        x = textEl.getStartPositionOfChar(0).x;
      } else if (localIndex + 1 < item.chars.length) {
        x = textEl.getStartPositionOfChar(localIndex + 1).x;
      } else {
        const extent = textEl.getExtentOfChar(localIndex);
        x = extent.x + extent.width;
      }
    } catch {
      x = item.x;
    }

    caret.setAttribute('x', x.toFixed(2));
    caret.setAttribute('y', (item.y - item.size * 0.76).toFixed(2));
    caret.setAttribute('height', (item.size * 0.92).toFixed(2));
    caret.setAttribute('fill', item.fill);
    caret.style.visibility = 'visible';
  }, [typed, plan]);

  return (
    <g ref={hostRef}>
      {plan.items.map((item, itemIndex) => (
        <text
          key={item.key}
          ref={(el) => {
            textRefs.current[itemIndex] = el;
          }}
          x={item.x}
          y={item.y}
          textAnchor={item.anchor}
          fontSize={item.size}
          fill={item.fill}
          stroke="none"
          className={item.className}
          xmlSpace="preserve"
        >
          {item.chars.map((char, charIndex) => {
            const isTyped = item.start + charIndex < typed;
            return (
              <tspan
                key={charIndex}
                className={isTyped ? 'typed-char is-typed' : 'typed-char'}
              >
                {char === ' ' ? '\u00A0' : char}
              </tspan>
            );
          })}
        </text>
      ))}

      <rect
        ref={caretRef}
        className="type-caret"
        width={CARET_WIDTH}
        rx={CARET_WIDTH / 2}
        fill="none"
        stroke="none"
        style={{ visibility: 'hidden' }}
      />
    </g>
  );
}
