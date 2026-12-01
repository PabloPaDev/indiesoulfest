/**
 * Google Analytics 4 (gtag) — medición agregada de tráfico.
 * No enviar correos, nombres ni otros PII.
 *
 * Importante: leer `process.env.NEXT_PUBLIC_GA_ID` de forma estática
 * para que Next lo inlinee en el bundle cliente en build.
 */

/**
 * ID de medición del flujo web (gtag). No es el número de propiedad
 * de la URL de Analytics (`p16454653289`).
 */
export const GA_MEASUREMENT_ID = "G-04C93DRMKK";

/**
 * ID efectivo para gtag.
 * Cadena vacía desactiva la medición en ese entorno.
 * Si el valor no tiene forma `G-…` (por ejemplo el número de propiedad),
 * se ignora y se usa el ID de medición público.
 */
export function getGaMeasurementId(): string {
	const raw = process.env.NEXT_PUBLIC_GA_ID;
	if (raw == null) return GA_MEASUREMENT_ID;
	const fromEnv = String(raw).trim();
	if (fromEnv === "") return "";
	if (isGaMeasurementId(fromEnv)) return fromEnv;
	return GA_MEASUREMENT_ID;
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
