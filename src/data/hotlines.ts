import type { Localized } from "@/lib/i18n/types";

export type HotlineNumber = {
  display: string;
  /** E.164 number for tel: links. Metro Manila landlines use the +63 2 area code. */
  tel: string;
};

export type HotlineAgency = {
  id: string;
  name: Localized;
  short: Localized;
  detail: Localized;
  kind: "alert" | "police" | "fire" | "hospital" | "medical" | "city" | "social";
  numbers: HotlineNumber[];
  note?: Localized;
};

/**
 * Every number below is listed on the official City Government of Valenzuela
 * website: https://valenzuela.gov.ph/emergency-hotlines/ and the homepage
 * "Emergency Hotlines" panel (https://valenzuela.gov.ph/).
 */
export const HOTLINE_SOURCE_URL = "https://valenzuela.gov.ph/emergency-hotlines/";

const landline = (n: string): HotlineNumber => ({
  display: n,
  tel: `+632${n.replace(/\D/g, "")}`,
});

const mobile = (n: string): HotlineNumber => ({
  display: n,
  tel: `+63${n.replace(/\D/g, "").slice(1)}`,
});

export const HOTLINES: HotlineAgency[] = [
  {
    id: "cdrrmo",
    name: { en: "ALERT Center / CDRRMO", fil: "ALERT Center / CDRRMO" },
    short: { en: "ALERT / CDRRMO", fil: "ALERT / CDRRMO" },
    detail: {
      en: "City Disaster Risk Reduction & Management Office",
      fil: "Tanggapan sa Pagbabawas ng Panganib at Pamamahala ng Sakuna",
    },
    kind: "alert",
    numbers: [landline("8352-5000"), landline("8292-1405"), mobile("0919 009 4045"), mobile("0917 881 1639")],
  },
  {
    id: "police",
    name: { en: "Valenzuela City Police Station", fil: "Valenzuela City Police Station" },
    short: { en: "Police", fil: "Pulis" },
    detail: { en: "Main Station", fil: "Pangunahing Istasyon" },
    kind: "police",
    numbers: [landline("8352-4000"), mobile("0906 419 7676"), mobile("0998 598 7868")],
  },
  {
    id: "fire",
    name: { en: "Valenzuela City Fire Station", fil: "Valenzuela City Fire Station" },
    short: { en: "Fire", fil: "Bumbero" },
    detail: { en: "Bureau of Fire Protection – Valenzuela", fil: "Bureau of Fire Protection – Valenzuela" },
    kind: "fire",
    numbers: [landline("8292-3519")],
  },
  {
    id: "emergency-hospital",
    name: { en: "Valenzuela City Emergency Hospital", fil: "Valenzuela City Emergency Hospital" },
    short: { en: "Emergency Hospital", fil: "Emergency Hospital" },
    detail: { en: "City-run emergency hospital", fil: "Pampublikong emergency hospital ng lungsod" },
    kind: "hospital",
    numbers: [landline("8352-6000")],
  },
  {
    id: "vmc",
    name: { en: "Valenzuela Medical Center", fil: "Valenzuela Medical Center" },
    short: { en: "Medical Center", fil: "Medical Center" },
    detail: { en: "Hospital", fil: "Ospital" },
    kind: "medical",
    numbers: [landline("8294-6711")],
  },
  {
    id: "city-hall",
    name: { en: "Valenzuela City Hall (trunkline)", fil: "Valenzuela City Hall (trunkline)" },
    short: { en: "City Hall", fil: "City Hall" },
    detail: { en: "MacArthur Highway, Karuhatan", fil: "MacArthur Highway, Karuhatan" },
    kind: "city",
    numbers: [landline("8352-1000")],
  },
  {
    id: "cswdo",
    name: { en: "City Social Welfare & Development Office (CSWDO)", fil: "City Social Welfare & Development Office (CSWDO)" },
    short: { en: "CSWDO", fil: "CSWDO" },
    detail: { en: "Via City Hall trunkline", fil: "Sa trunkline ng City Hall" },
    kind: "social",
    numbers: [landline("8352-1000")],
    note: { en: "Locals 1103 / 1105 / 1129", fil: "Local 1103 / 1105 / 1129" },
  },
];

export const hotline = (id: string) => {
  const found = HOTLINES.find((h) => h.id === id);
  if (!found) throw new Error(`Unknown hotline: ${id}`);
  return found;
};

/** The four primary lines featured in the Emergency & Safety Hub. */
export const PRIMARY_HOTLINES = ["cdrrmo", "police", "fire", "emergency-hospital"].map(hotline);

export const ALERT_NUMBER = hotline("cdrrmo").numbers[0];
