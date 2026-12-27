// The quote form (WhatsApp or email) and one "generate_lead" event for every way of getting in touch.
(function () {
  // Google Ads: paste the conversion as 'AW-18229958933/LABEL' to count leads in your campaigns.
  const ADS_CONVERSION = '';
  const WA = '50683442522', EMAIL = 'hello@codecraftt.com';
  const es = document.documentElement.lang === 'es';
  const t = es
    ? { hi: 'Hola Codecraftt, soy', need: 'Necesito', site: 'Mi sitio', mail: 'Mi correo', page: 'Escribo desde', subject: 'Nuevo proyecto', missing: 'Cuéntanos un poco sobre tu proyecto.', name: 'Escribe tu nombre.', email: 'Escribe un correo válido para poder responderte.', sending: 'Enviando…', ok: 'Recibido. Te respondemos en menos de 24 horas.', fail: 'No se pudo enviar. Escríbenos directamente:' }
    : { hi: 'Hi Codecraftt, I am', need: 'I need', site: 'My website', mail: 'My email', page: 'Writing from', subject: 'New project', missing: 'Tell us a little about your project.', name: 'Enter your name.', email: 'Enter a valid email so we can reply.', sending: 'Sending…', ok: 'Got it. We will reply within 24 hours.', fail: 'It could not be sent. Write to us directly:' };

  const lead = (method) => {
    if (!window.gtag) return;
    gtag('event', 'generate_lead', { method, page_path: location.pathname, language: es ? 'es' : 'en' });
    if (ADS_CONVERSION) gtag('event', 'conversion', { send_to: ADS_CONVERSION });
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    if (/^https:\/\/wa\.me\/506/.test(a.href)) lead('whatsapp');
    else if (/^mailto:|\/cdn-cgi\/l\/email-protection/.test(a.getAttribute('href'))) lead('email');
  });

  const form = document.querySelector('[data-quote]');
  if (!form) return;
  const f = form.elements, note = form.querySelector('[data-quote-note]');
  if (document.body.dataset.need) f.need.value = document.body.dataset.need;
  const say = (text, bad) => { note.textContent = text; note.classList.toggle('is-bad', !!bad); };
  const fail = (field, text) => { say(text, true); field.setAttribute('aria-invalid', 'true'); field.focus(); };
  const text = () => [
    `${t.hi} ${f.name.value.trim()}.`,
    `${t.need}: ${f.need.selectedOptions[0].text}.`,
    f.message.value.trim(),
    f.email.value.trim() && `${t.mail}: ${f.email.value.trim()}`,
    `${t.page}: ${location.origin + location.pathname}`,
  ].filter(Boolean).join('\n');

  // The buttons ship disabled so the form can never submit natively and put its fields in the URL.
  form.querySelectorAll('button').forEach((b) => { b.disabled = false; });
  form.addEventListener('input', (e) => e.target.removeAttribute('aria-invalid'));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const byMail = e.submitter && e.submitter.value === 'email';
    if (!f.name.value.trim()) return fail(f.name, t.name);
    if (!f.message.value.trim()) return fail(f.message, t.missing);
    if ((byMail && !f.email.value.trim()) || !f.email.checkValidity()) return fail(f.email, t.email);
    if (!byMail) {
      lead('whatsapp_form');
      const url = `https://wa.me/${WA}?text=${encodeURIComponent(text())}`;
      if (!window.open(url, '_blank')) location.href = url;
      return;
    }
    const btns = form.querySelectorAll('button');
    btns.forEach((b) => { b.disabled = true; }); say(t.sending);
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: f.name.value, email: f.email.value, projectType: f.need.selectedOptions[0].text, message: `${f.message.value}\n\n${location.pathname}`, website: f.website.value }) });
      if (!r.ok) throw new Error(r.status);
      lead('email_form'); form.reset(); say(t.ok);
    } catch (err) {
      say(t.fail + ' ', true);
      const a = document.createElement('a');
      a.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(text())}`;
      a.textContent = EMAIL; note.append(a);
    } finally { btns.forEach((b) => { b.disabled = false; }); }
  });
})();
