/**
 * Tassonomia del portale (dal file di conoscenza del progetto).
 * Gli slug sono gli stessi usati nel frontmatter delle schede.
 * Ogni voce ha un'intro breve e originale per l'hub, così le pagine non sono vuote o doppie.
 */

export type Term = { slug: string; label: string; intro: string; plural?: string };

export const STATI = {
  'in-arrivo': { label: 'In arrivo', tone: 'blue' },
  aperto: { label: 'Aperto', tone: 'green' },
  'in-scadenza': { label: 'In scadenza', tone: 'amber' },
  chiuso: { label: 'Chiuso', tone: 'grey' },
  'risorse-esaurite': { label: 'Risorse esaurite', tone: 'grey' },
} as const;
export type Stato = keyof typeof STATI;
export const STATI_ATTIVI: Stato[] = ['aperto', 'in-scadenza', 'in-arrivo'];

export const MODALITA: Record<string, { label: string; spiegazione: string }> = {
  sportello: {
    label: 'A sportello',
    spiegazione: 'Le domande sono valutate in ordine di arrivo finché ci sono risorse.',
  },
  graduatoria: {
    label: 'A graduatoria',
    spiegazione: 'Tutte le domande arrivate entro la scadenza ricevono un punteggio e si forma una classifica.',
  },
  'click-day': {
    label: 'Click day',
    spiegazione: 'Le domande si inviano in un giorno e un’ora precisi: conta l’ordine di invio, spesso al secondo.',
  },
  negoziale: {
    label: 'Procedura negoziale',
    spiegazione: 'Il progetto viene definito e negoziato con l’ente gestore prima della concessione.',
  },
  /* PROPOSTA da confermare: non è nella tassonomia originale (serve per i crediti d'imposta). */
  automatica: {
    label: 'Automatica / comunicazione',
    spiegazione: 'L’agevolazione spetta se si rispettano i requisiti, con comunicazione o domanda all’ente.',
  },
};

export const FORME: Term[] = [
  {
    slug: 'fondo-perduto',
    label: 'Fondo perduto',
    plural: 'Contributi a fondo perduto',
    intro:
      'Somme che non si restituiscono: l’ente copre una parte delle spese del progetto. Sono i contributi più richiesti e quasi sempre hanno regole precise su spese ammissibili e rendicontazione.',
  },
  {
    slug: 'agevolato',
    label: 'Finanziamento agevolato',
    plural: 'Finanziamenti agevolati',
    intro:
      'Prestiti da restituire, ma a tasso zero o ridotto e con durate più lunghe di quelle di mercato. Il vantaggio è la differenza tra il costo del finanziamento agevolato e quello di un prestito ordinario.',
  },
  {
    slug: 'misto',
    label: 'Misto',
    plural: 'Agevolazioni miste',
    intro:
      'Combinano una quota a fondo perduto e una quota di finanziamento agevolato. È la formula tipica delle misure nazionali per nuove imprese e investimenti.',
  },
  {
    slug: 'credito-imposta',
    label: 'Credito d’imposta',
    plural: 'Crediti d’imposta',
    intro:
      'Non arrivano soldi sul conto: l’agevolazione si usa in compensazione per pagare imposte e contributi con l’F24. Spesso basta una comunicazione all’Agenzia delle Entrate, ma le scadenze sono rigide.',
  },
  {
    slug: 'voucher',
    label: 'Voucher',
    plural: 'Voucher',
    intro:
      'Contributi di importo contenuto per acquistare servizi specifici: consulenze, digitale, fiere, formazione. Sono frequenti tra i bandi delle Camere di Commercio.',
  },
  {
    slug: 'garanzia',
    label: 'Garanzia',
    plural: 'Garanzie pubbliche',
    intro:
      'Lo Stato o un fondo pubblico garantisce una parte del prestito bancario: la banca rischia meno e l’impresa ottiene credito più facilmente.',
  },
  {
    slug: 'equity',
    label: 'Equity',
    plural: 'Strumenti di equity',
    intro:
      'Ingresso di capitale nel patrimonio dell’impresa, da parte di fondi pubblici o insieme a investitori privati. Riguarda soprattutto startup e PMI innovative.',
  },
];

export const LIVELLI: Term[] = [
  { slug: 'regionale', label: 'Regionale', intro: '' },
  { slug: 'nazionale', label: 'Nazionale', intro: '' },
  { slug: 'europeo', label: 'Europeo', intro: '' },
  { slug: 'camerale', label: 'Camerale', intro: '' },
  { slug: 'locale', label: 'Locale (Comuni, GAL)', intro: '' },
];

export const BENEFICIARI: Term[] = [
  {
    slug: 'aspiranti-imprenditori',
    label: 'Aspiranti imprenditori',
    intro: 'Bandi per chi non ha ancora una partita IVA o un’impresa e vuole avviare un’attività in Campania.',
  },
  {
    slug: 'startup',
    label: 'Startup',
    intro: 'Agevolazioni per startup, comprese le startup innovative iscritte nella sezione speciale del Registro delle imprese.',
  },
  {
    slug: 'pmi',
    label: 'Micro e PMI',
    intro: 'Bandi per micro, piccole e medie imprese: investimenti, digitale, energia, assunzioni, internazionalizzazione.',
  },
  {
    slug: 'grandi-imprese',
    label: 'Grandi imprese',
    intro: 'Misure aperte anche alle imprese di grande dimensione, spesso con intensità di aiuto più basse.',
  },
  {
    slug: 'professionisti',
    label: 'Professionisti',
    intro: 'Contributi e voucher aperti a liberi professionisti, ordinisti e non, e alle società tra professionisti.',
  },
  {
    slug: 'imprese-agricole',
    label: 'Imprese agricole',
    intro: 'Bandi per aziende agricole, agroalimentari e dello sviluppo rurale, compresi quelli del CSR Campania.',
  },
  {
    slug: 'terzo-settore',
    label: 'Terzo settore',
    intro: 'Opportunità per enti del terzo settore, associazioni, cooperative sociali e imprese sociali.',
  },
  {
    slug: 'giovani',
    label: 'Giovani',
    intro: 'Bandi con requisiti di età o premialità per i giovani, spesso under 35 o under 36.',
  },
  {
    slug: 'donne',
    label: 'Donne',
    intro: 'Misure dedicate o con condizioni migliori per l’imprenditoria femminile.',
  },
  {
    slug: 'cittadini',
    label: 'Cittadini',
    intro: 'Contributi rivolti alle persone fisiche e alle famiglie residenti in Campania.',
  },
];

export const SETTORI: Term[] = [
  { slug: 'commercio', label: 'Commercio', intro: 'Bandi per negozi, attività commerciali e distribuzione.' },
  {
    slug: 'turismo',
    label: 'Turismo e ristorazione',
    intro: 'Agevolazioni per strutture ricettive, bar, ristoranti e servizi turistici.',
  },
  {
    slug: 'artigianato-manifattura',
    label: 'Artigianato e manifattura',
    intro: 'Bandi per imprese artigiane e manifatturiere: macchinari, impianti, ammodernamento.',
  },
  {
    slug: 'agricoltura',
    label: 'Agricoltura e agroalimentare',
    intro: 'Bandi per produzione agricola, trasformazione e filiere agroalimentari.',
  },
  {
    slug: 'cultura-creativita',
    label: 'Cultura e creatività',
    intro: 'Opportunità per imprese culturali e creative, spettacolo, editoria, design.',
  },
  { slug: 'digitale', label: 'Digitale', intro: 'Bandi per digitalizzazione, software, e-commerce e servizi ICT.' },
  {
    slug: 'energia-ambiente',
    label: 'Energia e ambiente',
    intro: 'Agevolazioni per fotovoltaico, efficienza energetica ed economia circolare.',
  },
  {
    slug: 'ricerca-innovazione',
    label: 'Ricerca e innovazione',
    intro: 'Bandi per progetti di ricerca industriale, sviluppo sperimentale e innovazione.',
  },
  { slug: 'servizi', label: 'Servizi', intro: 'Bandi per imprese di servizi alle persone e alle imprese.' },
];

export const OBIETTIVI: Term[] = [
  { slug: 'avvio-attivita', label: 'Avvio attività', intro: '' },
  { slug: 'investimenti', label: 'Investimenti', intro: '' },
  { slug: 'digitalizzazione', label: 'Digitalizzazione', intro: '' },
  { slug: 'energia', label: 'Energia', intro: '' },
  { slug: 'assunzioni-formazione', label: 'Assunzioni e formazione', intro: '' },
  { slug: 'internazionalizzazione', label: 'Internazionalizzazione e fiere', intro: '' },
  { slug: 'ricerca-sviluppo', label: 'Ricerca e sviluppo', intro: '' },
  { slug: 'liquidita-garanzie', label: 'Liquidità e garanzie', intro: '' },
];

export const TERRITORI: Term[] = [
  {
    slug: 'campania',
    label: 'Tutta la Campania',
    intro: 'Bandi validi su tutto il territorio regionale.',
  },
  {
    slug: 'napoli',
    label: 'Napoli',
    intro: 'Bandi per imprese con sede nella città metropolitana di Napoli, compresi i voucher della Camera di Commercio di Napoli.',
  },
  {
    slug: 'salerno',
    label: 'Salerno',
    intro: 'Bandi per imprese della provincia di Salerno, compresi quelli della Camera di Commercio di Salerno.',
  },
  {
    slug: 'caserta',
    label: 'Caserta',
    intro: 'Bandi per imprese della provincia di Caserta, compresi quelli della Camera di Commercio di Caserta.',
  },
  {
    slug: 'avellino',
    label: 'Avellino',
    intro: 'Bandi per imprese della provincia di Avellino, compresi quelli della Camera di Commercio Irpinia Sannio.',
  },
  {
    slug: 'benevento',
    label: 'Benevento',
    intro: 'Bandi per imprese della provincia di Benevento, compresi quelli della Camera di Commercio Irpinia Sannio.',
  },
];

/** Province: i bandi "campania" valgono anche in ogni provincia. */
export const PROVINCE = TERRITORI.filter((t) => t.slug !== 'campania');

export const REGIMI: Record<string, string> = {
  'de-minimis': 'De minimis',
  gber: 'GBER (regolamento generale di esenzione)',
  altro: 'Altro regime',
};

export function label(list: Term[], slug: string): string {
  return list.find((t) => t.slug === slug)?.label ?? slug;
}
