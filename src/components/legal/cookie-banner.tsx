"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
	acceptCookieConsent,
	clearGaCookiesClient,
	getCookieConsent,
	rejectCookieConsent,
	subscribeCookieConsent,
} from "@/lib/cookie-consent";
import styles from "./cookie-banner.module.css";

/** Banner de consentimiento: técnicas siempre; analítica solo si aceptas. */
export function CookieBanner() {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const sync = () => setVisible(!getCookieConsent());
		sync();
		return subscribeCookieConsent(() => sync());
	}, []);

	if (!visible) return null;

	return (
		<div
			className={styles.banner}
			role="dialog"
			aria-labelledby="isf-cookie-banner-title"
			aria-describedby="isf-cookie-banner-desc"
		>
			<div className={styles.inner}>
				<p id="isf-cookie-banner-desc" className={styles.copy}>
					<span id="isf-cookie-banner-title" className="sr-only">
						Uso de cookies
					</span>
					Usamos cookies técnicas necesarias para la sesión con PlayNotes y
					almacenamiento local para tu lista del festival. Si aceptas, también
					cookies analíticas (Google Analytics) para medir el uso de forma
					agregada. No usamos cookies de publicidad. La medición de Vercel Web
					Analytics no instala cookies y no depende de esta elección. Más
					detalle en la{" "}
					<Link href="/cookies" className={styles.link}>
						política de cookies
					</Link>{" "}
					y la{" "}
					<Link href="/privacidad" className={styles.link}>
						política de privacidad
					</Link>
					.
				</p>
				<div className={styles.actions}>
					<button
						type="button"
						className={styles.ghost}
						onClick={() => {
							rejectCookieConsent();
							clearGaCookiesClient();
							setVisible(false);
						}}
					>
						Rechazar
					</button>
					<button
						type="button"
						className={styles.button}
						onClick={() => {
							acceptCookieConsent();
							setVisible(false);
						}}
					>
						Aceptar
					</button>
				</div>
			</div>
		</div>
	);
}
