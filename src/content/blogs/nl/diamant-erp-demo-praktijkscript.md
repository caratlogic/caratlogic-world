## Samenvatting

Gebruik een afgeschermde proefomgeving en laat je eigen medewerkers drie fictieve diamanten behandelen. Begin met drie beschikbare stenen, zet twee op een uitgaande memo, accepteer de retour van één steen en maak een factuur voor de goedgekeurde andere steen. Vergelijk na iedere stap wat voorraadbeheer, verkoop en een koper daadwerkelijk mogen zien. Controleer niet alleen of knoppen aanwezig zijn, maar ook of de bijbehorende voorraadstatus klopt en gevoelige velden buiten de kopersexport blijven.

Plan voor dit voorbeeld 45 tot 60 minuten. Leg vooraf de verwachte uitkomsten vast, noteer per stap welk bewijs je hebt gezien en sluit af met geslaagd, voorwaardelijk of onvoldoende. Als je een handeling niet kon uitvoeren, beoordeel haar dan niet alsof zij is geslaagd.

## Spreek vooraf af wie wat daadwerkelijk doet

Een demo wordt nuttig als de leverancier niet de enige persoon is die het systeem bedient. Vraag vooraf om een oefenomgeving waarin je proefgegevens mag invoeren zonder echte facturen, klantberichten of voorraadberichten te verzenden. Laat iemand van voorraadbeheer de stenen en hun status controleren, iemand van verkoop het verkoopproces doorlopen en iemand van finance het resultaat beoordelen. Gebruik testaccounts met verschillende rechten. Als een leverancier alleen een beheerdersaccount kan tonen, noteer dan passende rechten als onbewezen onderdeel.

Verdeel de tijd bijvoorbeeld in tien minuten voor de uitgangssituatie, tien minuten voor de uitgaande memo, tien minuten voor de gedeeltelijke retour, tien minuten voor facturatie en export, en vijf tot twintig minuten voor uitzonderingen en beoordeling. Die verdeling is een voorbeeld. Houd bij beperkte tijd de minder belangrijke extra rondleiding korter in plaats van de controles van retour en export te schrappen. Juist daar verandert wat een koper te zien krijgt.

Vraag ook wie observaties vastlegt en wie na afloop eigenaar is van een open punt. Gebruik per controle een korte notitie met testaccount, tijd, identificatie, verwachte uitkomst en waarneming. Verklaar vooraf welk scherm of document daarbij als bewijs telt. Een leverancier die toont waar je iets in theorie kunt instellen, heeft nog niet aangetoond dat de ingestelde rol onder normale omstandigheden het verwachte resultaat levert.

Maak duidelijk welke functies buiten deze demo vallen. Bijvoorbeeld: je test de drie voorraadrecords en één verkoopcyclus, maar geen migratie van jaren historie, koppeling met de echte boekhouding of live publicatie naar een marktplaats. Dergelijke zaken krijgen apart een eigenaar en een vervolgproef. Deze afbakening beschermt ook de betrouwbaarheid van het resultaat: een afgerond onderdeel mag niet worden aangevinkt op basis van iets wat alleen genoemd is.

## Zet drie herkenbare stenen klaar

Gebruik voor DEMO-084 steen A van 1,02 ct, steen B van 0,80 ct en steen C van 1,20 ct. Geef iedere steen een unieke, fictieve voorraadcode. Sla enkele kenmerken op die verkoop in werkelijkheid gebruikt, zoals vorm, gewicht en locatie. Gebruik als testpersoon een fictieve koper en als leveranciersreferentie een herkenbare testwaarde. Je hoeft geen bestaande klantnamen, echte kostprijzen of rapportbestanden mee te nemen om te zien welke waarden op een scherm of in een export verschijnen.

Als import deel uitmaakt van het toekomstige dagelijks werk, lever dan de drie records aan als kleine CSV. Vraag de medewerker om de kolommen te koppelen en laat die controleren dat ieder gewicht en iedere voorraadcode exact zijn overgenomen. Bekijk ook een code met een begin­nul, als je zulke codes gebruikt. De voorraadcontrole moet onderscheid kunnen maken tussen drie ingelezen rijen en drie werkelijk verschillende, correct geïdentificeerde stenen. Als import niet getoond kan worden, zet dat apart op de lijst en begin de transactietest met drie gecontroleerde testrecords.

Leg de uitgangssituatie vast met een voorraadweergave onder de verkooprol: A, B en C zijn alle drie vrij om aan te bieden. Controleer dezelfde records met voorraadbeheer. De schermen mogen per rol verschillende kolommen tonen, maar mogen elkaar niet tegenspreken over de beschikbaarheid voor dit scenario. Controleer ieder record op de interne code, niet alleen op gewicht of een foto. Geef een eventueel eerder opgeslagen export een duidelijke aanduiding als nulmeting; die export is later geen actuele bron.

| **Controlepunt** | **A, 1,02 ct** | **B, 0,80 ct** | **C, 1,20 ct** |
|---|---|---|---|
| Nulmeting | Beschikbaar | Beschikbaar | Beschikbaar |
| Na uitgaande memo voor A en B | Op memo, niet vrij | Op memo, niet vrij | Beschikbaar |
| Na retourregistratie van B, vóór acceptatiecontrole | Op memo, niet vrij | Nog niet vrijgegeven | Beschikbaar |
| Na geaccepteerde retour van B | Op memo, niet vrij | Beschikbaar | Beschikbaar |
| Na factuur voor goedgekeurde A | Gefactureerd, niet vrij | Beschikbaar | Beschikbaar |

Het schema maakt de bedrijfsverwachting zichtbaar. Een leverancier kan andere statusnamen gebruiken, zolang het gedrag en de relatie tussen dossier en voorraad aantoonbaar hetzelfde doel dienen. Noteer welke stap een statuswijziging vastlegt, en welke stap hoogstens een concept of voorstel maakt. Als een product het verschil niet afschermt, beoordeel dan of een aantoonbaar beheerste aanvullende procedure aan jouw eisen voldoet.

## Zet A en B op een uitgaande memo

Laat verkoop of voorraadbeheer, afhankelijk van je taakverdeling, één uitgaande memo opstellen voor A en B. Gebruik de herkenbare referentie DEMO-084 en controleer de twee regels voordat ze worden vastgelegd. Kijk wie de stap mag bevestigen en hoe een tweede medewerker ziet dat dit is gebeurd. Als een conceptmemo nog niet als uitlevering mag tellen, verifieer dan dat je concept en bevestigde memo niet door elkaar haalt.

Open daarna de voorraad onder de verkooprol. A en B mogen daar niet meer als vrije voorraad voor een volgende koper verschijnen. C blijft beschikbaar. Laat een medewerker uit een nieuwe sessie dezelfde controle uitvoeren en kijk ook wat een vóór vastlegging geopend zoekresultaat toont. Als een oudere weergave niet onmiddellijk ververst wordt, bepaal dan of de medewerker dat kan herkennen en weet waar de actuele toestand te controleren is. De uitkomst wordt niet betrouwbaar door een exportscherm met een handmatig filter dat bij productie normaal niet wordt gebruikt.

Leg vast hoe je een tweede poging beoordeelt zonder iets in de liveomgeving te doen. Vraag bijvoorbeeld om een gesimuleerde herhaalde bevestiging of een eerder afgeronde actie opnieuw te openen. Controleer welke referentie, meldingen en wijzigingsinformatie een gebruiker ziet. Wil je alleen vaststellen dat een herhaalde aanvraag herkenbaar is, dan hoeft geen productiehandeling plaats te vinden. Is het testresultaat niet aantoonbaar, noteer dat in plaats van bescherming tegen dubbele verwerking te veronderstellen.

Neem ook de kopersblik mee tijdens deze fase. Laat een toegestane uitdraai maken voor vrije voorraad, bijvoorbeeld als afgeschermd voorbeeld. C kan voor dit scenario verschijnen, A en B niet. Een bestand dat A of B als vrij vermeldt faalt op deze controle, ook wanneer het voorraadscherm een correcte tekst toont. Het daadwerkelijke materiaal waarop verkoop of de koper handelt, hoort bij de beoordeling.

## Verwerk B gedeeltelijk retour en controleer vóór vrijgave

Laat de testkoper B teruggeven terwijl A op dezelfde memo uitstaat. Open de oorspronkelijke memo op referentie, kies alleen de regel van B en controleer dat A niet per ongeluk ook wordt gesloten. Vergelijk de memo en voorraad na de registratie. De retour van één regel is niet hetzelfde als afronding van het hele document. Het moet mogelijk zijn om de resterende regel en de positie van B terug te vinden.

B komt pas weer in de vrije voorraad nadat de afgesproken controle is geaccepteerd. In werkelijkheid kan voorraadbeheer bijvoorbeeld code, rapportnummer, verpakking of toestand controleren; kies voor deze demo wat in jouw procedure relevant is. Het precieze label van de tussenstatus is minder belangrijk dan het gevolg: iemand die een actuele kopersexport opent mag B nog niet ten onrechte als inzetbaar beschouwen. Kijk naar het moment vóór en het moment na acceptatie; niet uitsluitend naar het eindscherm.

Na acceptatie is B beschikbaar, A niet vrij en C nog steeds beschikbaar. Bewaar een klein bewijsstuk van beide meetmomenten, bijvoorbeeld een gecontroleerde statuslijst en de memo met de retourregel. Als de leverancier een handmatige tussenstap voorschrijft, laat een medewerker die zonder mondelinge hints uitvoeren. Vraag of de volgende medewerker de goedkeuring kan terugvinden en welke rol een foutieve vrijgave mag corrigeren.

Een bruikbare proef maakt ook fouten zichtbaar die bij een keurige rondleiding niet voorkomen. Stel bijvoorbeeld vóór definitieve registratie dezelfde retourregel een tweede keer voor en laat zien hoe de medewerker kan herkennen dat de steen al is behandeld. Beoordeel dat in de afgeschermde omgeving, zonder echte documenten of berichten te produceren. Leg de waargenomen waarschuwing of handmatige controle vast. Maak geen uitspraak over automatische beveiliging als die niet aantoonbaar is getest.

## Factureer alleen goedgekeurde A en bekijk de uitkomst per rol

Maak vanuit de memo een factuur voor de goedgekeurde A. Controleer of de gefactureerde regel naar de juiste steen en het oorspronkelijke dossier terugleidt. B hoort niet op deze factuur en telt na correcte vrijgave mee als beschikbare steen. C is niet betrokken geweest bij de memo of factuur. Bekijk vervolgens opnieuw zowel de status in voorraadbeheer als de lijst waarmee verkoop klanten benadert.

Laat finance het testdocument en de benodigde interne velden controleren. Laat daarna een andere gebruiker in de verkooprol een voor kopers bestemde export maken. Die export mag alleen de overeengekomen velden tonen: bijvoorbeeld code, gewicht en kenmerken, maar geen inkoopkosten of leveranciersnamen. A mag als gefactureerde steen niet als vrij aangeboden worden; B en C kunnen, na de geslaagde vrijgavecheck, wel voor de gekozen lijst in aanmerking komen. Open het werkelijke bestand en bekijk de kolommen zelf.

Een afgeschermde sjabloonproef telt alleen wanneer je uitgaat van de rol die de bestandsgeneratie normaal mag uitvoeren. De beheerder mag aan bepaalde gegevens kunnen komen die verkoop nooit mag delen. Controleer daarom of een rol alleen het gewenste sjabloon gebruikt of ook via een andere exportweg ongepaste velden kan meenemen. Test uitsluitend de toegestane handelingen die onderdeel uitmaken van het eigen werkproces. Een geslaagde uitdraai onder één rol biedt geen bewijs dat andere rollen of sjablonen eveneens correct zijn ingesteld.

## Laat een volgende medewerker het dossier terugvinden

Voeg aan het eind een korte overdracht toe. Laat een collega die niet bij de eerdere invoer was, beginnen met alleen de referentie van DEMO-084 en de drie voorraadcodes. Vraag die persoon om uit te leggen welke twee stenen op de memo stonden, welke is teruggekeerd en welke is gefactureerd. De medewerker hoeft de oplossing niet te raden aan de hand van de toelichting van de leverancier. Het systeem en het toegestane dossier moeten samen genoeg informatie geven voor een navolgbaar antwoord.

Start die controle vanuit twee verschillende plaatsen. Laat voorraadbeheer eerst vanuit de memo naar de betrokken stenen gaan, en laat finance vanuit de factuur teruggaan naar de relevante bron. Als de route alleen werkt via een rapport dat een specialist handmatig samenstelt, noteer dan hoeveel extra werk dat oplevert en wie het kan doen wanneer de specialist er niet is. Een verwijzing die op een scherm zichtbaar is maar onder de normale gebruikersrol niet geopend kan worden, is een afzonderlijke waarneming.

Vraag tot slot wat een medewerker zou doen als één verwacht bewijsstuk ontbreekt. Dat kan een ontbrekende retourcontrole zijn, een verkeerd voorraadnummer op een export of een factuur die nog als concept staat. Laat de medewerker uitleggen waar het proces stopt en wie een vervolgactie mag uitvoeren. Een test van een volledige route is pas bruikbaar als de handelaar ook kan aanwijzen welke informatie voldoende is om verder te werken en wanneer hij dat juist niet mag doen.

## Beoordeel de demo op geleverd bewijs

Noteer voor iedere stap geslaagd, voorwaardelijk of onvoldoende. Geslaagd betekent dat de afgesproken rol de stap uitvoerde, de status en de documenten met elkaar overeenkwamen en het bewijs terug te vinden is. Voorwaardelijk kan gelden bij een nog te plannen configuratietest met een duidelijke eigenaar en sluitingscriterium. Onvoldoende is passend bij een fout waarbij een niet-vrije steen als beschikbaar verschijnt, of een koper inkoopkosten ontvangt. Zet een niet-getoonde functie niet automatisch in één van de geslaagde vakken.

Bewaar voor de volgende beoordeling welke gegevens gebruikt zijn, waar de proef plaatsvond en wat de gebruikers feitelijk zagen. Als bij een vervolgproef een afwijking wordt opgelost, herhaal niet alleen de handeling die de fout veroorzaakte. Controleer ook de eerdere en latere statussen; een oplossing voor de kopersexport mag bijvoorbeeld niet verhinderen dat finance nog bij de eigen kosteninformatie kan. Maak één medewerker verantwoordelijk voor de conclusie, zodat een leverancier en handelaar niet elk met een andere versie van de afspraken vertrekken.

[Carat Logic beschrijft voor diamantvoorraad](/nl/features/diamond-inventory) onder andere CSV-kolomkoppeling, het raadplegen van beschikbare voorraad, uitgaande memo’s, gedeeltelijke retouren, facturatie van goedgekeurde regels en configureerbare exports. De beschrijving is een aanleiding om deze stappen in de eigen context te bekijken, geen bewijs van ieder gewenst detail. Vraag bij een [Carat Logic-demo](/nl/contact-us?tab=demo) of je DEMO-084 met de voorziene rollen kunt uitvoeren en bewijs kunt bewaren zonder echte gegevens of transacties te gebruiken.

## Veelgestelde vragen

### Hoeveel tijd moet ik voor dit demoscript reserveren?

Reserveer als voorbeeld 45 tot 60 minuten. Houd tijd vrij om rollen, uitzonderingen en de daadwerkelijke uitvoer te vergelijken, niet alleen om een voorstel te bekijken.

### Waarom zijn drie stenen genoeg voor een eerste test?

Twee stenen kunnen dezelfde memo doorlopen en daarna uit elkaar gaan. De derde blijft beschikbaar en dient als controle dat de handeling geen onbetrokken voorraad wijzigt.

### Moet ik echte gegevens meenemen?

Nee. Met fictieve maar herkenbare codes, een testkoper en proefvelden kun je aantonen of de procedure en de toegangsgrenzen werken.

### Wat controleer ik direct na de uitgaande memo?

Beide memostenen mogen niet meer vrij te offreren zijn. De derde steen blijft beschikbaar. Vergelijk de bron, de verkoopweergave en een relevante kopersexport.

### Wanneer mag een retoursteen weer aangeboden worden?

Pas nadat de afgesproken retourcontrole is geaccepteerd en de juiste status is bevestigd. Een registreeractie en het vrijgeven voor verkoop hoeven niet hetzelfde moment te zijn.

### Hoe test ik dat slechts één steen is gefactureerd?

Vergelijk de factuurregel met de goedgekeurde voorraadcode en de oorspronkelijke memo. Controleer dat de retoursteen en de niet-betrokken steen niet op de factuur staan.

### Hoe merk ik een dubbele invoer op zonder live actie?

Gebruik een afgesproken simulatie in de proefomgeving of bekijk een herhaalde poging vóór definitieve verwerking. Noteer de referentie, zichtbare signalen en de toegepaste controle.

### Welke informatie mag niet in een kopersexport staan?

Beperk de lijst tot goedgekeurde velden. Test expliciet dat interne inkoopkosten en leveranciersinformatie niet verschijnen en dat niet-vrije stenen niet worden aangeboden.

### Kan de demo slagen als een onderdeel niet getoond wordt?

Noem dat onderdeel onbewezen. Is het belangrijk voor je besluit, leg dan een vervolgproef en sluitingscriterium vast voordat je het accepteert.

### Welk bewijs bewaar ik na afloop?

Bewaar de fictieve identificaties, de verwachte en waargenomen statuswaarden, de gebruikte rollen en een toegestane voorbeeldexport of verslag met een opvolgeigenaar.
