/**
 * Vercel Web Analytics no usa cookies. Este recorte solo evita que la
 * URL enviada lleve query o hash (códigos OAuth, motivos de error, anclas).
 * La vista en sí la emite una sola vez el componente de `@vercel/analytics/next`.
 */

type VercelAnalyticsEvent = {
	url: string;
};

/** Quita parámetros y anclas. Conserva el origen si la URL es absoluta. */
export function stripVercelAnalyticsUrl(raw: string): string {
	const value = typeof raw === "string" ? raw.trim() : "";
	if (!value) return "/";

	try {
		const absolute = value.startsWith("http://") || value.startsWith("https://");
		const url = new URL(value, "https://indiesoulfest.local");
		url.search = "";
		url.hash = "";
		if (!absolute) return url.pathname || "/";
		return url.toString();
	} catch {
		const path = value.split("?")[0]?.split("#")[0] ?? "/";
		if (path.startsWith("/") || path.includes("://")) return path || "/";
		return `/${path}`;
	}
}

export function redactVercelAnalyticsEvent<T extends VercelAnalyticsEvent>(
	event: T,
): T {
	return {
		...event,
		url: stripVercelAnalyticsUrl(event.url),
	};
}
