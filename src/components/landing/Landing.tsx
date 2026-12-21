"use client";

import { ArrowRight, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BarangayFinder } from "@/components/barangays/BarangayFinder";
import { EmergencyHub } from "@/components/emergency/EmergencyHub";
import { InlineSearch } from "@/components/search/InlineSearch";
import type { AudienceId } from "@/data/tasks";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { NumbersCard } from "./NumbersCard";
import { AudienceTabs, QuickTasks } from "./QuickTasks";

export function Landing() {
  const { t } = useLang();
  const [audience, setAudience] = useState<AudienceId>("residents");

  return (
    <main id="main">
      <section className="relative isolate overflow-visible px-4 pt-12 pb-10 text-center sm:px-6 sm:pt-16 lg:pt-20">
        <div aria-hidden className="ov-hero-grid absolute inset-0 -z-10" />
        <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
          <span aria-hidden className="flex gap-1">
            <span className="size-1.5 rounded-full bg-vz-blue-900" />
            <span className="size-1.5 rounded-full bg-vz-red" />
            <span className="size-1.5 rounded-full bg-angat-pink" />
          </span>
          {t("badge")}
        </p>
        <h1 className="font-display mt-5 text-5xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-6xl lg:text-7xl">
          One <span className="text-vz-blue">Valenzuela</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600 sm:text-xl">{t("heroSubtitle")}</p>
        <div className="mt-8">
          <InlineSearch variant="hero" />
        </div>
        <div className="mt-6 flex justify-center">
          <AudienceTabs value={audience} onChange={setAudience} />
        </div>
      </section>

      <section aria-label="City hub" className="border-t border-slate-200 bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)]">
          <QuickTasks audience={audience} />
          <div className="flex min-w-0 flex-col gap-5">
            <BarangayFinder />
            <NumbersCard />
          </div>
          <EmergencyHub variant="landing" />
        </div>

        <div className="mx-auto mt-5 max-w-7xl">
          <Link
            href="/workspace"
            data-testid="workspace-cta"
            className="group flex flex-col gap-4 rounded-3xl border border-blue-200 bg-[linear-gradient(110deg,#ffffff_0%,#eff6ff_55%,#f0fdfa_100%)] p-5 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center sm:p-6"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-vz-blue-900 text-white shadow-md">
              <LayoutGrid className="size-6" aria-hidden />
            </span>
            <span className="flex-1">
              <span className="font-display block text-lg font-bold text-slate-900">{t("openWorkspace")}</span>
              <span className="block text-sm text-slate-600">{t("openWorkspaceSub")}</span>
            </span>
            <span className="inline-flex items-center gap-2 self-start rounded-xl bg-vz-blue px-4 py-2.5 text-sm font-bold text-white shadow-sm transition group-hover:bg-blue-800 sm:self-auto">
              {t("openWorkspaceCta")} <ArrowRight className="size-4" aria-hidden />
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
