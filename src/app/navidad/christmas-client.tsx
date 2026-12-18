"use client";
import { useEffect, useRef } from "react";
import Script from "next/script";
import { christmasMarkup } from "./markup";
declare global { interface Window { PNChristmasMount?: (root: HTMLElement) => () => void } }
export default function ChristmasClient() {
 const root = useRef<HTMLDivElement>(null);
 const cleanup = useRef<(() => void) | null>(null);
 function ready() { if (root.current && window.PNChristmasMount && !cleanup.current) cleanup.current = window.PNChristmasMount(root.current); }
 useEffect(() => { ready(); return () => { cleanup.current?.(); cleanup.current = null; }; }, []);
 return <><div ref={root} className="pn-christmas" dangerouslySetInnerHTML={{ __html: christmasMarkup }} /><Script src="/navidad-assets/app.js?v=12" strategy="afterInteractive" onReady={ready} /></>;
}
