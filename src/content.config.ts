import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Schema della scheda bando: è lo "Schema dati della scheda" del file di conoscenza.
 * Campi in più rispetto al documento (tutti opzionali, da confermare):
 *   meta_description, keyword_principale, keyword_secondarie, sintesi,
 *   link_faq, documenti, beneficiari_testo.
 */

const DA_VERIFICARE = 'Da verificare';
const testoODaVerificare = z.string().min(1).default(DA_VERIFICARE);
const linkODaVerificare = z.union([z.url(), z.literal(DA_VERIFICARE)]).default(DA_VERIFICARE);

const bandi = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/bandi' }),
  schema: z.object({
    titolo: z.string(),
    slug: z.string().regex(/^[a-z0-9-]+$/, 'Slug in minuscolo con trattini'),
    ente: z.string(),
    livello: z.enum(['regionale', 'nazionale', 'europeo', 'camerale', 'locale']),
    programma: z.string().optional(),
    stato: z.enum(['in-arrivo', 'aperto', 'in-scadenza', 'chiuso', 'risorse-esaurite']),
    modalita: z.enum(['sportello', 'graduatoria', 'click-day', 'negoziale', 'automatica']),
    forma_aiuto: z
      .array(z.enum(['fondo-perduto', 'agevolato', 'misto', 'credito-imposta', 'voucher', 'garanzia', 'equity']))
      .min(1),
    beneficiari: z
      .array(
        z.enum([
          'aspiranti-imprenditori',
          'startup',
          'pmi',
          'grandi-imprese',
          'professionisti',
          'imprese-agricole',
          'terzo-settore',
          'giovani',
          'donne',
          'cittadini',
        ]),
      )
      .min(1),
    settori: z
      .array(
        z.enum([
          'commercio',
          'turismo',
          'artigianato-manifattura',
          'agricoltura',
          'cultura-creativita',
          'digitale',
          'energia-ambiente',
          'ricerca-innovazione',
          'servizi',
        ]),
      )
      .default([]),
    obiettivi: z
      .array(
        z.enum([
          'avvio-attivita',
          'investimenti',
          'digitalizzazione',
          'energia',
          'assunzioni-formazione',
          'internazionalizzazione',
          'ricerca-sviluppo',
          'liquidita-garanzie',
        ]),
      )
      .default([]),
    territori: z.array(z.string()).min(1),
    apertura: z.coerce.date().nullable().default(null),
    /** null se a sportello fino a esaurimento risorse */
    scadenza: z.coerce.date().nullable().default(null),
    dotazione_eur: testoODaVerificare,
    importo_max_eur: testoODaVerificare,
    intensita: testoODaVerificare,
    regime_aiuti: testoODaVerificare,
    link_ufficiale: linkODaVerificare,
    link_atto: linkODaVerificare,
    ultima_verifica: z.coerce.date(),
    /** Vuoto = bozza non pubblicabile. */
    verificato_da: z.string().nullable().default(null),

    // --- Estensioni opzionali (da confermare) ---
    meta_description: z.string().max(155).optional(),
    keyword_principale: z.string().optional(),
    keyword_secondarie: z.array(z.string()).max(5).default([]),
    /** Una frase: a chi si rivolge e cosa dà. Usata in card e "In sintesi". */
    sintesi: z.string().optional(),
    beneficiari_testo: z.string().optional(),
    link_faq: z.url().optional(),
    documenti: z.array(z.object({ titolo: z.string(), url: z.url() })).default([]),
  }),
});

const guide = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guide' }),
  schema: z.object({
    titolo: z.string(),
    title_seo: z.string().max(60),
    meta_description: z.string().max(155),
    keyword_principale: z.string(),
    keyword_secondarie: z.array(z.string()).max(5).default([]),
    pubblicata: z.coerce.date(),
    aggiornata: z.coerce.date(),
    bozza: z.boolean().default(false),
  }),
});

export const collections = { bandi, guide };
