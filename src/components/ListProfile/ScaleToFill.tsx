"use client";

import { ReactNode, useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

// Each frame the image closes this fraction of the gap to where the scroll position
// says it should be, so it glides rather than jumping with each wheel tick
const SMOOTHING = 0.2;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
// Starts gently but arrives at full screen still moving, so the hand-off to normal
// scrolling doesn't feel like it catches
const easeIn = (t: number) => 1 - Math.cos((t * Math.PI) / 2);

// Grows the `media` box from where it sits until it covers the whole viewport, while
// the `caption` fades out: it starts as it scrolls into view, finishes during a short
// pin, then scrolls away full screen. It only ever grows: scrolling back up leaves it
// full screen, and once fully grown the pin is removed. Transform only, so nothing
// is laid out again while scrolling. Reduced-motion users get the static layout.
export const ScaleToFill = ({
  media,
  caption,
  className,
}: {
  media: ReactNode;
  caption: ReactNode;
  className?: string;
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const frameEl = frameRef.current;
    const mediaEl = mediaRef.current;
    if (!track || !frameEl || !mediaEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let current: number | null = null; // smoothed grow amount, 0 to 1
    let reached = 0; // furthest the image has grown: it never shrinks back
    let done = false; // fully grown, pin removed, no longer follows the scroll

    const update = () => {
      frame = 0;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const trackRect = track.getBoundingClientRect();
      // Growth runs from the track entering the bottom of the screen to the end of
      // the pin, so most of it happens while the page is still moving and the pin
      // itself is short
      const progress = clamp01((vh - trackRect.top) / trackRect.height);
      reached = done ? 1 : Math.max(reached, easeIn(progress));
      const target = reached;
      // Jump straight there on first paint and on resize; glide while scrolling
      current =
        current === null ? target : current + (target - current) * SMOOTHING;
      if (Math.abs(target - current) < 0.0005) current = target;
      else schedule();
      const grow = current;

      if (grow === 1 && !done) finish();

      // Untransformed box of the media in the viewport while pinned: the sticky
      // frame (its offsetParent) then sits at the top. Using the pinned position
      // throughout lets the grown image scroll away with the page once unpinned.
      const w = mediaEl.offsetWidth;
      const h = mediaEl.offsetHeight;
      if (!w || !h) return;
      const left = frameEl.getBoundingClientRect().left + mediaEl.offsetLeft;
      const top = mediaEl.offsetTop;

      const scale = Math.max(vw / w, vh / h);
      const dx = vw / 2 - (left + w / 2);
      const dy = vh / 2 - (top + h / 2);

      // 2D transform and no will-change: the browser then redraws the image at its
      // current size instead of stretching a bitmap of the small one
      mediaEl.style.transform = `translate(${dx * grow}px, ${dy * grow}px) scale(${1 + (scale - 1) * grow})`;
      if (captionRef.current) {
        captionRef.current.style.opacity = String(1 - clamp01(grow * 2));
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Once fully grown it stays full screen, so the pinned stretch would only leave
    // a gap above the text when scrolling back up: drop it to one screen, scrolling
    // by the same amount so nothing on screen moves, and stop following the scroll.
    const finish = () => {
      done = true;
      window.removeEventListener("scroll", schedule);
      const before = frameEl.getBoundingClientRect().top;
      track.style.height = "100vh";
      const after = frameEl.getBoundingClientRect().top;
      if (after !== before) window.scrollBy(0, after - before);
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
    // The track's height beyond one screen is how long the artist stays pinned; the sticky frame is one
    // screen tall and clips the grown image top and bottom (html clips the sides)
    <div ref={trackRef} className="relative h-[160vh] motion-reduce:h-auto">
      <div
        ref={frameRef}
        className="sticky top-0 flex h-screen flex-col justify-center [overflow-y:clip] motion-reduce:static motion-reduce:h-auto"
      >
        <div className={cn("flex flex-col gap-3", className)}>
          <div ref={mediaRef} className="relative z-10 origin-center">
            {media}
          </div>
          <div ref={captionRef}>{caption}</div>
        </div>
      </div>
    </div>
  );
};
