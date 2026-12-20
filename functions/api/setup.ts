import type { Env } from './_brevo';

// POST /api/setup – configurazione iniziale di Brevo (liste e mittente). Protetta da un codice monouso. Da eliminare dopo l'uso.
const API = 'https://api.brevo.com/v3';

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const { chiave } = (await request.json().catch(() => ({}))) as { chiave?: string };
  if (!env.BREVO_API_KEY || chiave !== '8acd646388569bbe95e126b6d132cc78') return new Response('Non autorizzato', { status: 403 });

  const h = { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' };
  const get = async (p: string) => (await fetch(API + p, { headers: h })).json() as Promise<any>;
  const post = async (p: string, b: unknown) => {
    const r = await fetch(API + p, { method: 'POST', headers: h, body: JSON.stringify(b) });
    return { status: r.status, body: await r.json().catch(() => null) };
  };

  const out: Record<string, unknown> = {};
  out.account = (await get('/account').catch(() => null))?.email ?? null;
  out.senders = ((await get('/senders')).senders ?? []).map((s: any) => ({ id: s.id, email: s.email, active: s.active }));

  const liste = (await get('/contacts/lists?limit=50')).lists ?? [];
  let cartella = ((await get('/contacts/folders?limit=50')).folders ?? []).find((f: any) => f.name === 'Unica Bandi');
  if (!cartella) cartella = { id: (await post('/contacts/folders', { name: 'Unica Bandi' })).body?.id };
  for (const nome of ['Richieste consulenza', 'Alert bandi']) {
    const esistente = liste.find((l: any) => l.name === nome);
    out[nome] = esistente ? esistente.id : (await post('/contacts/lists', { name: nome, folderId: cartella.id })).body?.id;
  }

  // Attributi usati dai form (se esistono già Brevo risponde con errore, che ignoriamo).
  for (const a of ['NOME', 'PROVINCIA', 'PROFILO', 'BANDO', 'SETTORE'])
    await post(`/contacts/attributes/normal/${a}`, { type: 'text' });

  // Modello per la conferma dell'iscrizione agli alert (doppio opt-in).
  const modelli = (await get('/smtp/templates?limit=50')).templates ?? [];
  const doi = modelli.find((t: any) => t.name === 'Conferma alert Unica Bandi');
  out.doi = doi
    ? doi.id
    : (
        await post('/smtp/templates', {
          templateName: 'Conferma alert Unica Bandi',
          tag: 'optin',
          isActive: true,
          sender: { name: 'Unica Bandi', id: out.senders && (out.senders as any[])[0]?.id },
          subject: 'Conferma la tua iscrizione agli alert di Unica Bandi',
          htmlContent: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#1f2937">
<h2 style="color:#1e3a8a">Conferma la tua iscrizione</h2>
<p>Ciao{{ contact.NOME }},</p>
<p>hai chiesto di ricevere gli alert di <strong>Unica Bandi</strong> sui nuovi bandi e le scadenze in Campania. Per attivarli conferma il tuo indirizzo:</p>
<p style="text-align:center;margin:28px 0"><a href="{{ doubleoptin }}" style="background:#0f5e59;color:#fff;padding:12px 22px;border-radius:8px;text-decoration:none;font-weight:bold">Confermo l’iscrizione</a></p>
<p style="font-size:13px;color:#6b7280">Se non hai richiesto tu l’iscrizione, ignora questa email: non riceverai altri messaggi. Informativa: https://unicabandi.pages.dev/privacy/</p>
</div>`,
        })
      ).body?.id;

  return Response.json(out);
};
