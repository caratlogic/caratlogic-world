## In sintesi

Se uno stesso grossista ha un listino standard, un prezzo di gruppo e un accordo riservato a un cliente, la domanda decisiva non è «qual è il prezzo più basso?», ma «quale condizione è valida per questa riga, oggi?». Controlla l’intestatario, il perimetro delle pietre, la quantità minima, l’unità, la valuta e la data. Nel caso fittizio CP-048, una politica aziendale dà precedenza a un accordo nominativo applicabile, poi al gruppo idoneo e infine al prezzo standard. Così 12 zaffiri validi vanno a **185 EUR l’uno**, mentre 20 pietre della stessa classe, acquistate dallo stesso cliente nel periodo dell’accordo, vanno a **175 EUR l’una**. Le condizioni non si sommano.

## Dalla promessa commerciale a una regola verificabile

Una condizione di prezzo riservata è utile se il collega che prepara il prossimo preventivo può capire a chi spetta, per quali pietre e per quanto tempo. Un accordo che vive soltanto in una conversazione non chiarisce se «sopra i dieci pezzi» includa dieci pezzi esatti, se valga anche per un'altra società del gruppo o se due classi di zaffiri possano essere conteggiate insieme. Il problema emerge spesso quando una persona diversa da chi ha negoziato deve emettere il documento, oppure quando il cliente ripete un ordine dopo un mese.

Definisci tre basi distinte. Il prezzo standard è il riferimento ordinario per le vendite all’ingrosso nella stessa valuta, unità e base contrattuale del confronto. Un prezzo di gruppo è riservato ai clienti che appartengono a una categoria autorizzata e che rispettano i requisiti della singola riga. Un prezzo nominativo riguarda un preciso intestatario legale e non vale per altri solo perché il loro agente, il destinatario della merce o il nome commerciale coincidono. Le tre basi possono esistere contemporaneamente senza che ogni ordine abbia diritto a tutte e tre.

La [documentazione Microsoft sui gruppi prezzo clienti](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-to-set-up-customer-price-groups) offre un esempio di come un gestionale possa descrivere articolo, variante, unità di misura, prezzo, quantità minima, date e valuta per una condizione di gruppo. È un riferimento utile per decidere quali campi documentare. Non stabilisce le regole commerciali del grossista, né descrive l’implementazione di Carat Logic. Scegli il criterio aziendale prima di tradurlo in campi o automazioni.

## Distingui l’identità del cliente da quella delle pietre

Assegna l’accordo all’identificativo univoco dell’entità che compra e registra chi ha diritto a confermarne l’applicabilità. Un atelier può lavorare con più società che condividono marchio e indirizzo, ma ciò non rende i loro accordi intercambiabili. Quando un buyer invia l’ordine dalla stessa posta elettronica per una società diversa, il team deve poter vedere se questa è inclusa nella condizione. Verifica il dato prima del preventivo definitivo e non usare il dominio dell’e-mail come sostituto del soggetto contrattuale.

Anche il perimetro delle pietre richiede precisione. Nelle gemme di colore una misura calibrata non rende uguali tutte le forniture: due zaffiri possono avere dimensioni compatibili ma appartenere a categorie commerciali diverse per colore, qualità, caratteristiche documentate o trattamento. L’accordo dovrebbe puntare a una classe interna definita, a un articolo con varianti ammesse o a un elenco di riferimenti espressamente inclusi. Includi nel controllo il dato sul quale l’azienda basa davvero quell’assegnazione. Non promettere che ogni successivo lotto sarà identico al campione se questa informazione non è nel contratto.

Un inventario di diamanti singoli può richiedere un metodo diverso. Quando le pietre non sono intercambiabili per caratteristiche, peso o certificazione, è spesso più chiaro indicare il singolo identificativo e approvare un prezzo per quella pietra. Un prezzo unitario riservato per una classe omogenea di zaffiri non diventa uno sconto replicabile su tutti i diamanti del magazzino. Anche un preventivo che usa il carato come unità va tenuto separato da un accordo in euro a pietra. Prima di confrontare due importi chiedi se si riferiscono alla stessa merce, quantità, unità, valuta e base di imposta.

## CP-048: quattro preventivi, tre basi di prezzo

Immagina una sola classe approvata di zaffiri calibrati omogenei. I prezzi di CP-048 sono in **EUR per pietra idonea, al netto delle imposte**, e per il confronto le condizioni di base restano uguali. Il listino all’ingrosso standard prevede **200 EUR** a pietra. Il gruppo commerciale idoneo paga **185 EUR** a partire da **10 pietre** qualificanti. Atelier A, come specifica entità legale e membro idoneo del gruppo, ha un accordo nominativo di **175 EUR** a partire da **20 pietre** qualificanti, valido **dal 1° al 30 novembre inclusi**. L’accordo richiede corrispondenza di valuta, unità e prodotto e non è cumulabile con le altre condizioni.

Nel caso la direzione adotta questa precedenza: **accordo nominativo approvato se tutti i requisiti sono soddisfatti; in mancanza, prezzo di gruppo se idoneo; altrimenti, standard**. Non è una proprietà generale del software. Se manca un dato necessario o due regole di pari precedenza si contraddicono, chi prepara il preventivo lo trattiene per verifica anziché scegliere da sé quale prezzo inviare. Un accordo che non si applica perché il requisito è chiaramente non soddisfatto è diverso da un accordo la cui applicabilità non si riesce a stabilire.

| **Ordine di Atelier A** | **Condizione applicabile** | **Prezzo unitario** | **Totale** |
|---|---|---|---|
| 8 pietre idonee, 25 novembre | Standard: nessuna soglia raggiunta | 200 EUR | 1.600 EUR |
| 12 pietre idonee, 25 novembre | Gruppo: raggiunta la soglia di 10 | 185 EUR | 2.220 EUR |
| 20 pietre idonee, 25 novembre | Accordo nominativo valido | 175 EUR | 3.500 EUR |
| 20 pietre idonee, 1° dicembre | Gruppo, se ancora valido; nominativo scaduto | 185 EUR | 3.700 EUR |

Con 12 pietre, la data fa rientrare il cliente nel periodo dell’accordo, ma la quantità non basta; l’accordo nominativo non vince solo perché è presente nell’anagrafica. Con 20, la regola nominativa è soddisfatta e l’intera riga idonea assume il prezzo di 175 EUR nella politica illustrata. I 15 EUR di scarto fra standard e gruppo non si aggiungono a un altro sconto sul nominativo: si applica un solo prezzo. Il 1° dicembre il nominativo non viene rinnovato per abitudine, e il gruppo continua soltanto nell’ipotesi in cui resti attivo.

Un altro cliente dello stesso gruppo, con 20 pietre il 25 novembre, non acquisisce automaticamente il prezzo di Atelier A. Se ricorrono i requisiti di gruppo, paga 185 EUR ciascuna e quindi 3.700 EUR. Anche l’ordine misto richiede attenzione. Se una richiesta contiene 12 zaffiri della classe prevista e 8 pietre di un’altra classe, non trattarli come 20 pezzi idonei salvo che l’accordo ammetta espressamente anche la seconda. Le 12 pietre qualificanti rientrerebbero nel gruppo alle condizioni del caso; le altre vanno trattate secondo la loro regola effettiva, senza inventarne il prezzo.

## Scrivi soglie, scadenze e associazioni prima di caricare i dati

La soglia deve indicare a che cosa si applica. Può essere per riga, per ordine, per lotto o per cumulo di ordini in un periodo concordato. Nel caso CP-048 conta il numero di pietre idonee dell’ordine considerato e, una volta raggiunta la soglia, il prezzo selezionato si applica alla riga idonea. Non estendere il meccanismo a un listino a fasce progressive senza accertare che la policy dica lo stesso. In un accordo a fasce, per esempio, il prezzo potrebbe cambiare solo per i pezzi eccedenti. Testa i valori appena sotto, sulla soglia e appena sopra per evitare di scoprire l’ambiguità su un ordine vero.

Stabilisci anche quale data governa la verifica: la data del preventivo, dell’ordine accettato o un altro riferimento concordato. Un accordo valido fino al 30 novembre non chiarisce da solo come trattare una proposta inviata il 29 e accettata il 1° dicembre. Nel caso illustrato si usa la data del controllo indicata in tabella. In un processo reale, l’eventuale validità residua di un preventivo già approvato va verificata secondo le sue condizioni. Conserva il documento storico, non modificare retroattivamente la versione inviata per farla apparire coerente con il nuovo listino e comunica una revisione solo secondo le procedure autorizzate.

Un registro di prezzi dovrebbe conservare l’identificativo della condizione, chi l’ha approvata, il cliente o gruppo, il riferimento merce, unità, valuta, quantità, periodo, versione e regole di cumulo. Aggiungi un punto di contatto interno per i rinnovi. Quando la stagione cambia, un responsabile può sapere quali condizioni sono scadute e decidere se rinnovarle con nuove date oppure lasciarle chiuse. L’anagrafica del gruppo può cambiare senza alterare ciò che è stato approvato nei documenti precedenti: separa la configurazione attuale dalla traccia storica della transazione.

## Fai emergere i conflitti anziché nasconderli nel prezzo

Due accordi nominativi possono risultare validi per lo stesso cliente, nella stessa valuta e nello stesso periodo, ma con importi diversi. Può succedere se un nuovo documento viene caricato prima di chiudere una versione precedente o se una promozione di progetto si sovrappone alle condizioni annuali. In assenza di una precedenza documentata fra le due regole, evita sia il prezzo più basso automatico sia il prezzo selezionato solo perché inserito per ultimo. Metti l’offerta in verifica, indica le due versioni e chiedi al responsabile di confermare quale vale per quel caso.

Definisci chi può approvare una deroga e su quali dati. Una deroga per sostituire una pietra mancante può riguardare solo un ordine; una modifica durevole riguarda l’accordo e richiede una versione distinta. Registra motivazione, perimetro, validità e chi ha confermato. Se imponi un controllo finanziario sul costo o su altre condizioni, mantienilo separato dalla decisione su quale listino è applicabile. Una condizione approvata definisce il prezzo da valutare per quella vendita, ma non dimostra che ogni ordine alle stesse condizioni sia redditizio, né risolve aspetti fiscali o giuridici.

Per un controllo a campione, prendi una riga accettata con 20 pietre il 25 novembre e prova a ricostruire i 3.500 EUR senza chiedere a chi l’ha negoziata. Dovresti trovare l’intestatario legale, la classe di zaffiri, il conteggio delle pietre idonee e la versione attiva della condizione. Ripeti con una data dopo la scadenza e verifica che un utente non riutilizzi l’ultimo prezzo solo perché compare nell’ordine precedente. Documenta sia perché hai selezionato un listino sia perché le alternative principali non erano applicabili. Il test è utile anche nei flussi gestiti con un foglio controllato, non solo nei sistemi che propongono un prezzo.

Ciò che esporti per il cliente è diverso da ciò che conservi per il controllo. Il documento esterno può mostrare pietre, quantità, prezzo e condizioni concordate, senza includere il costo interno o il listino riservato a trattative di terzi. Verifica cosa resta visibile negli allegati, nei campi nascosti dei fogli e negli eventuali collegamenti ai documenti. Usa per i test valori fittizi o anonimizzati. L’obiettivo non è spiegare a ogni compratore la gerarchia interna delle regole, ma poter dimostrare che il prezzo della sua offerta è quello confermato per i suoi dati.

Considera anche un ordine ridotto prima della conferma. Se Atelier A chiede 20 zaffiri in origine, ma in magazzino ce ne sono soltanto 18 della classe ammessa, il preventivo non può mantenere automaticamente le quantità o il prezzo della prima bozza. Nel caso illustrato, 18 pietre non soddisfano la soglia nominativa: occorre verificare se il gruppo si applica e preparare una versione nuova, a meno che la direzione approvi una deroga espressa. Se invece l’ordine è già stato accettato, non sostituire quelle condizioni con una ricalcolazione silenziosa. Ricostruisci cosa è stato concordato e fai verificare l’eventuale modifica prima di produrre un documento per il cliente. Lo stesso passaggio protegge il grossista quando è il compratore a ridurre la quantità.

## Valuta il flusso in Carat Logic con un caso ripetibile

La pagina di Carat Logic sulle [operazioni finanziarie](/it/features/invoicing-transactions) descrive preventivi che possono includere sconti e condizioni, oltre ai documenti di vendita. La pagina sull’[inventario diamanti](/it/features/diamond-inventory) menziona colonne configurabili e accessi per ruolo a informazioni sensibili, fra cui dati di costo. Non è una conferma che il sistema supporti nativamente tutte le regole nominative, la precedenza illustrata o l’applicazione automatica delle soglie. Prima di decidere come implementarle, identifica ciò che il tuo team verifica e ciò che il sistema restituisce come prova.

In una [demo di Carat Logic](/it/contact-us?tab=demo) prova le quattro righe di CP-048, aggiungi il secondo cliente e simula un ordine con una classe esclusa. Chiedi dove associare l’accordo, come conservare la versione del preventivo e quali campi sono visibili al destinatario. Se la selezione resta manuale, verifica se il responsabile può controllarla senza accedere a informazioni che non gli servono. Se il sistema propone un importo, chiedi come distinguere il prezzo proposto dal prezzo effettivamente approvato e cosa accade quando le condizioni sono incomplete o sovrapposte.

## Domande frequenti

### Che cos’è un listino prezzi personalizzato per cliente?

È una condizione commerciale assegnata a uno specifico soggetto giuridico, legata ad articoli o classi ammissibili. Per applicarla servono regole chiare su quantità, valuta, unità di misura e data.

### In che ordine si verificano accordo nominativo, gruppo e standard?

Nel caso illustrato si verifica prima il nominativo approvato e applicabile, poi il gruppo e infine lo standard. È un esempio di policy interna, non un ordine universale.

### Quanto pagano 12 zaffiri idonei nell’esempio CP-048?

Il gruppo applicabile prevede **185 EUR** a pietra. Il totale è **2.220 EUR**. L’accordo nominativo richiede almeno 20 pietre qualificanti.

### Qual è il totale con 20 zaffiri il 25 novembre?

Se cliente, unità, valuta e classe coincidono, vale l’accordo nominativo: **175 EUR** per 20 pietre, cioè **3.500 EUR** al netto delle imposte.

### Cosa succede il 1° dicembre?

Il prezzo nominativo dell’esempio è scaduto. Se il gruppo resta valido, 20 pietre vanno a **185 EUR** ciascuna, ossia **3.700 EUR**.

### Quale prezzo vale con otto pietre?

Nel caso CP-048 non si raggiunge né la soglia di gruppo né quella nominativa. Si applica lo standard di **200 EUR** a pietra per un totale di **1.600 EUR**.

### Posso cumulare due classi di gemme per raggiungere la quantità minima?

Solo se l’accordo le comprende espressamente e ne prevede il conteggio congiunto. Non usare il totale del carrello come quantità idonea senza verificare la composizione.

### Il prezzo nominativo si somma allo sconto di gruppo?

Non nell’esempio. Se una politica permette cumuli, deve indicare quali e in quale ordine si calcolano. Se il testo non è chiaro, sospendi il preventivo per verifica.

### Si può usare la stessa logica per i diamanti singoli?

Il controllo di identità e validità resta utile, ma per una pietra con caratteristiche specifiche può essere meglio approvare una quotazione per singolo identificativo anziché applicare un prezzo generico di categoria.

### Cosa controllo se emergono due accordi validi per la stessa riga?

Controlla le versioni, le date e l’eventuale precedenza approvata. Se i dati non risolvono il conflitto, chiedi conferma interna prima di inviare il prezzo.
