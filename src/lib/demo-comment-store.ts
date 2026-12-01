import { promises as fs } from "fs";
import path from "path";
import { BlobError, BlobPreconditionFailedError, get, put } from "@vercel/blob";
import {
	cleanCommentText,
	isCommentId,
	isGameId,
	type DemoCommentRecord,
} from "@/lib/demo-comments";

const BLOB_PATH = "demo-comments.json";
const MAX_PER_GAME = 80;
const WRITE_ATTEMPTS = 5;

let queue: Promise<unknown> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
	const run = queue.then(task, task);
	queue = run.then(
		() => undefined,
		() => undefined,
	);
	return run;
}

function isRecord(value: unknown): value is DemoCommentRecord {
	if (!value || typeof value !== "object") return false;
	const row = value as DemoCommentRecord;
	return (
		isCommentId(row.id) &&
		isGameId(row.gameId) &&
		typeof row.text === "string" &&
		row.text.length > 0 &&
		typeof row.createdAt === "string"
	);
}

function commentsFile(): string {
	const override = process.env.DEMO_COMMENTS_FILE?.trim();
	return override || path.join(process.cwd(), "data", "demo-comments.json");
}

function blobConfigured(): boolean {
	return Boolean(
		process.env.BLOB_STORE_ID?.trim() || process.env.BLOB_READ_WRITE_TOKEN?.trim(),
	);
}

type Snapshot = {
	rows: DemoCommentRecord[];
	etag: string | null;
};

function parseRows(raw: string): DemoCommentRecord[] {
	try {
		const parsed = JSON.parse(raw) as unknown;
		if (!Array.isArray(parsed)) return [];
		return parsed.filter(isRecord);
	} catch {
		return [];
	}
}

async function readFileStore(): Promise<Snapshot> {
	try {
		const raw = await fs.readFile(commentsFile(), "utf8");
		return { rows: parseRows(raw), etag: null };
	} catch {
		return { rows: [], etag: null };
	}
}

async function writeFileStore(rows: DemoCommentRecord[]): Promise<void> {
	const file = commentsFile();
	await fs.mkdir(path.dirname(file), { recursive: true });
	await fs.writeFile(file, JSON.stringify(rows), "utf8");
}

async function readBlobStore(): Promise<Snapshot> {
	const result = await get(BLOB_PATH, { access: "private", useCache: false });
	if (!result || result.statusCode !== 200 || !result.stream) {
		return { rows: [], etag: null };
	}
	const raw = await new Response(result.stream).text();
	return { rows: parseRows(raw), etag: result.blob.etag || null };
}

async function writeBlobStore(rows: DemoCommentRecord[], etag: string | null): Promise<void> {
	await put(BLOB_PATH, JSON.stringify(rows), {
		access: "private",
		addRandomSuffix: false,
		allowOverwrite: etag != null,
		contentType: "application/json",
		cacheControlMaxAge: 60,
		...(etag ? { ifMatch: etag } : {}),
	});
}

function isConflict(error: unknown): boolean {
	if (error instanceof BlobPreconditionFailedError) return true;
	return error instanceof BlobError && /exist/i.test(error.message);
}

async function readAll(): Promise<Snapshot> {
	if (blobConfigured()) return readBlobStore();
	return readFileStore();
}

async function writeAll(rows: DemoCommentRecord[], etag: string | null): Promise<void> {
	if (blobConfigured()) {
		await writeBlobStore(rows, etag);
		return;
	}
	await writeFileStore(rows);
}

function update<T>(
	change: (rows: DemoCommentRecord[]) => { rows: DemoCommentRecord[]; result: T },
): Promise<T> {
	return enqueue(async () => {
		for (let attempt = 0; attempt < WRITE_ATTEMPTS; attempt++) {
			const current = await readAll();
			const next = change(current.rows);
			try {
				await writeAll(next.rows, current.etag);
				return next.result;
			} catch (error) {
				if (!isConflict(error) || attempt === WRITE_ATTEMPTS - 1) {
					if (isConflict(error)) throw new Error("conflict");
					throw error;
				}
			}
		}
		throw new Error("conflict");
	});
}

function upsert(
	rows: DemoCommentRecord[],
	input: { id: string; gameId: string; text: string },
): { rows: DemoCommentRecord[]; result: DemoCommentRecord } {
	const text = cleanCommentText(input.text);
	if (!text || !isCommentId(input.id) || !isGameId(input.gameId)) {
		throw new Error("invalid");
	}
	const index = rows.findIndex((row) => row.id === input.id);
	if (index >= 0) {
		if (rows[index].gameId !== input.gameId) throw new Error("invalid");
		const saved = { ...rows[index], text };
		const copy = rows.slice();
		copy[index] = saved;
		return { rows: copy, result: saved };
	}
	const forGame = rows.filter((row) => row.gameId === input.gameId);
	if (forGame.length >= MAX_PER_GAME) throw new Error("full");
	const saved: DemoCommentRecord = {
		id: input.id,
		gameId: input.gameId,
		text,
		createdAt: new Date().toISOString(),
	};
	return { rows: [...rows, saved], result: saved };
}

export function listDemoComments(gameId: string): Promise<DemoCommentRecord[]> {
	return enqueue(async () => {
		const { rows } = await readAll();
		return rows
			.filter((row) => row.gameId === gameId)
			.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
	});
}

export function saveDemoComment(input: {
	id: string;
	gameId: string;
	text: string;
}): Promise<DemoCommentRecord> {
	return update((rows) => upsert(rows, input));
}

export function deleteDemoComment(input: { id: string; gameId: string }): Promise<void> {
	return update((rows) => {
		if (!isCommentId(input.id) || !isGameId(input.gameId)) {
			throw new Error("invalid");
		}
		return {
			rows: rows.filter((row) => !(row.id === input.id && row.gameId === input.gameId)),
			result: undefined,
		};
	});
}
