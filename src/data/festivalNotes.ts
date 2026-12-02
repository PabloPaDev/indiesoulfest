/**
 * Entradas de Trello que no son videojuegos del catálogo.
 * Se muestran aparte, sin contarlas como fichas de juego.
 */
export type FestivalCompanion = {
	id: string;
	trelloLabel: string;
	kind: "tool";
	title: string;
	studio: string | null;
	shortDescription: string;
	coverImage: string | null;
	url: string;
};

/** Companions activos (vacío: Visual Novel Universe pasó al catálogo). */
export const festivalCompanions: FestivalCompanion[] = [];

/** @deprecated Usar festivalCompanions */
export const festivalExclusions = festivalCompanions.map((item) => ({
	trelloLabel: item.trelloLabel,
	kind: item.kind,
	reason: item.shortDescription,
}));
