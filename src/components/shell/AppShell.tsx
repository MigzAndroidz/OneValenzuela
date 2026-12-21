"use client";

import { Menu, Search, Waves, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Emblem } from "@/components/brand/Emblem";
import { AlertPill } from "@/components/emergency/AlertPill";
import { SearchTrigger, useSearchPalette } from "@/components/search/SearchProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { SidebarContent } from "./Sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { t } = useLang();
  const { openPalette } = useSearchPalette();
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setDrawer(false);
  }

  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [drawer]);

  return (
    <div className="min-h-screen bg-white lg:pl-[228px]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[228px] border-r border-slate-200/80 bg-slate-50/85 backdrop-blur-xl lg:block">
        <SidebarContent />
      </aside>

      <div
        aria-hidden={!drawer}
        onClick={() => setDrawer(false)}
        className={`fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${drawer ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        id="mobile-drawer"
        aria-label={t("menu")}
        inert={!drawer}
        data-open={drawer}
        className={`fixed inset-y-0 left-0 z-50 w-[min(288px,85vw)] border-r border-slate-200 bg-slate-50/95 shadow-2xl backdrop-blur-xl transition-transform duration-300 ease-out lg:hidden ${
          drawer ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={() => setDrawer(false)}
          aria-label={t("closeMenu")}
          className="absolute top-5 right-3 z-10 grid size-9 place-items-center rounded-full text-slate-500 hover:bg-white"
        >
          <X className="size-5" aria-hidden />
        </button>
        <SidebarContent onNavigate={() => setDrawer(false)} />
      </aside>

      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setDrawer(true)}
            aria-expanded={drawer}
            aria-controls="mobile-drawer"
            aria-label={t("openMenu")}
            data-testid="drawer-open"
            className="grid size-10 place-items-center rounded-xl border border-slate-200 text-slate-700 lg:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </button>
          <Link href="/" className="flex items-center gap-2 lg:hidden" aria-label="One Valenzuela home">
            <Emblem className="size-8" />
            <span className="font-display hidden text-sm font-extrabold min-[400px]:inline">
              One <span className="text-vz-blue">Valenzuela</span>
            </span>
          </Link>

          <p className="hidden items-center gap-2 text-xs font-semibold text-slate-700 lg:flex">
            <span aria-hidden className="flex gap-1">
              <span className="size-1.5 rounded-full bg-angat-pink" />
              <span className="size-1.5 rounded-full bg-angat-teal" />
            </span>
            {t("badge")}
          </p>

          <div className="ml-auto flex items-center gap-2">
            <SearchTrigger className="hidden w-72 md:flex xl:w-80" />
            <button
              type="button"
              onClick={openPalette}
              aria-label={t("searchLabel")}
              className="grid size-10 place-items-center rounded-xl border border-slate-200 text-vz-blue md:hidden"
            >
              <Search className="size-[18px]" aria-hidden />
            </button>
            <Link
              href="/emergency#flood"
              className="hidden items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-bold text-teal-800 transition hover:bg-teal-100 sm:inline-flex"
            >
              <Waves className="size-4" aria-hidden /> {t("floodWatchChip")}
            </Link>
            <span className="lg:hidden">
              <AlertPill compact />
            </span>
          </div>
        </div>
      </header>

      <main id="main" className="px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {children}
      </main>
      <SiteFooter compact />
    </div>
  );
}
