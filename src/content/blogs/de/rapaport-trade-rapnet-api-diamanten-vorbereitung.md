## Zusammenfassung

Klären Sie vor der Anbindung, welche Zugriffsrechte für Ihr Konto freigegeben sind, welche Felder der tatsächlich eingesetzte Übertragungsweg unterstützt und wie Verfügbarkeitswechsel in der Empfängeransicht geprüft werden. Verknüpfen Sie jede Position mit einer stabilen Lieferantenreferenz. Im fiktiven Beispiel RAP-059 kostet D-059 bei 1,25 ct und genehmigten 4.000 USD pro Karat insgesamt 5.000 USD vor etwaigen Zusatzkosten. Die 5.000 USD dürfen nicht als Karatpreis übertragen werden. Testen Sie einen verfügbaren, einen reservierten und einen zurückgezogenen Stein mit autorisierten Testdaten. Eine erfolgreiche Übertragung allein zeigt noch nicht, dass der richtige Bestand, Preis und Status in Rapaport Trade sichtbar sind.

## Erst den gewünschten Übertragungsweg festlegen

„Wir wollen RapNet anbinden“ ist ein guter Ausgangspunkt für ein Gespräch, aber als technische Anforderung zu ungenau. Rapaport verwendet in den offiziellen Unterlagen den Namen Rapaport Trade und verweist auf RapNet als frühere Bezeichnung. Unternehmen können mit der Anbindung aber unterschiedliche Ziele meinen. Ein Lieferant möchte vielleicht seinen eigenen verfügbaren Bestand bereitstellen. Ein anderes Team möchte verfügbare Diamanten suchen und für eine Ansicht aufbereiten. Eine dritte Person ist an einem dateibasierten Upload interessiert. Diese Aufgaben sind nicht gleich, auch wenn sie im Alltag mit demselben Marktplatznamen bezeichnet werden.

Trennen Sie insbesondere die Übermittlung eigener Angebote von einer Suche oder Anzeige über Instant Inventory. Eine Such- oder Anzeigeintegration bestätigt nicht, dass ein Lieferant Bestand veröffentlichen oder zurückziehen kann. Ebenso sagt eine Anleitung zum Datei-Upload nicht automatisch, welche Operationen die API für das betreffende Konto und den ausgewählten Zugriff unterstützt. Fragen Sie den zuständigen Konto-Administrator und die beteiligten Anbieter, welchen Weg Sie tatsächlich nutzen werden. Halten Sie das Ergebnis mit Richtung, Datenumfang und Verantwortlichen fest. Die [offizielle Übersicht zu Rapaport-APIs und SDK-Paketen](https://help.rapaport.com/en/articles/4465470-rapaport-apis-and-sdk-packages) ist ein Ausgangspunkt für diese Abklärung.

Prüfen Sie bei der Vorbereitung, ob der Lieferant seine Angebote ausschließlich in einem führenden Lagerbestand pflegt oder ob die Plattform zusätzlich manuell bearbeitet wird. Sind beide Wege möglich, müssen klare Zuständigkeiten verhindern, dass ein Stand den anderen ungewollt überholt. Wenn etwa eine Person einen Stein im Lager reserviert und eine andere die Marktplatzansicht separat pflegt, reicht es nicht, nur die Preisspalten richtig zuzuordnen. Vereinbaren Sie, wo Status und Preise entstehen, wer eine Ausnahme melden kann und welche Ansicht vor einer verbindlichen Zusage geprüft werden muss.

## Eine Feldzuordnung mit tatsächlichen Vorgaben aufbauen

Legen Sie eine Zuordnung für die genehmigten Felder an. Eine interne Bestandsnummer identifiziert den Stein bei Ihnen. Eine Plattformreferenz kann helfen, denselben Artikel beim Empfänger wiederzufinden. Trennen Sie diese Angaben von Zertifikatsnummer, Angebotsnummer und anderen Referenzen. Gleiche Kundenbeschreibungen sind kein zuverlässiger Schlüssel. Wenn mehrere runde Diamanten mit ähnlichem Gewicht eingestellt werden, muss ein Statuswechsel dennoch die richtige Position betreffen. Bewahren Sie die Zuordnung vom stabilen Lieferantenbestand zur vorgesehenen Angebotsposition nachvollziehbar auf.

Die [offizielle Liste der erkannten Diamantfelder und Werte](https://help.rapaport.com/en/articles/5469769-rapaport-trade-formerly-rapnet-diamond-fields-values) hilft dabei, Werte aus dem eigenen Bestand von den unterstützten Werten zu unterscheiden. Vergleichen Sie Schreibweise, Einheiten und zulässige Ausprägungen. Gehen Sie nicht davon aus, dass jede hausinterne Abkürzung beim Empfänger gleich interpretiert wird. Ein nützliches Feldblatt hält fest, welcher interne Wert woher stammt, in welchem Format er erwartet wird und wer die Umwandlung prüfen soll. Kennzeichnen Sie Werte ohne zuverlässige Entsprechung, statt sie beim Export auf einen scheinbar passenden Standard zu setzen.

| **Bereich** | **Beispiel für D-059** | **Was vor der Freigabe zu prüfen ist** |
|---|---|---|
| Stabile Lieferantenreferenz | D-059 | Gehört eindeutig zum erwarteten Angebot |
| Freigegebene Merkmale | Natürlicher weißer runder Diamant, 1,25 ct, G/VS1 | Entsprechen der genehmigten Lagerposition und den ausgewählten Feldregeln |
| Karatpreis | 4.000 USD pro Karat | Nicht mit dem Preis für den ganzen Stein verwechseln |
| Verfügbarkeit | Genehmigter aktueller Status | In der tatsächlichen Empfängeransicht überprüft |

Lesen Sie daneben die [offiziellen Anforderungen für Diamantangebote](https://help.rapaport.com/en/articles/4683191-diamond-listing-requirements-grading-source-location-gia). Prüfen Sie anhand der dokumentierten Vorgaben und Ihres Kontos, welche Kriterien zur Einstufung, Quelle, Standortangabe oder zu einschlägigen Berichten Ihr konkretes Angebot erfüllen muss. Ein ausgefülltes Pflichtfeld belegt noch nicht, dass sein Inhalt richtig ist. Weicht etwa ein interner Wert für einen Bericht von der belegten Angabe ab, sollte das Team die Quelle korrigieren, bevor dieser Wert übertragen wird. Leere und unklare Felder sind Prüffälle, keine Einladung zu Annahmen.

## Praxisfall RAP-059: Karatpreis und Gesamtpreis auseinanderhalten

D-059 ist ein fiktiver natürlicher weißer runder Diamant mit 1,25 ct, Farbe G und Reinheit VS1. Für die Beispielposition ist ein Preis von 4.000 USD pro Karat genehmigt. Multipliziert mit 1,25 ct ergibt das 5.000 USD für den ganzen Stein vor etwaigen Zusatzkosten. Beide Angaben sind im richtigen Zusammenhang korrekt. Werden die 5.000 USD versehentlich als Preis pro Karat veröffentlicht, beschreibt die Empfängeransicht jedoch ein anderes Angebot. Prüfen Sie deshalb Preis, Einheit und Währung in der Zuordnung und im angezeigten Ergebnis getrennt.

Der [offizielle Leitfaden zum Upload von Diamanten](https://help.rapaport.com/en/articles/2982445-guide-to-uploading-diamonds-on-rapaport-trade-formerly-rapnet) beschreibt den Karatpreis und die Alternative mit einem Abschlagswert. Laut Leitfaden hat der Karatpreis Vorrang, wenn für den dort dokumentierten Upload beide Werte angegeben werden. Übertragen Sie dieses Verhalten nicht ungeprüft auf jede API-Operation. Prüfen Sie anhand der tatsächlich unterstützten Route und Fassung, welche Felder erwartet werden und welche Regel dort gilt. Vermeiden Sie nach Möglichkeit das gleichzeitige Ausfüllen zweier alternativer Preisangaben, wenn nur eine beabsichtigt und genehmigt ist.

Eine einfache Rechenprobe hilft bei späteren Importänderungen. Halten Sie neben dem freigegebenen Karatpreis den erwarteten Gesamtbetrag für eine bekannte Beispielposition fest. Stimmen Preis, Gewicht und Währung überein, ist dieser Teil der Prüfung nachvollziehbar. Kontrollieren Sie zusätzlich, ob eine deutsch dargestellte Schreibweise mit Dezimaltrennzeichen und Tausenderpunkt in der vorgesehenen Anzeige und im Austauschformat richtig interpretiert wird. Das ist keine Frage des Kurses oder der Rabattstrategie. Es geht darum, dass dieselbe freigegebene Zahl in Quelle, Übergabe und Empfängeransicht dieselbe Bedeutung hat.

## Konto, Berechtigungen und Verantwortung vorher klären

Vereinbaren Sie mit dem Konto-Administrator, welche Rolle die Anbindung genehmigt und welche Berechtigung sie tatsächlich braucht. Ein Zugang für die Anzeige oder Suche ist nicht automatisch für die Veröffentlichung eigener Angebote bestimmt. Nutzt die vorgesehene Anbindung eigene Zugangsdaten, sollten sie über den offiziellen, autorisierten Prozess eingerichtet und verwaltet werden. Teilen Sie keinen persönlichen Mitgliederzugang als Behelf für einen technischen Dienst. Die genaue Einrichtung, Rechtevergabe und Unterstützung hängen vom eingesetzten Weg und der freigegebenen Konfiguration ab. Gehen Sie nicht davon aus, dass jede Kontoform dieselben Möglichkeiten bietet.

Dokumentieren Sie intern, wer den Zugang veranlassen, eine geänderte Berechtigung genehmigen und bei einem Übergang auf eine andere Anbindung wieder entziehen darf. Diese Punkte gehören in die Prozessunterlage, nicht in eine Verkaufsdatei. Zu einer angemessenen Freigabe gehört auch ein klarer Betriebszweck. Wenn nur genehmigte Artikel veröffentlicht werden sollen, sollte eine Änderung an einem internen Einkaufswert kein Anlass sein, zusätzliche Pflichtfelder an den Marktplatz zu senden. Sorgen Sie dafür, dass der Nutzungsumfang auch für eine Vertretung verständlich bleibt.

Das gleiche gilt für Verantwortlichkeiten außerhalb der Technik. Die Bestandsrolle prüft, ob D-059 bereitgestellt werden darf. Die zuständige Vertriebsrolle genehmigt den Preis. Eine weitere Person kann die Empfängeransicht kontrollieren, ohne dadurch den Bestand selbst ändern zu müssen. In einem kleinen Team können Aufgaben zusammenfallen, solange die Zuständigkeit klar bleibt. Ein rotes Feld im Export sagt noch nichts darüber, wer einen korrekten Wert liefern kann. Eine gute Vorbereitung nennt bei jedem fachlich relevanten Feld die Person oder Rolle, die die Entscheidung tatsächlich treffen darf.

## Datei-Upload und API-Verarbeitung nicht gleichsetzen

Eine Dateianleitung beschreibt die dort vorgesehenen Importverfahren und deren Geltungsbereich. Falls ein Dateiweg eine vollständige Ersetzung vorsieht, prüfen Sie vor einem Einsatz genau, welche bisherigen Angebote betroffen sein können. Eine unvollständige Datei sollte nicht als vollständiger, bestätigter Bestand behandelt werden. Klären Sie mit dem Plattformanbieter, wie diese Option im vorgesehenen Dateiablauf funktioniert, und verwenden Sie für eine erste Probe nur ausdrücklich genehmigte Testdaten. Ein Unterschied im Dateiumfang kann Auswirkungen auf mehr Positionen haben als die eine Zeile, die das Team gerade kontrolliert.

Ob sich ein API-Aufruf auf einen Stein, eine Auswahl oder den gesamten Bestand auswirkt, lässt sich aus der Dateianleitung nicht ableiten. Prüfen Sie den tatsächlichen Vertrag für die eingesetzte API und erlaubte Operation, statt Bezeichnungen für Hinzufügen, Aktualisieren und Ersetzen frei zu übertragen. Legen Sie schriftlich fest, wie eine Rücknahme gekennzeichnet und wie ihre Wirkung überprüft werden soll. Eine im Lager entfernte Position verschwindet nicht schon deshalb aus jeder gebuchten Anzeige. Entscheidend ist, dass der vereinbarte Weg die Änderung verarbeitet und die tatsächlich genutzte Empfängeransicht den neuen Zustand zeigt.

Wenn ein Techniker und ein Einkäufer dasselbe Wort unterschiedlich verwenden, kann bereits die Abnahme scheitern. „Die Liste ist raus“ kann bedeuten, dass die Daten den eigenen Rechner verlassen haben. „Die Position ist online“ kann heißen, dass sie bei einem zugelassenen Empfänger sichtbar ist. Unterscheiden Sie Erzeugung, Übermittlung, Verarbeitung und Anzeige. Eine gute Prozessnotiz nennt deshalb nicht nur den Status, sondern auch die Stelle, an der er beobachtet wurde. So lässt sich eine Abweichung gezielt zuordnen, ohne zwischen mehreren Anwendungen hin und her zu raten.

## Die Pilotprüfung mit verfügbaren, gehaltenen und zurückgezogenen Positionen

Planen Sie drei fiktive oder anderweitig ausdrücklich genehmigte Positionen unterschiedlicher Zustände. Eine verfügbare Position wie D-059 sollte mit der korrekten Referenz, den freigegebenen Merkmalen und dem passenden Preis sichtbar sein. Eine reservierte Position sollte nach dem vereinbarten Ablauf nicht als frei bestellbar erscheinen. Eine zurückgezogene Position darf in der maßgeblichen Empfängeransicht nicht erneut als Warenangebot auftauchen. Prüfen Sie diese Zustände in der konkreten Ansicht, die für Käufer oder die berechtigte Abnahmerolle vorgesehen ist. Ein positiver technischer Verarbeitungsvermerk genügt dafür nicht.

Schließen Sie eine Abweichung gezielt in die Probe ein: Der genehmigte Karatpreis bleibt 4.000 USD, aber eine Testzeile enthält irrtümlich 5.000 USD an der falschen Stelle. Prüfen Sie mit Ihrer normalen Freigabestrecke, ob dieser Unterschied vor einer Veröffentlichung bemerkt wird. Arbeiten Sie dabei in der vorgesehenen Testumgebung, nicht mit einer Live-Veröffentlichung. Eine zweite Probe ist ein Statuswechsel kurz nach Erstellung einer internen Liste. Sie zeigt, ob die Abnahme wirklich auf dem aktuellen Stand basiert oder nur auf dem erwarteten Datensatz aus einer älteren Ausgabe.

Bestätigen Sie Verfügbarkeit und Reservierung getrennt vom Plattformangebot. Ein sichtbar gelisteter Diamant gilt nicht allein dadurch als für eine konkrete Anfrage reserviert. Vor einer verbindlichen Zusage prüft das Vertriebsteam den führenden Bestand und den vorgesehenen Reservierungsprozess. Wird ein Stein verkauft, sollte die für die eingesetzte Anbindung vereinbarte Rücknahme ausgelöst und anschließend kontrolliert werden. Dokumentieren Sie, wann die Änderung genehmigt und wann ihre Wirkung beobachtet wurde. Wenn eine Empfängeransicht nach dem festgelegten Ablauf noch den alten Zustand zeigt, braucht es eine verantwortliche Person für die Klärung, nicht nur einen weiteren ungeprüften Export.

In der Praxis hilft ein kurzes Abnahmeprotokoll. Es hält die eigene Referenz, die vorgesehene Angebotsreferenz, die erwartete Preisart, den erwarteten Status und die beobachtete Ansicht fest. Führen Sie außerdem auf, welche Positionen absichtlich nicht übermittelt werden dürfen. Eine Liste aus ausschließlich erfolgreichen Fällen prüft nicht, ob eine nicht genehmigte Position korrekt ausgeschlossen bleibt. Lassen Sie einen zweiten Mitarbeitenden den tatsächlichen Ausgabestand anhand dieses Protokolls beurteilen. Wenn die Kontrolle nur mit mündlichem Zusatzwissen zum Beispieldatensatz gelingt, fehlen wichtige Angaben für den Regelbetrieb.

## Vorbereitung auf eine Carat-Logic-Demo

Die [Carat-Logic-Website](/de) nennt das Senden und Empfangen von Rapaport-Trade-Bestand. Die [Übersicht zum Diamantenbestand](/de/features/diamond-inventory) beschreibt Bestandsfelder und Preisreferenzen. Das ist kein Nachweis, dass jeder gewünschte Datenweg, jedes Feld oder jede Rücknahme für Ihr Konto in derselben Form unterstützt wird. Bringen Sie zur [Carat-Logic-Demo](/de/contact-us?tab=demo) eine anonymisierte Feldzuordnung und die drei vorbereiteten Statusfälle mit. Fragen Sie nach der zugelassenen Richtung, dem Umfang der Übergabe und dem Ablauf, mit dem die Empfängeransicht anschließend geprüft wird.

Lassen Sie bei der Probe zeigen, wo die Bestandsnummer erfasst, wie sie einem Plattformangebot zugeordnet und wo der Preis vor der Freigabe kontrolliert wird. Halten Sie offene Fragen ausdrücklich fest, auch wenn ein allgemeiner Anbindungshinweis auf der Website steht. Prüfen Sie möglichst separat den Veröffentlichungsweg, die Anzeige und die Rücknahme. So können Lager, Vertrieb und technische Ansprechpartner beurteilen, welche Schritte später automatisch ablaufen, welche ausdrücklich genehmigt werden und an welcher Stelle die reale Käuferansicht zu kontrollieren ist. Maßgeblich bleibt der tatsächlich unterstützte und freigegebene Ablauf.

Zum Abschluss der Vorbereitung sollten Sie entscheiden, wer nach einer Änderung am Bestandsfeld oder an einer Vorlage den nächsten Pilotfall erneut prüft. Eine Aktualisierung kann den Preis, die Zuordnung oder die Anzeige beeinflussen, ohne dass der ursprüngliche Verkaufsprozess bewusst geändert wurde. Legen Sie daher fest, welche Referenzfälle bei einer Änderung wiederholt werden. D-059 eignet sich als Muster zur Trennung von Karat- und Gesamtpreis. Ein reservierter und ein zurückgezogener Stein decken getrennte Anforderungen ab. Diese kleinen Prüfungen lassen sich in einem abgesprochenen Testablauf wiederholen, ohne den Live-Bestand zu verändern.

Vereinbaren Sie bei dieser Gelegenheit auch, wie eine Abweichung an die richtige Stelle gemeldet wird. Eine abweichende Karatangabe kann aus der Umwandlung eines Feldes stammen; ein noch sichtbares Angebot kann dagegen auf eine ungeklärte Rücknahme hindeuten. Der Prüfvermerk sollte die Beobachtung verständlich beschreiben, den erwarteten Wert nennen und festhalten, welche freigegebene Empfängeransicht verwendet wurde. Lassen Sie Zugangsdaten oder vertrauliche Angaben dabei aus dem Vermerk. Das hilft, die Ursache einzugrenzen, ohne im Zuge der Fehlerprüfung eine nicht genehmigte Datei oder einen persönlichen Zugang weiterzugeben. Notieren Sie außerdem den Zeitpunkt der Beobachtung.

## Häufige Fragen

### Ist RapNet dasselbe wie Rapaport Trade?

Die offiziellen Unterlagen bezeichnen Rapaport Trade als den aktuellen Namen und RapNet als die frühere Bezeichnung. Prüfen Sie für die konkrete Anbindung die aktuelle Dokumentation.

### Ist mit Instant Inventory automatisch ein eigener Upload möglich?

Nein. Eine Such- oder Anzeigeintegration ist vom genehmigten Weg für die Übermittlung eigener Angebote zu unterscheiden.

### Was kostet D-059 im Beispiel pro Karat?

4.000 USD pro Karat. Bei 1,25 ct ergeben sich für den ganzen Stein 5.000 USD vor etwaigen Zusatzkosten.

### Darf ich die 5.000 USD als Karatpreis übernehmen?

Nein. Das ist der Betrag für den ganzen Stein im Beispiel und darf nicht als Preis pro Karat erscheinen.

### Was gilt bei ausgefülltem Karatpreis und Abschlagswert?

Der offizielle Datei-Upload-Leitfaden gibt dort dem Karatpreis Vorrang. Prüfen Sie die tatsächliche Regel für den verwendeten API-Weg separat.

### Lässt sich der vollständige Datei-Ersatz auf die API übertragen?

Nein. Aus einer Dateianleitung lassen sich keine Wirkungsgrenzen oder Ersetzungsregeln einer API-Operation ableiten.

### Welche Referenz sollte ein Lieferant pflegen?

Eine stabile interne Bestandsnummer und ihre eindeutige Zuordnung zur beabsichtigten Plattformposition. Eine Beschreibung oder Berichtsnummer allein ersetzt diese Zuordnung nicht.

### Wer soll die Zugriffsrechte einrichten?

Der zuständige Konto-Administrator entscheidet über die Freigabe. Verwenden Sie den offiziellen autorisierten Prozess statt eines geteilten persönlichen Mitgliederzugangs.

### Genügt eine erfolgreiche Übertragung als Abnahme?

Nein. Prüfen Sie Preis, Status und die richtige Position in der tatsächlichen Empfängeransicht. Reservierung und verbindliche Zusage bleiben gesonderte Schritte.

### Was nehme ich am besten zur Carat-Logic-Demo mit?

Eine anonymisierte Feldzuordnung und genehmigte Beispiele für verfügbare, reservierte und zurückgezogene Ware. Lassen Sie deren Übermittlung und Anzeige getrennt prüfen.
