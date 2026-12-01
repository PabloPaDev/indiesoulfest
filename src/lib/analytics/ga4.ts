/**
 * Google Analytics 4 (gtag) — medición agregada de tráfico.
 * No enviar correos, nombres ni otros PII.
 *
 * Importante: leer `process.env.NEXT_PUBLIC_GA_ID` de forma estática
 * para que Next lo inlinee en el bundle cliente en build.
 */

/** ID de medición desde `NEXT_PUBLIC_GA_ID`. Vacío → GA desactivado. */
export function getGaMeasurementId(): string {
	const raw = process.env.NEXT_PUBLIC_GA_ID;
	if (raw == null) return "";
	return String(raw).trim();
}

export function isGaMeasurementId(id: string | null | undefined): boolean {
	if (!id) return false;
	return /^G-[A-Z0-9]+$/i.test(id.trim());
}

export function isGa4Enabled(): boolean {
	return isGaMeasurementId(getGaMeasurementId());
}

/**
 * Ruta segura para page_path: pathname sin query/hash
 * (evita tokens o datos sensibles en la URL).
 */
export function sanitizeGaPagePath(pathname: string | null | undefined): string {
	if (!pathname || typeof pathname !== "string") return "/";
	const path = pathname.split("?")[0]?.split("#")[0] ?? "/";
	return path.startsWith("/") ? path : `/${path}`;
}
