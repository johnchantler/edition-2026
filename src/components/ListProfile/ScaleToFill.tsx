"use client";

import { ReactNode, useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

// Each frame the image closes this fraction of the gap to where the scroll position
// says it should be, so it glides rather than jumping with each wheel tick
const SMOOTHING = 0.2;

// Grown, the image spans the screen width but is at most this share of the screen
// height: taller images are trimmed top and bottom
const MAX_HEIGHT = 0.5;

// The effect runs from the md breakpoint up; below it the layout is static
const EFFECT_FROM = "(min-width: 768px)";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
// Starts gently but arrives at full size still moving, so the hand-off to normal
// scrolling doesn't feel like it catches
const easeIn = (t: number) => 1 - Math.cos((t * Math.PI) / 2);

// Grows the `media` box from where it sits until it spans the screen width, at most
// half the screen tall (trimmed top and bottom) and resting on the bottom edge,
// while the optional `caption` fades out.
// It starts as it scrolls into view, finishes during a short pin, then scrolls away.
// It only ever grows: scrolling back up leaves it grown, and once fully grown the
// pin is removed. Transform only, so nothing is laid out again while scrolling.
// Small screens and reduced-motion users get the static layout.
export const ScaleToFill = ({
  media,
  caption,
  className,
}: {
  media: ReactNode;
  caption?: ReactNode;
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

      // Small screens: no effect. Clear anything set while the window was wider.
      if (!window.matchMedia(EFFECT_FROM).matches) {
        mediaEl.style.transform = "";
        mediaEl.style.clipPath = "";
        if (captionRef.current) captionRef.current.style.opacity = "";
        track.style.height = "";
        current = null;
        return;
      }
      if (done) track.style.height = "100vh";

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

      // Final size: the screen width, or tall enough for the height cap if that's
      // bigger; anything past the cap is clipped off
      const maxHeight = vh * MAX_HEIGHT;
      const scale = Math.max(vw / w, maxHeight / h);
      const dx = vw / 2 - (left + w / 2);
      // Grown, it sits on the bottom edge of the screen, so once unpinned the text
      // that follows comes straight after it
      const finalHeight = Math.min(h * scale, maxHeight);
      const dy = vh - finalHeight / 2 - (top + h / 2);
      const currentScale = 1 + (scale - 1) * grow;

      // On screen, the visible height eases from the image's own height to the cap;
      // the clip is in the image's unscaled units, so divide by the current scale
      const visible = Math.min(h * currentScale, h + (maxHeight - h) * grow);
      const inset = Math.max(0, (h - visible / currentScale) / 2);

      // 2D transform and no will-change: the browser then redraws the image at its
      // current size instead of stretching a bitmap of the small one
      mediaEl.style.transform = `translate(${dx * grow}px, ${dy * grow}px) scale(${currentScale})`;
      mediaEl.style.clipPath = inset ? `inset(${inset}px 0)` : "";
      if (captionRef.current) {
        captionRef.current.style.opacity = String(1 - clamp01(grow * 2));
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Once fully grown it stays that size, so the pinned stretch would only leave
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
    <div
      ref={trackRef}
      className="relative md:h-[160vh] md:motion-reduce:h-auto"
    >
      <div
        ref={frameRef}
        className="flex flex-col md:sticky md:top-0 md:h-screen md:justify-center md:[overflow-y:clip] md:motion-reduce:static md:motion-reduce:h-auto"
      >
        <div className={cn("flex flex-col gap-3", className)}>
          <div ref={mediaRef} className="relative z-10 origin-center">
            {media}
          </div>
          {caption ? <div ref={captionRef}>{caption}</div> : null}
        </div>
      </div>
    </div>
  );
};
