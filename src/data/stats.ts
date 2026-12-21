export const POPULATION_2024 = 725_173;

export const POPULATION_SOURCE = {
  label: "PSA 2024 Census of Population (POPCEN)",
  url: "https://psa.gov.ph/content/2024-census-population-popcen-population-counts-declared-official-president",
};

export const BARANGAY_COUNT = 33;
export const DISTRICT_COUNTS = { 1: 24, 2: 9 } as const;

export const formatNumber = (n: number) => n.toLocaleString("en-US");
