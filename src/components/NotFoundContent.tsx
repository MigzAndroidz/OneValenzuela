"use client";

import Link from "next/link";
import { InlineSearch } from "@/components/search/InlineSearch";
import { useLang } from "@/lib/i18n/LanguageProvider";

export function NotFoundContent() {
  const { t } = useLang();
  return (
    <main id="main" className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-display text-6xl font-extrabold text-vz-blue">404</p>
      <h1 className="font-display mt-3 text-2xl font-bold text-slate-900">{t("notFoundTitle")}</h1>
      <p className="mt-2 text-slate-600">{t("notFoundBody")}</p>
      <div className="mt-6">
        <InlineSearch variant="hero" />
      </div>
      <Link href="/" className="mt-6 inline-block rounded-xl bg-vz-blue px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800">
        {t("backHome")}
      </Link>
    </main>
  );
}
