import { type Env, brevo, campo, EMAIL_RE, risposta } from './_brevo';

// POST /api/newsletter: iscrizione agli alert con doppio opt-in Brevo.
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const fd = await request.formData();
  if (campo(fd, 'sito_web')) return risposta(request, true, null, '/alert/?ok=1');
  const email = campo(fd, 'email', 160).toLowerCase();
  if (!EMAIL_RE.test(email)) return risposta(request, false, 'Email non valida', '', 400);
  if (campo(fd, 'marketing') !== 'si') return risposta(request, false, 'Serve il consenso a ricevere la newsletter', '', 400);
  if (!env.BREVO_API_KEY || !env.BREVO_LISTA_NEWSLETTER || !env.BREVO_DOI_TEMPLATE_ID)
    return risposta(request, false, 'Iscrizione non ancora configurata', '', 503);

  const r = await brevo(env, '/contacts/doubleOptinConfirmation', {
    email,
    includeListIds: [Number(env.BREVO_LISTA_NEWSLETTER)],
    templateId: Number(env.BREVO_DOI_TEMPLATE_ID),
    redirectionUrl: `${env.SITE_URL ?? new URL(request.url).origin}/alert/?confermato=1`,
    attributes: {
      NOME: campo(fd, 'nome', 120),
      PROFILO: campo(fd, 'profilo', 60),
      SETTORE: campo(fd, 'settore', 60),
      PROVINCIA: campo(fd, 'provincia', 40),
    },
  });
  if (!r.ok && r.status !== 204) {
    console.error('Brevo DOI', r.status, await r.text());
    return risposta(request, false, 'Iscrizione non riuscita', '', 502);
  }
  return risposta(request, true, null, '/alert/?ok=1');
};
