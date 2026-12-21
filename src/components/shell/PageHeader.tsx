"use client";

import type { DictKey } from "@/lib/i18n/dictionary";
import { useLang } from "@/lib/i18n/LanguageProvider";

export function PageHeader({ title, sub, kicker, children }: { title: DictKey; sub?: DictKey; kicker?: string; children?: React.ReactNode }) {
  const { t } = useLang();
  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {kicker ? <p className="mb-1 text-xs font-bold tracking-[0.14em] text-vz-blue uppercase">{kicker}</p> : null}
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{t(title)}</h1>
        {sub ? <p className="mt-2 text-[15px] text-slate-600">{t(sub)}</p> : null}
      </div>
      {children}
    </div>
  );
}
