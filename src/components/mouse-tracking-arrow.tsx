'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

type MouseTrackingArrowProps = {
  className?: string;
};

/**
 * The signature Delvare arrow: a small plate whose arrow rotates to follow the
 * pointer on desktop.
 *
 * The rotation is driven imperatively through a ref (never React state) and
 * coalesced into one requestAnimationFrame, so a mousemove produces zero
 * re-renders. The plate's centre is measured once and re-measured on scroll or
 * resize (throttled to a frame) instead of on every mouse event, keeping layout
 * reads to a minimum.
 *
 * Touch devices and users who prefer reduced motion get a static arrow.
 */
export default function MouseTrackingArrow({ className }: MouseTrackingArrowProps) {
  const plateRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const plate = plateRef.current;
    const arrow = arrowRef.current;
    if (!plate || !arrow) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const desktop = window.matchMedia('(min-width: 1024px)');

    let centreX = 0;
    let centreY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let hasPointer = false;
    let rotateFrame = 0;
    let measureFrame = 0;

    const canTrack = () => !reduceMotion.matches && finePointer.matches && desktop.matches;

    const measure = () => {
      const rect = plate.getBoundingClientRect();
      centreX = rect.left + rect.width / 2;
      centreY = rect.top + rect.height / 2;
    };

    const scheduleMeasure = () => {
      if (measureFrame) return;
      measureFrame = requestAnimationFrame(() => {
        measureFrame = 0;
        measure();
      });
    };

    const rotate = () => {
      rotateFrame = 0;
      if (!hasPointer || !canTrack()) return;
      const angle = Math.atan2(pointerY - centreY, pointerX - centreX) * (180 / Math.PI);
      arrow.style.transform = `rotate(${angle - 90}deg)`;
    };

    const handleMouseMove = (event: MouseEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      hasPointer = true;
      if (!rotateFrame) rotateFrame = requestAnimationFrame(rotate);
    };

    measure();
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    return () => {
      if (rotateFrame) cancelAnimationFrame(rotateFrame);
      if (measureFrame) cancelAnimationFrame(measureFrame);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
    };
  }, []);

  return (
    <div
      ref={plateRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute z-20 place-items-center rounded-2xl border border-border bg-white',
        'shadow-[0_18px_40px_-24px_rgba(9,48,36,0.5)]',
        className
      )}
    >
      <img
        ref={arrowRef}
        src="/assets/arrow.png"
        alt=""
        width={610}
        height={520}
        decoding="async"
        className="h-[62%] w-[62%] object-contain will-change-transform"
        style={{ transform: 'rotate(-90deg)' }}
      />
    </div>
  );
}
