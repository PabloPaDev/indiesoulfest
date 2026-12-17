import { searchChristmasCatalog } from "@/lib/navidad/catalog";
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q") || "";
  const games = await searchChristmasCatalog(q);
  return Response.json({ games }, { headers: {
    "Cache-Control": "public, max-age=30, s-maxage=120, stale-while-revalidate=300",
    "X-Content-Type-Options": "nosniff",
  } });
}
