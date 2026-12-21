"use client";

import { ExternalLink, Library, MapPin } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { PHOTOS } from "@/data/attributions";
import { LANDMARKS } from "@/data/landmarks";
import { useLang } from "@/lib/i18n/LanguageProvider";

export function DiscoverGallery() {
  const { t, l } = useLang();

  return (
    <div className="space-y-8">
      <figure className="relative overflow-hidden rounded-3xl bg-slate-200 shadow-sm">
        <div className="relative aspect-[16/9] max-h-[460px] w-full sm:aspect-[21/9]">
          <Photo
            photo="peoplesParkAerial"
            alt="Aerial view of Valenzuela People's Park, the Town Center and the City Hall complex along MacArthur Highway"
            sizes="(min-width: 1280px) 1100px, 100vw"
            preload
            credit
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
        </div>
        <figcaption className="absolute bottom-4 left-4 max-w-[75%] text-white sm:bottom-6 sm:left-6">
          <span className="text-[11px] font-bold tracking-[0.16em] text-blue-100 uppercase">Karuhatan · MacArthur Highway</span>
          <span className="font-display mt-1 block text-xl font-extrabold sm:text-3xl">People&apos;s Park, Town Center &amp; City Hall</span>
        </figcaption>
      </figure>

      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {LANDMARKS.map((lm, i) => {
          const photo = lm.photo ? PHOTOS[lm.photo] : undefined;
          return (
            <li key={lm.id} id={lm.id} className="ov-target-flash flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="relative aspect-[4/3] bg-slate-200">
                {lm.photo ? (
                  <Photo photo={lm.photo} alt={photo!.subject} sizes="(min-width: 1280px) 360px, (min-width: 640px) 50vw, 100vw" preload={i < 3} />
                ) : (
                  <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,#1E3A8A_0%,#0F1D40_55%,#0D9488_130%)] text-white">
                    <div className="text-center">
                      <Library className="mx-auto size-12 text-teal-200" aria-hidden />
                      <p className="font-display mt-3 text-3xl font-extrabold tracking-tight">ValACE</p>
                      <p className="mt-1 text-xs text-blue-100">valace.valenzuela.gov.ph</p>
                    </div>
                  </div>
                )}
                <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-800 shadow-sm">{l(lm.category)}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-display text-lg font-bold text-slate-900">{lm.name}</h2>
                {lm.barangaySlug ? (
                  <Link href={`/barangays#${lm.barangaySlug}`} className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-vz-blue hover:underline">
                    <MapPin className="size-3.5" aria-hidden /> Brgy. {lm.barangay}
                  </Link>
                ) : (
                  <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                    <MapPin className="size-3.5" aria-hidden /> {lm.barangay}
                  </p>
                )}
                <p className="mt-3 text-sm text-slate-700">{l(lm.description)}</p>
                <div className="mt-auto space-y-2 pt-4">
                  {lm.link ? (
                    <a href={lm.link.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-vz-blue hover:underline">
                      {t("visitSite")}: {lm.link.label} <ExternalLink className="size-3" aria-hidden />
                    </a>
                  ) : null}
                  {photo ? (
                    <p className="text-[11px] leading-snug text-slate-500">
                      {t("photoBy")}:{" "}
                      <a href={photo.commonsUrl} target="_blank" rel="noreferrer" className="underline decoration-slate-300 underline-offset-2 hover:text-slate-800">
                        {photo.author}
                      </a>{" "}
                      ·{" "}
                      <a href={photo.licenseUrl} target="_blank" rel="noreferrer" className="underline decoration-slate-300 underline-offset-2 hover:text-slate-800">
                        {photo.license}
                      </a>{" "}
                      · Wikimedia Commons
                    </p>
                  ) : (
                    <p className="text-[11px] text-slate-500">{t("noPhoto")}</p>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
