// Read-only access to the existing PlayNotes public game catalogue.
// No service-role key, no writes, and no new database permissions are required.
type CatalogGame = { id: string; title: string; coverUrl: string | null; year: string | null };
const gameId = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function coverUrl(raw: unknown): string | null {
  if (typeof raw !== "string" || raw.length > 700) return null;
  try {
    const url = new URL(raw.startsWith("//") ? "https:" + raw : raw, "https://www.playnotes.es");
    const dbHost = new URL(process.env.CHRISTMAS_SUPABASE_URL || "https://invalid.example").hostname;
    if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
    if (url.hostname === "images.igdb.com" && url.pathname.startsWith("/igdb/image/upload/")) return url.href;
    if (url.hostname === dbHost && url.pathname.startsWith("/storage/v1/object/public/")) return url.href;
    if (["playnotes.es", "www.playnotes.es"].includes(url.hostname) && url.pathname.startsWith("/covers/")) return url.href;
    return null;
  } catch { return null; }
}

function mapRow(row: unknown): CatalogGame | null {
  if (!row || typeof row !== "object") return null;
  const r = row as Record<string, unknown>;
  if (typeof r.id !== "string" || !gameId.test(r.id) || typeof r.title !== "string" || !r.title.trim()) return null;
  return { id: r.id, title: r.title.trim().slice(0, 100), coverUrl: coverUrl(r.cover_url),
    year: typeof r.release_date === "string" && /^\d{4}-/.test(r.release_date) ? r.release_date.slice(0, 4) : null };
}

async function rows(params: Record<string, string>): Promise<CatalogGame[]> {
  const base = process.env.CHRISTMAS_SUPABASE_URL;
  const key = process.env.CHRISTMAS_SUPABASE_ANON_KEY;
  if (!base || !key) return [];
  const url = new URL(base.replace(/\/$/, "") + "/rest/v1/games");
  url.searchParams.set("select", "id,title,cover_url,release_date");
  for (const [name, value] of Object.entries(params)) url.searchParams.set(name, value);
  try {
    const response = await fetch(url, {
      headers: { apikey: key, Authorization: "Bearer " + key, Accept: "application/json" },
      next: { revalidate: 120 }, signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return [];
    const result: unknown = await response.json();
    return Array.isArray(result) ? result.map(mapRow).filter((row): row is CatalogGame => row !== null) : [];
  } catch { return []; }
}

export async function searchChristmasCatalog(raw: string): Promise<CatalogGame[]> {
  const query = raw.trim().slice(0, 75).replace(/[%_*\\]/g, "").trim();
  if (query.length < 3) return [];
  const results = await rows({ title: "ilike.*" + query + "*", order: "title.asc", limit: "25" });
  const q = query.toLocaleLowerCase("es");
  const score = (title: string) => {
    const t = title.toLocaleLowerCase("es");
    return t === q ? 0 : t.startsWith(q) ? 1 : 2;
  };
  return results.sort((a, b) => score(a.title) - score(b.title)).slice(0, 8);
}

export async function getChristmasCatalogGame(id: unknown): Promise<CatalogGame | null> {
  if (typeof id !== "string" || !gameId.test(id)) return null;
  return (await rows({ id: "eq." + id, limit: "1" }))[0] || null;
}
