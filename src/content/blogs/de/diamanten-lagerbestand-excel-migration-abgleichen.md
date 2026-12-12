## Zusammenfassung

Beim Wechsel von Excel zu einer Diamanten-Lagersoftware sollten Sie den freigegebenen Quellbestand mit einem Export des tatsächlich importierten Bestands abgleichen. Prüfen Sie nicht nur Stück- und Karatzahlen. Ein Diamant kann mit dem richtigen Gewicht im System stehen, aber fälschlich zum Verkauf verfügbar sein. Andersherum kann eine verlorene führende Null zwei ehemals unterschiedliche Bestandsnummern auf dieselbe Kennung bringen. Ein abgeschlossener Import belegt nur, dass eine Datei verarbeitet wurde, nicht dass der richtige Bestand verkaufbar ist.

Frieren Sie den Ausgangsbestand eindeutig ein, sichern Sie Rohwerte und Zielschlüssel, und vergleichen Sie die Daten zunächst je Datensatz. Prüfen Sie danach Mengen und Gewichte je Bestandsgruppe, Eigentums- und Verwahrstatus. Geben Sie Verkaufslisten und angeschlossene Feeds erst nach dokumentierter Freigabe frei. In diesem Leitfaden geht es um den Abgleich am Umstellungstag, nicht um einen allgemeinen Einführungsplan.

## Zuerst entscheiden, was im Quellbestand überhaupt gezählt wird

Eine Zeile in Excel ist nicht zwingend ein Bestandssatz. Manche Händler halten je losem Stein eine Stammdatenzeile vor und ergänzen sie durch getrennte Zeilen zum Zertifikat, zu Verkaufsangeboten oder zu Bewegungen. Andere führen Steinpartien als eine Zeile und dokumentieren deren Inhalt auf einem zusätzlichen Tabellenblatt. Zählen Sie nicht einfach alle ausgefüllten Zeilen. Definieren Sie vorher, was im zum Stichtag abzugleichenden Bestand als einzelner logischer Datensatz gilt.

Eine praktikable Definition könnte lauten: Einzeln geführte lose Diamanten zählen je Stein; Partien zählen als Partien, sofern sie im Zielsystem so geführt werden. Bei einer Partie mit zusätzlich aufgelisteten Einzelsteinen sollten Sie vor der Migration klären, ob diese Angaben nur die Zusammensetzung beschreiben oder ob sie selbst Lagerpositionen sind. Der gleiche Bestand darf im Vergleich nicht einmal als Summe der Einzelgewichte und noch einmal als Partiegewicht auftauchen.

Dokumentieren Sie auch, welche Bestandsgruppen der Vergleich enthält. Eine historische Verkaufszeile, ein beim Kunden auf Memo befindlicher Stein und ein verfügbarer Stein sind nicht austauschbar. Wenn Sie abgeschlossene Historie bewusst außerhalb des ersten Imports aufbewahren, schreiben Sie das in die Abgrenzung. So kann eine erklärbare Differenz vom fehlenden aktiven Datensatz unterschieden werden. Eine freie Textzeile wie „Altes fehlt absichtlich“ ist dagegen zu unscharf für eine belastbare Freigabe.

## Eine Momentaufnahme mit kontrollierter Übergabe erstellen

Speichern Sie eine schreibgeschützte Arbeitskopie mit Zeitstempel, Dateiversion und Name der freigebenden Person. Halten Sie fest, welche Tabellenblätter einbezogen werden und welche Rohdaten wegen ausgeblendeter Spalten, Filtern, Formeln oder Verweisen auf andere Dateien gesondert berücksichtigt werden müssen. Prüfen Sie Summen nicht nur anhand der sichtbaren Zeilen einer gefilterten Ansicht. Prüfen Sie bei Formeln, ob tatsächlich die berechneten Werte zum Stichtag oder versehentlich alte Zwischenergebnisse übernommen werden.

Während der Umstellung können sich Bestände ändern. Wer den Verkauf nicht vollständig unterbrechen kann, braucht einen separaten und geordneten Nachlauf für Bewegungen nach dem Stichtag. Besprechen Sie, wer einen Memo-Ausgang, eine Rückgabe oder einen Verkauf in dieser Phase erfasst und wann er im Zielsystem nachgetragen wird. Die Ausgangsdatei sollte nicht still verändert werden, sobald die Prüfung begonnen hat. Anderenfalls ist später nicht mehr erkennbar, ob eine Abweichung beim Import oder durch eine Bewegung nach der Momentaufnahme entstanden ist.

Die erste Kontrollliste sollte mindestens die logischen Gesamtpositionen und das Gewicht in Karat enthalten. Notieren Sie die Werte außerdem gruppiert, zum Beispiel nach Einzeldiamanten und Partien sowie nach den für Sie relevanten Statusgruppen. Bewahren Sie den freigegebenen Quellstand und den zugehörigen Ziel-Export gemeinsam mit dem Abgleichsprotokoll auf. Wenn jemand später nach dem Grund einer Korrektur fragt, ist damit sichtbar, auf welchen Daten sie beruhte.

## Bestandsnummern als Text behandeln und Schlüssel bewusst bilden

Kennungen sind keine Rechenwerte. Eine führende Null kann zur Identität der Bestandsnummer gehören. Lange numerische Folgen können in einer Tabellenkalkulation gerundet oder in Exponentialschreibweise angezeigt werden. Auch ein nachträgliches Textformat kann einen Wert nicht wiederherstellen, wenn beim Öffnen einer Datei bereits Ziffern verloren gingen. Greifen Sie in diesem Fall auf die unveränderte Originaldatei, ein verlässliches Stammsystem oder geeignete Belege zurück, statt fehlende Stellen zu erraten.

Trennen Sie im Abgleich die ursprüngliche Schreibweise von einem bewusst erzeugten Vergleichsschlüssel. Bei getrennten Feldern könnte der Abgleich etwa Bestandsnummer, ausstellendes Labor und Berichtsnummer heranziehen. Das ist besonders dann hilfreich, wenn mehrere Nummernsysteme nebeneinander verwendet werden. Welche Kombination eindeutig ist, muss das Team jedoch an seinen tatsächlichen Daten prüfen. Ein Suffix, ein Bindestrich oder ein Leerzeichen darf nicht blind entfernt werden, wenn es in den Quelldaten zwei unterschiedliche Bestandsstücke unterscheidet.

| **Feld** | **Abgleich** | **Fehlerbeispiel** |
|---|---|---|
| Bestandsnummer | Rohwert als Text und Zielschlüssel | Führende Null geht verloren |
| Labor und Bericht | Labor zusammen mit Berichtskennung | Gleiche Zeichenfolge bei anderem Labor |
| Karat | Einzelwert, Dezimaltrennzeichen und Einheit | 1,25 wird als 125 eingelesen |
| Status und Verwahrung | Verkaufsstatus gegen Memo- oder Lagerbeleg | Memo-Stein erscheint als verfügbar |
| Preis | Betrag, Währung und Preisbasis getrennt | Preis je Karat wird als Gesamtpreis geladen |

Eine Laborberichtsnummer ist ein zusätzlicher Anhaltspunkt, kein Ersatz für einen Bestandsnachweis. Mit [GIA Report Check](https://www.gia.edu/report-check-landing) lassen sich Berichtsinformationen mit dem GIA-Archiv vergleichen. Damit wissen Sie nicht automatisch, ob der physisch vorliegende Stein genau zu diesem Bericht gehört, wem er gehört oder ob er Teil einer bestimmten Partie ist. Wenn diese Fragen für die Freigabe offen sind, brauchen sie eigene Belege und die zuständige Prüfung.

## Die Zuordnung an einer repräsentativen Stichprobe erproben

Eine Testdatei sollte gerade jene Zeilen enthalten, die im Alltag Schwierigkeiten machen. Wählen Sie nicht nur fünf ähnliche verfügbare Einzelsteine. Nehmen Sie mindestens einen Memo-Ausgang, einen langen Identifikator, den Typ „im Labor gezüchtet“, eine Partie und einen Wert mit lokalem Dezimaltrennzeichen auf, wenn diese Fälle für Ihr Geschäft relevant sind. Prüfen Sie auch, was das Zielsystem bei einer leeren Angabe tut. Eine leere Statuszelle darf nicht unbemerkt in „verfügbar“ umgedeutet werden.

Bestimmen Sie für jede Quellspalte, ob sie übernommen, in ein anderes Format umgewandelt, aus nachvollziehbarem Grund ausgeschlossen oder als Ausnahme vorgelegt wird. Wenn die Quelltabelle sowohl einen nominellen Lagerort als auch den tatsächlichen Gewahrsam enthält, sollten Sie beide nicht in dasselbe Zielfeld schreiben, ohne ihre Bedeutung zu prüfen. Legen Sie ebenso fest, wann Eigentum und Verkaufsverfügbarkeit unterschiedliche Werte haben dürfen. Ein eigener Stein kann beim Kunden sein; ein physisch im Betrieb liegender Stein kann einem Dritten gehören.

Exportieren Sie unmittelbar nach dem Testimport einen für die Kontrolle geeigneten Satz Zielspalten. Prüfen Sie nicht nur die Datei vor dem Import. Der Ziel-Export zeigt, ob die Feldzuordnung, Formatierung und Bedeutung im Ergebnis erhalten blieben. Falls eine Spalte im Export nicht ausgewählt wurde, ist sie für diesen Durchlauf nicht geprüft. Wählen Sie sie gezielt aus oder klären Sie vor der Freigabe, wie sich dieser Wert auf andere Weise belegen lässt.

## Datensatz für Datensatz abgleichen, dann die Summen lesen

Vergleichen Sie zuerst anhand des festgelegten Schlüssels. Kennzeichnen Sie Fälle, die nur in der Quelle, nur im Ziel oder mehrfach unter demselben Schlüssel vorkommen. Prüfen Sie dann für zugeordnete Datensätze die entscheidenden Feldwerte. Suchen Sie dabei sowohl nach technischen Abweichungen wie abgeschnittenen Kennungen als auch nach Bedeutungsfehlern. „Memo raus“ und „reserviert“ können im Verkauf unterschiedliche Folgen haben, selbst wenn beide Kategorien für einen ersten Mengenvergleich zusammengezählt wurden.

Anschließend prüfen Sie die Summen. Die Gesamtkarat sollen mit dem freigegebenen Ausgangsbestand unter denselben Zählregeln vergleichbar sein. Bilden Sie zusätzlich Summen nach den relevanten Status-, Verwahr- und Bestandsgruppen. Trennen Sie Naturdiamanten von im Labor gezüchteten Diamanten, wo Ihre Waren- und Verkaufssysteme dies unterscheiden müssen. Zwei gegenläufige Fehler können sich in der Gesamtsumme aufheben. Eine gruppenbezogene Abweichung zeigt oft, wo die Einzelprüfung beginnen sollte.

Rechnen Sie Beträge nur in vergleichbaren Gruppen zusammen. Ein Preis je Karat ist kein Stück- oder Partiegesamtpreis, und Beträge in Euro und US-Dollar ergeben ohne separate Umrechnung und festgelegte Bewertungsbasis keine sinnvolle Gesamtsumme. Fehlt ein Preis oder seine Basis, legen Sie fest, ob die Position sichtbar, aber nicht zur Veröffentlichung freigegeben werden darf. So bleiben die Lagerdaten nutzbar, ohne eine ungeprüfte Verkaufsangabe weiterzugeben.

Achten Sie beim Vergleich auch auf die Rundung. Wenn die Ausgangstabelle Gewichte auf zwei Nachkommastellen anzeigt, die Zellen intern aber mehr Stellen enthalten, kann die Summe der angezeigten Gewichte von der Summe der Rohwerte abweichen. Vergleichen Sie zunächst mit derselben Genauigkeit und halten Sie fest, welche Stellen das Zielsystem tatsächlich speichert. Eine Anzeigeabweichung ist anders zu behandeln als ein fehlender Stein oder eine falsch eingelesene Maßeinheit.

Bei fehlenden oder widersprüchlichen Angaben ist eine markierte Ausnahme besser als ein ausgedachter Standardwert. Das gilt gerade für die Angabe, ob ein Diamant natürlich oder im Labor gezüchtet ist. Wenn die Quelle das nicht belegt, muss das Team die Angabe klären, bevor ein davon abhängiges Verkaufsangebot freigegeben wird.

## Praxisfall MIG-080: Zwei Fehler, nur einer fällt in der Gesamtsumme auf

Ein fiktiver Großhändler friert 120 logische Bestandssätze ein: 112 lose Einzeldiamanten und acht Partien mit insgesamt 108,46 ct nach den festgelegten Zählregeln. Der erste Ziel-Export zeigt 119 Datensätze und 107,21 ct. Die Differenz beträgt einen Datensatz und 1,25 ct. Der Vergleich der unveränderten Bestandsnummern zeigt, dass eine führende Null beim Einlesen einer Kennung verloren ging. Die veränderte Nummer kollidierte mit einer bereits vorhandenen Kennung; der zugehörige 1,25-ct-Stein ist im Ergebnis nicht als eigener Datensatz enthalten.

In derselben Prüfdatei erscheint ein anderer Stein mit 0,74 ct als verfügbar, obwohl der Memo-Beleg einen bestätigten Ausgang zeigt. Der Fehler ändert weder die Gesamtanzahl noch die Gesamtkarat. Er fällt erst durch den Vergleich je Stein und die Auswertung nach Verkaufsstatus und Verwahrung auf. Ein korrigierter Mengenwert hätte allein also einen falschen Freigabeeindruck erzeugt. Wäre der Verkaufsfeed bereits aktiv, könnte ein Mitarbeiter den falschen Stein anbieten.

Der Händler unterbricht den Freigabeprozess. Er sichert den fehlerhaften Ziel-Export als Prüfbeleg, berichtigt die Feldzuordnung für die Bestandsnummer und prüft den eindeutigen Zielschlüssel erneut. Bevor er den Import korrigiert, klärt er, welche Datensätze betroffen sind und ob ein erneuter Lauf bestehende Positionen verändert. Er führt keinen zweiten vollständigen Import in denselben Bestand aus, ohne die Wirkung auf bereits vorhandene Sätze zu verstehen.

Die zuständige Person stellt den Memo-Status des 0,74-ct-Steins anhand des Belegs richtig. Der erneute Vergleich ergibt 120 Datensätze und 108,46 ct; zusätzlich stimmen die vereinbarten Summen und Einträge nach Status, Verwahrung und Warenkategorie. Eine zweite berechtigte Person prüft die beiden Korrekturen anhand der Quelle und des neuen Ziel-Exports. Erst nach dokumentierter Freigabe werden Verkaufslisten und Feeds geöffnet. Die Zahlen sind erfunden, der Ablauf ist praxistauglich.

## Ausnahmen dokumentieren und die Freigabe an Kriterien binden

Führen Sie für jede offene Abweichung mindestens Schlüssel, betroffene Felder, erwarteten Wert, beobachteten Wert, Beleg und zuständige Person. Schreiben Sie nicht lediglich „behoben“. Ein brauchbarer Vermerk hält fest, welche Daten geändert wurden, welcher Prüfnachweis zeigt, dass der neue Wert korrekt ist, und wer darüber entschieden hat. Für einen fehlenden Bericht mag ein dokumentierter Vorbehalt möglich sein; ein ungeklärter Konflikt dazu, welcher physische Stein verkaufbar ist, kann eine Sperre erfordern.

Definieren Sie die Freigabekriterien vor dem Vergleich. Beispielsweise darf kein aktiver Schlüssel mehrfach vorkommen. Die vereinbarten Mengen- und Gewichtsvergleiche müssen aufgehen oder jede verbleibende Abweichung muss fachlich begründet und entsprechend behandelt sein. Benennen Sie, welche Statusfehler die Veröffentlichung verhindern. Eine Anzeige mit „119 Datensätze importiert“ gehört nicht auf die Liste der Freigabebelege, wenn die erwartete Zahl 120 lautet.

Ein zweites Augenpaar ist am hilfreichsten, wenn es die Auswahl und die Quellen nachvollziehen kann. Lassen Sie die prüfende Person die korrigierten Exportzeilen selbst gegen die Ursprungsliste und gegebenenfalls gegen den Memo-Beleg prüfen. Nach der Freigabe kontrollieren Sie an repräsentativen Beispielen, ob die freigegebenen Verkaufskanäle dieselbe Verfügbarkeit anzeigen. Diese kurze Kontrolle nach Aktivierung ist nicht dasselbe wie das Öffnen eines ungeprüften Feeds, um mögliche Fehler erst im Verkauf zu entdecken.

## Wie Carat Logic in den Abgleich passt

[Diamond Inventory von Carat Logic](/de/features/diamond-inventory) bietet nach Produktbeschreibung CSV-Import mit Spaltenzuordnung sowie Exporte mit auswählbaren Spalten. Nutzen Sie das für einen kleinen Testlauf mit Ihren Lagerdaten und für einen Vergleich des Ziel-Exports. Prüfen Sie im Test, welche Felder für Eigenschaften und Verfügbarkeit in Ihrer Konfiguration verwendet werden. Der Händler entscheidet, was bei ihm als eindeutige Position gilt und welche Nachweise eine Statusänderung tragen.

Leiten Sie daraus keine automatische Bereinigung oder Abnahme ab. Auch eine importierte Spalte beweist ihre korrekte Bedeutung nicht. Für eine [Carat Logic Demo](/de/contact-us?tab=demo) eignet sich eine anonymisierte CSV mit einer Kennung mit führender Null, einem Memo-Ausgang, einem einzelnen Naturdiamanten und einer Partie. Fragen Sie nach dem Importweg sowie nach einer Exportansicht, die genau die für Ihren Abgleich erforderlichen Felder enthält. Bringen Sie dazu die erwarteten Werte und nicht nur eine optisch gut ausgefüllte Beispieltabelle mit.

## Häufige Fragen

### Womit beginne ich beim Wechsel von Excel zu einer Diamanten-Lagersoftware?

Legen Sie Stichtag, Quellversion und Zählregeln fest. Benennen Sie, welche Einzeldiamanten, Partien und Status zum aktiven Bestand gehören. Danach exportieren Sie die für den Import vorbereiteten Daten, ohne die unveränderte Quelle zu überschreiben.

### Warum sollte eine Bestandsnummer als Text importiert werden?

Eine Kennung dient der Zuordnung und nicht der Berechnung. Zahlenformatierung kann führende Nullen oder Stellen langer Nummern verändern. Behalten Sie den Rohwert bei und prüfen Sie den späteren Zielschlüssel an Datensätzen, bei denen dieser Fehler tatsächlich auftreten könnte.

### Reichen gleiche Anzahl und gleiche Gesamtkarat für die Freigabe?

Nein. Fehler bei Verfügbarkeit, Verwahrung und Eigentum können beide Summen unverändert lassen. Prüfen Sie Zuordnung und Status je Datensatz sowie die Summen nach den für den Betrieb wichtigen Gruppen. Der 0,74-ct-Stein in MIG-080 zeigt genau diesen Unterschied.

### Wie gleiche ich Partien mit Einzelsteinen ab?

Definieren Sie, ob das Ziel die Partie als Position oder ihre einzelnen Mitglieder als Positionen führt. Vergleichen Sie Quelle und Ziel nach derselben Logik. Werden beide Ebenen für unterschiedliche Zwecke gespeichert, vermeiden Sie eine doppelte Zählung des Teil- und Gesamtgewichts.

### Beweist ein GIA-Bericht die Identität des physisch vorliegenden Diamanten?

Der Archivabgleich bestätigt, welche Informationen beim GIA zu dem Bericht hinterlegt sind. Er entscheidet allein nicht, ob ein tatsächlich vorliegender Diamant diesem Bericht entspricht, wer ihn besitzt oder zu welcher Partie er gehört.

### Was mache ich mit Lieferungen und Rückgaben nach dem Stichtag?

Halten Sie sie getrennt mit Datum, Beleg und betroffener Position fest. Nach dem Abgleich verbucht eine zuständige Person sie in der vorgesehenen Reihenfolge. Passen Sie den eingefrorenen Quellstand nicht rückwirkend still an.

### Wie gehe ich mit unterschiedlichen Währungen oder Preisen je Karat um?

Führen Sie Betrag, Währung und Preisbasis in getrennten Feldern. Vergleichen Sie nur gleiche Einheiten und Währungen direkt. Eine etwaige Umrechnung oder Ableitung eines Gesamtpreises sollte nachvollziehbar dokumentiert sein.

### Soll ich bei einem gefundenen Fehler sofort erneut importieren?

Nicht blind. Sichern Sie das Ergebnis, klären Sie Ursache und betroffene Datensätze und prüfen Sie, was ein erneuter Lauf überschreiben oder duplizieren würde. Führen Sie erst dann eine kontrollierte Korrektur und einen neuen Vergleich aus.

### Sind Memo-Status und Eigentum dasselbe?

Nein. Der Memo-Status beschreibt einen Vorgang oder den Gewahrsam im Rahmen einer Überlassung; Eigentum ist separat festzustellen. Halten Sie auch die Verkaufsverfügbarkeit getrennt fest und prüfen Sie die Entsprechung im Zielsystem.

### Wann kann ich den Verkaufsfeed nach der Umstellung wieder öffnen?

Nach den vereinbarten Kontrollen und der dokumentierten Freigabe. Mengen und Gewichte müssen ebenso geprüft sein wie die für den Verkauf wesentlichen Feldwerte. Ein Feed sollte keinen ungeklärten Memo-Bestand als verfügbar veröffentlichen.
