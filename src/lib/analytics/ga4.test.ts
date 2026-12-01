import assert from "node:assert/strict";
import { afterEach, describe, test } from "node:test";
import {
	GA_MEASUREMENT_ID,
	buildGaBootstrap,
	getGaMeasurementId,
	isGaMeasurementId,
} from "./ga4";

const KEY = "NEXT_PUBLIC_GA_ID";
const previous = process.env[KEY];

afterEach(() => {
	if (previous === undefined) delete process.env[KEY];
	else process.env[KEY] = previous;
});

describe("ID de medición de GA4", { concurrency: false }, () => {
	test("el número de propiedad no es un ID de medición", () => {
		assert.equal(isGaMeasurementId("16454653289"), false);
		assert.equal(isGaMeasurementId(GA_MEASUREMENT_ID), true);
	});

	test("un valor que no es G-… usa el ID público", () => {
		process.env[KEY] = "16454653289";
		assert.equal(getGaMeasurementId(), GA_MEASUREMENT_ID);
	});

	test("un ID G- válido del entorno tiene prioridad", () => {
		process.env[KEY] = "G-TEST1234";
		assert.equal(getGaMeasurementId(), "G-TEST1234");
	});

	test("la cadena vacía desactiva la medición", () => {
		process.env[KEY] = "  ";
		assert.equal(getGaMeasurementId(), "");
		assert.equal(isGaMeasurementId(getGaMeasurementId()), false);
	});

	test("sin variable usa el ID público", () => {
		delete process.env[KEY];
		assert.equal(getGaMeasurementId(), GA_MEASUREMENT_ID);
	});

	test("el consentimiento queda antes de cargar gtag.js", () => {
		const source = buildGaBootstrap(GA_MEASUREMENT_ID);
		const consentAt = source.indexOf("window.gtag('consent', 'default'");
		const jsAt = source.indexOf("window.gtag('js', new Date())");
		const srcAt = source.indexOf("googletagmanager.com/gtag/js");
		assert.ok(consentAt >= 0);
		assert.ok(jsAt > consentAt);
		assert.ok(srcAt > jsAt);
		assert.match(source, /"analytics_storage":"granted"/);
		assert.equal(source.includes("gtag('config'"), false);
		assert.equal(buildGaBootstrap("16454653289"), "");
	});
});
