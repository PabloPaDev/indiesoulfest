import type { Metadata } from "next";
import ChristmasClient from "./christmas-client";
export const metadata: Metadata = {
 title: { absolute: "Tu chimenea gamer · PlayNotes" },
 description: "Crea tu chimenea navideña sin cuenta y recibe recomendaciones de videojuegos, películas, series y libros, o cartas. Abre tus sorpresas el 25 de diciembre.",
 alternates: { canonical: "/navidad" },
 openGraph: { title: "Tu chimenea gamer · PlayNotes", description: "Deja un calcetín, un regalo o una carta con palabras bonitas.", url: "/navidad", type: "website" },
 twitter: { card: "summary", title: "Tu chimenea gamer · PlayNotes", description: "Llena tu chimenea de recomendaciones y mensajes de Navidad." },
};
export default function NavidadPage() { return <><link rel="stylesheet" href="/navidad-assets/app.css?v=5" precedence="navidad" /><ChristmasClient /></>; }
