import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";
import { deleteDemoComment, listDemoComments, saveDemoComment } from "./demo-comment-store";

let dir = "";

before(async () => {
	delete process.env.BLOB_STORE_ID;
	delete process.env.BLOB_READ_WRITE_TOKEN;
	dir = await mkdtemp(path.join(tmpdir(), "demo-comments-"));
	process.env.DEMO_COMMENTS_FILE = path.join(dir, "demo-comments.json");
});

after(async () => {
	delete process.env.DEMO_COMMENTS_FILE;
	if (dir) await rm(dir, { recursive: true, force: true });
});

function id(n: number): string {
	return `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
}

describe("reseñas de demos en disco", () => {
	test("guarda, edita y borra sin perder el resto", async () => {
		const created = await saveDemoComment({
			id: id(1),
			gameId: "juego-a",
			text: "  Muy   buena   ",
		});
		assert.equal(created.text, "Muy buena");
		await saveDemoComment({ id: id(2), gameId: "juego-a", text: "Otra" });
		await saveDemoComment({ id: id(3), gameId: "juego-b", text: "Aparte" });

		const edited = await saveDemoComment({
			id: id(1),
			gameId: "juego-a",
			text: "Corregida",
		});
		assert.equal(edited.createdAt, created.createdAt);
		assert.equal(edited.text, "Corregida");

		const gameA = await listDemoComments("juego-a");
		assert.deepEqual(
			gameA.map((row) => row.text).sort(),
			["Corregida", "Otra"],
		);
		assert.equal((await listDemoComments("juego-b")).length, 1);

		await deleteDemoComment({ id: id(1), gameId: "juego-b" });
		assert.equal((await listDemoComments("juego-a")).length, 2);
		await deleteDemoComment({ id: id(1), gameId: "juego-a" });
		assert.deepEqual(
			(await listDemoComments("juego-a")).map((row) => row.id),
			[id(2)],
		);

		const raw = await readFile(process.env.DEMO_COMMENTS_FILE!, "utf8");
		const stored = JSON.parse(raw) as Array<{ gameId: string }>;
		assert.equal(stored.filter((row) => row.gameId === "juego-b").length, 1);

		await assert.rejects(
			() => saveDemoComment({ id: "corto", gameId: "juego-c", text: "No" }),
			{ message: "invalid" },
		);
		for (let n = 1; n <= 80; n++) {
			await saveDemoComment({ id: id(100 + n), gameId: "juego-c", text: `Nota ${n}` });
		}
		await assert.rejects(
			() => saveDemoComment({ id: id(999), gameId: "juego-c", text: "De más" }),
			{ message: "full" },
		);
		assert.equal((await listDemoComments("juego-c")).length, 80);
	});
});
