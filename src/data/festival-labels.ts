/**
 * Etiquetas nuevas del festival con traducción EN.
 * La UI publica usa el locale ES; el inglés queda disponible para aria/title.
 */
export const festivalLabels = {
	international: {
		es: "Internacional",
		en: "International",
	},
} as const;

export function festivalLabel(
	key: keyof typeof festivalLabels,
	locale: "es" | "en" = "es",
): string {
	return festivalLabels[key][locale];
}
