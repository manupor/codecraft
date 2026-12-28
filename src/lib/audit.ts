import http from "node:http";
import https from "node:https";
import { lookup as dnsLookup } from "node:dns";
import { BlockList, isIP, type LookupFunction } from "node:net";
import zlib from "node:zlib";

// This endpoint fetches addresses typed by strangers, so it must never reach a private network.
const blocked = new BlockList();
for (const [net, bits] of [["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15], ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4]] as const)
  blocked.addSubnet(net, bits, "ipv4");
const publicV6 = new BlockList();
publicV6.addSubnet("2000::", 3, "ipv6");
// Ranges inside 2000::/3 that are reserved or can embed an IPv4 address.
for (const [net, bits] of [["2001::", 23], ["2001:db8::", 32], ["2002::", 16]] as const) blocked.addSubnet(net, bits, "ipv6");

export const isPublicIp = (ip: string) => {
  const v = isIP(ip);
  if (v === 4) return !blocked.check(ip, "ipv4");
  return v === 6 && publicV6.check(ip, "ipv6") && !blocked.check(ip, "ipv6");
};

export class AuditError extends Error {
  constructor(public code: "invalid" | "unreachable" | "not_html") {
    super(code);
  }
}

// Checked at connection time, so a hostname cannot pass the check and then resolve elsewhere.
const safeLookup: LookupFunction = (host, options, cb) => {
  dnsLookup(host, { ...options, all: true }, (err, list) => {
    if (err) return cb(err, "", 0);
    if (!list.length || list.some((a) => !isPublicIp(a.address))) return cb(new Error("blocked address"), "", 0);
    if (options.all) return cb(null, list);
    cb(null, list[0].address, list[0].family);
  });
};

export function parseTarget(input: string): URL {
  const raw = input.trim();
  let url: URL;
  try {
    url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    throw new AuditError("invalid");
  }
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (!["http:", "https:"].includes(url.protocol) || url.port || url.username || url.password || raw.length > 300) throw new AuditError("invalid");
  if (isIP(host) || !/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(host)) throw new AuditError("invalid");
  return url;
}

interface Page { url: URL; status: number; headers: http.IncomingHttpHeaders; body: string; bytes: number; ms: number }
const MAX = 3_000_000;

function get(url: URL, signal: AbortSignal): Promise<Page> {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const mod = url.protocol === "https:" ? https : http;
    const req = mod.get(url, { lookup: safeLookup, agent: false, signal, headers: { "User-Agent": "CodecrafttAudit/1.0 (+https://codecraftt.com/free-website-audit)", Accept: "text/html,*/*;q=0.8", "Accept-Encoding": "gzip, br" } }, (res) => {
      const ms = Date.now() - started;
      let bytes = 0;
      res.on("data", (c: Buffer) => { bytes += c.length; if (bytes > MAX) res.destroy(new Error("too large")); });
      const enc = res.headers["content-encoding"];
      const stream = enc === "br" ? res.pipe(zlib.createBrotliDecompress()) : enc === "gzip" ? res.pipe(zlib.createGunzip()) : res;
      const chunks: Buffer[] = [];
      let size = 0;
      stream.on("data", (c: Buffer) => { size += c.length; if (size > MAX) stream.destroy(new Error("too large")); else chunks.push(c); });
      stream.on("end", () => resolve({ url, status: res.statusCode ?? 0, headers: res.headers, body: Buffer.concat(chunks).toString("utf8"), bytes, ms }));
      stream.on("error", reject);
      res.on("error", reject);
    });
    req.on("error", reject);
  });
}

async function follow(url: URL, signal: AbortSignal): Promise<Page> {
  for (let hop = 0; hop < 6; hop++) {
    const page = await get(url, signal);
    const next = page.headers.location;
    if (page.status < 300 || page.status > 399 || !next) return page;
    url = parseTarget(new URL(next, url).href);
  }
  throw new AuditError("unreachable");
}

const attr = (tag: string, name: string) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  return m ? (m[1] ?? m[2] ?? m[3] ?? "").trim() : undefined;
};

export interface Check { id: string; ok: boolean; weight: number; value?: string }

export function inspect(page: Pick<Page, "url" | "body" | "bytes" | "ms" | "headers">, extra: { robots: boolean; sitemap: boolean }): Check[] {
  const html = page.body.replace(/<!--[\s\S]*?-->/g, "");
  const markup = html.replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1\s*>/gi, "");
  const tags = (name: string) => markup.match(new RegExp(`<${name}\\b[^>]*>`, "gi")) ?? [];
  const metas = tags("meta");
  const meta = (key: string) => {
    const same = metas.filter((m) => (attr(m, "name") ?? attr(m, "property"))?.toLowerCase() === key);
    return same.map((m) => attr(m, "content")).find(Boolean) ?? "";
  };
  const title = (markup.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").replace(/\s+/g, " ").trim();
  const description = meta("description");
  const h1 = tags("h1").length;
  const imgs = tags("img");
  const noAlt = imgs.filter((i) => attr(i, "alt") === undefined && !/\salt[\s/>]/i.test(i)).length;
  const hrefs = tags("a").map((a) => attr(a, "href") ?? "").join("\n");
  const hasContactForm = (markup.match(/<form\b[\s\S]*?<\/form\s*>/gi) ?? []).some((f) => /<textarea\b|type\s*=\s*["']?tel\b/i.test(f));
  const robots = `${meta("robots")} ${meta("googlebot")} ${page.headers["x-robots-tag"] ?? ""}`;
  return [
    { id: "https", weight: 12, ok: page.url.protocol === "https:" },
    { id: "indexable", weight: 14, ok: !/\b(noindex|none)\b/i.test(robots.replace(/max-image-preview\s*:\s*none/gi, "")) },
    { id: "mobile", weight: 12, ok: /width\s*=\s*device-width/i.test(meta("viewport")) },
    { id: "title", weight: 10, ok: title.length >= 15 && title.length <= 70, value: String(title.length) },
    { id: "description", weight: 8, ok: description.length >= 50 && description.length <= 170, value: String(description.length) },
    { id: "h1", weight: 7, ok: h1 >= 1, value: String(h1) },
    { id: "contact", weight: 10, ok: /^(tel:|mailto:|https?:\/\/(wa\.me|api\.whatsapp\.com))|\/cdn-cgi\/l\/email-protection|contact/im.test(hrefs) || hasContactForm },
    { id: "share", weight: 6, ok: Boolean(meta("og:image") && meta("og:title")) },
    { id: "response", weight: 7, ok: page.ms < 1000, value: String(page.ms) },
    { id: "compression", weight: 2, ok: Boolean(page.headers["content-encoding"]) || page.bytes < 20_000 },
    { id: "alt", weight: 4, ok: noAlt === 0, value: String(noAlt) },
    { id: "sitemap", weight: 3, ok: extra.sitemap },
    { id: "robots", weight: 1, ok: extra.robots },
    { id: "schema", weight: 2, ok: /application\/ld\+json/i.test(html) },
    { id: "lang", weight: 2, ok: Boolean(attr(html.match(/<html\b[^>]*>/i)?.[0] ?? "", "lang")) },
  ];
}

export async function audit(input: string) {
  const target = parseTarget(input);
  const signal = AbortSignal.timeout(9000);
  let page: Page;
  try {
    page = await follow(target, signal);
  } catch (err) {
    if (err instanceof AuditError && err.code === "invalid") throw err;
    throw new AuditError("unreachable");
  }
  // Bot walls answer 202 or a captcha page. Scoring that would blame the site for a page nobody sees.
  if (page.status !== 200 || page.headers["sg-captcha"] || page.headers["cf-mitigated"]) throw new AuditError("unreachable");
  if (!/html/i.test(page.headers["content-type"] ?? "")) throw new AuditError("not_html");
  const quiet = (p: string) => follow(new URL(p, page.url), signal).then((r) => (r.status === 200 ? r.body : ""), () => "");
  const [robots, sitemap] = await Promise.all([quiet("/robots.txt"), quiet("/sitemap.xml")]);
  const hasRobots = /^\s*(user-agent|sitemap)\s*:/im.test(robots);
  const checks = inspect(page, { robots: hasRobots, sitemap: /<(urlset|sitemapindex)\b/i.test(sitemap) || /^\s*sitemap\s*:/im.test(robots) });
  const total = checks.reduce((n, c) => n + c.weight, 0);
  const score = Math.round((checks.reduce((n, c) => n + (c.ok ? c.weight : 0), 0) / total) * 100);
  return { host: page.url.hostname, url: page.url.href, score, checks: checks.sort((a, b) => Number(a.ok) - Number(b.ok) || b.weight - a.weight) };
}
