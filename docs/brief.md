# Brief del sito

Decisioni prese il 10 dicembre 2026, dopo il test utente dell'8 dicembre.
Ogni modifica al sito parte da qui. Se una scelta contraddice questo file,
prima si aggiorna il file, poi il codice.

## Chi è chi

- Il sito è **il sito personale di Adriano Parmentola**.
- **Misuro è il progetto principale del momento**: ha una sezione forte in
  home e una pagina sua (`/metodo/`), ma resta dentro il sito personale.
- **Misuro è ricerca di tesi, gratuita**, con l'Università di Bologna. Non è
  un servizio a pagamento: nessun testo deve farlo sembrare tale.

## Due pubblici, alla pari

Entrambi devono trovare la loro strada **nei primi due schermi** della home.

| Pubblico | Arriva da | Cosa deve trovare subito | Azione |
|---|---|---|---|
| Ristoratori | il biglietto: il QR stampa `/misuro` (pagina Misuro → pagina Sfida) | cosa misura Misuro e perché conviene (dati di Parsa) | compilare il **modulo Google** sulla pagina Sfida |
| Chi cerca un designer | LinkedIn, CV | chi è Adriano, cosa fa, il CV | aprire progetti o CV |

## Frase di posizionamento (bozza da confermare)

> Per i ristoratori che vogliono capire dove il servizio perde tempo e
> clienti, Misuro misura come lavora il locale e indica cosa cambiare per
> primo, con i loro numeri. È una ricerca di tesi con l'Università di
> Bologna: gratuita, con una prova di quattro settimane, e ogni proposta
> parte da un dato misurato, come nel caso Hum.us.

Ogni pezzo viene da testi già pubblicati sul sito; nulla è inventato.

## Durate: una sola versione

- La **prova** nel locale dura **quattro settimane** (il "mese" della sfida).
- I **circa tre mesi** sono la durata della ricerca di tesi, non della prova.
- Dove compaiono tutte e due, va detto esplicitamente che sono cose diverse.

## Regole per chi costruisce

1. **Una CTA principale per pagina.** Su home, `/metodo/` e caso Hum.us porta
   alla pagina Sfida, che ospita il modulo; le altre azioni sono link secondari.
2. **Le etichette dicono l'azione e il guadagno** ("Calcola quanti coperti
   perdi"), mai "Scopri di più".
3. **Nessuna sezione più alta dello schermo**, e la successiva si intravede
   sempre: niente falsi fondi.
4. **Il movimento serve da riscontro o da invito** (un elemento che entra dal
   bordo, un numero che sale), mai come pausa che ferma lo scroll. Sempre
   disattivabile con le animazioni ridotte.
5. **Testi di Misuro nel linguaggio del ristoratore**: problema del locale →
   cosa cambia → quanto vale. I titoli dicono già il risultato.
6. **Dettagli di metodo** (DMADV, Kano, Ppk) solo in un "Come lavoro" da
   aprire o nella pagina del caso Hum.us.
7. **Interattivi con il risultato sempre in vista** e una risposta visibile a
   ogni tocco.
8. **Nessuna pagina è un vicolo cieco**: in fondo c'è sempre un passo dopo.

## Tono

Quello di `docs/tone-of-voice.md` ("tagliente perché vero"). Per i
ristoratori in più: diretto, concreto, curioso. Da evitare: accademico,
tecnico, vago.

## Stile visivo

Resta: lime, Helvetica, molto spazio (`src/styles/tokens.css`). Cambia la
densità: più contenuti visivi e più movimento utile, meno vuoto.

## Ancora da decidere

- [x] Modulo Google collegato, incorporato nella pagina Sfida
      (`SFIDA_FORM_EMBED_URL` in `src/lib/sfida.ts`)
- [x] Il QR del biglietto stampa `/misuro`: porta alla pagina Misuro, poi Sfida e modulo.
      `/sfida` (QR della prima versione) porta ancora alla pagina Sfida
- [ ] Frase di posizionamento definitiva
- [ ] Prove da mostrare ai ristoratori oltre al caso Hum.us
- [x] Referenze tolte dal menu: le citazioni sono già in home
