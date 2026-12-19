# MappaBandi Campania

Portale sui bandi e le agevolazioni validi in Campania, curato da **Unica**.
Stack: **Astro 7** (sito statico) · **Pagefind** (ricerca) · **Cloudflare Pages** + Functions (hosting e form) · **Brevo** (CRM e newsletter).

> Il nome “MappaBandi” e il dominio `mappabandi.it` sono **provvisori**: si cambiano in `src/data/site.ts` e in `PUBLIC_SITE_URL`.

## Avvio rapido

```bash
npm install
npm run dev:bozze        # sviluppo con anche le schede in bozza → http://localhost:4321
npm run dev              # sviluppo come in produzione (solo schede verificate)
npm run verifica-bandi   # report: bozze, campi "Da verificare", problemi bloccanti
npm run build            # build di produzione in dist/ + indice di ricerca
npm run build:anteprima  # build con le bozze (noindex, solo uso interno)
npm run preview          # serve dist/ in locale
```

Requisiti: Node 22 o superiore.

## Come si pubblica una scheda bando

1. Crea `src/content/bandi/<slug>.md` copiando una scheda esistente. Lo slug è in minuscolo con trattini, **senza anno** se la misura si ripete, ed è uguale al nome del file.
2. Compila il frontmatter dalla fonte ufficiale. Ciò che non trovi resta `"Da verificare"` (nel testo: `<span class="dv">Da verificare</span>`).
3. **Verifica** importi, scadenze e requisiti sul testo ufficiale, inserisci `link_ufficiale` e `link_atto`, aggiorna `ultima_verifica` e scrivi il tuo nome in `verificato_da`.
4. Fai commit e push su `main`: GitHub Actions controlla le schede, fa la build e pubblica.

Regole automatiche:
- Una scheda con `verificato_da` vuoto è una **bozza**: non viene mai pubblicata in produzione.
- Una scheda verificata senza `link_ufficiale` o `link_atto` **blocca la build**.
- Lo **stato** si aggiorna da solo ogni giorno in base alle date: In arrivo → Aperto → In scadenza (ultimi 15 giorni) → Chiuso. `chiuso` e `risorse-esaurite` messi a mano non vengono mai sovrascritti.
- Gli **hub** (forma di aiuto, beneficiari, settori, province) con meno di 3 bandi attivi vanno in `noindex` e restano fuori dalla sitemap.
- I bandi chiusi restano online, con i bandi simili aperti in evidenza.

## Struttura

```
src/
  content/bandi/       una scheda per bando (Markdown + frontmatter)
  content/guide/       guide
  content.config.ts    schema dati delle schede (validato a ogni build)
  data/site.ts         nome sito, dati Unica, autore  ← DA COMPLETARE prima del lancio
  data/taxonomy.ts     tassonomia (stati, forme, beneficiari, settori, province…)
  data/glossario.ts    voci del glossario
  legal/               bozze di privacy, cookie, note legali (da far rivedere a un legale)
  lib/bandi.ts         logica: stato calcolato, ordinamento, bandi simili, noindex hub
  pages/               tutte le pagine della mappa del sito
functions/api/         Cloudflare Pages Functions: /api/contatto e /api/newsletter → Brevo
scripts/verifica-bandi.mjs
.github/workflows/deploy.yml   build e deploy a ogni push e ogni giorno alle 05:17 UTC
```

Mappa del sito: `/`, `/bandi/`, `/bandi/<slug>/`, `/fondo-perduto/` `/agevolato/` `/misto/` `/credito-imposta/` `/voucher/` `/garanzia/` `/equity/`, `/beneficiari/…`, `/settori/…`, `/province/…`, `/scadenze/` (+ `/scadenze.ics`), `/guide/…`, `/glossario/`, `/novita/`, `/verifica-requisiti/`, `/consulenza/`, `/alert/`, `/cerca/`, `/chi-siamo/`, `/metodo-e-fonti/`, `/contatti/`, `/privacy/`, `/cookie/`, `/note-legali/`, `sitemap.xml`, `robots.txt`.

## Messa online (Cloudflare Pages)

1. Su Cloudflare: **Workers & Pages → Create → Pages → Direct Upload**, nome progetto `mappabandi` (crea solo il progetto).
2. Crea un API token con permesso *Cloudflare Pages: Edit*.
3. Su GitHub, nel repository: **Settings → Secrets and variables → Actions**
   - Secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`
   - Variables: `PUBLIC_SITE_URL` (es. `https://www.mappabandi.it`), `PUBLIC_GA_ID` (facoltativa)
4. Su Cloudflare Pages → progetto → **Settings → Variables and secrets** (servono ai form):
   `BREVO_API_KEY` (secret), `BREVO_LISTA_CONTATTI`, `BREVO_LISTA_NEWSLETTER`, `BREVO_DOI_TEMPLATE_ID`, `NOTIFICA_EMAIL`, `MITTENTE_EMAIL`, `SITE_URL`.
5. Collega il dominio in **Custom domains**.
6. Su Brevo: crea due liste, un template di conferma doppio opt-in, verifica il mittente e crea gli attributi `NOME`, `PROVINCIA`, `PROFILO`, `SETTORE`, `BANDO`.
7. Attiva Google Search Console e invia `https://<dominio>/sitemap.xml`.

## Da completare prima del lancio

- [ ] Nome e dominio definitivi
- [ ] Dati societari di Unica in `src/data/site.ts` (footer obbligatorio)
- [ ] Revisione legale di `src/legal/*.md` (privacy, cookie, note legali, confine con la mediazione creditizia OAM)
- [ ] Verifica delle 5 schede in bozza e almeno 30 schede verificate per il lancio
- [ ] Configurazione di Brevo e Cloudflare (sopra)
- [ ] Immagine social definitiva (`public/og-default.png`)
