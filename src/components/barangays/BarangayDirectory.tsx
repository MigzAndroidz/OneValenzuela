"use client";

import { ExternalLink, MapPin, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { BARANGAYS, OFFICIAL_BARANGAYS_URL, type District } from "@/data/barangays";
import { DISTRICT_COUNTS } from "@/data/stats";
import { useLang } from "@/lib/i18n/LanguageProvider";

export function BarangayDirectory() {
  const { t, l } = useLang();
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState<District | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BARANGAYS.filter((b) => {
      if (district !== "all" && b.district !== district) return false;
      if (!q) return true;
      return [b.name, ...(b.aka ?? []), b.psgc, b.note?.en ?? "", b.note?.fil ?? ""].some((s) => s.toLowerCase().includes(q));
    });
  }, [query, district]);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 focus-within:border-blue-300 focus-within:ring-4 focus-within:ring-blue-100">
          <Search className="size-4 text-vz-blue" aria-hidden />
          <span className="sr-only">{t("searchBarangays")}</span>
          <input
            type="search"
            value={query}
            data-testid="barangay-search"
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchBarangays")}
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
          />
        </label>
        <div role="group" aria-label={t("district")} className="inline-flex shrink-0 rounded-xl bg-slate-100 p-1 text-xs font-bold">
          {(["all", 1, 2] as const).map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={district === d}
              data-district-filter={d}
              onClick={() => setDistrict(d)}
              className={`rounded-lg px-3 py-2 whitespace-nowrap transition ${district === d ? "bg-vz-blue-900 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
            >
              {d === "all" ? t("bothDistricts") : `${t(d === 1 ? "district1" : "district2")} (${DISTRICT_COUNTS[d]})`}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-4 text-sm text-slate-600" aria-live="polite" data-testid="barangay-count">
        {t("barangaysResult", { n: filtered.length })}
      </p>

      {([1, 2] as const).map((d) => {
        const list = filtered.filter((b) => b.district === d);
        if (!list.length) return null;
        return (
          <section key={d} aria-labelledby={`district-${d}`} className="mb-8">
            <h2 id={`district-${d}`} className="font-display mb-3 flex items-center gap-2 text-lg font-bold text-slate-900">
              <span className={`size-2.5 rounded-full ${d === 1 ? "bg-vz-blue" : "bg-vz-red"}`} aria-hidden />
              {t(d === 1 ? "district1" : "district2")}
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">{DISTRICT_COUNTS[d]}</span>
            </h2>
            <ul data-testid={`district-${d}-list`} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((b) => (
                <li key={b.slug} id={b.slug} className="ov-target-flash rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex items-start gap-3">
                    <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${d === 1 ? "bg-blue-50 text-vz-blue" : "bg-red-50 text-red-600"}`}>
                      <MapPin className="size-4" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display font-bold text-slate-900">{b.name}</h3>
                      <p className="text-xs text-slate-600">
                        {t(d === 1 ? "district1" : "district2")} · {t("psgcCode")} <span className="font-mono tabular-nums">{b.psgc}</span>
                      </p>
                      {b.note ? <p className="mt-1.5 text-xs font-medium text-slate-700">{l(b.note)}</p> : null}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <a href={OFFICIAL_BARANGAYS_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold text-vz-blue hover:underline">
        {t("officialList")}: valenzuela.gov.ph/barangays <ExternalLink className="size-3.5" aria-hidden />
      </a>
    </div>
  );
}
