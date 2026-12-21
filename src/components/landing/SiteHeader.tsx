"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AccentRibbon } from "@/components/brand/AccentRibbon";
import { Emblem, Wordmark } from "@/components/brand/Emblem";
import { AlertPill } from "@/components/emergency/AlertPill";
import { LanguageToggle } from "@/components/LanguageToggle";
import type { DictKey } from "@/lib/i18n/dictionary";
import { useLang } from "@/lib/i18n/LanguageProvider";

const LINKS: { href: string; key: DictKey }[] = [
  { href: "/services", key: "navServices" },
  { href: "/barangays", key: "navBarangays" },
  { href: "/workspace", key: "navWorkspace" },
  { href: "/discover", key: "navDiscover" },
  { href: "/open-data", key: "navOpenData" },
];

export function SiteHeader() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <AccentRibbon />
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="One Valenzuela home">
          <Emblem className="size-9" />
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="mx-auto hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-vz-blue">
              {t(l.key)}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <LanguageToggle className="hidden sm:inline-flex" />
          <AlertPill compact />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="landing-mobile-menu"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            className="grid size-10 place-items-center rounded-xl border border-slate-200 text-slate-700 lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      <div id="landing-mobile-menu" hidden={!open} className="border-t border-slate-200 bg-white px-4 pt-2 pb-4 lg:hidden">
        <nav aria-label="Mobile" className="grid gap-1">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-base font-semibold text-slate-800 hover:bg-slate-50">
              {t(l.key)}
            </Link>
          ))}
        </nav>
        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-sm font-semibold text-slate-600">{t("language")}</span>
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
