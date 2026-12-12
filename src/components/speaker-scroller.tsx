'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent, ReactNode, WheelEvent } from 'react';

const SCROLL_SPEED = 30;
const RESUME_DELAY = 250;

export default function SpeakerScroller({
  children,
  label,
  fitTeamCards = false,
}: {
  children: ReactNode;
  label: string;
  fitTeamCards?: boolean;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const originalGroup = useRef<HTMLDivElement>(null);
  const [canLoop, setCanLoop] = useState(false);
  const paused = useRef(false);
  const hovered = useRef(false);
  const focused = useRef(false);
  const pointerActive = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const previousFrameTime = useRef(0);

  const pause = useCallback(() => {
    paused.current = true;
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  }, []);

  const resumeSoon = useCallback(() => {
    if (hovered.current || focused.current || pointerActive.current) return;
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => {
      paused.current = false;
      previousFrameTime.current = 0;
    }, RESUME_DELAY);
  }, []);

  const resumeNow = useCallback(() => {
    if (hovered.current || focused.current || pointerActive.current) return;
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    paused.current = false;
    previousFrameTime.current = 0;
  }, []);

  const handlePointerDown = useCallback((_event: PointerEvent<HTMLDivElement>) => {
    pointerActive.current = true;
    pause();
  }, [pause]);

  const handlePointerEnd = useCallback(() => {
    resumeSoon();
  }, [resumeSoon]);

  const handleWheel = useCallback((_event: WheelEvent<HTMLDivElement>) => {
    pause();
    resumeSoon();
  }, [pause, resumeSoon]);

  const handleKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End'].includes(event.key)) return;
    pause();
    resumeSoon();
  }, [pause, resumeSoon]);

  useEffect(() => {
    const el = viewport.current;
    const group = originalGroup.current;
    if (!el || !group) return;

    const measure = () => setCanLoop(group.scrollWidth > el.clientWidth + 1);
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    observer.observe(group);
    measure();

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = viewport.current;
    const group = originalGroup.current;
    if (!el || !group) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const animate = (time: number) => {
      if (!previousFrameTime.current) previousFrameTime.current = time;
      const delta = Math.min(time - previousFrameTime.current, 40);
      previousFrameTime.current = time;

      const loopWidth = group.getBoundingClientRect().width;
      if (
        !reducedMotion.matches &&
        !paused.current &&
        loopWidth > el.clientWidth &&
        loopWidth > 0
      ) {
        el.scrollLeft += (SCROLL_SPEED * delta) / 1000;
        if (el.scrollLeft >= loopWidth) el.scrollLeft %= loopWidth;
      }

      frame = requestAnimationFrame(animate);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      previousFrameTime.current = 0;
      frame = requestAnimationFrame(animate);
    };

    start();
    reducedMotion.addEventListener('change', start);

    return () => {
      cancelAnimationFrame(frame);
      reducedMotion.removeEventListener('change', start);
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
    };
  }, []);

  return (
    <div className="w-full min-w-0">
      <div
        ref={viewport}
        tabIndex={0}
        role="region"
        aria-label={label}
        aria-roledescription="carousel"
        onMouseEnter={() => {
          hovered.current = true;
          pause();
        }}
        onMouseLeave={() => {
          hovered.current = false;
          resumeNow();
        }}
        onFocus={() => {
          focused.current = true;
          pause();
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            focused.current = false;
            resumeNow();
          }
        }}
        onPointerDown={handlePointerDown}
        onPointerUp={() => {
          pointerActive.current = false;
          handlePointerEnd();
        }}
        onPointerCancel={() => {
          pointerActive.current = false;
          handlePointerEnd();
        }}
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
        className={`${fitTeamCards ? 'team-carousel-container' : ''} scrollbar-none flex w-full min-w-0 flex-nowrap overflow-x-auto pb-4 touch-pan-x`}
      >
        <div
          ref={originalGroup}
          className="flex shrink-0 flex-nowrap items-stretch gap-4 pr-4"
        >
          {children}
        </div>
        {canLoop && (
          <div
            aria-hidden="true"
            inert
            className="flex shrink-0 flex-nowrap items-stretch gap-4 pr-4"
          >
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
