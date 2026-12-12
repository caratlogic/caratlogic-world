## Samenvatting

Wissel alleen gegevens uit die het ontvangende systeem nodig heeft en mag verwerken: een stabiel voorraadnummer, goedgekeurde steenkenmerken, een duidelijke beschikbaarheidsstatus en gegevens over de versie. Deel een aanbiedingsprijs alleen met de partner of het account waarvoor de prijs is vrijgegeven. Spreek per veld af welke administratie leidend is en wat ontbrekende waarden of ingetrokken aanbiedingen betekenen. In het fictieve dossier API-058 is ronde natuurlijke diamant D-058 van 1,23 ct beschikbaar in revisie 17 en gereserveerd in revisie 18. Komt revisie 17 pas na revisie 18 aan, laat de ontvanger de gereserveerde status staan. Een herhaling van revisie 18 maakt geen tweede aanbieding of reservering aan.

## Begin met de taak van het ontvangende systeem

Een voorraadkoppeling is nuttig als een andere toepassing betrouwbare gegevens nodig heeft die een medewerker anders telkens opnieuw zou moeten invoeren. Een externe catalogus wil weten welke stenen hij mag tonen. Een intern planningssysteem heeft misschien alleen een actueel aantal en een locatie nodig. Zet niet alle velden uit de diamantvoorraad in één standaarduitvoer voor beide taken. Bepaal wie de ontvanger is, waarvoor de gegevens worden gebruikt en welke velden die ontvanger mag zien of bijwerken.

Begin waar mogelijk met een uitwisseling die alleen leest. Het tonen van een steen of het controleren van een status hoeft de hoofdvoorraad niet te wijzigen. Een verzoek om een steen te reserveren is een andere handeling, met een eigen beoordeling en bevestiging. Als een partner een aanvraag doet, laat die aanvraag pas als reservering gelden wanneer het aangewezen systeem haar heeft aanvaard. Een vraag, een geaccepteerde reservering, een aanbod en een verkoop zijn verschillende werkstappen. Geef de ontvanger geen bevoegdheid voor de volgende stap als die alleen de huidige voorraad hoeft te zien.

Leg vast welk systeem voor elk gegeven het officiële antwoord geeft. De groothandel kan bijvoorbeeld het gewicht en de voorraadstatus beheren, terwijl een verkooptoepassing een lokale weergavenaam onderhoudt. Een lokaal veld mag de gemeten voorraadwaarde niet overschrijven door een terugkerende import. Bespreek ook wie een afwijking ziet en behandelt. Een partner hoeft niet te raden welk systeem correct is als hij tegelijk twee bedragen of statussen ontvangt.

## Leg per veld uit wat wordt bedoeld

Gebruik een stabiel voorraadnummer om dezelfde steen bij volgende uitwisselingen terug te vinden. Leg vast of het nummer alleen binnen één onderneming uniek is, zodat een ontvanger het niet verwart met een vergelijkbare sleutel van een andere bron. Een laboratoriumnummer heeft een ander doel. Als een geautoriseerde ontvanger het mag zien, leg dan de uitgevende instelling en het rapportnummer afzonderlijk vast. Koppel extra rapportgegevens alleen als het document bij de steen hoort en delen is toegestaan. Maak van afwezigheid van het veld geen bevestiging of ontkenning van een rapport.

Spreek bij genormaliseerde kenmerken af wat een waarde en eenheid betekenen. Een gewicht van 1,23 ct mag niet als 1,23 gram worden verwerkt of door een verschil in decimaalnotatie onleesbaar worden. Leg ook vast welke waarden je gebruikt voor de slijpvorm en het onderscheid tussen natuurlijk en andere categorieën. Kies in de gebruikersweergave leesbare woorden, maar laat die niet zelfstandig de betekenis van de bronwaarden veranderen. Een ontvanger die een onbekende waarde ziet, moet die waarde melden of volgens de afspraak behandelen, niet zelf de dichtstbijzijnde categorie kiezen.

Naast de eigenschappen heeft de ontvanger gegevens over de stand nodig. Leg de status en de bronrevisie vast, plus een voor de ontvanger begrijpelijk tijdstip. Gebruik bijvoorbeeld een brontijd in UTC en bewaar het tijdstip van ontvangst als afzonderlijk gegeven. Het ene zegt wanneer de wijziging in de bron is vastgelegd, het andere wanneer de ontvanger haar zag. Gebruik niet simpelweg het meest recente ontvangsttijdstip om te beslissen welke voorraadstand klopt. Een vertraagde update kan later binnenkomen dan een update die in de bron wél nieuwer is.

| **Gegevensgroep** | **Wat kan in de uitwisseling?** | **Welke afspraak is nodig?** |
|---|---|---|
| Identificatie | Stabiele brongebonden voorraad-ID | Niet verwarren met rapport- of partnerreferentie |
| Steenkenmerken | Goedgekeurde waarden en eenheden | Benoem categorieën, precisie en toegestane waarden |
| Beschikbaarheid | Status, bronrevisie en brontijd | Definieer de leidende bron en verwerking van oudere standen |
| Aanbiedingsprijs | Bedrag en valuta, uitsluitend als toegestaan | Afgebakende ontvanger, aanbod en goedkeuring |

## Praktijkvoorbeeld API-058: verwerk een vertraagde voorraadwijziging

In het fictieve dossier API-058 beheert de groothandel een losse ronde natuurlijke diamant met voorraadnummer D-058 en gewicht 1,23 ct. De ontvangende toepassing mag de goedgekeurde genormaliseerde kenmerken tonen. Alleen een bevoegde partner of een account met een passend aanbod mag de aanbiedingsprijs van € 5.200 krijgen. Dat bedrag is geen inkoopkost en is niet vanzelf beschikbaar voor alle ontvangers. Als het prijsveld niet is toegestaan, neem het dan niet op in de uitvoer voor die partij.

In revisie 17 is D-058 beschikbaar. De bron registreert daarna in revisie 18 dat D-058 is gereserveerd. De ontvangende toepassing heeft revisie 18 al verwerkt wanneer revisie 17 alsnog aankomt. Op grond van de afgesproken bronvolgorde slaat de ontvanger deze oude stand over en blijft D-058 gereserveerd. Een tweede ontvangst van dezelfde geaccepteerde revisie 18 verandert de stand niet opnieuw en veroorzaakt geen tweede listing of reservering.

| **Ontvangen stand** | **Al bekende stand** | **Afgesproken verwerking** |
|---|---|---|
| Revisie 18, gereserveerd | Revisie 17, beschikbaar | Nieuwe revisie accepteren; steen niet vrij aanbieden |
| Revisie 17, beschikbaar | Revisie 18, gereserveerd | Verouderde stand overslaan |
| Revisie 18 opnieuw, zelfde inhoud | Revisie 18, gereserveerd | Geen tweede verwerking met nieuwe gevolgen |
| Bericht met ongeldige eenheid | Laatste bevestigde geldige stand | Afwijzen voor beoordeling; geen waarde raden |

De revisie moet uit de afgesproken bron komen en bij de juiste voorraad-ID horen. Een externe toepassing verzint zelf geen hoger revisienummer om een onbekende status te kunnen opslaan. Spreek ook af wat er gebeurt wanneer twee berichten hetzelfde revisienummer maar een verschillende inhoud hebben. Dat is geen onschuldige herhaling. Laat die situatie beoordelen, vergelijk met het leidende dossier en voorkom dat de ontvanger een waarde kiest omdat die het beste uitkomt.

## Maak onderscheid tussen afwezig, leeg en ingetrokken

Een ontbrekend veld kan bij een deelupdate betekenen dat de bestaande waarde niet wijzigt. In een andere vorm van uitwisseling kan afwezigheid juist betekenen dat de waarde niet mag worden geleverd. Een expliciete lege waarde kan aangeven dat iets niet bekend is of dat iets eerder ingevulds moet worden gewist. Leg vast welke betekenis in jouw gegevensafspraak geldt. Gebruik één interpretatie voor dezelfde berichtvorm, zodat een lege prijs niet per ongeluk naar € 0 gaat of een oude partnerprijs onbedoeld zichtbaar blijft.

Een aanbod intrekken is opnieuw iets anders dan een leeg veld. Als D-058 niet meer extern mag worden aangeboden, hoort de ontvanger te kunnen herkennen dat dit artikel uit de actieve selectie verdwijnt, ook als het interne voorraadrecord nog bestaat. Spreek een herkenbare intrekkingsmelding of een gecontroleerde afstemming met een volledige bronselectie af. In het laatste geval moet duidelijk zijn dat de selectie volledig en bruikbaar is voordat ontbrekende artikelen worden verwijderd. Het uitblijven van een bestand of een gedeeltelijk ontvangen lijst bewijst niet dat alle niet geziene stenen zijn ingetrokken.

Definieer ook hoe rapportinformatie wordt behandeld als ze niet is ingevuld. Vermijd automatisering die ‘rapportnummer ontbreekt’ vertaalt naar ‘geen laboratoriumrapport’ of die een oud rapport aan een gewijzigde steen hangt zonder controle. Een inkoper die alleen bevestigde rapportgegevens mag zien, moet vooral een nauwkeurige verklaring krijgen over wat wel en niet is vrijgegeven. De regie over die tekst hoort bij het systeem of team dat de rapportkoppeling beoordeelt.

## Houd interne gegevens buiten de partneruitvoer

Gebruik een expliciete lijst met uitvoervelden per partner en doel. Voor een externe voorraadweergave zijn leveranciersnaam, inkoopkosten en gevoelige klantgegevens doorgaans niet nodig. Laat deze gegevens bij de bron en neem ze niet op in een export die ze pas later probeert te verbergen. De ontvanger helpt niet bepalen wie het bedrag van € 5.200 mag zien door het in zijn scherm te verbergen. Dat bepaalt de gegevensvrijgave voor de ontvanger. Test met minstens twee fictieve accounts wanneer de prijs per account mag verschillen.

Gebruik alleen goedgekeurde testgegevens bij het opzetten of beoordelen van de koppeling. Leg vast welke gegevens door de partner worden ontvangen en welke kopieën voor een storing of afstemming nodig zijn. Een diagnostisch overzicht hoeft geen volledige voorraaduitvoer te bevatten. Gebruik bijvoorbeeld het voorraadnummer, de revisie, het tijdstip en de resultaatcode om een fout te bespreken. Zo kan een medewerker een mislukte verwerking onderzoeken zonder vertrouwelijke commerciële details door meerdere systemen te verspreiden.

## Schrijf op hoe herhalingen en afwijkingen worden afgehandeld

Documenteer welke uitkomsten in de verwerking worden bijgehouden: aanvaard, overgeslagen of afgewezen. Maak bij overslaan duidelijk of het gaat om een oude revisie of een herhaald bericht. Benoem bij afwijzen waarom de stand niet is toegepast en wie de fout beoordeelt. Geef de ontvanger genoeg informatie om gericht terug te gaan naar de bron. Houd de laatst bevestigde stand zichtbaar met een passende waarschuwing als een belangrijke wijziging nog onduidelijk is. Dat is beter dan een fout bericht stilzwijgend door een aannemelijke waarde te vervangen.

Beschrijf daarnaast wat een systeem na een tijdelijke storing opnieuw mag proberen. [HTTP Semantics, RFC 9110, sectie 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) maakt duidelijk dat herhaling van bepaalde verzoeken volgens hun semantiek hetzelfde bedoelde effect kan hebben. Dat is geen belofte dat jouw voorraadproces elke bedrijfshandeling precies één keer uitvoert. Test daarom de herhaling zelf. Kijk niet alleen of het systeem opnieuw antwoordt, maar ook of de ontvanger één aanbieding houdt en of herhaling van een al verwerkte voorraadstatus geen reservering toevoegt.

Spreek af hoe teams verschillen op grotere schaal opsporen. Vergelijk op vaste momenten de actuele, goedgekeurde selectie van de ontvanger met de leidende administratie. Controleer onder meer actieve artikelen, relevante prijzen, status en bekende revisies. Behandel afwijkingen als afzonderlijke dossiers totdat je weet of er een oude stand, een ingetrokken aanbieding of een ongeldige waarde achter zit. Een zorgvuldige vergelijking gaat dus verder dan vragen of twee bestanden evenveel rijen hebben.

## Maak de werkafspraken testbaar voordat je gegevens deelt

Een API-contract beschrijft niet alleen hoe velden heten. Zet erbij welke velden verplicht zijn, welke eenheden gelden, wie de bron beheert, welke versie de ontvanger gebruikt en welke betekenis een wijziging heeft. De [OpenAPI-specificatie](https://spec.openapis.org/oas/) kan helpen bij het vastleggen van werkelijke interfacespecificaties. De keuze voor die documentatie zegt niet dat een bestaand product de hier beschreven koppeling heeft geïmplementeerd. Houd de gemaakte afspraken en het geteste resultaat naast elkaar, zodat verschillen bij een release herkenbaar zijn.

Laat in een interne proef een oudere revisie na een nieuwere aankomen, stuur dezelfde fictieve stand tweemaal en beoordeel een bestand met een ongeldig gewicht. Controleer daarnaast een expliciet ingetrokken aanbieding en een situatie waarin de laatste levering maar gedeeltelijk is aangekomen. Kijk per proef naar de uiteindelijke externe weergave, niet alleen naar een bericht dat als geslaagd werd verwerkt. Zet een partnerprijs in een goedgekeurde proef voor de juiste ontvanger en bevestig dat het veld afwezig is in de proef voor de andere ontvanger.

De [Carat Logic-pagina voor diamantvoorraad](/nl/features/diamond-inventory) beschrijft voorraaddossiers met diamantkenmerken, rapportgegevens en voorraadstatus. De [hoofdpagina van Carat Logic](/nl) noemt koppelingen en API-toegang bij bepaalde mogelijkheden. Dat is geen openbare garantie dat ieder hier genoemd veld, formaat of gedrag al is ondersteund. Leg tijdens een [demo van Carat Logic](/nl/contact-us?tab=demo) vast wat in jouw pakket en voor jouw partner werkelijk beschikbaar is en welke handelingen je moet laten testen voordat je de uitwisseling in gebruik neemt.

## Plan wie bij wijzigingen en storingen beslist

Verdeel de verantwoordelijkheden vóór de eerste levering. Voorraadbeheer bewaakt de betekenis van de status. Verkoop geeft aan wanneer een partnerprijs zichtbaar mag zijn. De beheerder van de koppeling volgt technische afwijkingen op en schakelt het juiste team in als de gegevens niet kloppen. Als die verdeling ontbreekt, kan iemand bij een storing een status handmatig aanpassen zonder te weten dat diezelfde steen al is gereserveerd. Laat een afwijking eerst vastleggen onder het voorraadnummer en betrek de eigenaar van de bronwaarde bij het herstel.

Maak ook een afspraak voor nieuwe velden. Stel dat de ontvanger later een extra rapportdetail of een andere prijsweergave wil gebruiken. Bepaal dan eerst of het veld nodig is en of de ontvanger het mag krijgen. Test de bestaande selectie opnieuw wanneer de gegevensafspraak verandert. Geef niet alle nieuwe velden standaard door omdat de eerste uitwisseling is goedgekeurd. Laat een collega na de proef de eindweergave opnieuw vergelijken met de laatst bevestigde bron. Bewaar de uitkomst naast de documentatie, zodat een volgende medewerker weet welke gedragingen zijn waargenomen en welke alleen als voornemen zijn beschreven.

## Veelgestelde vragen

### Wat wisselt een diamantvoorraad-API minimaal uit?

Een stabiel voorraadnummer en de goedgekeurde gegevens voor de taak van de ontvanger. Voor een beschikbaarheidsoverzicht zijn daarnaast een eenduidige status en afgesproken versie- en tijdgegevens belangrijk.

### Is het laboratoriumnummer een goed voorraadnummer?

Niet als vervanging voor de eigen stabiele voorraad-ID. Bewaar het rapportnummer en de instelling apart en deel die details alleen wanneer de relatie met de steen en de vrijgave zijn gecontroleerd.

### Moet de voorraadkoppeling schrijfrechten hebben?

Nee. Begin waar mogelijk met lezen. Een aanvraag om de voorraad te wijzigen of iets te reserveren heeft een afzonderlijke afspraak, een bevoegde verwerking en een bevestigde uitkomst nodig.

### Hoe verwerk ik revisie 17 na revisie 18?

Sla de oudere stand over nadat je hebt gecontroleerd dat beide bij hetzelfde artikel en dezelfde bron horen. In API-058 blijft D-058 gereserveerd.

### Wat doe ik als revisie 18 een tweede keer aankomt?

Verwerk dezelfde geaccepteerde inhoud niet als een nieuwe bedrijfshandeling. Controleer dat er geen extra aanbod of reservering ontstaat door de herhaling.

### Waarom leg ik brontijd en ontvangsttijd apart vast?

De brontijd beschrijft de wijziging in het leidende systeem. De ontvangsttijd toont wanneer de partner die zag. Dat onderscheid helpt bij vertraagde of in andere volgorde ontvangen berichten.

### Mag een ontvanger afleiden dat een ontbrekende prijs nul is?

Nee. Leg de betekenis van afwezigheid en expliciet lege waarden vast. Laat een prijs zonder afgesproken bron of goedkeuring niet door een verzonnen standaardwaarde vervangen.

### Hoe geef ik aan dat een steen niet meer aangeboden mag worden?

Gebruik de overeengekomen intrekkingsmelding of vergelijk met een bewezen volledige, actuele bronselectie. Behandel een mislukte levering niet als bewijs dat alle ontbrekende artikelen weg moeten.

### Moeten leveranciersnamen en inkoopkosten mee naar de partner?

Niet voor dit doel. Bouw de uitvoer op uit expliciet toegestane velden en houd leveranciersgegevens, inkoopkosten en gevoelige klantgegevens buiten de gedeelde set.

### Bewijst geslaagde verwerking dat de voorraad klopt?

Nee. Controleer het uiteindelijke artikel en de gepubliceerde weergave en vergelijk op afgesproken momenten met de leidende bron. Een melding van succes vertelt niet vanzelf of elk veld op de juiste plek is verschenen.
