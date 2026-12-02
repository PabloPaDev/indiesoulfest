"use client";

import { useEffect, useState } from "react";
import {
	COOKIE_CONSENT_ACCEPTED,
	COOKIE_CONSENT_REJECTED,
	acceptCookieConsent,
	clearGaCookiesClient,
	getCookieConsent,
	rejectCookieConsent,
	subscribeCookieConsent,
} from "@/lib/cookie-consent";
import styles from "./cookie-notice-controls.module.css";

/** Gestionar / retirar consentimiento analítico desde /cookies. */
export function CookieNoticeControls() {
	const [consent, setConsent] = useState<string | null>(null);

	useEffect(() => {
		setConsent(getCookieConsent());
		return subscribeCookieConsent((value) => setConsent(value));
	}, []);

	const status =
		consent === COOKIE_CONSENT_ACCEPTED
			? "Has aceptado las cookies analíticas de Google."
			: consent === COOKIE_CONSENT_REJECTED
				? "Has rechazado las cookies analíticas de Google."
				: "Aún no has elegido. El banner aparece al visitar el sitio.";

	return (
		<div className={styles.box}>
			<p className={styles.status}>{status}</p>
			<div className={styles.actions}>
				<button
					type="button"
					className={styles.primary}
					onClick={() => {
						acceptCookieConsent();
						setConsent(COOKIE_CONSENT_ACCEPTED);
					}}
				>
					Aceptar analítica
				</button>
				<button
					type="button"
					className={styles.secondary}
					onClick={() => {
						rejectCookieConsent();
						clearGaCookiesClient();
						setConsent(COOKIE_CONSENT_REJECTED);
					}}
				>
					Retirar consentimiento
				</button>
			</div>
		</div>
	);
}
