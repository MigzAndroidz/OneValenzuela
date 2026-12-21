"use client";

import { ExternalLink, Info, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { ALL_PHOTOS } from "@/data/attributions";
import { useLang } from "@/lib/i18n/LanguageProvider";

export function About() {
  const { t } = useLang();
  return (
    <div className="space-y-8">
      <section aria-labelledby="disclaimer-title" className="rounded-3xl border border-amber-200 bg-amber-50/70 p-5 sm:p-6">
        <h2 id="disclaimer-title" className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
          <Info className="size-5 text-amber-700" aria-hidden /> {t("disclaimerTitle")}
        </h2>
        <p className="mt-2 text-[15px] text-slate-800">{t("disclaimerBody")}</p>
      </section>

      <section aria-labelledby="policy-title" className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 id="policy-title" className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
          <ShieldCheck className="size-5 text-angat-teal" aria-hidden /> {t("dataPolicyTitle")}
        </h2>
        <p className="mt-2 text-[15px] text-slate-700">{t("dataPolicyBody")}</p>
      </section>

      <section aria-labelledby="credits-title">
        <h2 id="credits-title" className="font-display mb-3 text-lg font-bold text-slate-900">
          {t("photoCredits")}
        </h2>
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2" data-testid="photo-credits">
          {ALL_PHOTOS.map((p) => (
            <li key={p.src} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-slate-200">
                <Image src={p.src} alt={p.subject} fill sizes="80px" className="object-cover" />
              </div>
              <div className="min-w-0 text-sm">
                <p className="font-bold text-slate-900">{p.subject}</p>
                <p className="truncate text-xs text-slate-600" title={p.commonsTitle}>
                  {p.commonsTitle}
                </p>
                <p className="mt-1 text-xs text-slate-700">
                  © {p.author} ·{" "}
                  <a href={p.licenseUrl} target="_blank" rel="noreferrer" className="font-semibold text-vz-blue hover:underline">
                    {p.license}
                  </a>
                </p>
                <a href={p.commonsUrl} target="_blank" rel="noreferrer" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-vz-blue hover:underline">
                  Wikimedia Commons <ExternalLink className="size-3" aria-hidden />
                </a>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-slate-600">{t("photoReuse")}</p>
      </section>
    </div>
  );
}
