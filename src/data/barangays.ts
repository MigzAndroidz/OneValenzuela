import type { Localized } from "@/lib/i18n/types";

export type District = 1 | 2;

export type Barangay = {
  slug: string;
  name: string;
  district: District;
  /** 9-digit PSGC code from the Philippine Statistics Authority. */
  psgc: string;
  /** Alternate spellings or former names, used for search. */
  aka?: string[];
  /** Verified landmark or historical note, shown as a short hint. */
  note?: Localized;
};

/**
 * All 33 barangays of Valenzuela City, grouped by legislative district.
 * Names and district grouping follow https://valenzuela.gov.ph/barangays/,
 * cross-checked against the PSA Philippine Standard Geographic Code (PSGC).
 */
export const BARANGAYS: Barangay[] = [
  // District 1 (24)
  { slug: "arkong-bato", name: "Arkong Bato", district: 1, psgc: "137504001", note: { en: "Historic stone arch", fil: "Makasaysayang arkong bato" } },
  { slug: "balangkas", name: "Balangkas", district: 1, psgc: "137504003" },
  { slug: "bignay", name: "Bignay", district: 1, psgc: "137504005" },
  { slug: "bisig", name: "Bisig", district: 1, psgc: "137504006" },
  { slug: "canumay-east", name: "Canumay East", district: 1, psgc: "137504033", aka: ["Canumay"] },
  { slug: "canumay-west", name: "Canumay West", district: 1, psgc: "137504007", aka: ["Canumay"] },
  { slug: "coloong", name: "Coloong", district: 1, psgc: "137504009" },
  { slug: "dalandanan", name: "Dalandanan", district: 1, psgc: "137504010", note: { en: "Valenzuela City Astrodome", fil: "Valenzuela City Astrodome" } },
  { slug: "isla", name: "Isla", district: 1, psgc: "137504012" },
  { slug: "lawang-bato", name: "Lawang Bato", district: 1, psgc: "137504013" },
  { slug: "lingunan", name: "Lingunan", district: 1, psgc: "137504014" },
  { slug: "mabolo", name: "Mabolo", district: 1, psgc: "137504015" },
  { slug: "malanday", name: "Malanday", district: 1, psgc: "137504016" },
  { slug: "malinta", name: "Malinta", district: 1, psgc: "137504017" },
  { slug: "palasan", name: "Palasan", district: 1, psgc: "137504021" },
  { slug: "pariancillo-villa", name: "Pariancillo Villa", district: 1, psgc: "137504022", note: { en: "Polo Church bell tower · Museo ni Dr. Pio Valenzuela", fil: "Kampanaryo ng Simbahan ng Polo · Museo ni Dr. Pio Valenzuela" } },
  { slug: "pasolo", name: "Pasolo", district: 1, psgc: "137504024" },
  { slug: "poblacion", name: "Poblacion", district: 1, psgc: "137504025" },
  { slug: "pulo", name: "Pulo", district: 1, psgc: "137504026", aka: ["Polo"], note: { en: "Formerly listed as Polo", fil: "Dating nakalista bilang Polo" } },
  { slug: "punturin", name: "Punturin", district: 1, psgc: "137504027" },
  { slug: "rincon", name: "Rincon", district: 1, psgc: "137504028" },
  { slug: "tagalag", name: "Tagalag", district: 1, psgc: "137504029" },
  { slug: "veinte-reales", name: "Veinte Reales", district: 1, psgc: "137504031", aka: ["Viente Reales"] },
  { slug: "wawang-pulo", name: "Wawang Pulo", district: 1, psgc: "137504032" },
  // District 2 (9)
  { slug: "bagbaguin", name: "Bagbaguin", district: 2, psgc: "137504002" },
  { slug: "gen-t-de-leon", name: "Gen. T. de Leon", district: 2, psgc: "137504011", aka: ["General T. de Leon", "GTDL"] },
  { slug: "karuhatan", name: "Karuhatan", district: 2, psgc: "137504008", note: { en: "City Hall · People's Park", fil: "City Hall · People's Park" } },
  { slug: "mapulang-lupa", name: "Mapulang Lupa", district: 2, psgc: "137504018" },
  { slug: "marulas", name: "Marulas", district: 2, psgc: "137504019", note: { en: "Museo ng Valenzuela · Fatima Shrine", fil: "Museo ng Valenzuela · Dambana ng Fatima" } },
  { slug: "maysan", name: "Maysan", district: 2, psgc: "137504020", note: { en: "PLV Maysan Campus", fil: "PLV Maysan Campus" } },
  { slug: "parada", name: "Parada", district: 2, psgc: "137504004" },
  { slug: "paso-de-blas", name: "Paso de Blas", district: 2, psgc: "137504023" },
  { slug: "ugong", name: "Ugong", district: 2, psgc: "137504030" },
];

export const DISTRICT_1 = BARANGAYS.filter((b) => b.district === 1);
export const DISTRICT_2 = BARANGAYS.filter((b) => b.district === 2);

export const OFFICIAL_BARANGAYS_URL = "https://valenzuela.gov.ph/barangays/";
