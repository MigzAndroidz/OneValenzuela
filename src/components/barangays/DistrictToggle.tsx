"use client";

import type { District } from "@/data/barangays";
import { DISTRICT_COUNTS } from "@/data/stats";
import { useLang } from "@/lib/i18n/LanguageProvider";

type Props = {
  value: District;
  onChange: (d: District) => void;
  format?: "paren" | "dot";
  className?: string;
};

export function DistrictToggle({ value, onChange, format = "paren", className = "" }: Props) {
  const { t } = useLang();
  return (
    <div role="group" aria-label={t("district")} className={`inline-flex shrink-0 rounded-lg bg-slate-100 p-0.5 text-xs font-bold ${className}`}>
      {([1, 2] as const).map((d) => {
        const active = value === d;
        const label = t(d === 1 ? "district1" : "district2");
        return (
          <button
            key={d}
            type="button"
            aria-pressed={active}
            data-district={d}
            onClick={() => onChange(d)}
            className={`rounded-md px-2.5 py-1.5 whitespace-nowrap transition ${active ? "bg-vz-blue-900 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
          >
            {format === "paren" ? `${label} (${DISTRICT_COUNTS[d]})` : `${label} · ${DISTRICT_COUNTS[d]}`}
          </button>
        );
      })}
    </div>
  );
}
