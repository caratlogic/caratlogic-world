## In sintesi

Prima di collegare l’inventario diamanti a Rapaport Trade, chiarisci quale flusso ti serve, quali campi accetta e chi autorizza i dati e gli aggiornamenti. Predisponi un riferimento stabile per ogni pietra e controlla che la disponibilità osservata nella vista di destinazione corrisponda a quella del gestionale nei casi di prova approvati. Nel caso fittizio RAP-059, D-059 è un diamante bianco naturale, rotondo, da 1,25 ct, G/VS1. Un’offerta autorizzata di 4.000 USD al carato corrisponde a 5.000 USD per la pietra intera prima di eventuali extra. I due importi non sono intercambiabili. Verifica il percorso effettivo e non trasferire all’API le regole che valgono soltanto per un caricamento da file.

## Prima di scegliere l’integrazione, chiarisci quale attività deve svolgere

Rapaport Trade, in precedenza RapNet, offre percorsi diversi per rispettare esigenze operative diverse. Un fornitore può voler pubblicare e aggiornare il proprio inventario; un’altra azienda può voler cercare o presentare disponibilità tramite un servizio di consultazione come Instant Inventory, quando pertinente al proprio accordo. Le due finalità non si sostituiscono. Accesso a ricerca o visualizzazione non significa permesso di pubblicare stock, e un collegamento per inviare stock non definisce automaticamente come debbano essere presentati i risultati in un altro sito.

Scrivi quali dati rimangono sotto la responsabilità del grossista e quali vengono trasferiti. La fonte interna decide come identificare la pietra, quando è disponibile, quando viene riservata e quando non deve più essere proposta. La vista ricevente serve a controllare ciò che il percorso autorizzato ha effettivamente pubblicato. Prima di pianificare il lavoro, chiedi chi esamina gli esiti, chi decide un ritiro e chi può approvare la riapertura di una disponibilità. Queste decisioni non spettano a chi ha esportato per ultimo una lista.

La documentazione va letta per il percorso esatto. La [guida al caricamento di diamanti](https://help.rapaport.com/en/articles/2982445-guide-to-uploading-diamonds-on-rapaport-trade-formerly-rapnet) è utile per capire campi e opzioni del caricamento documentato. La [guida Rapaport ad API e pacchetti SDK](https://help.rapaport.com/en/articles/4465470-rapaport-apis-and-sdk-packages) serve a individuare la documentazione tecnica pertinente. Chiedi la versione e l’accesso autorizzato prima di definire il comportamento del tuo collegamento. Non dedurre dai passaggi di un file i dettagli con cui una specifica API aggiunge, modifica o sostituisce i dati.

| **Domanda** | **Cosa chiarire prima della prova** | **Rischio evitato** |
|---|---|---|
| Che cosa deve fare il collegamento? | Pubblicare stock oppure cercare e visualizzare dati | Confondere accesso in lettura e pubblicazione |
| Quali record possono uscire? | Selezione, classificazione, stati e offerta autorizzati | Esporre dati o condizioni non approvati |
| Quale percorso viene usato? | Versione e documentazione effettiva | Applicare regole di un flusso a un altro |
| Dove si verifica il risultato? | Vista ricevente con accesso legittimo | Scambiare un esito tecnico per pubblicazione verificata |

## Prepara l’identificativo e la corrispondenza dei campi

Assegna a ogni pietra un riferimento interno stabile e documenta come viene associato al riferimento della scheda pubblicata o del percorso in uso. D-059 deve essere riconoscibile in inventario dopo una correzione di prezzo o uno spostamento fisico, senza che uno di questi eventi generi una nuova identità. Se lo stesso articolo è pubblicato su altri canali, conserva le associazioni per canale. Un numero interno non va sostituito con un numero di rapporto soltanto perché quest’ultimo compare in una colonna obbligatoria della procedura scelta.

Per i campi gemmologici, parti dai valori verificati e consulta l’elenco ufficiale dei [campi e valori riconosciuti da Rapaport Trade](https://help.rapaport.com/en/articles/5469769-rapaport-trade-formerly-rapnet-diamond-fields-values). Verifica come il percorso concordato tratta forma, peso, colore, purezza, valuta e attributi aggiuntivi. Non trasformare una sigla interna in un valore accettato se la corrispondenza non è stata confermata. Se una colonna non è autorizzata per il canale o non è supportata nella versione scelta, lasciala fuori o risolvi l’eccezione prima della pubblicazione.

Le condizioni per una scheda non si esauriscono nella possibilità di trasmettere i dati. Consulta i [requisiti ufficiali di inserzione](https://help.rapaport.com/en/articles/4683191-diamond-listing-requirements-grading-source-location-gia) applicabili al tipo di articolo. Controlla anche se i dati richiesti per la fonte della classificazione e la posizione sono disponibili e pertinenti. Non attribuire a un diamante un laboratorio, una classificazione o una posizione per analogia con un articolo simile. Se manca una prova, tieni fuori la scheda dalla prova di pubblicazione finché non è stato chiarito come trattarla.

In un inventario esistente è utile documentare una mappatura con quattro colonne: campo nella fonte, significato, campo ammesso nel percorso e controllo eseguito. Se in due sistemi la stessa parola indica valori diversi, segnala l’ambiguità prima di assegnare una conversione. Un peso va letto nella sua unità e non ricavato da una descrizione commerciale. Un riferimento a un laboratorio deve identificare il dato e il perimetro previsti, non una promessa implicita che tutti i documenti siano stati esaminati o verificati dalla piattaforma.

## RAP-059: controlla prezzo per carato e prezzo della pietra intera

D-059 è un diamante bianco naturale, rotondo, da 1,25 ct, di colore G e purezza VS1. Il prezzo autorizzato è di 4.000 USD per carato. Moltiplicando 4.000 per 1,25 si ottengono 5.000 USD per la pietra intera, prima di eventuali extra. Se il campo chiede il prezzo per carato, il valore di prova è 4.000, non 5.000. Inserire 5.000 USD al carato produrrebbe un significato diverso da quello approvato anche se l’importo fosse formalmente accettato dal sistema.

La guida al caricamento distingue il prezzo per carato dall’alternativa espressa come sconto e indica che, quando vengono compilati entrambi nel percorso descritto, prevale il prezzo per carato. Questo non autorizza a dedurre come ogni connessione API gestisca i due campi; verifica il contratto effettivo e invia solo ciò che è previsto. Uno sconto, un prezzo per carato e un prezzo finale non sono tre modi di mostrare lo stesso numero. Se il responsabile non ha approvato il metodo, non trasformare il prezzo aggirando il controllo.

Prima della prova, chiedi a una seconda persona di ripetere il calcolo con la valuta e il peso riportati nel fascicolo. Poi confronta il valore selezionato con l’unità richiesta dalla documentazione e con il risultato osservato nel percorso autorizzato. Se il tracciato usa un importo per carato ma la vista mostra un importo riferito alla pietra intera, registra la differenza in modo che il commerciale non la corregga al contrario. La verifica riguarda la semantica del dato, non solo il numero delle cifre.

Se il partner propone di popolare il prezzo a partire da un riferimento di mercato, stabilisci se serve come base interna o come condizione autorizzata per quella pubblicazione. Un riferimento di mercato non diventa automaticamente un’offerta. Tieni fuori costi di acquisto e regole riservate del grossista e separa ciò che può essere visto dai clienti da ciò che controlla la politica interna. Chi verifica D-059 dovrebbe poter risalire al prezzo approvato senza ricevere una copia delle basi di costo.

## Disponibile, riservato e ritirato: tre casi da provare

Prepara un progetto pilota con pochi record approvati. Includi una pietra effettivamente disponibile, una da trattare come riservata e una da ritirare. Nel percorso scelto, verifica quali stati possono essere pubblicati direttamente e quali richiedono di togliere la disponibilità o usare un’altra operazione prevista. Non supporre che una riserva interna venga sempre riprodotta con la stessa parola nella vista ricevente. Il controllo è che l’articolo non possa essere offerto come disponibile quando l’azienda non può impegnarlo.

Dopo ogni prova, osserva il risultato nella vista autorizzata. Un invio ricevuto o una riga formalmente valida non equivalgono a un’inserzione visibile. Un esito va letto insieme alla selezione effettivamente pubblicata e alle eventuali segnalazioni di validazione. Registra cosa ti aspettavi, cosa hai trovato e chi deve gestire lo scostamento. Se D-059 non è più disponibile nel gestionale ma appare ancora offerto nella destinazione, sospendi nuove promesse su quel record e fai verificare come ritirarlo tramite il percorso consentito.

Una riserva interna, una conferma al compratore e una vendita vanno gestite separatamente. Prima di impegnare la pietra, consulta il sistema di riferimento. Se la vendita si conclude, verifica la rimozione o il trattamento dello stato nella vista effettiva, anziché dare per scontato che la fattura abbia aggiornato tutti i canali. Se la riserva viene liberata, verifica che l’articolo sia di nuovo disponibile e che il prezzo autorizzato non sia nel frattempo cambiato. Riaprire uno stato non dovrebbe ripristinare accidentalmente una vecchia offerta.

Durante il collaudo, chiedi anche che cosa succede quando la connessione è in ritardo o rifiuta una riga. Il collega che risponde al compratore deve sapere se vede un dato convalidato oppure l’ultima vista nota. Non fare affidamento su una cadenza o su un comportamento automatico non verificati. Definisci chi esegue la riconciliazione e quali discrepanze richiedono di sospendere la condivisione. Una procedura è utile anche quando il test dimostra che certe verifiche devono restare manuali.

## Evita di interpretare un file completo come un aggiornamento parziale

Se il percorso documentato da file prevede opzioni con effetti sostitutivi, leggi esattamente quale insieme viene sostituito e cosa accade ai record mancanti. Un foglio preparato solo per correggere una pietra può essere inappropriato se il flusso scelto interpreta il file come l’intero stock da mantenere. L’ambito della sostituzione è una proprietà del percorso specifico, non un effetto che si possa attribuire a qualsiasi caricamento o integrazione.

Prima di unire nuove selezioni, concorda come verranno distinti i dati completi dai dati parziali. Se il team deve provare una correzione, usa un contesto approvato e una selezione fittizia o espressamente autorizzata. Non verificare un’ipotesi in produzione con un file incompleto. Per un’API, chiedi la documentazione della versione e del servizio prima di fare affermazioni su aggiunte, aggiornamenti o sostituzioni. Questo articolo non definisce operazioni tecniche per un account specifico né richiede invii reali.

Confronta numero di record approvati, record accettati, rifiuti e record effettivamente visibili. Una differenza non implica sempre un guasto: può derivare da una regola di validazione o da un filtro legittimo. Non risolvere lo scostamento reinviando tutte le righe alla cieca. Identifica la selezione, separa gli articoli non autorizzati da quelli non validi e correggi soltanto attraverso la procedura concordata. Registra chi ha approvato la correzione e osserva il risultato prima di riaprire il flusso abituale.

## Accessi e responsabilità prima del collegamento

L’amministratore dell’account deve verificare se il servizio e i permessi richiesti sono effettivamente disponibili per il contratto usato e chi è autorizzato a configurarli. Usa eventuali credenziali dedicate solo attraverso il processo ufficiale e approvato. Non condividere l’accesso personale di un membro per aggirare un passaggio amministrativo. Il personale commerciale può avere bisogno di vedere l’esito di una pubblicazione senza poter cambiare la configurazione o ottenere l’accesso a dati del grossista non necessari per il proprio compito.

Definisci anche quali cambiamenti richiedono una revisione nuova: variazione del percorso, nuovi campi, sostituzione dell’account responsabile o modifica delle regole commerciali. Prima di riattivare un flusso modificato, ripeti almeno i controlli su un prezzo per carato, una riserva e un ritiro. Questo aiuta a distinguere un cambiamento intenzionale dell’assortimento da un effetto inatteso della configurazione. Se manca l’autorizzazione, un test descrittivo sul processo può proseguire con dati fittizi, ma la pubblicazione deve restare fuori dalla prova.

## Che cosa verificare in una dimostrazione di Carat Logic

Il [sito di Carat Logic](/it) presenta collegamenti per inviare e ricevere stock da Rapaport Trade. La pagina [Diamond Inventory](/it/features/diamond-inventory) descrive campi dell’inventario diamanti e riferimenti di prezzo. Queste informazioni non garantiscono che ogni campo o azione sia supportato per qualsiasi account o percorso. In una [demo di Carat Logic](/it/contact-us?tab=demo) chiedi di distinguere il collegamento pertinente per il tuo caso dalle altre opzioni di ricerca, consultazione o caricamento.

Porta il caso RAP-059 e osserva come viene mantenuta l’associazione al riferimento D-059. Confronta il valore autorizzato per carato con la descrizione o l’importo destinati a chi compra. Prova disponibile, riservato e ritirato in un contesto approvato; chiedi dove vengono visualizzati errori e dati effettivi. A fine prova dovresti sapere chi verifica il risultato in destinazione, chi neutralizza una discrepanza e quale documento descrive il percorso. Non dichiarare l’integrazione pronta solo perché un file viene generato o compare un esito positivo in un pannello interno.

Prima di estendere il collegamento, stabilisci chi riceve gli avvisi di errore durante una giornata di vendita e come viene presa in carico una riga rimasta indietro. Registra la versione della mappatura e la selezione usata nella prova. Se il test evidenzia differenze fra un valore di inventario e quello restituito dalla vista ricevente, chiedi al referente del percorso di spiegare la trasformazione prima di approvarla. Mantieni inoltre una procedura per sospendere la pubblicazione interessata e controllare le schede rimaste visibili. Se il problema riguarda il prezzo, conserva gli importi approvati a confronto con quelli osservati, senza ripubblicare l’intero catalogo per correggere una sola riga. Il confronto dovrebbe essere leggibile anche da chi non ha svolto il collaudo.

## Domande frequenti

### Rapaport Trade e RapNet sono lo stesso nome commerciale?

La documentazione ufficiale presenta Rapaport Trade come il nome attuale del servizio in precedenza chiamato RapNet. Individua comunque la guida del percorso specifico.

### Instant Inventory e caricamento dello stock sono lo stesso flusso?

No. La ricerca o visualizzazione di disponibilità non è lo stesso compito della pubblicazione del proprio stock. Verifica accordi e permessi separatamente.

### Quanti dollari per carato indico per D-059?

Nell’esempio il prezzo autorizzato è 4.000 USD al carato. I 5.000 USD rappresentano la pietra intera da 1,25 ct prima degli extra.

### Cosa succede se compilassi prezzo per carato e sconto?

La guida al caricamento indica che, nel percorso descritto, prevale il prezzo per carato. Verifica a parte il contratto della tua API.

### Quale riferimento mantiene l’identità della pietra?

Il codice di stock stabile, legato al record pubblicato. Non usare il numero del rapporto come suo sostituto.

### Un invio accettato prova che la scheda è visibile?

No. Controlla validazione e risultato nella vista ricevente autorizzata. Verifica anche che prezzo e disponibilità abbiano il significato atteso.

### Come tratto una pietra riservata?

Controlla lo stato nel gestionale, applica l’azione supportata dal percorso e verifica che non appaia ancora disponibile per un secondo impegno.

### Posso usare la guida del file per dedurre le operazioni API?

No. Conferma la documentazione del servizio e della versione effettivi, soprattutto per aggiornamento, sostituzione e ritiro.

### Chi deve autorizzare gli accessi?

L’amministratore dell’account o il referente autorizzato, attraverso il processo ufficiale. Non usare credenziali personali condivise.

### Cosa deve includere una prova iniziale?

Pochi record autorizzati e casi disponibile, riservato e ritirato. Verifica identificativo, campi, prezzo per carato e risultato osservato.
