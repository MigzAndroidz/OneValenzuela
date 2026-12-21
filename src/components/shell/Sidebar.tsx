"use client";

import { BarChart3, Building2, Compass, House, Info, Map, Phone, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AccentRibbon } from "@/components/brand/AccentRibbon";
import { Emblem } from "@/components/brand/Emblem";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ALERT_NUMBER } from "@/data/hotlines";
import type { DictKey } from "@/lib/i18n/dictionary";
import { useLang } from "@/lib/i18n/LanguageProvider";

export const NAV: { href: string; key: DictKey; icon: typeof House; badge?: string }[] = [
  { href: "/workspace", key: "navOverview", icon: House },
  { href: "/services", key: "navCityServices", icon: Building2 },
  { href: "/barangays", key: "navBarangays", icon: Map, badge: "33" },
  { href: "/emergency", key: "navEmergency", icon: ShieldCheck },
  { href: "/open-data", key: "navOpenData", icon: BarChart3 },
  { href: "/discover", key: "navDiscover", icon: Compass },
];

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { t } = useLang();
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <AccentRibbon />
      <div className="px-4 pt-5 pb-4">
        <Link href="/" onClick={onNavigate} className="flex items-center gap-2.5 rounded-xl p-1" aria-label="One Valenzuela home">
          <Emblem className="size-9 shrink-0" />
          <span className="leading-tight">
            <span className="font-display block text-[15px] font-extrabold text-slate-900">
              One <span className="text-vz-blue">Valenzuela</span>
            </span>
            <span className="block text-[10.5px] font-medium text-slate-600">{t("brandTagline")}</span>
          </span>
        </Link>
      </div>

      <p className="px-5 pb-2 text-[11px] font-bold tracking-[0.12em] text-slate-500 uppercase">{t("menu")}</p>
      <nav aria-label="Workspace" className="flex-1 overflow-y-auto px-3">
        <ul className="grid gap-1">
          {NAV.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                    active ? "bg-white text-slate-950 shadow-sm ring-1 ring-slate-200" : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
                  }`}
                >
                  <Icon className={`size-[18px] shrink-0 ${active ? "text-vz-blue" : "text-slate-500"}`} aria-hidden />
                  <span className="flex-1">{t(item.key)}</span>
                  {item.badge ? <span className="rounded-md bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">{item.badge}</span> : null}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href="/about"
          onClick={onNavigate}
          aria-current={pathname === "/about" ? "page" : undefined}
          className={`mt-4 flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-semibold transition ${
            pathname === "/about" ? "bg-white text-slate-900 ring-1 ring-slate-200" : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Info className="size-4 shrink-0" aria-hidden />
          {t("navAbout")}
        </Link>
      </nav>

      <div className="space-y-3 p-4">
        <LanguageToggle />
        <a
          href={`tel:${ALERT_NUMBER.tel}`}
          className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:border-red-200"
        >
          <span className="relative grid size-9 shrink-0 place-items-center rounded-xl bg-red-50 text-vz-red">
            <Phone className="size-4" aria-hidden />
            <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-vz-red ring-2 ring-white" aria-hidden />
          </span>
          <span>
            <span className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase">{t("alert247")}</span>
            <span className="font-display block text-base font-extrabold text-slate-900 tabular-nums">{ALERT_NUMBER.display}</span>
          </span>
        </a>
      </div>
    </div>
  );
}
