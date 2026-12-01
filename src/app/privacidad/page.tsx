import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
	title: "Privacidad",
	description: `Política de privacidad de ${siteConfig.name} ${siteConfig.editionYear}.`,
	alternates: { canonical: "/privacidad" },
};

export default function PrivacyPage() {
	return (
		<LegalPage
			title="Privacidad"
			updated="30 de noviembre de 2026"
			activeHref="/privacidad"
		>
			<LegalSection title="1. Responsable">
				<p>
					El tratamiento de datos asociado a {siteConfig.name} es responsabilidad
					de los organizadores del festival ({siteConfig.organizers}).
				</p>
				<p>
					Contacto:{" "}
					<a href={`mailto:${siteConfig.contactEmail}`}>
						{siteConfig.contactEmail}
					</a>
					.
				</p>
				<p>
					Sitio:{" "}
					<a href={`https://${siteConfig.publicDomain}`}>
						{siteConfig.publicDomain}
					</a>
					.
				</p>
			</LegalSection>

			<LegalSection title="2. Qué datos tratamos">
				<p>En este sitio, de forma habitual, pueden tratarse:</p>
				<ul>
					<li>
						Datos técnicos mínimos de navegación (dirección IP, tipo de
						navegador, páginas visitadas) cuando el alojamiento o la
						infraestructura los registren por seguridad y funcionamiento.
					</li>
					<li>
						La lista de juegos y preferencias locales, guardadas en tu
						navegador.
					</li>
					<li>
						El texto de una reseña de demo, si decides publicarla. No pedimos
						nombre. Quien abra la ficha puede leerla, y desde el mismo navegador
						puedes editarla o borrarla.
					</li>
					<li>
						Si inicias sesión o usas funciones de cuenta a través de PlayNotes,
						datos de sesión (tokens y perfil básico) en cookies técnicas del
						festival, y el resto de datos de cuenta en PlayNotes conforme a su
						propia política de privacidad.
					</li>
				</ul>
			</LegalSection>

			<LegalSection title="3. Finalidades">
				<ul>
					<li>Mostrar el festival, catálogo y demos.</li>
					<li>
						Recordar tu selección local de juegos y mostrar las reseñas de las
						demos a quien visite la ficha.
					</li>
					<li>
						Permitir, si lo eliges, continuar la experiencia en PlayNotes
						(wishlist, biblioteca u otras funciones de esa plataforma).
					</li>
					<li>Mantener la seguridad y el rendimiento del sitio.</li>
				</ul>
			</LegalSection>

			<LegalSection title="4. Base jurídica">
				<p>
					El tratamiento se basa, según el caso, en el interés legítimo de
					ofrecer el festival digital, en la ejecución de medidas
					precontractuales o de servicio cuando usas funciones de cuenta, y en
					tu consentimiento cuando sea necesario (por ejemplo, cookies
					analíticas de Google Analytics o cookies de terceros embebidos).
				</p>
			</LegalSection>

			<LegalSection title="5. Conservación">
				<p>
					Los registros técnicos se conservan el tiempo necesario para seguridad
					y operación. La lista local permanece en tu dispositivo hasta que la
					borres. La reseña publicada permanece en el festival hasta que la
					borres desde el mismo navegador. Las cookies de sesión con PlayNotes
					caducan según su vigencia o al cerrar sesión. Las cookies analíticas,
					si las aceptaste, siguen la retención configurada en Google Analytics
					hasta que retires el consentimiento o las borres.
				</p>
			</LegalSection>

			<LegalSection title="6. Destinatarios">
				<p>
					Pueden intervenir proveedores de alojamiento y CDN (actualmente
					Vercel) estrictamente necesarios para operar el sitio. Si aceptas
					cookies analíticas, Google (Analytics 4) trata datos de uso agregados
					conforme a su política. Los enlaces a Steam, itch.io, YouTube u otros
					servicios implican que esos terceros traten datos bajo sus propias
					políticas cuando interactúas con ellos.
				</p>
				<p>
					PlayNotes es un destinatario relevante si usas login o guardado de
					listas en esa plataforma:{" "}
					<a
						href={siteConfig.playnotesUrl}
						rel="noopener noreferrer"
						target="_blank"
					>
						playnotes.es
					</a>
					.
				</p>
			</LegalSection>

			<LegalSection title="7. Derechos">
				<p>
					Puedes solicitar acceso, rectificación, supresión, oposición,
					limitación u portabilidad cuando proceda, escribiendo a{" "}
					<a href={`mailto:${siteConfig.contactEmail}`}>
						{siteConfig.contactEmail}
					</a>
					. También puedes reclamar ante la Agencia Española de Protección de
					Datos (AEPD).
				</p>
			</LegalSection>

			<LegalSection title="8. Cookies">
				<p>
					El detalle sobre cookies y almacenamiento local está en la{" "}
					<a href="/cookies">política de cookies</a>.
				</p>
			</LegalSection>

			<LegalSection title="9. Menores">
				<p>
					El festival está dirigido a público general interesado en videojuegos.
					Si eres menor, utiliza el sitio con supervisión de un adulto cuando
					proceda según tu país.
				</p>
			</LegalSection>
		</LegalPage>
	);
}
