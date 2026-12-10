import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import { Input } from "../ui/Input";
import { useSearchQuery } from "./provider";

export const SearchInput = ({ className }: { className?: string }) => {
  const { query, setQuery, reset, isActive, setActive } = useSearchQuery();

  const t = useTranslations("menu");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isActive) {
      inputRef.current?.focus();
    } else {
      inputRef.current?.blur();
    }
  }, [isActive]);

  const label = t("search");

  // The search slot always keeps its place and width in the nav row, so the links
  // around it never re-space: "search" and the close cross are stacked in the same
  // grid cell and swap visibility. The field opens to the left of the slot: a layer
  // spanning the whole <nav> (the nearest positioned ancestor) holds the field plus
  // an invisible copy of the label that reserves the slot's width at the right.
  return (
    <div className={cn("grid items-center justify-items-end", className)}>
      <button
        type="button"
        className={cn(
          "col-start-1 row-start-1 lowercase transition-[opacity,visibility,transform] duration-300 hover:translate-y-0.5 hover:opacity-80",
          isActive && "invisible opacity-0",
        )}
        onClick={() => setActive(true)}
      >
        {label}
      </button>
      <button
        type="button"
        aria-label={t("close_search")}
        className={cn(
          "col-start-1 row-start-1 transition-[opacity,visibility,transform] duration-300 hover:translate-y-0.5 hover:opacity-80",
          !isActive && "invisible opacity-0",
        )}
        onClick={reset}
      >
        <X className="size-[1em]" />
      </button>
      <div className="pointer-events-none absolute left-0 top-1/2 flex w-full -translate-y-1/2 items-center justify-end">
        <div
          className={cn(
            // Clip only sideways (for the width animation): overflow-hidden would
            // also cut off the top and bottom of the input's large text.
            "overflow-x-clip transition-[width,margin] duration-300 ease-in-out",
            isActive ? "pointer-events-auto mr-8 w-full" : "mr-0 w-0",
          )}
        >
          <label className="sr-only" htmlFor="nav-search">
            {label}
          </label>
          <Input
            id="nav-search"
            // The site's line height is tighter than its large type, and an input clips
            // to its own box, so give it a looser line height (and the full width of
            // the field) to keep descenders and long queries from being cut off.
            // caret-shape: block gives a thick block cursor where supported
            // (Chromium); other browsers keep their normal thin cursor.
            className="w-full bg-transparent py-[0.15em] leading-[1.5] [caret-shape:block]"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            ref={inputRef}
            tabIndex={isActive ? undefined : -1}
          />
        </div>
        <span aria-hidden className="invisible lowercase">
          {label}
        </span>
      </div>
    </div>
  );
};
