import { ALL_PHOTOS } from "@/data/attributions";

export function GET() {
  return Response.json({ source: "Wikimedia Commons", photos: ALL_PHOTOS });
}
