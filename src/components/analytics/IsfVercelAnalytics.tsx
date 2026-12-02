"use client";

import { Analytics } from "@vercel/analytics/next";
import { redactVercelAnalyticsEvent } from "@/lib/analytics/vercel";

/**
 * Vercel Web Analytics, independiente del consentimiento de GA4.
 * No instala cookies: el visitante es un hash de la petición, descartado a las 24 h.
 *
 * Un solo `<Analytics />`. El binding de Next desactiva el auto-track del script
 * y emite una pageview por ruta (carga y cada cambio de pathname). No llamar
 * a `pageview` ni a `track` desde aquí: duplicaría la vista.
 */
export function IsfVercelAnalytics() {
	return <Analytics beforeSend={redactVercelAnalyticsEvent} />;
}
