import type { Metadata } from "next";
import ChristmasClient from "./christmas-client";
export const metadata: Metadata = {
 title: { absolute: "Tu chimenea gamer · PlayNotes" },
 description: "Crea tu chimenea navideña sin cuenta y deja que tus amigos te recomienden videojuegos. Abre tus calcetines el 25 de diciembre.",
 alternates: { canonical: "/navidad" },
 openGraph: { title: "Tu chimenea gamer · PlayNotes", description: "Deja un calcetín con una recomendación o una clave de videojuego.", url: "/navidad", type: "website" },
 twitter: { card: "summary", title: "Tu chimenea gamer · PlayNotes", description: "Deja que tus amigos llenen tu chimenea de videojuegos." },
};
export default function NavidadPage() { return <><link rel="stylesheet" href="/navidad-assets/app.css?v=5" precedence="navidad" /><ChristmasClient /></>; }
