"use client";

import { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { SearchInput } from "../Search/SearchInput";
import { useSearchQuery } from "../Search/provider";
import { SiteLogo } from "../SiteLogo";

export const NavMenuDesktop = ({
  showSearch,
  children,
}: {
  showSearch: boolean;
  children: ReactNode;
}) => {
  const { isActive } = useSearchQuery();
  return (
    <nav className="relative hidden w-full items-center justify-between md:flex">
      {/* Search is the last item in the same row, so justify-between spaces it
          evenly with the page links. While searching, the search input spans the
          whole nav (it positions itself against <nav>) and the links fade out over
          the same 300ms as the field expands, then fade back in as it closes. They
          stay in the layout so nothing jumps; once faded they are also invisible,
          which takes them out of the tab order and stops them catching clicks. */}
      <ol
        className={cn(
          "flex w-full items-center justify-between pl-8 text-nav lg:pl-16",
          "[&>li]:transition-[opacity,visibility,transform] [&>li]:duration-300 [&>li]:ease-in-out",
          isActive && "[&>li:not([data-search])]:invisible [&>li:not([data-search])]:opacity-0",
          // With search, it sits flush at the right edge as before; without, keep the
          // right padding for the last link.
          !showSearch && "pr-8 lg:pr-16",
        )}
      >
        {children}
        {showSearch ? (
          <li data-search>
            <SearchInput />
          </li>
        ) : null}
      </ol>
    </nav>
  );
};
