# Come modificare il sito da solo (gratis)

Il sito ha un pannello di gestione stile WordPress: **Pages CMS**. È gratuito, non serve installare niente e i contenuti restano nel repository GitHub.

## Primo accesso (una volta sola)
1. Vai su **https://app.pagescms.org** e clicca **Sign in with GitHub**.
2. Autorizza l'app sull'account `antonioparisi007-beep` e scegli il repository **mappabandi**.
3. A sinistra trovi **Schede bando** e **Guide**.

## Modificare una scheda
1. Apri **Schede bando** e clicca sul bando.
2. Cambia i campi: stato, date, importi, link. In fondo c'è il **testo della scheda**.
3. Clicca **Save**. Il sito si aggiorna da solo in circa un minuto su https://unicabandi.pages.dev.

## Aggiungere un bando nuovo
1. **Schede bando → Add an entry** (oppure duplica una scheda simile).
2. Compila i campi. Nell'indirizzo della pagina (slug) usa minuscole e trattini, ad esempio `campania-compete`.
3. Lascia **Verificato da** vuoto: la scheda resta bozza e non va online.
4. Quando hai controllato tutti i dati sul bando ufficiale, scrivi `Redazione Unica Bandi` in **Verificato da** e salva: la scheda viene pubblicata.

## Regole da ricordare
- Usa solo dati presi dalle fonti ufficiali. Se un dato manca, scrivi `Da verificare`.
- Un bando chiuso non va cancellato: imposta lo stato su **Chiuso**.
- La descrizione per Google deve avere al massimo 155 caratteri, altrimenti la pubblicazione si blocca.
- Il testo usa il formato Markdown: `## Titolo` per i titoli delle sezioni, `- voce` per gli elenchi, `**grassetto**`.

Se una modifica blocca la pubblicazione, il sito resta com'era prima. Puoi chiedere a Claude di sistemarla.
