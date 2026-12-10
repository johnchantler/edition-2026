"use client";

import { MouseEvent, ReactNode } from "react";

import { Link, useRouter } from "@/lib/i18n";

import { SWEEP_DURATION_MS, SWEEP_EVENT } from "./backgroundSweep";

// A link that plays the homepage background's outward sweep before navigating.
// Modified clicks (new tab/window) and reduced-motion users navigate straight away.
export const SweepLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => {
  const router = useRouter();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    e.preventDefault();
    window.dispatchEvent(new Event(SWEEP_EVENT));
    window.setTimeout(() => router.push(href), SWEEP_DURATION_MS);
  };

  return (
    <Link href={href} onClick={onClick}>
      {children}
    </Link>
  );
};
