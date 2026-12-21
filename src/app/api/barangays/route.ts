import { BARANGAYS, OFFICIAL_BARANGAYS_URL } from "@/data/barangays";

export function GET() {
  return Response.json({
    source: [OFFICIAL_BARANGAYS_URL, "PSA Philippine Standard Geographic Code (PSGC)"],
    count: BARANGAYS.length,
    barangays: BARANGAYS.map(({ name, district, psgc, aka }) => ({ name, district, psgc, aka: aka ?? [] })),
  });
}
