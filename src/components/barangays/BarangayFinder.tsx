"use client";

import { ChevronDown, MapPin, Search } from "lucide-react";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { BARANGAYS, type District } from "@/data/barangays";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { DistrictToggle } from "./DistrictToggle";

/** Landing-page finder: district toggle + type-to-filter picker linking into /barangays. */
export function BarangayFinder() {
  const { t } = useLang();
  const [district, setDistrict] = useState<District>(1);
  const [query, setQuery] = useState("");
  const inputId = useId();
  const listId = useId();

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BARANGAYS.filter((b) => b.district === district);
    return BARANGAYS.filter((b) => [b.name, ...(b.aka ?? [])].some((n) => n.toLowerCase().includes(q)));
  }, [district, query]);

  return (
    <section aria-labelledby={`${inputId}-title`} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id={`${inputId}-title`} className="font-display text-lg font-bold text-slate-900">
            {t("barangayFinder")}
          </h2>
          <p className="text-xs text-slate-600">{t("barangayFinderSub")}</p>
        </div>
        <DistrictToggle
          value={district}
          onChange={(d) => {
            setDistrict(d);
            setQuery("");
          }}
        />
      </div>

      <label htmlFor={inputId} className="sr-only">
        {t("filterBarangays")}
      </label>
      <div className="mt-4 flex items-center gap-2 rounded-xl border-2 border-blue-500/70 bg-white px-3 py-2 focus-within:border-vz-blue focus-within:ring-4 focus-within:ring-blue-100">
        <Search className="size-4 text-slate-500" aria-hidden />
        <input
          id={inputId}
          type="text"
          autoComplete="off"
          aria-controls={listId}
          data-testid="barangay-finder-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("selectBarangay")}
          className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-600"
        />
        <ChevronDown className="size-4 text-slate-500" aria-hidden />
      </div>

      <ul id={listId} aria-live="polite" data-testid="barangay-finder-list" className="mt-2 max-h-[156px] overflow-y-auto rounded-xl border border-slate-100 bg-slate-50/60 py-1">
        {list.length === 0 ? <li className="px-3 py-2 text-sm text-slate-600">{t("noBarangay")}</li> : null}
        {list.map((b) => (
          <li key={b.slug}>
            <Link href={`/barangays#${b.slug}`} className="flex items-center gap-2 px-3 py-1.5 text-sm hover:bg-blue-50">
              <MapPin className="size-3.5 shrink-0 text-vz-blue" aria-hidden />
              <span className="flex-1 truncate font-medium text-slate-800">{b.name}</span>
              <span className="text-[11px] font-semibold text-slate-500">{t(b.district === 1 ? "district1" : "district2")}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
