import { type Env, brevo, campo, esc, EMAIL_RE, risposta } from './_brevo';

// POST /api/contatto: richiesta di consulenza → contatto su Brevo + email di notifica a Unica.
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const fd = await request.formData();
  if (campo(fd, 'sito_web')) return risposta(request, true, null, '/grazie/'); // honeypot: bot

  const nome = campo(fd, 'nome', 120);
  const email = campo(fd, 'email', 160).toLowerCase();
  const messaggio = campo(fd, 'messaggio', 4000);
  if (!nome || !EMAIL_RE.test(email) || !messaggio) return risposta(request, false, 'Compila nome, email e messaggio', '', 400);
  if (campo(fd, 'privacy') !== 'si') return risposta(request, false, 'Serve il consenso all’informativa privacy', '', 400);
  if (!env.BREVO_API_KEY) return risposta(request, false, 'Modulo non ancora configurato', '', 503);

  const dati = {
    telefono: campo(fd, 'telefono', 40),
    provincia: campo(fd, 'provincia', 40),
    profilo: campo(fd, 'profilo', 60),
    bando: campo(fd, 'bando', 120),
    origine: campo(fd, 'origine', 40),
    marketing: campo(fd, 'marketing') === 'si',
  };

  // 1) Contatto nel CRM (lista consulenze). La newsletter richiede comunque il doppio opt-in.
  const listIds = [env.BREVO_LISTA_CONTATTI].filter(Boolean).map(Number);
  const c = await brevo(env, '/contacts', {
    email,
    updateEnabled: true,
    listIds,
    attributes: { NOME: nome, SMS: dati.telefono || undefined, PROVINCIA: dati.provincia, PROFILO: dati.profilo, BANDO: dati.bando },
  });
  if (!c.ok && c.status !== 204) console.error('Brevo contacts', c.status, await c.text());

  if (dati.marketing && env.BREVO_LISTA_NEWSLETTER && env.BREVO_DOI_TEMPLATE_ID) {
    await brevo(env, '/contacts/doubleOptinConfirmation', {
      email,
      includeListIds: [Number(env.BREVO_LISTA_NEWSLETTER)],
      templateId: Number(env.BREVO_DOI_TEMPLATE_ID),
      redirectionUrl: `${env.SITE_URL ?? new URL(request.url).origin}/alert/`,
      attributes: { NOME: nome },
    });
  }

  // 2) Notifica a Unica
  if (env.NOTIFICA_EMAIL && env.MITTENTE_EMAIL) {
    const righe = Object.entries({ Nome: nome, Email: email, ...dati })
      .map(([k, v]) => `<tr><td><strong>${esc(k)}</strong></td><td>${esc(String(v))}</td></tr>`)
      .join('');
    const n = await brevo(env, '/smtp/email', {
      sender: { email: env.MITTENTE_EMAIL, name: 'MappaBandi' },
      to: [{ email: env.NOTIFICA_EMAIL }],
      replyTo: { email, name: nome },
      subject: `Nuova richiesta di consulenza${dati.bando ? ` – ${dati.bando}` : ''}`,
      htmlContent: `<table cellpadding="6">${righe}</table><p><strong>Messaggio</strong></p><p>${esc(messaggio).replace(/\n/g, '<br>')}</p>`,
    });
    if (!n.ok) {
      console.error('Brevo smtp', n.status, await n.text());
      return risposta(request, false, 'Invio non riuscito', '', 502);
    }
  }
  return risposta(request, true, null, '/grazie/');
};
