**In breve.** KSeF è il sistema nazionale polacco per le fatture elettroniche strutturate. Per un grossista di diamanti e gemme, la preparazione parte dall’identità delle parti e dalle righe di vendita: una pietra quotata a pezzo non va trattata come un lotto venduto a carato. Dopo l’invio, il numero assegnato da KSeF e la ricevuta ufficiale vanno collegati alla fattura interna senza confonderli con il movimento di magazzino, la registrazione contabile o l’incasso.

Un ordine arriva dal commerciale con una conferma per due diamanti e un lotto di zaffiri. Nel gestionale compaiono sia il numero delle pietre sia il loro peso. La preparazione della fattura procede finché l’amministrazione nota due incongruenze: il numero fiscale appartiene a una società diversa da quella indicata nell’ordine e il lotto ha un prezzo a carato ma una quantità espressa in pezzi. Sistemandole prima dell’invio si evita di affidare al controllo del formato problemi che il formato, da solo, non può riconoscere.

La guida è in italiano per chi opera con il mercato polacco. Parla di Krajowy System e-Faktur (KSeF), non delle regole dello SdI italiano. Non classifica una singola vendita ai fini IVA: il suo scopo è mostrare quali informazioni far verificare al referente fiscale e come trasferire il suo esito al lavoro quotidiano di vendite, magazzino e amministrazione.

## Capire quali fatture rientrano nel sistema polacco

Il [Ministero delle Finanze polacco](https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/zakres-obowiazkowego-ksef/) descrive due fasi di avvio dell’obbligo di emissione. La prima è partita il 1° febbraio 2026 per i contribuenti che nel 2024 hanno superato 200 milioni di PLN di vendite incluse le imposte. La seconda è partita il 1° aprile 2026 per gli altri contribuenti interessati, fermo restando il regime transitorio previsto fino a fine 2026 per alcuni soggetti fino alla soglia di 10.000 PLN lordi mensili. Per i destinatari tenuti a ricevere tramite KSeF, il Ministero indica il 1° febbraio 2026 come avvio dell’obbligo di ricezione: tipologie di adempimento diverse, non una sola data per ogni impresa.

La soglia transitoria non è una misura del fatturato totale: le [risposte ufficiali del Ministero](https://ksef.podatki.gov.pl/ksef-news/najczestsze-pytania/) specificano quali fatture concorrono al calcolo. La fattura con cui si supera il limite rientra già nell’obbligo, così come quelle successive nel perimetro; tornare sotto soglia in un altro mese non ripristina l’eccezione. A fine anno il controllo utile è aggiornare il percorso dal 1° gennaio, anziché copiare la regola di dicembre nell’anagrafica senza una nuova verifica.

La classificazione non si ricava dalla lingua della fattura, dalla valuta commerciale o dalla destinazione del pacco. Le fatture a consumatori non sono soggette all’obbligo di emissione tramite KSeF. Per un fornitore senza sede in Polonia, o per un’operazione in cui una stabile organizzazione polacca non interviene, possono applicarsi esclusioni; alcuni regimi particolari hanno condizioni proprie. Tieni distinti anche l’obbligo di emettere e il modo in cui un certo destinatario accede al documento. Per i clienti transfrontalieri, scrivi nel fascicolo quale entità vende, quale compra e chi conferma il trattamento prima che partano le istruzioni operative.

Mappa inizialmente tre o quattro operazioni ricorrenti: vendita nazionale a un grossista, vendita a un’impresa estera, vendita al consumatore dove pertinente, e acquisto da fornitore. Per ognuna indica il responsabile, la fonte usata, la decisione confermata e le eccezioni da riportare al consulente. Replicare una pratica già approvata è più semplice quando il team può vedere quali fatti la rendevano applicabile.

## Anagrafica e unità di vendita: i controlli prima di FA(3)

La [specifica ufficiale FA(3)](https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/struktura-logiczna-fa-3/) ha sostituito FA(2) dal 1° febbraio 2026. Definisce la struttura logica della fattura, non la correttezza commerciale dei dati che le vengono passati. Un XML formalmente valido può contenere un prezzo che appartiene a un altro lotto o un riferimento a un cliente omonimo. La responsabilità aziendale è rendere rilevabili questi errori prima della trasmissione.

Confronta la denominazione giuridica della parte, l’indirizzo di fatturazione e l’identificativo fiscale pertinente con i dati convalidati. Il NIP è l’identificativo fiscale polacco: non va inserito al posto di qualunque identificativo estero, né ricostruito da una vecchia rubrica. Se il cliente chiede una fattura a nome di un’altra società dopo la conferma dell’ordine, l’amministrazione deve autorizzare il cambio di entità e verificare nuovamente il percorso. Modificare l’indirizzo email del destinatario non risolve una discordanza nell’anagrafica fiscale.

Per le righe merce, assegna un riferimento interno stabile. Conserva il codice lotto o la matricola della pietra nell’ordine e nella scheda di magazzino; valuta come collegarlo alla fattura senza attribuire a questi codici un ruolo fiscale non richiesto. Una singola gemma può avere peso, conteggio e numero del referto. La base del prezzo è un quarto dato, deciso dall’accordo. Un campo «peso» ben popolato non dice se bisogna moltiplicare il prezzo per il peso o per il numero delle pietre.

| **Dato** | **Come verificarlo** | **Perché conta** |
|---|---|---|
| Entità cliente | Confronta ordine e anagrafica validata | Evita il riuso del NIP di un omonimo |
| Quantità e unità | Leggi insieme la base del prezzo concordata | Separa pezzi, carati e peso descrittivo |
| Righe autorizzate | Risali alla conferma di vendita | Tieni fuori la merce ancora in visione |
| Riferimento interno | Collega ordine, riga e codice di magazzino | Ricostruisci la vendita dopo l’invio |

Quando un prezzo è importato da un listino, ripeti il calcolo con l’unità al momento della revisione. Controlla anche arrotondamenti, valuta e importi con chi li approva: per una differenza di centesimi dovuta a un arrotondamento salvato a monte, cambiare manualmente il totale senza correggere la riga può spostare la discrepanza nella prossima fattura. Se rimane un problema fiscale o di conversione, ferma l’invio e assegna una verifica invece di indovinare il trattamento.

Prima di includere referti, fotografie o dettagli commerciali, chiediti quale documento deve contenere cosa. Le FAQ ufficiali distinguono l’allegato strutturato, integrato nell’XML nei casi previsti, da un PDF o un JPG indipendente. Una scheda gemmologica o un accordo di consegna in visione non va fatto passare per un allegato KSeF ordinario: il fascicolo operativo può mantenere separata quella documentazione e collegarla con il proprio riferimento.

## Una simulazione di vendita: KSEF-064

Considera un ordine fittizio con una riga per due diamanti venduti a 2.000 PLN per pezzo e una per un lotto di zaffiri venduto a 500 PLN per carato. I diamanti pesano in tutto 1,80 ct. Il lotto comprende sei gemme con peso confermato di 4,20 ct. I numeri servono per provare il processo, non rappresentano prezzi di mercato o un trattamento IVA. L’amministrazione dispone di due righe approvate, non di otto pietre da trasformare automaticamente in otto righe di vendita.

Per i diamanti la quantità commerciale è 2: l’imponibile illustrativo prima di ogni altra componente è 4.000 PLN. Gli 1,80 ct restano il peso descrittivo. Per gli zaffiri la quantità commerciale è 4,20 ct: al prezzo concordato la riga vale 2.100 PLN. I sei pezzi restano un conteggio utile alla preparazione della spedizione. Invertire le unità darebbe 3.600 PLN per la prima riga e 3.000 PLN per la seconda: due errori che una revisione basata sul solo totale potrebbe non riuscire a isolare. Confronta quindi ciascuna riga approvata, non soltanto la somma.

La bozza viene bloccata perché l’ordine menziona un NIP mancante o inesatto. La persona incaricata conferma l’entità effettiva e corregge l’anagrafica con la verifica documentata; le condizioni di vendita restano quelle autorizzate. Il revisore controlla che non sia partito alcun invio durante la correzione. Solo allora il responsabile autorizzato può trasmettere. Per simulare il caso, usa identificativi di prova e un ambiente appropriato, senza copiare dati fiscali di un cliente reale.

Dopo l’invio la schermata non mostra un esito certo. Invece di emettere una fattura parallela per sbloccare il commerciale, l’operatore cerca la trasmissione esistente e il relativo riferimento disponibile. Conferma lo stato nel sistema o tramite il canale di assistenza previsto. Se compare la ricevuta ufficiale, collega il numero KSeF alla fattura originaria. Se l’esito è un rifiuto, prende in carico il motivo e segue il flusso autorizzato per correggerlo. Se non può accertare né l’uno né l’altro, assegna il caso a un responsabile: un risultato sconosciuto non va trasformato in un rifiuto presunto.

Una volta risolta l’eccezione, magazzino conferma separatamente cosa è uscito, amministrazione registra la fattura e tesoreria riconcilia l’incasso quando il pagamento arriva. Il cliente può aver ricevuto il documento senza aver ancora ricevuto le gemme. Allo stesso modo un movimento di stock già completato non prova che l’invio fiscale sia andato a buon fine. Per chiudere il collaudo, chiedi a un collega non coinvolto di ricostruire tutta la vicenda dai riferimenti disponibili.

## Ricevuta UPO, anomalie e fatture di acquisto

Il numero di fattura assegnato dall’impresa, il riferimento della trasmissione e il numero KSeF non sono intercambiabili. Secondo le FAQ ufficiali, il numero dato da KSeF è restituito nell’attestazione ufficiale di ricezione, Urzędowe Poświadczenie Odbioru (UPO): non è un campo dedicato al numero della nuova fattura nell’XML FA(3) originario. Mantieni questi riferimenti collegati al documento interno in modo che chi gestisce un ritardo non debba cercare l’UPO partendo da una copia scambiata via email.

Assegna ai messaggi in sospeso un proprietario e un’ora di verifica. Un problema della rete locale non equivale a un avviso ufficiale di indisponibilità del sistema. La [guida ufficiale ai modi particolari di emissione](https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/tryby-szczegolne-wystawiania-faktur/) distingue il flusso online, offline24, indisponibilità per manutenzione, modalità di emergenza e guasto totale. Non usare un solo termine di invio o una stessa regola QR per tutti i casi. Verifica le istruzioni correnti, il momento di decorrenza applicabile, l’eventuale consegna al destinatario e ciò che il software supporta prima di approvare la procedura di continuità. Stabilisci anche chi fa il controllo al ritorno in servizio per non lasciare fatture in una coda locale.

Un documento già emesso non si corregge sovrascrivendo la copia interna e lasciando immutati i dati ufficiali. Il Ministero indica il percorso della fattura correttiva per gli errori in una fattura già emessa. Collegala all’originale e conserva il motivo della correzione. Distingui il caso da una bozza mai inviata o da un documento respinto: la procedura dipende dall’esito effettivo e va confermata dall’amministrazione.

Sulla fattura passiva, controlla chi è il fornitore, quali quantità e unità sono fatturate e quale documento interno dimostra l’acquisto. Per esempio, tre gemme arrivate in conto visione non dimostrano che il grossista le abbia acquistate tutte. Se il fornitore fattura il lotto completo ma l’azienda ne ha accettato solo una parte, mantieni la fattura ricevuta, risali al relativo accordo e apri una verifica prima della registrazione. Né il numero KSeF né la ricezione tecnica sciolgono il disaccordo.

## Cosa collaudare con il gestionale e l’amministrazione

L’[integrazione KSeF di Carat Logic](/it/integrations/ksef) è descritta per l’emissione e la ricezione di fatture strutturate attraverso il sistema polacco e per la gestione dello scambio nel flusso di fatturazione. Questa funzione non stabilisce se una vendita sia soggetta all’obbligo, non autorizza un’aliquota e non implica che tutte le modalità particolari, i passaggi contabili o la riconciliazione bancaria siano automatizzati. Chiedi di vedere i passaggi effettivamente disponibili per il caso aziendale.

Prima dell’avvio, assegna ruoli distinti: il commerciale conferma che cosa è venduto, magazzino verifica peso e pezzi, amministrazione riesamina anagrafica e importi, e chi è abilitato invia nel contesto dell’entità corretta. Il sostituto di ciascun responsabile deve sapere come trovare le ricevute e dove lasciare traccia di un intervento. Fai una prova con una vendita corretta, una bozza bloccata, un esito ignoto e almeno una fattura passiva non corrispondente. Segna esito atteso, risultato osservato e decisione: un passaggio non dimostrato rimane da verificare.

Scegli un criterio semplice per il controllo a fine giornata: ogni fattura prevista è ancora in bozza con un motivo, trasmessa con esito noto, oppure presa in carico da una persona con una prossima verifica. Per l’esito positivo, controlla che il collegamento permetta di ritrovare la relativa ricevuta; per un rifiuto, controlla che sia chiaro chi può intervenire. Nelle prime settimane osserva quali casi raggiungono più spesso la coda delle eccezioni. Due buyer con lo stesso nome commerciale suggeriscono un intervento sull’anagrafica; un errore ripetuto su prezzi a carato indica invece un problema di trasferimento delle unità. Trattarli come lo stesso errore riduce la possibilità di prevenirli.

Per vedere il processo sulle tue righe di vendita e acquisto, [richiedi una demo di Carat Logic](/it/contact-us?tab=demo). Porta un caso anonimizzato con una pietra a pezzo, un lotto a carato e un esito in sospeso: sono più utili di una fattura perfetta preparata apposta per la dimostrazione.

## Domande frequenti

### Che cos’è KSeF?

È il sistema nazionale polacco per emettere, trasmettere, ricevere e conservare fatture strutturate. Non è il nome di un formato PDF, di un gestionale o del sistema italiano SdI.

### Le date di emissione e ricezione coincidono?

Non in tutti i casi. La Polonia ha introdotto l’obbligo di emissione in fasi, mentre il Ministero indica una data di avvio distinta per la ricezione obbligatoria. Verifica il perimetro applicabile alla tua impresa.

### Ogni cliente estero va escluso da KSeF?

No. La sede e l’eventuale partecipazione di una stabile organizzazione, il tipo di operazione e il percorso di consegna vanno esaminati per il caso concreto. La nazionalità del cliente da sola non basta.

### Il limite temporaneo di 10.000 PLN coincide con tutte le vendite?

No. Conta la categoria di fatture indicata nelle istruzioni ufficiali e non il fatturato complessivo. Nell’ambito dell’eccezione, la fattura che supera il limite cambia il percorso di emissione già per quella vendita.

### Un PDF per email è una fattura strutturata FA(3)?

No. Una rappresentazione leggibile può essere utile, ma non sostituisce il documento strutturato nei casi per cui è richiesto. Segui le regole di consegna previste per il destinatario.

### Come tratto una pietra con un prezzo per pezzo e un peso in carati?

Usa il conteggio venduto come quantità per il calcolo a pezzo. Mantieni il peso come dato descrittivo e non usarlo come moltiplicatore, a meno che l’accordo di vendita sia effettivamente a carato.

### Dove trovo il numero KSeF della fattura emessa?

Nell’UPO restituito dal sistema. Collega il numero alla fattura interna e non aspettarti che compaia in un campo dedicato del file XML originario.

### Che cosa faccio se l’esito dell’invio è sconosciuto?

Cerca prima la trasmissione esistente e la ricevuta o lo stato disponibile. Se non puoi accertare l’esito, segui la procedura di assistenza e non inviare per tentativi un secondo documento.

### Posso riscrivere una fattura già emessa?

Non modificando l’originale in KSeF. Verifica la procedura per la fattura correttiva e collega il documento al caso originario. Non confondere una rettifica con la correzione di una bozza.

### La ricezione in KSeF prova che il cliente ha pagato?

No. L’esito tecnico riguarda il documento. Incasso, accettazione commerciale, consegna e registrazione contabile richiedono controlli indipendenti.
