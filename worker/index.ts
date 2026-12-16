// Serves the built Vite site from static assets, plus the Lovable-hosted
// media (/__l5e/assets-v1/...) from a KV copy, and redirects the bare domain to www.
interface Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
  LOVABLE_ASSETS: {
    getWithMetadata<M>(key: string, type: "arrayBuffer"): Promise<{ value: ArrayBuffer | null; metadata: M | null }>;
  };
}

const CANONICAL_HOST = "www.corporatelab.io";

async function serveLovableAsset(req: Request, env: Env, path: string): Promise<Response> {
  const { value, metadata } = await env.LOVABLE_ASSETS.getWithMetadata<{ ct?: string }>(path, "arrayBuffer");
  if (!value) return new Response("Not found", { status: 404 });
  const headers = new Headers({
    "content-type": metadata?.ct || "application/octet-stream",
    "cache-control": "public, max-age=31536000, immutable",
    "accept-ranges": "bytes",
  });
  const size = value.byteLength;
  const range = req.headers.get("range");
  const m = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (m && (m[1] || m[2])) {
    let start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
    let end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    if (start >= size || start > end) {
      headers.set("content-range", `bytes */${size}`);
      return new Response(null, { status: 416, headers });
    }
    headers.set("content-range", `bytes ${start}-${end}/${size}`);
    headers.set("content-length", String(end - start + 1));
    return new Response(req.method === "HEAD" ? null : value.slice(start, end + 1), { status: 206, headers });
  }
  headers.set("content-length", String(size));
  return new Response(req.method === "HEAD" ? null : value, { headers });
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.hostname === "corporatelab.io") {
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname.startsWith("/__l5e/")) return serveLovableAsset(req, env, url.pathname);
    return env.ASSETS.fetch(req);
  },
};
