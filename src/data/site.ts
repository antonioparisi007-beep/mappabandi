/**
 * Dati del sito e della società di consulenza.
 * I dati societari (sede, P. IVA, REA) vanno inseriti in CONSULENZA appena disponibili:
 * per legge devono comparire nel footer di un sito aziendale.
 */
export const SITE = {
  /** Marchio del portale (dominio unicabandi.it). */
  name: 'Unica Bandi',
  shortName: 'Unica Bandi',
  tagline: 'Bandi e agevolazioni in Campania, spiegati chiaro',
  description:
    'Tutti i bandi per imprese, startup e professionisti validi in Campania: fondo perduto, finanziamenti agevolati, crediti d’imposta. Schede verificate sulle fonti ufficiali.',
  locale: 'it_IT',
  lang: 'it',
  /** Usato nei dati strutturati e nei link assoluti. */
  url: import.meta.env.SITE ?? 'https://unicabandi.pages.dev',
};

export const CONSULENZA = {
  brand: 'Unica',
  /** Dati societari: lasciare vuoto finché non disponibili (il sito li mostra solo se compilati). */
  ragioneSociale: 'Unica',
  sede: '',
  piva: '',
  rea: '',
  /** Vuote finché non esiste una casella: il sito rimanda al modulo Contatti. */
  email: '',
  emailPrivacy: '',
  telefono: '',
  whatsapp: '',
};

/** Riga dei dati societari per footer e pagine legali (solo i campi compilati). */
export function datiSocietari(): string {
  const c = CONSULENZA;
  return [c.ragioneSociale, c.sede && `Sede legale: ${c.sede}`, c.piva && `P. IVA ${c.piva}`, c.rea && `REA ${c.rea}`]
    .filter(Boolean)
    .join(' · ');
}

/** Persona che verifica le schede (segnale di affidabilità E-E-A-T). */
export const AUTORE = {
  nome: 'Redazione Unica Bandi',
  ruolo: 'Schede curate da Unica',
  bio: 'Ogni scheda è compilata e controllata dato per dato sulle fonti ufficiali (bando, decreto, FAQ) prima della pubblicazione, con il link alla fonte e la data di ultima verifica.',
};

/** Le schede con verificato_da vuoto sono bozze: visibili solo con SHOW_DRAFTS=true. */
export const SHOW_DRAFTS = import.meta.env.SHOW_DRAFTS === 'true' || process.env.SHOW_DRAFTS === 'true';

/** Endpoint dei form (Cloudflare Pages Function in /functions/api). */
export const FORM_ENDPOINTS = {
  contatto: '/api/contatto',
  newsletter: '/api/newsletter',
};

/** ID Google Analytics 4: vuoto = nessun analytics. Si carica solo dopo il consenso. */
export const GA_ID = import.meta.env.PUBLIC_GA_ID ?? '';
