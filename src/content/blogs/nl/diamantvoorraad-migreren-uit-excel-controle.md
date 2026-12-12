## Samenvatting

Een geslaagde import betekent niet dat iedere diamant correct in het nieuwe voorraadsysteem staat. Vergelijk bij de overstap een bevroren bronbestand met een export van de ingelezen voorraad. Controleer eerst of elke logische voorraadregel aan precies één juiste doelregel is gekoppeld. Vergelijk daarna aantallen en karaat per productgroep, beschikbaarheidsstatus en eigendom. Behandel afwijkingen als openstaande punten met een eigenaar en bewijs. Geef de voorraad pas na hercontrole vrij voor verkoop of externe publicatie.

In het fictieve voorbeeld MIG-080 bevat de bron 120 voorraadregels: 112 losse stenen en 8 partijen, samen 108,46 karaat. De eerste export bevat 119 regels en 107,21 karaat. Een voorloopnul verdween uit een voorraadnummer, waardoor twee verschillende stenen dezelfde sleutel kregen. Bovendien verschijnt een andere steen van 0,74 karaat ten onrechte als beschikbaar, terwijl hij op memo uitstaat. Het gewicht en het aantal kunnen dus weer kloppen terwijl verkoop nog altijd een onjuist aanbod ziet.

## Vergelijk bestanden die hetzelfde tijdstip vertegenwoordigen

Een spreadsheet die om negen uur is afgesloten vergelijken met een export die ook de transacties van de middag bevat, levert verschillen op die niets over de importkwaliteit zeggen. Leg daarom een overdrachtsmoment vast, bewaar een ongewijzigde kopie van de bron en maak duidelijk welke handelingen vanaf dat moment tijdelijk worden stilgezet of apart worden geregistreerd. Noteer per toegestane wijziging het tijdstip, de verantwoordelijke en de oorspronkelijke bron. Spreek af wanneer het team die wijzigingen in het nieuwe systeem verwerkt.

Definieer de populatie. Een werkmap kan tabbladen bevatten voor oude verkopen, internetaanbod, memo-overzichten en actuele voorraad. Niet elk tabblad is een gelijkwaardige bron en dezelfde steen kan in meerdere overzichten staan. Bepaal welk bestand en welk tabblad leidend zijn voor identiteit, gewicht, prijs en status. Zet die afspraken naast het bronbestand. Als de memo-administratie leidend is voor stenen die de deur uit zijn, kan een oude kolom ‘beschikbaar’ in het voorraadblad dat gegeven niet zomaar overschrijven.

Tel voorraadobjecten, geen willekeurige Excel-rijen. Eén regel voor een partij kan meerdere fysieke stenen vertegenwoordigen. De logische voorraadregel kan daarom een partij zijn, terwijl het aantal stenen alleen wordt bijgehouden als de bron dat betrouwbaar vastlegt. Een lege scheidingsregel, subtotalen of een gekopieerde prijsopgave zijn geen voorraadobjecten. Als een spreadsheet zowel een partijregel als bijbehorende details bevat, voorkom dubbeltelling en laat de totale gewichtsberekening dezelfde opzet in bron en doel volgen.

## Richt een koppelsleutel in die intact blijft

Voorraadnummers zijn codes, geen getallen. Excel en andere spreadsheetprogramma’s kunnen voorloopnullen verwijderen of een lange tekenreeks als getal verwerken. Bij langere nummers kan conversie de weergegeven of opgeslagen waarde wijzigen. Het later instellen van het kolomtype op tekst herstelt een al verloren nul of cijfer niet. Controleer bij export en heropening daarom of de oorspronkelijke waarden nog aanwezig zijn. Vermijd het tussendoor openen en opnieuw opslaan van een importbestand met automatische getalherkenning als je niet zeker weet hoe die kolom behandeld wordt.

Maak een controletabel met de oorspronkelijke bronwaarde, de eenduidige koppelwaarde en, zodra beschikbaar, het doel-ID. Als een onderneming verschillende reeksen voorraadnummers gebruikt, kan een expliciete bronreeks onderdeel van de sleutel zijn. Laat die keuze aansluiten op de echte bedrijfsidentiteit van voorraadeenheden. Een tweede controlecombinatie met voorraadcode, laboratorium en rapportnummer kan verdachte dubbelingen signaleren. Een niet-ingevuld rapportnummer is geen reden om twee stenen samen te voegen.

Test op beide kanten van de koppeling. Welke bronregels ontbreken in de export? Welke doelregels hebben geen herleidbare bron? Welke broncode komt meermaals voor en welke doelcode is aan verschillende bronnen gekoppeld? Een telling die precies klopt, kan zowel een ontbrekende steen als een extra doelrecord verbergen. Los de identiteit op voordat je op gewicht gaat vergelijken; het corrigeren van een gewicht aan de verkeerde steen maakt de lijst minder betrouwbaar.

## Maak conversieregels expliciet

Controleer met een proefbestand een selectie die lastige gevallen bevat: voorloopnullen, een lange cijfercode, een ontbrekend rapportnummer, een partij, een laboratoriumdiamant, memo-uit en goederen van een consignatiegever. Neem ook een decimaal gewicht en twee verschillende prijstypen op. Een test met alleen eenvoudige records bevestigt hooguit dat de eenvoudigste route werkt. Leg bij elke kolom vast of de waarde direct overgaat, naar een afgesproken waarde wordt vertaald of handmatig beoordeeld moet worden.

Nederlandse spreadsheets kunnen 0,74 gebruiken waar een andere importindeling 0.74 verwacht. Een komma kan bovendien zowel kolomscheidingsteken als onderdeel van een getal zijn, afhankelijk van het gekozen bestand. Test het formaat, open de echte uitvoer in een tekstweergave en controleer het resultaat na import. Controleer hetzelfde voor aanhalingstekens, scheidingstekens en tekens in beschrijvingen. Gebruik geen algemene vervanging zonder te weten of je ook vrije tekst, broncodes of bedragen wijzigt.

Voorkom dat onbekende waarden een aantrekkelijke standaard krijgen. Een lege beschikbaarheidsstatus betekent niet ‘beschikbaar’. Een lege eigendomswaarde betekent niet ‘eigen’. Vertaal categorieën voor natuurlijk en laboratoriumgegroeid apart en laat afwijkende of onduidelijke bronwaarden beoordelen. Bewaar zowel de oorspronkelijke aanduiding als de toegepaste vertaling. Dan kan het team nagaan of een verschil in de bron zat, door de mapping ontstond of bij handmatige review is opgelost.

## Controleer rapport, status en waarde afzonderlijk

Controleer bij losse stenen met rapport welk laboratorium bij welk nummer staat en of het doelbestand de juiste combinatie heeft behouden. [GIA Report Check](https://www.gia.edu/report-check-landing) kan helpen om bij een GIA-rapport de gerapporteerde informatie met het GIA-archief te vergelijken. Daarmee toon je niet aan dat de steen voor je het onderwerp van het rapport is, wie eigenaar is of welke partij de steen bevat. Een verschil in steengegevens kan een afzonderlijke controle aan de hand van het rapport of de fysieke voorraad vereisen.

Een steen kan bij het bedrijf in bewaring zijn zonder dat hij eigendom van het bedrijf is. Omgekeerd kan een eigen steen op memo zijn uitgeleverd en daardoor niet op dezelfde manier verkoopbaar zijn als voorraad in de kluis. Controleer eigendom of consignatie, fysieke bewaring en commerciële beschikbaarheid als afzonderlijke vragen. Gebruik actuele memo-documentatie voor de uitleenstatus en bewaar bij een correctie de herleidbare referentie. Een correcte import van eigendom zegt nog niets over het recht om een product als direct leverbaar aan te bieden.

Bekijk commerciële velden per afgesproken prijseenheid. Een vraagprijs in euro per karaat is niet hetzelfde als een totaalbedrag in Amerikaanse dollars. Tel bedragen alleen op binnen vergelijkbare valuta en dezelfde grondslag. Maak van een optelsom van prijzen per karaat geen voorraadwaarde. Leg ook vast of leeg, nul en ‘op aanvraag’ afzonderlijke waarden zijn. Daarmee voorkom je dat een oningevulde prijs extern als nul verschijnt. Splits bij twijfel een vergelijkingsrij uit naar valuta en tarieftype in plaats van het verschil als een afronding te behandelen.

## Maak het verschilrapport bruikbaar voor degene die beslist

Per uitzondering zijn type verschil, bron- en doelreferentie, getroffen veld, eigenaar en beoogde actie nuttiger dan een scherm met alleen rode markeringen. Voeg bewijs toe en vermeld wie de uitkomst heeft herzien. Spreek af welke afwijkingen de vrijgave blokkeren, bijvoorbeeld een niet-herleidbare steen of een onjuiste verkoopstatus. Een expliciet geaccepteerde, niet-blokkerende uitzondering moet te volgen blijven en mag niet stilzwijgend uit de lijst verdwijnen.

| **Controle** | **Vergelijk** | **Uitkomst die opvolging vraagt** |
|---|---|---|
| Identiteit | Bronsleutel, doel-ID, aantal koppelingen | Ontbrekende, extra of dubbele koppeling |
| Gewicht | Karaat per steen, partij en categorie | Gewicht wijkt af of partij is dubbel geteld |
| Beschikbaarheid | Status, bewaring en memo-bewijs | Uitgeleverde steen staat als beschikbaar |
| Prijs | Valuta, eenheid en bedrag | Totaalprijs is als karaatprijs ingelezen |

Test of het rapport onderscheid maakt tussen verschillen vóór en na het overdrachtsmoment. Een memo-retour van na bronbevriezing kan een geldige mutatie zijn, maar hoort niet als verklaring voor een onjuiste mapping te dienen. Gebruik de afgesloten bron voor de eerste vergelijking. Controleer de nadien verwerkte wijzigingen apart tegen het mutatieregister, zodat een medewerker kan aanwijzen waar elk verschil vandaan kwam. Houd een punt open totdat het met het juiste bewijs is verbonden.

Niet elk verschil vereist dezelfde correctie. Staat de fout al in de bron, bewaar dan de oorspronkelijke gegevens en het besluit dat herleiding van de correctie mogelijk maakt. Ontstond het verschil door kolomtoewijzing, herstel de toewijzing en test ook andere regels die door diezelfde mapping gingen. Is een goedgekeurde handeling na het overdrachtsmoment niet geboekt, verwerk die als mutatie met eigen bewijs. Door deze categorieën te scheiden, hoeft de controleur niet te raden wat de wijziging betekende.

## Praktijkvoorbeeld MIG-080: een ontbrekende steen en een foutieve status

Een fictieve groothandel sluit het spreadsheet af op 120 logische voorraadregels: 112 losse stenen en 8 partijen met in totaal 108,46 karaat. De eerste export uit het nieuwe systeem toont 119 voorraadregels en 107,21 karaat. Op regelniveau blijkt dat een losse steen van 1,25 karaat ontbreekt. Zijn oude voorraadcode begon met een nul; nadat de code als getal was verwerkt, ontstond dezelfde importwaarde als bij een andere steen. Het team onderzoekt welke doelregel is geraakt en controleert dat de bestaande steen niet ook overschreven is.

De beheerder leest de originele voorraadcode terug uit het bevroren bronbestand, richt de kolom voor het importtraject als tekst in en legt vast hoe de twee afzonderlijke stenen aan unieke doelregels worden gekoppeld. Vervolgens past hij via de afgesproken, geteste herstelroute de betreffende regels aan. Het team importeert niet blind het hele bestand opnieuw. Voordat je opnieuw importeert, moet je weten welke rij wordt toegevoegd, welke wordt bijgewerkt en hoe je ongewenste dubbelen voorkomt. De actie en het bewijs komen bij de uitzondering.

Een andere losse steen van 0,74 karaat staat correct met zijn gewicht in het doelbestand, maar wordt als beschikbaar getoond. Het memo-bewijs laat zien dat hij nog bij een handelspartner is. Het team corrigeert die status via zijn voorraadproces. De tweede export komt op 120 en 108,46 karaat. Ook worden de 112 losse stenen en 8 partijen, de uitsplitsing naar bewaring en eigendom en de relevante statussen gecontroleerd. Een tweede persoon beoordeelt de hertest en geeft samen met de verantwoordelijke de voorraad vrij. Externe feeds blijven uit tot die controle gereed is.

## Geef de voorraad vrij op basis van controlebewijs

Bewaar bij vrijgave de bronversie, exportversie, het verschilrapport, uitgevoerde correcties en de goedkeuring van opsteller en tweede controleur. Leg vast welke export is gebruikt en welk tijdstip het bewijs vertegenwoordigt. Een status ‘akkoord’ in een bericht is minder bruikbaar als niemand weet op welke versie die betrekking had. Als de lijst na goedkeuring opnieuw verandert, controleer de mutatie tegen de afgesproken route en voorkom dat een eerdere export per ongeluk extern wordt gebruikt.

Laat iemand die de import niet opstelde een aantal hoog-risicoregels van bron naar doel volgen, waaronder een memo-uit en een steen met een complexe sleutel. Dit is een aanvulling op de complete vergelijking, geen vervanging. Als het bedrijf externe feeds gebruikt, inspecteer de publicatievelden in een proefexport. Kan verkoop dezelfde status, productcategorie en commerciële waarden uitleggen als bij de broncontrole? Registreer wie de vrijgave beheert en wie een verkeerde publicatie kan terugdraaien.

Houd ook bij welke open, niet-blokkerende punten uitdrukkelijk buiten de vrijgave zijn gelaten. Een oude interne opmerking die buiten het afgesproken migratiebereik valt, kan bijvoorbeeld apart worden afgehandeld. Een onverklaarde beschikbaarheidsstatus of ontbrekende identiteit is iets anders. Leg de reden vast waarom een punt niet blokkeert, wie daarover besloot en wanneer het team terugkomt op het restant. Zo blijft een praktische vrijgavebeslissing controleerbaar zonder dat echte voorraadproblemen onder het tapijt verdwijnen.

## Hoe Carat Logic past in de overstap

[Het diamantvoorraadbeheer van Carat Logic](/nl/features/diamond-inventory) ondersteunt CSV-import met kolomtoewijzing voor bestaande lijsten, voorraadgegevens zoals specificaties en beschikbaarheid, en export met selecteerbare kolommen. Test op een kleine set of de velden voor het verschilrapport in de uitvoer beschikbaar zijn. De importfunctie betekent niet dat Excel-werkmappen rechtstreeks ingaan, historische memo-documenten worden overgenomen of fouten vanzelf worden hersteld.

Neem naar een [demo van Carat Logic](/nl/contact-us?tab=demo) een fictieve of afgeschermde set mee met de lastigste situaties. Doorloop originele bronwaarden, mapping, proefimport, doel-export en beslisregels in die volgorde. Zo ontdek je welke controles je binnen het systeem kunt uitvoeren en welke je apart organiseert. Houd de vrijgaveverantwoordelijkheid bij mensen die de bron en het operationele bewijs kunnen beoordelen.

## Veelgestelde vragen

### Is hetzelfde totaalaantal voldoende na de import?

Nee. Een extra doelregel en een ontbrekende bronregel kunnen elkaar in de telling opheffen. Vergelijk eerst alle sleutels in beide richtingen en controleer daarna aantallen en gewicht per logische groep. Laat onverklaarde dubbele koppelingen niet door de vrijgave gaan.

### Moet ik mijn Excel-werkmap altijd eerst naar CSV exporteren?

Volg het ondersteunde importformaat. Voor de beschreven Carat Logic-route gaat het om CSV met kolomtoewijzing. Verifieer dat tekstcodes, decimalen en relevante kolommen na omzetting correct zijn. De oorspronkelijke werkmap blijft bewaard als bewijs.

### Hoe voorkom ik verlies van voorloopnullen?

Behandel de code bij alle tussenstappen als tekst. Vergelijk de oorspronkelijke bronwaarde met de waarde in het importbestand én het doel. Gebruik voor beschadigde codes de oorspronkelijke bron of een andere geautoriseerde registratie, geen gok.

### Tel ik partijen en losse stenen bij elkaar op?

Dat kan als je expliciet voorraadregels telt en elke partij één logische regel is. Het resultaat is dan geen aantal fysieke stenen. Tel niet zowel het partijgewicht als dezelfde detailgewichten mee.

### Hoe controleer ik of memo-uit goed is overgenomen?

Vergelijk de doelstatus met actuele memo-documentatie en de bron op het overdrachtsmoment. Controleer bewaring en eigendom apart. Een leverbare status kan verkeerd zijn ook al kloppen het voorraadnummer, gewicht en eigendomsveld.

### Helpt GIA Report Check om elke steen automatisch te identificeren?

Nee. Je kunt gerapporteerde gegevens met het GIA-archief vergelijken. Dat koppelt de fysieke steen niet zelfstandig aan het rapport en bevestigt geen eigendom. Controleer die vragen afzonderlijk zodra de afwijking of de eigen procedure daarom vraagt.

### Wat doe ik als een steen geen rapportnummer heeft?

Houd de waarde leeg of vermeld de afgesproken status zonder een nummer te verzinnen. Verbind de regel met zijn voorraad-ID en ander bewijs. Een leeg rapportnummer is geen unieke sleutel; voeg meerdere zulke regels niet samen.

### Kan ik verschillen oplossen door de import opnieuw uit te voeren?

Alleen als je vooraf hebt getest hoe de herstelroute met bestaande, ontbrekende en dubbele regels omgaat. Maak onderscheid tussen bijwerken en toevoegen. Vergelijk na herstel opnieuw met dezelfde bron en archiveer de juiste export.

### Kan ik een totaalprijs in euro met een prijs per karaat in dollars vergelijken?

Niet rechtstreeks. Controleer valuta en prijsgrondslag apart en gebruik alleen een afgesproken conversie. Een prijs per karaat is geen totaalbedrag en verschillende valuta vormen zonder conversie geen betekenisvol gezamenlijk bedrag.

### Wanneer mag de externe voorraadfeed weer aan?

Nadat regels en uitsplitsingen zijn gecontroleerd, blokkerende verschillen opgelost zijn en verantwoordelijken akkoord gaven op de juiste export. Controleer eerst de publicatievelden in een proefuitvoer wanneer dat mogelijk is. Geef geen verkeerde status vrij omdat de aantallen kloppen.
