"use client";

import { ReactNode, useEffect, useRef } from "react";

// Each frame the image closes this fraction of the gap to where the scroll position
// says it should be, so it glides rather than jumping with each wheel tick
const SMOOTHING = 0.2;

// Resting box, as fractions of the page's content column: set in from the left,
// about half the column wide
const REST_LEFT = 0.17;
const REST_WIDTH = 0.52;

// The effect runs from the md breakpoint up; below it the image is static
const EFFECT_FROM = "(min-width: 768px)";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeInOut = (t: number) => 0.5 - Math.cos(t * Math.PI) / 2;

// A full-width 16:9 image that grows into place as it scrolls up the screen, with
// no pinning. Its block always takes the full-size height, so nothing around it
// moves. From md up the image starts scaled down to a resting box (set in from the
// left, about half the content column) and grows to full width by the time its
// centre reaches the middle of the screen. It only ever grows: scrolling back up
// leaves it full size. Scaling down from full size keeps it sharp. Small screens and
// reduced-motion users get the full-width image with no effect.
export const ScaleToFill = ({ media }: { media: ReactNode }) => {
  const blockRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const block = blockRef.current;
    const mediaEl = mediaRef.current;
    if (!block || !mediaEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let current: number | null = null; // smoothed grow amount, 0 to 1
    let reached = 0; // furthest the image has grown: it never shrinks back

    const update = () => {
      frame = 0;

      // Small screens: no effect. Clear anything set while the window was wider.
      if (!window.matchMedia(EFFECT_FROM).matches) {
        mediaEl.style.transform = "";
        mediaEl.style.opacity = "";
        current = null;
        return;
      }

      const vh = window.innerHeight;
      const rect = block.getBoundingClientRect();
      // 0 as the block's top enters the bottom of the screen, 1 when its centre
      // reaches the middle of the screen
      const progress = clamp01((vh - rect.top) / (vh / 2 + rect.height / 2));
      reached = Math.max(reached, easeInOut(progress));
      // Jump straight there on first paint and on resize; glide while scrolling
      current =
        current === null ? reached : current + (reached - current) * SMOOTHING;
      if (Math.abs(reached - current) < 0.0005) current = reached;
      else schedule();
      const grow = current;

      // The image is laid out at full size, filling the block; work out the
      // resting box from the content column (the block's parent)
      const column = block.parentElement!.getBoundingClientRect();
      const fullWidth = mediaEl.offsetWidth;
      const fullHeight = mediaEl.offsetHeight;
      if (!fullWidth || !fullHeight) return;
      const restScale = (column.width * REST_WIDTH) / fullWidth;
      const restX = column.left + column.width * REST_LEFT - rect.left;
      const restY = (fullHeight * (1 - restScale)) / 2;

      const scale = restScale + (1 - restScale) * grow;
      mediaEl.style.transform = `translate(${restX * (1 - grow)}px, ${restY * (1 - grow)}px) scale(${scale})`;
      mediaEl.style.opacity = "1";
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onResize = () => {
      current = null;
      schedule();
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    // Full width of the screen, out through the page margin; html clips the sides
    <div ref={blockRef} className="relative ml-[calc(50%-50vw)] w-screen">
      {/* From md up, hidden until the script has placed it at its resting size, so
          it doesn't flash at full size first (shown as is with reduced motion) */}
      <div
        ref={mediaRef}
        className="origin-top-left md:opacity-0 md:motion-reduce:opacity-100"
      >
        {media}
      </div>
    </div>
  );
};
