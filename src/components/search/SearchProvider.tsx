"use client";

import { Search } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { SearchResults } from "./SearchResults";
import { useSearch } from "./useSearch";

type Ctx = {
  openPalette: () => void;
  /** An inline search (the landing hero) can claim ⌘K while it is mounted. */
  registerInline: (focus: () => void) => () => void;
};

const SearchContext = createContext<Ctx | null>(null);

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const inlineRef = useRef<(() => void) | null>(null);

  const openPalette = useCallback(() => setOpen(true), []);
  const registerInline = useCallback((focus: () => void) => {
    inlineRef.current = focus;
    return () => {
      if (inlineRef.current === focus) inlineRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (inlineRef.current) inlineRef.current();
        else setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(() => ({ openPalette, registerInline }), [openPalette, registerInline]);

  return (
    <SearchContext.Provider value={value}>
      {children}
      <SearchPalette open={open} onClose={() => setOpen(false)} />
    </SearchContext.Provider>
  );
}

export function useSearchPalette() {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error("useSearchPalette must be used inside <SearchProvider>");
  return ctx;
}

function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLang();
  const titleId = useId();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const { query, setQuery, results, active, setActive, onKeyDown } = useSearch(10);

  const close = useCallback(() => {
    onClose();
    setQuery("");
  }, [onClose, setQuery]);

  useEffect(() => {
    if (open) requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  return (
    <Modal open={open} onClose={close} labelledBy={titleId} closeLabel={t("close")} position="top" className="max-w-xl">
      <h2 id={titleId} className="sr-only">
        {t("searchLabel")}
      </h2>
      <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 pr-14">
        <Search className="size-5 shrink-0 text-vz-blue" aria-hidden />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls={listId}
          aria-activedescendant={results.length ? `${listId}-${active}` : undefined}
          aria-autocomplete="list"
          aria-label={t("searchLabel")}
          data-testid="palette-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => onKeyDown(e, close)}
          placeholder={t("searchPlaceholder")}
          className="w-full bg-transparent py-1.5 text-base text-slate-900 outline-none placeholder:text-slate-500"
        />
      </div>
      <SearchResults id={listId} results={results} active={active} onHover={setActive} onSelect={close} query={query} onPick={setQuery} />
      <div className="hidden items-center gap-4 border-t border-slate-100 px-4 py-2.5 text-[11px] text-slate-500 sm:flex">
        <span>
          <kbd className="ov-kbd">↑</kbd> <kbd className="ov-kbd">↓</kbd> {t("searchNavigate")}
        </span>
        <span>
          <kbd className="ov-kbd">↵</kbd> {t("searchOpen")}
        </span>
        <span>
          <kbd className="ov-kbd">Esc</kbd> {t("searchClose")}
        </span>
      </div>
    </Modal>
  );
}

export function SearchTrigger({ className = "" }: { className?: string }) {
  const { openPalette } = useSearchPalette();
  const { t } = useLang();
  return (
    <button
      type="button"
      onClick={openPalette}
      aria-haspopup="dialog"
      data-testid="search-trigger"
      className={`group flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-left text-sm text-slate-500 transition hover:border-blue-300 hover:bg-white ${className}`}
    >
      <Search className="size-4 shrink-0 text-vz-blue" aria-hidden />
      <span className="min-w-0 flex-1 truncate">{t("searchShort")}</span>
      <kbd className="ov-kbd hidden sm:inline-flex">⌘ K</kbd>
    </button>
  );
}
