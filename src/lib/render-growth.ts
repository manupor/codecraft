import { readFileSync } from "node:fs";
import path from "node:path";
import { PAGES, type GrowthPage, type Section } from "@/content/growth-pages";
import { EMAIL, SITE, WHATSAPP, pageUrl, type Lang } from "@/lib/site";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rich = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const ld = (data: unknown) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

const T = {
  en: { home: "Home", work: "From our work", visit: "Visit the site", faq: "Common questions", more: "Keep reading", quote: "Get a quote", wa: "Ask on WhatsApp", hello: "Hi Codecraftt, I have a question about: ", audit: "Check my website", site: "Your website", loading: "Checking…" },
  es: { home: "Inicio", work: "De nuestro trabajo", visit: "Visitar el sitio", faq: "Preguntas frecuentes", more: "Sigue leyendo", quote: "Pedir cotización", wa: "Preguntar por WhatsApp", hello: "Hola Codecraftt, tengo una consulta sobre: ", audit: "Revisar mi sitio", site: "Tu sitio web", loading: "Revisando…" },
};

// The header, menu, quote form, footer, fonts and tags come from the home page, so both always match.
function shell(lang: Lang) {
  const html = readFileSync(path.join(process.cwd(), "public/v2", lang === "es" ? "es.html" : "index.html"), "utf8");
  const between = (from: string, to: string) => {
    const a = html.indexOf(from);
    const b = html.indexOf(to, a);
    if (a < 0 || b < 0) throw new Error(`Home page is missing ${from} … ${to}`);
    return html.slice(a, b + to.length);
  };
  const home = lang === "es" ? "/es" : "/";
  const local = (s: string) => s.replace(/href="#(?!main|quote)([\w-]+)"/g, `href="${home}#$1"`);
  return {
    fonts: between('<link rel="preconnect" href="https://fonts.googleapis.com">', "&display=swap\">"),
    gtag: between('<script async src="https://www.googletagmanager.com', "</script>\n<!-- /cc:seo -->"),
    header: local(between('<a class="skip"', "<!-- /cc:menu -->")),
    form: between('<section class="sec quote"', "</section>"),
    footer: local(between("<footer", "</footer>")),
  };
}

function section(s: Section) {
  const table = s.table
    ? `<div class="doc__table" tabindex="0"><table><thead><tr>${s.table[0].map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${s.table
        .slice(1)
        .map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
        .join("")}</tbody></table></div>`
    : "";
  const list = s.list ? `<ul>${s.list.map((i) => `<li>${rich(i)}</li>`).join("")}</ul>` : "";
  return `<section class="doc__sec"><h2>${esc(s.h)}</h2><div>${(s.p ?? []).map((p) => `<p>${rich(p)}</p>`).join("")}${list}${table}</div></section>`;
}

export function renderPage(page: GrowthPage, lang: Lang) {
  const c = page[lang];
  const t = T[lang];
  const other: Lang = lang === "en" ? "es" : "en";
  const url = pageUrl(lang, c.slug);
  const parts = shell(lang);
  const header = parts.header.replace(/href="(?:\/es|\/)"(?=[^>]*hreflang)/, `href="${pageUrl(other, page[other].slug).slice(SITE.length)}"`);
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t.hello + c.nav)}`;
  const org = { "@type": "Organization", name: "Codecraftt", url: SITE, logo: `${SITE}/codecraftt-logo.png`, email: EMAIL };
  const main =
    page.kind === "service"
      ? { "@type": "Service", name: c.nav, description: c.description, url, provider: org, areaServed: "Worldwide", availableLanguage: ["en", "es"] }
      : page.kind === "article"
        ? { "@type": "Article", headline: c.h1, description: c.description, mainEntityOfPage: url, inLanguage: lang, author: { "@type": "Person", name: "Manuel Portuguez" }, publisher: org, image: `${SITE}/OG-IMAGE.jpeg` }
        : { "@type": "WebApplication", name: c.nav, description: c.description, url, applicationCategory: "BusinessApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, provider: org };
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      main,
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t.home, item: pageUrl(lang) }, { "@type": "ListItem", position: 2, name: c.nav, item: url }] },
      { "@type": "FAQPage", mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
  const start = PAGES.indexOf(page);
  const more = [1, 2, 3].map((n) => PAGES[(start + n) % PAGES.length][lang]);
  const cta =
    page.kind === "tool"
      ? `<form class="audit" data-audit novalidate><label class="sr" for="audit-url">${t.site}</label><input id="audit-url" name="url" type="text" inputmode="url" autocomplete="url" autocapitalize="none" spellcheck="false" placeholder="example.com" required><button class="btn btn--solid" type="submit" data-busy="${t.loading}">${t.audit}</button></form><div class="audit__out" data-audit-out aria-live="polite"></div>`
      : `<div class="doc__cta"><a class="btn btn--solid" href="#quote">${t.quote}</a><a class="btn btn--line" href="${esc(wa)}" target="_blank" rel="noopener">${t.wa}</a></div>`;
  const work =
    page.work && c.work
      ? `<section class="doc__work"><a href="${page.work.url}" target="_blank" rel="noopener"><img src="/v2/assets/work/desk/${page.work.slug}.webp" width="960" height="600" loading="lazy" alt="${esc(page.work.name)}"></a><div><p class="doc__eyebrow">${t.work}</p><h2>${esc(page.work.name)}</h2><p>${esc(c.work)}</p><a class="btn btn--line" href="${page.work.url}" target="_blank" rel="noopener">${t.visit}</a></div></section>`
      : "";

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${pageUrl("en", page.en.slug)}">
<link rel="alternate" hreflang="es" href="${pageUrl("es", page.es.slug)}">
<link rel="alternate" hreflang="x-default" href="${pageUrl("en", page.en.slug)}">
<meta property="og:type" content="${page.kind === "article" ? "article" : "website"}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="Codecraftt">
<meta property="og:title" content="${esc(c.h1)}">
<meta property="og:description" content="${esc(c.description)}">
<meta property="og:image" content="${SITE}/OG-IMAGE.jpeg">
<meta property="og:image:width" content="1731">
<meta property="og:image:height" content="909">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/codecraftt-logo.png">
${parts.fonts}
<link rel="stylesheet" href="/v2/style.css">
<link rel="stylesheet" href="/v2/pages.css">
<script src="/v2/js/core.js" defer></script>
<script src="/v2/js/menu.js" defer></script>
<script src="/v2/js/leads.js" defer></script>
${page.kind === "tool" ? '<script src="/v2/js/audit.js" defer></script>' : ""}
${ld(graph)}
${parts.gtag}
</head>
<body data-need="${page.need}">
<!--email_off-->
${header}
<main id="main" class="doc wrap">
<nav class="doc__crumbs" aria-label="Breadcrumb"><a href="${lang === "es" ? "/es" : "/"}">${t.home}</a> / <span aria-current="page">${esc(c.nav)}</span></nav>
<header class="doc__head"><h1>${esc(c.h1)}</h1><p>${esc(c.sub)}</p>${cta}</header>
${work}
${c.sections.map(section).join("\n")}
<section class="faq doc__faq"><h2>${t.faq}</h2><div class="faq__list">${c.faq.map(([q, a]) => `<details><summary>${esc(q)}<span class="faq__mark" aria-hidden="true"></span></summary><p>${esc(a)}</p></details>`).join("")}</div></section>
<nav class="doc__more" aria-labelledby="more-title"><h2 id="more-title">${t.more}</h2><ul>${more.map((m) => `<li><a href="${pageUrl(lang, m.slug).slice(SITE.length)}">${esc(m.nav)}</a><p>${esc(m.description)}</p></li>`).join("")}</ul></nav>
</main>
${parts.form}
${parts.footer}
<!--/email_off-->
</body>
</html>`;
}
