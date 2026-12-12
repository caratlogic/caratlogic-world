## Zusammenfassung

Eine Schnittstelle für Diamantenbestände sollte nur die für den Empfänger freigegebenen Daten übertragen: eine stabile Artikelreferenz, ausgewählte geprüfte Merkmale, den wirksamen Bestandsstatus und gegebenenfalls einen für dieses Konto genehmigten Angebotspreis. Legen Sie pro Feld fest, welches System den Wert führt, wie Änderungen nummeriert werden und wie ein fehlender Wert zu verstehen ist. Im fiktiven Fall API-058 wird D-058 in Revision 17 als verfügbar und in Revision 18 als reserviert geführt. Trifft Revision 17 verspätet ein, darf sie den neueren Status nicht überschreiben. Eine zweite Übermittlung von Revision 18 darf weder ein zweites Angebot noch eine zusätzliche Reservierung erzeugen. Einkaufskosten, Lieferant und sensible Kundendaten gehören nicht in den beschriebenen Datenaustausch.

## Erst den Zweck der Schnittstelle festlegen

Ein Vertriebspartner will wissen, welche Steine für sein Sortiment in Frage kommen. Ein internes System muss womöglich die Merkmale eines bestimmten Diamanten anzeigen. Beides kann einen Bestandsdatenaustausch rechtfertigen, aber der erforderliche Umfang ist nicht zwangsläufig gleich. Beschreiben Sie zuerst, welche Entscheidung der Empfänger auf Grundlage der Daten treffen soll. Braucht er lediglich eine Auswahl mit Gewichten und Status, oder gehört ein genehmigtes Angebot mit eigener Gültigkeit zum Ablauf? Ein technisch mögliches Feld ist noch kein fachlich notwendiges Feld. Der Datenaustausch sollte aus der konkreten Aufgabe folgen, nicht aus der Zahl der Spalten, die im internen Warenbestand verfügbar sind.

Für viele Zwecke genügt eine lesende Schnittstelle. Der Empfänger erhält den freigegebenen Stand, ohne die führende Bestandsakte verändern zu können. Eine Reservierung, eine Preisänderung oder eine Rücknahme erfordert dagegen eine betrieblich genehmigte Verarbeitung mit eigener Zuständigkeit. Treffen Sie diese Entscheidung ausdrücklich. Eine als Bestandsabfrage eingeführte Schnittstelle sollte nicht später stillschweigend Schreibrechte erhalten, nur weil ein Partner auch eine Bestandsänderung anstoßen möchte. Modellieren Sie Anfrage und bestätigte Änderung getrennt, wenn beide tatsächlich zum vereinbarten Ablauf gehören.

Benennen Sie auf beiden Seiten eine zuständige Rolle für Rückfragen und Abweichungen. Wenn der Partner eine ungültige Gewichtsangabe meldet, muss klar sein, wer den Quellwert prüft. Wenn der lokale Zustand korrekt, die Empfängeransicht aber falsch ist, liegt die erste Prüfung möglicherweise auf der Empfängerseite. Diese Unterscheidung verkürzt die Korrektur und vermeidet, dass mehrere Teams gleichzeitig voneinander abweichende Änderungen vornehmen. Halten Sie auch fest, wo der verbindliche Verfügbarkeitsstand vor einer Zusage überprüft wird. Eine lesende Kopie ist nicht schon deshalb führend, weil sie im Tagesgeschäft häufiger geöffnet wird.

## Welche Felder sinnvoll sind und welche intern bleiben

Die interne Bestandsnummer sollte stabil bleiben, solange dieselbe Position gemeint ist. Sie ist die Grundlage, mit der Empfänger eine Änderung einem vorhandenen Datensatz zuordnen. Legen Sie daneben eine eindeutige Darstellung für Steinart, Form, Gewicht und Gewichtseinheit fest, soweit diese für den jeweiligen Empfänger freigegeben sind. Eine lesbare Beschreibung allein ist unzuverlässig: Zwei Diamanten können die gleiche Beschreibung und das gleiche auf zwei Nachkommastellen gerundete Gewicht haben. Ein eindeutiger Wert und eine genaue Definition erlauben es, beide Positionen auch bei späterer Korrektur auseinanderzuhalten.

| **Feldgruppe** | **Beispiel für D-058** | **Warum die Trennung wichtig ist** |
|---|---|---|
| Stabile Referenz | D-058 | Der Statuswechsel erzeugt keinen neuen Stein |
| Freigegebene Merkmale | Loser runder natürlicher Diamant, 1,23 ct | Merkmale brauchen feste Namen und Einheiten |
| Angebot | 5.200 EUR, nur bei Genehmigung für dieses Konto | Ein Preis ist nicht automatisch für alle Empfänger bestimmt |
| Bestand und Version | Reserviert, Revision 18 | Die aktuelle Änderung bleibt von verspäteten Daten unterscheidbar |

Labor- und Zertifikatsangaben sollten ebenfalls klar bezeichnet werden. Aussteller und Nummer eines Berichts sind unterschiedliche Werte. Sie gehören weder in die Artikelreferenz noch sind sie für sich genommen ein Nachweis, dass der Bericht dem tatsächlich angebotenen Stein zugeordnet ist. Soweit weitere Berichtsinformationen übertragen werden dürfen, dokumentieren Sie deren Quelle und Bedeutung. Fehlt ein Wert zur Laboreinstufung, dürfen Partner weder ein positives noch ein negatives Ergebnis daraus ableiten. Dass eine Schnittstelle eine Berichtsnummer transportieren kann, sagt nichts über die Echtheit oder die physische Zuordnung der Unterlagen aus.

Einkaufskosten, Lieferantenbezüge und sensible Kundendaten bleiben in dieser Käufer- oder Partneransicht intern. Geben Sie dem Partner eine Ausgabe mit einem bewusst eingeschränkten Feldumfang, statt einen internen Datensatz zu übertragen und auf eine spätere Ausblendung zu vertrauen. Beim Preis ist die Beziehung zum Empfängerkonto entscheidend. Ein für das geprüfte Konto genehmigter Wert darf nicht als frei verwendbarer Standardwert gespeichert werden. Definieren Sie, ob der Preis in dieser Ansicht überhaupt erscheint und wie ein zurückgezogener Preis behandelt wird. Eine fehlende Preisangabe sollte nie still durch einen internen Einkaufswert oder den Preis eines anderen Kontos ersetzt werden.

## API-058: Ein verspäteter Stand darf eine Reservierung nicht aufheben

Im fiktiven Ablauf ist D-058 ein loser runder natürlicher Diamant mit 1,23 ct. Ein Angebot von 5.200 EUR gehört nur dann zum externen Datensatz, wenn es für das angesprochene Partnerkonto genehmigt ist. Das führende Bestandssystem führt D-058 in Revision 17 als verfügbar. Danach wird der Stein reserviert; Revision 18 trägt den Status „reserviert“. Beide Meldungen beziehen sich auf dieselbe Position. Das neuere Ereignis ändert die Verfügbarkeit, erzeugt aber keinen zweiten Datensatz und löst keinen Verkauf aus.

Wenn Revision 18 zuerst ankommt und Revision 17 später folgt, bewahrt der Empfänger den Status aus Revision 18. Die Empfangsreihenfolge beschreibt, wann Meldungen auf der Empfängerseite eingetroffen sind. Sie sagt nicht, welche Änderung im führenden System zuletzt galt. Erhält der Empfänger Revision 18 erneut, sollte derselbe freigegebene Bestand weiterhin als reserviert erscheinen. Er legt weder ein weiteres Angebot an, noch behandelt er die wiederholte Meldung als neue Reservierung. Diese Regeln gehören in die vereinbarte Verarbeitung, nicht bloß in die Beschreibung einer Oberfläche.

Verwenden Sie für dieses Modell eine vom führenden System vergebene Revision mit klar definiertem Geltungsbereich. Geben Sie an, ob sie für den einzelnen Stein, für einen Bestandsdatensatz oder für eine andere fest vereinbarte Einheit gilt. Halten Sie den fachlichen Änderungszeitpunkt in UTC getrennt vom Empfangszeitpunkt fest. Zeigt eine Oberfläche zusätzlich Ortszeit an, sollte die Umrechnung die Reihenfolge der Revisionen nicht neu bestimmen. In der Prüfung muss erkennbar sein, welche Änderung tatsächlich übernommen, welche als älter übersprungen und welche wegen ungültiger Daten zurückgewiesen wurde.

## Fehlende Werte und Rücknahmen ausdrücklich unterscheiden

Ein Wert kann auf mehrere Arten fehlen. Bei einer Teilaktualisierung kann ein nicht mitgesendetes Feld bedeuten, dass der bisherige Wert unverändert bleibt. Ein ausdrücklich leerer Wert kann je nach Vereinbarung bedeuten, dass keine verwendbare Angabe vorliegt. Die Rücknahme eines bisher veröffentlichten Angebots kann eine eigene Meldung benötigen. Legen Sie diese Bedeutungen fest, bevor Ihr Partner Daten verwendet. Die Begriffe sind nicht austauschbar. Ein System, das jedes fehlende Feld löscht, arbeitet anders als eines, das bei jeder Lücke den letzten bekannten Wert weiter anzeigt.

Besonders sichtbar wird der Unterschied bei einem Angebotspreis. Fehlt beim reinen Statuswechsel auf Revision 18 eine Preisangabe, muss geklärt sein, ob sie unberührt bleiben soll und ob ein reservierter Artikel den Preis in der Käuferansicht überhaupt anzeigen darf. Widerruft das führende System das Angebot ausdrücklich, darf der Empfänger nicht einfach auf die alte Fassung zurückfallen. Bei Berichtsangaben ist die Situation ähnlich: Ein nicht übermittelter Aussteller lässt nicht erkennen, ob kein Bericht vorliegt, die Angabe nicht freigegeben wurde oder das Feld in dieser Meldung unverändert blieb.

Dokumentieren Sie außerdem, wie eine Position aus der externen Auswahl entfernt wird. Ein fehlender Stein in einer Teilmenge ist keine verlässliche Rücknahme. Bei einer vollständigen, erfolgreich verarbeiteten Bestandsaufnahme kann das Fehlen eine andere Bedeutung haben, wenn dies klar vereinbart wurde. Unterscheiden Sie die vollständige Ausgabe von der Einzeländerung. Halten Sie fest, ob nach einer Rücknahme nur die Anzeige endet oder auch eine lokale Angebotsreferenz geschlossen werden soll. Frühere Bewegungen und bereits entstandene Aufträge dürfen dadurch nicht kommentarlos verschwinden.

## Wiederholungen und Fehler auf beiden Seiten behandeln

Beschreiben Sie, welche Daten der Empfänger akzeptiert, überspringt oder zurückweist. Eine neue und gültige Revision kann übernommen werden. Eine ältere Meldung lässt sich als ohne Änderung verarbeitet erfassen. Ein gleichlautendes Duplikat kann ohne erneute fachliche Wirkung beendet werden. Eine Meldung mit unbekannter Einheit, ungültiger Referenz oder einem Konflikt zwischen gleicher Revision und abweichendem Inhalt sollte zur Prüfung gemeldet werden. Ohne diese Abgrenzung kann ein Team aus einer allgemeinen Erfolgsmeldung schließen, dass die sichtbare Käuferansicht in jedem Fall verändert wurde.

Bei einem Verbindungsabbruch ist manchmal nicht sofort klar, ob eine Meldung schon verarbeitet wurde. Legen Sie deshalb vorher fest, welche Wiederholungen zulässig sind und wie eine bereits erfolgte Änderung erkannt wird. Der [IETF-Standard zur Idempotenz von HTTP-Methoden](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) erläutert die vorgesehene Wirkung wiederholter identischer Anfragen für entsprechende Methoden. Daraus folgt keine durchgehende Garantie, dass Reservierungen, interne Meldungen und nachgelagerte Systeme jeweils genau einmal aktualisiert werden. Die fachliche Probe zu Revision 18 muss zeigen, dass die konkrete Implementierung keine zweite Reservierung oder Liste erzeugt.

Eine Schnittstellenbeschreibung nach der [OpenAPI-Spezifikation](https://spec.openapis.org/oas/) kann helfen, die tatsächlich vereinbarten Datenformen, Operationen und Antworten nachvollziehbar zu dokumentieren. Sie ersetzt nicht die Entscheidung über Bestandsführung, Feldfreigabe und Empfängerräume. Hinterlegen Sie die Bedeutung der Werte zusätzlich so, dass ein Vertriebsteam die Fälle nachvollziehen kann. Ein gut definiertes Feld für „reserviert“ hilft nur, wenn alle Beteiligten wissen, ob der Zustand eine unverbindliche Vormerkung, eine nicht verfügbare Einheit oder eine verbindliche Buchung beschreibt. Vermeiden Sie es, aus einer technischen Benennung einen nicht vereinbarten kaufmännischen Zustand abzuleiten.

## Datenabgleich ist mehr als ein erfolgreiches Sendeprotokoll

Planen Sie einen periodischen Abgleich zwischen der genehmigten Ausgabe des führenden Bestands und der tatsächlich verwendeten Empfängeransicht. Prüfen Sie Artikelreferenz, Merkmale, Status und erlaubte Preise getrennt. Ein übertragener Datensatz kann formal vollständig sein, obwohl die Anzeige weiterhin die falsche Revision nutzt. Ebenso kann eine Käuferansicht den richtigen Status zeigen und im Export noch einen alten Wert ausgeben. Lassen Sie bei der Abnahme nicht nur eine technische Bestätigung zählen, sondern öffnen Sie die kaufmännisch relevante Ansicht mit zulässigen Testdaten und dem vorgesehenen Zugriff.

Eine nützliche Probe verwendet den Beispieldatensatz in drei Reihenfolgen. Zuerst kommen Revision 17 und dann 18 an. Danach wird in einer getrennten Testreihe zuerst Revision 18 und dann 17 verarbeitet. Zum Schluss erhält der Empfänger Revision 18 zweimal. Der wirksame Bestand soll jeweils D-058 als reserviert zeigen, sofern die neuere Revision erfolgreich verarbeitet wurde. Halten Sie bei jedem Durchgang fest, was akzeptiert, übersprungen oder zurückgewiesen wurde und was im Verkauf sichtbar ist. Nutzen Sie für diesen Test keine echten Kundendaten und keine nicht genehmigten Werte.

Ergänzen Sie eine Rücknahme und einen Preiswechsel für ein zweites, vorbereitetes Konto. Testen Sie, dass der Rückzug zur vereinbarten Entfernung oder Deaktivierung führt und dass ein zuvor nur für das erste Konto genehmigter Preis nicht auf das zweite übergeht. Wenn ein Unterschied im Abgleich gefunden wird, sollte die zuständige Person beurteilen, ob eine erneute Bereitstellung, eine korrigierte Zuordnung oder eine Bereinigung der Empfängeransicht nötig ist. Automatisches Wiederholen allein repariert keine falsch verstandene Feldbedeutung. Bewahren Sie die korrigierte Zuordnung und den Zeitpunkt des erneuten Abgleichs im internen Verlauf auf.

## Den Feldvertrag vor Einsatz mit Carat Logic prüfen

Die öffentliche Übersicht zum [Diamantenbestand von Carat Logic](/de/features/diamond-inventory) beschreibt Positionen und Merkmale, Zertifikatsdaten, Bestandsstatus, benutzerdefinierte Felder und Exportkontrollen. Die [Carat-Logic-Website](/de) nennt Marktplatzanbindungen und API-Schlüssel im Zusammenhang mit Paketen. Daraus lässt sich kein genauer öffentlicher Feldvertrag für Ihre Integration ableiten. Klären Sie, welche Richtung und welcher Umfang tatsächlich unterstützt werden und wie Empfängerberechtigungen, Statuswechsel und Korrekturen in Ihrer vorgesehenen Konfiguration abgebildet werden.

Bringen Sie zur [Carat-Logic-Demo](/de/contact-us?tab=demo) eine anonymisierte Erwartungstabelle mit Position, Gewicht, Status, Revision und dem freigegebenen Preis. Lassen Sie sich zeigen, welche Werte führend sind und was eine Empfängerausgabe konkret enthält. Fragen Sie außerdem, welche Teile der Verarbeitung Sie selbst verantworten müssen, darunter Abgleich, Wiederholung und Freigabe eines neuen Felds. Eine allgemeine Zusage zur Anbindung hilft weniger als ein klar abgegrenztes Beispiel, das beide Teams in der jeweils zulässigen Umgebung reproduzierbar prüfen können.

Bewahren Sie vor der Inbetriebnahme eine freigegebene Fassung der Zuordnung auf. Sie sollte auch Beispiele für unklare und fehlende Werte enthalten, nicht nur den erfolgreichen Normalfall. Vereinbaren Sie, wie neue Felder angekündigt werden und wer prüfen muss, ob sie intern bleiben oder für den Partner geeignet sind. Wenn das nächste Projekt dieselben Steine anders beschreibt, lässt sich durch diese Unterlage feststellen, ob eine echte Bedeutungsänderung vorliegt oder nur eine neue Bezeichnung. Die Dokumentation bleibt deshalb eine Arbeitsgrundlage und sollte bei genehmigten Änderungen mitgeführt werden.

## Wenn der Empfänger einen anderen Stand anzeigt

Ein Abgleich muss auch damit rechnen, dass das Team vorübergehend zwei unterschiedliche Werte sieht. Setzen Sie in einem solchen Fall keine Zufallsregel ein, die einfach den zuletzt empfangenen Preis oder Status übernimmt. Prüfen Sie zunächst, ob beide Ansichten dieselbe Position und dasselbe freigegebene Empfängerkonto betreffen. Vergleichen Sie dann die Revision im führenden System mit dem zuletzt erfolgreich übernommenen Stand. Ist die neue Revision noch nicht verarbeitet, sollte der Vertrieb die tatsächliche Verfügbarkeit vor einer Zusage nachprüfen. Ein entsprechender Hinweis in der Arbeitsanweisung hilft auch der Person, die den Vorfall nicht selbst entdeckt hat.

Wenn Bestand und Preis unabhängig voneinander geführt werden, kann eine Untersuchung zwei Zuständigkeiten berühren. Eine Person klärt die Reservierung, eine andere die Genehmigung des Angebots. Halten Sie fest, welche Wirkung davon bereits auf der Empfängerseite sichtbar ist. Eine gemeldete fehlende Preisfreigabe darf nicht dazu führen, dass ein reservierter Stein wieder angezeigt wird. Umgekehrt soll ein richtig übernommener Status eine falsche Preiszuordnung nicht verdecken. Vor Abschluss des Vorfalls prüfen Sie beide Werte noch einmal in genau der Ansicht, die für das betroffene Konto vorgesehen ist.

## Häufige Fragen

### Welche Mindestdaten braucht eine Diamanten-Schnittstelle?

Eine stabile Artikelreferenz und die für den Zweck genehmigten Merkmale und Statuswerte. Ein Angebotspreis gehört nur bei entsprechender Kontofreigabe in die Ausgabe.

### Was passiert mit Revision 17 nach Revision 18?

Die ältere Meldung wird nicht als wirksamer neuer Stand übernommen. Im Beispiel bleibt D-058 als reserviert geführt.

### Erzeugt die zweite Meldung von Revision 18 eine weitere Reservierung?

Nein. Die festgelegte Verarbeitung muss eine Wiederholung erkennen und darf daraus keine zweite Reservierung oder ein zusätzliches Angebot machen.

### Was unterscheidet Änderungszeit und Empfangszeit?

Die Änderungszeit beschreibt, wann die Quelle den fachlichen Wechsel festhält. Die Empfangszeit zeigt, wann die Meldung beim Partner angekommen ist.

### Bedeutet ein fehlendes Feld dasselbe wie ein leerer Wert?

Nicht zwingend. Die vereinbarte Bedeutung muss für nicht gesendete Felder, leere Werte und ausdrückliche Rücknahmen getrennt feststehen.

### Ist der Angebotspreis von 5.200 EUR für jedes Konto sichtbar?

Nein. Er ist im Beispiel nur für das dafür genehmigte Partnerkonto vorgesehen.

### Gehören Einkaufskosten und Lieferant in die Partnerausgabe?

Nein, in der beschriebenen Bestandsansicht bleiben interne Kosten, Lieferantenbezüge und sensible Kundendaten außerhalb der Freigabe.

### Ersetzt ein Laborbericht die interne Artikelreferenz?

Nein. Aussteller und Berichtsnummer werden getrennt erfasst. Sie ersetzen weder die Artikelreferenz noch die Prüfung der Zuordnung.

### Wann ist ein lesender Zugriff die bessere Wahl?

Wenn der Partner lediglich freigegebene Daten anzeigen oder vergleichen soll. Schreibvorgänge benötigen eine eigene Vereinbarung und Zuständigkeit.

### Belegt die Website einen bestimmten API-Feldvertrag?

Nein. Prüfen Sie den tatsächlich unterstützten Vertrag, die Richtung der Anbindung und den Ablauf für Reservierungen und Korrekturen gesondert.
