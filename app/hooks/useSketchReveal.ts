"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";

type Options = {
  areaRef: RefObject<HTMLElement | null>;
  sketchRef: RefObject<HTMLElement | null>;
  isPinned: boolean;
};

type Drop = {
  x: number;
  y: number;
  radius: number;
  speedX: number;
  speedY: number;
};

/** One entry per circle of the mask: the later ones are smaller and lag behind. */
const DROPS = [
  { stiffness: 0.09, damping: 0.8, size: 0.15 },
  { stiffness: 0.055, damping: 0.82, size: 0.1 },
  { stiffness: 0.035, damping: 0.84, size: 0.06 },
];

const RADIUS_EASING = 0.1;

const REST_THRESHOLD = 0.15;

const PINNED_SCALE = 10;

const INTRO_DELAY_MS = 1500;

const INTRO_DURATION_MS = 1700;

function applyDrops(element: HTMLElement, drops: Drop[]) {
  drops.forEach((drop, index) => {
    element.style.setProperty(`--x${index}`, `${drop.x.toFixed(1)}px`);
    element.style.setProperty(`--y${index}`, `${drop.y.toFixed(1)}px`);
    element.style.setProperty(`--r${index}`, `${drop.radius.toFixed(1)}px`);
  });
}

/**
 * Reveals the pen sketch under the pointer through a mask that follows with a
 * spring. The loop sleeps as soon as every drop comes to rest.
 */
export function useSketchReveal({ areaRef, sketchRef, isPinned }: Options) {
  const pinnedRef = useRef(isPinned);
  const wakeRef = useRef<() => void>(() => {});

  useEffect(() => {
    pinnedRef.current = isPinned;
    wakeRef.current();
  }, [isPinned]);

  useEffect(() => {
    const area = areaRef.current;
    const sketch = sketchRef.current;
    if (!area || !sketch) return;

    const isMotionReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const target = { x: 0, y: 0, isActive: false };
    let hasPointerInside = false;
    const drops: Drop[] = DROPS.map(() => ({
      x: sketch.clientWidth * 0.48,
      y: sketch.clientHeight * 0.3,
      radius: 0,
      speedX: 0,
      speedY: 0,
    }));
    target.x = drops[0].x;
    target.y = drops[0].y;
    let frame = 0;

    const step = () => {
      let isResting = true;
      drops.forEach((drop, index) => {
        const { stiffness, damping, size } = DROPS[index];
        const scale = pinnedRef.current ? PINNED_SCALE : 1;
        const isVisible = target.isActive || pinnedRef.current;
        const radius = isVisible ? sketch.clientWidth * size * scale : 0;
        const gapX = target.x - drop.x;
        const gapY = target.y - drop.y;
        drop.speedX = (drop.speedX + gapX * stiffness) * damping;
        drop.speedY = (drop.speedY + gapY * stiffness) * damping;
        drop.x = isMotionReduced ? target.x : drop.x + drop.speedX;
        drop.y = isMotionReduced ? target.y : drop.y + drop.speedY;
        const easing = isMotionReduced ? 1 : RADIUS_EASING;
        drop.radius += (radius - drop.radius) * easing;
        const pending =
          Math.abs(target.x - drop.x) +
          Math.abs(target.y - drop.y) +
          Math.abs(radius - drop.radius);
        if (pending > REST_THRESHOLD) isResting = false;
      });
      applyDrops(sketch, drops);
      frame = isResting ? 0 : requestAnimationFrame(step);
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    wakeRef.current = wake;

    const followPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const bounds = sketch.getBoundingClientRect();
      target.x = event.clientX - bounds.left;
      target.y = event.clientY - bounds.top;
      target.isActive = true;
      hasPointerInside = true;
      wake();
    };
    const release = () => {
      target.isActive = false;
      hasPointerInside = false;
      wake();
    };

    // Sweeps across the face once, so the trick is discoverable.
    const startIntro = () => {
      if (target.isActive || isMotionReduced) return;
      target.x = sketch.clientWidth * 0.6;
      target.y = sketch.clientHeight * 0.26;
      target.isActive = true;
      wake();
    };
    const introStart = window.setTimeout(startIntro, INTRO_DELAY_MS);
    const introEnd = window.setTimeout(() => {
      if (!hasPointerInside) release();
    }, INTRO_DELAY_MS + INTRO_DURATION_MS);

    area.addEventListener("pointermove", followPointer);
    area.addEventListener("pointerleave", release);
    return () => {
      window.clearTimeout(introStart);
      window.clearTimeout(introEnd);
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", followPointer);
      area.removeEventListener("pointerleave", release);
    };
  }, [areaRef, sketchRef]);
}
