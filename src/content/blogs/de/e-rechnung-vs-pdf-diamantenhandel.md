## Zusammenfassung

Eine einfache PDF-Rechnung ist für Menschen lesbar. Eine strukturierte E-Rechnung enthält zusätzlich beziehungsweise an ihrer Stelle eindeutig bezeichnete Rechnungsdaten, die ein Empfängersystem nach dem vereinbarten Format verarbeiten kann. Im Diamantenhandel ist das besonders beim Wechsel zwischen Karat und Stück wichtig: Ein Nettobetrag kann korrekt sein, obwohl die strukturierte Position die falsche Mengeneinheit enthält. Vergleichen Sie deshalb die empfangenen Daten mit Bestellung und angenommenen Memo-Positionen. Halten Sie technische Zustellung, Validierung, fachliche Freigabe und Zahlung getrennt. Ein Hybridformat mit strukturierter XML-Komponente ist nicht dasselbe wie eine alleinstehende PDF-Datei.

## Warum eine schön formatierte Rechnung noch keine Schnittstelle ist

Ein Diamantenhändler verkauft einem Juwelier einen losen Stein und einen Rubin aus einer früheren Auswahl. Der Kunde erhält seit Jahren einen Rechnungsanhang per E-Mail. Die Buchhalterin liest die Zeilen, übernimmt die Beträge und fragt gelegentlich nach, ob sich der Preis auf ein Karat oder auf den gesamten Stein bezieht. Beim Umstieg erwartet der Händler, dass dieses Nachfragen entfällt. Tatsächlich kann es seltener werden, wenn beide Seiten dieselben Begriffe verwenden. Haben sie unterschiedliche Vorstellungen über die Felder, lässt das strukturierte Format diese Unterschiede erst sichtbar werden.

Der wichtige Unterschied ist nicht Papier gegen Bildschirm und auch nicht E-Mail gegen Netzwerk. Ein gewöhnliches PDF stellt Informationen optisch dar. Ein Mensch erkennt eine Überschrift, liest die Zeile darunter und versteht, welcher Preis zu welchem Gewicht gehört. Ein System kann Text daraus unter Umständen extrahieren oder per OCR erfassen. Damit erhält es aber nicht dieselbe ursprünglich strukturierte Rechnung, und die Interpretation kann falsch sein. Bei einer strukturierten Rechnung sind Werte und ihre Bedeutung über das vereinbarte Format beschrieben. Ein System kann beispielsweise die abgerechnete Menge vom Preis je Bezugsmenge unterscheiden. Voraussetzung ist, dass beide Seiten das tatsächlich eingesetzte Profil und die vereinbarten Referenzen verstehen.

Daraus folgen drei getrennte Entscheidungen: Welche Daten müssen strukturiert vorliegen? Auf welchem Weg darf oder soll der Empfänger sie erhalten? Welche Nachweise verlangt das kaufmännische Verfahren anschließend? Ein XML-Export ohne gültigen Empfänger ist keine zugestellte Rechnung. Eine per Netzwerk zugestellte Rechnung ist nicht automatisch freigegeben. Eine gültige Rechnung, die der Kunde später bezahlt, ist nicht bereits am Tag der technischen Annahme ausgeglichen.

## Einfaches PDF, strukturierte Rechnung und Hybridformat unterscheiden

Die [Europäische Kommission](https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108851/What%2Bis%2BeInvoicing) beschreibt E-Invoicing als Austausch eines strukturierten elektronischen Rechnungsdokuments, das eine maschinelle Verarbeitung erlaubt. Für die deutsche Einordnung erläutert das [Bundesministerium der Finanzen](https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html), dass ein einfaches PDF nicht allein wegen seiner elektronischen Übermittlung die Anforderung eines strukturierten Formats erfüllt. Das Ministerium nennt XRechnung und geeignete ZUGFeRD-Profile als Beispiele und weist darauf hin, dass nicht jedes ZUGFeRD-Profil die Voraussetzungen erfüllt. Prüfen Sie deshalb nicht nur eine Endung oder einen Produktnamen, sondern Format, Profil und konkreten Einsatz.

Ein hybrides Dokument kann ein lesbares PDF und strukturierte Daten kombinieren. Die [französische Finanzverwaltung](https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique) führt Factur-X als Kombination aus lesbarer Darstellung und strukturiertem Teil an. Ein Dokument, das auf dem Bildschirm wie ein PDF aussieht, ist deshalb nicht automatisch unstrukturiert. Umgekehrt macht das Anhängen einer beliebigen XML-Datei aus einem PDF nicht zwangsläufig ein zulässiges Hybridformat. Die Darstellung und der strukturierte Inhalt dürfen nicht zu unterschiedlichen Rechnungen werden. Stimmen sie nicht überein, sollte die Abweichung vor der Verbuchung oder Weitergabe geklärt werden.

Die Unterscheidung beantwortet auch nicht allein, ob eine bestimmte Rechnung für einen bestimmten Umsatz zulässig ist. Der Anwendungsbereich kann von nationalen Vorgaben, beteiligten Unternehmen, Transaktion und Empfänger abhängen. Im grenzüberschreitenden Handel reicht es nicht, den Prozess für eine deutsche Inlandslieferung auf alle Käufer zu übertragen. Lesen Sie für den konkreten Fall die amtlichen Hinweise und lassen Sie Format sowie Übertragungsweg durch die zuständige Fachperson bestätigen. Der folgende Vergleich behandelt die Prozessprüfung, nicht die steuerliche Einordnung eines Einzelfalls.

## Beispiel INV-029: Zwei Steine, zwei verschiedene Abrechnungseinheiten

Die folgenden Positionen sind fiktiv. Ein Diamant D-201 wird nach Gewicht verkauft. Der Rubin G-202 hat ein Gewicht von 1,10 ct, wurde aber zu einem Stückpreis vereinbart. Es gibt einen positionsbezogenen Nachlass auf den Rubin. Die Nettowerte dienen der Prozessprüfung, ohne Annahmen zu Steuersatz, Steuerbefreiung oder einem tatsächlich zu zahlenden Gesamtbetrag.

| **Position** | **Vereinbarte Abrechnung** | **Rechnung vor Steuern** |
|---|---|---|
| D-201, Diamant | 1,20 ct × 2.400 EUR je ct | 2.880 EUR |
| G-202, Rubin | 1 Stück × 675 EUR, abzüglich 45 EUR Positionsnachlass; 1,10 ct nur als Steinangabe | 630 EUR |
| INV-029 | Zwei Positionen | 3.510 EUR netto |

Im PDF könnte der Käufer beide Gewichte und alle Preise sehen. Im strukturierten Datensatz muss beim Diamanten ersichtlich sein, dass 1,20 Karat eine abgerechnete Menge ist und 2.400 EUR sich auf ein Karat beziehen. Beim Rubin ist ein Stück die abgerechnete Menge. Sein Gewicht von 1,10 ct beschreibt den Stein; es wird nicht mit 675 EUR multipliziert. Der Nachlass von 45 EUR gehört in diesem Beispiel zur Rubinposition. Prüfen Sie, wie das vereinbarte Profil Gewicht, Artikelbeschreibung und ergänzende Referenzen abbildet, statt zusätzliche Felder ungeprüft zu erfinden.

Wenn der Empfänger einen anderen, zulässigen Positionsaufbau benötigt, kann die Darstellung einer Steinposition als Stück mit Gewicht im Beschreibungsteil sinnvoll sein. Beim Diamanten wären das dann ein Stück zum vereinbarten Positionsbetrag von 2.880 EUR, nicht ein Stück zu 2.400 EUR. Eine solche Umstellung darf die kaufmännische Vereinbarung nicht stillschweigend ändern. Wenn der Kunde ausdrücklich den Karatpreis gegen die Bestellung prüft, besprechen Sie, wie diese Information im akzeptierten Profil und im Empfangssystem erhalten bleibt. Ändern Sie nicht einseitig die Abrechnungslogik, nur um einen Import durchzubekommen.

## Was eine Validierung findet und was sie nicht finden kann

[OpenPeppol-Regel R120](https://docs.peppol.eu/poacc/billing/3.0/2026-Q4/rules/ubl-peppol/PEPPOL-EN16931-R120/) prüft im dokumentierten Regelstand, ob der Nettobetrag der Position zu Menge, Preisbasis und positionsbezogenen Zuschlägen beziehungsweise Nachlässen passt. [Regel R130](https://docs.peppol.eu/poacc/billing/3.0/2026-Q4/rules/ubl-peppol/PEPPOL-EN16931-R130/) behandelt die Übereinstimmung der Einheit von abgerechneter Menge und Preisbezugsmenge, soweit diese Preisbezugsmenge angegeben ist. Die [OpenPeppol-Codeliste](https://docs.peppol.eu/poacc/billing/3.0/codelist/UNECERec20/) führt CTM für metrische Karat. Prüfen Sie den Spezifikationsstand, den Ihr tatsächlicher Endpunkt verwendet; die verlinkten Prüfregeln gehören zu einer bestimmten veröffentlichten Fassung.

Nehmen wir an, die Exportzuordnung schreibt beim Diamanten versehentlich 1,20 Stück als Rechnungsmenge und einen Stückpreis von 2.400 EUR. Die Preisbezugsmenge steht ebenfalls in Stück. Die Rechnung 1,20 mal 2.400 ergibt weiterhin 2.880. Beide Einheiten wären intern gleich bezeichnet, obwohl sie nicht der Vereinbarung entsprechen. Die genannten Prüfungen können diesen Fehler für sich allein nicht zuverlässig erkennen. Andere Regeln oder das Empfängersystem könnten den Datensatz dennoch beanstanden. Der entscheidende Vergleich bleibt der mit der Bestellung und den angenommenen Memo-Positionen.

Prüfen Sie außerdem, welche Referenzen der Käufer tatsächlich zum Abgleich nutzt. Seine Bestellnummer ist nicht notwendigerweise die Nummer der Memo-Ausgabe. Ein Laborbericht ersetzt weder Bestellposition noch internen Lagercode. Wenn zwei Parteien dieselbe Nummer in verschiedenen Feldern suchen, scheitert die Zuordnung selbst bei korrekten Summen. Vereinbaren Sie, welche Identifikatoren in den vorhandenen Feldern zulässig sind und welche Detaildokumente gegebenenfalls getrennt mitgegeben werden. In der Rechnung sollten nicht mehr Lieferanten-, Lager- oder Laborinformationen landen als für den vereinbarten Zweck erforderlich sind.

## Zustellung, Datenprüfung, Freigabe und Zahlung getrennt halten

**Technische Zustellung:** Fragen Sie nach dem Nachweis, der zum verwendeten Übertragungsweg gehört. Das Absenden des Dokuments oder eine Bestätigung eines beteiligten Dienstes bedeutet nicht zwingend, dass die Rechnung bereits im Buchhaltungssystem des Käufers angekommen ist. Speichern Sie die Bezugswerte des Versandvorgangs und den genauen Status, den Ihre Schnittstelle tatsächlich bestätigt. Wenn der Status unklar bleibt, klären Sie erst den Vorgang, bevor Sie die gleiche Rechnung erneut senden.

**Validierung:** Halten Sie fest, welche Regeln angewandt wurden und ob der Fehler beim Absender, bei einem Dienstleister oder beim Empfänger sichtbar wurde. Eine Datei kann lesbar und formal korrekt sein und dennoch fehlerhafte Mengen enthalten. Ein als fehlerhaft markiertes Dokument muss nicht zwingend denselben Status wie eine abgelehnte Lieferung haben. Notieren Sie, welcher Schritt gescheitert ist und wer ihn beheben kann.

**Fachliche Annahme und Buchung:** Eingangsprüfung, Kontierung oder Freigabe folgen den Vorgaben des Käufers. Die [OpenPeppol-Spezifikation für Invoice Response](https://docs.peppol.eu/poacc/upgrade-3/profiles/63-invoiceresponse/) behandelt eine gesonderte geschäftliche Rückmeldung. Ob die Beteiligten solche Nachrichten nutzen und welche Ansichten sie dazu haben, muss im konkreten Prozess überprüft werden. Fehlt die Rückmeldung, lässt sich daraus weder Annahme noch Ablehnung sicher ableiten. Dokumentieren Sie stattdessen den nächsten regulären Kontrollpunkt.

**Zahlung und Ausgleich:** Eine fachlich akzeptierte Rechnung kann noch offen sein. Die Zahlung wird über ihren eigenen Nachweis und die Zuordnung zur richtigen Forderung festgestellt. Auch Teilzahlungen, eine Zahlung für mehrere Rechnungen oder Verrechnungen brauchen eine nachvollziehbare Zuordnung. Schließen Sie die Forderung nicht anhand eines Transportstatus, einer geplanten Zahlung oder einer bloßen Nachricht im Portal.

## Prüftabelle für das gemeinsame Onboarding

| **Prüfpunkt** | **Was beide Seiten abgleichen** | **Dokumentierter Nachweis** |
|---|---|---|
| Format und Route | Struktur, Profil, Empfängerkennung und verwendeter Übertragungsweg | Vereinbarung, Testdatei und Zuordnung der Empfängerkennung |
| Fachlicher Inhalt | Steinreferenzen, Bestellung oder Memo, Einheiten, Preisbasis, Nachlass und Währung | Geprüfte Positionsdaten aus der empfangenen Datei |
| Technische Verarbeitung | Zustellung, Validierung und Fehlerrückgabe als getrennte Ereignisse | Relevante Statusprotokolle und Regelversion |
| Geschäftlicher Abschluss | Annahme, Buchung, Korrektur und Zahlung nicht vermischen | Freigabevermerk, Belegbezug und separater Zahlungsausgleich |
| Aufbewahrung | Empfangene Originaldatei, ergänzende Ansicht und eindeutige Belegzuordnung | Abrufbarer Originalbeleg nach dem geltenden Verfahren |

Für einen ersten Test reichen drei Varianten. Schicken Sie in einer zugelassenen Testumgebung eine korrekte INV-029. Erstellen Sie eine zweite Testdatei mit einer bewusst inkonsistenten Einheit der Preisbasis. In einer dritten Version sind beide Einheiten gleich, aber sie widersprechen der tatsächlich bestellten Karatposition. Die zweite Version prüft die technische Kontrolle. Die dritte zeigt, ob das Team die fachlichen Angaben prüft: Wird gegen die Bestellung abgeglichen oder nur geschaut, ob die Nettosumme stimmt? Benennen Sie Testfälle klar und leiten Sie sie nicht ungefragt an echte Käufer oder produktive Buchhaltungen weiter.

Prüfen Sie im selben Durchgang, wie ein Käufer einer Rechnung begegnet, die schon als strukturierte Datei vorliegt und zusätzlich als PDF-Kopie eingeht. Beide Darstellungen gehören zum selben Geschäftsvorgang. Sie sollen nicht als zwei Verbindlichkeiten behandelt werden. Testen Sie, ob die vereinbarten Merkmale zur Wiedererkennung ausreichen und ob die berechtigte Person eine fragliche Übereinstimmung nachvollziehen kann. Eine PDF-Ansicht kann für Rückfragen hilfreich sein, ist aber kein Ersatz für den strukturierten Originalbeleg, soweit dieser aufbewahrt werden muss.

Falls die Abweichung erst nach Ausstellung auffällt, folgt daraus nicht automatisch, dass die alte Datei einfach ausgetauscht werden darf. Verwenden Sie den anwendbaren Korrekturprozess, führen Sie die notwendige Referenz mit und lassen Sie nachvollziehbar, welche Fassung zugestellt, verworfen oder gebucht wurde. Klären Sie auch, wer den Empfänger informiert, wenn eine Korrektur kaufmännische Folgen hat. Werden Fehler im Export behoben, testen Sie dieselbe Kombination aus Karat und Stück erneut, damit die nächste richtige Rechnung nicht zufällig entsteht.

## Wer für welche Entscheidung zuständig ist

In einem kleinen Handelsbetrieb erledigt möglicherweise dieselbe Person Einkauf, Verkauf und Buchhaltung. Trotzdem lohnt sich eine Trennung der Aufgaben im Ablauf. Wer den Auftrag erfasst, hält die Vereinbarung über Gewicht, Stückzahl und Rabatt fest. Wer das Mapping betreut, dokumentiert, wie diese Angaben im Export erscheinen. Wer die Forderung überwacht, entscheidet anhand des Zahlungsnachweises, was offen bleibt. So kann bei einer Abweichung auch eine Vertretung feststellen, ob der Vertrag, die Abbildung im Rechnungsformat oder nur die anschließende Zuordnung betroffen ist.

Ein Beispiel aus der Eingangsbuchhaltung: Die strukturierte Rechnung wird technisch angenommen, doch die Käuferin findet die Bestellzeile nicht. Sie setzt die fachliche Prüfung aus, anstatt den Wareneingang anzupassen oder den Stein erneut als offenen Memo-Posten zu erfassen. Sie hält die Belegnummer, die fragliche Position, den erwarteten Bezug und den nächsten Termin fest. Der Verkäufer kontrolliert, ob seine Rechnung gegen die tatsächlich angenommene Auswahl erstellt wurde. So bleibt der ursprüngliche Auftrag auffindbar und niemand muss später allein anhand eines PDF-Anhangs rekonstruieren, welche Lieferung gemeint war.

Ein ähnliches Vorgehen hilft bei Währungsabweichungen. Wenn der Käufer EUR erwartet, aber beim Import ein anderer Währungscode erscheint, darf die Buchhaltung nicht einfach dieselbe Zahl mit einer anderen Währungsbezeichnung übernehmen. Nehmen Sie den vereinbarten Betrag, den Originalbeleg und den empfangenen Datensatz nebeneinander. Klären Sie, ob der Fehler im ursprünglichen Dokument oder in der Umsetzung beim Empfang liegt. Halten Sie die Ergebnisse für diesen Geschäftsvorfall fest. Ein Wechselkurs gehört nur dann in die Berechnung, wenn die zuständige Stelle den maßgeblichen Kurs und dessen Bezugsdatum für den konkreten Vorgang ermittelt hat.

Ein Pilot ist erfolgreich, wenn die Beteiligten auch bei einem schlechten Datensatz wissen, wer ihn klärt und welches Ereignis die Buchung wieder erlaubt. Ein sauberer Versandstatus allein ist dafür kein Maßstab.

## Was sich in einer Software-Demo tatsächlich zeigen lässt

[Carat Logic beschreibt für die Peppol-Integration](/de/integrations/peppol-e-invoicing) den Versand und Empfang strukturierter Rechnungen. Lassen Sie für Ihre konkrete Einrichtung zeigen, welche Mengen, Einheiten, Preisbezüge und Referenzen sich mit Ihrer Konfiguration übertragen lassen. Nutzen Sie eine anonymisierte Bestellung mit zwei unterschiedlichen Einheiten und vergleichen Sie den Ausgangsdatensatz mit der Datei, die der Käufer verarbeitet. Fragen Sie auch, welche Nachweise das System in Ihrer Umgebung aufzeichnet und welche Kontrollen außerhalb der Integration stattfinden.

Eine Aussage zum Senden und Empfangen belegt noch keine automatische Buchung, Deduplizierung, Anzeige aller Käuferreaktionen oder Bankabstimmung. Prüfen Sie diese Punkte einzeln. Nehmen Sie Ihre interne Prüfmatrix und ein anonymisiertes Beispiel in eine [Carat Logic Demo](/de/contact-us?tab=demo) mit. Ein guter Test endet nicht damit, dass die Oberfläche „gesendet“ anzeigt, sondern damit, dass die Fachperson erklären kann, wo die falsche Einheit entdeckt und wie die richtige Version später eindeutig zugeordnet wird.

## Häufige Fragen

### Ist eine per E-Mail versandte PDF automatisch eine E-Rechnung?

Nein. Ein gewöhnliches PDF enthält keine Rechnungsdaten in einem vereinbarten strukturierten Format. Welche Übertragung und welches Format im konkreten Fall zulässig sind, ist gesondert zu prüfen.

### Können E-Rechnungen trotzdem wie ein PDF aussehen?

Ja. Hybride Formate können eine lesbare Darstellung mit strukturiertem Inhalt verbinden. Prüfen Sie das konkrete Profil und stimmen Sie die Darstellung mit den Daten ab.

### Wann ist Karat eine Rechnungsmenge?

Wenn die Parteien nach Gewicht abrechnen und das verwendete Profil die entsprechende Mengeneinheit unterstützt. Bei einem Stückpreis kann das Karatgewicht dagegen eine ergänzende Artikelangabe sein.

### Warum kann eine falsche Einheit trotz korrekter Summe durch die Validierung kommen?

Wenn Rechnungsmenge und Preisbasis dieselbe falsche Einheit verwenden, kann die Rechnung rechnerisch stimmen. Die Handelsvereinbarung steht nicht allein in der Validierungsregel.

### Wie überprüfe ich einen positionsbezogenen Nachlass?

Vergleichen Sie den Nachlass mit der vereinbarten Position und prüfen Sie den daraus resultierenden Nettobetrag. Verschieben Sie den Betrag nicht ungeprüft auf die gesamte Rechnung.

### Welche Referenz nutze ich bei einem Verkauf nach Memo?

Gleichen Sie die angenommenen Memo-Positionen mit der Bestellung und den vereinbarten Belegreferenzen ab. Lagercode, Laborbericht und Bestellposition erfüllen unterschiedliche Zwecke.

### Heißt eine Zustellbestätigung, dass der Käufer die Rechnung akzeptiert hat?

Nein. Eine technische Zustellung bestätigt einen Schritt im Versand. Validierung, fachliche Freigabe und Buchung können noch offen sein.

### Wie gehe ich mit einer zusätzlichen PDF-Kopie um?

Ordnen Sie sie eindeutig dem gleichen Geschäftsvorgang zu. Bewahren Sie die erforderlichen Originaldaten auf und verhindern Sie, dass Ausgangsdatei und Lesekopie doppelt verbucht werden.

### Muss jeder Käufer über Peppol erreicht werden?

Nein. Der erforderliche oder vereinbarte Übertragungsweg hängt vom Verfahren, den Beteiligten und den anwendbaren Vorgaben ab. Bestätigen Sie die Route mit dem konkreten Empfänger.

### Woran erkenne ich den tatsächlichen Zahlungsausgleich?

An einer nachvollziehbaren Zahlung oder Verrechnung, die der richtigen Forderung zugeordnet ist. Ein Transport- oder Freigabestatus reicht dafür nicht.
