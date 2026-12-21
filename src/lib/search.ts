import { BARANGAYS } from "@/data/barangays";
import { HOTLINES } from "@/data/hotlines";
import { LANDMARKS } from "@/data/landmarks";
import { SERVICE_GUIDES } from "@/data/services";
import type { Lang, Localized } from "@/lib/i18n/types";

export type SearchKind = "service" | "barangay" | "hotline" | "landmark" | "page";

export type SearchItem = {
  id: string;
  kind: SearchKind;
  title: Localized;
  subtitle: Localized;
  href: string;
  /** Lower-cased text used for matching. */
  haystack: string;
};

const same = (s: string): Localized => ({ en: s, fil: s });

const PAGES: Omit<SearchItem, "haystack">[] = [
  { id: "page-workspace", kind: "page", title: same("Digital City Workspace"), subtitle: { en: "Dashboard overview", fil: "Pangkalahatang dashboard" }, href: "/workspace" },
  { id: "page-services", kind: "page", title: { en: "City Services", fil: "Serbisyo ng Lungsod" }, subtitle: { en: "All service guides", fil: "Lahat ng gabay" }, href: "/services" },
  { id: "page-barangays", kind: "page", title: { en: "33 Barangays Directory", fil: "Direktoryo ng 33 Barangay" }, subtitle: { en: "District 1 & 2", fil: "Distrito 1 at 2" }, href: "/barangays" },
  { id: "page-emergency", kind: "page", title: { en: "Emergency & Safety", fil: "Emergency at Kaligtasan" }, subtitle: { en: "Hotlines & flood preparedness", fil: "Hotline at paghahanda sa baha" }, href: "/emergency" },
  { id: "page-flood", kind: "page", title: { en: "Tullahan & Flood Watch", fil: "Tullahan at Bantay-Baha" }, subtitle: { en: "Flood preparedness", fil: "Paghahanda sa baha" }, href: "/emergency#flood" },
  { id: "page-discover", kind: "page", title: { en: "Discover Valenzuela", fil: "Tuklasin ang Valenzuela" }, subtitle: { en: "Landmarks & photos", fil: "Palatandaan at larawan" }, href: "/discover" },
  { id: "page-open-data", kind: "page", title: same("Open Data"), subtitle: { en: "Sources & datasets", fil: "Pinagmulan at datos" }, href: "/open-data" },
  { id: "page-about", kind: "page", title: { en: "About & Credits", fil: "Tungkol at Kredito" }, subtitle: { en: "Disclosure & photo credits", fil: "Paglilinaw at kredito" }, href: "/about" },
];

function build(): SearchItem[] {
  const items: Omit<SearchItem, "haystack">[] = [];
  const extra: Record<string, string> = {};

  for (const g of SERVICE_GUIDES) {
    items.push({ id: `svc-${g.id}`, kind: "service", title: g.title, subtitle: g.summary, href: `/services#${g.id}` });
    extra[`svc-${g.id}`] = g.keywords.join(" ");
  }
  for (const b of BARANGAYS) {
    items.push({
      id: `brgy-${b.slug}`,
      kind: "barangay",
      title: same(b.name),
      subtitle: { en: `District ${b.district}${b.note ? ` · ${b.note.en}` : ""}`, fil: `Distrito ${b.district}${b.note ? ` · ${b.note.fil}` : ""}` },
      href: `/barangays#${b.slug}`,
    });
    extra[`brgy-${b.slug}`] = `barangay brgy district ${b.district} ${(b.aka ?? []).join(" ")}`;
  }
  for (const h of HOTLINES) {
    items.push({
      id: `tel-${h.id}`,
      kind: "hotline",
      title: h.name,
      subtitle: same(h.numbers.map((n) => n.display).join(" · ")),
      href: `/emergency#${h.id}`,
    });
    extra[`tel-${h.id}`] = `hotline emergency call tawag ${h.kind} ${h.short.en} ${h.short.fil} ${h.numbers.map((n) => n.display.replace(/\D/g, "")).join(" ")}`;
  }
  for (const lm of LANDMARKS) {
    items.push({ id: `lm-${lm.id}`, kind: "landmark", title: same(lm.name), subtitle: { en: `${lm.category.en} · ${lm.barangay}`, fil: `${lm.category.fil} · ${lm.barangay}` }, href: `/discover#${lm.id}` });
    extra[`lm-${lm.id}`] = `landmark discover tourism ${lm.barangay}`;
  }
  items.push(...PAGES);

  return items.map((i) => ({
    ...i,
    haystack: [i.title.en, i.title.fil, i.subtitle.en, i.subtitle.fil, extra[i.id] ?? ""].join(" ").toLowerCase(),
  }));
}

export const SEARCH_INDEX = build();

const KIND_WEIGHT: Record<SearchKind, number> = { hotline: 4, service: 3, barangay: 2, landmark: 1, page: 0 };

export function searchIndex(query: string, lang: Lang, limit = 8): SearchItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  const scored: { item: SearchItem; score: number }[] = [];
  for (const item of SEARCH_INDEX) {
    if (!terms.every((t) => item.haystack.includes(t))) continue;
    const title = item.title[lang].toLowerCase();
    let score = KIND_WEIGHT[item.kind];
    if (title === q) score += 100;
    else if (title.startsWith(q)) score += 50;
    else if (title.includes(q)) score += 25;
    scored.push({ item, score });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.item);
}

export const POPULAR_SEARCHES = ["permit", "Malinta", "ALERT", "scholarship", "People's Park"];
