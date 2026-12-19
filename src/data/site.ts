/**
 * Dati del sito e della società di consulenza.
 * Tutto ciò che è "DA COMPLETARE" va inserito prima del lancio
 * (dati societari obbligatori nel footer: ragione sociale, sede, P. IVA, REA).
 */
export const SITE = {
  /** Nome provvisorio: si cambia solo qui. */
  name: 'MappaBandi Campania',
  shortName: 'MappaBandi',
  tagline: 'Bandi e agevolazioni in Campania, spiegati chiaro',
  description:
    'Tutti i bandi per imprese, startup e professionisti validi in Campania: fondo perduto, finanziamenti agevolati, crediti d’imposta. Schede verificate sulle fonti ufficiali.',
  locale: 'it_IT',
  lang: 'it',
  /** Usato nei dati strutturati e nei link assoluti. */
  url: import.meta.env.SITE ?? 'https://www.mappabandi.it',
};

export const CONSULENZA = {
  brand: 'Unica',
  /** DA COMPLETARE: dati societari per footer e note legali. */
  ragioneSociale: 'Unica [forma giuridica – DA COMPLETARE]',
  sede: '[Indirizzo sede legale – DA COMPLETARE]',
  piva: '[P. IVA – DA COMPLETARE]',
  rea: '[REA – DA COMPLETARE]',
  email: '[email@dominio.it – DA COMPLETARE]',
  telefono: '',
  whatsapp: '',
};

/** Persona che verifica le schede (segnale di affidabilità E-E-A-T). */
export const AUTORE = {
  nome: 'Antonio',
  ruolo: 'Business analyst, esperto di incentivi pubblici',
  bio: 'Lavora da anni su istruttorie, verifiche e rendicontazione di agevolazioni per imprese e startup. Verifica ogni scheda sul testo ufficiale del bando prima della pubblicazione.',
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
