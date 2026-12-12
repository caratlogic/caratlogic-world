## Samenvatting

Een **ouderdomsanalyse van debiteuren** verdeelt openstaande facturen op een peildatum naar het aantal dagen sinds de vervaldatum. Gebruik het openstaande saldo na verwerkte, aan de factuur toegewezen betalingen en creditnota’s. In het fictieve voorbeeld AR-044 staat op 30 november 2026 **€ 12.600 open**, waarvan **€ 5.100 vervallen** en **€ 3.900 vervallen én onbetwist**. De oudste onbetwiste post van € 900 vraagt een interne escalatie omdat een betaaltoezegging niet is nagekomen. Een grotere post van € 3.000 vraagt reguliere opvolging, terwijl een betwiste post van € 1.200 eerst bewijs van levering vergt. Een nog niet vervallen bedrag van € 7.500 blijft buiten het totaal aan achterstallige posten. Het rapport helpt werk verdelen; het bepaalt niet automatisch welke incassomaatregelen passend zijn of wanneer geld daadwerkelijk binnenkomt.

## Een lijst met bedragen is nog geen opvolgplan

Op maandagochtend ziet de financiële administratie vier openstaande facturen. De grootste post is nog niet vervallen. Voor de oudste post zou de koper vorige week betalen, maar er staat geen toegewezen betaling. Een ander dossier is betwist: de koper stelt dat de levering niet volledig was. Wie alleen op bedrag of alleen op leeftijd sorteert, mist het verschil tussen een routinevraag, een nodig bewijsstuk en een gebroken afspraak.

Een ouderdomsanalyse maakt eerst zichtbaar **wat op de peildatum verschuldigd en nog niet voldaan was**. Daarna bepaal je per post welke actie de volgende stap dichterbij brengt. Dat kan een interne controle zijn, het verzamelen van een pakbon, een gesprek over een gemiste afspraak of reguliere opvolging door de accountbeheerder. Zet vooraf vast wie de volgende stap zet en wanneer het dossier weer op de agenda komt. Anders blijft een opmerking als ‘navragen’ in het rapport staan zonder eigenaar.

Dit is een analyse van vorderingen op klanten, geen overzicht van de leeftijd van diamanten in de kluis. Voorraadouderdom telt hoelang goederen worden aangehouden; debiteurenouderdom telt hoelang een openstaande betalingsverplichting over de overeengekomen vervaldatum is. Een diamant kan maanden in voorraad hebben gelegen maar gisteren voor het eerst zijn gefactureerd. Voor de opvolging van die factuur geldt de vervaldatum, niet de inkoopdatum van de steen.

## Kies één peildatum en reken vanaf de vervaldatum

Leg eerst de peildatum vast en gebruik in deze methode dezelfde datum voor de saldi en de indeling naar dagen. Het [rapportvoorbeeld van Microsoft Learn](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/customer-aging) laat zien waarom dat expliciet moet: het maakt onderscheid tussen de afkapdatum van het saldo en de datum voor de ouderdomsindeling, en biedt onder meer de vervaldatum als grondslag. Dat onderscheid kun je voor andere rapportages nodig hebben. Hier vallen de twee data bewust samen, zodat er geen discussie ontstaat over een betaling die wel in de saldokolom staat maar volgens een oudere peildatum nooit gezien kon zijn.

Trek de vervaldatum af van de peildatum en tel alleen een positief verschil als achterstallige dagen. Is de factuur vandaag verschuldigd, dan is het verschil nul. Ligt de vervaldatum in de toekomst, dan is de post nog niet vervallen. Werk bijvoorbeeld met de klassen **niet vervallen of vandaag verschuldigd**, **1–30**, **31–60**, **61–90** en **91 dagen of meer**. Spreek af of je hele kalenderdagen gebruikt; de berekening in dit artikel gebruikt kalenderdagen. De grenzen van de klassen zijn interne rapportagekeuzes, geen juridische termijnen.

Een ontbrekende vervaldatum is een uitzondering, geen bewijs dat de post nog niet vervallen is. De administratie moet dan de geldende betaalvoorwaarde en de juiste referentiedatum controleren. Is na facturatie een nieuwe afspraak gemaakt, kijk dan of die de formele vervaldatum daadwerkelijk heeft gewijzigd of alleen een losse betaaltoezegging is. Een toezegging kun je apart registreren en opvolgen. Als je die zonder onderbouwing als nieuwe vervaldatum invoert, verberg je achterstalligheid en loopt de vergelijkbaarheid met het vorige rapport terug.

## Bereken wat per factuur werkelijk nog openstaat

Begin met uitgegeven facturen die op de gekozen peildatum in de administratie stonden. Verminder het factuurbedrag met geboekte en toegewezen creditnota’s en met bevestigde, aan de factuur toegewezen betalingen die bij de peildatum horen. Het openstaande saldo kan daardoor duidelijk lager zijn dan het bedrag op de oorspronkelijke factuur. Toon waar mogelijk zowel het factuurnummer als het herleidbare saldo. Dan kan een collega in een gesprek teruggrijpen op het juiste dossier in plaats van een bedrag opnieuw uit een pdf over te typen.

Een ontvangst die wel binnen is maar niet aan een factuur is toegewezen, vraagt een andere controle. Zet die apart in een aansluitingslijst en onderzoek bij welke openstaande post de betaling hoort. Verlaag niet op basis van een vermoeden het saldo van de oudste factuur. Controleer zo’n mogelijke ontvangst ook vóór klantcontact. Anders kan het rapport boekhoudkundig nog een openstaand bedrag tonen terwijl een gesprek over achterstand misplaatst zou zijn. Laat een betwiste korting of een conceptcreditnota eveneens apart staan totdat de administratie de verwerking kan onderbouwen.

Gebruik een consistente grondslag. AR-044 gaat over openstaande factuursaldi in euro’s, niet over omzet exclusief belasting of over de kostprijs van de verzonden goederen. Houd bij meerdere valuta de oorspronkelijke bedragen en eenheden zichtbaar. Wie voor intern gebruik een totaalbedrag in één rapportagevaluta toont, moet ook de omrekenmethode en datum vastleggen. Een verzameling euro-, dollar- en pondbedragen optellen zonder conversie lijkt overzichtelijk, maar levert geen bedrag op waarmee een team zinvol kan werken.

## AR-044: vier facturen, drie vervallen, verschillende volgende stappen

Op **30 november 2026** heeft een fictieve diamanthandel vier openstaande facturen in euro’s. Factuur A bedroeg € 4.800. Een bevestigde en toegewezen betaling van € 1.800 is verwerkt, waardoor € 3.000 openstaat. Voor B bestaat een geschil over de levering. D is geldig en onbetwist, maar de afgesproken betaling is uitgebleven. Factuur C is nog niet vervallen. Er is geen wisselkoersberekening nodig.

| **Factuur** | **Vervaldatum** | **Dagen op 30 november 2026** | **Openstaand** |
|---|---|---|---|
| A | 20 november 2026 | 10 dagen vervallen | € 3.000 |
| B | 15 oktober 2026 | 46 dagen vervallen | € 1.200 |
| C | 5 december 2026 | Niet vervallen | € 7.500 |
| D | 20 augustus 2026 | 102 dagen vervallen | € 900 |

Het totale openstaande saldo is **€ 12.600**: € 3.000 + € 1.200 + € 7.500 + € 900. De vervallen posten A, B en D komen op **€ 5.100**. Het betwiste saldo van B blijft financieel openstaan zolang er geen geldige, verwerkte correctie is. Voor de werklijst is het wel nuttig dat saldo apart te markeren. Zonder de betwiste € 1.200 resteert **€ 3.900** aan onbetwiste vervallen posten, namelijk A en D. De € 7.500 van C telt mee in het totale openstaande bedrag, maar niet in de vervallen posten.

De oudste post is niet het grootste directe saldo. Voor D is het uitblijven van een eerder toegezegde betaling reden voor een **interne beoordeling** door de verantwoordelijke voor debiteurenopvolging. Die controleert de afspraak, eventuele niet-toegewezen betalingen en de dossierstatus voordat een vervolgstap wordt vastgesteld. Dit is geen automatische sanctie. Voor A krijgt de accountbeheerder de reguliere opvolging van het grotere, onbetwiste saldo. Een volgende controle gaat over het resterende bedrag, niet over de reeds betaalde € 1.800.

B vraagt een ander soort werk. De eigenaar van het geschil zoekt de juiste pakbon en het bewijs van aflevering en legt vast wat de klant precies betwist. Het dossier blijft zichtbaar als vervallen, maar krijgt niet simpelweg dezelfde vervolgactie als A. C blijft als niet vervallen in het overzicht. Bij zo’n groot saldo kan de accountbeheerder desgewenst vóór de vervaldatum intern verifiëren of de juiste factuurgegevens bekend zijn en of de klant het document heeft ontvangen. Dat is een voorzorg, geen achterstalligheidsmelding.

## Zet prioriteit om in een eigenaar en een concrete handeling

Begin bij posten die een beslissing vragen, zoals een gemiste toezegging of een aanzienlijke onbetwiste achterstand. Bepaal per post wie het beste toegang heeft tot de benodigde informatie. De financiële administratie kan de boekingen controleren, de accountbeheerder kent de commerciële afspraak en de logistieke collega beschikt over stukken over aflevering. Als niemand eigenaar is, kan ieder van hen aannemen dat een ander bezig is met de opvolging.

Scheid in de werklijst de **eigenaar**, de **volgende handeling** en de **controledatum**. ‘Accountbeheerder controleert toepasselijke factuur en noteert overeengekomen betaalmoment’ is uitvoerbaar. ‘Debiteur opvolgen’ zegt niet wat er moet gebeuren. Voor een betwiste levering is het verschil nog belangrijker. ‘Magazijn stelt bewijs samen; dossierhouder vergelijkt zendingsgegevens met de betwiste regel’ voorkomt een betalingsvraag waarop de koper alleen dezelfde klacht kan herhalen.

Maak gevoelige informatie toegankelijk voor de mensen die ze nodig hebben, niet voor iedereen die de totaalcijfers bekijkt. Het teamoverzicht kan de categorie en de eigenaar tonen, terwijl contractgegevens, correspondentie en stukken bij de juiste dossierhouder blijven. Gebruik zo nodig één gedeelde dossierverwijzing in plaats van stukken over en weer te sturen. Zo kunnen verkoop en administratie samenwerken zonder dat losse kopieën verschillende statussen of betaaldata gaan bevatten.

Sluit een taak pas af wanneer duidelijk is wat er werkelijk veranderde. Een toegezegde betaling is geen ontvangen betaling. Een gevonden pakbon is niet automatisch een opgelost geschil. Als een dossier is afgehandeld, leg vast welk bewijs en welke verwerking daarbij horen. In het volgende overzicht moet de status aansluiten op de administratie, niet alleen op de herinnering van wie het laatste gesprek voerde.

## Houd memo’s, betalingen en maandrapportages uit elkaar

In de diamanthandel kan een koper losse stenen of een partij ter beoordeling ontvangen onder een memo-afspraak. Als er in die situatie nog geen verkoopfactuur is uitgegeven en geen vordering uit een gefactureerde verkoop is ontstaan, hoort de waarde van die goederen niet in deze lijst met openstaande facturen. Wel wil je apart weten bij wie de goederen zijn, sinds wanneer en onder welke terugleverafspraak. Een niet-teruggebrachte steen en een niet-betaalde factuur verdienen allebei aandacht, maar vragen andere antwoorden en documenten.

Ook een weekoverzicht van vandaag mag de afgesloten maand niet geruisloos herschrijven. Stel dat een betaling op 2 december is bevestigd en toegewezen. In de volgende actuele stand kan het saldo dalen; in de stand op 30 november blijft de post open als de betaling volgens de gehanteerde verwerking na de afkapdatum valt. Bewaar een reproduceerbare momentopname en noteer welke datum als grens is gebruikt. Zet bij verschillen in de brongegevens eerst uiteen of het gaat om een nieuwe gebeurtenis of een correctie van informatie die op de oorspronkelijke peildatum al van toepassing was.

Vergelijk maandcijfers niet zonder te controleren wat er in de populatie veranderde. Nieuwe facturen kunnen het totale openstaande saldo verhogen terwijl oude achterstanden juist dalen. Een grote betwiste post kan in de volgende leeftijdsklasse terechtkomen zonder dat er iets aan de inhoud van het geschil is veranderd. Gebruik daarom naast de totalen de overgang van concrete dossiers: nieuwe achterstand, opvolging uitgevoerd, geschil opgelost of betaling verwerkt. Een ouderdomsrapport blijft een momentopname. Het geeft geen betrouwbare betaaldatum, rechtvaardigt niet op zichzelf een afboeking en vervangt geen afzonderlijke beoordeling van kredietrisico.

## Controleer het rapport voordat je erop stuurt

Spreek af hoeveel openstaande acties het team per week kan behandelen. Een korte lijst met goed voorbereide dossiers is bruikbaarder dan een lange rij herinneringen zonder controle van de broninformatie. Plan ook tijd voor posten zonder vervaldatum en voor niet-toegewezen ontvangsten. Die leveren niet onmiddellijk een incassoactie op, maar zodra ze zijn uitgezocht, kan de volgorde van de overige dossiers veranderen.

Kies voor de eerste controle steeds een paar herkenbare voorbeelden. Laat een collega zelf de vervaldatum, betaling en restschuld herleiden van een deels betaalde factuur. Controleer een factuur die op de peildatum juist vervalt om te zien of die niet ten onrechte in de eerste leeftijdsklasse valt. Pak daarna een ontbrekende vervaldatum en een ontvangst die nog niet is gekoppeld. Als het rapport deze laatste twee gevallen stilzwijgend als normale posten verwerkt, levert het waarschijnlijk onnodige opvolgacties op.

Vraag ook wie administratieve fouten herstelt en wie beslist over vervolgstappen bij een geschil. Dit onderscheid voorkomt dat een operationele werklijst ongemerkt het speelveld van beoordeling, commerciële afspraken en fiattering overneemt. Wie een totaal aan het management presenteert, kan laten zien hoeveel voor routineopvolging beschikbaar is, hoeveel eerst dossierwerk vraagt en welk bedrag nog niet vervallen is. Gebruik hiervoor naast de ouderdom altijd een aparte status, geen schijnprecisie in een schatting van wat uiteindelijk wordt ontvangen.

[Carat Logic beschrijft bij financiële processen](/nl/features/invoicing-transactions) onder meer verkoopfacturen, creditnota’s, klantensaldi en het toewijzen van betalingen aan openstaande facturen. Dat zijn bronnen voor de gegevens die je nodig hebt bij een ouderdomsanalyse. Neem naar een [demo van Carat Logic](/nl/contact-us?tab=demo) een geanonimiseerd voorbeeld mee met een deelbetaling, een betwiste levering en een nog niet vervallen factuur. Laat dan zien welke velden en uitzonderingen je in de gewenste export nodig hebt en vraag welke inrichting of aanvullende rapportage daarvoor vereist is.

## Veelgestelde vragen

### Wat is een ouderdomsanalyse van debiteuren?

Een ouderdomsanalyse verdeelt openstaande debiteurenposten op een peildatum over perioden. Voor de opvolging van betalingen deelt deze methode de posten in volgens de afgesproken vervaldatum.

### Gebruik je de factuurdatum of de vervaldatum?

Gebruik de vervaldatum om achterstallige dagen te meten. De factuurdatum kan nodig zijn om de overeengekomen termijn te controleren, maar is niet hetzelfde als de datum waarop de klant moet betalen.

### Is een vandaag vervallende factuur meteen achterstallig?

Niet in deze dagindeling. Het verschil tussen peildatum en vervaldatum is nul. Een positief aantal dagen ontstaat pas na de vervaldatum.

### Klopt het dat AR-044 € 12.600 open heeft en € 5.100 vervallen?

Ja. De € 12.600 bevat ook de nog niet vervallen € 7.500 van factuur C. De andere drie facturen zijn vervallen en tellen samen op tot € 5.100, waarvan € 3.900 onbetwist.

### Hoe verwerk je een deelbetaling?

Trek het toegewezen, bevestigde bedrag af van het te betalen factuursaldo op de peildatum. Voor A resteert € 3.000 na een toegewezen betaling van € 1.800 op de factuur van € 4.800.

### Telt een betwiste factuur mee?

Een geboekt openstaand saldo blijft zichtbaar zolang het niet is vereffend of gecorrigeerd. Markeer het wel als betwist en geef het bewijs- en overlegwerk een eigen eigenaar.

### Wat doe je als de vervaldatum ontbreekt?

Zet de factuur op een uitzonderingslijst en controleer de afgesproken termijn en bron. Ga niet uit van de factuurdatum en plaats de post niet automatisch bij niet vervallen bedragen.

### Moet je altijd de oudste factuur als eerste behandelen?

Nee. Een hoge achterstand kan urgent zijn, maar kijk ook naar eerdere toezeggingen, bevestigde gedeeltelijke betalingen, geschillen en mogelijke fouten. Die bepalen samen de nuttigste volgende actie.

### Neem je diamanten op memo mee in het debiteurenoverzicht?

Niet als de goederen nog niet zijn omgezet in een gefactureerde verkoop en er dus geen openstaande verkoopfactuur is. Houd de locatie, houder en retourafspraken van die goederen apart bij.

### Voorspelt dit rapport hoeveel geld er binnenkomt?

Nee. Het laat zien wat op de peildatum openstaat en hoe lang het al vervallen is. Gebruik een afzonderlijke kasplanning en onderbouwde betaalinformatie als je ontvangsten wilt inschatten.
