"use client";

import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { searchIndex, type SearchItem } from "@/lib/search";

export function useSearch(limit = 8) {
  const { lang } = useLang();
  const router = useRouter();
  const [query, setQueryState] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(() => searchIndex(query, lang, limit), [query, lang, limit]);

  const setQuery = useCallback((q: string) => {
    setQueryState(q);
    setActive(0);
  }, []);

  const go = useCallback(
    (item: SearchItem | undefined, after?: () => void) => {
      if (!item) return;
      after?.();
      router.push(item.href);
    },
    [router],
  );

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent, after?: () => void) => {
      if (!results.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((i) => (i + 1) % results.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((i) => (i - 1 + results.length) % results.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        go(results[active], after);
      }
    },
    [results, active, go],
  );

  return { query, setQuery, results, active, setActive, go, onKeyDown };
}
