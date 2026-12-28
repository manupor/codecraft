import type { NextRequest } from "next/server";

// Per server instance: slows down casual abuse, it is not a hard limit.
const hits = new Map<string, { n: number; reset: number }>();

export function allow(request: NextRequest, scope: string, max: number, windowMs = 60_000) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  const key = `${scope}:${request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0] ?? "?"}`;
  const h = hits.get(key);
  if (!h || h.reset < now) {
    hits.set(key, { n: 1, reset: now + windowMs });
    return true;
  }
  return ++h.n <= max;
}
