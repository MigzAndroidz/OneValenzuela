"use client";

import { Building2, ExternalLink, Flame, HeartPulse, Hospital, Phone, ShieldCheck, Siren, Users, Waves } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { HOTLINES, HOTLINE_SOURCE_URL, type HotlineAgency } from "@/data/hotlines";
import type { Localized } from "@/lib/i18n/types";
import { useLang } from "@/lib/i18n/LanguageProvider";

const ICONS: Record<HotlineAgency["kind"], typeof Phone> = {
  alert: Siren,
  police: ShieldCheck,
  fire: Flame,
  hospital: Hospital,
  medical: HeartPulse,
  city: Building2,
  social: Users,
};

const FLOOD_TIPS: Localized[] = [
  {
    en: "Save the ALERT Center / CDRRMO numbers (8352-5000, 8292-1405, 0919 009 4045, 0917 881 1639) in your phone now.",
    fil: "I-save na ngayon sa telepono ang numero ng ALERT Center / CDRRMO (8352-5000, 8292-1405, 0919 009 4045, 0917 881 1639).",
  },
  {
    en: "Follow official PAGASA rainfall and flood advisories and announcements from the City Government.",
    fil: "Sundan ang opisyal na rainfall at flood advisory ng PAGASA at mga anunsiyo ng Pamahalaang Lungsod.",
  },
  {
    en: "Prepare a go-bag: water, food, medicine, flashlight, power bank, copies of IDs and important documents.",
    fil: "Maghanda ng go-bag: tubig, pagkain, gamot, flashlight, power bank, kopya ng ID at mahahalagang dokumento.",
  },
  {
    en: "If authorities call for evacuation, leave early and follow their instructions. Your barangay's 3S Center may serve as a relief hub.",
    fil: "Kapag may utos na lumikas, umalis nang maaga at sundin ang mga awtoridad. Maaaring magsilbing relief hub ang 3S Center ng inyong barangay.",
  },
  {
    en: "Avoid wading through floodwater; seek medical advice if you were exposed to it.",
    fil: "Iwasang lumusong sa baha; magpakonsulta kung nalantad ka rito.",
  },
];

export function EmergencyDirectory() {
  const { t, l } = useLang();

  return (
    <div className="space-y-8">
      <ul className="grid gap-4 md:grid-cols-2">
        {HOTLINES.map((h) => {
          const Icon = ICONS[h.kind];
          const primary = h.kind === "alert";
          return (
            <li
              key={h.id}
              id={h.id}
              className={`ov-target-flash rounded-3xl border p-5 shadow-sm ${primary ? "border-red-200 bg-red-50/60 md:col-span-2" : "border-slate-200 bg-white"}`}
            >
              <div className="flex items-start gap-3">
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${primary ? "bg-vz-red text-white" : "bg-slate-100 text-slate-700"}`}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-bold text-slate-900">{l(h.name)}</h2>
                  <p className="text-sm text-slate-600">
                    {l(h.detail)}
                    {h.note ? ` · ${l(h.note)}` : ""}
                  </p>
                </div>
              </div>
              <ul className={`mt-4 grid gap-2 ${primary ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2"}`}>
                {h.numbers.map((n) => (
                  <li key={n.tel + n.display}>
                    <a
                      href={`tel:${n.tel}`}
                      className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 transition ${
                        primary ? "bg-vz-red text-white hover:bg-red-700" : "border border-slate-200 bg-slate-50 text-slate-900 hover:border-red-200 hover:bg-red-50"
                      }`}
                    >
                      <span className="font-display text-lg font-extrabold tracking-tight tabular-nums">{n.display}</span>
                      <span className={`inline-flex items-center gap-1 text-xs font-bold ${primary ? "text-red-50" : "text-vz-red"}`}>
                        <Phone className="size-3.5" aria-hidden /> {t("call")}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>

      <p className="text-sm text-slate-600">
        {t("source")}:{" "}
        <a href={HOTLINE_SOURCE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-vz-blue hover:underline">
          valenzuela.gov.ph/emergency-hotlines <ExternalLink className="size-3" aria-hidden />
        </a>
      </p>

      <section id="flood" aria-labelledby="flood-title" className="ov-target-flash overflow-hidden rounded-3xl border border-teal-200 bg-white shadow-sm">
        <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="relative min-h-56 bg-slate-200">
            <Photo photo="tullahanRiver" alt="The Tullahan River seen from the Tullahan Bridge in Marulas" sizes="(min-width: 768px) 40vw, 100vw" credit />
          </div>
          <div className="p-6">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800">
              <Waves className="size-3.5" aria-hidden /> {t("floodWatch")}
            </p>
            <h2 id="flood-title" className="font-display mt-3 text-xl font-bold text-slate-900">
              {t("floodTitle")}
            </h2>
            <p className="mt-2 text-sm text-slate-700">{t("floodBody")}</p>
            <h3 className="mt-5 text-xs font-bold tracking-wider text-slate-600 uppercase">{t("floodTipsTitle")}</h3>
            <ul className="mt-2 space-y-2">
              {FLOOD_TIPS.map((tip, i) => (
                <li key={i} className="flex gap-2.5 text-sm text-slate-800">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-angat-teal" aria-hidden />
                  {l(tip)}
                </li>
              ))}
            </ul>
            <a
              href="https://bagong.pagasa.dost.gov.ph/"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-angat-teal px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-700"
            >
              {t("pagasa")} <ExternalLink className="size-3.5" aria-hidden />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
