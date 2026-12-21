"use client";

import Link from "next/link";
import { Emblem } from "@/components/brand/Emblem";
import { useLang } from "@/lib/i18n/LanguageProvider";

export function SiteFooter({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();
  return (
    <footer className={`border-t border-slate-200 bg-slate-50/70 ${compact ? "px-4 py-6 sm:px-8" : "px-4 py-10 sm:px-6 lg:px-8"}`}>
      <div className={`flex flex-col gap-4 text-sm text-slate-600 md:flex-row md:items-center md:justify-between ${compact ? "" : "mx-auto max-w-7xl"}`}>
        <div className="flex items-start gap-3">
          <Emblem className="size-8 shrink-0" />
          <p className="max-w-xl">{t("footerDisclaimer")}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 font-semibold">
          <Link href="/about" className="hover:text-vz-blue">
            {t("footerCredits")}
          </Link>
          <Link href="/open-data" className="hover:text-vz-blue">
            {t("navOpenData")}
          </Link>
          <a href="https://valenzuela.gov.ph/" target="_blank" rel="noreferrer" className="hover:text-vz-blue">
            valenzuela.gov.ph ↗
          </a>
        </nav>
      </div>
    </footer>
  );
}
