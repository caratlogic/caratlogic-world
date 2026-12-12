## In sintesi

Per monitorare le lavorazioni in corso, o WIP, mantieni una sola riga operativa per ogni unità attiva del lotto. Registra il suo identificativo, la fase comprovata, chi ha in custodia la pietra, l’ultima pesata con fonte e ora, e la prossima azione con responsabile e scadenza. Quando un grezzo viene diviso, mantieni il record padre per la genealogia ma escludilo dal totale operativo. Se un terzista fa un rientro parziale, aggiorna solo i figli effettivamente ricevuti. Tieni separate le pietre rientrate da controllare, quelle respinte e da rilavorare, e quelle accettate ma non ancora caricate a magazzino. Misura i tempi di trasporto, conferma e lavorazione con orologi distinti: le ore fuori sede non indicano quante ore siano state lavorate.

## La domanda da fare al cambio turno

«Dov’è il lotto?» è una domanda utile prima della divisione del grezzo. Dopo la divisione, è troppo generica. Una pietra può essere con il tagliatore, un’altra sulla scrivania del controllo qualità e una terza già approvata dal laboratorio senza che il relativo movimento sia stato registrato a magazzino. Se tutte ereditano lo stesso stato, il turno successivo potrebbe richiamare il terzista per materiale già restituito oppure promettere una pietra che non è ancora disponibile. Chiedi invece: «Per ciascuna unità ancora aperta, quale stato possiamo dimostrare e che cosa deve succedere adesso?»

Lo stato deve servire a decidere. Se la pietra è in transito, il compito può essere ottenere una prova di consegna. Se si trova al controllo qualità (QC), il compito è eseguire il collaudo, non sollecitare il corriere. Se è stata accettata, la prossima azione può essere registrare il carico a magazzino. Per questo una descrizione come «quasi chiuso» non è uno stato operativo sufficiente: non identifica né il vincolo né chi può rimuoverlo. Il nome della fase e il ruolo incaricato della prossima azione devono rimanere separati.

La vista delle lavorazioni in corso risponde a una domanda diversa dal calcolo della resa: dice dove sono le pietre e che cosa manca per farle avanzare. Non dimostra da sola quanti carati lucidati verranno accettati alla fine. È distinta anche dall’analisi del costo del terzista: può mostrare chi ha la pietra senza spiegare quale costo verrà imputato, quando maturerà o come sarà ripartito.

## Definisci prima quale unità compare nella vista WIP

Il lotto padre stabilisce la provenienza operativa. Riporta il peso all’ingresso, il riferimento dell’accettazione e il legame con i figli, ma dopo una divisione approvata non rappresenta un secondo volume di pietre fisiche da sommare. Ogni record figlio riceve un identificativo stabile, che rimane valido durante spedizioni, pesate, controlli e rilavorazioni. Se un record figlio viene a sua volta diviso, anche quello diventa genealogico nel momento in cui i nuovi record assumono la rappresentazione fisica del materiale. Una pesata aggiorna il record corretto; non genera una nuova unità.

L’unità del registro deve poter essere seguita in modo affidabile. Una singola pietra con etichetta e peso propri può avere una riga. Se l’unità è un contenitore che viaggia sempre chiuso e indiviso, può bastare una riga per il contenitore entro le regole locali. Appena parti del contenuto prendono percorsi diversi o richiedono decisioni diverse, la stessa riga non descrive più il lavoro. La divisione deve essere autorizzata e tracciata: chi l’ha eseguita, quando, quale era la situazione precedente e quali identificativi usano adesso produzione e magazzino.

Non usare il riferimento della spedizione come identificativo permanente della pietra. Lo stesso figlio può viaggiare più volte, ed è possibile che una spedizione contenga figli di lotti distinti. Conserva il riferimento del collo come prova di un passaggio e collega a quel passaggio l’elenco degli identificativi interessati. Così puoi risalire sia dal figlio alla spedizione sia dalla ricevuta alle unità effettivamente coperte. Se i due elenchi non coincidono, hai una differenza da verificare, non un motivo per aggiornare tutto il lotto.

## Registra passaggi dimostrabili, non semplici previsioni

Per ogni figlio conserva almeno la fase comprovata e il suo timestamp, la custodia nota, il responsabile della prossima azione e il termine concordato. Il peso di riferimento deve avere unità, momento di misurazione e fonte. È utile distinguere l’evento reale dalla sua registrazione: una consegna avvenuta alle 10:00 può essere inserita alle 14:00. L’orologio della custodia usa l’ora dimostrabile dell’evento; il ritardo di aggiornamento resta visibile come problema distinto. Se l’orario reale non emerge dalla documentazione, non attribuire all’evento l’orario di inserimento come se fosse confermato.

Per il passaggio a un terzista, «predisposto per spedizione», «ritirato» e «ricevuto dal terzista» non sono sinonimi. Un ordine di lavorazione preparato dimostra che l’invio è previsto, non che il collo sia partito. Una firma del vettore può dimostrare la presa in carico del collo, ma non dimostra la ricezione di tutti i figli se non è possibile ricondurli al collo. Una conferma del destinatario con elenco delle unità è una prova più utile per quella specifica domanda. Se la conferma indica soltanto l’arrivo del collo, registra il limite dell’evidenza invece di trasformarlo in una verifica del contenuto.

Un buon correttivo è affiancare allo stato comprovato un campo «prossimo passaggio». Così una data prevista per il rientro non fa comparire la pietra tra i presenti in laboratorio. Sul piano dei dati, [GS1 descrive EPCIS](https://support.gs1.org/support/solutions/articles/43000755325-what-is-electronic-product-code-information-services-epcis-) come un modo per condividere informazioni sugli eventi, ad esempio che cosa è successo, dove e quando. È un riferimento utile per progettare il registro, non un’affermazione che il sistema o i partner adottino o integrino lo standard.

## Caso WIP-032: la fotografia di lunedì alle 09:00

Nel caso inventato, WIP-032 è entrato come grezzo di 6,00 ct. Una divisione approvata ha creato quattro record figlio separati. Lunedì alle 09:00 i figli attivi sono C1, C2, C3 e C4. La fotografia riporta l’ultimo peso misurato per ciascuno, non una nuova pesata simultanea delle quattro pietre. In un registro vero, si può aggiungere a ogni pesata la data e il riferimento in modo che un’altra persona possa ricostruirla.

| **Figlio** | **Ultimo peso** | **Stato comprovato** | **Prossimo controllo** |
|---|---|---|---|
| C1 | 2,40 ct | Presso il terzista di taglio | Il coordinatore verifica l’avanzamento con il terzista. |
| C2 | 1,65 ct | Rientrato, in attesa del controllo qualità | Il responsabile QC prende in carico il collaudo. |
| C3 | 0,80 ct | Accettato, in attesa del carico a magazzino | Il magazzino registra il carico e restituisce il riferimento. |
| C4 | 0,40 ct | Transito confermato | Il coordinatore spedizioni verifica la prova di consegna. |

I quattro pesi correnti sommano a 5,25 ct. Rispetto ai 6,00 ct del padre, rimane una differenza di 0,75 ct. La sottrazione è corretta, ma chiamare la differenza «perdita di lavorazione» non lo è: in questa fotografia non ci sono elementi per assegnarle quella causa. Per riconciliarla, confronta le pesate lungo la genealogia con gli eventuali prelievi documentati, le lavorazioni intermedie e gli altri movimenti comprovati. Se le evidenze non bastano, conserva 0,75 ct come differenza aperta e assegna la verifica. Non modificare uno dei pesi dei figli per far quadrare il totale.

Il dato di 5,25 ct riguarda i quattro figli della fotografia di avanzamento. La misura WIP può differire secondo la regola aziendale. Se l’uscita dal WIP è il carico a magazzino, C3 resta nella misura, ma è visibile in stato separato. Se l’uscita è l’accettazione QC, il WIP misura in questo esempio 4,45 ct; gli altri 0,80 ct sono visibili a parte come accettati da caricare. In nessun caso C3 va contato anche come giacenza disponibile prima della registrazione richiesta. Documenta la regola usata accanto al totale, soprattutto se produzione e magazzino leggono lo stesso cruscotto.

## Un rientro parziale non chiude l’affidamento

Al rientro, esamina l’elenco delle unità attese e quello delle unità ricevute. Abbina identificativo, pacco e prova di ricezione, quindi apri il passaggio successivo per ogni unità ricevuta. Nell’esempio C2 non è più fuori sede anche se il tagliatore ha ancora C1 e se C4 è in transito. La ricezione di C2 non certifica di per sé il suo peso, il completamento della lavorazione o l’esito del controllo qualità. Se il rientro è sigillato e viene aperto durante il turno successivo, conserva la distinzione tra collo ricevuto e unità identificate.

Se il QC respinge una pietra già rientrata e autorizza la rilavorazione, la pietra è ancora WIP. Aggiorna lo stato a «da rilavorare» o equivalente, con l’esito di controllo collegato, il custode attuale e l’incaricato della prossima decisione. Non creare un secondo figlio solo perché si apre un nuovo ciclo di lavoro: usa un riferimento separato per l’operazione o il passaggio. Se l’autorizzazione alla rilavorazione non è ancora stata data, la riga può restare in attesa di decisione con motivo esplicito. Un test fallito non prova un nuovo invio al terzista; perché la custodia cambi, serve un altro evento.

Per i materiali accettati ma non caricati, fai ricevere al magazzino una coda distinta con riferimenti di accettazione. Il magazzino restituisce il riferimento della registrazione, oppure un motivo di sospensione preciso, come una corrispondenza incompleta dell’identificativo. Se la registrazione arriva in ritardo, mantieni il passaggio storico: la pietra era stata accettata a una certa ora e caricata più tardi. Lo storico permette di capire se il collo di bottiglia è nell’ispezione o nella consegna tra reparti. Un unico stato «finito» nasconderebbe entrambe le situazioni.

## Quali orologi usare e quando far scattare un avviso

Tratta separatamente il tempo totale fuori sede, il tempo dalla ricezione confermata e il ritardo di una specifica scadenza. Per misurare il tempo effettivo di lavorazione servono orari di inizio e fine, oppure più intervalli se il processo è interrotto. L’[articolo sul cycle time del Lean Enterprise Institute](https://www.lean.org/lexicon-terms/cycle-time/) è un riferimento per distinguere una misura del ciclo di produzione da altri intervalli. Non applicare una definizione di ciclo alla permanenza presso il terzista se il registro non misura il lavoro.

Prendi una cronologia fittizia separata relativa a C1. La spedizione parte mercoledì alle 08:00 UTC, la conferma è dovuta mercoledì alle 16:00 UTC e la ricezione viene confermata giovedì alle 10:00 UTC. Alla verifica di venerdì alle 12:00 UTC, sono trascorse 52 ore dalla partenza e 26 ore dalla ricezione confermata. La conferma è arrivata 18 ore dopo il termine previsto. Questi tre risultati usano lo stesso fuso orario, ma ciascuno misura un evento diverso. Senza una registrazione dell’inizio e della fine del lavoro, non sappiamo per quanto tempo la pietra sia stata lavorata. Non sappiamo neanche se sia in ritardo per il rientro: qui non è indicata una scadenza di restituzione superata.

Se un accordo è espresso in giorni lavorativi, descrivi il calendario applicabile, orari, eventuali festività e il punto di partenza. Conta le ore solari sul registro degli eventi e confronta la prestazione con la scadenza calcolata secondo l’accordo; non convertire automaticamente un giorno lavorativo in 24 ore solari. Una riga senza scadenza di rientro può mostrare l’età del passaggio senza mostrare una violazione. Se invece nessuno conosce l’ora iniziale, indica che la misura non è disponibile: zero ore sarebbe un numero falso.

## Trasforma le eccezioni in azioni verificabili

Per C1, l’eccezione da registrare nell’esempio è «conferma arrivata 18 ore oltre il termine». La prova è il confronto tra la scadenza di mercoledì alle 16:00 UTC e la conferma di giovedì alle 10:00 UTC. Il coordinatore dei terzisti conserva il documento della conferma, verifica se il contatto o il canale di notifica ha causato il ritardo e rivede il caso venerdì alle 15:00 UTC. L’esito è documentato come conferma ricevuta in ritardo, non come rientro in ritardo. Quel caso è risolto per la localizzazione della pietra; può restare aperto come indagine di processo finché non si chiarisce il ritardo di notifica.

A fine turno, parti dalle eccezioni su cui il team può agire: custodia non dimostrata, passaggi senza responsabilità o scadenza, collaudi bloccati, carichi non confermati e pesate da riconciliare. Per priorità, confronta eventi e impegni omogenei. Mettere in cima tutte le pietre con più ore fuori sede può oscurare un problema di identità appena emerso. Per ogni eccezione fai emergere il fatto accertato, la prova mancante o presente, la persona responsabile e il prossimo orario di revisione. Escludi le note puramente informative da questa coda, altrimenti il turno successivo deve ricominciare la selezione.

## Come tenere leggibile il cruscotto

Mostra numero di figli attivi e carati correnti per fase con l’ora della fotografia. Il numero serve a gestire il carico di lavoro e i carati mostrano quanta materia è rappresentata nella vista; uno non sostituisce l’altro. Permetti di scendere alla riga del figlio e alla fonte dell’ultimo evento. Se alcuni pesi mancano, indica quante unità sono prive di peso invece di presentare la somma parziale come se rappresentasse tutte le pietre. Mantieni a vista anche le code di controllo qualità, rilavorazione e carico: se si gonfia una coda, il team deve poter distinguere una mancanza di capacità da un difetto nella registrazione.

Passare dal foglio di lavoro a un software non cambia la regola fondamentale: la stessa unità fisica deve comparire una volta per fotografia operativa. La pagina ufficiale di [Carat Logic Manufacturing](/it/features/manufacturing) descrive il monitoraggio dei lotti per fase, dei carati in lavorazione, dei collaboratori e terzisti, il controllo qualità e il rilascio in inventario. Per capire se il flusso corrisponde al tuo laboratorio, porta WIP-032 a una [demo di Carat Logic](/it/contact-us?tab=demo). Chiedi di vedere chi aggiorna ciascun figlio durante il rientro parziale, come si documenta il rifiuto QC e come il magazzino conferma il carico di C3. Verifica separatamente se gli avvisi sui tempi e le regole di conteggio sono nativi, configurabili o da gestire con una procedura interna. Non dare per scontato che siano automatici.

## Domande frequenti

### Che cosa significa WIP nel taglio dei diamanti?

Indica le unità ancora in lavorazione o non ancora uscite dal processo secondo la regola interna. Comprende per esempio materiali in taglio, in transito, in attesa di controllo o da rilavorare.

### Dopo la divisione devo contare anche il lotto padre?

No. Conserva il padre per provenienza e confronto con l’ingresso. Nel totale operativo conta una sola volta ciascun figlio attivo.

### Come registro un rientro parziale del terzista?

Conferma la ricezione per ciascun identificativo presente. I figli non ricevuti conservano l’ultimo stato dimostrato, senza ereditare quello del lotto.

### Come conteggio una pietra accettata ma non caricata?

Mostrala in uno stato separato. Includila nel WIP solo se la regola interna chiude la lavorazione al carico; non contarla contemporaneamente come giacenza registrata.

### Una pietra rientrata ma respinta dal controllo qualità è ancora WIP?

Sì, se deve essere rilavorata. Collega l’esito QC al medesimo identificativo e indica custode e incaricato della prossima azione.

### I 0,75 ct di differenza in WIP-032 sono persi?

Non risulta. Sono una differenza da riconciliare tra 6,00 ct di ingresso e 5,25 ct di pesi correnti, non una resa definitiva né uno scarto comprovato.

### Il tempo fuori sede equivale al tempo lavorato?

No. Include intervalli prima e dopo la ricezione e possibili attese. Servono registrazioni di inizio e fine per conoscere la durata effettiva della lavorazione.

### Una conferma in ritardo significa che il rientro è in ritardo?

No. Conferma di ricezione e restituzione sono obblighi distinti e vanno confrontati con le rispettive scadenze.

### Chi aggiorna lo stato quando passa da QC a magazzino?

Il QC documenta l’accettazione. Il ruolo di magazzino documenta il carico con un riferimento consultabile; fino ad allora, la riga rimane accettata ma non caricata.

### Che cosa deve dire una segnalazione di eccezione?

Indica l’unità, il fatto accertato, le evidenze, l’incaricato della prossima azione e l’orario della verifica. Non trasformare un dato non disponibile in una certezza.
