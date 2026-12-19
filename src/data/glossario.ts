export type Voce = { slug: string; termine: string; definizione: string; fonte?: { titolo: string; url: string } };

export const GLOSSARIO: Voce[] = [
  {
    slug: 'aiuti-di-stato',
    termine: 'Aiuti di Stato',
    definizione:
      'Sono i vantaggi economici concessi da una pubblica amministrazione a certe imprese o produzioni (contributi, prestiti agevolati, sgravi, garanzie) che possono falsare la concorrenza nel mercato europeo. In linea generale sono vietati dall’art. 107 del Trattato sul funzionamento dell’UE, salvo le eccezioni previste dalle regole europee: per questo ogni bando indica su quale regime si basa (ad esempio <strong>de minimis</strong> o <strong>GBER</strong>).',
  },
  {
    slug: 'ateco',
    termine: 'ATECO',
    definizione:
      'È la classificazione ISTAT delle attività economiche: un codice numerico che identifica il settore in cui opera un’impresa. Molti bandi ammettono o escludono determinati codici ATECO, quindi è utile controllare quello riportato in visura camerale e la versione della classificazione richiesta dall’avviso.',
  },
  {
    slug: 'click-day',
    termine: 'Click day',
    definizione:
      'È la modalità con cui le domande si presentano in una data e un’ora precise, fissate dal bando: conta l’ordine di invio, quindi le risorse possono esaurirsi in pochi minuti. Serve arrivare preparati, con documenti, firma digitale e <strong>PEC</strong> già pronti. Vedi anche <strong>sportello</strong> e <strong>graduatoria</strong>.',
  },
  {
    slug: 'cofinanziamento',
    termine: 'Cofinanziamento',
    definizione:
      'È la quota di spesa che resta a carico dell’impresa, con risorse proprie o con altri finanziamenti, quando l’agevolazione non copre l’intero investimento. Il bando indica come può essere coperta e se deve essere dimostrata, ad esempio in fase di <strong>rendicontazione</strong>.',
  },
  {
    slug: 'conto-impianti',
    termine: 'Conto impianti',
    definizione:
      'Si parla di contributo “in conto impianti” (o in conto capitale) quando l’aiuto serve ad acquistare o realizzare beni durevoli, come macchinari, attrezzature o impianti. Si distingue dal contributo “in conto esercizio”, che copre costi di gestione. Il trattamento contabile e fiscale è diverso nei due casi: <span class="dv">Da verificare</span> con il proprio commercialista.',
  },
  {
    slug: 'credito-d-imposta',
    termine: 'Credito d’imposta',
    definizione:
      'È un’agevolazione che non arriva come somma di denaro, ma come importo da sottrarre alle imposte o ai contributi dovuti, di norma tramite compensazione nel modello F24. Le regole di utilizzo cambiano da misura a misura. Approfondisci in <a href="/credito-imposta/">Credito d’imposta</a>.',
  },
  {
    slug: 'cumulabilita',
    termine: 'Cumulabilità',
    definizione:
      'Indica se più agevolazioni possono finanziare le stesse spese. Ogni bando fissa i propri limiti e, in ogni caso, il totale degli aiuti non deve superare l’<strong>intensità di aiuto</strong> massima consentita dalle regole europee. Prima di combinare più misure conviene verificare la clausola di cumulo di ciascuna.',
  },
  {
    slug: 'de-minimis',
    termine: 'De minimis',
    definizione:
      'È un regime europeo per aiuti di importo ridotto che, entro certi limiti, non richiedono la valutazione della Commissione. Il massimale generale è di <strong>300.000 €</strong> per impresa unica nell’arco di <strong>tre anni</strong> (Reg. (UE) 2023/2831); per alcuni settori, come trasporto su strada, agricoltura e pesca, valgono regole e limiti specifici. Gli aiuti già ricevuti vanno dichiarati in domanda.',
    fonte: {
      titolo: 'Regolamento (UE) 2023/2831 (de minimis) su EUR-Lex',
      url: 'https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32023R2831',
    },
  },
  {
    slug: 'dotazione-finanziaria',
    termine: 'Dotazione finanziaria',
    definizione:
      'È l’importo complessivo che l’ente mette a disposizione per un bando. Quando le risorse sono finite le domande non vengono più finanziate, anche se il termine formale non è scaduto: per questo lo stato di un bando può diventare “Risorse esaurite”.',
  },
  {
    slug: 'durc',
    termine: 'DURC',
    definizione:
      'Il Documento Unico di Regolarità Contributiva attesta che l’impresa è in regola con i versamenti previdenziali e assicurativi (INPS, INAIL e, dove previsto, Casse edili). Molti bandi lo richiedono prima della concessione o dell’erogazione del contributo.',
  },
  {
    slug: 'esl',
    termine: 'ESL (equivalente sovvenzione lordo)',
    definizione:
      'È il valore di un aiuto espresso come se fosse una sovvenzione a fondo perduto, al lordo delle imposte. Permette di confrontare forme diverse, come un finanziamento a tasso agevolato e un contributo, e di verificare il rispetto dei limiti di aiuto. Il calcolo è fatto dall’ente secondo regole predefinite.',
  },
  {
    slug: 'finanziamento-agevolato',
    termine: 'Finanziamento agevolato',
    definizione:
      'È un prestito a condizioni migliori di quelle di mercato (tasso ridotto o pari a zero, durata lunga, eventuale preammortamento) che l’impresa deve comunque <strong>restituire</strong>. Leggi le differenze con le altre forme nella <a href="/agevolato/">pagina dedicata</a>.',
  },
  {
    slug: 'firma-digitale',
    termine: 'Firma digitale',
    definizione:
      'È una firma elettronica qualificata, con valore legale equivalente a quella autografa, rilasciata da un prestatore accreditato su dispositivo o in modalità remota. Spesso serve al legale rappresentante per firmare la domanda e gli allegati; i tempi di rilascio vanno messi in conto prima della scadenza.',
  },
  {
    slug: 'fondo-perduto',
    termine: 'Fondo perduto',
    definizione:
      'È un contributo che <strong>non va restituito</strong>, purché si rispettino gli obblighi del bando (realizzare il progetto, rendicontare le spese, mantenere i requisiti). Spesso copre solo una parte dell’investimento. Vai alla pagina <a href="/fondo-perduto/">Fondo perduto</a>.',
  },
  {
    slug: 'gber',
    termine: 'GBER',
    definizione:
      'È il Regolamento generale di esenzione per categoria (Reg. (UE) 651/2014): dichiara compatibili con il mercato interno alcune categorie di aiuti, che quindi non devono essere notificati alla Commissione europea se rispettano condizioni e limiti di intensità. Molti bandi regionali e nazionali si fondano su questo regolamento.',
    fonte: {
      titolo: 'Regolamento (UE) 651/2014 (GBER) su EUR-Lex',
      url: 'https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32014R0651',
    },
  },
  {
    slug: 'graduatoria',
    termine: 'Graduatoria',
    definizione:
      'È la modalità in cui le domande, raccolte in una finestra di tempo, vengono valutate e ordinate in base a punteggi o criteri di merito; ricevono il contributo quelle che si collocano in posizione utile fino a esaurimento delle risorse. L’ordine di arrivo, in genere, non conta.',
  },
  {
    slug: 'impresa-in-difficolta',
    termine: 'Impresa in difficoltà',
    definizione:
      'È una definizione europea basata su indicatori economico-patrimoniali (ad esempio perdita rilevante del capitale sociale) o sulla sottoposizione a procedure concorsuali. Molti bandi escludono le imprese in difficoltà: la verifica puntuale dipende dal regolamento richiamato, quindi controlla i criteri nell’avviso. Puoi fare un primo controllo con la <a href="/verifica-requisiti/">verifica requisiti</a>.',
  },
  {
    slug: 'intensita-di-aiuto',
    termine: 'Intensità di aiuto',
    definizione:
      'È la percentuale massima delle spese ammissibili che può essere coperta dall’agevolazione, calcolata al lordo delle imposte. Il valore dipende dal bando, dalla dimensione dell’impresa e dalle regole europee applicate: non va confuso con la percentuale di fondo perduto, che può essere una sola parte dell’aiuto totale.',
  },
  {
    slug: 'microimpresa-pmi',
    termine: 'Microimpresa e PMI',
    definizione:
      'La definizione UE (Raccomandazione 2003/361/CE) si basa su occupati e dati economici. <strong>Micro</strong>: meno di 10 occupati e fatturato o totale di bilancio fino a 2 milioni di euro. <strong>Piccola</strong>: meno di 50 occupati e fino a 10 milioni. <strong>Media</strong>: meno di 250 occupati e fatturato fino a 50 milioni o totale di bilancio fino a 43 milioni. Contano anche i rapporti con imprese collegate o associate.',
    fonte: {
      titolo: 'Raccomandazione 2003/361/CE su EUR-Lex',
      url: 'https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32003H0361',
    },
  },
  {
    slug: 'pec',
    termine: 'PEC',
    definizione:
      'La Posta Elettronica Certificata è un indirizzo email che dà valore legale all’invio e alla ricezione dei messaggi. Le imprese ne hanno una obbligatoria, iscritta nel Registro delle imprese, e i bandi la usano spesso per domande, comunicazioni e richieste di integrazione.',
  },
  {
    slug: 'rendicontazione',
    termine: 'Rendicontazione',
    definizione:
      'È la presentazione all’ente delle spese sostenute, con fatture, prove di pagamento e relazioni, per ottenere l’erogazione del contributo. Spese non ammissibili, pagamenti non tracciabili o documenti mancanti possono ridurre l’importo erogato. Per l’elenco degli errori più comuni consulta la guida su fondo perduto, agevolato e misto.',
  },
  {
    slug: 'revoca',
    termine: 'Revoca',
    definizione:
      'È il provvedimento con cui l’ente annulla l’agevolazione concessa, ad esempio per mancato rispetto di obblighi, dichiarazioni non veritiere o progetto non realizzato. Può comportare la restituzione delle somme già ricevute, con le modalità previste dal bando.',
  },
  {
    slug: 'sal',
    termine: 'SAL (stato avanzamento lavori)',
    definizione:
      'Indica a che punto è il progetto. Nei bandi con erogazione a tranche l’impresa presenta uno o più SAL, cioè rendiconta una parte delle spese realizzate, per ricevere una quota intermedia del contributo prima del saldo finale. Numero e soglie dei SAL sono fissati da ciascun bando.',
  },
  {
    slug: 'spid',
    termine: 'SPID',
    definizione:
      'Il Sistema Pubblico di Identità Digitale è l’insieme di credenziali con cui si accede ai servizi online della pubblica amministrazione. Molte piattaforme di presentazione delle domande richiedono SPID, o in alternativa la CIE, del legale rappresentante o di un delegato.',
  },
  {
    slug: 'sportello',
    termine: 'Sportello',
    definizione:
      'È la modalità in cui le domande si presentano in un periodo di apertura e vengono esaminate in ordine cronologico di arrivo, fino a esaurimento delle risorse. Chi presenta prima, a parità di requisiti, ha più possibilità che i fondi siano ancora disponibili. Si distingue dal <strong>click day</strong> e dalla <strong>graduatoria</strong>.',
  },
  {
    slug: 'startup-innovativa',
    termine: 'Startup innovativa',
    definizione:
      'È una società di capitali, non quotata, di recente costituzione e con oggetto sociale legato a prodotti o servizi ad alto valore tecnologico, iscritta alla sezione speciale del Registro delle imprese (disciplina nel DL 179/2012). I requisiti puntuali, come soglie di spese in ricerca e sviluppo o composizione del team, sono: <span class="dv">Da verificare</span> sulla fonte normativa aggiornata.',
  },
  {
    slug: 'voucher',
    termine: 'Voucher',
    definizione:
      'È un contributo di importo limitato destinato a spese specifiche, per esempio consulenze, formazione, digitalizzazione o partecipazione a fiere. Di solito è a fondo perduto e ha regole di domanda più semplici rispetto ai grandi progetti di investimento.',
  },
  {
    slug: 'zes-unica',
    termine: 'ZES Unica',
    definizione:
      'È la Zona Economica Speciale unica per il Mezzogiorno, istituita dal DL 124/2023 e operativa dal 2024, che riunisce le regioni meridionali, Campania compresa. Prevede procedure semplificate e misure dedicate alle imprese che investono nell’area, tra cui un credito d’imposta: condizioni, importi e scadenze vanno verificati sulle fonti ufficiali, <span class="dv">Da verificare</span> per ogni misura.',
  },
];
