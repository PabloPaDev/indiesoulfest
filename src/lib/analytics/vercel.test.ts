import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
	redactVercelAnalyticsEvent,
	stripVercelAnalyticsUrl,
} from "./vercel";

describe("URL de Vercel Web Analytics", () => {
	test("quita query y hash de una URL absoluta", () => {
		assert.equal(
			stripVercelAnalyticsUrl(
				"https://indiesoulfest.com/festival?playnotes=connected&import=1#lista",
			),
			"https://indiesoulfest.com/festival",
		);
	});

	test("deja solo el pathname si la ruta es relativa", () => {
		assert.equal(
			stripVercelAnalyticsUrl("/oauth/callback?code=secret&state=abc"),
			"/oauth/callback",
		);
	});

	test("no altera el tipo de evento al recortar", () => {
		const event = redactVercelAnalyticsEvent({
			type: "pageview" as const,
			url: "https://indiesoulfest.com/?ref=hackernews",
		});
		assert.deepEqual(event, {
			type: "pageview",
			url: "https://indiesoulfest.com/",
		});
	});
});
