## Samenvatting

Een gewone pdf-factuur is gemaakt om te lezen. Een gestructureerde e-factuur bevat afgesproken gegevensvelden die de ontvanger rechtstreeks kan verwerken, zoals factuurnummer, valuta, hoeveelheid en eenheidsprijs. Dat kan overtypen voorkomen, maar het maakt een verkeerde verkoopeenheid niet vanzelf zichtbaar. Bij een diamant die per karaat wordt verkocht en een robijn die per stuk wordt verkocht, moeten order, geaccepteerde memoregels en factuurregel hetzelfde betekenen. Houd technisch transport, gegevensvalidatie, goedkeuring door de koper en betaling apart. Met het fictieve voorbeeld INV-029 en het werkblad hieronder kun je die verschillen voor je eigen proces testen.

## Kijk naar de inhoud, niet naar het pictogram

Een verkoper opent de pdf van een factuur. De diamant staat op de juiste regel, de omschrijving klopt en het bedrag is hetzelfde als in de order. Bij de koper staat de factuur intussen in een werkvoorraad voor verschillen. Het probleem is niet het zichtbare bedrag: de ingelezen gegevens zeggen dat 1,20 stuks zijn gefactureerd, terwijl de inkoper 1,20 karaat had bevestigd. Wie alleen de bijgevoegde pdf bekijkt, ziet die afwijking niet.

Een gewone pdf kan prima leesbaar en doorzoekbaar zijn. Je kunt er tekst uit kopiëren, er kan een digitaal archief van bestaan en de ontvanger kan de gegevens met herkenningssoftware proberen uit te lezen. Dat is niet hetzelfde als een factuur waarvan beide systemen de betekenis van elk overeengekomen veld kennen. De [Europese Commissie legt uit wat e-facturering inhoudt](https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108851/What%2Bis%2BeInvoicing). Voor deze vergelijking bedoelen we met een e-factuur een gestructureerde factuur, niet zomaar een document dat digitaal wordt toegestuurd.

Het omgekeerde verdient ook aandacht: een bestand dat eruitziet als een pdf kan wel degelijk gestructureerde gegevens bevatten. Frankrijk noemt in de [uitleg van de belastingdienst](https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique) onder meer Factur-X. Dat is een hybride formaat met een leesbare weergave en gestructureerde XML-gegevens. Controleer welk onderdeel de ontvangende toepassing verwerkt en of de koper de gekozen combinatie accepteert. Een losse pdf aan een e-mail toevoegen maakt die bijlage niet hybride. Andersom bewijst een hybride formaat nog niet dat het document via de vereiste route is uitgewisseld.

## Wat verandert er in de dagelijkse afhandeling?

| **Vraag** | **Gewone pdf per e-mail** | **Gestructureerde e-factuur** |
|---|---|---|
| Wie leest de regels? | De ontvanger leest of herkent tekst en neemt gegevens over | De toepassing leest velden volgens de gekozen afspraak |
| Hoe vindt de factuur de koper? | Via een afgesproken inbox of portaal | Via geverifieerde aansluitgegevens of een voorgeschreven platform |
| Wat is een inhoudelijke controle? | Vergelijk de leesbare regels met order en levering | Valideer de gegevens en vergelijk hun betekenis met dezelfde bronnen |
| Wat bewaren we? | Het oorspronkelijke document plus relevante verzend- en verwerkingsgegevens | Het aangeleverde gestructureerde document en de bijbehorende gegevens, inclusief een leesversie indien nodig |

Een handmatige pdf-route kan geschikt zijn waar die route is toegestaan en de ontvanger haar aanvaardt. De verkoper kan de lay-out aan de klant aanpassen, maar een medewerker moet controleren of elke tekstregel op de bedoelde plaats in het boekhoudpakket belandt. Tekstherkenning kan daarbij helpen. Zij kan geen ontbrekende inkoopreferentie uitvinden en vraagt een controle als de uitkomst afwijkt van het document.

Bij een gestructureerde route is de eerste stap juist om vast te leggen wat systemen met elkaar moeten delen. Staat het debiteurennummer van de verkoper ook bij de koper bekend? Is de inkooporderreferentie het nummer voor het hele document, of is er ook een verwijzing nodig voor de regel die de koper heeft geaccepteerd? Wat maakt een leveringsnummer herkenbaar voor partijen met meerdere vestigingen? Spreek ook af welk nummer een factuur uniek maakt in de context van leverancier en ontvangende entiteit. Daarmee kan de koper twee weergaven van één factuur herkennen.

Een graderingsrapport kan helpen om een steen te onderscheiden. Het vervangt geen factuurregel of inkooporderreferentie. Op een factuur staan de gegevens die voor de transactie, de relevante regels en de ontvanger nodig zijn; kosteninformatie en andere vertrouwelijke voorraadvelden horen niet automatisch in een uitgaand bericht. Test waar je voorraadnummer, de rapportverwijzing en de memoacceptatie in de afgesproken gegevens moeten landen. Als een portaal een bepaald veld niet ondersteunt, los dat op met de ontvanger en de implementatieteams in plaats van een willekeurig veld te hergebruiken.

## INV-029: twee stenen, twee verkoopeenheden

In dit fictieve voorbeeld neemt een zakelijke koper twee regels af. D-201 is een diamant die de koper heeft aanvaard voor 2.400 euro per karaat. G-202 is een robijn die per stuk is verkocht. Het gemeten gewicht van de robijn is 1,10 ct en staat als productinformatie op de order; dat gewicht is geen vermenigvuldigingsfactor voor de prijs. De robijn heeft op dezelfde regel een afgesproken korting van 45 euro. We vergelijken bedragen vóór belasting en passen geen fictief btw-tarief toe.

| **Steen** | **Gefactureerde hoeveelheid** | **Prijs en korting** | **Nettoregel** |
|---|---|---|---|
| D-201 | 1,20 ct | 2.400 euro per ct | 2.880 euro |
| G-202 | 1 stuk; gewicht 1,10 ct in de omschrijving | 675 euro per stuk, min 45 euro regelkorting | 630 euro |
| INV-029 | Twee orderregels | Geen andere kortingen in het voorbeeld | 3.510 euro vóór belasting |

De leesversie kan voor beide stenen gewicht en prijs tonen. In de gestructureerde versie moet de ontvangende software bovendien uit de eigenlijke gegevens kunnen opmaken waarop de prijs is gebaseerd. Controleer voor D-201 de gefactureerde hoeveelheid, de gewichtseenheid, de eenheidsprijs en, indien ingevuld, de basishoeveelheid bij die prijs. Voor G-202 horen één stuk, 675 euro en de afgesproken 45 euro korting bij dezelfde regel. Verifieer de codes, toegestane eenheden, precisie en kortingen voor het profiel dat daadwerkelijk wordt gebruikt. Als het profiel of de koper een stukprijs vereist, wijzig de commerciële afstemming niet stilzwijgend: laat de omzetting expliciet goedkeuren en leg gewicht en afgesproken prijsbasis controleerbaar vast.

[OpenPeppol-regel R120](https://docs.peppol.eu/poacc/billing/3.0/2026-Q4/rules/ubl-peppol/PEPPOL-EN16931-R120/) controleert de berekening van het nettobedrag van een factuurregel aan de hand van hoeveelheid, prijs en eventuele kortingen of toeslagen. [Regel R130](https://docs.peppol.eu/poacc/billing/3.0/2026-Q4/rules/ubl-peppol/PEPPOL-EN16931-R130/) kijkt, wanneer de eenheid van de prijsbasishoeveelheid is opgegeven, of die overeenkomt met de eenheid van de gefactureerde hoeveelheid. Gebruik de actieve regels voor je eigen eindpunt. Deze controles vertellen niet of partijen daadwerkelijk die eenheid zijn overeengekomen.

Stel dat de hoeveelheid en de prijsbasis van D-201 beide per ongeluk als stuk worden doorgegeven, en de getallen ongewijzigd blijven. De uitkomst is nog steeds 2.880 euro en de eenheidscodes komen onderling overeen. De twee genoemde controles kunnen dan slagen, hoewel het bericht niet de verkoop per karaat weergeeft. De koper kan het verschil ontdekken door naast de overdracht ook order en memoacceptatie te vergelijken. Een pdf naast de XML bewaren helpt bij onderzoek, maar is niet genoeg als niemand de onderliggende waarden bekijkt.

Test ook wat gebeurt als de prijs van de robijn al netto wordt geëxporteerd én het kortingsveld voor 45 euro blijft staan. Dat verandert de regel en moet door een vergelijking met de bron opvallen. Noteer waar de korting is vastgelegd en wie haar mag aanpassen. Een afwijzing door de koper is aanleiding om de oorspronkelijke afspraken erbij te halen, niet om het document nogmaals via een tweede kanaal te versturen en de status te hopen op te lossen.

## Vier statussen, vier soorten bewijs

**Transport.** Noteer de verzendtijd, de ontvanger en de referentie die de gebruikte dienst teruggeeft. Een technische bevestiging laat zien wat er op dat punt in de route is gebeurd. Zij hoeft niet te betekenen dat de factuur in het boekhoudpakket van de koper is ingelezen. Kijk bij een onduidelijke bezorgstatus eerst welke bevestigingen de gekozen dienst levert en welke stap nog niet aantoonbaar is.

**Validatie.** Bewaar welke regelset is toegepast, welke gegevens zijn gecontroleerd en welke foutmelding terugkwam. Het document kan technisch leesbaar zijn maar een verplichte referentie missen. Omgekeerd kan een valide bericht commercieel onjuist zijn. Een toepassing kan bijvoorbeeld precies uitrekenen hoe de factuurregel aan haar nettobedrag komt, zonder te weten dat de werkelijke prijsafspraak per karaat was.

**Koperscontrole.** Laat de ontvanger vergelijken met de eigen order, geaccepteerde memoregels en eventuele leveringsinformatie. Spreek af hoe een inhoudelijke vraag terugkomt en wie ze oplost. Het [OpenPeppol-profiel voor factuurantwoorden](https://docs.peppol.eu/poacc/upgrade-3/profiles/63-invoiceresponse/) beschrijft afzonderlijke zakelijke antwoorden, maar niet iedere aansluiting hoeft die berichten te gebruiken of te tonen. Een bevestiging per een overeengekomen andere route kan ook nuttig bewijs zijn; koppel die aan dezelfde factuur.

**Betaling.** Controleer de daadwerkelijke ontvangst en toewijzing van het bedrag. Als één overschrijving drie facturen dekt, kan de bank de overschrijving laten zien terwijl de boekhouding ze nog moet verdelen. Een betaling op rekening, gedeeltelijke betaling of betwist saldo kan een eigen vervolg hebben. Gebruik de factuurstatus daarvoor niet als vervanging. De inhoudelijke goedkeuring vertelt immers niet of er geld is ontvangen.

Een voorbeeld: maandag bevestigt de transportdienst de uitwisseling, maar de koper vraagt verduidelijking over D-201. Dinsdag stemt de koper de juiste regel af en gaat de factuur de betaalrun in. Vrijdag verschijnt een bankbetaling. Wie maandag al “afgehandeld” noteert, kan dinsdag het verkeerde bestand opnieuw versturen of vrijdag vergeten het bedrag toe te wijzen. Maak zichtbaar dat de factuur op maandag technisch onderweg was, dinsdag inhoudelijk werd verwerkt en pas na toewijzing van de bankontvangst financieel is afgehandeld.

## Kies de route per markt en per ontvanger

Gebruik een overzicht met de juridische entiteit van de klant, het transactietype, de vereiste standaard en het afleveradres. Een Nederlandse overheidsopdracht heeft andere voorwaarden dan een binnenlandse Belgische B2B-verkoop of een internationale partijovereenkomst. Controleer ook of de aangesloten vestiging of entiteit de feitelijke koper is. Gebruik nooit alleen een landcode op een verzendadres als bewijs van welke regels van toepassing zijn.

Het Nederlandse ministerie van Justitie en Veiligheid geeft in zijn [e-facturatie-instructies](https://www.rijksoverheid.nl/ministeries/ministerie-van-justitie-en-veiligheid/contact/e-factureren-bij-het-ministerie-van-justitie-en-veiligheid) aan dat een pdf per e-mail niet volstaat voor de daar omschreven levering. Dat is een concreet voorbeeld van eisen van een publieke ontvanger, geen algemene regel voor alle Nederlandse particuliere bedrijven. België beschrijft op de [federale e-factuurwebsite](https://efactuur.belgium.be/nl/article/voor-wie-wordt-e-facturatie-verplicht) een verplichting bij transacties binnen zijn wettelijke B2B-toepassingsgebied vanaf 1 januari 2026, met voorwaarden en uitzonderingen. Pas de Belgische scope niet automatisch toe op een factuur tussen twee Nederlandse bedrijven. Controleer lokale en contractuele eisen voor de werkelijke transactie; dit artikel geeft geen fiscaal oordeel.

Spreek af of een leesversie mag worden meegezonden en hoe duidelijk wordt gemarkeerd dat het om dezelfde factuur gaat. Als de ontvanger zowel de pdf als het gegevensbericht kan verwerken, bepaal welk exemplaar de boeking initieert. Test met een kopie of twee ontvangstroutes niet tot twee openstaande posten leiden. Moet een reeds uitgereikte factuur worden gecorrigeerd, gebruik dan de toepasselijke methode en verwijs naar het originele document. Een gewijzigd bestand opslaan onder dezelfde bestandsnaam zorgt niet dat de eerdere versie ook bij de koper verdwijnt.

Maak het beslisschema toegankelijk voor medewerkers die normaal alleen de leesversie zien. Leg bij elke controle uit wie het bewijs kan ophalen, waar de gebruiker de factuurreferentie vindt en wat er gebeurt als niemand een ontvangststatus kan bevestigen. Houd een lijst bij van klanten met verschillende afleverroutes of bijzondere inkoopreferenties. Werk die lijst bij wanneer een klant van systeem verandert. Zo voorkom je dat een geslaagde proef bij één koper ten onrechte als bewijs dient voor alle andere klanten.

## Werkblad voor een proef met één order

Gebruik deze vier kolommen per factuur en verwijder vertrouwelijke informatie uit oefenbestanden. Splits de controles in de praktijk gerust op naar eigenaar, uitkomst, bewijs en vervolgdatum. Het doel is dat een andere collega de beslissing kan reproduceren.

| **Controle** | **Test bij INV-029** | **Bewijs bewaren** | **Vervolg bij verschil** |
|---|---|---|---|
| Regelbetekenis | 1,20 ct bij D-201; 1 stuk bij G-202 | Order, memoacceptatie en werkelijk gegevensbericht | Blokkeer verwerking van de betwiste regel volgens afspraak |
| Rekenkundig | 2.880 en 630 euro; samen 3.510 vóór belasting | Uitgelezen waarden en validatorresultaat | Controleer prijsbasis, korting en afronding |
| Transport en koper | Route en technische ontvangst apart van kopersbesluit | Uitwisselingsreferentie en terugkoppeling | Wijs vervolgstap aan de juiste eigenaar toe |
| Afwikkeling | Eén factuur en juiste betalingstoewijzing | Oorspronkelijk document, gekoppelde leesversie en bankbewijs | Onderzoek dubbelen of openstaand saldo |

Neem een geldige proef, een plausibele fout en een ontvangen kopie in je acceptatietest op. Laat de boekhouding bovendien zien hoe zij een eerder verzonden maar afgewezen bericht terugvindt, welk document daarna wordt aangeboden en waar de relatie tussen beide wordt vastgelegd. Vraag de ontvanger om de ontvangen regels te laten zien vóór verwerking in productie. Test geen fictieve transacties in een live administratie zonder passende afspraken en controle.

[Carat Logic beschrijft het verzenden en ontvangen van gestructureerde facturen via zijn Peppol-integratie](/nl/integrations/peppol-e-invoicing). Neem voor een [Carat Logic-demo](/nl/contact-us?tab=demo) een geanonimiseerde order en twee verschillende prijsbasissen mee. Vraag welke velden in de gebruikte route beschikbaar zijn, welke ontvangst- of foutmeldingen zichtbaar zijn, en hoe je kunt aantonen dat de koper maar één post heeft verwerkt. Controleer in jouw configuratie apart hoe een factuurantwoord binnenkomt, of een boeking automatisch wordt aangemaakt en hoe betaling teruggekoppeld wordt. De integratiepagina bewijst op zich geen automatische boeking, detectie van dubbele facturen of vereffening.

## Veelgestelde vragen

### Is een gewone pdf per e-mail een gestructureerde e-factuur?

Nee. Een gewone pdf is een leesbaar document zonder het afgesproken gegevensbericht voor directe verwerking. Controleer apart of dat document voor je klant en transactie is toegestaan.

### Kan een pdf wel gestructureerde factuurgegevens bevatten?

Ja. Een gedefinieerd hybride formaat zoals Factur-X kan een leesbare pdf en gestructureerde XML combineren. Controleer welk profiel de ontvanger accepteert.

### Wat is het verschil tussen XML en Peppol?

XML is een manier om gegevens vast te leggen. Peppol omvat afspraken voor de uitwisseling van zakelijke documenten. Een XML-bestand zegt op zichzelf niet via welke route het is verzonden.

### Wat controleer je bij een prijs per karaat?

Vergelijk de gefactureerde hoeveelheid, eenheid en prijsbasis met de commerciële afspraak. Controleer vervolgens het nettobedrag en eventuele kortingen of toeslagen.

### Hoe is een robijn van 1,10 ct één gefactureerd stuk?

Het gewicht beschrijft de robijn. De verkoopeenheid volgt uit de order; als de prijs per steen geldt, is de gefactureerde hoeveelheid één stuk.

### Kan een valide e-factuur een verkeerde verkoopeenheid bevatten?

Ja. Als een verkeerde eenheid consistent is gebruikt en de bedragen kloppen, kunnen bepaalde controles slagen. Vergelijk daarom met de order en geaccepteerde memoregels.

### Betekent een transportbevestiging dat de koper akkoord is?

Nee. De bevestiging heeft betrekking op de uitwisseling. Het zakelijke akkoord vraagt eigen bewijs en bewijst evenmin dat betaling heeft plaatsgevonden.

### Kan ik dezelfde factuur ook als pdf meegeven?

Dat kan als de ontvanger en toepasselijke route het toestaan. Koppel beide aan hetzelfde factuurnummer en voorkom dat ze afzonderlijke boekingen krijgen.

### Hoe herstel ik een fout in een uitgegeven factuur?

Stem af welke correctie nodig is voor de relevante markt, het systeem en de ontvanger. Verwijs naar het oorspronkelijke document en bewaar het spoor.

### Geldt de Belgische B2B-verplichting ook in Nederland?

Niet automatisch. Toepassingsgebied, type transactie en eisen van de ontvanger verschillen. Controleer de bevoegde bronnen voor de concrete transactie.
