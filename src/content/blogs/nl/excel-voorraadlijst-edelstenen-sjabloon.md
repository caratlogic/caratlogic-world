## Samenvatting

Gebruik in je Excel-voorraadlijst één actieve regel per losse steen, partij of intact paar. Geef elke eenheid een eigen voorraad-ID en houd stuks, totaalgewicht in karaat, eigendom, locatie en vrijgave in aparte velden bij. Bewaar een opgesplitste bronpartij als historische regel die niet meetelt. Met de kopieerbare tabellen hieronder kun je meteen testen of je bestand het verschil ziet tussen geregistreerde, eigen, aanwezige en aanbiedbare voorraad. Het fictieve voorbeeld bevat acht actieve stenen, waarvan er maar vijf mogen worden aangeboden.

Een inkoper vraagt vlak voor sluitingstijd of je vijf blauwe saffieren kunt versturen. Op de plank liggen er zeven. In het bestand staan er acht als actief. Als je geen onderscheid maakt tussen bezit, locatie en vrijgave, klinken alle antwoorden verdedigbaar. Toch kunnen twee stenen bij jou op zicht liggen zonder toestemming om ze te verkopen, terwijl één eigen steen bij een klant ligt. De vraag is dus niet hoeveel cellen het woord ‘saffier’ bevatten, maar welke partij die middag daadwerkelijk vrijgegeven is voor een aanbieding.

## Zet eerst vast wat één regel voorstelt

Maak in Excel een blad Voorraad. De regel stelt een eenheid voor die je als geheel volgt: een losse steen, een partij of een intact paar. Het aantal regels is daarom niet het aantal stenen. Een partij van vijf saffieren telt als één voorraadregel en vijf stuks. Een paar dat je uitsluitend samen aanbiedt, krijgt één ID en twee stuks. Als je de twee leden van een paar ook afzonderlijk volgt, moeten de groepsregel en leden naar elkaar verwijzen. Tel bij dezelfde doorsnede óf de groepsregel óf de actieve leden, nooit allebei.

De voorraad-ID hoort bij die eenheid, niet bij de leverancier, het labrapport of het tabblad. Een leverancierscode kan opnieuw voorkomen. Een rapportreferentie identificeert een document, niet jouw partij of pakket. Neem als startpunt een intern nummer uit een gecontroleerde reeks. Zet de ID-kolom vooraf op tekst, net als bron-ID, memo-ID en rapportnummer. Controleer bij het openen van een CSV of bijvoorbeeld 00125 niet in 125 is veranderd. Als dat al gebeurd is, herstel het oorspronkelijke nummer vanuit de bron, niet op basis van een gok.

Bij een splitsing behoud je de oude regel en maak je aparte regels voor het restant en het afgesplitste stuk. Noteer op de nieuwe regels de bron-ID en controleer hun gezamenlijke stuks en gewicht tegen de bron. Zet de oorsprongsregel pas buiten de actieve telling als de nieuwe regels gecontroleerd zijn. Laat de oude regel in hetzelfde bestand staan, zodat je bij een vraag over de levering kunt terugvinden waar beide nieuwe regels vandaan komen. Noteer echte gewichtsverschillen apart, met reden en controleur; pas het oude ontvangstgewicht niet stilzwijgend aan.

## Kopieerbare Excel-tabellen voor losse edelstenen

Kopieer de tabelblokken naar een lege Excel-werkmap. Verwijder de voorbeeldwaarden pas nadat de controletelling klopt. De blokken zijn gesplitst om ze leesbaar te houden. Koppel ze op Voorraad-ID, niet op regelnummer: de rijvolgorde kan veranderen als iemand op variëteit of gewicht sorteert. In het dagelijks werk kun je de enkelvoudige velden samenvoegen op één blad Voorraad. Bewaar memo’s, bewegingen en documenten apart wanneer er meer dan één record per ID mogelijk is. Zet ieder gegevensbereik om in een Excel-tabel met een vaste kolomkop; voeg geen lege scheidingsrijen of subtotaalrijen midden in het bronbereik toe.

### Blok A: identiteit en levenscyclus

| **Voorraad-ID** | **Bron-ID** | **Eenheid** | **Levenscyclus** |
|---|---|---|---|
| P-120 |  | Partij | Historisch |
| P-121 | P-120 | Partij | Actief |
| S-122 | P-120 | Losse steen | Actief |
| PAIR-123 |  | Intact paar | Actief |

Historisch betekent hier dat de regel bewaard blijft maar geen actuele eenheid meer vertegenwoordigt. Gebruik bijvoorbeeld daarnaast Afgesloten voor verkochte of definitief geretourneerde eenheden als het team die situatie in dezelfde tabel nodig heeft. Maak dan expliciet dat uitsluitend Actief meetelt. Probeer dit niet met een grijze celkleur te regelen: kleur is een signaal voor de lezer, geen betrouwbare selectievoorwaarde.

### Blok B: variëteit, stuks en gewicht

| **Voorraad-ID** | **Edelsteen** | **Stuks** | **Totaalgewicht (ct)** |
|---|---|---|---|
| P-120 | Blauwe saffier | 6 | 7,80 |
| P-121 | Blauwe saffier | 5 | 6,50 |
| S-122 | Blauwe saffier | 1 | 1,30 |
| PAIR-123 | Blauwe saffier | 2 | 2,00 |

Voer gewicht in als getal; zet ct in de kop, niet achter ieder getal in de cel. Stuks is een geheel getal. Komma’s in bovenstaande testwaarden passen bij Nederlandse weergave. Controleer na het plakken in jouw installatie of Excel er getallen van heeft gemaakt. Een formule kan anders een gewicht overslaan zonder dat de waarde voor het oog ontbreekt. Houd, waar gemeten, individuele gewichten apart van het totaal. Het paar van 2,00 ct hoeft niet uit twee stenen van elk 1,00 ct te bestaan. Ook bij partijen vul je individuele velden niet in met het gemiddelde.

### Blok C: eigenaar, fysieke plaats en vrijgave

| **Voorraad-ID** | **Eigenaar** | **Fysiek bij** | **Vrijgave** |
|---|---|---|---|
| P-120 | Eigen | Niet van toepassing | Niet aanbieden |
| P-121 | Eigen | Eigen kluis | Vrij |
| S-122 | Eigen | Klant | Op memo |
| PAIR-123 | Leverancier | Eigen kluis | Alleen inspectie |

Vervang Eigen kluis in een groter bedrijf door een beheerste locatiecode en geef intern aan welke locaties voor een bepaald overzicht als ter plaatse gelden. Leg de actuele houder vast wanneer een steen het gebouw verlaat. Eigendom verandert niet automatisch mee. Omgekeerd is een steen die je fysiek bewaart niet per definitie van jou. De vrijgave bepaalt of verkoop het stuk nu mag aanbieden. Leg bij een tijdelijke blokkade ook de reden en de verantwoordelijke vast.

### Blok D: open memo’s

| **Voorraad-ID** | **Richting** | **Memoreferentie** | **Retour uiterlijk** |
|---|---|---|---|
| S-122 | Uitgaand | MEM-OUT-122 | 2026-12-04 |
| PAIR-123 | Inkomend | MEM-IN-123 | 2026-12-07 |

Voeg op het memoblad wederpartij, status, overeengekomen voorwaarden, verantwoordelijke en eventuele memowaarde plus valuta toe. Vul alleen een retourdatum in als die van toepassing is en haal de datum uit de afspraak. Het paar in dit voorbeeld is uitsluitend op zicht; een ander contract kan andere rechten geven. Vergelijk die voorwaarden met de vrijgave die je kiest. Een leeg memo bij de eigen partij in de kluis is normaal, maar een actief uitgaand memo zonder te volgen referentie vraagt onderzoek.

### Blok E: bewijs bij behandeling en herkomst

| **Voorraad-ID** | **Behandelingstekst** | **Soort bewijs** | **Interne bronreferentie** |
|---|---|---|---|
| PAIR-123 | Nog niet vastgesteld | In afwachting | Dossier MEM-IN-123 |

Gebruik aparte velden voor herkomstverklaring, bron van die verklaring, laboratorium, rapportnummer en documentdatum. Vul een uitspraak letterlijk genoeg in om de betekenis van de bron te behouden. Als een rapport geen geografische herkomst noemt, is dat geen bewijs voor het land in de leverancierscatalogus. Houd de verklaring van de leverancier en een eventueel laboordeel gescheiden. Zo kun je bij ontvangst een waarschuwing toevoegen zonder de herkomstclaim in een latere verkooplijst zonder meer over te nemen.

## Gebruik vier tellingen en test elk filter afzonderlijk

Maak op een tweede blad vier regels voor dezelfde peildatum. Bereken per regel twee uitkomsten, stuks en totaalgewicht in ct, met dezelfde selectievoorwaarden. Dit eenvoudige controleblad is belangrijker dan een dashboard: als je niet kunt uitleggen welke IDs een getal vormen, weet je ook niet hoe je het moet herstellen.

| **Overzicht** | **Meetellende IDs** | **Stuks** | **Gewicht (ct)** |
|---|---|---|---|
| Actief geregistreerd | P-121, S-122, PAIR-123 | 8 | 9,80 |
| Eigen actieve voorraad | P-121, S-122 | 6 | 7,80 |
| Fysiek ter plaatse | P-121, PAIR-123 | 7 | 8,50 |
| Vrij voor aanbieding | P-121 | 5 | 6,50 |

Begin iedere telling met Levenscyclus = Actief. Voor de eigendomstelling voeg je Eigenaar = Eigen toe. Voor de locatietelling voeg je Fysiek bij = Eigen kluis toe. Voor de aanbiedbare telling kies je Vrijgave = Vrij; controleer vóór die vrijgave zowel de voorwaarden van de eigenaar als eventuele andere beperkingen. In dit testbestand is Alleen inspectie dus niet gelijk aan Vrij. Een eenvoudige optelling van alle regels geeft 14 stuks en 17,60 ct. Als dat getal in een actueel overzicht verschijnt, zit de historische partij nog in de formule.

In een Nederlandstalige Excel-installatie kun je voor de eigen telling bijvoorbeeld `=SOMMEN.ALS(Voorraad\[Stuks\];Voorraad\[Levenscyclus\];"Actief";Voorraad\[Eigenaar\];"Eigen")` gebruiken zodra de samengevoegde tabel Voorraad heet en de kolommen exact deze namen hebben. Vervang Voorraad\[Stuks\] door Voorraad\[Totaalgewicht (ct)\] voor gewicht. In een Engelstalige installatie heet de functie SUMIFS en kunnen de scheidingstekens verschillen. Een filter dat rijen verbergt verandert een gewone optelsom niet automatisch. Laat de formule de criteria testen en zet zichtbaar naast elk getal wat er geteld wordt.

### Retourproef: ontvangen is niet hetzelfde als vrijgeven

Simuleer dat S-122 terugkomt. Boek de ontvangst bij de bestaande ID met datum, oude houder en nieuwe locatie. Sluit de openstaande uitleen af volgens je procedure. Verander Fysiek bij naar Eigen kluis en zet Vrijgave op Controle nodig. De telling ter plaatse wordt 8 stuks en 9,80 ct; eigen voorraad blijft 6 stuks en 7,80 ct, en vrij voor aanbieding blijft 5 stuks en 6,50 ct. Zo controleer je dat de werkmap geen verkooprecht afleidt uit een locatiewijziging.

Geef de steen in de proef pas daarna bewust vrij. Dan wordt de beschikbare telling 6 stuks en 7,80 ct. Het eigendom is niet veranderd en de retour heeft geen nieuwe voorraad-ID gekregen. Test ook de omgekeerde fout: geef de historische partij per ongeluk de status Actief. De controletelling hoort te verspringen en de controle op actieve bronregels moet de fout aanwijzen. Herstel het voordat je met echte gegevens begint.

## Leg wijzigingen en uitzonderingen buiten de voorraadregel vast

Een voorraadregel toont de actuele stand. Een blad Bewegingen vertelt hoe die stand is ontstaan. Gebruik daar een bewegingsnummer, datum en tijd, voorraad-ID, soort beweging, oude en nieuwe locatie, referentie naar een bon of memo en de medewerker die de handeling vastlegde. Noteer een structurele correctie als een eigen beweging met toelichting. Schrijf geen verzonnen retourmoment in om een formulier compleet te maken; een ontbrekend bewijsstuk is een open vraag die je zichtbaar houdt.

Maak een blad Documenten als één steen meerdere rapporten, foto’s of verklaringen heeft. Registreer per document een eigen referentie, uitgever, nummer, datum en de gekoppelde voorraad-ID. In het voorraadblad kan een veld naar de actuele referentie verwijzen. Voeg niet alle documentregels rechtstreeks samen met de cijfers van het voorraadblad. Als drie documenten bij één steen drie uitvoerrijen opleveren, telt een ondoordachte draaitabel die steen driemaal. Maak bij een export één rij per voorraad-ID of zet de documenten op een apart uitvoerblad.

Voeg op het interne prijsblad afzonderlijke kolommen toe voor aanschafkosten, vraagprijs, overeengekomen memo-waarde en valuta. Een waarde op een leveranciersmemo is niet automatisch jouw inkoopprijs. Vermijd geldtotalen over verschillende valuta zonder duidelijke omrekenafspraak, datum en koersbron. Dit sjabloon houdt de fysieke en commerciële beslissingen uit elkaar; het is geen vervanging voor je financiële administratie of voorraadwaardering.

## Controleer bij invoer wat anders pas bij een klant opvalt

Bouw keuzelijsten voor levenscyclus, eigenaar, fysieke locatie, vrijgave en memorichting. Laat een controleblad vervolgens gevallen markeren die ondanks de keuzelijsten mogelijk zijn, zoals dubbele IDs, ontbrekende bronpartijen, tekst in een gewichtskolom of een actieve regel met nul stuks. Controleer ook combinaties: een uitgaand memo met Eigen kluis, een partij die na splitsing dubbel meetelt, of een regel op Alleen inspectie die in een verkoopexport verschijnt. Excel-gegevensvalidatie helpt bij handmatige invoer. Plakken en invullen kunnen de waarschuwing omzeilen, dus controleer iedere grote import achteraf.

Doe een test in een kopie vóór je leveranciersgegevens invoert. Plak tien regels waarvan één dubbele ID, één gewicht als tekst en één ongeldige locatie bevat. Vergelijk per batch de binnengekomen en geaccepteerde regels; bewaar afgekeurde regels apart met reden. Kijk bij een bijna gelijk nummer eerst naar het label of de originele bron. Laat iemand anders een proefbestelling en een retour uitvoeren zonder mondelinge uitleg. Als diegene een ontbrekende status zelf moet raden, voeg je een korte instructie toe aan het bestand.

Behandel ‘onbekend’ niet als ‘onbehandeld’. Een leeg CSV-veld, een onbevestigde leveranciersnotitie en een labrapport zonder aanwijzingen voor een bepaalde behandeling zijn drie verschillende situaties. Gebruik duidelijke bewoordingen en zet de bewijsbron naast de uitspraak. CIBJO geeft handelsrichtlijnen voor transparante vermelding van bekende behandelingen; houd rekening met de context van de verkoop en de regels die voor jouw transactie gelden. Een geografische herkomstopinie van een laboratorium is bovendien geen documentatie van de hele toeleveringsketen.

## Maak een verkoopbestand dat je werkelijk kunt delen

Exporteer alleen regels die voor het beoogde aanbod zijn vrijgegeven. Neem in de nieuwe kopie bijvoorbeeld referentie, variëteit, relevante kleur en afmetingen, stuks, totaalgewicht en de juiste behandelings- en herkomstinformatie op. Gebruik een uitdrukkelijke lijst met toegestane kolommen. Laat inkoopprijzen, leveranciersnamen, memovoorwaarden en interne notities weg, maar neem relevante vermeldingen over de stenen wel mee. Een verborgen kolom in de master is geen afscherming: in een gedeeld bestand kan een ontvanger die weer zichtbaar maken. Controleer ook opmerkingen, andere tabbladen en koppelingen vóór verzending.

Zet een exportdatum op de kopie. Wanneer een klant terugmailt met een selectie, controleer de IDs en vrijgave opnieuw in de master voordat je beschikbaarheid bevestigt. Laat de retourproef onderdeel zijn van je periodieke controle: als een collega alleen het retourvakje aanvinkt en de steen meteen in het verkoopbestand terechtkomt, doet de werkmap iets anders dan het proces vereist.

Gebruik de testgegevens ook als je wilt zien hoe een centrale voorraadoplossing met dezelfde situaties omgaat. Carat Logic documenteert ondersteuning voor losse edelstenen, partijen en paren, en beschrijft inkomende en uitgaande memo’s. [Vraag een demo aan](/nl/contact-us?tab=demo) en laat zien welke vier tellingen je intern moet kunnen onderscheiden. De kolommen in dit artikel zijn een startersmodel voor Excel, geen voorgeschreven importformaat.

## Veelgestelde vragen

### Welke kolommen horen minimaal in een edelstenenvoorraadlijst?

Begin met voorraad-ID, bron-ID indien van toepassing, eenheid, levenscyclus, variëteit, stuks, totaalgewicht, eigenaar, fysieke locatie en vrijgave. Koppel memo’s en bewijs bij behandeling en herkomst als die de beschikbaarheid of verkoopinformatie bepalen.

### Is een partij één regel of één regel per steen?

Gebruik één regel voor een partij die je als geheel volgt. Volg je stenen individueel, dan kunnen de actieve leden elk een eigen regel krijgen. De overkoepelende regel mag in diezelfde telling niet nogmaals als actieve hoeveelheid meetellen.

### Wat is het verschil tussen voorraad-ID en rapportnummer?

De voorraad-ID volgt jouw fysieke handelseenheid. Het rapportnummer verwijst samen met het laboratorium naar een document. Een partij kan zonder rapport bestaan en een steen kan in de loop van de tijd meer dan één rapport hebben.

### Waarom verschillen eigen en aanwezige voorraad?

Een eigen steen kan bij een klant of laboratorium liggen. Een steen van een leverancier kan juist bij jou op zicht liggen. Gebruik daarom twee afzonderlijke criteria, ook als die tellingen in rustige weken toevallig gelijk zijn.

### Telt een uitgaand memo mee als beschikbare voorraad?

Niet in het voorbeeld: de steen blijft eigendom van de handelaar maar is met een uitgaand memo bij de klant. Leid beschikbaarheid niet af uit eigendom. Bepaal de vrijgave op basis van voorwaarden en het actuele proces.

### Hoe noteer ik het gewicht van een paar?

Noteer twee stuks en het gemeten gezamenlijke gewicht. Leg individuele gewichten apart vast als je die hebt. Bereken ze niet door het gezamenlijke gewicht door twee te delen.

### Kan ik ‘onbehandeld’ kiezen als er geen rapport is?

Kies die waarde niet enkel omdat een rapport ontbreekt. Noteer wat er daadwerkelijk bekend is, wie de verklaring heeft afgegeven en of het dossier nog op beoordeling wacht.

### Wat doe ik als een rapportnummer voorloopnullen bevat?

Formatteer de invoerkolom als tekst vóór je plakt of importeert. Controleer codes tegen de oorspronkelijke bron. Als je spreadsheet eerder nullen heeft verwijderd, raad het oorspronkelijke nummer niet.

### Wanneer mag een teruggekomen steen opnieuw in een aanbieding?

Nadat je de retour hebt geregistreerd en de benodigde controle is afgerond. De locatie kan al Eigen kluis zijn terwijl de vrijgave nog Controle nodig luidt. Pas bij vrijgave gaat hij mee in de aanbiedbare telling.

### Kan ik dit sjabloon delen met klanten?

Deel een aparte, gecontroleerde export met toegestane velden en vrijgegeven stenen. Verstuur de interne master niet met verborgen kolommen. Controleer ook of de commerciële tekst overeenkomt met de bijbehorende bewijsstukken.

### Hoe controleer ik of mijn Excel-sjabloon goed rekent?

Begin met de vier voorbeeldregels. Controleer de vier tellingen en voer de retourproef uit. Ga pas over op je eigen data als de historische bron niet meetelt en de locatiewijziging niet automatisch verkoopvrijgave oplevert.
