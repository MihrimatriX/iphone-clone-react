/**
 * Writes `.br` and `.gz` next to every text file in a build folder, so the production server can send
 * compressed bytes without compressing on each request. Usage: `bun scripts/compress.ts dist`.
 */
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { brotliCompressSync, constants, gzipSync } from "node:zlib";

const COMPRESSIBLE = /\.(js|css|html|json|svg|txt|wasm)$/;
const MIN_BYTES = 1024;

const root = process.argv[2] ?? "dist";
let before = 0;
let after = 0;
for (const name of await readdir(root, { recursive: true })) {
  if (!COMPRESSIBLE.test(name)) continue;
  const path = join(root, name);
  const bytes = new Uint8Array(await Bun.file(path).arrayBuffer());
  if (bytes.length < MIN_BYTES) continue;
  const br = brotliCompressSync(bytes, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } });
  await Bun.write(`${path}.br`, br);
  await Bun.write(`${path}.gz`, gzipSync(bytes, { level: 9 }));
  before += bytes.length;
  after += br.length;
}
console.log(`compressed ${(before / 1e6).toFixed(2)} MB -> ${(after / 1e6).toFixed(2)} MB (brotli)`);
