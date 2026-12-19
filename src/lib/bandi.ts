import { getCollection, type CollectionEntry } from 'astro:content';
import { SHOW_DRAFTS } from '../data/site';
import { STATI_ATTIVI, type Stato } from '../data/taxonomy';

export type Bando = CollectionEntry<'bandi'>;

export const DA_VERIFICARE = 'Da verificare';
const GIORNI_IN_SCADENZA = 15;
const MS_GIORNO = 86_400_000;

/** Data di riferimento del build (il sito si ricostruisce ogni giorno). */
export const OGGI = (() => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
})();

export function isBozza(b: Bando): boolean {
  return !b.data.verificato_da || b.data.verificato_da.trim() === '' || b.data.verificato_da.startsWith('[');
}

/**
 * Stato calcolato al build: lo stato scritto nella scheda resta la fonte,
 * ma date passate o vicine lo aggiornano (In arrivo → Aperto → In scadenza → Chiuso).
 * "Chiuso" e "Risorse esaurite" impostati a mano non vengono mai sovrascritti.
 */
export function statoEffettivo(b: Bando, oggi = OGGI): Stato {
  const { stato, apertura, scadenza } = b.data;
  if (stato === 'chiuso' || stato === 'risorse-esaurite') return stato;
  if (scadenza && scadenza.getTime() < oggi.getTime()) return 'chiuso';
  if (apertura && apertura.getTime() > oggi.getTime()) return 'in-arrivo';
  if (stato === 'in-arrivo' && !apertura) return 'in-arrivo';
  if (scadenza) {
    const giorni = Math.ceil((scadenza.getTime() - oggi.getTime()) / MS_GIORNO);
    if (giorni <= GIORNI_IN_SCADENZA) return 'in-scadenza';
  }
  return 'aperto';
}

export function isAttivo(b: Bando): boolean {
  return STATI_ATTIVI.includes(statoEffettivo(b));
}

export function giorniAllaScadenza(b: Bando, oggi = OGGI): number | null {
  if (!b.data.scadenza) return null;
  return Math.ceil((b.data.scadenza.getTime() - oggi.getTime()) / MS_GIORNO);
}

/** Controlli bloccanti: una scheda verificata deve avere fonti e data di verifica. */
function validaPubblicabile(b: Bando) {
  if (isBozza(b)) return;
  const errori: string[] = [];
  if (b.data.link_ufficiale === DA_VERIFICARE) errori.push('link_ufficiale mancante');
  if (b.data.link_atto === DA_VERIFICARE) errori.push('link_atto mancante');
  if (b.data.slug !== b.id) errori.push(`slug "${b.data.slug}" diverso dal nome file "${b.id}"`);
  if (errori.length) {
    throw new Error(`Scheda "${b.id}" segnata come verificata ma non pubblicabile: ${errori.join(', ')}`);
  }
}

const ORDINE_STATO: Record<Stato, number> = {
  'in-scadenza': 0,
  aperto: 1,
  'in-arrivo': 2,
  chiuso: 3,
  'risorse-esaurite': 4,
};

/** Ordine standard: prima i bandi attivi, poi per scadenza più vicina, poi alfabetico. */
export function ordina(a: Bando, b: Bando): number {
  const sa = ORDINE_STATO[statoEffettivo(a)];
  const sb = ORDINE_STATO[statoEffettivo(b)];
  if (sa !== sb) return sa - sb;
  const da = a.data.scadenza?.getTime() ?? Infinity;
  const db = b.data.scadenza?.getTime() ?? Infinity;
  if (da !== db) return da - db;
  return a.data.titolo.localeCompare(b.data.titolo, 'it');
}

/** Tutti i bandi pubblicabili (bozze escluse, salvo anteprima). */
export async function getBandi(): Promise<Bando[]> {
  const tutti = await getCollection('bandi');
  tutti.forEach(validaPubblicabile);
  return tutti.filter((b) => SHOW_DRAFTS || !isBozza(b)).sort(ordina);
}

/** Filtri per hub. I bandi "campania" valgono in ogni provincia. */
export const filtri = {
  forma: (slug: string) => (b: Bando) => b.data.forma_aiuto.includes(slug as never),
  beneficiario: (slug: string) => (b: Bando) => b.data.beneficiari.includes(slug as never),
  settore: (slug: string) => (b: Bando) => b.data.settori.includes(slug as never),
  provincia: (slug: string) => (b: Bando) =>
    b.data.territori.includes(slug) || b.data.territori.includes('campania'),
};

/** Regola SEO: un hub con meno di 3 bandi attivi resta in noindex. */
export function hubNoindex(lista: Bando[]): boolean {
  return lista.filter(isAttivo).length < 3;
}

/** 2-3 bandi simili: più tassonomie in comune, con preferenza per quelli attivi. */
export function simili(b: Bando, tutti: Bando[], n = 3): Bando[] {
  const punteggio = (x: Bando) => {
    let p = 0;
    p += x.data.forma_aiuto.filter((f) => b.data.forma_aiuto.includes(f)).length * 3;
    p += x.data.beneficiari.filter((f) => b.data.beneficiari.includes(f)).length * 2;
    p += x.data.obiettivi.filter((f) => b.data.obiettivi.includes(f)).length * 2;
    p += x.data.settori.filter((f) => b.data.settori.includes(f)).length;
    if (isAttivo(x)) p += 4;
    return p;
  };
  return tutti
    .filter((x) => x.id !== b.id)
    .map((x) => ({ x, p: punteggio(x) }))
    .filter(({ p }) => p > 0)
    .sort((a, b2) => b2.p - a.p)
    .slice(0, n)
    .map(({ x }) => x);
}

const fmtData = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
const fmtBreve = new Intl.DateTimeFormat('it-IT', { day: '2-digit', month: 'short', year: 'numeric' });

export function data(d: Date | null | undefined, breve = false): string {
  if (!d) return '';
  return (breve ? fmtBreve : fmtData).format(d);
}

export function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** Testo per la scadenza, adatto a card e box "In sintesi". */
export function testoScadenza(b: Bando): string {
  const s = statoEffettivo(b);
  if (s === 'risorse-esaurite') return 'Risorse esaurite';
  if (b.data.scadenza) return data(b.data.scadenza);
  if (s === 'in-arrivo') return b.data.apertura ? `Apre il ${data(b.data.apertura)}` : 'Apertura da definire';
  if (s === 'chiuso') return 'Chiuso';
  return b.data.modalita === 'sportello' ? 'Fino a esaurimento risorse' : DA_VERIFICARE;
}

/** Bonus rivolti solo a cittadini e famiglie (mostrati in un'area separata). */
export function perCittadini(b: Bando): boolean {
  return b.data.beneficiari.every((x) => x === 'cittadini');
}

/** Nelle schede pubblicate i "Da verificare" diventano un rimando al bando ufficiale. */
export function valore(b: Bando, v: string): string {
  if (isBozza(b) || !v.includes(DA_VERIFICARE)) return v;
  if (v.trim().startsWith(DA_VERIFICARE)) return 'Vedi il bando ufficiale';
  return v.replaceAll(DA_VERIFICARE, 'vedi bando ufficiale');
}

export function href(b: Bando): string {
  return `/bandi/${b.id}/`;
}
