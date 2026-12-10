"use client";

import { CSSProperties, useEffect, useState } from "react";

import { SWEEP_EVENT, SWEEP_STEP_MS } from "./backgroundSweep";

// Full-bleed homepage background: ten concentric squares stepping evenly from the
// purple (#C730F1) at the edge to the page background (#989282) at the centre.
// The bands stretch to the viewport (preserveAspectRatio="none") so they stay
// rectangles framing the screen; the whole thing is fixed so it stays put on scroll.
//
// Scrolling down moves every band outwards one ring at a time (the outer purple drops
// off the edge, the centre colour fills in behind) until, after one viewport height
// of scrolling, every band is the page background. A SweepLink click plays the same
// movement on a timer before navigating, and the page load plays it in reverse.
const BAND_COLORS = [
  "#C730F1",
  "#C23BE5",
  "#BD46D8",
  "#B751CC",
  "#B25CC0",
  "#AD66B3",
  "#A871A7",
  "#A27C9B",
  "#9D878E",
  "#989282",
];

const STEPS = BAND_COLORS.length - 1; // bands that can still change colour

// Each step fades over this long; longer than a timed step, so consecutive steps
// overlap and the bands flow rather than tick.
const FADE_MS = 2 * SWEEP_STEP_MS;

// Each band breathes between 99% and 100% brightness (see .home-band in globals.css).
// The innermost band takes 5s to go one way; each band further out takes 50ms longer,
// so they start together and slowly drift out of phase.
const breathDuration = (i: number) => `${5000 + (STEPS - i) * 50}ms`;

const BAND = 10; // each coloured band is 10 units deep; the centre square is 28 units
const SIZE = 2 * (BAND_COLORS.length - 1) * BAND + 28;

export const HomeBackground = () => {
  // How many rings every band has moved outwards. Starts fully swept (plain page
  // background) so the server render and first paint match the start of the intro.
  const [step, setStep] = useState(STEPS);

  useEffect(() => {
    let current = STEPS;
    let frame = 0;
    let timer = 0; // interval id while a timed animation (intro or sweep) is playing
    let mode: "intro" | "scroll" | "sweep" = "intro";

    const show = (next: number) => {
      current = next;
      setStep(next);
    };
    const scrollStep = () =>
      Math.floor(Math.min(1, window.scrollY / window.innerHeight) * STEPS);
    const stopTimer = () => {
      window.clearInterval(timer);
      timer = 0;
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (mode === "scroll") show(scrollStep());
      });
    };

    // Intro: the reverse of the sweep, moving the bands back inwards one ring per
    // tick until they reach wherever the scroll position puts them.
    const playIntro = () => {
      timer = window.setInterval(() => {
        if (current > scrollStep()) {
          show(current - 1);
        } else {
          stopTimer();
          mode = "scroll";
          show(scrollStep());
        }
      }, SWEEP_STEP_MS);
    };

    // Sweep (SweepLink click): carry on outwards from wherever the bands are, one
    // ring per tick; it owns the bands until the page navigates away.
    const onSweep = () => {
      if (mode === "sweep") return;
      stopTimer();
      mode = "sweep";
      timer = window.setInterval(() => {
        if (current < STEPS) show(current + 1);
        else stopTimer();
      }, SWEEP_STEP_MS);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      mode = "scroll";
      show(scrollStep());
    } else {
      playIntro();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener(SWEEP_EVENT, onSweep);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener(SWEEP_EVENT, onSweep);
      if (frame) cancelAnimationFrame(frame);
      stopTimer();
    };
  }, []);

  return (
    <svg
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
    >
      {BAND_COLORS.map((_, i) => (
        <rect
          key={i}
          x={i * BAND}
          y={i * BAND}
          width={SIZE - 2 * i * BAND}
          height={SIZE - 2 * i * BAND}
          // Each step shifts every colour one ring outwards; the outermost colour drops
          // off the edge and the centre colour fills in behind.
          // The colour goes in as --band-color; .home-band (globals.css) turns it into
          // the fill, with the slow brightness breathing applied, and the transition
          // fades each step.
          style={
            {
              "--band-color": BAND_COLORS[Math.min(i + step, STEPS)],
              "--band-duration": breathDuration(i),
              transitionDuration: `${FADE_MS}ms`,
            } as CSSProperties
          }
          className="home-band transition-[fill] ease-linear motion-reduce:transition-none"
        />
      ))}
    </svg>
  );
};
