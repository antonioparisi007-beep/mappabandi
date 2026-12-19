/**
 * Funzioni condivise per i form (Cloudflare Pages Functions → Brevo).
 * Variabili d'ambiente da impostare su Cloudflare Pages (Settings → Environment variables):
 *   BREVO_API_KEY            chiave API Brevo (segreta)
 *   BREVO_LISTA_CONTATTI     ID lista Brevo per le richieste di consulenza
 *   BREVO_LISTA_NEWSLETTER   ID lista Brevo per gli alert
 *   BREVO_DOI_TEMPLATE_ID    ID template Brevo di conferma doppio opt-in
 *   NOTIFICA_EMAIL           casella di Unica che riceve le richieste
 *   MITTENTE_EMAIL           mittente verificato su Brevo
 *   SITE_URL                 es. https://www.unicabandi.it
 */
export interface Env {
  BREVO_API_KEY: string;
  BREVO_LISTA_CONTATTI?: string;
  BREVO_LISTA_NEWSLETTER?: string;
  BREVO_DOI_TEMPLATE_ID?: string;
  NOTIFICA_EMAIL?: string;
  MITTENTE_EMAIL?: string;
  SITE_URL?: string;
}

const API = 'https://api.brevo.com/v3';

export async function brevo(env: Env, path: string, body: unknown): Promise<Response> {
  return fetch(`${API}${path}`, {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(body),
  });
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const TEL_RE = /^\+?[\d\s./-]{8,18}$/;

export function campo(fd: FormData, nome: string, max = 500): string {
  return String(fd.get(nome) ?? '').trim().slice(0, max);
}

export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

/** Risposta JSON per le chiamate fetch, redirect per l'invio classico del form. */
export function risposta(req: Request, ok: boolean, errore: string | null, redirect: string, status = 200): Response {
  const vuoleJson = (req.headers.get('accept') ?? '').includes('application/json');
  if (vuoleJson) return Response.json(ok ? { ok: true } : { ok: false, errore }, { status: ok ? 200 : status });
  if (ok) return Response.redirect(new URL(redirect, req.url).href, 303);
  return new Response(`Errore: ${errore}. Torna indietro e riprova.`, { status, headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
