"use client";

import { useLang } from "@/lib/i18n/LanguageProvider";
import type { Lang } from "@/lib/i18n/types";

const OPTIONS: { id: Lang; label: string; full: string }[] = [
  { id: "en", label: "EN", full: "English" },
  { id: "fil", label: "FIL", full: "Filipino" },
];

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t("language")} className={`inline-flex rounded-full border border-slate-200 bg-white p-0.5 text-xs font-bold ${className}`}>
      {OPTIONS.map((o) => {
        const active = lang === o.id;
        return (
          <button
            key={o.id}
            type="button"
            lang={o.id}
            aria-pressed={active}
            aria-label={o.full}
            data-lang-option={o.id}
            onClick={() => setLang(o.id)}
            className={`min-w-10 rounded-full px-3 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vz-blue ${
              active ? "bg-vz-blue-900 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
