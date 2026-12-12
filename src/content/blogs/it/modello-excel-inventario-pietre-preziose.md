## In sintesi

Imposta una riga per unità commerciale: una pietra sciolta, un lotto oppure una coppia venduta insieme. Registra separatamente il numero di pezzi, il peso totale in carati, il proprietario, il luogo di custodia e la disponibilità. Non sommare una riga d’origine chiusa alle righe che la sostituiscono. Il modello qui sotto si può copiare in Excel: il suo caso di prova contiene 8 pezzi per 9,80 ct sulle righe attive, ma soltanto 5 pezzi per 6,50 ct disponibili da offrire. Se le due cifre coincidono nel tuo foglio, controlla le regole prima di inserire il magazzino reale.

## Cosa deve dirti il foglio mentre un cliente aspetta

Un cliente vuole una coppia di zaffiri e un addetto vede due pietre nella cassaforte. Basta per fare un’offerta? No: la coppia potrebbe appartenere a un fornitore che l’ha consegnata soltanto per esame. Nello stesso momento, una pietra di tua proprietà potrebbe trovarsi presso un cliente in visione. Fa parte del tuo inventario di proprietà, ma non è fisicamente in sede. Una colonna generica «in magazzino» non risolve nessuno dei due casi quando in reparto si attribuiscono significati diversi alla parola.

Organizza il foglio per rispondere a tre domande distinte senza telefonare a chi ha compilato l’ultima riga: quante pietre abbiamo in proprietà, quante possiamo contare qui e quante possiamo proporre oggi? Segna anche il momento a cui si riferisce la risposta. Un elenco estratto prima della consegna al corriere può essere corretto come fotografia di ieri e sbagliato come risposta al cliente di oggi. La data di aggiornamento va letta insieme alla disponibilità, non come sostituto di essa.

Un’unità commerciale è ciò che il team può identificare e seguire con un solo codice. Se una coppia si offre solo insieme, usa un ID, due pezzi e un peso totale. Se occorrono misure, foto o rapporti per ciascun membro, collegali all’ID della coppia senza contarli di nuovo. Se decidi di separarla, chiudi la riga della coppia e attiva le schede individuali con un movimento tracciabile. Il criterio è lo stesso per i lotti, anche quando le borse hanno etichette simili.

## Modello da copiare: imposta quattro fogli

Usa un foglio «Inventario» per lo stato corrente, «Movimenti» per lo storico di carichi, scarichi, trasferimenti e rientri, «Elenchi» per i valori ammessi e «Riepilogo» per i totali e le anomalie. Se una riga ha più rapporti o più foto, aggiungi un foglio «Documenti» con una riga per allegato: non duplicare l’unità nell’inventario per ottenere spazio per il secondo PDF. Definisci chi può accettare una scheda e chi può rilasciarla per la vendita, anche quando all’inizio queste funzioni appartengono alla stessa persona.

Copia i blocchi qui sotto. Le colonne aggiuntive possono stare a destra dello stesso foglio; l’ID ripetuto nei blocchi è la chiave per abbinarli, non una seconda colonna da conservare nel foglio unico. Se li incolli in fogli distinti, unisci i dati per ID e non per posizione di riga: un ordinamento può cambiare la posizione senza cambiare la pietra. Imposta ID e riferimenti come testo prima di incollare. In Excel italiano, verifica che «6,50» venga acquisito come numero e applica l’unità «ct» nell’intestazione, non dentro la cella.

### Blocco A: identificazione

| **ID** | **ID padre** | **Tipo di unità** | **Pietra** |
|---|---|---|---|
| P-120 |  | Lotto d’origine | Zaffiro |
| P-121 | P-120 | Lotto residuo | Zaffiro |
| S-122 | P-120 | Pietra singola | Zaffiro |
| PAIR-123 |  | Coppia indivisibile | Zaffiro |

Il codice interno identifica la scheda, non il rapporto di laboratorio. Evita di incorporare nell’ID il prezzo, la sede o un attributo commerciale che può cambiare. Conserva eventualmente il codice del fornitore come riferimento separato, senza usarlo per sostituire il tuo. Il padre serve a risalire al lotto di provenienza. Un padre chiuso è normale dopo una divisione; un padre inesistente è invece un errore da correggere prima di rilasciare la scheda figlia.

### Blocco B: quantità e stato della riga

| **ID** | **Pezzi** | **Peso totale (ct)** | **Stato riga** |
|---|---|---|---|
| P-120 | 6 | 7,80 | Chiusa |
| P-121 | 5 | 6,50 | Attiva |
| S-122 | 1 | 1,30 | Attiva |
| PAIR-123 | 2 | 2,00 | Attiva |

Il peso di una coppia è il totale delle due pietre, non il peso della pietra più grande; aggiungi i pesi individuali quando sono disponibili e rilevanti. Per un lotto, non presentare la media per pezzo come misura individuale. In ricezione, segnala eventuali differenze tra peso dichiarato, peso rilevato e peso riportato sul documento. Non lasciare che il foglio ne scelga uno in automatico senza dire quale dato viene pubblicato e con quale evidenza.

### Blocco C: proprietà, custodia e possibilità di offerta

| **ID** | **Proprietario** | **Custodia attuale** | **Esito commerciale** |
|---|---|---|---|
| P-120 | Noi | Riga storica | Esclusa |
| P-121 | Noi | Cassaforte in sede | Offribile |
| S-122 | Noi | Presso cliente | Non offribile |
| PAIR-123 | Fornitore | Cassaforte in sede | Sola visione |

Nel registro completo è utile separare il luogo fisico dalla persona o azienda che ha materialmente in carico il bene. Usa un campo «In sede» con valori espliciti oppure un elenco di codici ubicazione con una corrispondenza univoca. La formula del riepilogo non dovrebbe cercare parole come «sede» nel testo libero: anche «fuori sede» contiene quella sequenza. Indica nel foglio istruzioni quali sedi rientrano nel riepilogo, soprattutto nei giorni in cui le pietre sono distribuite tra ufficio, fiera e laboratorio.

### Blocco D: movimenti in visione

| **ID** | **Direzione** | **Riferimento esemplificativo** | **Scadenza esemplificativa** |
|---|---|---|---|
| P-120 | Nessuna |  |  |
| P-121 | Nessuna |  |  |
| S-122 | Uscita | V-0122 | 2026-12-04 |
| PAIR-123 | Entrata | V-0123 | 2026-12-07 |

Aggiungi controparte, data di presa in carico, condizioni concordate e riferimento al documento. Per S-122 la consegna in visione non trasferisce la proprietà nell’esempio. Per PAIR-123 la ricezione non è un acquisto e le condizioni non consentono di offrirla. Non attribuire queste regole a tutte le consegne: «conto visione», «conto vendita» e gli altri accordi non conferiscono gli stessi diritti in ogni caso. Registra il tipo effettivo di rapporto e l’autorizzazione che si applica all’unità.

### Blocco E: dichiarazioni e prove

| **Campo** | **Esempio di compilazione** | **Controllo** |
|---|---|---|
| Trattamento dichiarato | In attesa di riscontro per PAIR-123 | Non trasformare l’attesa in «non trattato» |
| Fonte sul trattamento | Dichiarazione scritta o rapporto, con riferimento | Distingui chi dichiara da chi esamina |
| Origine dichiarata | Non indicata, oppure dicitura esatta | Conserva la fonte e la portata dell’affermazione |
| Laboratorio e numero rapporto | Emittente e riferimento in celle distinte | Mantieni eventuali zeri iniziali |
| Costo, prezzo e valuta | Costo totale di acquisto, prezzo richiesto e valuta nelle rispettive colonne | Nessuna somma diretta tra valute diverse |

Per specie, varietà, colore, taglio, dimensioni e foto, crea campi distinti se li usi per filtrare o preparare schede cliente. Puoi iniziare con meno colonne, ma non riunire in una cella ciò che il team dovrà confrontare. Per esempio, «8 × 6 mm circa» in una nota può bastare per la prima telefonata, ma un filtro per larghezza funziona meglio con una colonna numerica in millimetri. Tieni separati i valori commerciali e le evidenze gemmologiche: un prezzo rivisto alla fiera non modifica un rapporto.

Le raccomandazioni di settore di [CIBJO](https://cibjo.org/dos-donts-guide/) aiutano a impostare descrizioni e comunicazione dei trattamenti. Una dichiarazione scritta del fornitore e un’opinione di laboratorio restano fonti distinte. Se un rapporto non indica l’origine geografica, non riempire la cella con una deduzione dal colore. Se un laboratorio formula un’opinione di origine, questa non dimostra da sola la catena di fornitura. La scheda deve aiutare a comunicare con esattezza quello che è documentato, non trasformare campi vuoti in affermazioni.

## Verifica il foglio con quattro totali

Nel riepilogo, scrivi una formula per i pezzi e una per i carati applicando ogni volta lo stesso filtro. In Excel si può usare SOMMA.PIÙ.SE con i campi della tabella, oppure verificare in una tabella pivot che i filtri corrispondano alle regole sotto. Per esempio, con una tabella «Inventario» e i nomi del blocco B, =SOMMA.PIÙ.SE(Inventario\[Pezzi\];Inventario\[Stato riga\];"Attiva") somma i pezzi attivi. Per ottenere i carati sostituisci la prima colonna con «Peso totale (ct)». Adatta nomi e separatori all’installazione e ripeti il test dopo aver modificato le intestazioni.

| **Vista** | **Pezzi** | **Peso (ct)** | **Righe incluse** |
|---|---|---|---|
| Attive | 8 | 9,80 | P-121, S-122, PAIR-123 |
| Di proprietà | 6 | 7,80 | P-121, S-122 |
| Fisicamente in sede | 7 | 8,50 | P-121, PAIR-123 |
| Disponibili da offrire | 5 | 6,50 | P-121 |

Tutte le viste partono da «Attiva». La vista di proprietà aggiunge «Noi»; quella in sede si basa sulla custodia; quella dell’offerta richiede una riga esplicitamente autorizzata. Nel tuo processo una pietra fuori sede potrebbe essere offribile a condizioni definite oppure una pietra di terzi potrebbe essere proposta in base al contratto. Non fissare una regola universale nel foglio: scrivi le condizioni del tuo caso e verifica che la formula rappresenti quelle condizioni. Nel facsimile qui sopra, solo il lotto residuo soddisfa le condizioni commerciali dichiarate.

Se la somma mostra 14 pezzi per 17,60 ct, hai contato anche P-120. La riga chiusa deve rimanere consultabile perché spiega l’origine di P-121 e S-122. Eliminarla correggerebbe una somma, ma toglierebbe la traccia della divisione. È più sicuro correggere il filtro, inserire il motivo della chiusura sul movimento e controllare che nessuna altra vista importi la riga storica come disponibilità.

### Prova di rientro: la custodia cambia prima dell’offerta

Fai rientrare S-122 nella copia di prova. Conserva lo stesso ID, aggiungi il movimento di rientro e aggiorna il luogo di custodia. Imposta la disponibilità «In verifica» finché l’addetto non conferma che la busta e la pietra corrispondono e che la condizione consente di rimetterla in offerta. In questa fase le righe attive restano 8 pezzi per 9,80 ct e quelle di proprietà 6 per 7,80 ct. Il totale in sede passa a 8 pezzi per 9,80 ct; il totale offribile rimane 5 pezzi per 6,50 ct. Dopo il rilascio della pietra, l’offribile passa a 6 pezzi per 7,80 ct, sempre senza aggiungere una nuova riga di inventario.

Verifica anche il percorso inverso. Una riserva accettata su P-121 non dovrebbe sparire quando qualcuno aggiorna il prezzo della riga. Cambia soltanto il campo che descrive l’evento, annotando chi lo ha registrato e quando. Se due operatori possono confermare una riserva da copie indipendenti, la formula sarà corretta in entrambe e l’offerta potrà comunque essere doppia. Definisci un punto unico di rilascio e un esito chiaro per la seconda richiesta.

## Come mantenere affidabile il modello

### Controlla ogni importazione prima della messa in vendita

Incolla l’elenco del fornitore in un’area temporanea, conservando il file ricevuto. Controlla riferimenti ripetuti, zeri iniziali, quantità non intere, pesi convertiti in testo, ID padre senza corrispondenza e righe in visione senza controparte o scadenza documentata. Cerca separatamente una riga d’origine rimasta attiva insieme alle figlie. Usa un elenco a discesa per proporre termini coerenti, non per dichiarare pulite le righe incollate. La [guida Microsoft alla convalida dei dati](https://support.microsoft.com/en-us/excel/more-on-data-validation) spiega perché la digitazione e la copia non vanno trattate come lo stesso controllo.

Definisci che cosa blocca un’offerta e chi può risolvere l’anomalia. Una foto mancante potrebbe impedire una proposta a distanza ma non una visione in ufficio; una restrizione sulla consegna o un’affermazione non supportata richiede invece una decisione prima di pubblicare la scheda. Scrivi il motivo del blocco in un campo visibile a chi prepara l’offerta. «In verifica» dice che non si deve procedere, ma da solo non dice quale documento o autorizzazione manca.

### Tieni i valori commerciali nella loro categoria

Indica se un importo riguarda l’unità intera, una pietra o un carato. Registra separatamente un valore concordato per il conto visione, un costo di proprietà e il prezzo richiesto. Sono importi che rispondono a domande diverse. Se un fornitore assegna un valore al paio soltanto per la consegna in visione, quell’importo non entra per questo nel totale del costo di magazzino di proprietà. Per confrontare EUR e USD, conserva gli importi originali e rendi espliciti valuta di rendicontazione, data e tasso di conversione.

### Prepara una copia cliente con i soli campi approvati

La vista cliente può includere identificativo commerciale, descrizione, peso, misure, prezzo autorizzato e informazioni supportate su trattamento o rapporto. Non inviare il foglio master con colonne nascoste: restano nel file. Genera una nuova copia che contenga solo i campi approvati e riaprila prima di condividerla. Cerca costi, nomi dei fornitori, riferimenti di consegna, note e collegamenti interni. Una disclosure necessaria per descrivere correttamente la pietra deve invece sopravvivere alla selezione; omettere i campi interni non significa omettere le informazioni rilevanti per chi compra.

Fissa un controllo proporzionato al ritmo di lavoro. Alla chiusura della giornata, confronta i movimenti aperti con le schede modificate e assegna ogni eccezione a una persona. A fine settimana, scegli qualche busta: parti dal codice scritto sull’etichetta, trova la riga e confronta custodia e documenti senza fidarti soltanto del colore della cella. Se il foglio richiede sempre la stessa correzione, intervieni sul campo o sulla regola che la provoca prima di aggiungere altre colonne.

## Quando il modello non basta più

Il foglio resta utile se il team riesce a tenere allineati spedizioni, rientri, documenti e disponibilità. Se il commerciale deve chiedere conferma a ogni filiale prima di proporre una pietra, valuta se serve un inventario condiviso in cui collegare i dati alla stessa unità. [Carat Logic](/it/features/gem-inventory) documenta la gestione di pietre individuali, lotti, coppie e set. La sua [pagina sulle operazioni finanziarie](/it/features/invoicing-transactions) descrive i flussi di conto visione in entrata e in uscita. Le colonne di questo articolo sono un facsimile operativo, non una specifica di importazione del prodotto. Per una [demo di Carat Logic](/it/contact-us?tab=demo), porta un esempio anonimizzato con un lotto diviso, una consegna aperta e un rientro in verifica. Chiedi di vedere come ciascuno compare prima e dopo il movimento.

## Domande frequenti

### Qual è la riga minima per una pietra sciolta?

Servono un ID interno, la descrizione, un pezzo, il peso in carati, il proprietario, la custodia, lo stato della riga e l’esito commerciale. Aggiungi l’evidenza disponibile prima di usare i dati in una proposta.

### Per una coppia uso una riga o due?

Usa una riga da due pezzi se la coppia è un’unità indivisibile. Conserva pesi o rapporti individuali in record collegati. Conta soltanto l’unità principale nella vista operativa, oppure soltanto i componenti attivi se l’unità principale viene chiusa.

### Come registro un lotto diviso?

Chiudi la riga padre, mantieni quantità e peso storici, attiva le righe risultanti e collega ciascuna al padre. Documenta il movimento e verifica le quadrature; eventuali differenze di peso non vanno annullate in silenzio.

### Una pietra in conto visione è di proprietà di chi la custodisce?

Non necessariamente. Registra separatamente il titolare e la custodia effettiva secondo l’accordo. Il riepilogo in sede può comprendere beni di terzi che non fanno parte del tuo inventario di proprietà.

### Posso usare il numero del rapporto come ID di magazzino?

No, meglio un ID interno stabile. Una pietra può non avere un rapporto o averne più di uno nel tempo. Registra a parte emittente, riferimento e associazione documentata alla pietra.

### Come indico il trattamento se non è noto?

Usa uno stato esplicito come «non indicato» o «in attesa di riscontro» secondo il caso. Non equipararlo a un riscontro documentato che esclude le indicazioni di uno specifico trattamento.

### Cosa succede al rientro di una pietra?

Aggiorna la custodia sulla stessa scheda e registra il rientro. Se serve un controllo di identità o di condizione, mantieni la pietra non offribile fino al rilascio.

### Devo includere costi e nominativi nella copia cliente?

No. Usa una copia separata che esporti soltanto i campi approvati. Il foglio interno mantiene il costo, i dati del fornitore e i dettagli del movimento; la copia conserva le informazioni necessarie per descrivere correttamente la pietra.

### Come evito di mescolare carati e numero di pezzi?

Usa due colonne numeriche e due aggregazioni distinte. Scrivi «ct» nell’intestazione del peso; non moltiplicare per il numero di pezzi un campo che rappresenta già il peso totale dell’unità.

### Posso adattare il modello a più sedi?

Sì. Aggiungi codici per ogni ubicazione e definisci cosa comprende ciascun riepilogo. Verifica un trasferimento campione: la pietra deve uscire da una vista di sede ed entrare nell’altra senza cambiare i totali complessivi se resta nell’inventario attivo.

### Quale test faccio prima di usare dati reali?

Riproduci i quattro record fittizi e confronta i quattro totali. Poi simula il rientro di S-122 e verifica che aumenti la giacenza fisica prima della disponibilità. Prova infine un errore intenzionale, come P-120 riattivata, per controllare che emerga l’anomalia.
