## In sintesi

Un PDF ordinario inviato via email mostra la fattura a una persona; una fattura elettronica strutturata rende i dati della fattura interpretabili dal sistema che li riceve. Il formato, il canale di trasmissione e l'esito commerciale sono verifiche diverse. Nel commercio di diamanti e gemme conta soprattutto il modo in cui sono rappresentati unità e prezzi: una riga può avere un totale corretto anche se usa «pezzi» invece di «carati». Controlla il tracciato rispetto all'ordine e al conto visione accettato, registra separatamente consegna, validazione e approvazione e chiudi l'incasso soltanto con evidenza della sua attribuzione.

## Perché il PDF può sembrare giusto anche se il dato non lo è

Un addetto alle vendite apre il PDF di una fattura e vede una descrizione corretta: un diamante identificato dal codice di magazzino, il peso, il prezzo per carato e l'importo. Il cliente riceve anche dati strutturati per alimentare il proprio gestionale. La sua contabilità nota che la riga è arrivata come quantità espressa in pezzi. Il totale coincide con quello del PDF e il sistema non ha segnalato errori aritmetici. Perché fermare la fattura?

Perché quella riga non rappresenta l'accordo. Non è la stessa cosa fatturare 1,20 carati a un prezzo per carato o una pietra a un prezzo per pezzo. Si può concordare uno dei due criteri; non si può sostituire l'uno con l'altro senza verificare la base commerciale e il tracciato richiesto. La differenza conta se il cliente confronta il documento con un ordine, deve giustificare uno scostamento o calcola un conguaglio. Il problema non è che uno dei file sia più bello. È capire quale dato alimenta il processo del cliente e come si collega alla vendita.

## Che cosa distingue i formati

La [Commissione europea](https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108851/What%2Bis%2BeInvoicing) descrive la fatturazione elettronica strutturata come emissione, trasmissione e ricezione in un formato che consente l'elaborazione automatica dei dati. In un normale PDF di cortesia, l'operatore vede l'intestazione, la valuta e il totale. Il gestionale ricevente non dispone necessariamente di campi concordati per distinguere questi dati né di regole per interpretarli. Un lettore OCR può ricavare dati da un PDF, ma i valori estratti vanno verificati; il PDF di partenza e il documento strutturato eventualmente ricostruito non sono la stessa cosa.

Un formato strutturato rappresenta i valori in punti prevedibili secondo il suo tracciato. La disponibilità di XML non basta: il profilo concordato può richiedere codici, identificativi del destinatario o regole più restrittive. Un XML generico non è automaticamente conforme a qualunque rete. Specularmente, l'aspetto di un PDF non prova che il file sia privo di dati strutturati. La [DGFiP francese](https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique) indica Factur-X come esempio di formato ibrido con una rappresentazione leggibile e dati XML. Per capire se il documento è utilizzabile, controlla il profilo e la modalità di trasmissione applicabili, oltre all'aspetto del file.

### Il caso italiano: distinguere copia leggibile e invio al SdI

La [guida dell'Agenzia delle Entrate](https://www1.agenziaentrate.gov.it/web_app_entrate/fatturazione_elettronica.html) distingue il file XML da trasmettere al Sistema di Interscambio (SdI) dalla vista o copia in PDF. Per le operazioni gestite con quel flusso, non si sostituisce l'XML con il PDF ordinario inviato al cliente. La copia resta utile a chi deve leggere o controllare la fattura. Non dedurre dal confronto una regola universale sulle operazioni con l'estero, sulle eccezioni o sulla conservazione: verifica che cosa richiedono la singola operazione e le specifiche vigenti. Tieni distinto anche l'uso di una rete commerciale come Peppol dalle regole di un canale nazionale. La presenza di un collegamento a una rete non attesta, da sola, il supporto di uno specifico adempimento italiano.

## INV-029: un diamante fatturato a peso e un rubino a pezzo

La fattura INV-029 e i codici articolo sotto sono fittizi. La quantità di vendita del diamante è espressa a peso; quella del rubino è un pezzo, anche se il suo peso compare nella descrizione. Gli importi sono in euro. L'esempio confronta l'imponibile delle righe prima delle imposte, senza stabilire un'aliquota o il totale da pagare.

| **Riga** | **Che cosa si vende** | **Prezzo e rettifica** | **Netto prima delle imposte** |
|---|---|---|---|
| D-201 | Diamante: 1,20 ct fatturati | 2.400 euro per carato | 2.880 euro |
| G-202 | Un rubino; peso descrittivo 1,10 ct | 675 euro per pezzo, meno 45 euro di sconto di riga | 630 euro |
| INV-029 | Somma delle righe | 2.880 + 630 | 3.510 euro |

Sul PDF la riga del diamante deve consentire di leggere senza equivoci la quantità di 1,20 ct e la base del prezzo. Nel tracciato strutturato, controlla il significato dei campi, non soltanto la presenza dei numeri. La quantità fatturata è 1,20 nella rispettiva unità e il prezzo è 2.400 per un carato se il profilo supporta tale rappresentazione e corrisponde al contratto. Nell'[elenco delle unità pubblicato da OpenPeppol](https://docs.peppol.eu/poacc/billing/3.0/codelist/UNECERec20/) il carato metrico corrisponde a CTM. Non presumere che quel codice sia il valore corretto in ogni altro profilo. Se il compratore e il fornitore intendono invece fatturare un pezzo a 2.880 euro, questa è una diversa rappresentazione commerciale: si usa soltanto se è concordata, coerente con l'ordine e ammessa dal flusso.

Per il rubino non inserire 1,10 come quantità fatturata. Il peso identifica e descrive la pietra, non moltiplica il prezzo a pezzo. Lo sconto di 45 euro è sulla riga; senza quello sconto, il totale del documento sarebbe diverso. Se un gestionale importa 630 euro come prezzo netto e sottrae anche 45 euro dal prezzo netto, applica due volte la stessa riduzione. L'operatore deve poter ritrovare l'eventuale sconto originale, la sua collocazione e il totale che ne risulta. Un totale formalmente corretto non rimedia alla perdita della base del prezzo né spiega correttamente come è stato ottenuto.

### Il controllo tecnico non vede necessariamente l'accordo

Nel profilo Peppol BIS Billing, la [regola R120](https://docs.peppol.eu/poacc/billing/3.0/2026-Q4/rules/ubl-peppol/PEPPOL-EN16931-R120/) verifica la relazione tra quantità fatturata, prezzo netto rapportato alla quantità di base ed eventuali maggiorazioni o sconti di riga. La [regola R130](https://docs.peppol.eu/poacc/billing/3.0/2026-Q4/rules/ubl-peppol/PEPPOL-EN16931-R130/) riguarda la coerenza del codice unità della quantità di base, quando presente, con quella fatturata. Usa il set di regole attivo per il destinatario. Se una delle due unità è in carati e l'altra in pezzi, il controllo di coerenza può identificare il problema. Se entrambe sono erroneamente indicate in pezzi, il calcolo può invece rimanere coerente. Anche un importo corretto di 2.880 euro può passare una verifica aritmetica mentre l'unità del diamante non rispetta l'ordine.

Il passo successivo è far confrontare il tracciato con l'ordine del cliente e con le righe del conto visione da lui accettate. Una vendita derivata da un conto visione parzialmente approvato deve riflettere quali righe e quantità sono diventate vendita. Non si fattura una gemma ancora in visione solo perché fa parte della stessa spedizione. I riferimenti di magazzino e di laboratorio vanno mappati soltanto dove il tracciato e l'accordo lo prevedono. Non usare un campo riservato al destinatario per trasmettere un certificato. Mantieni le informazioni non necessarie, come il costo di acquisto o il nome del fornitore riservato, fuori dal documento commerciale.

## Quattro esiti da tenere separati

**Validazione dei dati.** Verifica che il documento segua lo schema e le regole di calcolo attive. Controlla tipo di documento, valuta, unità, quantità di base, arrotondamenti e presenza dei riferimenti necessari. Se arriva uno scarto, conserva la causa e rendi chiaro quale versione non ha superato i controlli. Non correggere una riga nel PDF lasciando invariato il tracciato che ha generato lo scarto.

**Trasporto e recapito.** Una ricevuta indica che cosa è avvenuto a un punto del percorso, secondo le regole del canale. Annota servizio, identificativo, data e stato effettivo. Una schermata che mostra «inviato» non dimostra automaticamente che il cliente abbia aperto o contabilizzato la fattura. Se un esito tarda, verifica la trasmissione prima di ripeterla: il reinvio indiscriminato può produrre richieste duplicate o rendere poco chiaro quale versione è valida.

**Verifica commerciale del cliente.** Il cliente può ricevere un documento tecnicamente valido e sospendere l'approvazione perché non trova l'ordine o l'unità non corrisponde. La [specifica OpenPeppol Invoice Response](https://docs.peppol.eu/poacc/upgrade-3/profiles/63-invoiceresponse/) descrive messaggi di risposta distinti dal trasporto nei flussi che li utilizzano. Non presumere che la funzione sia attiva per ogni partner né che la risposta equivalga alla registrazione contabile. Se il cliente contesta la riga del diamante, registra la motivazione e il responsabile, conserva i riferimenti, e usa il procedimento di correzione adatto a quel documento con il supporto della contabilità.

**Incasso e abbinamento.** Registra il pagamento quando esiste evidenza del regolamento e attribuiscilo alla fattura giusta. Un bonifico può coprire più documenti, un acconto può lasciare un residuo e un pagamento può essere in un importo diverso per ragioni da verificare. Né l'esito di consegna né l'approvazione commerciale mostrano da soli quale importo è stato effettivamente incassato. La correzione va completata sul documento o sul processo interessato, non forzando il saldo a zero.

## Scheda di verifica pronta da copiare

Adatta la tabella alla procedura del tuo ufficio e identifica il documento con fornitore, serie, numero e altri riferimenti richiesti. Il PDF leggibile, l'XML e la ricevuta possono essere allegati alla stessa registrazione, secondo le regole e i permessi applicabili. Evita che la vista PDF venga trattata come secondo debito da pagare quando rappresenta lo stesso documento. Non cancellare gli originali per eliminare un doppione.

| **Verifica** | **Evidenza da confrontare** | **Responsabile** | **Decisione** |
|---|---|---|---|
| Formato e destinatario | Profilo attivo, anagrafica e recapito concordato | Amministrazione | Se il destinatario non è verificato, non inviare |
| Righe e prezzi | Ordine, accettazione del conto visione, XML, PDF | Vendite e contabilità | Per D-201 controllare peso e prezzo a carato; per G-202 un pezzo e sconto una sola volta |
| Invio e risposta | Riferimento di trasporto ed esito commerciale separati | Addetto ai documenti | Non chiudere una disputa con la sola ricevuta |
| Registrazione e incasso | Originale, riferimento contabile e prova del saldo attribuito | Contabilità | Separare registrazione, pagamento parziale e chiusura |

Per un nuovo cliente prova due casi prima di fare affidamento sul flusso. Nel primo invia in un ambiente appropriato un documento di prova, oppure simulane il percorso se non esiste un ambiente di test autorizzato. Verifica che le due righe si ricostruiscano dall'XML con gli stessi significati del documento leggibile. Nel secondo cambia intenzionalmente la codifica del diamante in un esempio fittizio, senza toccare i valori, e fai indicare a chi riceve dove intercetterebbe l'errore. Chiedi anche che cosa farebbe se il PDF arrivasse due volte e l'XML una sola. Una buona procedura rende chiaro chi decide, quale prova serve e dove si ritrova l'originale.

### Prima del primo invio, concorda chi possiede ogni dato

L'anagrafica del cliente può essere corretta per il reparto vendite ma non sufficiente per chi deve instradare la fattura. Assegna un responsabile al recapito elettronico, un altro al riferimento d'ordine e verifica che il sistema commerciale non sovrascriva i dati fiscali con quelli di spedizione. Conserva un campione approvato con il suo contesto: quale profilo era attivo, come sono state rappresentate le unità e come il compratore ha verificato le righe. Ripeti il controllo se cambia un intermediario, una configurazione o la base di prezzo. Il risultato di ieri non prova che l'assetto modificato di oggi funzioni allo stesso modo.

## Che cosa chiedere in una demo di Carat Logic

La [pagina dell'integrazione Peppol di Carat Logic](/it/integrations/peppol-e-invoicing) descrive lo scambio di fatture elettroniche strutturate in invio e ricezione tramite il collegamento illustrato. La [pagina delle operazioni finanziarie](/it/features/invoicing-transactions) descrive il percorso tra offerte, movimenti, fatture e pagamenti. Queste descrizioni non garantiscono che ogni risposta del cliente compaia nell'applicazione, che la registrazione contabile sia automatica o che una ricevuta autorizzi la chiusura del pagamento. Per un [test in demo](/it/contact-us?tab=demo), porta una copia anonimizzata dell'ordine e un esempio con due basi di prezzo. Chiedi quale formato viene prodotto nel collegamento specifico, quali controlli avvengono prima dell'invio e come riconciliare il documento ricevuto senza duplicarlo. Per l'Italia, chiedi separatamente come si collega l'eventuale flusso SdI e da chi è gestito; non dedurlo dalla disponibilità di Peppol.

Prima di decidere, chiedi di ripetere il test partendo da un conto visione con una riga accettata e una ancora aperta. La dimostrazione è utile se puoi individuare il dato originale, il valore che il cliente riceverà e il punto esatto in cui una persona deve controllarlo. Quando un passaggio rimane manuale, scrivi chi lo eseguirà e quale esito registrerà; delegare il trasporto non delega la decisione sul significato commerciale dei dati.

## Domande frequenti

### Un PDF inviato via email è sempre una fattura elettronica strutturata?

No. Un PDF ordinario è una rappresentazione leggibile. Un formato ibrido conforme al profilo applicabile può includere un payload XML, ma vanno comunque verificati struttura e canale.

### Posso mandare una copia PDF al cliente se esiste anche un XML?

La rappresentazione leggibile può essere utile dove il flusso lo consente. Associala allo stesso documento e verifica di non presentarla come una fattura aggiuntiva o come sostituto del file richiesto.

### Un file XML qualunque passa il controllo?

No. Deve aderire allo schema e alle regole commerciali e tecniche del flusso applicabile. Un file ben formato può comunque usare campi o unità non supportati.

### Come devo fatturare il diamante quando il prezzo è per carato?

Fai riflettere la base concordata nel tracciato. Nell'esempio la quantità è 1,20 ct e il prezzo è 2.400 euro per carato, per un netto di 2.880 euro.

### Perché il peso del rubino non è la quantità fatturata?

Il rubino è venduto come un pezzo. Il suo peso di 1,10 ct è descrittivo. Il prezzo concordato di 675 euro diminuisce di 45 euro per lo sconto di riga.

### Un totale che torna elimina gli errori di unità?

No. Un'unità sbagliata in entrambe le parti del calcolo può risultare coerente. Confronta i valori con l'ordine e il conto visione accettato.

### La ricevuta di invio prova che il cliente accetta la fattura?

No. Verifica esattamente che cosa attesta la ricevuta e tienila separata da controllo tecnico, approvazione del cliente e regolamento.

### Come gestisco una fattura scartata o contestata?

Salva l'esito e la versione, identifica la causa tecnica o commerciale e coinvolgi il responsabile della correzione. Segui la procedura applicabile prima di reinviare o sostituire il documento.

### Devo mettere sempre il numero del rapporto gemmologico nell'XML?

Non necessariamente. Assicurati che il riferimento serva all'identificazione concordata e che sia mappato in modo compatibile. Un allegato autorizzato può essere preferibile se il tracciato non prevede quel campo.

### Quando posso considerare chiusa la fattura?

Una fattura può essere ricevuta e registrata ma restare aperta. Verifica la prova dell'incasso, l'abbinamento al documento e l'eventuale residuo secondo la procedura contabile.
