## In sintesi

Un’API di inventario dovrebbe scambiare solo ciò che serve al sistema autorizzato: un identificativo stabile, le caratteristiche approvate, lo stato di disponibilità, una revisione emessa dalla fonte e, se previsto, il prezzo autorizzato per quel destinatario. Nel caso fittizio API-058, D-058 è un diamante naturale sciolto, rotondo, da 1,23 ct. La revisione 17 lo indica disponibile; la revisione 18 lo indica riservato. Ricevere la 17 in ritardo non deve far tornare disponibile la pietra. Ricevere due volte la 18 non deve creare due voci o due riserve. I costi di acquisto, i fornitori e i dati riservati dei clienti restano fuori dallo scambio.

## Definisci prima che cosa decide il sistema esterno

La prima domanda non è quali campi esistano nel gestionale. È quale decisione deve prendere chi li riceve. Un portale che pubblica un assortimento richiede un insieme di dati diverso da uno strumento interno di analisi. Se il destinatario deve cercare una pietra e mostrare lo stato che gli è consentito vedere, non ha bisogno di poter modificare costi, condizioni d’acquisto o movimenti di magazzino. Comincia con la sola lettura e autorizza azioni ulteriori solo quando esiste un flusso scritto e approvato.

Distingui anche il sistema che decide da quello che mostra. Il gestionale di riferimento può assegnare lo stato di D-058, mentre un’applicazione partner presenta una copia autorizzata. La copia non diventa autorevole solo perché qualcuno la aggiorna più di recente. Identifica chi governa ciascun dato: identità di stock, caratteristiche, stato e prezzo possono essere amministrati da persone o processi diversi. Registra quale fonte prevale quando due copie non coincidono e chi può approvare una correzione manuale.

Questo evita due errori opposti. Il primo è consegnare l’intera scheda interna per far decidere al destinatario cosa usare. Il secondo è esportare così poco che chi riceve deve indovinare unità, stato o data. Una buona integrazione descrive tanto i campi presenti quanto i loro limiti. Il destinatario conosce il valore, sa da dove arriva e non gli attribuisce un effetto che non è stato concordato.

## Campi minimi per una copia di stock utilizzabile

| **Dato** | **Esempio illustrativo** | **Regola di scambio** |
|---|---|---|
| Identificativo stabile | D-058 | Identifica la pietra senza usare numeri del fornitore |
| Caratteristiche approvate | Naturale, sciolto, rotondo, 1,23 ct | Definisci valori ammessi e unità |
| Stato e revisione | Riservato, revisione 18 | La fonte stabilisce lo stato e l’ordine delle versioni |
| Prezzo d’offerta autorizzato | 5.200 EUR | Includilo solo per l’account previsto e con valuta |

Descrivi ciascun valore in termini che il destinatario possa verificare. Per il peso, usa un valore numerico con una unità esplicita o un contratto che stabilisca chiaramente l’unità; non trattare una stringa formattata per una pagina come dato di origine. Per i prezzi, indica valuta e significato: un prezzo d’offerta non è il costo d’acquisto, e un importo riferito a un account non è automaticamente un prezzo generale. Le categorie autorizzate devono essere coerenti con il vocabolario della fonte, invece di essere inferite da un titolo commerciale.

Non usare il numero del rapporto gemmologico come identificativo di stock. Quando è autorizzato, scambia emittente e numero in campi separati, insieme ai dettagli del rapporto effettivamente previsti. L’identificativo D-058 continua a rappresentare la pietra nel flusso anche quando un rapporto viene aggiunto o aggiornato. Un numero non conferma da solo il rapporto né dimostra che appartenga proprio alla pietra. Se il dato non è verificato o non rientra nell’accordo, non far comparire una dicitura che suggerisca una certificazione accertata.

Indica infine ciò che non può uscire verso il partner: fornitore, costo di acquisto, annotazioni interne e dati sensibili dei clienti. Non inviare l’intera scheda con l’intenzione di nascondere i campi nella schermata esterna. Configura l’uscita a partire dai valori ammessi e conserva i riferimenti privati nel sistema che li governa. Se il prezzo di D-058 è riservato a un partner, il destinatario deve poter ricevere la propria selezione senza ereditare le condizioni di un altro account.

## API-058: una revisione meno recente non deve riaprire la disponibilità

Nel caso fittizio, D-058 è un diamante naturale sciolto, rotondo, da 1,23 ct. L’account autorizzato può ricevere un’offerta di 5.200 EUR, ma soltanto quando il contratto di scambio consente di mostrare quel prezzo. Prima della riserva, il gestionale pubblica lo stato disponibile con revisione 17. In seguito assegna la revisione 18, che porta lo stato a riservato. Il sistema esterno riceve la 18 e sostituisce la disponibilità precedente. Il prezzo, se presente, non è una promessa che la pietra sia ancora impegnabile.

Se la revisione 17 arriva di nuovo in ritardo, il destinatario la riconosce come meno recente e lascia D-058 riservato. Se la revisione 18 arriva una seconda volta con lo stesso contenuto previsto, non crea una nuova voce di stock, né una seconda riserva. Il destinatario può conservare un riscontro che distingua «applicato», «ignorato perché già noto» e «rifiutato per dati non validi», usando le categorie stabilite nel contratto. Ricevere un aggiornamento e accettarlo nel proprio sistema non sono la stessa operazione.

Definisci la revisione come valore di cui è responsabile la fonte e indica l’unità a cui si riferisce. Un progetto può governare le revisioni per pietra o per evento, ma deve poter confrontare legittimamente i valori che usa per D-058. Registra il momento dell’evento in UTC, separato da quello in cui il destinatario ha ricevuto il dato. L’arrivo tardivo di un messaggio non ne cambia la posizione nella sequenza dell’inventario. Se qualcuno riceve due contenuti diversi sotto la stessa revisione, non scegliere quello arrivato per ultimo senza verifica: segnala il conflitto alla fonte.

Una prova efficace non richiede l’accesso a merce o credenziali reali. Usa record di test approvati e confronta lo stato dopo ogni passaggio: prima applica la 17, poi la 18, poi reinserisci la 17 e ripeti la 18. Verifica che il riepilogo mostri una sola unità con lo stato riservato e che il risultato del controllo distingua ogni caso. Prova anche un aggiornamento con un dato non ammesso e accertati che non venga presentato come se fosse stato applicato.

## Dato mancante, valore nullo e ritiro non significano la stessa cosa

Quando un campo manca, il contratto deve indicare come leggerlo. In un aggiornamento parziale, potrebbe significare che non è stato inviato alcun cambiamento; in una fotografia completa, potrebbe indicare che la versione è incompleta. Un valore nullo esplicito potrebbe voler dire che il valore non è noto o che il valore precedente va rimosso, a seconda delle regole concordate. Non lasciare che ogni destinatario scelga da solo l’interpretazione. Una virgola, un campo vuoto o la mancata trasmissione del prezzo non autorizzano a dedurre un importo.

Lo stesso vale per i dettagli del rapporto. Se non arriva il numero, non attribuire uno stato gemmologico per inferenza. Se cambia la politica di condivisione ed è necessario ritirare un documento, chiarisci in quale modo il destinatario riconosce tale decisione. Altrimenti una copia precedente potrebbe continuare a mostrare un riferimento che la fonte non autorizza più. Spiega chi è responsabile del controllo successivo e quando una vista va sospesa in attesa di conferma.

Un ritiro dalla pubblicazione deve essere esplicito o governato da una regola documentata per una fotografia completa e riconciliata. La semplice assenza di D-058 da una trasmissione parziale non dimostra che il grossista l’abbia tolto dal commercio. Potrebbe essere una selezione diversa o un aggiornamento che non riguarda quella pietra. Allo stesso modo, mantenere una vecchia scheda per sempre non è una soluzione. Definisci come registrare la rimozione dalla vista, come conservare un riferimento storico e come verificare che il destinatario non presenti più l’articolo come disponibile.

Quando aggiorni un campo, precisa se cambia solo la descrizione o anche ciò che il destinatario è autorizzato a fare. La correzione di un peso può richiedere una revisione della scheda, ma non implica automaticamente il rilascio di una riserva. Se l’offerta per un account viene ritirata, non applicare quella decisione ad altri destinatari senza una regola. Separare i cambiamenti di pubblicazione da quelli di disponibilità evita di convertire una decisione locale in un aggiornamento dell’intero magazzino.

## Documentare i tentativi ripetuti e la riconciliazione

Un’interruzione o un ritardo possono lasciare incerto il risultato di un aggiornamento. Definisci per iscritto quando un tentativo si può ripetere, come si riconosce che la versione è già stata vista e chi controlla i risultati non conclusivi. La sezione sull’idempotenza di [IETF RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) è utile per capire la semantica dei metodi HTTP. Non garantisce che tutte le conseguenze del tuo flusso applicativo avvengano esattamente una volta. Per D-058 la regola sulla revisione e la verifica dell’effetto sullo stock devono risultare nel contratto e nelle prove.

Prevedi una riconciliazione con il sistema di riferimento, non solo un conteggio dei messaggi ricevuti. Controlla chiavi e versioni nei due sistemi e dedica attenzione ai record mancanti, ritirati o rimasti al vecchio stato. Se il partner vede ancora la 17, sospendi gli impegni che dipendono dalla copia, chiarisci la causa e verifica il risultato della correzione. Il team deve sapere come riallineare i dati senza inventare uno stato per gli articoli che non è riuscito a confrontare.

Conserva un riscontro delle decisioni pertinenti con ora, revisione, stato e risultato. Non includere nei registri condivisi informazioni che l’altro sistema non è autorizzato a ricevere. Se la prova con dati fittizi è sufficiente, non usare record di produzione per una dimostrazione. Una buona verifica distingue almeno l’aggiornamento applicato, il vecchio messaggio ignorato, quello ripetuto senza effetti duplicati e quello rifiutato. Consente di concentrarsi sull’anomalia senza confondere il volume di notifiche con il numero di operazioni valide.

Aggiungi una prova di riconciliazione dopo una finestra senza aggiornamenti. L’assenza di nuovi dati non prova che la copia sia aggiornata: può essere un periodo senza modifiche o un problema di pubblicazione. Il team dovrebbe sapere come confrontare un campione approvato con la fonte e chi avvisare se il risultato non torna. Quando il fornitore del sistema propone un indicatore di stato, chiedi che cosa misura: ricezione, elaborazione e pubblicazione sono passaggi diversi.

## Che cosa va scritto nel contratto di integrazione

Descrivi destinatario, scopo, campi, unità, valori ammessi, stati, revisione, origine temporale, regole per dati mancanti e ritiro. Per ogni dato, identifica chi può leggerlo e quale fonte lo decide. Un documento basato sulla [specifica OpenAPI](https://spec.openapis.org/oas/) può aiutare a formalizzare descrizioni e strutture effettive, ma citare lo standard non significa che una determinata piattaforma lo implementi. Riduci il divario fra un esempio e la configurazione reale con prove concordate e una procedura di approvazione dei cambiamenti.

Documenta anche ciò che resta fuori. Se l’interfaccia è destinata a fornire stock in sola lettura, non darle il compito di concludere una vendita o modificare i movimenti. Se un altro flusso è autorizzato a richiedere una riserva, descrivilo e convalidalo separatamente. Nel caso opposto, un partner potrebbe interpretare la visualizzazione di «disponibile» come un diritto di impegno o presentare una richiesta come vendita confermata. Il contratto deve chiarire la differenza anche a chi non ha partecipato alla progettazione iniziale.

Quando modifichi l’insieme dei dati scambiati, evita di distribuire subito ogni nuovo campo a tutti i destinatari. Verifica la nuova esigenza, limita l’accesso e chiedi al partner di provare come reagisce agli stati e ai campi cambiati. Una parola che sembra un sinonimo nel catalogo può avere un effetto operativo diverso: «bloccato», «riservato» e «ritirato» non sono necessariamente intercambiabili. Un confronto con casi di prova semplici può rilevare l’errore prima che appaia in offerte effettive.

## Cosa verificare con Carat Logic

La pagina [Diamond Inventory di Carat Logic](/it/features/diamond-inventory) descrive schede e specifiche dei diamanti, dettagli dei certificati, stato di stock, campi personalizzati e controlli di esportazione. Il [sito di Carat Logic](/it) indica collegamenti a marketplace e la disponibilità di una chiave API in alcuni pacchetti. Queste informazioni non definiscono un contratto aperto per ogni campo, né garantiscono che la tua regola di revisione sia supportata senza configurazione. Chiedi la documentazione pertinente al collegamento e al piano effettivamente in discussione.

In una [demo di Carat Logic](/it/contact-us?tab=demo) riproduci API-058 con record fittizi. Chiedi come si costruisce un export di sola lettura con codice, caratteristiche, stato e prezzo autorizzato. Prova una versione precedente ricevuta fuori ordine, un duplicato e un ritiro. Controlla quali risultati si possono confrontare con il gestionale e quali passaggi richiedono una procedura del team. L’obiettivo non è dichiarare che l’integrazione funziona perché trasmette dati, ma provare che lo stato operativo resta coerente quando i dati non arrivano nel modo previsto.

Prima di attivare lo scambio, concorda un referente per le anomalie e un modo per sospendere la pubblicazione mentre si verifica un’incongruenza. Conservare l’ultimo stato noto può essere utile per la diagnosi, ma non equivale a confermare al cliente che la pietra sia ancora disponibile.

## Domande frequenti

### Quali campi minimi servono per condividere lo stock?

Un identificativo stabile, le caratteristiche approvate, lo stato e le informazioni necessarie a capire quale versione è corrente. Il prezzo dipende dall’autorizzazione.

### Il sistema esterno deve poter modificare l’inventario?

Non per un flusso di consultazione. Parti dalla sola lettura e prevedi scritture soltanto per operazioni autorizzate e definite separatamente.

### Un numero di rapporto può sostituire il codice del diamante?

No. L’identificativo del magazzino è distinto dai riferimenti del rapporto, che vanno trasmessi separatamente se autorizzati.

### Che cosa succede se la revisione 17 arriva dopo la 18?

Per D-058 deve restare lo stato riservato della revisione 18. L’ora di arrivo non prevale sull’ordine deciso dalla fonte.

### Una seconda revisione 18 può creare una riserva in più?

No, non nel flusso previsto. Il destinatario riconosce la versione ripetuta e non duplica l’effetto, registrando l’esito secondo il contratto.

### Campo mancante e valore nullo sono sinonimi?

No. Definisci il significato di ciascuno e distinguili dal ritiro. Non dedurre importi o stati gemmologici da un campo vuoto.

### Il prezzo di 5.200 EUR va inviato a tutti?

No. Nell’esempio è un valore d’offerta autorizzato per un account, non un prezzo generale e non un costo di acquisto.

### Come gestisco il ritiro dalla pubblicazione?

Usa la regola esplicita concordata, controlla la vista del destinatario e conserva il riferimento storico senza lasciare attiva una vecchia disponibilità.

### L’RFC garantisce che un aggiornamento avvenga una volta sola?

No. Spiega la semantica HTTP; la gestione delle revisioni, degli effetti e della riconciliazione resta parte del flusso applicativo.

### Come collaudo lo scambio senza usare lo stock reale?

Usa record fittizi approvati per prove di aggiornamento, duplicazione, arrivo fuori ordine e ritiro, poi confronta la copia con la fonte.
