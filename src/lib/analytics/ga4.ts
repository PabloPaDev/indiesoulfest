/**
 * Google Analytics 4 (gtag) — medición agregada de tráfico.
 * No enviar correos, nombres ni otros PII.
 */

/** ID de medición desde `NEXT_PUBLIC_GA_ID`. Vacío → GA desactivado. */
export function getGaMeasurementId(
	env: NodeJS.ProcessEnv | Record<string, string | undefined> = process.env,
): string {
	const raw = env.NEXT_PUBLIC_GA_ID;
	if (raw == null) return "";
	return String(raw).trim();
}

export function isGaMeasurementId(id: string | null | undefined): boolean {
	if (!id) return false;
	return /^G-[A-Z0-9]+$/i.test(id.trim());
}

export function isGa4Enabled(
	env: NodeJS.ProcessEnv | Record<string, string | undefined> = process.env,
): boolean {
	return isGaMeasurementId(getGaMeasurementId(env));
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
