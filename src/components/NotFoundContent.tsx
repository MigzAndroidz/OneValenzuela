"use client";

import Link from "next/link";
import { useSearchPalette } from "@/components/search/SearchProvider";
import { useLang } from "@/lib/i18n/LanguageProvider";

export function NotFoundContent() {
  const { t } = useLang();
  const { openPalette } = useSearchPalette();
  return (
    <main id="main" className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-display text-6xl font-extrabold text-vz-blue">404</p>
      <h1 className="font-display mt-3 text-2xl font-bold text-slate-900">{t("notFoundTitle")}</h1>
      <p className="mt-2 text-slate-600">{t("notFoundBody")}</p>
      <div className="mt-6 flex justify-center gap-3">
        <button type="button" onClick={openPalette} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50">
          {t("searchButton")} <kbd className="ov-kbd ml-1">⌘ K</kbd>
        </button>
        <Link href="/" className="rounded-xl bg-vz-blue px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800">
          {t("backHome")}
        </Link>
      </div>
    </main>
  );
}
