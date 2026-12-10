"use client";

import { ReactNode } from "react";

import { Link } from "@/lib/i18n";

import { useSearchQuery } from "../Search/provider";

// Link to the homepage that also closes search, so the site title works as a way
// out of search even when you're already on the homepage.
export const HomeLink = ({ children }: { children: ReactNode }) => {
  const { reset } = useSearchQuery();
  return (
    <Link href="/" onClick={reset}>
      {children}
    </Link>
  );
};
