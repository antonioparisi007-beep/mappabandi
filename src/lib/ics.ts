import type { Bando } from './bandi';

const pad = (n: number) => String(n).padStart(2, '0');
const day = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
const esc = (s: string) => s.replace(/[\\;,]/g, (m) => `\\${m}`).replace(/\n/g, '\\n');

/** Evento "tutto il giorno" sulla scadenza di un bando (RFC 5545). */
export function eventoScadenza(b: Bando, site: URL): string[] {
  if (!b.data.scadenza) return [];
  const end = new Date(b.data.scadenza);
  end.setDate(end.getDate() + 1);
  const url = new URL(`/bandi/${b.id}/`, site).href;
  return [
    'BEGIN:VEVENT',
    `UID:scadenza-${b.id}@${site.hostname}`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
    `DTSTART;VALUE=DATE:${day(b.data.scadenza)}`,
    `DTEND;VALUE=DATE:${day(end)}`,
    `SUMMARY:${esc(`Scadenza: ${b.data.titolo}`)}`,
    `DESCRIPTION:${esc(`Verifica sempre il testo ufficiale. Scheda: ${url}`)}`,
    `URL:${url}`,
    'BEGIN:VALARM',
    'TRIGGER:-P7D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${esc(`Tra 7 giorni scade: ${b.data.titolo}`)}`,
    'END:VALARM',
    'END:VEVENT',
  ];
}

export function calendario(eventi: string[][], nome: string): string {
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Unica Bandi//Scadenze//IT', `X-WR-CALNAME:${esc(nome)}`, ...eventi.flat(), 'END:VCALENDAR']
    .join('\r\n')
    .concat('\r\n');
}
