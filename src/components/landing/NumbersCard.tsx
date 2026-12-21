"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { BARANGAY_COUNT, POPULATION_2024, POPULATION_SOURCE, formatNumber } from "@/data/stats";
import { useLang } from "@/lib/i18n/LanguageProvider";

export function NumbersCard() {
  const { t } = useLang();
  return (
    <section aria-labelledby="numbers-title" className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-[1fr_minmax(0,0.85fr)]">
      <div className="flex flex-col">
        <h2 id="numbers-title" className="font-display text-lg font-bold text-slate-900">
          {t("inNumbers")}
        </h2>
        <dl className="mt-3 space-y-2">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <dd className="font-display text-3xl font-extrabold tracking-tight text-vz-blue-900 tabular-nums">{formatNumber(POPULATION_2024)}</dd>
            <dt className="text-xs text-slate-600">
              {t("population")} ·{" "}
              <a href={POPULATION_SOURCE.url} target="_blank" rel="noreferrer" className="underline decoration-slate-300 underline-offset-2 hover:text-vz-blue">
                {t("psaCensus")}
              </a>
            </dt>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-2">
            <dd className="font-display text-3xl font-extrabold tracking-tight text-vz-blue-900 tabular-nums">{BARANGAY_COUNT}</dd>
            <dt className="text-xs text-slate-600">
              {t("barangays")} · {t("twoDistricts")}
            </dt>
          </div>
        </dl>
        <Link href="/discover" className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-bold text-vz-blue hover:underline">
          {t("discoverValenzuela")} <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>

      <Link href="/discover#peoples-park" className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200 sm:aspect-auto sm:min-h-36">
        <Photo
          photo="peoplesPark"
          alt="Valenzuela People's Park with the giant Valenzuela letters"
          sizes="(min-width: 1024px) 200px, (min-width: 640px) 40vw, 90vw"
          className="transition duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-2 left-2 rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-bold text-slate-800 shadow-sm">People&apos;s Park</span>
      </Link>
    </section>
  );
}
