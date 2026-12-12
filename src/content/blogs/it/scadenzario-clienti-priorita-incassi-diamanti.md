## In sintesi

Uno **scadenzario clienti per fasce di arretrato** mostra i saldi residui delle fatture emesse alla data di riferimento, raggruppati secondo i giorni trascorsi dalla scadenza. Per trasformarlo in una lista di lavoro, aggiungi lo stato della fattura, un responsabile, una prossima azione e una data di verifica. Nel caso fittizio AR-044, al 30 novembre 2026 restano aperti **12.600 euro**, di cui **5.100 euro scaduti** e **3.900 euro scaduti non contestati**. La posizione da 900 euro va al responsabile degli incassi per riesame interno dopo una promessa mancata; quella da 3.000 euro va al referente commerciale; quella contestata da 1.200 euro richiede prova di consegna; la fattura da 7.500 euro non è ancora scaduta.

## Cosa mostra uno scadenzario e cosa non mostra

Il responsabile amministrativo può sapere quanto è ancora da incassare senza sapere a chi assegnare la prossima azione. Il totale per cliente è un punto di partenza: per agire occorre vedere se la scadenza è passata, se l’importo è già stato ridotto da pagamenti acquisiti, se la fattura è contestata e quale impegno ha già assunto il compratore. Una grossa fattura che scade la settimana prossima e un saldo piccolo rimasto aperto dopo un impegno mancato non vanno gestiti nello stesso modo. Il report deve conservare queste differenze anche quando entrambe le fatture fanno parte della stessa posizione cliente.

In questo articolo «scadenzario» indica una fotografia dei crediti commerciali aperti basata **sulla data di scadenza**, non sulla data della fattura. La [guida di Microsoft Learn al report Customer aging](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/customer-aging) distingue la data usata per calcolare il saldo da quella usata per classificare l’anzianità e include la scadenza tra le basi possibili. Per l’esempio le due date di riferimento coincidono. Questo rende esplicito che importi aperti e giorni di ritardo descrivono la stessa chiusura. Se esporti un report già predisposto, non dare per scontato che il programma adotti queste impostazioni: verifica quali date e quali criteri sono indicati.

Lo scadenzario non prevede la data in cui il denaro entrerà, non misura da solo il rischio di mancato pagamento e non stabilisce una svalutazione del credito. Non va confuso con l’anzianità delle scorte o con il registro dei diamanti consegnati in visione. Può mettere in evidenza una fattura vecchia, ma solo i documenti e lo storico della posizione permettono di capire se il prossimo passo è controllare un pagamento, chiarire la consegna o portare il caso all’attenzione di un responsabile.

## Come calcolare saldo e ritardo alla stessa data

Parti da ciascuna fattura emessa che rientra nel perimetro di lavoro. Dall’importo fatturato lordo sottrai i pagamenti acquisiti e attribuiti alla fattura e le note di credito registrate e applicate entro la data di riferimento. Mantieni una base coerente tra importo iniziale e rettifiche: se la fattura è riportata al lordo delle imposte, non sottrarre importi dichiarati su una base incompatibile. Il risultato è il saldo residuo della fattura a quella data, non l’importo originario ristampato sul report. Se si esamina una chiusura storica, un pagamento applicato nel periodo successivo non deve cancellare retroattivamente lo scaduto di quella fotografia.

Calcola quindi la differenza in giorni di calendario tra data di riferimento e scadenza. Nel modello proposto, una fattura con scadenza futura o in scadenza oggi resta nella fascia **non scaduto / in scadenza oggi**. Distingui i due stati con un’indicazione più precisa se il report serve anche a gestire l’agenda quotidiana. Con differenza positiva, usa fasce non sovrapposte: **1–30, 31–60, 61–90, 91 e oltre**. Un saldo con 30 giorni di ritardo appartiene alla prima fascia, con 31 alla seconda. Un saldo senza scadenza documentata non va in «non scaduto»: va in un elenco di eccezioni da verificare.

Registra la scadenza ricavata dalle condizioni documentate. Se ci sono più rate, conserva un dettaglio per scadenza coerente con gli accordi e con l’imputazione dei pagamenti; non attribuire l’intero saldo alla prima rata senza verificarne il perimetro. Se una posizione ha una promessa di pagamento, invece, conserva la data promessa accanto alla scadenza, senza sovrascriverla come se l’accordo originario avesse una nuova data. Con due campi separati, puoi riconoscere sia i giorni di ritardo sia il mancato rispetto dell’impegno successivo.

## Esempio AR-044: quattro fatture, quattro azioni

La data comune per l’esempio fittizio è **30 novembre 2026**. Tutti i saldi sono in euro. Non ci sono conversioni valutarie né compensazioni tra clienti. La fattura A era di 4.800 euro ed è stata ridotta da un pagamento di 1.800 euro, già acquisito e imputato. Per le fatture B, C e D il prospetto riporta direttamente i saldi ancora aperti alla chiusura.

| **Fattura** | **Saldo aperto** | **Scadenza e ritardo** | **Stato** |
|---|---|---|---|
| A | 3.000 euro | 20 novembre; 10 giorni | Non contestata; pagamento parziale già applicato |
| B | 1.200 euro | 15 ottobre; 46 giorni | Contestata; prova di consegna da verificare |
| C | 7.500 euro | 5 dicembre; non scaduta | Corrente; verifica preventiva facoltativa |
| D | 900 euro | 20 agosto; 102 giorni | Credito verificato; promessa non rispettata |

La somma degli aperti è **12.600 euro**: 3.000 + 1.200 + 7.500 + 900. La somma scaduta è **5.100 euro**: A, B e D. L’importo scaduto non contestato è **3.900 euro**: A e D. B non scompare dal saldo aperto perché è contestata; resta nei totali generali e viene separata nella lettura operativa. In questo esempio la fascia 61–90 è vuota. C non entra nello scaduto solo perché rappresenta l’importo più alto del prospetto.

Per **D**, il responsabile degli incassi esamina la posizione internamente. Il debito è verificato, l’impegno precedente non è stato rispettato e il ritardo è di 102 giorni: il passaggio successivo è riesaminare documenti, impegni e azioni consentite dalla politica interna, non far scattare automaticamente una misura. Per **A**, il referente commerciale prepara il normale seguito sul residuo di 3.000 euro dopo aver confermato che l’avvenuto pagamento parziale è stato riconosciuto. Il messaggio o la nota operativa non devono presentare 4.800 euro come ancora dovuti.

Per **B**, il responsabile delle contestazioni verifica la prova di consegna e coordina l’eventuale passaggio a logistica o vendite. Il dato utile per la riunione successiva è l’esito di quel controllo, non il numero di richieste di pagamento inviate. **C** resta corrente e fuori dalla coda degli arretrati; se è strategica, il referente può programmare un controllo preventivo sulla ricezione della fattura e sui riferimenti amministrativi. Quel controllo non va descritto come un sollecito per ritardo.

## Perché la priorità non coincide con il ranking per importo o ritardo

Se ordini solo per valore, C finisce in cima pur non essendo scaduta. Se ordini solo per giorni, D e B vengono prima di A, ma le tre righe non richiedono lo stesso tipo di lavoro. Conviene distinguere almeno tre fattori: l’impatto finanziario del saldo, la situazione operativa e gli elementi che rendono necessario un riesame. La posizione di una riga nella lista dipende da quale decisione deve prendere il responsabile. «Alta priorità» può significare recuperare velocemente un documento oppure tutelare tempo del team su un saldo grande già verificato.

Inizia separando le posizioni correnti dallo scaduto, poi identifica le fatture con impedimenti: contestazione, prova di consegna incompleta, saldo ambiguo o pagamento da riconciliare. Per le fatture verificabili e non contestate, considera insieme importo, ritardo, storia delle azioni già svolte e promesse mancate. Un residuo contenuto può meritare riesame anche quando c’è una fattura più grande nella coda ordinaria. La priorità è una decisione di lavoro, non una deduzione automatica dalla tabella. In particolare non è un’autorizzazione a contattare il cliente, a imporre conseguenze o a cambiare condizioni già concordate.

Quando un cliente ha più fatture, crea una vista per posizione complessiva senza perdere il dettaglio. Un referente unico può evitare che commerciale e amministrazione facciano richieste incoerenti sulla stessa partita. La vista aggregata, però, non deve trasferire il ritardo della fattura più vecchia a tutte le fatture correnti. Mantieni le righe con scadenze, saldi e stati distinti, e indica nel riepilogo quali richiedono una verifica condivisa.

## Le eccezioni che cambiano il senso dei totali

Un bonifico ricevuto ma non imputato può comparire nella riconciliazione separata, non come riduzione presunta di una fattura specifica. Verifica il conto cliente, il riferimento del pagamento, la disponibilità del dato e il collegamento al documento prima di usare una cifra ridotta per il seguito operativo. Lo stesso vale per un credito non ancora applicato. Questa prudenza evita due errori opposti: trattare come dovuto un saldo già chiarito nelle registrazioni oppure dichiarare estinta una fattura quando il pagamento appartiene a un altro documento.

Nel commercio di diamanti c’è un’altra distinzione pratica: merce uscita in visione non ancora convertita in vendita fatturata e crediti su fatture effettivamente emesse. Il primo caso richiede di sapere quali pietre sono fuori, presso chi, e quali accordi governano la loro restituzione o accettazione. Non inserire una partita non fatturata nella fascia 31–60 dei crediti soltanto perché è presso il cliente da più di un mese. Governa l’esposizione di custodia con il registro apposito; usa lo scadenzario per la parte fatturata e aperta. Se solo alcune pietre sono state fatturate, non sottrarre dal registro in visione anche quelle che restano da restituire.

Anche valuta e data possono cambiare l’interpretazione. Non sommare un valore in dollari a uno in euro senza una base documentata. Se servono analisi tra valute, conserva la valuta transazionale e, per ogni vista convertita, indica fonte e data del cambio. Distingui inoltre il saldo storico dal risultato visibile oggi. Se B viene chiarita dopo il 30 novembre, quella soluzione può cambiare la coda corrente; non trasforma la fotografia precedente in una fotografia senza contestazioni.

## Come condurre il riesame settimanale senza duplicare il lavoro

Ogni riga attiva dovrebbe avere il codice cliente, il numero della fattura, il saldo, la valuta, la scadenza, la fascia e lo stato. Aggiungi il referente, l’ultima azione registrata, il prossimo passo e la data prevista per la verifica. Per le controversie, collega i riferimenti alla consegna e alla richiesta del cliente con accessi adeguati; non occorre riversare nel report note riservate a persone che non gestiscono il caso. Per una promessa di pagamento, indica chi l’ha registrata e quando andrà verificata. Per un caso chiuso, mantieni lo storico ma toglilo dalla lista delle azioni aperte.

Prima di assegnare il lavoro, riconcilia il totale dello scadenzario con il perimetro dei crediti sottostante e spiega scostamenti, eccezioni e differenze di perimetro. Controlla un caso per ogni fascia occupata, un pagamento parziale e una riga senza data. Chiedi a due persone di ricostruire la stessa fattura partendo da saldo e scadenza: se arrivano a risultati diversi, spesso c’è un problema di duplicazione, di data limite o di definizione del saldo. Alla riunione successiva guarda quali azioni sono state completate, non solo se il totale è sceso: possono essere entrate nuove fatture mentre il team chiudeva le precedenti.

## Un controllo prima di passare il caso a un altro referente

Quando cambia il responsabile di una pratica, trasmetti l’ultima fotografia riconciliata e non un importo copiato da una conversazione precedente. Per B, per esempio, l’informazione utile è la richiesta precisa legata alla prova di consegna, con il punto ancora da chiarire e la data del prossimo controllo. Per D serve lo storico della promessa registrata, accompagnato dai riferimenti che permettono al responsabile di confermarne l’esito senza ricominciare da zero. Se in quella giornata arriva un pagamento, verifica prima se è già attribuito. Aggiorna la lista operativa per la nuova verifica ma non sostituire il consuntivo della chiusura precedente.

Un modo semplice per controllare il passaggio consiste nel chiedere al nuovo referente di ripetere, in una frase, saldo, motivo e azione. «Ci sono 1.200 euro scaduti e mi spetta recuperare la prova della consegna» è più utile di «cliente da sollecitare». Il primo appunto indica un esito verificabile e impedisce che il caso venga trattato con un seguito ordinario mentre la contestazione è ancora aperta.

## Come verificare il flusso in Carat Logic

La pagina [Carat Logic sulle operazioni finanziarie](/it/features/invoicing-transactions) descrive fatture, note di credito, saldi clienti, pagamenti attribuibili alle fatture e registri per la merce gestita con memo. Sono dati utili per impostare un riesame dei saldi. La pagina non basta a concludere che la configurazione in uso produca automaticamente le fasce illustrate o faccia partire solleciti: verifica come ottenere i campi necessari e chi mantiene aggiornato ciascuno stato.

In una [demo di Carat Logic](/it/contact-us?tab=demo), porta un’esportazione anonimizzata e le quattro righe AR-044. Chiedi come risalire dalla riga aperta al documento, come distinguere il pagamento parziale da un incasso ancora da imputare, e come rappresentare le eccezioni senza alterare i saldi. Il test è riuscito se chi gestisce l’incasso e chi gestisce le contestazioni trovano gli stessi importi, ma vedono con chiarezza azioni e responsabilità diverse.

## Domande frequenti

### Da quale data si calcolano i giorni di ritardo?

Dalla scadenza documentata, sottratta dalla data di riferimento. Non partire dalla data di emissione della fattura se lo scopo è misurare il superamento del termine di pagamento.

### La fattura in scadenza oggi è scaduta?

No, nel modello qui descritto appartiene alla fascia corrente o in scadenza oggi. La fascia da 1 a 30 comprende solo ritardi già positivi.

### Quale importo si usa se la fattura è stata pagata in parte?

Il residuo alla data di riferimento dopo i pagamenti acquisiti e imputati e le rettifiche applicate. Nell’esempio A sono aperti 3.000 euro, non 4.800.

### Si toglie una fattura contestata dal saldo scaduto?

Non automaticamente. Se il saldo è ancora aperto e scaduto, resta nel totale corrispondente, ma va marcato e gestito nella coda delle contestazioni.

### Come si tratta un bonifico non attribuito?

Esponilo come eccezione da riconciliare. Non ridurre a intuito il saldo di una fattura solo perché importo e cliente sembrano compatibili.

### Dove vanno le fatture senza scadenza documentata?

In un elenco di eccezioni con un responsabile e un controllo previsto. Una data sconosciuta non è equivalente a una fattura corrente.

### La merce in visione entra nella coda degli incassi?

Non se non è stata convertita in una fattura. Gestisci separatamente i diamanti in custodia presso clienti o intermediari e i saldi fatturati.

### Va lavorata prima la fattura più vecchia?

Non necessariamente. Età, importo, contestazioni e promesse mancate aiutano a scegliere sia la priorità sia il tipo di intervento.

### Una promessa di pagamento sostituisce la scadenza?

Non per il solo fatto di essere registrata. Conserva distinti scadenza valida, data della promessa e relativo esito, così il ritardo resta leggibile.

### Lo scadenzario prevede gli incassi o le perdite su crediti?

No. Fotografa i saldi aperti e il ritardo alla data indicata. Previsioni di cassa e valutazioni contabili richiedono dati, criteri e verifiche ulteriori.
