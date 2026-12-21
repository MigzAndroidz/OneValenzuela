"use client";

import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { HOTLINE_SOURCE_URL, PRIMARY_HOTLINES } from "@/data/hotlines";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { Modal } from "@/components/ui/Modal";

export function AlertPill({ compact = false }: { compact?: boolean }) {
  const { t, l } = useLang();
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const [alert, ...others] = PRIMARY_HOTLINES;
  const main = alert.numbers[0];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`${t("alertPill")} ${main.display}`}
        className="inline-flex items-center gap-2 rounded-full bg-vz-red px-3.5 py-2 text-xs font-extrabold tracking-wide text-white shadow-[0_6px_16px_-6px_rgba(220,38,38,0.7)] transition hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vz-red"
      >
        <Phone className="size-3.5" aria-hidden />
        <span className={compact ? "sr-only sm:not-sr-only" : ""}>
          {t("alertPill")} {main.display}
        </span>
      </button>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy={titleId} closeLabel={t("close")}>
        <div className="p-6">
          <div className="mb-1 inline-flex items-center gap-2 rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-bold tracking-wide text-red-700 uppercase">
            <span className="size-1.5 rounded-full bg-vz-red" aria-hidden /> 24/7
          </div>
          <h2 id={titleId} className="font-display pr-8 text-xl font-extrabold text-slate-900">
            {t("alertModalTitle")}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{t("alertModalBody")}</p>

          <a
            href={`tel:${main.tel}`}
            className="mt-5 flex items-center justify-between rounded-xl bg-vz-red px-5 py-4 text-white shadow-lg transition hover:bg-red-700"
          >
            <span>
              <span className="block text-[11px] font-bold tracking-wider uppercase opacity-90">{l(alert.short)}</span>
              <span className="font-display text-2xl font-extrabold tracking-tight">{main.display}</span>
            </span>
            <span className="grid size-11 place-items-center rounded-full bg-white/15">
              <Phone className="size-5" aria-hidden />
              <span className="sr-only">{t("call")}</span>
            </span>
          </a>

          <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200">
            {others.map((h) => (
              <li key={h.id}>
                <a href={`tel:${h.numbers[0].tel}`} className="flex items-center justify-between px-4 py-3 text-sm hover:bg-slate-50">
                  <span className="font-semibold text-slate-700">{l(h.short)}</span>
                  <span className="font-display font-bold text-slate-900 tabular-nums">{h.numbers[0].display}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
            <Link href="/emergency" onClick={() => setOpen(false)} className="inline-flex items-center gap-1 font-bold text-vz-blue hover:underline">
              {t("allHotlines")} <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a href={HOTLINE_SOURCE_URL} target="_blank" rel="noreferrer" className="text-xs text-slate-500 hover:underline">
              {t("source")}: valenzuela.gov.ph
            </a>
          </div>
        </div>
      </Modal>
    </>
  );
}
