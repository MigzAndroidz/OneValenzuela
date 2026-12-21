"use client";

import { BookOpen, Compass, CornerDownLeft, FileText, Landmark, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { useLang } from "@/lib/i18n/LanguageProvider";
import type { DictKey } from "@/lib/i18n/dictionary";
import type { SearchItem, SearchKind } from "@/lib/search";

const KIND: Record<SearchKind, { icon: typeof Phone; label: DictKey; tone: string }> = {
  service: { icon: FileText, label: "typeService", tone: "bg-blue-50 text-vz-blue" },
  barangay: { icon: MapPin, label: "typeBarangay", tone: "bg-teal-50 text-teal-700" },
  hotline: { icon: Phone, label: "typeHotline", tone: "bg-red-50 text-red-700" },
  landmark: { icon: Landmark, label: "typeLandmark", tone: "bg-pink-50 text-pink-700" },
  page: { icon: Compass, label: "typePage", tone: "bg-slate-100 text-slate-700" },
};

type Props = {
  id: string;
  results: SearchItem[];
  active: number;
  onHover: (i: number) => void;
  onSelect: () => void;
  query: string;
  onPick: (q: string) => void;
};

export function SearchResults({ id, results, active, onHover, onSelect, query, onPick }: Props) {
  const { t, l } = useLang();

  if (!query.trim()) {
    return (
      <div className="p-4">
        <p className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-500 uppercase">
          <BookOpen className="size-3.5" aria-hidden /> {t("searchHint")}
        </p>
        <div className="flex flex-wrap gap-2">
          {["permit", "Malinta", "ALERT", "scholarship", "People's Park", "Maysan"].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onPick(s)}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-vz-blue hover:text-vz-blue"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (!results.length) {
    return (
      <p role="status" className="p-5 text-sm text-slate-600">
        {t("searchEmpty")}
      </p>
    );
  }

  return (
    <ul id={id} role="listbox" aria-label={t("searchLabel")} className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
      {results.map((r, i) => {
        const k = KIND[r.kind];
        const Icon = k.icon;
        const isActive = i === active;
        return (
          <li key={r.id} id={`${id}-${i}`} role="option" aria-selected={isActive}>
            <Link
              href={r.href}
              tabIndex={-1}
              onMouseEnter={() => onHover(i)}
              onClick={onSelect}
              data-search-result
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${isActive ? "bg-blue-50/80 ring-1 ring-blue-200" : "hover:bg-slate-50"}`}
            >
              <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${k.tone}`}>
                <Icon className="size-4" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-slate-900">{l(r.title)}</span>
                <span className="block truncate text-xs text-slate-600">{l(r.subtitle)}</span>
              </span>
              <span className="hidden shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold tracking-wide text-slate-600 uppercase sm:inline">
                {t(k.label)}
              </span>
              {isActive ? <CornerDownLeft className="hidden size-4 shrink-0 text-slate-400 sm:block" aria-hidden /> : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
