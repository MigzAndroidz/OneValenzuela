import type { Localized } from "@/lib/i18n/types";

export type DataSource = {
  name: string;
  publisher: string;
  url: string;
  description: Localized;
  group: "census" | "city" | "national" | "media";
};

export const DATA_SOURCES: DataSource[] = [
  {
    name: "2024 Census of Population (POPCEN)",
    publisher: "Philippine Statistics Authority",
    url: "https://psa.gov.ph/content/2024-census-population-popcen-population-counts-declared-official-president",
    description: {
      en: "Official 2024 population counts, declared official on July 17, 2025. Source of Valenzuela's 725,173 residents.",
      fil: "Opisyal na bilang ng populasyon noong 2024, idineklarang opisyal noong Hulyo 17, 2025. Pinagmulan ng 725,173 residente ng Valenzuela.",
    },
    group: "census",
  },
  {
    name: "Philippine Standard Geographic Code (PSGC)",
    publisher: "Philippine Statistics Authority",
    url: "https://psa.gov.ph/classification/psgc",
    description: {
      en: "Official geographic codes for every region, city and barangay — used for the 33 barangay codes on this portal.",
      fil: "Opisyal na geographic code ng bawat rehiyon, lungsod at barangay — ginamit para sa code ng 33 barangay sa portal na ito.",
    },
    group: "census",
  },
  {
    name: "Valenzuela City official website",
    publisher: "City Government of Valenzuela",
    url: "https://valenzuela.gov.ph/",
    description: {
      en: "Official city portal: emergency hotlines, barangays, landmarks, Citizen's Charter and online services.",
      fil: "Opisyal na portal ng lungsod: emergency hotline, barangay, palatandaan, Citizen's Charter at online services.",
    },
    group: "city",
  },
  {
    name: "Local Budget & Full Disclosure",
    publisher: "City Government of Valenzuela",
    url: "https://valenzuela.gov.ph/local-budget/",
    description: {
      en: "Annual budget reports, fund utilization and financial statements published by the city.",
      fil: "Taunang ulat ng budget, paggamit ng pondo at financial statement na inilathala ng lungsod.",
    },
    group: "city",
  },
  {
    name: "Planning and Development Tools",
    publisher: "City Government of Valenzuela",
    url: "https://valenzuela.gov.ph/planning-and-development-documents/",
    description: {
      en: "City planning and development documents.",
      fil: "Mga dokumento sa pagpaplano at pagpapaunlad ng lungsod.",
    },
    group: "city",
  },
  {
    name: "Department of Public Works and Highways",
    publisher: "DPWH",
    url: "https://www.dpwh.gov.ph/",
    description: {
      en: "National infrastructure projects, including flood control and road works.",
      fil: "Pambansang proyektong imprastraktura, kasama ang flood control at kalsada.",
    },
    group: "national",
  },
  {
    name: "PhilGEPS",
    publisher: "Philippine Government Electronic Procurement System",
    url: "https://philgeps.gov.ph/",
    description: {
      en: "Government procurement notices and awards, including those of the City Government of Valenzuela.",
      fil: "Mga abiso at award sa procurement ng gobyerno, kasama ang sa Pamahalaang Lungsod ng Valenzuela.",
    },
    group: "national",
  },
  {
    name: "PAGASA",
    publisher: "DOST-PAGASA",
    url: "https://bagong.pagasa.dost.gov.ph/",
    description: {
      en: "Official weather forecasts, rainfall and flood advisories. This portal does not republish live readings.",
      fil: "Opisyal na taya ng panahon, rainfall at flood advisory. Hindi muling inilalathala ng portal na ito ang live na datos.",
    },
    group: "national",
  },
  {
    name: "Open Data Philippines",
    publisher: "data.gov.ph",
    url: "https://data.gov.ph/",
    description: {
      en: "National open government data portal.",
      fil: "Pambansang open data portal ng pamahalaan.",
    },
    group: "national",
  },
  {
    name: "Wikimedia Commons — Valenzuela, Metro Manila",
    publisher: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/Category:Valenzuela,_Metro_Manila",
    description: {
      en: "Freely licensed photographs of Valenzuela, including every landmark photo used on this portal.",
      fil: "Malayang lisensiyadong larawan ng Valenzuela, kasama ang lahat ng larawang ginamit sa portal na ito.",
    },
    group: "media",
  },
];
