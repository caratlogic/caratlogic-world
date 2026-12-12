## Zusammenfassung

Gleichen Sie eine Bestandsumlagerung zeilenweise ab. Für jeden versandten Diamanten muss feststehen, welcher Stein den Tresor verlassen hat, ob die Filiale genau diesen Stein angenommen hat und welche Position noch offen ist. Ein Zustellnachweis für das Paket reicht dafür nicht. Ein zusätzlich vorgefundenes Päckchen darf auch dann keinen erwarteten Stein ersetzen, wenn auf beiden Etiketten 0,90 ct stehen. Buchen Sie bestätigte Teilwareneingänge, halten Sie ungeklärte Ware getrennt und zählen Sie ein erneut übertragenes Empfangsereignis nicht noch einmal. Schließen Sie den Umlagerungsauftrag erst, wenn jede Versandposition durch einen bestätigten Eingang oder einen ausdrücklich genehmigten anderen Abschluss belegt ist.

## Was beim Abgleich wirklich übereinstimmen muss

Um zehn Uhr zeigt der Versanddienstleister „zugestellt“ an. Die Filiale öffnet die Sendung und findet einen eindeutig erwarteten Diamanten sowie ein Päckchen mit einer fremden Kennzeichnung. Das Gewicht auf diesem zweiten Etikett passt zu zwei noch offenen Positionen. Wer jetzt den Zustellstatus in „vollständig empfangen“ übersetzt, macht aus einem Hinweis über die Sendung eine Behauptung über ihren Inhalt. Wer das Päckchen nach Gewicht zuordnet, entscheidet zwischen zwei Steinen, ohne einen von beiden identifiziert zu haben.

Der Abgleich einer Bestandsumlagerung beantwortet deshalb drei Fragen in dieser Reihenfolge: Welche Positionen wurden tatsächlich versandt? Welche dieser Positionen sind am Ziel anhand geeigneter Nachweise eingegangen? Welche Differenz bleibt, wer bearbeitet sie, und was ist über die letzte bestätigte Verwahrung bekannt? Stückzahlen und Karatwerte sind nützliche Kontrollsummen, aber erst nach der Zuordnung der einzelnen Positionen.

Hier geht es um einzelne, lose Diamanten desselben Eigentümers. Der Transport vom Tresor zur Filiale ändert in diesem Beispiel die Verwahrung, nicht das Eigentum. Der Stein gehört deshalb während des Transports weiterhin zum unternehmenseigenen Bestand, liegt aber nicht zugleich im Tresor und in der Filiale. Andere Fälle brauchen eigene Regeln. Bei Kommissionsware muss eine interne Bewegung etwa mit den Vorgaben des Eigentümers vereinbar sein. Eine Bewegung zwischen zwei rechtlich eigenständigen Unternehmen kann andere kaufmännische Folgen haben als eine Umlagerung zwischen zwei Standorten desselben Unternehmens.

## Versand, Empfang und Verfügbarkeit getrennt erfassen

Eine Auftragszeile sagt zunächst, was bewegt werden soll. Die Packliste sagt, was zum Verpackungszeitpunkt zusammengestellt wurde. Erst der bestätigte Versand dokumentiert, dass konkrete Positionen am Abgangsort tatsächlich abgegeben wurden. Die Filiale braucht danach einen eigenen Empfangsnachweis je Position oder eine dokumentierte Ausnahme. Ein Termin im Kalender und ein angekündigter Wareneingang sind für die Einsatzplanung hilfreich, aber kein Beleg dafür, dass der Stein schon vor Ort ist.

Wie ein Warenwirtschaftssystem diese Schritte bucht, hängt von seiner Einrichtung ab. Die deutschsprachige [Microsoft-Dokumentation zu Umlagerungsaufträgen](https://learn.microsoft.com/de-de/dynamics365/business-central/inventory-how-transfer-between-locations) unterscheidet beispielsweise direkte Umlagerungen von Verfahren mit separater Lieferung und separatem Empfang. Sie zeigt auch, dass der Umgang mit Transitbeständen und Teilbuchungen je nach Buchungsvariante unterschiedlich ist. [Oracle dokumentiert die Erfassung einzelner Artikelmengen bei Teillieferungen](https://docs.oracle.com/cd/E26401_01/doc.122/e48931/T446883T443952.htm) in einem eigenen Systemkontext. Beide Quellen beschreiben Produktbeispiele, keine allgemeingültige Vorgabe für den Diamanthandel. Für den Betrieb ist die Frage entscheidend, ob der gewählte Ablauf den tatsächlichen Abstand zwischen Abgang und geprüftem Eingang abbildet.

Am Ziel sind „eingegangen“ und „verkaufsbereit“ ebenfalls zwei verschiedene Aussagen. Eine Mitarbeiterin kann den Stein bereits eindeutig übernommen haben, während eine zweite Prüfung des Zustands oder die Einlagerung noch aussteht. Je nach Betriebsablauf darf der Vertrieb den Stein erst danach verbindlich anbieten. Ein mit Vorbehalt aufgenommener Fund hat dagegen eventuell noch gar keinen auftragsbezogenen Eingang. Der Ort des Fundstücks ist bekannt; seine Zuordnung und Verfügbarkeit sind es nicht. Diese Unterscheidung muss für die Filiale und den Vertrieb im Alltag sichtbar sein.

## Welche Angaben eine prüfbare Umlagerung braucht

Eine interne Stein-ID verbindet den Auftrag mit der Bestandsakte. Die interne Positions-ID verbindet die jeweilige Zusage über den Transfer mit dem Nachweis über ihren Vollzug. Wer später eine Rückfrage klärt, sollte damit nicht erst die Belege einer ganzen Woche nach einem Gewicht von 0,90 ct durchsuchen müssen. Bei einem Wechsel der Verpackung bleibt die Stein-ID stabil. Alte und neue Paketkennzeichen können im Verlauf verknüpft werden, ohne die ursprüngliche Übergabe zu überschreiben.

| **Ebene** | **Angaben für den Abgleich** | **Wofür das Team sie braucht** |
|---|---|---|
| Auftrag | Umlagerungs-ID, Abgangs- und Zielort, erwarteter Termin | Den Vorgang eindeutig finden und verspätete Lieferungen erkennen |
| Position | Stein-ID, Gewicht, Positions-ID, Verpackungs- oder Siegelreferenz | Den erwarteten Stein gegenüber ähnlich schweren Stücken abgrenzen |
| Übergabe | Art des Ereignisses, Zeitpunkt, Buchungszeit, verantwortliche Person, Belegreferenz | Den physischen Ablauf von verspäteter Erfassung oder Wiederholung unterscheiden |
| Abweichung | Tatsächliche Beobachtung, letzter bestätigter Nachweis, Zuständigkeit, Entscheidung | Ungeklärte Ware getrennt halten und den Abschluss später begründen |

Die [GS1-Leitlinie zu EPCIS](https://ref.gs1.org/guidelines/epcis-cbv/2.0.0/) unterscheidet bei Ereignissen unter anderem, was wann, wo und in welchem Prozessschritt geschah. Für eine kleinere Filiale lässt sich diese Denkweise auch ohne Standardintegration anwenden. Fragen Sie bei einer Buchung, wie jemand den Beleg verstehen würde, der an der Übergabe nicht beteiligt war. „Gestern da“ ist kein brauchbarer Zeitpunkt; „unterwegs“ sagt ohne letzte bestätigte Übergabe wenig über die Verwahrung. Erfasst eine App den Scan um 10:00 Uhr und wird er erst um 10:20 Uhr übertragen, können beide Zeitpunkte für die Erklärung einer Differenz wichtig sein.

Zur Identitätsprüfung gehört mehr als das Auslesen eines Codes. Prüfen Sie den Auftrag, die Kennzeichnung des Päckchens und gegebenenfalls weitere Merkmale oder Unterlagen nach der betrieblichen Prüfvorgabe. Je wertvoller oder unklarer die Position, desto wichtiger ist eine klare Zuständigkeit für die Prüfung. Eine Tabellenspalte „geprüft“ ohne Datum, Bearbeiter oder Beleg kann für eine spätere Untersuchung ebenso wenig aussagekräftig sein wie ein Foto, das keiner Position zugeordnet wurde.

## Praxisfall T-017: Drei Diamanten, ein Fremdpäckchen und ein doppelter Scan

Im folgenden fiktiven Beispiel gehen aus Tresor A an Filiale B drei unternehmenseigene Diamanten: D-171 mit 1,20 ct sowie D-172 und D-173 mit je 0,90 ct. Der Umlagerungsauftrag T-017 umfasst drei Steinpositionen mit zusammen 3,00 ct. Es gibt keine Rücksendung oder Mengenanpassung. Die angegebenen Zeiten sind UTC. Die Zahlen in der Spalte „offen“ beziehen sich nur auf diesen Auftrag und sagen nicht, wo ein ungeklärter Stein in diesem Moment tatsächlich liegt.

| **Zeit** | **Bestätigter Vorgang** | **Kumuliert empfangen** | **Offen in T-017** |
|---|---|---|---|
| 09:00 | D-171, D-172 und D-173 versandt | 0 / 0,00 ct | 3 / 3,00 ct |
| 10:00 | D-171 angenommen; X-174 getrennt erfasst | 1 / 1,20 ct | 2 / 1,80 ct |
| 10:20 | D-173 angenommen; erneute Übertragung des D-171-Ereignisses ohne zweite Buchung | 2 / 2,10 ct | D-172 / 0,90 ct |
| 11:30 | D-172 nach eigener Prüfung angenommen; X-174 separat zugeordnet | 3 / 3,00 ct | 0 / 0,00 ct |

Um 09:00 Uhr wird die Übergabe der drei konkret benannten Positionen bestätigt. Die 3,00 ct verlassen die Verwahrung von Tresor A und werden in diesem Beispiel als Transitbestand erfasst. Unternehmensweit sind es noch dieselben drei Steine. Die Filiale hat zu diesem Zeitpunkt einen angekündigten Eingang, aber noch keinen verfügbaren Bestand aus T-017.

Um 10:00 Uhr liegt zwar der Zustellnachweis für die Sendung vor, doch die Filiale kann zunächst nur D-171 eindeutig abgleichen. Sie verbucht deshalb 1,20 ct für T-017. Das ebenfalls physisch vorgefundene Päckchen X-174 ist mit 0,90 ct gekennzeichnet, steht aber nicht auf dem Auftrag. Der Fund kommt in die Liste der Wareneingangsabweichungen und bleibt bis zur Prüfung nicht verfügbar. Die Filiale legt fest, wer das Päckchen und welche Belege prüfen soll. D-172 und D-173 bleiben beide im Auftrag offen. Das Team hält den letzten bestätigten Vorgang fest, ohne aus dem fehlenden Empfang zu schließen, dass sich die Steine noch beim Transportdienstleister befinden.

Um 10:20 Uhr nimmt die Filiale D-173 nach Prüfung entgegen. Gleichzeitig überträgt das Gerät beim Wiederverbinden denselben bereits verarbeiteten Empfang für D-171. Der erste Empfang muss weiterhin nachvollziehbar sein; die erneute Übermittlung darf aber keine zweite Bestandsbuchung auslösen. Für T-017 gelten nun 1,20 ct plus 0,90 ct, also 2,10 ct bestätigter Eingang. D-172 bleibt mit 0,90 ct offen. Der beobachtete Fund X-174 erscheint weiterhin außerhalb dieser Summe. Eine Auswertung des Empfangsbereichs kann ihn anzeigen, ohne ihn als bestätigten Bestandteil von T-017 zu zählen.

Um 11:30 Uhr klärt die Filiale beide offenen Fragen mit getrennten Belegen. X-174 lässt sich seiner eigenen dokumentierten Bewegung zuordnen. D-172 wird später am Ziel eindeutig identifiziert und als Eingang für T-017 erfasst. Erst danach stimmen die drei empfangenen Stein-IDs mit den drei versandten IDs überein. Die offenen Stücke und offenen Karat fallen auf null. Wäre D-172 nicht angekommen, müsste die Position in der Abweichungsliste bleiben, bis ein berechtigter Mitarbeiter anhand der Nachweise über die weitere Behandlung entscheidet. Eine fiktive Empfangsbuchung würde zwar den Bildschirm bereinigen, aber die Ursache und den letzten belastbaren Beleg verschleiern.

Für diesen Fall lautet die Mengenprobe: bestätigter Eingang plus offene Versandpositionen gleich bestätigter Versand, jeweils nach Stücken und Karat. Um 10:20 Uhr sind das zwei plus eins gleich drei Stücke und 2,10 ct plus 0,90 ct gleich 3,00 ct. Diese Probe ist notwendig, aber nicht hinreichend. Würde X-174 fälschlich für D-172 gebucht, ergäbe die Addition ebenfalls 3,00 ct. Der Abgleich der IDs ist der Teil der Kontrolle, den keine Summenformel ersetzen kann.

## Differenzen bearbeiten, ohne Belege zu verlieren

Für fehlende, unerwartete oder beschädigte Ware ist ein eigener Vorgang sinnvoll. Vermerken Sie, was beobachtet wurde, was noch unklar ist, wer den Fall übernimmt und bis wann der nächste Abgleich erfolgen soll. Die Filiale kann zunächst das Versandmanifest, die Paketkennzeichnung und die bestätigten Übergaben mit dem Tresorteam vergleichen. Prüfen Sie auch, ob ein zweiter Auftrag für dieselbe Lieferung existiert. Ein Treffer ist allerdings erst dann belastbar, wenn sich der Fund mit diesem zweiten Vorgang und nicht bloß mit einem passenden Gewicht verbinden lässt.

Falls ein Empfang doppelt übertragen wird, sollte der ursprüngliche Beleg nicht entfernt werden. Hilfreich ist eine stabile Ereigniskennung: Ein erneuter Eingang derselben Nachricht kann so erkannt werden, ohne einen echten späteren Empfang derselben Stein-ID pauschal zu unterdrücken. Der gleiche Stein kann das Unternehmen im Laufe der Zeit mehrfach durchlaufen. Eine Prüfung allein nach Stein-ID würde deshalb auch berechtigte spätere Bewegungen treffen. Verknüpfen Sie Ereigniskennung, Transferposition und Art des Vorgangs. Ist unklar, ob ein zweiter Scan bloß eine Wiederholung oder eine Korrektur darstellt, entscheidet die Prüfung des Rohereignisses und des zugehörigen Belegs. Eine Korrektur muss als solche erkennbar bleiben.

Ebenso wichtig ist ein klarer Umgang mit einer Buchung, die bereits falsch im Bestand steht. Ist ein falscher Empfang bestätigt worden, halten Sie die Änderung mit einem begründeten Gegen- oder Korrekturvorgang nach dem betrieblichen Verfahren fest. Verknüpfen Sie ihn mit der ursprünglichen Buchung und halten Sie fest, wer ihn freigegeben hat. Überschreiben Sie nicht einfach Identität, Menge oder Zeitpunkt. Sonst ist der sichtbare Endbestand möglicherweise richtig, aber niemand kann erklären, welche Auswertung zu welcher Uhrzeit fehlerhaft war oder warum die Filiale einen Stein zwischenzeitlich angeboten hat.

### Wann ein Sammelbeleg für mehrere Sendungen nicht ausreicht

Eine Filiale kann am selben Vormittag mehrere Lieferungen aus demselben Tresor übernehmen. Eine separate Transportreferenz hilft dann, ist aber nicht immer eindeutig: Ein Umkarton kann Ware aus mehreren Aufträgen enthalten, und ein Auftrag kann auf zwei Transporte verteilt sein. Halten Sie deshalb fest, welches einzelne Päckchen zu welcher Auftragsposition gehört und wann diese Verpackung übergeben wurde. Wenn die Filiale zwei Päckchen gemeinsam annimmt, dürfen die beiden Nachweise zusammengehören, ohne dass die Positionen selbst zusammengelegt werden. So lässt sich später noch feststellen, welcher Stein Teil einer zweiten Sendung war und ob der Auftrag nur teilweise geliefert wurde oder eine bestätigte Versandposition tatsächlich fehlt.

## Den Ablauf in der Filiale und in der Software erproben

Der Tagesabschluss sollte nicht nur alle Umlagerungen mit offenen Mengen zeigen. Sinnvoll ist eine Trennung nach erwarteten, tatsächlich versandten und überfälligen Positionen, nach schon angenommenen Steinen mit ausstehender Freigabe sowie nach physischen Funden ohne gesicherte Zuordnung. Lassen Sie für offene Fälle immer den Verantwortlichen und die nächste Aktion erkennen. So ruft der Vertrieb nicht zuerst bei der falschen Filiale an, und die Filiale bucht keinen Stein, um einen scheinbar verspäteten Auftrag aus ihrer Liste zu bekommen.

Ein Pilot mit wenigen ausgewählten Positionen ist aussagekräftiger als eine Vorführung mit drei reibungslos ankommenden Steinen. Verwenden Sie T-017 als Testskript. Bitten Sie das Systemteam, den Versand zu bestätigen, eine korrekte Teilannahme zu buchen, einen gleich schweren Fremdfund getrennt aufzunehmen und denselben Scan erneut zu übertragen. Kontrollieren Sie bei jedem Schritt, was Tresor, Filiale und Vertrieb jeweils sehen. Prüfen Sie beim letzten Eingang, ob die offene Position geschlossen wird, ohne dass der Fremdfund jemals zum Lieferumfang von T-017 wird. Geben Sie für den Test konkrete Sollwerte vor, statt die Vorführung mit der Frage „Kann das System Umlagerungen?“ zu beginnen.

Die öffentliche Beschreibung der [Diamantbestandsverwaltung von Carat Logic](/de/features/diamond-inventory) nennt die Zuordnung zu Lager- oder Filialstandorten und genaueren Plätzen wie Tresor, Box oder Regal sowie das Dokumentieren von Umlagerungen und das Bestätigen von Versand und Empfang. Das sind belegte Ausgangspunkte. Ob die Buchung eines Teilwareneingangs je Stein, eine erneute Ereignisübertragung, die Behandlung eines ungeklärten Fremdpäckchens und die Verkaufsfreigabe in Ihrer Einrichtung genau wie im Beispiel abgebildet werden können, sollten Sie in einer [Carat Logic Demo](/de/contact-us?tab=demo) am konkreten Ablauf prüfen.

## Häufige Fragen

### Wie gleiche ich eine Umlagerung zwischen Tresor und Filiale ab?

Vergleichen Sie die tatsächlich versandten und die am Ziel bestätigten Positionen anhand ihrer IDs. Prüfen Sie anschließend Stückzahlen und Karat, klären Sie jede offene Position und dokumentieren Sie den Abschluss mit dem passenden Nachweis.

### Reicht der Zustellnachweis des Transportdienstleisters als Wareneingang?

Er kann die Übergabe der Sendung dokumentieren, beweist aber nicht die Identität jedes enthaltenen Steins. Für den positionsbezogenen Wareneingang ist der Abgleich durch die empfangende Stelle maßgeblich.

### Was mache ich bei einem Teilwareneingang?

Buchen Sie die eindeutig zugeordneten Positionen. Nicht bestätigte Versandpositionen bleiben offen. Stellen Sie sicher, dass eine Teillieferung nicht versehentlich den gesamten Umlagerungsauftrag schließt.

### Kann ich ein zusätzliches Päckchen mit passendem Gewicht zuordnen?

Nicht allein nach Gewicht. Zwei Diamanten können denselben Karatwert haben. Erfassen Sie den Fund getrennt und verwenden Sie eine passende Identitäts- und Belegkette zur endgültigen Zuordnung.

### Wie erkenne ich einen doppelt übertragenen Wareneingang?

Vergleichen Sie die Ereigniskennung und die zugehörige Transferposition mit dem bereits gebuchten Eingang. Eine Wiederholung desselben Ereignisses darf nicht erneut gebucht werden. Ein neuer, legitimer Empfang desselben Steins bleibt davon zu unterscheiden.

### Gehören Diamanten im Transit weiter zum eigenen Bestand?

Bei der beschriebenen Bewegung innerhalb desselben Unternehmens und ohne Eigentumswechsel ja. Sie gehören aber nicht gleichzeitig zum physischen Tresor- und Filialbestand. Vertrags- und Eigentumslage bei abweichenden Fällen separat prüfen.

### Ist ein gebuchter Wareneingang schon zum Verkauf freigegeben?

Nicht zwingend. Der Betrieb kann Eingang, Zustandsprüfung, Einlagerung und Verkaufsfreigabe voneinander trennen. Der Vertrieb sollte den Status sehen, der für eine verbindliche Zusage maßgeblich ist.

### Wann darf eine offene Position als abgeschlossen gelten?

Wenn der erwartete Stein nachweislich angenommen wurde oder eine berechtigte Stelle eine andere Auflösung dokumentiert und freigegeben hat. Ein ungeklärter Verlust darf nicht durch eine Empfangsbuchung kaschiert werden.

### Welche Unterlagen helfen, wenn ein Diamant fehlt?

Sichten Sie den Auftrag, die bestätigte Versandliste, die Paket- und Siegelreferenzen, die Übergabebelege und die Erfassung der Filiale. Halten Sie die letzte nachgewiesene Verwahrung fest, statt einen aktuellen Ort zu vermuten.

### Was sollte ich bei einer Software-Demo verlangen?

Lassen Sie eine Umlagerung mit Teilannahme, gleich schwerem Fremdpäckchen und wiederholtem Empfangsereignis vorführen. Prüfen Sie dabei die Zwischenbestände, die offenen Positionen und den Verlauf nach einer bestätigten Korrektur.
