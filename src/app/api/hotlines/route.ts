import { HOTLINES, HOTLINE_SOURCE_URL } from "@/data/hotlines";

export function GET() {
  return Response.json({
    source: HOTLINE_SOURCE_URL,
    hotlines: HOTLINES.map((h) => ({ id: h.id, name: h.name.en, detail: h.detail.en, note: h.note?.en, numbers: h.numbers })),
  });
}
