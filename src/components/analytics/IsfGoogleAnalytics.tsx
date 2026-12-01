"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
	getGaMeasurementId,
	isGaMeasurementId,
	sanitizeGaPagePath,
} from "@/lib/analytics/ga4";
import {
	COOKIE_CONSENT_ACCEPTED,
	clearGaCookiesClient,
	hasAcceptedAnalytics,
	subscribeCookieConsent,
} from "@/lib/cookie-consent";

declare global {
	interface Window {
		gtag?: (...args: unknown[]) => void;
	}
}

/**
 * GA4 vía `@next/third-parties/google`.
 * Solo monta tras consentimiento. El primer `page_view` lo envía
 * `GoogleAnalytics` (`gtag('config')`); las rutas siguientes se
 * registran con `gtag('config', …, { page_path })` sin duplicar el inicial.
 */
export function IsfGoogleAnalytics() {
	const gaId = getGaMeasurementId();
	const pathname = usePathname();
	const [allowed, setAllowed] = useState(false);
	const skipInitialPageView = useRef(true);

	useEffect(() => {
		if (!isGaMeasurementId(gaId)) {
			setAllowed(false);
			return;
		}

		const sync = () => {
			const ok = hasAcceptedAnalytics();
			setAllowed(ok);
			if (!ok) {
				skipInitialPageView.current = true;
				clearGaCookiesClient();
				try {
					window.gtag?.("consent", "update", {
						analytics_storage: "denied",
						ad_storage: "denied",
						ad_user_data: "denied",
						ad_personalization: "denied",
					});
				} catch {
					// ignore
				}
			}
		};

		sync();
		return subscribeCookieConsent((value) => {
			if (value === COOKIE_CONSENT_ACCEPTED) {
				setAllowed(true);
				return;
			}
			sync();
		});
	}, [gaId]);

	useEffect(() => {
		if (!allowed || !isGaMeasurementId(gaId)) return;
		try {
			window.gtag?.("set", {
				anonymize_ip: true,
				allow_google_signals: false,
				allow_ad_personalization_signals: false,
			});
			window.gtag?.("consent", "update", {
				analytics_storage: "granted",
				ad_storage: "denied",
				ad_user_data: "denied",
				ad_personalization: "denied",
			});
		} catch {
			// ignore
		}
	}, [allowed, gaId]);

	useEffect(() => {
		if (!allowed || !isGaMeasurementId(gaId)) return;
		if (skipInitialPageView.current) {
			skipInitialPageView.current = false;
			return;
		}
		const pagePath = sanitizeGaPagePath(pathname);
		try {
			window.gtag?.("config", gaId, {
				page_path: pagePath,
				anonymize_ip: true,
				allow_google_signals: false,
				allow_ad_personalization_signals: false,
			});
		} catch {
			// ignore
		}
	}, [allowed, gaId, pathname]);

	if (!allowed || !isGaMeasurementId(gaId)) return null;

	return <GoogleAnalytics gaId={gaId} />;
}
