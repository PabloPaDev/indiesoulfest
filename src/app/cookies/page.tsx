import type { Metadata } from "next";
import { CookieNoticeControls } from "@/components/legal/cookie-notice-controls";
import { LegalPage, LegalSection } from "@/components/legal/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
	title: "Cookies",
	description: `Política de cookies de ${siteConfig.name} ${siteConfig.editionYear}.`,
	alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
	return (
		<LegalPage
			title="Cookies"
			updated="2 de diciembre de 2026"
			activeHref="/cookies"
		>
			<LegalSection title="1. Qué son">
				<p>
					Las cookies y tecnologías similares (como el almacenamiento local del
					navegador) permiten recordar preferencias, mantener sesiones o medir
					el uso del sitio.
				</p>
			</LegalSection>

			<LegalSection title="2. Qué usamos en Indie Soul Fest">
				<p>
					Empleamos cookies y almacenamiento{" "}
					<strong>técnicos / necesarios</strong> para operar el festival y, solo
					si das tu consentimiento, cookies{" "}
					<strong>analíticas</strong> de Google Analytics 4. No instalamos
					cookies propias de publicidad. La medición de audiencia de Vercel Web
					Analytics no usa cookies y no depende de esa elección.
				</p>
				<ul>
					<li>
						<strong>Cookies de sesión PlayNotes (httpOnly):</strong>{" "}
						<code>isf_at</code>, <code>isf_rt</code>, <code>isf_csrf</code>,{" "}
						<code>isf_user</code> y, durante el login,{" "}
						<code>isf_oauth_state</code> / <code>isf_oauth_verifier</code>.
						Sirven para autenticar la lista del festival cuando vinculas tu
						cuenta.
					</li>
					<li>
						<strong>Almacenamiento local:</strong> la lista de juegos («Mi
						lista»), el aviso de bienvenida, reseñas de demo en el dispositivo y
						tu elección de consentimiento de cookies.
					</li>
					<li>
						<strong>Analítica con cookies (opcional):</strong> si aceptas,
						Google Analytics 4 (gtag) mide visitas y navegación entre páginas de
						forma agregada (cookies <code>_ga</code> / <code>_ga_*</code>). IP
						anonimizada; sin señales publicitarias de Google. Puedes rechazarlas
						o retirar el consentimiento en cualquier momento.
					</li>
					<li>
						<strong>Audiencia sin cookies:</strong> Vercel Web Analytics mide
						visitas agregadas sin instalar cookies ni leer identificadores del
						navegador. Registra la ruta (sin parámetros ni anclas), el origen de
						la visita, el dispositivo y una ubicación aproximada. El hash de la
						visita caduca a las 24 horas. Es independiente de «Aceptar» y
						«Rechazar», que solo afectan a Google Analytics.
					</li>
					<li>
						<strong>Proveedores embebidos:</strong> al reproducir tráilers de
						YouTube o abrir demos en Steam/itch.io, esos servicios pueden
						colocar sus propias cookies bajo sus políticas.
					</li>
				</ul>
			</LegalSection>

			<LegalSection title="3. Finalidad">
				<p>
					Operar el festival, recordar tu selección local, permitir el acceso
					autenticado vía PlayNotes y entender el uso del sitio de forma
					agregada: con tu consentimiento, mediante las cookies de Google
					Analytics; y, sin cookies, mediante Vercel Web Analytics. El
					alojamiento (Vercel) puede generar además registros técnicos de
					seguridad y funcionamiento.
				</p>
			</LegalSection>

			<LegalSection title="4. Base y consentimiento">
				<p>
					Las cookies técnicas son necesarias para las funciones que elijas
					(sesión y seguridad). Las cookies analíticas de Google solo se cargan
					si pulsas «Aceptar» en el banner o aquí abajo. «Rechazar» las bloquea
					y puedes cambiar de opinión en cualquier momento. Esa elección no
					activa ni detiene Vercel Web Analytics, porque no instala cookies.
				</p>
				<CookieNoticeControls />
			</LegalSection>

			<LegalSection title="5. Cómo gestionarlas">
				<p>
					Puedes borrar cookies y datos de sitio desde la configuración de tu
					navegador. Si eliminas el almacenamiento local, se perderá «Mi lista»
					del festival y tu elección de consentimiento en ese dispositivo.
				</p>
				<p>
					Para cookies de PlayNotes, Google, YouTube, Steam u otros terceros,
					consulta sus propias políticas.
				</p>
			</LegalSection>

			<LegalSection title="6. Más información">
				<p>
					Consulta también la{" "}
					<a href="/privacidad">política de privacidad</a> y el{" "}
					<a href="/legal">aviso legal</a>. Contacto:{" "}
					<a href={`mailto:${siteConfig.contactEmail}`}>
						{siteConfig.contactEmail}
					</a>
					.
				</p>
			</LegalSection>
		</LegalPage>
	);
}
