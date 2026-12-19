import type { APIRoute, GetStaticPaths } from 'astro';
import { getBandi, type Bando } from '../../lib/bandi';
import { calendario, eventoScadenza } from '../../lib/ics';

export const getStaticPaths = (async () => {
  const bandi = await getBandi();
  return bandi.filter((b) => b.data.scadenza).map((bando) => ({ params: { slug: bando.id }, props: { bando } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props, site }) => {
  const bando = props.bando as Bando;
  return new Response(calendario([eventoScadenza(bando, site!)], bando.data.titolo), {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
