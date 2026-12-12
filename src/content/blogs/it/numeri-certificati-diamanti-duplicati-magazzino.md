## In sintesi

Per prevenire i duplicati, assegna a ogni diamante fisico un ID interno stabile e registra a parte il laboratorio emittente e il numero del rapporto. Conserva quel numero come testo, compresi gli eventuali zeri iniziali, e confronta le nuove righe prima di aggiungerle al magazzino. Se uno stesso riferimento ricompare, accerta che cosa è cambiato: il fornitore può aver ritrasmesso la stessa riga, il laboratorio può aver aggiornato il rapporto per la stessa pietra oppure due buste fisiche possono rivendicare lo stesso documento. Nei primi due casi di norma non entra una pietra nuova. Nell’ultimo caso, sospendi la disponibilità delle schede coinvolte e conserva le prove fino alla risoluzione. Nessuna correzione di formato può sostituire quel controllo.

## Dove nasce il problema: un numero usato per troppe cose

All’apertura del magazzino ricevi un file del fornitore, trovi la busta e registri il documento allegato. Il giorno dopo la stessa pietra compare in un listino aggiornato. Una collega carica il nuovo file, mentre un altro addetto corregge l’etichetta dal gestionale. Se in entrambe le operazioni il numero di certificato funziona da codice articolo, da chiave di importazione e da prova di identità, il sistema può creare due schede vendibili oppure unire due record che non hanno la stessa storia. Il problema diventa visibile quando arrivano due richieste sulla stessa referenza, ma si può prevenire già alla ricezione.

Chi lavora nel settore usa spesso il termine «certificato». Qui indica il rapporto di classificazione emesso dal laboratorio, non la scheda commerciale e neppure una garanzia che la busta sul banco contenga la pietra descritta. Il numero del rapporto serve a trovare il documento ufficiale. Il codice di magazzino serve a seguire la pietra fisica attraverso ricezione, disponibilità, riserva, consegna in visione e rientro. Per distinguere un duplicato da una movimentazione legittima, devi poter consultare entrambe le storie senza confonderle.

Una politica utile risponde a tre domande concrete: quale oggetto stiamo registrando, quale prova lo collega a questo rapporto e cosa deve fare il sistema se lo stesso riferimento è già presente? Il controllore deve poter vedere tanto il valore digitato quanto la regola applicata. Una riga segnalata come «duplicato» senza motivazione obbliga chi la riceve a ricostruire la situazione in fretta; una motivazione come «stesso riferimento, altra busta fisica, ricezione non ancora verificata» dice invece dove intervenire.

## I quattro dati da tenere separati

ID interno della pietra. Genera un codice stabile per ogni diamante fisico ammesso a magazzino. Non riutilizzarlo per un altro diamante dopo una vendita e non cambiarlo quando la pietra si sposta di sede. Se viene rivalutata o riceve un nuovo documento, il codice interno serve proprio a collegare quel cambiamento alla scheda esistente. Una busta con collegamento incerto può essere registrata come eccezione di ricezione, senza promuoverla subito a nuova unità vendibile.

Riferimento del rapporto. Registra emittente e numero in campi distinti. Integra un altro elemento nel confronto solo se il laboratorio documenta che quel dato distingue serie indipendenti. L’anno del file, il deposito o il nome del fornitore non sono qualificatori da aggiungere per far sparire un conflitto. Conserva anche la dicitura grezza dell’emittente e usa una tabella di equivalenze approvata: un’abbreviazione nota si può ricondurre al laboratorio corretto, mentre una sigla non identificata deve lasciare la riga in verifica.

Documento e versioni. Mantieni il numero di rapporto distinto dal singolo PDF o dalla scansione. Una copia rinominata è un allegato da classificare; un aggiornamento confermato dall’emittente può richiedere una nuova versione. Registra la data indicata nel rapporto, la data di acquisizione e chi ha verificato la relazione con la pietra. Un file arrivato oggi non è per questo un documento più recente. Quando serve una vista per il commerciale, rendi visibile il riferimento preferito e conserva il precedente con l’evidenza che giustifica il passaggio.

Origine commerciale e movimenti. Una proposta del fornitore non equivale a una presa in carico. Conserva il riferimento alla riga sorgente, al lotto di importazione, alla ricezione e all’eventuale consegna in visione come eventi o dati collegati. La quantità di pietre fisiche non deve crescere perché è arrivato un listino aggiornato o perché hai spostato una busta da una custodia all’altra. Allo stesso modo, chi consulta il listino deve capire se sta vedendo un’offerta esterna, una pietra ricevuta oppure una disponibilità già trattenuta da un’eccezione.

## Mantieni il numero come testo dall’origine al gestionale

Registra il valore sorgente esattamente come è arrivato: per esempio, conserva gli spazi esterni presenti nel file grezzo e annota che sono stati rimossi soltanto per il confronto, perché accertati come accidentali. Conserva zeri iniziali, prefissi e punteggiatura interna. Se il fornitore consegna «11842» mentre il documento originale non è disponibile, non completarlo con zeri per agganciarlo a «0011842». Una somiglianza può indirizzare la ricerca, ma non giustifica da sola un collegamento a una scheda esistente.

Il passaggio dal CSV al foglio di lavoro è uno dei primi punti da controllare. Un CSV non impone di per sé il tipo della colonna quando viene aperto da un foglio elettronico. Come spiega [Microsoft nella guida sugli zeri iniziali](https://support.microsoft.com/en-us/excel/keeping-leading-zeros-and-large-numbers), Excel può interpretarli come parte di un numero e scartarli; convertire la colonna in testo dopo l’apertura non recupera ciò che è già andato perso. Definisci il campo come testo prima di interpretare il file e verifica un campione rileggendo il risultato nell’importatore, non soltanto nella vista del foglio. Con riferimenti lunghi, controlla anche che il valore restituito non sia stato abbreviato o arrotondato.

Fissa queste regole in un piccolo dizionario dati, con l’elenco delle colonne, alcuni esempi e l’indicazione dei campi obbligatori. Poi applicale a schede create a mano, tracciati CSV e feed. Se la scrivania ricevimento deve poter inserire provvisoriamente una busta con laboratorio mancante, lo stato provvisorio deve essere riconoscibile anche nel catalogo, nelle esportazioni e nelle disponibilità usate dagli altri reparti. La stessa verifica che precede un’importazione deve avere un equivalente quando un operatore modifica un numero dalla scheda.

## Quattro casi di ricezione, quattro esiti

Caso di prova fittizio: il gestionale contiene la pietra D-1101, alla quale è collegato il rapporto di esempio HRD 0011842. Ogni situazione sotto parte da quell’esempio e va provata separatamente. Le cifre servono solo per il test; non indicano la forma o la lunghezza di un numero effettivamente usato da un laboratorio.

| **Caso osservato** | **Evidenza da controllare** | **Decisione** | **Risultato sul magazzino** |
|---|---|---|---|
| Stesso fornitore e stessa riga inviano « 0011842 » di nuovo | Riga sorgente e ricezione coincidono; gli spazi esterni sono accidentali | Registra la ritrasmissione senza nuovo inserimento | Nessuna pietra in più |
| L’emittente conferma un rapporto aggiornato per D-1101 con lo stesso numero e una data di rapporto successiva | Aggiornamento e collegamento alla stessa pietra sono confermati | Collega la nuova versione e conserva il documento precedente | Resta un’unica scheda D-1101 |
| Un altro laboratorio riporta le stesse cifre su una differente pietra verificata | Emittente diverso; ricezione e identità fisica documentate | Registra riferimenti distinti qualificati per emittente | La nuova pietra riceve il suo ID |
| Due buste fisiche rivendicano HRD 0011842 | Rivedi etichette, documenti di ricezione, rapporto e coerenza fisica | Sospendi la disponibilità delle schede interessate e assegna la verifica | Nessuna fusione, cancellazione o nuova etichetta automatica |

Nel primo caso non basta che il numero compaia già. Devi poter confermare che è lo stesso evento, per esempio tramite l’identificativo stabile del fornitore, il riferimento della riga e la presa in carico già associata. Il numero di posizione nel foglio di calcolo può cambiare se il file viene ordinato; non è sempre una chiave sorgente attendibile. E se una riga già vista torna con un peso diverso, la differenza va indagata: potrebbe essere una correzione o un dato assegnato a un altro articolo. Confrontarla con quella precedente non significa sovrascriverla in automatico.

Nel secondo caso la data utile è quella confermata dall’emittente, non il giorno dell’invio del PDF. Il terzo caso richiede una pietra effettivamente distinta. Emittenti diversi con cifre coincidenti non bastano da soli a dimostrare che sul banco ci siano due unità; per esempio, una pietra già registrata può rientrare con documentazione di un altro laboratorio. Se il tracciato non indica il laboratorio, sospendi la decisione e recupera una fonte che lo identifichi. La mancanza di un campo non autorizza a completarlo a intuito.

Nel quarto caso, tieni il materiale disponibile per una verifica controllata e non permettere che venga offerto in attesa di sciogliere il conflitto. Apri un’eccezione con i documenti e i riferimenti di entrambe le buste; controlla ricezioni, movimentazioni e identità attraverso il processo autorizzato. Nessuna delle due schede deve prevalere soltanto perché è stata creata per prima o contiene più campi compilati. La presenza di un conflitto non autorizza a concludere che il fornitore o l’addetto abbia commesso una frode.

## Che cosa conferma la consultazione del laboratorio?

Per verificare i dati pubblicati usa il portale ufficiale dell’emittente: [GIA Report Check](https://my.gia.edu/report-check-landing), [IGI Verify Your Report](https://www.igi.org/Verify-Your-Report/) o [My HRD](https://my.hrdantwerp.com/). Annota quando è stata effettuata la ricerca e con quale riferimento. Una corrispondenza nel portale conferma che la ricerca ha restituito dati per quel rapporto, ma il risultato da solo non collega il documento alla pietra nella busta. Una ricerca senza risultato richiede una verifica di fonte ed emittente, non giustifica l’invenzione di un numero né dimostra automaticamente uno scambio.

[GIA ha documentato casi di iscrizioni contraffatte](https://www.gia.edu/gia-news-press/gia-counters-counterfeit-inscriptions) che utilizzavano numeri di rapporti reali. Se i dati del portale e la documentazione sembrano coerenti ma il collegamento con il diamante rimane incerto, rimanda la decisione a chi può verificare la pietra secondo il processo aziendale. Quando necessario, coinvolgi l’emittente o un professionista qualificato. Le registrazioni del magazzino devono mostrare quali conclusioni sono state verificate e quali restano aperte; non devono dare un’apparenza di certezza perché un campo risulta compilato.

## Una procedura di importazione che puoi collaudare

Prima di importare, conserva il file come ricevuto, assegna un identificativo al lotto, verifica le intestazioni e controlla quali riferimenti il fornitore usa per distinguere le righe. Poi prepara una vista di confronto e riconcilia le righe con l’inventario già presente, compreso il suo storico pertinente. Nella fase di prova, fai riepilogare i risultati in categorie utili: nuove pietre ammesse, collegamenti documentali, ritrasmissioni registrate e conflitti aperti. Se un report non è leggibile o l’inventario di un’altra sede non è incluso nella ricerca, l’assenza di un riscontro non è sufficiente per aggiungere una pietra vendibile.

Per ogni eccezione, registra fonte, valore grezzo, ID coinvolti, evidenza, responsabile e azione successiva. Chi verifica deve poter risalire alla riga ricevuta senza dipendere da una nota scritta in chat. Dopo la risoluzione, conserva la traccia della modifica, indicando il motivo, l’autore e la data. Se il controllo individua un inserimento davvero duplicato, verifica prima che non abbia già collegamenti a una riserva o una consegna in visione. La rettifica deve correggere la disponibilità e lasciare comprensibile la storia, secondo le procedure e le autorizzazioni del magazzino.

Prova anche ciò che succede quando due operazioni avvengono insieme. Un operatore avvia un’importazione mentre un collega crea una scheda con lo stesso riferimento già qualificato e con un’altra busta. Un controllo eseguito da ciascuna schermata prima del salvataggio potrebbe non vedere il lavoro dell’altro. Chiedi che cosa resta disponibile dopo entrambe le operazioni, come compare il conflitto e chi può risolverlo. Aggiungi un test di ripetizione del file dopo un’interruzione: caricare di nuovo un lotto interrotto non deve moltiplicare le unità già acquisite né tacere le righe rimaste in sospeso.

Un pilota efficace coinvolge chi riceve, chi cura i dati e chi vende. Fa partire tutti dalla stessa piccola raccolta di esempi anonimi e rileva cosa appare in ogni passaggio. Verifica che un record sospeso non possa finire per errore in un’offerta e che una nuova versione non faccia perdere il riferimento presente su un documento di uscita precedente. Per il responsabile conta il risultato leggibile: quante unità fisiche sono utilizzabili, quali evidenze le sostengono e quali controlli mancano prima di rendere disponibili le altre.

## Cosa verificare in una demo di Carat Logic

La pagina [Diamond Inventory](/it/features/diamond-inventory) documenta l’importazione CSV con mapping delle colonne, la gestione dei riferimenti GIA, IGI e HRD e la personalizzazione di etichette che possono includere ID di inventario e numero del rapporto. La pagina [Inventory](/it/inventory) descrive anche la ricerca per certificato. Sono funzioni da usare per costruire un test sui propri dati, non una conferma che ogni possibile conflitto venga già gestito da una regola automatica.

In una [demo di Carat Logic](/it/contact-us?tab=demo), porta le quattro righe di esempio ed eseguile in un ambiente di prova, con documenti fittizi e senza dati di clienti. Verifica esportazione e riapertura di un numero con zero iniziale, gestione di copie e aggiornamenti, comportamento dei blocchi e autorizzazioni, compatibilità con feed e inserimenti manuali, visibilità delle eccezioni e tentativi concorrenti. Chiedi come vengono eseguiti i controlli del laboratorio e quali azioni rimangono a carico del tuo team. Il criterio di riuscita è semplice: nessuna falsa disponibilità e un motivo consultabile per ogni decisione.

## Domande frequenti

### Il numero del certificato può essere la chiave primaria del magazzino?

Usa un ID interno stabile come riferimento della pietra fisica. Mantieni laboratorio e numero nei campi del rapporto. Potrai raccogliere più versioni e seguire i movimenti senza modificare il codice interno.

### Se lo stesso rapporto compare in due listini, devo cancellare una riga?

No. Conserva le fonti e verifica se rappresentano una ritrasmissione, offerte collegate alla stessa pietra o due materiali distinti. Non tradurre la presenza in un listino in una nuova disponibilità fisica.

### Che cosa faccio se il file ha già perso gli zeri iniziali?

Recupera il documento originale o un nuovo file con la colonna in formato testo. Tieni in verifica la riga incompleta e non aggiungere zeri per farla coincidere con un record esistente.

### Due emittenti possono avere cifre uguali nelle mie schede?

Le cifre da sole non bastano al confronto. Distingui emittente e numero; se le prove identificano due pietre fisiche differenti, assegna loro ID interni distinti. Non dedurre da questo una convenzione di numerazione dei laboratori.

### Un aggiornamento del rapporto crea una nuova pietra?

No, se è confermato che il documento appartiene alla stessa pietra. Collega la versione aggiornata, conserva la precedente e mantieni l’ID. Se non puoi confermare il collegamento, lascia il caso in verifica.

### La data di invio del PDF è la data del rapporto?

No. Una copia può essere inviata molto tempo dopo l’emissione. Registra separatamente data del documento e data di ricezione, senza assegnare la precedenza in base al nome del file.

### Una corrispondenza nel portale prova quale pietra ho ricevuto?

Il portale restituisce informazioni sul rapporto. Per stabilire la relazione con la pietra serve una verifica con le procedure e le evidenze fisiche previste dalla tua azienda.

### Un conflitto di numero è una prova di frode?

No. Potrebbe derivare da una ritrasmissione, da un errore di etichettatura o da un’altra situazione da chiarire. Sospendi gli articoli interessati, documenta i fatti e valuta il caso senza attribuire responsabilità premature.

### Come tratto un rientro da una consegna in visione?

Se è confermato che rientra la stessa pietra, registra il movimento sul suo ID interno. Se i dati o la busta non combaciano, non forzare il rientro sulla scheda finché non hai chiarito l’identità.

### Posso normalizzare la punteggiatura per trovare più risultati?

Preferisci un confronto prudente e documentato. Uno spazio esterno accidentale può essere rimosso dalla copia di confronto; prefissi e punteggiatura interna richiedono una regola confermata, non una sostituzione generale.

### Cosa deve mostrare il test prima dell’attivazione?

L’esito per ciascuna riga, lo stato di disponibilità, le fonti conservate e l’assegnazione delle eccezioni. Verifica anche che due inserimenti concorrenti non producano una doppia disponibilità incontrollata.
