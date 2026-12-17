import type { Metadata } from "next";
import ChristmasClient from "./christmas-client";
export const metadata: Metadata = {
 title: { absolute: "Tu árbol gamer · PlayNotes" },
 description: "Crea tu árbol navideño sin cuenta y deja que tus amigos te recomienden videojuegos. Abre tus regalos el 25 de diciembre.",
 alternates: { canonical: "/navidad" },
 openGraph: { title: "Tu árbol gamer · PlayNotes", description: "Recomienda un videojuego o deja un regalo de Navidad.", url: "/navidad", type: "website", images: ["/navidad-assets/og.png"] },
 twitter: { card: "summary_large_image", title: "Tu árbol gamer · PlayNotes", description: "Deja que tus amigos llenen tu árbol de videojuegos.", images: ["/navidad-assets/og.png"] },
};
export default function NavidadPage() { return <><link rel="stylesheet" href="/navidad-assets/app.css?v=3" precedence="navidad" /><ChristmasClient /></>; }
