import type { Env } from './_brevo';

// POST /api/setup – configurazione iniziale di Brevo (liste e mittente). Funziona solo se nel corpo
// della richiesta c'è la stessa chiave API salvata su Cloudflare. Da eliminare dopo l'uso.
const API = 'https://api.brevo.com/v3';

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const { chiave } = (await request.json().catch(() => ({}))) as { chiave?: string };
  if (!env.BREVO_API_KEY || chiave !== env.BREVO_API_KEY) return new Response('Non autorizzato', { status: 403 });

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

  return Response.json(out);
};
