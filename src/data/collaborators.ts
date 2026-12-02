/**
 * Colaboradores internacionales de difusión.
 * No son patrocinadores. Sus juegos pueden aparecer también en la selección
 * internacional del catálogo (una sola ficha por título); esta franja no
 * duplica registros: solo destaca al colaborador en la portada.
 */
export type CollaboratorGame = {
	id: string;
	title: string;
	description: string;
	image: string;
	imageWidth: number;
	imageHeight: number;
	portraitImage?: string;
	portraitWidth?: number;
	portraitHeight?: number;
	storeName: string;
	storeUrl: string;
};

export type CollaboratorLogo = {
	src: string;
	width: number;
	height: number;
	/** Recorte del margen transparente, en píxeles del archivo. */
	crop: {
		x: number;
		y: number;
		width: number;
		height: number;
	};
	/** Ancho CSS del marco (logos horizontales muy anchos). */
	frameWidth?: string;
};

export type InternationalCollaborator = {
	id: string;
	name: string;
	role: string;
	description: string;
	logo: CollaboratorLogo;
	profileUrl: string;
	profileLabel: string;
	games: readonly CollaboratorGame[];
};

/** Entidades junto al patrocinador (logo + enlace; sin juegos desplegables). */
export type FestivalSponsorPartner = {
	id: string;
	name: string;
	logo: CollaboratorLogo;
	profileUrl: string;
};

export const festivalSponsorPartners: readonly FestivalSponsorPartner[] = [
	{
		id: "games-4-players",
		name: "Games 4 Players",
		logo: {
			src: "/collaborators/games-4-players.png",
			width: 596,
			height: 147,
			crop: { x: 0, y: 0, width: 596, height: 147 },
			frameWidth: "clamp(140px, 18vw, 220px)",
		},
		profileUrl: "https://games4players.com/",
	},
	{
		id: "valencia-game-city",
		name: "València Game City",
		logo: {
			src: "/collaborators/valencia-game-city.png",
			width: 1024,
			height: 147,
			crop: { x: 0, y: 0, width: 1024, height: 147 },
			frameWidth: "clamp(150px, 20vw, 250px)",
		},
		profileUrl: "https://www.valenciagamecity.com/",
	},
];

export const internationalCollaborators: readonly InternationalCollaborator[] = [
	{
		id: "pone-games",
		name: "PONE GAMES",
		role: "Colaborador internacional de difusión.",
		description:
			"Publisher independiente que colabora con Indie Soul Fest para dar visibilidad internacional a los videojuegos independientes españoles.",
		logo: {
			src: "/collaborators/pone-games.png",
			width: 1000,
			height: 1000,
			crop: { x: 26, y: 283, width: 948, height: 470 },
		},
		profileUrl: "https://x.com/MANXIAF",
		profileLabel: "Perfil oficial",
		games: [
			{
				id: "dashoot-abyas-adventure",
				title: "Dashoot: ABYA’s Adventure",
				description:
					"Plataformas de precisión en el que controlas a un pequeño robot y apuntas con su cañón flotante en pleno salto.",
				image: "/collaborators/dashoot-header.jpg",
				imageWidth: 920,
				imageHeight: 518,
				storeName: "Steam",
				storeUrl: "https://store.steampowered.com/app/2670430/",
			},
			{
				id: "cat-squeeze",
				title: "Cat Squeeze",
				description: "Juego de puzles en el que tendrás que mover gatos para abrirte paso.",
				image: "/collaborators/cat-squeeze-header.jpg",
				imageWidth: 460,
				imageHeight: 215,
				storeName: "Steam",
				storeUrl: "https://store.steampowered.com/app/3739300/",
			},
		],
	},
];
