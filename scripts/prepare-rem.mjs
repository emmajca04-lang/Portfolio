import { randomUUID } from "node:crypto";
import { createReadStream, createWriteStream } from "node:fs";
import { access, link, mkdir, unlink } from "node:fs/promises";
import { pipeline } from "node:stream/promises";

const output = new URL("../public/documentos/rem.epub", import.meta.url);
const parts = ["01", "02"].map((part) => new URL(`../documentos/rem.epub.part-${part}`, import.meta.url));

async function* readParts() {
  for (const part of parts) {
    yield* createReadStream(part);
  }
}

async function prepareRem() {
  try {
    await access(output);
    return;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  // Reassemble the original download on fresh checkouts without storing a Git blob over 100 MiB.
  await mkdir(new URL(".", output), { recursive: true });
  const pending = new URL(`rem-${randomUUID()}.tmp`, output);
  try {
    await pipeline(readParts(), createWriteStream(pending, { flags: "wx" }));
    await link(pending, output);
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
  } finally {
    await unlink(pending);
  }
}

await prepareRem();
