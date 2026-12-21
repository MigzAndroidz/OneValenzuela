"use client";

import { Check, ExternalLink, Phone, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { CATEGORY_ICONS, TONES } from "@/components/ui/icons";
import { SERVICE_CATEGORIES, SERVICE_GUIDES, type ServiceCategoryId } from "@/data/services";
import { useLang } from "@/lib/i18n/LanguageProvider";

export function ServiceDirectory() {
  const { t, l, lang } = useLang();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ServiceCategoryId | "all">("all");

  const guides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICE_GUIDES.filter((g) => {
      if (category !== "all" && g.category !== category) return false;
      if (!q) return true;
      const hay = [g.title.en, g.title.fil, g.summary[lang], ...g.keywords].join(" ").toLowerCase();
      return q.split(/\s+/).every((w) => hay.includes(w));
    });
  }, [query, category, lang]);

  return (
    <div>
      <div className="z-10 -mx-4 mb-6 md:sticky md:top-16 border-b border-slate-200/70 bg-white/90 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 focus-within:border-blue-300 focus-within:ring-4 focus-within:ring-blue-100">
            <Search className="size-4 text-vz-blue" aria-hidden />
            <span className="sr-only">{t("filterServices")}</span>
            <input
              type="search"
              value={query}
              data-testid="services-filter"
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("filterServices")}
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
            />
          </label>
          <div role="group" aria-label={t("servicesTitle")} className="flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none]">
            {(["all", ...SERVICE_CATEGORIES.map((c) => c.id)] as const).map((id) => {
              const active = category === id;
              const label = id === "all" ? t("filterAll") : l(SERVICE_CATEGORIES.find((c) => c.id === id)!.title);
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(id)}
                  className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-bold whitespace-nowrap transition ${
                    active ? "border-vz-blue-900 bg-vz-blue-900 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
        <p className="mt-2 text-xs text-slate-600" aria-live="polite">
          {t("guidesCount", { n: guides.length })}
        </p>
      </div>

      {guides.length === 0 ? <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-600">{t("noGuides")}</p> : null}

      <div className="grid gap-5 xl:grid-cols-2">
        {guides.map((g) => {
          const cat = SERVICE_CATEGORIES.find((c) => c.id === g.category)!;
          const Icon = CATEGORY_ICONS[g.category];
          return (
            <article key={g.id} id={g.id} className="ov-target-flash flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <header className="flex items-start gap-3.5">
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl ring-1 ${TONES[cat.accent]}`}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">{l(cat.title)}</p>
                  <h2 className="font-display text-lg font-bold text-slate-900">{l(g.title)}</h2>
                </div>
              </header>
              <p className="mt-3 text-sm text-slate-700">{l(g.summary)}</p>

              <h3 className="mt-5 text-xs font-bold tracking-wider text-slate-500 uppercase">{t("steps")}</h3>
              <ol className="mt-2 space-y-2">
                {g.steps.map((s, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-800">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-vz-blue-900 text-[11px] font-bold text-white">{i + 1}</span>
                    <span className="pt-0.5">{l(s)}</span>
                  </li>
                ))}
              </ol>

              {g.checklist ? (
                <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                  <h3 className="text-xs font-bold tracking-wider text-slate-600 uppercase">{l(g.checklist.title)}</h3>
                  <ul className="mt-2 space-y-1.5">
                    {g.checklist.items.map((it, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-700">
                        <Check className="mt-0.5 size-4 shrink-0 text-angat-teal" aria-hidden />
                        {l(it)}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {g.contact ? (
                <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-slate-800">
                  <Phone className="size-4 text-vz-red" aria-hidden />
                  <span className="sr-only">{t("contact")}:</span>
                  {l(g.contact)}
                </p>
              ) : null}

              <div className="mt-auto pt-5">
                <h3 className="sr-only">{t("officialLinks")}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.links.map((link) => (
                    <li key={link.url}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50/60 px-2.5 py-1.5 text-xs font-bold text-vz-blue-900 hover:border-blue-300"
                      >
                        {link.label} <ExternalLink className="size-3" aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
