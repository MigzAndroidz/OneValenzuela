"use client";

import { Search } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { SearchResults } from "./SearchResults";
import { useSearch } from "./useSearch";

type Props = {
  variant?: "hero" | "compact";
  className?: string;
};

/** Standard inline search with a live dropdown of services, barangays, hotlines and landmarks. */
export function InlineSearch({ variant = "hero", className = "" }: Props) {
  const { t } = useLang();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const { query, setQuery, results, active, setActive, go, onKeyDown } = useSearch(variant === "hero" ? 8 : 7);
  const hero = variant === "hero";

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const close = () => setOpen(false);
  const expanded = open && query.trim().length > 0 && results.length > 0;

  return (
    <div ref={wrapRef} className={`relative w-full ${hero ? "mx-auto max-w-2xl" : ""} ${className}`}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (results.length) go(results[active], close);
          else {
            setOpen(true);
            inputRef.current?.focus();
          }
        }}
        className={
          hero
            ? "flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 pl-4 shadow-[0_18px_40px_-24px_rgba(15,29,64,0.45)] focus-within:border-blue-300 focus-within:ring-4 focus-within:ring-blue-100"
            : "flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-1.5 transition focus-within:border-blue-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100 hover:border-blue-200"
        }
      >
        <Search className={`shrink-0 text-vz-blue ${hero ? "size-5" : "size-4"}`} aria-hidden />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={expanded}
          aria-controls={listId}
          aria-activedescendant={expanded ? `${listId}-${active}` : undefined}
          aria-autocomplete="list"
          aria-label={t("searchLabel")}
          data-testid={hero ? "hero-search" : "header-search"}
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              return;
            }
            onKeyDown(e, close);
          }}
          placeholder={t(hero ? "searchPlaceholder" : "searchShort")}
          className={`min-w-0 flex-1 bg-transparent text-slate-900 outline-none placeholder:text-slate-500 ${hero ? "py-2 text-[15px]" : "py-1 text-sm"}`}
        />
        {hero ? (
          <button type="submit" className="rounded-xl bg-vz-blue px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800 sm:px-6">
            {t("searchButton")}
          </button>
        ) : (
          <button type="submit" className="sr-only">
            {t("searchButton")}
          </button>
        )}
      </form>

      {open ? (
        <div
          data-testid="search-dropdown"
          className={`absolute top-full z-30 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-2xl ${
            hero ? "inset-x-0" : "right-0 left-0 md:left-auto md:w-[min(440px,calc(100vw-2rem))]"
          }`}
        >
          <SearchResults
            id={listId}
            results={results}
            active={active}
            onHover={setActive}
            onSelect={close}
            query={query}
            onPick={(q) => {
              setQuery(q);
              inputRef.current?.focus();
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
