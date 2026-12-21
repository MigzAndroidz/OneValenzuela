"use client";

import { ArrowRight, Phone, Waves } from "lucide-react";
import Link from "next/link";
import { PRIMARY_HOTLINES } from "@/data/hotlines";
import { useLang } from "@/lib/i18n/LanguageProvider";

/** Deep-navy hub with the four primary hotlines from valenzuela.gov.ph. */
export function EmergencyHub({ variant = "landing" }: { variant?: "landing" | "workspace" }) {
  const { t, l } = useLang();
  const [alert, ...rest] = PRIMARY_HOTLINES;

  return (
    <section
      aria-labelledby={`hub-${variant}`}
      className="relative isolate flex h-full flex-col overflow-hidden rounded-3xl bg-vz-navy p-5 text-white shadow-[0_24px_50px_-28px_rgba(15,29,64,0.85)] sm:p-6"
    >
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-20 -z-10 size-72 rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.45),transparent_65%)]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-28 -left-16 -z-10 size-72 rounded-full bg-[radial-gradient(circle,rgba(13,148,136,0.25),transparent_65%)]" />

      <header className="flex items-start gap-3">
        {variant === "landing" ? (
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-vz-red shadow-lg">
            <Phone className="size-5" aria-hidden />
          </span>
        ) : null}
        <div className="min-w-0 flex-1">
          <h2 id={`hub-${variant}`} className="font-display text-lg font-bold">
            {t("emergencyHub")}
          </h2>
          {variant === "landing" ? <p className="text-xs text-blue-100/85">{t("emergencyHubSub")}</p> : null}
        </div>
        {variant === "workspace" ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-400/50 bg-red-500/15 px-2.5 py-1 text-[11px] font-bold text-red-100">
            <span className="size-1.5 rounded-full bg-red-400" aria-hidden /> {t("hotlinesChip")}
          </span>
        ) : null}
      </header>

      {variant === "workspace" ? (
        <a
          href={`tel:${alert.numbers[0].tel}`}
          className="mt-4 flex items-center justify-between rounded-2xl bg-vz-red px-4 py-3.5 shadow-lg transition hover:bg-red-700"
        >
          <span>
            <span className="block text-[11px] font-bold tracking-wider uppercase text-red-50">{l(alert.short)}</span>
            <span className="font-display text-2xl font-extrabold tracking-tight tabular-nums">{alert.numbers[0].display}</span>
          </span>
          <span className="grid size-10 place-items-center rounded-xl bg-white/15">
            <Phone className="size-4" aria-hidden />
            <span className="sr-only">
              {t("call")} {l(alert.short)}
            </span>
          </span>
        </a>
      ) : null}

      <ul className={variant === "landing" ? "mt-5 flex flex-1 flex-col gap-2.5" : "mt-3 divide-y divide-white/10"}>
        {(variant === "landing" ? PRIMARY_HOTLINES : rest).map((h) => {
          const n = h.numbers[0];
          return variant === "landing" ? (
            <li key={h.id}>
              <a
                href={`tel:${n.tel}`}
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3.5 transition hover:border-white/25 hover:bg-white/[0.1]"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">{l(h.short)}</span>
                  <span className="block truncate text-xs text-blue-100/80">{l(h.detail)}</span>
                </span>
                <span className="font-display text-lg font-extrabold tracking-tight whitespace-nowrap tabular-nums">{n.display}</span>
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-vz-red transition group-hover:bg-red-500">
                  <Phone className="size-3.5" aria-hidden />
                  <span className="sr-only">
                    {t("call")} {l(h.short)}
                  </span>
                </span>
              </a>
            </li>
          ) : (
            <li key={h.id}>
              <a href={`tel:${n.tel}`} className="flex items-center justify-between gap-3 py-2.5 text-sm hover:text-blue-100">
                <span className="truncate text-blue-50">
                  {l(h.short)}
                  <span className="text-blue-200/80"> · {l(h.detail)}</span>
                </span>
                <span className="font-display font-bold whitespace-nowrap tabular-nums">{n.display}</span>
              </a>
            </li>
          );
        })}
      </ul>

      <Link
        href="/emergency#flood"
        className={`group mt-4 flex items-center justify-between gap-2 text-sm font-bold text-teal-200 transition hover:text-teal-100 ${
          variant === "landing" ? "rounded-xl border border-teal-400/35 bg-teal-500/10 px-4 py-3 hover:bg-teal-500/20" : ""
        }`}
      >
        <span className="inline-flex items-center gap-2">
          <Waves className="size-4" aria-hidden /> {t("floodWatch")}
        </span>
        <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
      </Link>
    </section>
  );
}
