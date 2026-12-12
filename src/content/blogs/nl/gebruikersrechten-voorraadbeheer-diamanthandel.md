## Samenvatting

Geef iedere medewerker toegang tot de voorraadgegevens en handelingen die nodig zijn voor de eigen taak. Maak onderscheid tussen bekijken, wijzigen, exporteren, een overboeking aanvragen en een voorraadcorrectie goedkeuren. Voor diamant D-049 mag verkoop bijvoorbeeld beschikbaarheid en specificaties zien, maar geen kostprijzen of leveranciersvoorwaarden delen. De kluismedewerker maakt een overboeking aan voor de eigen locatie, de ontvanger registreert de fysieke ontvangst op de andere locatie, en een bevoegde manager beoordeelt een afboeking onafhankelijk. Finance ziet de benodigde kostenstukken. De beheerder regelt toegang en hoeft daardoor niet ook commerciële besluiten te mogen goedkeuren. Controleer iedere rol met geautoriseerde testaccounts en fictieve voorraad, inclusief de inhoud van het daadwerkelijk gegenereerde exportbestand.

## Begin met de taak, niet met het functielabel

Een diamantvoorraad bevat gegevens met verschillende risico's. Een verkoper moet weten of een bepaalde steen beschikbaar is en welke kenmerken op de verkoopofferte horen. Daarvoor hoeft die medewerker niet de inkoopprijs, leveranciersvoorwaarden of interne correctieredenen te zien. De medewerker die de kluis beheert, moet een fysieke verplaatsing kunnen volgen. Dat maakt die medewerker nog niet degene die mag beslissen dat een vermiste steen definitief van de administratie verdwijnt.

Maak eerst een lijst van de handelingen, en bepaal daarna wie ze werkelijk uitvoert. Als twee medewerkers allebei ‘magazijn’ in hun functietitel hebben, kunnen ze toch bij verschillende locaties of fasen betrokken zijn. Leg bij elke rol drie vragen vast: welke records zijn nodig, welke gegevens binnen die records zijn nodig, en wat mag iemand ermee doen? Een rolomschrijving die alleen zegt ‘toegang tot voorraad’ is te breed om bruikbaar te testen.

Het [NIST-begrip least privilege](https://csrc.nist.gov/glossary/term/least_privilege) gaat over het beperken van toegang tot wat nodig is om toegewezen taken uit te voeren. [NIST SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) behandelt minimale rechten en functiescheiding onder respectievelijk AC-6 en AC-5. Gebruik die beginselen als hulpmiddel om verantwoordelijkheden te verdelen. Het gebruik van dit voorbeeld is geen certificering of verklaring dat een onderneming aan een wettelijke eis voldoet.

## Splits gegevensrechten, wijzigrechten en besluiten

Leesrechten zijn geen alles-of-nietskeuze. Maak onderscheid tussen kenmerken waarmee je een geschikte steen zoekt, interne voorraadgegevens die nodig zijn voor bewaring of overdracht en gevoelige inkoopinformatie. Bepaal vervolgens welke medewerkers ieder soort gegeven mogen bekijken. Een intern inventarisoverzicht kan nuttig zijn voor verschillende afdelingen zonder dat iedere afdeling alle kolommen krijgt. Daarvoor moet zowel het doel van de gebruiker als het beoogde publiek van de weergave duidelijk zijn.

Splits wijzigrechten verder uit. Een locatie vastleggen na een getelde ontvangst is iets anders dan een aankoopbedrag wijzigen of een voorraadregel verwijderen. Maak ook zichtbaar welke handelingen een voorstel opleveren en welke een definitief besluit zijn. Iemand moet een verschil bij ontvangst kunnen melden zonder het zelf direct te hoeven wegboeken. Als voorstellen en besluiten hetzelfde label krijgen, kan een collega niet zien wat er feitelijk met de voorraad is gebeurd.

Neem exporteren als eigen handeling op in je inventarisatie. Een bestand blijft vaak nog bestaan nadat de voorraadweergave is afgesloten. De gedeelde spreadsheet moet alleen gegevens bevatten die de ontvanger mag krijgen. Controleer het daadwerkelijke eindbestand en niet alleen de kolommen in het scherm waaruit het werd gemaakt. Leg vast welke rol een intern bestand mag maken en welke rol een goedgekeurde kopersversie mag delen. Bepaal ook wie toegang heeft tot eerder aangemaakte exports.

Houd verplaatsing en autorisatie uit elkaar. De persoon die een overboeking aanmaakt, kan weten welke stenen de kluis verlaten en op welk moment. Een tweede persoon kan bevestigen wat fysiek op de bestemming aankomt. Een onafhankelijke bevoegde manager kan zich vervolgens buigen over een materiële afwijking, correctie of afboeking. Niet iedere organisatie hoeft dezelfde rollenamen te hebben. Wel moet duidelijk zijn welke medewerker bij elke stap verantwoordelijk is en of die persoon een eigen voorstel mag goedkeuren.

## Praktijkvoorbeeld ACL-049: één diamant, twee locaties

Stel dat een diamanthandel losse diamant D-049 tussen twee locaties overdraagt. Bij locatie A beheert een kluismedewerker het vertrek; bij locatie B registreert een andere medewerker wat feitelijk binnenkomt. Het voorbeeld gaat over de rechtenverdeling, niet over transportinstructies. Alle namen, handelingen en schermen in de test zijn fictief. De onderstaande matrix beschrijft gewenst bedrijfsbeleid, niet de standaardmogelijkheden van een bepaald product.

| **Rol** | **Wel nodig voor deze taak** | **Niet automatisch nodig** |
|---|---|---|
| Verkoop | Beschikbaarheid en specificaties lezen; goedgekeurde koperslijst gebruiken | Kostprijzen en leveranciersvoorwaarden; afboeken |
| Kluismedewerker A | Overboeking aanmaken voor toegewezen locatie | Eigen verwijdering of afboeking autoriseren |
| Ontvanger B | Fysieke ontvangst bij de andere locatie vastleggen | Een afwijking zelfstandig als afboeking afhandelen |
| Bevoegde manager | Voorraadcorrectie of afboeking onafhankelijk beoordelen en goedkeuren | Zelf zonder vereiste controle een aanvraag afhandelen |
| Finance | Kosten en leveranciersstukken lezen voor aansluiting | Alle fysieke voorraadhandelingen uitvoeren |
| Beheerder | Persoonlijke accounts en rollen aanvragen, inrichten of intrekken volgens beleid | Uit hoofde van beheer commerciële transacties zelf goedkeuren |

Verkoop kan D-049 terugvinden op basis van beschikbaarheid en specificaties. De goedgekeurde export voor de koper bevat uitsluitend de velden die de koper nodig heeft. De kluismedewerker van A maakt D-049 klaar voor overboeking in de administratie en legt de vereiste informatie vast, maar kan een eigen verwijdering of afboeking niet goedkeuren. Ontbreekt bij de overboeking de vereiste bevestiging, dan blijft zij volgens het voorbeeldbeleid in behandeling. Het document lijkt misschien klaar omdat het is opgeslagen; dat maakt de overdracht nog niet definitief.

De medewerker bij B vergelijkt bij ontvangst wat fysiek is aangekomen met wat moest aankomen. Deze medewerker registreert de uitkomst, ook als er een verschil is. Als een correctie of afboeking nodig lijkt, controleert de bevoegde manager de bewijsstukken en beslist zelfstandig volgens de afgesproken rollenverdeling. Finance controleert waar nodig de kosten en ondersteunende leveranciersstukken om de administratie aan te sluiten. De beheerder kan intussen rechten toekennen of intrekken volgens het beleid, maar heeft daarmee niet standaard het recht om de commerciële afhandeling goed te keuren.

## Maak ook een werkbare indeling voor een klein team

Een kleine handel heeft soms geen afzonderlijke medewerker voor elk vakje in de matrix. Dan kan één persoon in de praktijk meerdere werkzaamheden uitvoeren. Breng eerst de combinatie in kaart en bepaal welke besluiten alsnog een tweede beoordeling nodig hebben. Een bevoegde eigenaar of andere aangewezen reviewer kan bijvoorbeeld de onderbouwing en uitkomst van een materiële voorraadcorrectie controleren. Spreek af hoe en wanneer die controle wordt vastgelegd. Als de vereiste beoordelaar ontbreekt, laat de handeling in behandeling in plaats van te doen alsof zij al is goedgekeurd.

Werk met accounts op naam, ook als twee collega's dezelfde rol nodig hebben. Een gedeeld account maakt het moeilijk om onderscheid te maken tussen degene die iets vastlegde en degene die het beoordeelde. Ook bij tijdelijke vervanging is een persoonlijk account met de passende, tijdelijk toegekende rol beter navolgbaar. Leg bij een tijdelijke uitbreiding de reden, toegestane handelingen, betrokken locatie, verantwoordelijke en einddatum vast. Controleer vervolgens daadwerkelijk of de uitbreiding is ingetrokken.

Wijs een eigenaar aan voor het beheer van de rechtenmatrix zelf. Die eigenaar controleert of de rollen nog aansluiten op de huidige werkzaamheden, of uitzonderingen nog nodig zijn en of een wijziging een tweede taak heeft geraakt. Als niemand verantwoordelijk is voor de levensloop van een rol, kan een tijdelijke oplossing eenvoudig permanent worden. Een korte, terugkerende controle op actieve uitzonderingen en vertrokken medewerkers voorkomt dat de matrix alleen op papier klopt.

## Controleer de reikwijdte van ieder recht

Gebruik voor controles alleen geautoriseerde testaccounts en fictieve of geschoonde artikelen die voor dit doel beschikbaar zijn gesteld. Maak de verwachte uitkomst per rol vooraf zichtbaar. Controleer zowel wat een rol wel moet kunnen als wat die rol niet hoort te kunnen. Als verkoop bijvoorbeeld de specificaties moet zien, heeft een test die alleen bevestigt dat de medewerker geen kosten ziet nog niet de volledige taak getoetst. Omgekeerd is het openen van een kaart geen bewijs dat de rechten voor alle gegevens op die kaart kloppen.

Kijk naar dezelfde behoefte in meerdere reguliere weergaven. Als de verkoopkaart alleen enkele velden toont, kijk dan ook welke velden in de goedgekeurde lijst- of exportweergave staan. Controleer de rijen die horen bij de toegestane locatie en een fictieve buiten die reikwijdte. Vraag niet alleen welke knop wordt getoond, maar welke acties en gegevens de geautoriseerde rol in de afgesproken workflow werkelijk ter beschikking heeft. Noteer verschillen als eisen of bevindingen en laat het team ze via de normale beheerprocedure behandelen.

Een praktische extra vergelijking is om dezelfde fictieve diamant met twee rollen te openen. Verkoop moet genoeg gegevens hebben om een vraag van de koper te beantwoorden. Finance moet de onderliggende kosteninformatie kunnen herleiden. Laat iedere tester aan de hand van de normale taken uitleggen waarom een veld voor die rol nodig is. Een breed recht dat alleen nodig lijkt omdat het huidige scherm onhandig is, hoeft niet de beste blijvende keuze te zijn. Een aangepaste weergave kan de taak soms ondersteunen zonder meer rechten te geven.

Zet bij alle controles de scope en de datum. Als een rol alleen voor locatie A is getest, kun je niet concluderen dat locatie B automatisch correct is ingericht. Verandert de exportindeling, het proces voor tijdelijke vervanging of de bevoegdheid voor correcties, voer de relevante controles opnieuw uit. Bewaar geen echt vertrouwelijk bestand als testmateriaal en verspreid geen schermafbeeldingen met inkoopinformatie buiten de geautoriseerde groep.

## Leg de overgang tussen medewerker en rol vast

Bij indiensttreding begint de controle met een goedgekeurde taakomschrijving en de locatie waar de medewerker werkt. Geef een basisrol en toets of de medewerker de relevante handelingen daadwerkelijk kan uitvoeren. Breid de rol niet uit louter omdat iemand mogelijk later een extra locatie moet ondersteunen. Als iemand af en toe een tweede taak overneemt, beoordeel dan of een tijdelijke uitbreiding nodig is in plaats van blijvend alle mogelijke rechten toe te voegen.

Bij een functiewijziging zijn er twee vragen: wat krijgt de medewerker erbij, en wat is niet meer nodig? Een verkoper die naar finance gaat, hoeft niet alle rechten uit beide afdelingen te behouden. Leg per overgang vast wat is toegevoegd en wat is ingetrokken. Zoek ook uit of een oude tijdelijke uitzondering nog actief is. De datum waarop de functie ingaat, kan verschillen van de datum waarop de wijziging technisch wordt verwerkt. Neem beide op zodat je achteraf weet welke inrichting tijdens een handeling gold.

Bij uitdiensttreding moet duidelijk zijn wie toegang intrekt en wie nog lopende taken overneemt. Draag open aanvragen over zonder het account van de voormalige medewerker te delen. Controleer of diens operationele rol, tijdelijke rechten en toegang tot gedeelde voorraadbestanden volgens het interne proces zijn beëindigd. Als bij spoed een medewerker tijdelijk meer rechten nodig heeft, leg dan ook vast wanneer die rechten weer vervallen en wie na afloop de uitgevoerde handelingen beoordeelt.

## Maak van de matrix een lijst met verwachte uitkomsten

Een matrix wordt concreter als er een korte beschrijving van de verwachte uitkomst per handeling bij staat. Voor D-049 kan de verkoopexport bijvoorbeeld worden aangemerkt als correct wanneer artikelnummer, beschikbaarheid en afgesproken specificaties zichtbaar zijn, en de kostprijs en leveranciersvoorwaarden ontbreken. Voor de kluisrol is het aanmaken van een aanvraag een geslaagde uitkomst, maar een definitieve afboeking zonder tweede beoordeling niet. Voor de manager is pas sprake van een afgeronde beoordeling als het benodigde bewijs en de reden in het dossier staan.

Bespreek afwijkingen eerst met de eigenaar van de taak. Misschien heeft de medewerker een andere weergave nodig, is de voorgestelde regel te ruim of blijkt een handeling buiten het beschreven proces te vallen. Leg apart vast of de uitkomst voor de medewerker onpraktisch is of vertrouwelijke informatie aan de verkeerde ontvanger geeft. Niet alle afwijkingen hebben dezelfde impact, en een ruimer recht is niet automatisch de beste oplossing.

## Beoordeel het product met een fictieve overdracht

De pagina van [Carat Logic over diamantvoorraad](/nl/features/diamond-inventory) beschrijft rollen die toegang tot kostprijzen en leveranciersinformatie kunnen beperken, selecteerbare exportkolommen, locaties, telling en een proces met verzending en ontvangst. Dat bevestigt niet dat iedere handeling of locatie afzonderlijk kan worden afgeschermd, dat onafhankelijke goedkeuring wordt afgedwongen of dat iedere wijziging in een volledig auditspoor staat.

Neem in een [Carat Logic-demo](/nl/contact-us?tab=demo) de na te bootsen ACL-049-rollen en de fictieve steen mee. Vraag om de beoogde standaardweergave voor verkoop en finance, het daadwerkelijk gegenereerde kopersbestand en de toestand van een overboeking die nog op bevestiging wacht. Vraag apart na welke rollen per locatie of handeling kunnen worden afgebakend en welke onderdelen door beleid of een aanvullende controle moeten worden ondersteund. Verifieer ook eventueel vereiste voorzieningen, zoals SSO of bewaartermijn en volledigheid van wijzigingsinformatie, in plaats van ze uit de algemene featurebeschrijving af te leiden.

Een demo is geslaagd als iedere deelnemer kan uitleggen wat zichtbaar was, welke handeling is uitgevoerd, wie het volgende besluit moet nemen en welk bewijs daarvan beschikbaar is. Leg een verschil tussen verwachting en productinrichting vast voordat er echte records worden gebruikt. Een beperking in het product hoeft niet te betekenen dat iedere toegang ruimer moet worden gemaakt. Het kan ook wijzen op een procesaanpassing, een andere rolindeling of een eis die eerst moet worden opgelost.

## Veelgestelde vragen

### Welke voorraadgegevens heeft verkoop meestal nodig?

Beschikbaarheid en de specificaties die bij advisering en offertewerk horen. Interne kosten en leveranciersvoorwaarden zijn niet automatisch nodig voor die taak.

### Moeten bekijken en exporteren aparte rechten zijn?

Behandel ze in ieder geval als aparte beslissingen. Een export kan buiten de oorspronkelijke omgeving worden bewaard en gedeeld, ook wanneer de gebruiker het voorraadsysteem niet meer open heeft.

### Wie mag de overboeking voor D-049 aanmaken?

In ACL-049 maakt de kluismedewerker van locatie A de aanvraag aan binnen de toegewezen reikwijdte. Dat geeft geen recht op het autoriseren van een eigen verwijdering of afboeking.

### Wie registreert de fysieke ontvangst van D-049?

De ontvanger op locatie B legt de echte ontvangst vast. Ontbreekt de vereiste bevestiging, dan blijft de overboeking in dit voorbeeld in behandeling.

### Wie beoordeelt een voorraadcorrectie of afboeking?

Een onafhankelijke bevoegde manager beoordeelt het bewijs en beslist. In een klein team kan een aangewezen bevoegde eigenaar als tweede beoordelaar optreden, met vastgelegde controle.

### Moet finance alle voorraadhandelingen kunnen uitvoeren?

Nee. Finance heeft doorgaans toegang nodig tot de relevante kosten- en leveranciersstukken voor aansluiting, niet tot iedere handeling rond fysieke bewaring of overdracht.

### Krijgt de systeembeheerder ook commerciële goedkeuringsrechten?

Niet automatisch. Het inrichten of intrekken van accounts en het goedkeuren van een commerciële handeling zijn verschillende verantwoordelijkheden.

### Hoe voorkom ik dat een koper interne velden ontvangt?

Gebruik een goedgekeurde kopersweergave en open het uiteindelijke bestand als controle. Bevestig dat kostprijzen en leveranciersvoorwaarden niet zijn meegekomen.

### Hoe controleer ik een wijziging in rollen?

Gebruik geautoriseerde testaccounts en fictieve of geschoonde gegevens. Controleer gewone weergaven, de juiste rijen en locatie, exports en de relevante uitkomst van iedere handeling.

### Wat leg ik vast bij tijdelijke voorraadrechten?

Leg reden, afbakening, verantwoordelijke en einddatum vast. Controleer de intrekking en laat de benodigde tweede beoordeling niet vervallen.
