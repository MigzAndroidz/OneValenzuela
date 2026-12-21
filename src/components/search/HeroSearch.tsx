"use client";

import { Search } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { useSearchPalette } from "./SearchProvider";
import { SearchResults } from "./SearchResults";
import { useSearch } from "./useSearch";

export function HeroSearch() {
  const { t } = useLang();
  const { registerInline } = useSearchPalette();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const { query, setQuery, results, active, setActive, go, onKeyDown } = useSearch(8);

  const focus = useCallback(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
    setOpen(true);
  }, []);

  useEffect(() => registerInline(focus), [registerInline, focus]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={wrapRef} className="relative mx-auto w-full max-w-2xl">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (results.length) go(results[active], close);
          else focus();
        }}
        className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 pl-4 shadow-[0_18px_40px_-24px_rgba(15,29,64,0.45)] ring-1 ring-slate-900/[0.02] focus-within:border-blue-300 focus-within:ring-4 focus-within:ring-blue-100"
      >
        <Search className="size-5 shrink-0 text-vz-blue" aria-hidden />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={open && query.trim().length > 0 && results.length > 0}
          aria-controls={listId}
          aria-activedescendant={open && results.length ? `${listId}-${active}` : undefined}
          aria-autocomplete="list"
          aria-label={t("searchLabel")}
          data-testid="hero-search"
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
          placeholder={t("searchPlaceholder")}
          className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-slate-900 outline-none placeholder:text-slate-500"
        />
        <kbd className="ov-kbd hidden sm:inline-flex" aria-hidden>
          ⌘ K
        </kbd>
        <button
          type="submit"
          className="rounded-xl bg-vz-blue px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800 sm:px-6"
        >
          {t("searchButton")}
        </button>
      </form>

      {open ? (
        <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-2xl">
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
