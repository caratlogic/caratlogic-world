## In sintesi

Assegna i permessi in base alle operazioni necessarie, ai dati che devono essere visibili e alle sedi pertinenti al lavoro. Chi vende consulta disponibilità e caratteristiche, ma non deve necessariamente vedere costi o condizioni dei fornitori. Chi prepara un trasferimento non dovrebbe poter approvare autonomamente una radiazione della stessa pietra. Separa ricezione fisica, autorizzazioni e amministrazione degli utenti. Verifica il risultato con account di prova autorizzati e dati fittizi: non basta sapere quali caselle sono selezionate, se il documento esportato mostra informazioni che il destinatario non deve ricevere.

## Parti dai compiti, non dai titoli

In un’azienda di diamanti alcune persone hanno bisogno di conoscere cosa può essere offerto subito, mentre altre devono sapere dove si trova una pietra o perché il valore in magazzino è cambiato. La parola «accesso» da sola non descrive nessuna di queste esigenze. Un commerciale può consultare una scheda senza poter cambiare il dato sulla disponibilità. Un operatore può preparare un trasferimento senza confermarne l’arrivo. Chi verifica il costo può leggere il documento del fornitore senza poter assegnare permessi ad altri utenti. Mettere questi compiti nello stesso ruolo soltanto perché compaiono nella stessa schermata allarga l’accesso oltre il necessario.

Il [glossario del NIST sul privilegio minimo](https://csrc.nist.gov/glossary/term/least_privilege) descrive il principio di limitare le autorizzazioni a quelle richieste per un compito. La [pubblicazione NIST SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) tratta anche separazione dei compiti e privilegio minimo come principi di controllo, rispettivamente AC-5 e AC-6. Qui servono da orientamento organizzativo: non implicano che un’azienda debba adottare l’intero quadro, che un prodotto sia certificato o che un singolo controllo garantisca la conformità.

Prima di configurare l’applicazione, descrivi il lavoro reale di ogni ruolo in frasi brevi. «Il responsabile di sede controlla le movimentazioni che riguardano la sua sede» è più utile di «ha accesso al magazzino», ma resta da stabilire se il controllo comprende sola lettura, approvazione, verifica dei documenti o esportazione. Chiedi anche quali attività non deve svolgere. Se il ruolo richiede la lettura di alcune caratteristiche e non quella dei costi, l’esame deve tenere distinte le due capacità. Un prezzo per il cliente, un costo di acquisto e una condizione riservata al fornitore sono dati diversi anche quando si riferiscono alla stessa pietra.

## Definisci cinque decisioni separate

Per ogni ruolo, chiarisci **che cosa può vedere**, **che cosa può modificare**, **che cosa può avviare o approvare**, **che cosa può esportare** e **se può gestire gli account**. Nella consultazione indica il perimetro dei dati, per esempio sede pertinente e caratteristiche necessarie. Nella modifica indica il tipo di campo o stato ammesso. Un accesso agli appunti interni non implica l’autorizzazione a sovrascrivere un peso o a correggere la disponibilità. Un permesso di esportazione deve riguardare un contenuto e una finalità, non soltanto il pulsante che avvia il download.

La modifica di una descrizione commerciale e la rimozione di una pietra dal conteggio non hanno lo stesso impatto. Per una correzione ordinaria, può bastare una procedura di verifica commisurata al dato. Per una rettifica quantitativa o una radiazione, indica chi raccoglie le evidenze, chi valuta la richiesta e chi autorizza l’esito. L’operatore che rileva l’anomalia dovrebbe poterla segnalare anche senza avere il potere di chiuderla. In questo modo un controllo non ostacola il lavoro e non trasforma la persona più vicina al problema nell’unica a poterlo risolvere.

Considera anche il perimetro per sede. All’addetto di una cassaforte possono servire le pietre assegnate alla sua sede, al ricevente quelle in arrivo, e al responsabile dell’inventario un confronto fra le sedi. Le esigenze non sono identiche. Prima di promettere una restrizione tecnica puntuale, verifica che lo strumento sappia applicarla ai dati e alle azioni effettive. Se non può farlo, definisci un flusso alternativo autorizzato con un responsabile che svolga l’azione senza estendere indiscriminatamente il ruolo di chi l’ha richiesta.

## ACL-049: una pietra in transito fra due sedi

Supponiamo che il diamante sciolto **D-049** debba passare dalla sede A alla sede B. Nell’esempio fittizio ACL-049, il commerciale consulta disponibilità e specifiche. Per rispondere a un acquirente usa un’esportazione già approvata che non contiene né costo né condizioni dei fornitori. L’operatore della cassaforte A può predisporre il trasferimento nel perimetro assegnato, ma non può autorizzare da sé una rimozione definitiva o una radiazione. Nella sede B una persona designata registra il ricevimento fisico. La spedizione non vale come prova che la pietra sia già arrivata.

| **Ruolo** | **Azione prevista su D-049** | **Limite da verificare** |
|---|---|---|
| Commerciale | Consulta specifiche e disponibilità; usa l’esportazione approvata per il cliente | Non espone costi o condizioni dei fornitori |
| Operatore di cassaforte A | Predispone il trasferimento dalla sede assegnata | Non autorizza una propria rimozione o radiazione |
| Ricevente della sede B | Registra il ricevimento fisico verificato | Non conferma una ricezione prima dell’arrivo |
| Responsabile autorizzato | Verifica e approva in modo indipendente una rettifica o radiazione | Non approva per abitudine senza evidenze |
| Finanza | Legge costi e documenti del fornitore per riconciliare i dati | La lettura non equivale a facoltà di movimentazione |
| Amministratore | Abilita, modifica e revoca account secondo richiesta approvata | Non autoapprova operazioni commerciali per impostazione organizzativa |

Se manca la conferma richiesta, il trasferimento resta pendente nella procedura illustrata: la pietra non va presentata come già disponibile nella sede di destinazione. Se l’arrivo non corrisponde alla spedizione, la sede B documenta la discrepanza. Il responsabile autorizzato esamina la scheda della pietra, l’evento di spedizione e la verifica fisica prima di decidere se e come correggere il record. Finanza vede il costo e i documenti necessari alla riconciliazione, ma la riconciliazione non sostituisce né la conferma fisica né l’autorizzazione della rettifica. Il modello è una scelta organizzativa, non la descrizione di un automatismo di prodotto.

Nelle realtà più piccole una persona può coprire funzioni diverse. Non condividere un account per simulare che due operatori abbiano agito. Assegna account nominativi e individua un secondo revisore idoneo, ad esempio il titolare incaricato, per una verifica documentata indipendente; affianca un riesame periodico delle operazioni ad alto impatto. Quando la soluzione tecnica non impone il secondo passaggio, distingui il limite dello strumento dalla regola interna. Una deroga urgente deve avere motivo, perimetro, scadenza e responsabile, non diventare un ruolo più ampio mantenuto senza motivo nei mesi successivi.

## Controlla ciò che esce dal magazzino digitale

L’esportazione per l’acquirente merita un controllo distinto dalla schermata. Seleziona prima le informazioni necessarie: identificativo destinato al cliente, caratteristiche autorizzate, disponibilità e prezzo applicabile secondo la procedura commerciale. Non includere il costo interno, le condizioni del fornitore o le note non destinate all’esterno. Apri il file generato con dati fittizi prima di autorizzarne l’uso e controlla il contenuto effettivo, comprese eventuali schede aggiuntive e colonne non destinate alla condivisione. Nascondere una colonna in un foglio non equivale a toglierla dal documento.

Per chi lavora con più formati, prova in modo autorizzato il modello utilizzato davvero: file tabellare, prospetto per il commerciale o documento inviato al cliente. Verifica le stesse categorie di dati anche nelle viste e nei rapporti ordinari assegnati al ruolo. Se una consultazione legittima richiede un dato riservato, non trasformare per questo la versione destinata al compratore in una copia del rapporto interno. Fissa due destinazioni e due contenuti diversi. Il controllo riguarda anche i documenti già ottenuti: una revoca dell’account non richiama un file già trasmesso, quindi gestisci copie e destinatari secondo le regole aziendali.

## Prova i ruoli con dati di esempio

Concorda con il referente dell’inventario e l’amministratore un elenco di azioni consentite e non consentite prima della prova. Usa account di test autorizzati, due sedi simulate e la pietra fittizia D-049. Non usare credenziali di colleghi né registrazioni reali. Per il commerciale, conferma che le caratteristiche pertinenti compaiano e che il file per clienti ometta i dati riservati. Per il magazzino, conferma che l’operatore A possa predisporre il trasferimento assegnato e che la sede B possa registrarne la ricezione dopo verifica. Controlla che il flusso approvato lasci pendente il trasferimento quando la conferma manca.

Per ciascun ruolo confronta prima gli esiti positivi con il compito assegnato. Se il ricevente non può trovare il trasferimento idoneo, la restrizione impedisce una funzione necessaria. Poi verifica gli esiti previsti dalla matrice dei ruoli: lettura dei costi da parte di Finanza, eventuali limiti di sede o riga, azioni di rettifica riservate al responsabile e revoca delle autorizzazioni temporanee. Per una vista alternativa già autorizzata, verifica semplicemente che il risultato esposto sia quello atteso dalla politica; non interpretare l’assenza di una voce in una schermata come prova dell’assenza del dato in ogni rapporto. Registra esito atteso, esito riscontrato e chi accetta la configurazione.

Un errore frequente è provare soltanto il profilo di amministratore perché ha accesso a tutti i casi di esempio. Quella verifica mostra che l’azione esiste, non che un utente operativo la veda o possa svolgerla nel perimetro giusto. Un altro errore è preparare la matrice prima del lancio e lasciarla invariata dopo una riorganizzazione. Ripeti i controlli quando cambia una sede, un modello di esportazione o un ruolo, e quando un aggiornamento modifica la modalità con cui arrivano i rapporti. Prima di riaprire un flusso sospeso, conferma la correzione con lo stesso scenario che aveva mostrato la discrepanza.

## Gestisci ingresso, cambio di mansione e revoca

All’ingresso assegna a ogni persona un account nominativo, un ruolo e un referente che confermi il perimetro. La persona che cambia mansione non ha necessariamente bisogno di tutti i permessi precedenti oltre a quelli nuovi; verifica e rimuovi quelli non più giustificati. Per una sostituzione temporanea indica in anticipo quali azioni sono richieste, a quale sede si applicano e fino a quando. Alla data prevista, controlla l’effettiva scadenza o esegui la revoca documentata se il processo non è automatico. Un registro delle autorizzazioni deve permettere di distinguere chi ha richiesto, approvato e attivato una modifica.

Quando un utente lascia l’azienda, revoca l’accesso secondo la procedura interna e riassegna le responsabilità aperte. Un trasferimento in sospeso non deve perdere il suo referente, né essere chiuso solo perché il suo preparatore non usa più il sistema. Conserva le evidenze necessarie a spiegare le operazioni storiche secondo la politica aziendale senza tenere l’account operativo. Se il team usa esportazioni autorizzate in un archivio separato, verifica anche gli accessi a quell’archivio. Questi passaggi proteggono la continuità del lavoro oltre ai dati riservati.

Dedica infine una revisione a chi amministra gli utenti. Configurare un account e approvare una decisione commerciale sono responsabilità distinte. Se l’azienda assegna entrambe a una persona per necessità, indica quando agisce in ciascuna veste e chi verifica le eccezioni. Il nome dell’utente, il motivo del cambio e le sue date rendono possibile un controllo a posteriori. Scegli un ritmo di revisione coerente con il movimento del personale e con le attività sensibili; non confondere un controllo svolto su un campione con una verifica completa di ogni evento.

Una matrice resta utilizzabile se distingue anche le azioni rare da quelle di tutti i giorni. Se un guasto rende indisponibile la persona che gestisce gli arrivi a B, il sostituto può avere bisogno di confermare una ricezione senza ottenere la capacità di autorizzare rettifiche. Descrivi il compito esatto nella richiesta, conserva l’approvazione e, finita la sostituzione, verifica quali privilegi rimangono all’account. Nel registro del trasferimento deve essere chiaro chi ha verificato l’arrivo, anche se si trattava di un sostituto. In questo modo la revisione di D-049 può spiegare sia l’esito fisico sia il motivo per cui l’attività è stata eseguita da una persona diversa dal referente abituale. Il permesso temporaneo non deve diventare la nuova normalità.

## Verifica le funzionalità del prodotto prima di disegnare il processo

La [pagina dell’inventario diamanti di Carat Logic](/it/features/diamond-inventory) descrive accessi per ruolo che possono limitare informazioni sensibili come costi o dati dei fornitori, esportazioni con colonne selezionabili e flussi di sede, inventario fisico, spedizione e ricezione. Non dimostra però che ogni azione possa essere limitata per singola sede, che la seconda approvazione sia forzata, che sia disponibile l’accesso con identità centralizzata o che il prodotto documenti ogni singolo passaggio esattamente come richiesto dall’azienda. Sono requisiti distinti da discutere e provare.

Per una [demo di Carat Logic](/it/contact-us?tab=demo), porta la matrice di ACL-049, due sedi simulate e l’esempio di un file destinato al cliente. Chiedi di riprodurre le azioni previste con gli account di esempio, distinguere le capacità standard da quelle da configurare e chiarire chi può intervenire quando una conferma manca. Se una limitazione deve essere procedurale e non tecnica, annota chi svolge il controllo, quali evidenze conserva e come si gestiscono le eccezioni. Il risultato utile è una responsabilità verificabile per ogni passaggio, non una lista di licenze o schermate.

## Domande frequenti

### Quale accesso conviene assegnare per primo?

Parti dalle informazioni e dalle operazioni necessarie al lavoro della persona. Estendi il profilo soltanto per un requisito identificato e approvato, non per imitare il ruolo del collega precedente.

### Un commerciale deve poter vedere i costi di magazzino?

Non necessariamente. Nel caso ACL-049 il commerciale usa disponibilità, caratteristiche ed esportazione approvata per compratori; costi e condizioni del fornitore restano riservati.

### Chi registra l’arrivo di D-049?

Una persona designata nella sede B verifica la ricezione fisica e la registra. L’operatore della sede A predispone il trasferimento ma non sostituisce quella conferma.

### Cosa succede se manca la conferma del trasferimento?

Il trasferimento resta pendente secondo il processo illustrato. Prima di considerare la pietra disponibile a destinazione, va verificata la conferma richiesta.

### Chi autorizza una rettifica o una radiazione?

Nel modello un responsabile autorizzato esamina le evidenze e decide indipendentemente da chi ha avviato la richiesta. La procedura concreta va definita per l’azienda.

### Come gestire un gruppo piccolo senza account condivisi?

Mantieni gli account nominativi e assegna la verifica secondaria a un titolare o altro referente idoneo. Documenta il controllo e riesamina periodicamente le operazioni ad alto impatto.

### Basta controllare le colonne visibili nella schermata?

No. Apri anche l’esportazione generata con dati di prova e conferma che le informazioni riservate non siano presenti nel documento destinato al compratore.

### Un amministratore deve approvare vendite o rettifiche?

Non per il solo fatto di poter amministrare gli utenti. In ACL-049 l’amministratore abilita e revoca account senza approvare di propria iniziativa operazioni commerciali.

### Come si gestisce un accesso temporaneo alla sede?

Stabilisci il compito ammesso, la sede e la scadenza; assegna un referente e verifica che l’autorizzazione venga rimossa alla fine del periodo.

### Carat Logic impone tutte queste separazioni?

La pagina ufficiale descrive controlli di ruolo su informazioni sensibili e opzioni di inventario. Prova separatamente vincoli puntuali per sede e azione, verifiche indipendenti ed evidenze richieste.
