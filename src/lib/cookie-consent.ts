/** Consentimiento de cookies analíticas (GA4). Las técnicas no requieren opt-in. */

export const COOKIE_CONSENT_STORAGE_KEY = "isf.cookie-consent.v1";
export const COOKIE_CONSENT_ACCEPTED = "accepted";
export const COOKIE_CONSENT_REJECTED = "rejected";
export const COOKIE_CONSENT_CHANGE_EVENT = "isf-cookie-consent";

/** Clave antigua del aviso «Entendido» (sin analítica). */
const LEGACY_NOTICE_KEY = "isf.cookie-notice.v1";

export type CookieConsentValue =
	| typeof COOKIE_CONSENT_ACCEPTED
	| typeof COOKIE_CONSENT_REJECTED;

export function isCookieConsentValue(
	raw: string | null | undefined,
): raw is CookieConsentValue {
	return raw === COOKIE_CONSENT_ACCEPTED || raw === COOKIE_CONSENT_REJECTED;
}

export function getCookieConsent(): string | null {
	if (typeof window === "undefined") return null;
	migrateLegacyNotice();
	return window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
}

export function hasAcceptedAnalytics(): boolean {
	return getCookieConsent() === COOKIE_CONSENT_ACCEPTED;
}

export function setCookieConsent(value: CookieConsentValue): void {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, value);
	window.localStorage.removeItem(LEGACY_NOTICE_KEY);
	window.dispatchEvent(
		new CustomEvent(COOKIE_CONSENT_CHANGE_EVENT, { detail: { value } }),
	);
}

export function acceptCookieConsent(): void {
	setCookieConsent(COOKIE_CONSENT_ACCEPTED);
}

export function rejectCookieConsent(): void {
	setCookieConsent(COOKIE_CONSENT_REJECTED);
}

export function resetCookieConsent(): void {
	if (typeof window === "undefined") return;
	window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
	window.localStorage.removeItem(LEGACY_NOTICE_KEY);
	window.dispatchEvent(
		new CustomEvent(COOKIE_CONSENT_CHANGE_EVENT, { detail: { value: null } }),
	);
}

export function subscribeCookieConsent(
	listener: (value: CookieConsentValue | null) => void,
): () => void {
	if (typeof window === "undefined") return () => undefined;

	const onStorage = (event: StorageEvent) => {
		if (event.key !== COOKIE_CONSENT_STORAGE_KEY) return;
		listener(isCookieConsentValue(event.newValue) ? event.newValue : null);
	};

	const onCustom = (event: Event) => {
		const detail = (event as CustomEvent<{ value?: string | null }>).detail;
		const value = detail?.value;
		listener(isCookieConsentValue(value) ? value : null);
	};

	window.addEventListener("storage", onStorage);
	window.addEventListener(COOKIE_CONSENT_CHANGE_EVENT, onCustom);
	return () => {
		window.removeEventListener("storage", onStorage);
		window.removeEventListener(COOKIE_CONSENT_CHANGE_EVENT, onCustom);
	};
}

/** Borra cookies típicas de GA en este dominio (retirada de consentimiento). */
export function clearGaCookiesClient(): void {
	if (typeof document === "undefined") return;
	const names = document.cookie
		.split(";")
		.map((part) => part.trim().split("=")[0] ?? "");
	const hosts = [
		window.location.hostname,
		`.${window.location.hostname}`,
		".indiesoulfest.com",
	];
	for (const name of names) {
		if (!name.startsWith("_ga") && name !== "_gid" && name !== "_gat") continue;
		for (const domain of hosts) {
			document.cookie = `${name}=; Path=/; Max-Age=0; Domain=${domain}`;
		}
		document.cookie = `${name}=; Path=/; Max-Age=0`;
	}
}

function migrateLegacyNotice(): void {
	if (typeof window === "undefined") return;
	if (window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY)) return;
	if (window.localStorage.getItem(LEGACY_NOTICE_KEY) !== "acknowledged") return;
	// Aviso previo ≠ consentimiento analítico: pedir de nuevo.
	window.localStorage.removeItem(LEGACY_NOTICE_KEY);
}
