// The free audit: calls /api/audit and draws the score, the list of fixes and the share links.
(function () {
  const form = document.querySelector('[data-audit]'), out = document.querySelector('[data-audit-out]');
  if (!form || !out) return;
  const es = document.documentElement.lang === 'es';
  const t = es ? {
    of: 'de 100', good: 'Tu sitio tiene una buena base.', mid: 'Tu sitio pierde oportunidades por detalles que se pueden corregir.', low: 'Tu sitio tiene problemas que pueden costarte clientes.', fix: 'Corrige esto primero', ok: 'Esto está bien', none: 'No encontramos fallas en esta lista.', wa: 'Pedir que lo arreglen', share: 'Compartir por WhatsApp', copy: 'Copiar enlace', copied: 'Copiado',
    ask: (h, s, l) => `Hola Codecraftt, revisé ${h} en su auditoría y sacó ${s}/100.${l ? `\nFallas: ${l}.` : ''}\n¿Me ayudan a mejorarlo?`, brag: (h, s) => `${h} sacó ${s}/100 en esta auditoría web gratis. ¿Cuánto saca tu sitio?`,
    err: { invalid: 'Escribe una dirección como example.com.', unreachable: 'No pudimos abrir ese sitio. Revisa la dirección; algunos sitios también bloquean robots.', not_html: 'Esa dirección no es una página web.', busy: 'Demasiadas revisiones seguidas. Espera un minuto.' },
  } : {
    of: 'out of 100', good: 'Your website has a solid base.', mid: 'Your website is missing chances because of things you can fix.', low: 'Your website has problems that may be costing you clients.', fix: 'Fix these first', ok: 'These are fine', none: 'We found no problems on this list.', wa: 'Ask us to fix it', share: 'Share on WhatsApp', copy: 'Copy link', copied: 'Copied',
    ask: (h, s, l) => `Hi Codecraftt, I checked ${h} with your audit and it scored ${s}/100.${l ? `\nProblems: ${l}.` : ''}\nCan you help me improve it?`, brag: (h, s) => `${h} scored ${s}/100 on this free website audit. What does yours get?`,
    err: { invalid: 'Enter an address such as example.com.', unreachable: 'We could not open that website. Check the address; some sites also block robots.', not_html: 'That address is not a web page.', busy: 'Too many checks in a row. Wait a minute.' },
  };
  // [name, what to do]
  const C = es ? {
    https: ['Conexión segura', 'El navegador marca tu sitio como no seguro. Instala un certificado HTTPS.'], indexable: ['Visible para Google', 'La página le pide a Google que no la muestre. Quita la etiqueta noindex.'], mobile: ['Preparado para teléfonos', 'Falta la etiqueta viewport, así que en el teléfono se ve en miniatura.'], title: ['Título en Google', (v) => `Tiene ${v} caracteres. Apunta a entre 15 y 70, con lo que haces y para quién.`], description: ['Descripción en Google', (v) => `Tiene ${v} caracteres. Escribe entre 50 y 170 que den ganas de entrar.`], h1: ['Encabezado principal', 'No hay un encabezado H1 que diga de qué trata la página.'], contact: ['Contacto a la vista', 'No vimos formulario, teléfono, correo ni WhatsApp en la primera página.'], share: ['Vista previa al compartir', 'Al mandar el enlace no aparece imagen o título. Agrega etiquetas Open Graph.'], response: ['Respuesta del servidor', (v) => `Tardó ${(v / 1000).toFixed(1)} s en responder. Debería ser menos de 1 s.`], compression: ['Página comprimida', 'El servidor manda la página sin comprimir y carga más lento.'], alt: ['Texto en las imágenes', (v) => `Imágenes sin texto alternativo: ${v}. Google y los lectores de pantalla lo necesitan.`], sitemap: ['Sitemap', 'No encontramos un sitemap que ayude a Google a hallar tus páginas.'], robots: ['Archivo robots.txt', 'No existe o no es válido.'], schema: ['Datos estructurados', 'Google no recibe datos claros sobre tu negocio.'], lang: ['Idioma declarado', 'La página no indica en qué idioma está.'],
  } : {
    https: ['Secure connection', 'Browsers mark your site as not secure. Install an HTTPS certificate.'], indexable: ['Visible to Google', 'The page asks Google not to show it. Remove the noindex tag.'], mobile: ['Ready for phones', 'The viewport tag is missing, so the page looks tiny on phones.'], title: ['Title in Google', (v) => `It has ${v} characters. Aim for 15 to 70, saying what you do and for whom.`], description: ['Description in Google', (v) => `It has ${v} characters. Write 50 to 170 that make people want to click.`], h1: ['Main heading', 'There is no H1 heading that says what the page is about.'], contact: ['Easy to contact', 'We saw no form, phone, email or WhatsApp on the first page.'], share: ['Preview when shared', 'The link shows no image or title when shared. Add Open Graph tags.'], response: ['Server response', (v) => `It took ${(v / 1000).toFixed(1)} s to answer. It should be under 1 s.`], compression: ['Compressed page', 'The server sends the page uncompressed, so it loads slower.'], alt: ['Text for images', (v) => `Images without alternative text: ${v}. Google and screen readers need it.`], sitemap: ['Sitemap', 'We found no sitemap to help Google discover your pages.'], robots: ['robots.txt file', 'It is missing or not valid.'], schema: ['Structured data', 'Google gets no clear facts about your business.'], lang: ['Declared language', 'The page does not say which language it uses.'],
  };
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const list = (title, checks) => {
    const box = el('div', 'audit__col'); box.append(el('h3', '', title));
    const ul = el('ul');
    checks.forEach((c) => {
      const li = el('li', c.ok ? 'is-ok' : 'is-bad'); li.append(el('strong', '', C[c.id][0]));
      if (!c.ok) { const d = C[c.id][1]; li.append(el('span', '', typeof d === 'function' ? d(c.value) : d)); }
      ul.append(li);
    });
    box.append(checks.length ? ul : el('p', '', t.none)); return box;
  };
  const link = (cls, text, href) => { const a = el('a', cls, text); a.href = href; a.target = '_blank'; a.rel = 'noopener'; return a; };

  const draw = (d) => {
    const bad = d.checks.filter((c) => !c.ok);
    const checked = d.url === `https://${d.host}/` ? d.host : d.url;
    const url = `${location.origin}${location.pathname}?url=${encodeURIComponent(checked)}`;
    history.replaceState(null, '', url);
    const top = el('div', 'audit__top'), num = el('p', 'audit__score'), say = el('div');
    num.append(el('b', d.score >= 85 ? 'is-good' : d.score >= 60 ? 'is-mid' : 'is-low', String(d.score)), el('span', '', t.of));
    say.append(el('h2', '', d.host), el('p', '', d.score >= 85 ? t.good : d.score >= 60 ? t.mid : t.low));
    const act = el('div', 'doc__cta');
    const ask = `https://wa.me/50683442522?text=${encodeURIComponent(t.ask(d.host, d.score, bad.map((c) => C[c.id][0]).join(', ')))}`;
    const copy = el('button', 'btn btn--line', t.copy); copy.type = 'button';
    copy.addEventListener('click', () => navigator.clipboard.writeText(url).then(() => { copy.textContent = t.copied; setTimeout(() => { copy.textContent = t.copy; }, 1600); }));
    act.append(link('btn btn--solid', t.wa, ask), link('btn btn--line', t.share, `https://wa.me/?text=${encodeURIComponent(t.brag(d.host, d.score) + ' ' + url)}`), copy);
    say.append(act); top.append(num, say);
    const cols = el('div', 'audit__cols'); cols.append(list(t.fix, bad), list(t.ok, d.checks.filter((c) => c.ok)));
    out.replaceChildren(top, cols);
    if (window.gtag) gtag('event', 'website_audit', { score: d.score });
  };
  const btn = form.querySelector('button'), label = btn.textContent;
  const run = async () => {
    btn.disabled = true; btn.textContent = btn.dataset.busy; out.replaceChildren();
    let code = 'unreachable';
    try {
      const r = await fetch('/api/audit?url=' + encodeURIComponent(form.elements.url.value.trim()));
      const d = await r.json();
      if (r.ok) { draw(d); code = ''; } else code = d.error;
    } catch (err) { /* shown below */ }
    if (code) out.replaceChildren(el('p', 'audit__err', t.err[code] || t.err.unreachable));
    btn.disabled = false; btn.textContent = label;
  };
  form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
  const q = new URLSearchParams(location.search).get('url');
  if (q) { form.elements.url.value = q; run(); }
})();
