# Unica Bandi – istruzioni per Claude Code

Portale sui bandi e le agevolazioni validi in Campania, curato da **Unica** (consulenza finanza agevolata). Obiettivi: traffico organico sulle ricerche dei bandi in Campania, schede chiare e affidabili, contatti per la consulenza.
Rispondi sempre in **italiano**. Marchio "Unica Bandi", dominio unicabandi.it (`src/data/site.ts`). Sul sito compare solo la società Unica: nessun riferimento a persone fisiche o a datori di lavoro dei soci.

## Comandi
- `npm run dev:bozze` – sviluppo con anche le bozze · `npm run dev` – come in produzione
- `npm run verifica-bandi` – report su bozze, "Da verificare", errori bloccanti (va lanciato dopo ogni modifica alle schede)
- `npm run build` – build di produzione + indice Pagefind · `npm run build:anteprima` – build con bozze (noindex)

## Regole sui contenuti (vincolanti)
- Fonti dei dati **solo ufficiali**: Regione Campania, BURC, Sviluppo Campania, Invitalia, MIMIT, incentivi.gov.it, Agenzia delle Entrate, Gazzetta Ufficiale, Camere di Commercio, Commissione europea (più SIMEST, Fondo di garanzia, MiC per le loro misure). Testate e blog servono solo a scoprire novità.
- **Mai inventare** importi, percentuali, scadenze o requisiti. Dato assente nella fonte → `"Da verificare"` (frontmatter) o `<span class="dv">Da verificare</span>` (testo).
- Solo bandi **attivi e di peso**: niente misure piccole, troppo ristrette o in chiusura entro pochi giorni. I bonus piccoli ma molto cercati per privati vanno nell'area "Cittadini e famiglie" (`beneficiari: ["cittadini"]`).
- Flusso: bozza (`verificato_da: null`) → verifica dato per dato con report in `verifiche/<slug>.md` → pubblicazione (`verificato_da: "Redazione Unica Bandi"`). Nelle schede pubblicate i dati non confermati non restano come "Da verificare": si rimanda al bando ufficiale.
- I bandi chiusi non si cancellano se già pubblicati: si aggiorna lo stato e si collegano bandi simili aperti.
- Tono chiaro, senza burocratese; spiegare i termini tecnici al primo uso. Mai promettere l'ottenimento del contributo. Nessun logo o stemma istituzionale.

## Schede bando
- Un file per bando in `src/content/bandi/<slug>.md`; schema in `src/content.config.ts`, tassonomia in `src/data/taxonomy.ts`.
- Slug = nome file, minuscolo con trattini, senza anno per le misure che si ripetono.
- Corpo con H2 nell'ordine: Chi può partecipare, Cosa finanzia, L’agevolazione, Come fare domanda, Tempi, Documenti ufficiali, Domande frequenti (`<details><summary>`). "In sintesi", fonti, box consulenza e bandi simili li aggiunge il template.
- `obiettivi`: il primo è l'obiettivo principale (usato dal questionario).

## SEO
Title ≤ 60 caratteri, meta description ≤ 155, un solo H1, BreadcrumbList ovunque, MonetaryGrant sulle schede. Hub con meno di 3 bandi attivi in noindex (automatico). Niente pagine vuote o quasi doppie.

## Modifiche strutturali
Prima di cambiare stack, URL, tassonomia o schema dati chiedi conferma ad Antonio.

## Pannello di gestione
Antonio modifica schede e guide da Pages CMS (app.pagescms.org), configurato in `.pages.yml` (istruzioni in `GUIDA-PANNELLO.md`). Se cambi lo schema in `src/content.config.ts`, aggiorna anche `.pages.yml`.

## Pubblicazione
Push su `main` → Cloudflare Pages (collegato al repository) pubblica il sito; GitHub Actions controlla schede e build e ogni giorno alle 05:17 UTC chiede a Cloudflare una nuova build tramite deploy hook. Form → `functions/api/*` → Brevo (variabili d'ambiente nel README).
