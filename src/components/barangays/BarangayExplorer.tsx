"use client";

import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BARANGAYS, type District } from "@/data/barangays";
import { DISTRICT_COUNTS } from "@/data/stats";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { DistrictToggle } from "./DistrictToggle";

/** Workspace card: six barangays per district, with landmark hints first. */
export function BarangayExplorer() {
  const { t, l } = useLang();
  const [district, setDistrict] = useState<District>(1);
  const shown = BARANGAYS.filter((b) => b.district === district)
    .slice()
    .sort((a, b) => Number(Boolean(b.note)) - Number(Boolean(a.note)))
    .slice(0, 6);

  return (
    <section aria-labelledby="explorer-title" className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="explorer-title" className="font-display text-lg font-bold text-slate-900">
          {t("barangaysExplorer")}
        </h2>
        <DistrictToggle value={district} onChange={setDistrict} format="dot" />
      </div>

      <ul data-testid="explorer-grid" className="mt-4 grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3">
        {shown.map((b, i) => (
          <li key={b.slug}>
            <Link
              href={`/barangays#${b.slug}`}
              className={`group relative flex h-full min-h-24 flex-col justify-end rounded-2xl border p-3.5 transition hover:-translate-y-0.5 hover:shadow-md ${
                i === 0 ? "border-blue-200 bg-blue-50/70" : "border-slate-200 bg-slate-50/70 hover:bg-white"
              }`}
            >
              <MapPin className="absolute top-3 right-3 size-3.5 text-slate-400 group-hover:text-vz-blue" aria-hidden />
              <span className="font-display text-sm font-bold text-slate-900">{b.name}</span>
              <span className="mt-0.5 line-clamp-2 text-xs text-slate-600">{b.note ? l(b.note) : t(b.district === 1 ? "district1" : "district2")}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-slate-600">
          {t("showingOf", { shown: shown.length, total: DISTRICT_COUNTS[district], district: t(district === 1 ? "district1" : "district2") })}
        </span>
        <Link href="/barangays" className="inline-flex items-center gap-1 font-bold text-vz-blue hover:underline">
          {t("browseAll")} <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
