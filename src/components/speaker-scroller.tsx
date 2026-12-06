
'use client';

import { useCallback, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

export default function SpeakerScroller({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const pauseUntil = useRef(0);

  const move = useCallback((dir: -1 | 1) => {
    const el = track.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;

    if (dir === -1) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (el.scrollLeft >= maxScroll - 5) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      el.scrollBy({
        left: Math.min(400, el.clientWidth * 0.8),
        behavior: 'smooth',
      });
    }

    pauseUntil.current = performance.now() + 1500;
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;

    let frame = 0;
    let previousTime = 0;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const animate = (time: number) => {
      if (!previousTime) previousTime = time;

      const delta = Math.min(time - previousTime, 40);
      previousTime = time;

      const maxScroll = el.scrollWidth - el.clientWidth;

      if (
        !reducedMotion.matches &&
        !paused.current &&
        time >= pauseUntil.current &&
        maxScroll > 0
      ) {
        el.scrollLeft += (30 * delta) / 1000;

        if (el.scrollLeft >= maxScroll - 1) {
          el.scrollLeft = 0;
          pauseUntil.current = time + 500;
        }
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, []);

  const arrow =
    'flex h-10 w-10 items-center justify-center rounded-md border border-ink/60 text-lg transition-colors hover:bg-ink hover:text-paper';

  return (
    <div className="w-full min-w-0">
      <div className="mb-4 flex justify-end gap-2">
        <button
          type="button"
          className={arrow}
          aria-label={`Previous ${label}`}
          onClick={() => move(-1)}
        >
          ←
        </button>

        <button
          type="button"
          className={arrow}
          aria-label={`Next ${label}`}
          onClick={() => move(1)}
        >
          →
        </button>
      </div>

      <div
        ref={track}
        tabIndex={0}
        role="region"
        aria-label={label}
        onMouseEnter={() => {
          paused.current = true;
        }}
        onMouseLeave={() => {
          paused.current = false;
          pauseUntil.current = performance.now() + 500;
        }}
        className="scrollbar-none flex w-full min-w-0 flex-nowrap items-stretch gap-4 overflow-x-auto pb-4"
      >
        {children}
      </div>
    </div>
  );
}
