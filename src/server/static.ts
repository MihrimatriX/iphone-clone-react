import { resolve, sep } from "node:path";

/** Bun's hashed build outputs (`index-p75dnf7p.js`) never change, so browsers may keep them forever. */
const HASHED = /-[a-z0-9]{8}\.(js|css)$/;
const ENCODINGS = [
  { name: "br", ext: ".br" },
  { name: "gzip", ext: ".gz" },
] as const;

/** Picks the smallest precompressed sibling (`.br`, then `.gz`) the client accepts. */
async function negotiate(path: string, acceptEncoding: string) {
  for (const { name, ext } of ENCODINGS) {
    if (!acceptEncoding.includes(name)) continue;
    const file = Bun.file(path + ext);
    if (await file.exists()) return { file, encoding: name };
  }
  return { file: Bun.file(path), encoding: null };
}

/**
 * Serves a `bun run build` output folder: precompressed files when there are any, long caching for hashed
 * names, and index.html for every other path (the app has a single page).
 */
export function staticHandler(root: string) {
  return async (req: Request): Promise<Response> => {
    const { pathname } = new URL(req.url);
    let path = resolve(root, `.${decodeURIComponent(pathname)}`);
    if (path !== root && !path.startsWith(root + sep)) return new Response(null, { status: 403 });
    if (pathname.endsWith("/") || !(await Bun.file(path).exists())) path = resolve(root, "index.html");

    const { file, encoding } = await negotiate(path, req.headers.get("accept-encoding") ?? "");
    const headers = new Headers({
      "content-type": Bun.file(path).type,
      "cache-control": HASHED.test(path) ? "public, max-age=31536000, immutable" : "no-cache",
      vary: "accept-encoding",
    });
    if (encoding) headers.set("content-encoding", encoding);
    return new Response(file, { headers });
  };
}
