## In breve

Per riconciliare un inventario di diamanti dopo la migrazione, fissa un’istantanea dei dati di partenza, importa una copia con le colonne mappate e confronta l’export del sistema con la stessa fonte. Non fermarti al numero di righe: controlla le singole chiavi, le carature, la natura delle pietre, i riferimenti ai report, lo stato e chi detiene la merce. Un diamante in memo può risultare erroneamente disponibile anche quando il totale dei carati torna.

Nel caso fittizio MIG-080 sparisce un diamante da 1,25 ct per la perdita dello zero iniziale in un codice. Un secondo diamante da 0,74 ct arriva nel nuovo sistema ma compare come disponibile invece che in memo. La migrazione si può approvare soltanto dopo aver risolto separatamente entrambe le anomalie, ripetuto il confronto e documentato il via libera di due persone con responsabilità distinte.

## Che cosa deve dimostrare la riconciliazione?

La riconciliazione risponde a una domanda precisa: ciò che è arrivato nel nuovo sistema corrisponde a ciò che doveva arrivare, alla stessa ora e secondo le regole concordate? Non coincide con la pulizia generale di un archivio né con la pianificazione delle settimane precedenti. Qui il momento critico è il passaggio operativo: una volta aperto il catalogo, una riga errata diventa un ordine che non si può evadere, una disponibilità pubblicata per sbaglio o un sollecito inviato alla persona sbagliata.

Definisci prima l’unità da contare. Una scheda può descrivere una pietra sciolta, un lotto (parcel) o un record che non riguarda una giacenza, come la riga di totale di un foglio. Un lotto da dieci pietre può costituire un solo record di magazzino ed essere riconciliato secondo quella struttura. Se la destinazione usa anche righe figlie con il dettaglio delle pietre, stabilisci quale livello concorre ai totali. Sommare il peso della scheda del lotto e quello delle sue righe figlie conta due volte la stessa merce.

Il risultato atteso non è che il nuovo export assomigli visivamente al foglio. È che un collega possa seguire ogni articolo rilevante dalla fonte alla destinazione e spiegare ogni differenza. Colonne spostate o intestazioni diverse non sono necessariamente anomalie. Lo sono una pietra senza corrispondenza, un codice riutilizzato senza motivo o uno stato diventato più permissivo durante l’importazione.

## Blocca la fonte e registra ciò che accade dopo

Conserva una copia non modificabile dei fogli in perimetro e annota la data e l’ora di acquisizione, il fuso orario, le schede incluse e l’ultima operazione recepita. Se un file contiene collegamenti o formule, conserva la versione originale e produci anche una copia esplicita dei valori da confrontare. Le formule possono ricalcolarsi quando si apre il documento o quando cambia una fonte esterna. Se non distingui il file originale dalla copia usata per l’importazione, diventa difficile spiegare un singolo scostamento.

Una pausa completa può essere praticabile per alcune aziende, non per tutte. Se un banco deve continuare a lavorare, definisci il punto a partire dal quale i movimenti confluiscono in un giornale di transizione. Registra identificativo, ora, tipo di movimento, nuova condizione e riferimento all’evidenza. Un rientro in sede dopo l’istantanea è un movimento successivo, non una correzione silenziosa del foglio congelato.

Se controlli un export generato due ore dopo, confrontalo o con l’istantanea prima di applicare gli eventi successivi, oppure con l’istantanea e il giornale insieme. Dichiarare il punto di confronto consente di separare un errore di mapping da un cambiamento legittimo. La differenza tra i due non si risolve chiedendo al personale di uniformare i totali: sono due fatti diversi e devono restare riconoscibili.

## Proteggi i codici prima di aprire il CSV

Gli identificativi di magazzino e i numeri dei report non sono quantità. Definiscili come testo nel passaggio in cui leggi il foglio e quando controlli il CSV. Un codice iniziale 0 può perdere quella cifra; un identificativo lungo può essere riformattato o alterato da un foglio di calcolo. Se la visualizzazione mostra un codice con zeri aggiunti tramite formattazione, confrontala con il valore sottostante e con la fonte operativa autorevole. Non presumere che salvare in CSV mantenga il formato visuale.

Conserva il valore di origine e la chiave di destinazione in un prospetto di corrispondenza. Se il codice interno non è unico tra due magazzini acquisiti in anni diversi, isola il conflitto prima di scegliere una regola. Una chiave composta da codice interno, laboratorio e numero del report può aiutare a distinguere record, purché i campi siano disponibili e coerenti. Per i lotti o per pietre prive di report serve una strategia esplicita di identificazione, concordata con chi conosce lo stock.

Non eliminare in automatico due righe perché condividono un riferimento. Potrebbero essere duplicati, ma potrebbero anche essere righe con ruoli diversi, una registrazione storica e una corrente oppure un errore già presente nel foglio. Registra quali righe hanno generato la collisione, quale fonte sostiene la decisione e se la correzione modifica il codice della destinazione oppure soltanto la regola di importazione.

## Confronta quantità, classificazioni e condizioni commerciali

La verifica preliminare può partire da tre numeri: record logici, numero di singoli e lotti, somma dei carati. Questi segnali individuano scostamenti, non sempre la loro causa. Verifica che 1,25 e 1.25 rappresentino lo stesso peso nei file destinati a mercati diversi e che un separatore di migliaia non sia stato interpretato come decimale. Usa una precisione coerente con i dati sorgente, evitando arrotondamenti precoci che cancellano differenze reali.

Controlla anche la classificazione come naturale o cresciuto in laboratorio. Il fatto che i due articoli condividano taglio, peso o intervallo di prezzo non autorizza a scambiare la categoria. Se il foglio usa abbreviazioni, stendi un dizionario con le corrispondenze confermate. Mantieni non classificato ciò che non ha evidenza sufficiente, anziché assegnare una categoria di default che potrebbe essere pubblicata su un feed.

I prezzi richiedono un confronto separato per valuta e base. Un prezzo per carato non è il totale dell’articolo; due importi in valute diverse non costituiscono un totale confrontabile senza un criterio formale di conversione. Confronta separatamente codice valuta, valore e base. Se il nuovo sistema calcola un totale, controlla l’arrotondamento con un piccolo campione e registra eventuali differenze attese invece di correggere a mano tutti i prezzi.

## Tieni separati disponibilità, detenzione e proprietà

Una pietra può appartenere al grossista e trovarsi presso un cliente in conto visione. Può anche essere fisicamente in sede ma appartenere a un fornitore che l’ha consegnata in consignazione. «Disponibile», «in sede» e «di proprietà» rispondono a tre domande diverse. Se il foglio impacchetta tutto in un solo campo, la conversione deve seguire indicazioni operative documentate, non un’interpretazione automatica della parola «memo».

Prima di approvare il passaggio, confronta le pietre per stato e detenzione, e controlla la proprietà nei casi rilevanti. Per il memo aperto verifica il riferimento alla consegna o alla restituzione e quale condizione risultava al momento di riferimento. Se il sistema non supporta la struttura esatta del foglio, definisci quale informazione resta in un registro collegato. Non trasformare automaticamente uno stato poco chiaro in merce vendibile o disponibile all’esportazione sui canali esterni.

L’analisi per categoria smaschera un errore che la somma generale non vede. Se un articolo resta in catalogo e conserva peso e codice, il conteggio generale non si muove quando il suo stato cambia. Può però diminuire il conteggio dei pezzi in memo e aumentare quello dei pezzi disponibili. Per chi pubblica offerte, questo scostamento può essere più urgente di un problema di intestazione.

## Verifica i report senza chiedere loro di provare altro

Confronta il laboratorio e il riferimento al report insieme, senza perdere zeri o aggiungere spazi durante l’importazione. Controlla su un campione ragionato che i campi pertinenti del sistema coincidano con quelli del report che l’azienda conserva. Il servizio [GIA Report Check](https://www.gia.edu/report-check-landing) consente di confrontare i dati di un report con l’archivio GIA. Un riscontro nell’archivio non identifica da solo la pietra fisica nel vassoio, non prova la titolarità della merce e non determina a quale lotto appartenga.

Un collegamento al report può essere valido mentre la scheda è associata all’articolo sbagliato. Se una discrepanza riguarda l’identità della pietra, separala dalle modifiche di mapping e affidala a chi ha titolo per esaminare la pietra e la documentazione pertinente. Se un report non compare o restituisce dati diversi, conserva la domanda aperta con la fonte controllata e l’esito. Non sostituire un codice con un numero simile senza evidenza che si tratti dello stesso articolo.

## Caso fittizio MIG-080: più di un motivo per fermare il passaggio

Il riepilogo di partenza di un grossista include 120 record logici: 112 pietre sciolte singole e 8 lotti, per 108,46 ct complessivi. Il primo export candidato ne mostra 119 e 107,21 ct. Il report delle differenze segnala una scheda mancante da 1,25 ct. L’analisi evidenzia che il codice storico era stato trattato come numero: lo zero iniziale è scomparso e il valore ha coinciso con un codice già esistente.

| **Controllo** | **Fonte congelata** | **Primo export candidato** | **Esito** |
|---|---|---|---|
| Record logici | 120 | 119 | Indagare la riga mancante |
| Peso complessivo | 108,46 ct | 107,21 ct | Scarto di 1,25 ct |
| Pietra da 1,25 ct | Codice distinto, con zero iniziale | Codice in conflitto | Correggere la regola del campo |
| Pietra da 0,74 ct | In memo presso un cliente | Disponibile | Verificare lo stato sulla prova operativa |

Il team congela la pubblicazione degli articoli e corregge il mapping dei codici, mantenendo i valori di partenza nel prospetto. Usa un ambiente o lotto di prova identificabile per verificare come gestire la collisione già generata. Un secondo import integrale eseguito alla cieca potrebbe sovrascrivere record o introdurre duplicati nuovi. Prima della correzione concorda su quali record intervenire e in che modo controllare che il tentativo precedente non abbia lasciato effetti residui.

La scheda da 0,74 ct trova invece corrispondenza: il problema è la disponibilità. Chi segue i memo risale al documento operativo e conferma che non risultava un rientro al momento dell’istantanea. Corregge lo stato secondo il flusso approvato. Quando il confronto torna a 120 record e 108,46 ct, il team ripete comunque le verifiche per categoria, stato e detenzione. Due persone firmano il riepilogo e il catalogo esterno viene aperto soltanto dopo il superamento dei controlli.

## Decidi che cosa blocca e chi può dare il via libera

Un registro delle eccezioni utile comprende l’identificativo, i valori messi a confronto, una motivazione, il responsabile, lo stato e il riferimento alla prova. «Differenza accettata» senza contesto non permette di capire se si tratti di un arrotondamento riconosciuto, di un movimento successivo o di un errore ancora aperto. Se il problema può rendere vendibile una pietra già impegnata o far perdere l’identità di un articolo, trattalo diversamente da un campo facoltativo privo di effetto commerciale.

Prima del rilascio, una persona prepara il confronto e una seconda riesamina l’esito e le anomalie significative. Stabilisci quale versione viene firmata e chi può abilitare feed o canali a valle. Se la prova non passa, conserva la modalità di lavoro temporanea, i riferimenti alla base congelata e il giornale dei movimenti. Una riapertura deliberata è meno rischiosa di un’attivazione basata su un totale parziale che nessuno ha collegato alla fonte.

## Come provare questo flusso con Carat Logic

L’[inventario diamanti di Carat Logic](/it/features/diamond-inventory) supporta l’importazione CSV e la mappatura delle colonne per gli elenchi esistenti, oltre a specifiche, disponibilità ed esportazione con colonne selezionabili. L’importazione e l’esportazione aiutano a costruire la prova. Non implicano che un file XLSX sia importato direttamente, che tutti gli allegati storici vengano migrati o che il sistema risolva autonomamente i conflitti.

Per una [demo di Carat Logic](/it/contact-us?tab=demo), prepara un piccolo CSV fittizio con un codice con zero iniziale, una pietra in memo, un lotto e un prezzo per carato. Scegli in anticipo quali colonne devono essere confrontabili in uscita. Prova un primo passaggio, annota le differenze e ripetilo con il mapping corretto. Il criterio utile è la possibilità di individuare rapidamente ciò che non coincide, non la semplice velocità del caricamento.

## Domande frequenti

### I totali di righe e carati sono sufficienti per approvare l’import?

No. Un identificativo sbagliato o una pietra in memo diventata disponibile può non modificare quei totali. Confronta le corrispondenze puntuali e suddividi i risultati almeno per classificazione e condizioni operative pertinenti.

### Come si conservano gli zeri iniziali negli identificativi?

Tratta il codice come testo e controlla i valori effettivamente presenti nel CSV, non soltanto la formattazione del foglio. Mantieni la relazione tra identificativo originale e chiave di destinazione per poter indagare eventuali collisioni.

### Che cosa fare se l’export mostra meno record ma gli stessi carati?

Verifica se i record mancanti siano righe di dettaglio, totali del foglio, duplicati o veri articoli. Confronta le chiavi e la struttura dei lotti prima di accettare lo scarto. Il peso da solo non dimostra che i record siano stati trasferiti tutti.

### Come si riconcilia un lotto di diamanti?

Decidi in anticipo se il confronto avviene sulla scheda del lotto oppure sui suoi componenti. Mantieni l’identificativo del lotto, il peso e le relazioni necessarie senza sommare insieme una scheda totale e le righe che già la compongono.

### Posso fidarmi del solo numero del report GIA per identificare una pietra?

No. Il servizio GIA permette un riscontro con i dati del report archiviato. Il collegamento con la pietra fisica, la detenzione e la proprietà richiedono evidenze distinte e, quando serve, l’intervento di chi è autorizzato a valutarle.

### Come gestire una pietra restituita dopo l’istantanea?

Registrala come movimento successivo con ora, identificativo e prova della restituzione. Applica il movimento secondo le regole di transizione e confronta gli insiemi allo stesso punto temporale, senza modificare retroattivamente ciò che la base mostrava.

### Si possono sommare i prezzi di tutti gli articoli per confrontare gli export?

Non senza distinguere valuta e base. Un prezzo unitario per carato non è un valore totale; valute diverse richiedono una regola separata e documentata. Verifica i singoli campi prima di usare qualsiasi aggregato.

### Conviene reimportare tutto quando emerge un duplicato?

Non automaticamente. Prima individua i record interessati, gli effetti del tentativo iniziale e il modo in cui il sistema gestirà nuovi e vecchi identificativi. Verifica una correzione limitata e poi riesegui il confronto.

### Quando si possono riattivare feed e canali di vendita?

Dopo il controllo dei dati e delle eccezioni con effetti operativi, una volta verificata la disponibilità esportata e ottenuta l’approvazione prevista. Una pietra trovata in un conteggio non è necessariamente vendibile sul canale esterno.

### Carat Logic può riconciliare automaticamente i dati al posto del team?

La funzione descritta supporta import CSV, mapping ed export; il team deve definire il perimetro, confrontare le evidenze e approvare il risultato. Un caricamento completato indica che il passaggio tecnico è avvenuto, non che tutti i valori siano corretti.
