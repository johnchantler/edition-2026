"use client";

import { ReactNode, useEffect, useRef } from "react";

// Fades its children out as the page scrolls down, reaching fully transparent after
// half a viewport height of scrolling. Opacity is written straight to the element
// (no re-render) once per frame.
export const FadeOnScroll = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!ref.current) return;
      const opacity = Math.max(0, 1 - window.scrollY / (window.innerHeight / 2));
      ref.current.style.opacity = String(opacity);
      ref.current.style.visibility = opacity === 0 ? "hidden" : "";
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
