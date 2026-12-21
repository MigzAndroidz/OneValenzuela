"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BarangayExplorer } from "@/components/barangays/BarangayExplorer";
import { EmergencyHub } from "@/components/emergency/EmergencyHub";
import { CATEGORY_ICONS, TONES } from "@/components/ui/icons";
import { Photo } from "@/components/ui/Photo";
import { SERVICE_CATEGORIES, guidesFor } from "@/data/services";
import { BARANGAY_COUNT, POPULATION_2024, POPULATION_SOURCE, formatNumber } from "@/data/stats";
import { useLang } from "@/lib/i18n/LanguageProvider";

export function Workspace() {
  const { t, l } = useLang();
  const featured = SERVICE_CATEGORIES.slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-[2rem] leading-tight font-extrabold tracking-[-0.02em] text-slate-950 sm:text-[2.6rem]">
            {t("welcome")} <span className="text-vz-blue">{t("welcomeName")}</span>
          </h1>
          <p className="mt-1.5 max-w-xl text-[15px] text-slate-600">{t("welcomeSub")}</p>
        </div>
        <dl className="flex shrink-0 gap-3">
          <a href={POPULATION_SOURCE.url} target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm transition hover:border-blue-200">
            <dd className="font-display text-xl font-extrabold text-slate-950 tabular-nums">{formatNumber(POPULATION_2024)}</dd>
            <dt className="text-[11px] font-medium text-slate-600">{t("residents2024")}</dt>
          </a>
          <Link href="/barangays" className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm transition hover:border-blue-200">
            <dd className="font-display text-xl font-extrabold text-slate-950 tabular-nums">{BARANGAY_COUNT}</dd>
            <dt className="text-[11px] font-medium text-slate-600">{t("barangaysDistricts")}</dt>
          </Link>
        </dl>
      </div>

      <div className="mt-7 grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section aria-labelledby="featured-title">
          <div className="mb-3 flex items-center justify-between">
            <h2 id="featured-title" className="font-display text-base font-bold text-slate-900">
              {t("featuredServices")}
            </h2>
            <Link href="/services" className="inline-flex items-center gap-1 text-xs font-bold text-vz-blue hover:underline">
              {t("allServices")} <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3">
            {featured.map((c) => {
              const Icon = CATEGORY_ICONS[c.id];
              const first = guidesFor(c.id)[0];
              return (
                <li key={c.id}>
                  <Link
                    href={`/services#${first.id}`}
                    className="group flex h-full min-h-48 flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <span className={`grid size-12 place-items-center rounded-2xl ring-1 ${TONES[c.accent]}`}>
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="font-display mt-5 block text-base font-bold text-slate-900">{l(c.title)}</span>
                    <span className="mt-1 block text-sm text-slate-600">{l(c.blurb)}</span>
                    <span className="mt-auto flex items-center justify-between pt-4 text-xs font-bold text-slate-700">
                      {t("guide")}
                      <span className="grid size-7 place-items-center rounded-full border border-slate-200 text-vz-blue transition group-hover:border-vz-blue group-hover:bg-vz-blue group-hover:text-white">
                        <ArrowRight className="size-3.5" aria-hidden />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
        <EmergencyHub variant="workspace" />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <BarangayExplorer />

        <Link
          href="/discover"
          aria-labelledby="discover-card-title"
          className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
        >
          <div className="grid min-h-64 flex-1 grid-cols-3 grid-rows-2 gap-1 bg-slate-100">
            <div className="relative col-span-2 row-span-2 overflow-hidden">
              <Photo photo="poloChurch" alt="San Diego de Alcala Parish Church (Polo Church) and its centuries-old bell tower" sizes="(min-width: 1024px) 330px, 66vw" className="transition duration-700 group-hover:scale-105" />
            </div>
            <div className="relative overflow-hidden">
              <Photo photo="peoplesPark" alt="Valenzuela People's Park" sizes="(min-width: 1024px) 165px, 33vw" className="transition duration-700 group-hover:scale-105" />
            </div>
            <div className="relative overflow-hidden">
              <Photo photo="museoValenzuela" alt="Gate of the Museo ng Valenzuela" sizes="(min-width: 1024px) 165px, 33vw" className="transition duration-700 group-hover:scale-105" />
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 p-5">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] text-vz-blue uppercase">{t("discoverKicker")}</p>
              <p id="discover-card-title" className="font-display mt-0.5 font-bold text-slate-900">
                {t("discoverCardTitle")}
              </p>
            </div>
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-vz-blue-900 text-white transition group-hover:bg-vz-blue">
              <ArrowRight className="size-4" aria-hidden />
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}
