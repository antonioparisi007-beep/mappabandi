import type { APIRoute } from 'astro';
import { getBandi, isAttivo } from '../lib/bandi';
import { calendario, eventoScadenza } from '../lib/ics';

// Calendario sottoscrivibile con tutte le scadenze dei bandi attivi.
export const GET: APIRoute = async ({ site }) => {
  const bandi = (await getBandi()).filter((b) => isAttivo(b) && b.data.scadenza);
  return new Response(calendario(bandi.map((b) => eventoScadenza(b, site!)), 'Scadenze bandi Campania'), {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
