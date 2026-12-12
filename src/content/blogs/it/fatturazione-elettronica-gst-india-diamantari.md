**In breve.** Nell’e-invoicing GST indiano, l’impresa prepara la fattura e ne comunica i dati a un Invoice Registration Portal (IRP) quando il documento rientra nell’obbligo. Il portale restituisce i dati di registrazione, tra cui l’Invoice Reference Number (IRN) e il codice QR. Per un commerciante di diamanti, il lavoro più utile viene prima della trasmissione: confermare la parte che acquista, verificare il GSTIN pertinente, tradurre correttamente peso e unità di vendita nella fattura e far approvare valuta, importi e trattamento fiscale. Una registrazione riuscita non equivale a un incasso o a una dichiarazione GST presentata.

Il commerciale ha negoziato una partita in dollari per carato. Quando il magazzino conferma il peso da fatturare, l’amministrazione deve ricostruire come quel prezzo entra nel documento fiscale. Poi scopre che il GSTIN inserito nella bozza appartiene a un’altra registrazione della società cliente. Se il team risolve soltanto il problema che blocca l’invio, può lasciare passare quello più costoso: fatturare un peso diverso da quello effettivamente venduto o alla parte sbagliata.

Questa guida è in italiano per chi lavora con imprese indiane di diamanti. Riguarda la Goods and Services Tax (GST) indiana, non l’IVA o il Sistema di Interscambio italiani. Offre un metodo per organizzare i dati e le verifiche: non decide se un documento reale rientra nell’obbligo, non assegna codici HSN e non indica quale aliquota usare.

## Prima chiarisci obbligo, operazioni e termini

La [notifica 10/2023 del Central Board of Indirect Taxes and Customs](https://einvoice6.gst.gov.in/content/wp-content/uploads/2023/05/GST-notification-10-central-tax-english-2023.pdf), con effetto dal 1° agosto 2023, ha sostituito dieci crore con cinque crore nella notifica di riferimento. La formulazione da leggere nel testo applicabile è quella del **superamento** della soglia, non quella del raggiungimento. Cinque crore corrispondono a 50 milioni di rupie. Il [riepilogo ufficiale ospitato dall’IRP](https://einvoice6.gst.gov.in/content/einvoice-mandate/) richiama il fatturato aggregato in uno degli esercizi finanziari precedenti a partire dal 2017-18. Non calcolarlo usando soltanto le vendite del singolo punto vendita o di un unico GSTIN: la valutazione aggregata si riferisce al PAN, l’identificativo fiscale alla cui base fanno capo le registrazioni pertinenti.

Superare una soglia non rende identici tutti i documenti. L’amministrazione deve verificare soggetti, eventuali esenzioni e operazioni effettivamente coperte. L’e-invoicing è previsto per determinate operazioni, tra cui documenti B2B ed esportazioni nel perimetro applicabile; non estenderlo automaticamente a ogni vendita al consumatore. Non dare per scontato che una fattura internazionale sia esclusa, o che ogni cliente estero debba avere un GSTIN indiano. La sezione dedicata ai campi del destinatario va compilata secondo il tipo di operazione approvato. Anche uno stato di abilitazione del portale, preso da solo, non sostituisce la valutazione dell’obbligo e delle esenzioni.

C’è una seconda soglia con una funzione diversa. Secondo l’[avviso IRP sul termine di trasmissione](https://einvoice6.gst.gov.in/content/revised-time-limit-for-e-invoice-reporting-for-businesses-with-aato-of-%E2%82%B910-crores-above/), dal 1° aprile 2025 i contribuenti interessati con fatturato aggregato annuo pari o superiore a 10 crore devono comunicare i documenti pertinenti entro 30 giorni dalla data del documento. La restrizione riguarda fatture e note di debito o di credito soggette al processo. Oltre la finestra il sistema limita la generazione dell’IRN. Non è un periodo di attesa consigliato, un rinvio dei termini di emissione o la soglia che determina di per sé l’obbligo di fatturazione elettronica.

Crea una mappa interna con vendita nazionale a impresa registrata, vendita al consumatore se presente, esportazione e rettifica. Per ogni caso annota chi ha convalidato il percorso, quali campi devono arrivare dal commerciale e chi prende in carico un ritardo. Una nuova filiale o un nuovo tipo di fornitura è motivo per rivedere la mappa. Un responsabile deve poter risalire alla decisione della contabilità, invece di inferirla dalla fattura dell’ordine precedente.

## Dall’offerta al documento fiscale: quali dati controllare

Il [tracciato GST e-invoice pubblicato dall’IRP](https://einvoice6.gst.gov.in/content/notified-e-invoice-schema/) organizza le informazioni del documento, delle parti, delle righe e degli importi. Non è un modulo da riempire ricopiando tutti i campi a prescindere: alcuni sono condizionati al tipo di operazione e l’applicazione concreta richiede conferma. Il gestionale dovrebbe recuperare dati controllati alla fonte e far emergere quello che deve ancora essere approvato.

Un cliente incontrato a una fiera può comparire nel CRM con il solo nome commerciale. Prima della fattura identifica l’entità contraente e, dove pertinente, verifica il GSTIN della registrazione che deve ricevere il documento. Confronta la denominazione legale e i dati di fatturazione con ordine e anagrafica approvata. Una stringa ben formata non garantisce che sia stata selezionata la parte corretta. Anche indirizzo di consegna e parte fatturata possono essere diversi per motivi legittimi: un indirizzo di magazzino non cambia automaticamente il destinatario fiscale.

Per ogni pietra o lotto separa il peso fisico, il conteggio dei pezzi, la quantità effettivamente venduta e l’unità su cui è stato concordato il prezzo. Un diamante può pesare 0,82 ct ed essere venduto per pezzo; un lotto può includere più gemme e avere un prezzo per carato. Se il lotto è stato suddiviso, verifica il peso della sola porzione venduta. Un referto aiuta a identificare la pietra, ma non sostituisce la conferma di quale parte del lotto è stata accettata. Per un peso discusso tra magazzino e cliente, sospendi la riga: non lasciare che prevalga l’ultimo valore immesso in un file.

| **Dato** | **Controllo prima dell’IRP** | **Errore da intercettare** |
|---|---|---|
| Identità delle parti | Confronta anagrafica approvata e ordine | GSTIN valido associato a un’altra registrazione |
| Righe vendute | Ricostruisci l’accettazione e i riferimenti interni | Fatturazione di gemme ancora in visione |
| Quantità e prezzo | Leggi insieme valore, unità e valuta | Prezzo a carato moltiplicato per pezzi |
| Importi fiscali | Verifica con chi ha approvato trattamento e totali | Conversione o classificazione copiata da un altro ordine |

La valuta commerciale è un dato dell’accordo, non una scorciatoia per decidere come predisporre la fattura fiscale. Parti dall’offerta originale e rendi tracciabili il criterio e i valori approvati da chi è responsabile, nei campi appropriati. Verifica il totale per riga prima di quello complessivo, perché due errori di segno opposto possono compensarsi nel totale. Per classificazione HSN, luogo di fornitura, imposta e condizioni eventualmente particolari, chiedi al referente fiscale di confermare il caso. Una descrizione di magazzino come «diamante bianco» non determina da sola il trattamento fiscale.

## Caso di prova GST-065: prezzo in USD, fattura nel formato approvato

Un intermediario indiano e un compratore registrato concordano una vendita in uno scenario fittizio. L’offerta riporta 1,25 ct da un lotto a 640 USD per carato. Il valore commerciale illustrativo della riga è 800 USD, prima di altre componenti. Il lotto originale pesava di più e comprendeva gemme che restano in stock. Il commerciale salva l’accettazione per 1,25 ct; magazzino conferma la porzione e collega la riga all’identificativo interno. Nessuna pietra non venduta entra nella bozza.

L’amministrazione prepara i dati della fattura fiscale secondo la valuta e il trattamento approvati per quel caso, senza copiare il totale dell’offerta nel campo fiscale per comodità. Il fascicolo conserva il collegamento alla quotazione in USD, la modalità approvata di passaggio ai valori del documento e ciascun importo risultante. L’esempio non stabilisce un tasso di cambio, un metodo fiscale, un codice HSN o un’aliquota. È una prova per vedere se due persone diverse possono ricostruire gli stessi importi partendo dalla stessa transazione.

Prima dell’invio, il controllo rivela che il GSTIN selezionato si riferisce a un’altra registrazione del compratore. La bozza si ferma. Il responsabile confronta il dato con l’ordine approvato, conferma la registrazione effettiva e annota la rettifica. Se il cambiamento comporta una diversa valutazione fiscale, chi ha approvato i valori li riesamina. Non serve cambiare arbitrariamente numero o data per far quadrare un caso non ancora chiarito.

Il responsabile abilitato invia i dati definitivi all’IRP applicabile. Alla risposta positiva confronta i dati di registrazione restituiti, inclusi IRN e QR, con la fattura originaria e li collega al record corretto. La prova ha esito positivo soltanto se un collega riesce a risalire dall’IRN alla fattura e da questa alla riga venduta, senza aprire tre file anonimi. Utilizza identificativi di prova e un ambiente adatto, non documenti reali o un portale di produzione per simulare un errore.

Se il compratore paga a scadenza, la fattura può risultare registrata ma non incassata per settimane. Il fascicolo non va marcato «chiuso» in blocco: registrazione IRP, contabilizzazione, spedizione e incasso hanno prove diverse. In una vendita parziale puoi inoltre avere pietre ancora disponibili nello stesso lotto; il codice IRN di una riga non è un ordine di scarico del lotto intero.

## Ricevuta incerta, errori e riconciliazione

Per un errore restituito dal portale, conserva il messaggio con la fattura interessata e accertane la causa prima di correggere. Un errore di significato nei dati richiede il proprietario del dato, non soltanto chi usa l’interfaccia. Un errore tecnico richiede il controllo del canale, del contesto e dello stato effettivo. Se una trasmissione perde la risposta, non trattare il silenzio come rifiuto: verifica il riferimento già esistente, cerca l’esito tramite il percorso ufficiale o di assistenza previsto e annota il prossimo controllo.

Un documento già registrato non si ripara alterando soltanto il PDF di cortesia. Prima di intervenire bisogna confermare l’esito, il tipo di correzione permesso e i relativi termini. Il referente fiscale e operativo stabilisce se serve il percorso di annullamento, di rettifica o un altro intervento previsto; non si procede per tentativi cambiando numero, data o importi finché il portale accetta. Se un documento ha superato una finestra applicabile, assegnalo a chi può gestire l’anomalia in modo documentato. Non aggiornare la data per aggirare il controllo.

Tieni un elenco delle eccezioni quando una persona deve attendere conferme da un’altra squadra. Per ogni pratica, indica documento, stato noto, responsabile e prossimo controllo. Una fattura approvata ma non inviata richiede un intervento diverso da una ricevuta disponibile ma non collegata; concentrarsi sul solo totale delle pratiche aperte nasconde questa differenza. Per verificare la qualità della procedura, conta quante anomalie rimangono senza proprietario o cambiano stato senza prova, non soltanto quante fatture risultano registrate.

Anche quando i dati registrati vengono riportati in un processo dichiarativo, [GSTN distingue il popolamento dei dati in GSTR-1](https://tutorial.gst.gov.in/downloads/E-invoice_Advisory_GSTR-1.pdf) dalla gestione della dichiarazione. Un IRN non prova che la dichiarazione sia stata presentata o che un titolo di trasporto elettronico sia stato prodotto. Conserva separatamente le verifiche che competono alla contabilità, alla logistica e alla tesoreria. Per esempio, un versamento del cliente senza riferimento si ricerca nel flusso bancario: la scansione del QR non risolve quella riconciliazione.

## Come valutare il flusso nel gestionale

L’[integrazione GST di Carat Logic](/it/integrations/gst-e-invoicing) descrive la trasmissione dei dati per la registrazione e il ritorno della risposta sulla fattura, inclusi IRN e codice QR quando restituiti. Questa funzione non determina quale aliquota usare, non certifica il trattamento fiscale e non equivale a un servizio che presenta ogni dichiarazione o gestisce automaticamente tutti i documenti di trasporto. Chiedi di vedere il percorso effettivo e come distinguere una risposta positiva da una pratica ancora in sospeso.

Per il collaudo, accompagna una fattura lineare con tre casi meno comodi: un GSTIN plausibile ma sbagliato, un importo commerciale a carato da riportare secondo la decisione contabile e una risposta assente dopo l’invio. Assegna il controllo del compratore all’amministrazione, il peso a magazzino e l’esito dell’IRP alla persona abilitata, con un sostituto per le scadenze. Registra cosa si vede nel gestionale, cosa si verifica altrove e chi aggiorna lo stato. Un’attività manuale esplicita ben assegnata è più affidabile di un’automazione presunta.

Rivedi anche il percorso di una rettifica e quello di un’operazione fuori perimetro. Non è necessario che tutti i tipi di documento attraversino lo stesso passaggio; è necessario che il team sappia spiegare perché uno non ci passa e dove resta la prova. Quando un cambiamento normativo o tecnico altera uno stato, aggiorna mappe e casi di prova e non lasciare la decisione soltanto nella memoria di chi ha installato il connettore.

Per esaminare i passaggi sulle tue vendite, [prenota una demo di Carat Logic](/it/contact-us?tab=demo). Porta un ordine anonimizzato con peso e prezzo per carato, il punto in cui oggi verifichi il GSTIN e un esempio di come ritrovi l’esito di una trasmissione. Il confronto chiarirà quali controlli sono già affidabili e dove manca un responsabile.

## Domande frequenti

### Che cos’è l’e-invoicing GST in India?

È la comunicazione dei dati dei documenti GST interessati a un portale di registrazione autorizzato. L’impresa prepara il documento nel proprio sistema; l’IRP registra i dati e restituisce gli elementi pertinenti, tra cui IRN e QR.

### Basta inviare al cliente una fattura in PDF?

No, quando il documento richiede la registrazione. Un PDF è una rappresentazione leggibile; non sostituisce la trasmissione dei dati né l’esito del portale.

### Come si interpreta la soglia di cinque crore?

È la soglia prevista dal testo per il superamento del fatturato aggregato nella valutazione dell’obbligo, nei periodi e per i soggetti pertinenti. Va verificata insieme a operazioni ed esenzioni, non come unico requisito.

### Chi deve rispettare il limite di 30 giorni dell’IRP?

L’avviso lo applica dal 1° aprile 2025 ai contribuenti interessati con fatturato aggregato annuo pari o superiore a dieci crore, per i documenti coperti. Non confonderlo con il criterio per stabilire l’obbligo.

### Come controllo il GSTIN di un compratore?

Confronta il dato dell’anagrafica approvata con il destinatario effettivo dell’ordine e verifica la registrazione pertinente. Non copiare il numero da una fattura di un’altra filiale senza conferma.

### Un prezzo in dollari va riportato invariato?

Non automaticamente. Conserva l’offerta e prepara la fattura nei campi, nella valuta e con il trattamento approvati per l’operazione. Verifica che il prezzo si applichi alla quantità realmente venduta.

### Posso valorizzare un lotto a carato usando il numero di pietre?

No. Se l’accordo è a carato, usa la quantità in carati prevista dall’accordo sul lotto effettivamente venduto; il conteggio delle pietre rimane un dato operativo distinto.

### Cosa faccio se non arriva la risposta del portale?

Controlla prima lo stato della trasmissione esistente e cerca l’eventuale IRN collegato. Se non riesci a confermare l’esito, segui la procedura di assistenza senza creare un duplicato per tentativi.

### Posso decidere il codice HSN da una descrizione di magazzino?

Non senza la verifica pertinente. Conserva la descrizione commerciale, ma chiedi all’amministrazione di confermare classificazione e trattamento per quella fornitura.

### L’IRN dimostra che la fattura è stata pagata o dichiarata?

No. L’IRN identifica la registrazione del documento. Riscontro bancario, contabilizzazione, documenti logistici e presentazione delle dichiarazioni richiedono prove proprie.
