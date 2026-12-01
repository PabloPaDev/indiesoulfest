"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
	GA_CONSENT_DENIED,
	GA_CONSENT_GRANTED,
	buildGaBootstrap,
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
		dataLayer?: unknown[];
		gtag?: (...args: unknown[]) => void;
		__isfGaSrc?: boolean;
	}
}

/**
 * GA4 solo tras aceptar. El consentimiento entra en dataLayer antes de
 * gtag.js; el page_view se envía después, cuando gtag ya existe.
 */
export function IsfGoogleAnalytics() {
	const gaId = getGaMeasurementId();
	const pathname = usePathname();
	const [allowed, setAllowed] = useState(false);
	const enabled = isGaMeasurementId(gaId);

	useEffect(() => {
		if (!enabled) return;

		const sync = () => {
			const ok = hasAcceptedAnalytics();
			setAllowed(ok);
			if (!ok) {
				clearGaCookiesClient();
				window.gtag?.("consent", "update", GA_CONSENT_DENIED);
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
	}, [enabled]);

	useEffect(() => {
		if (!allowed || !enabled) return;
		const path = sanitizeGaPagePath(pathname);
		let cancelled = false;

		const send = () => {
			if (cancelled || typeof window.gtag !== "function") return false;
			window.gtag("consent", "update", GA_CONSENT_GRANTED);
			window.gtag("config", gaId, {
				page_path: path,
				page_location: `${window.location.origin}${path}`,
				allow_google_signals: false,
				allow_ad_personalization_signals: false,
			});
			return true;
		};

		if (send()) {
			return () => {
				cancelled = true;
			};
		}

		const timer = window.setInterval(() => {
			if (send()) window.clearInterval(timer);
		}, 50);
		const stop = window.setTimeout(() => window.clearInterval(timer), 8000);
		return () => {
			cancelled = true;
			window.clearInterval(timer);
			window.clearTimeout(stop);
		};
	}, [allowed, enabled, gaId, pathname]);

	if (!allowed || !enabled) return null;

	return (
		<Script id="isf-ga-bootstrap" strategy="afterInteractive">
			{buildGaBootstrap(gaId)}
		</Script>
	);
}
