"use client";

import { Database, ExternalLink, FileJson } from "lucide-react";
import { DATA_SOURCES, type DataSource } from "@/data/openData";
import type { DictKey } from "@/lib/i18n/dictionary";
import { useLang } from "@/lib/i18n/LanguageProvider";

const GROUPS: { id: DataSource["group"]; key: DictKey }[] = [
  { id: "census", key: "groupCensus" },
  { id: "city", key: "groupCity" },
  { id: "national", key: "groupNational" },
  { id: "media", key: "groupMedia" },
];

const DATASETS = [
  { href: "/api/barangays", name: "barangays.json", desc: { en: "33 barangays · district · PSGC code", fil: "33 barangay · distrito · PSGC code" } },
  { href: "/api/hotlines", name: "hotlines.json", desc: { en: "Verified emergency hotlines", fil: "Beripikadong emergency hotline" } },
  { href: "/api/photos", name: "photos.json", desc: { en: "Landmark photo attributions", fil: "Kredito ng larawan ng palatandaan" } },
];

export function OpenData() {
  const { t, l } = useLang();
  return (
    <div className="space-y-10">
      {GROUPS.map((g) => (
        <section key={g.id} aria-labelledby={`grp-${g.id}`}>
          <h2 id={`grp-${g.id}`} className="font-display mb-3 text-lg font-bold text-slate-900">
            {t(g.key)}
          </h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {DATA_SOURCES.filter((s) => s.group === g.id).map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-200 hover:shadow-md"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-vz-blue">
                    <Database className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 font-bold text-slate-900 group-hover:text-vz-blue">
                      {s.name} <ExternalLink className="size-3.5 shrink-0" aria-hidden />
                    </span>
                    <span className="block text-xs font-semibold text-slate-500">{s.publisher}</span>
                    <span className="mt-1.5 block text-sm text-slate-700">{l(s.description)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section aria-labelledby="datasets-title" className="rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
        <h2 id="datasets-title" className="font-display text-lg font-bold text-slate-900">
          {t("datasetsTitle")}
        </h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {DATASETS.map((d) => (
            <li key={d.href}>
              <a href={d.href} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 transition hover:border-teal-300">
                <FileJson className="size-5 shrink-0 text-angat-teal" aria-hidden />
                <span className="min-w-0">
                  <span className="block font-mono text-sm font-bold text-slate-900">{d.name}</span>
                  <span className="block text-xs text-slate-600">{l(d.desc)}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
