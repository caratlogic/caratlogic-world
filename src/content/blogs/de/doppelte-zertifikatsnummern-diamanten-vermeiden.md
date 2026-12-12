## Kurzfassung

Eine wiederholte Zertifikatsnummer bedeutet nicht automatisch, dass ein Diamant doppelt im Bestand steht. Prüfen Sie zuerst, welches Labor den Bericht ausgestellt hat, woher die Daten stammen und welchem physischen Stein der Bericht zugeordnet wurde. Eine belegte Wiederholung derselben Lieferantenzeile legt keinen weiteren Bestand an. Ein bestätigter neuer Bericht für denselben Stein gehört in dessen Dokumentenhistorie. Gleiche Zeichenfolgen verschiedener Aussteller sind unterschiedliche Berichtsreferenzen. Beanspruchen dagegen zwei physische Päckchen dieselbe Referenz desselben Labors, bleiben die betroffenen Steine bis zur Klärung unverfügbar. Führen Sie für jeden Stein eine unveränderliche interne Bestands-ID und bewahren Sie die Berichtsnummer als Text in ihrer ursprünglichen Schreibweise auf.

## Welche Nummer gehört zum Stein, welche zum Bericht?

Die interne Bestands-ID bezeichnet einen konkreten physischen Stein in Ihrem Betrieb. Sie verbindet Wareneingang, Einkauf, Lagerplatz, Reservierung, Ansichtsware und Verkaufsbeleg. Einen Lagerwechsel buchen Sie gegen diese ID, statt für den neuen Lagerort einen zweiten Artikel anzulegen. Auch wenn ein Labor nachträglich ein anderes Dokument ausstellt, muss die Geschichte des Steins weiter auffindbar bleiben. Nutzen Sie daher eine Bestands-ID, die nicht aus beweglichen Angaben wie dem Lagerplatz oder dem aktuellen Bericht zusammengesetzt ist. Ändert sich eine solche Angabe, bleibt die ID dieselbe.

Die Zertifikatsnummer, hier genauer die Nummer des Laborberichts, identifiziert eine externe Berichtsreferenz. Für den Abgleich zählt mindestens die Kombination aus ausstellendem Labor und Nummer. Speichern Sie eine zusätzliche Unterteilung nach Nummernkreis nur dann, wenn das Labor tatsächlich eine solche Unterscheidung dokumentiert und sie für den Abgleich relevant ist. Erfinden Sie keinen zusätzlichen Nummernkreis, um einen Konflikt zwischen zwei Päckchen verschwinden zu lassen. Ebenso wenig genügt ein Feld, in das ein Lieferant wahlweise den Labornamen, eine interne Partienummer oder den Lagerplatz schreiben kann.

Eine PDF-Datei ist wiederum weder der Stein noch unbedingt ein neuer Bericht. Wenn derselbe Bericht im Einkauf, in der Annahme und bei einer Rückgabe heruntergeladen wurde, können drei Dateien zu einer einzigen Referenz gehören. Eine spätere Fassung kann sich von einem zweiten Exemplar derselben Fassung unterscheiden. Halten Sie deshalb Ausstellerdatum, Dateieingang und internen Zuordnungsentscheid getrennt. Eine am Montag eingegangene Mail ist kein Nachweis dafür, dass das Labor den Bericht am Montag neu erstellt hat.

Das Gleiche gilt für Lieferantenangebote. Zwei Angebote können sich nachweislich auf denselben Stein beziehen, ohne dass Ihr Unternehmen zwei Steine besitzt. Lassen Sie jedes Angebot unter seiner eigenen Herkunft und Angebots-ID sichtbar. Verknüpfen Sie es erst dann mit vorhandenem Bestand, wenn die Zuordnung belegt ist. Eine Handelsliste mit einem angebotenen Stein, eine Versandankündigung und ein bestätigter Wareneingang sind verschiedene Geschäftsvorgänge. Ihre Daten dürfen zusammengeführt werden, der körperliche Bestand darf dabei aber nicht mehrfach entstehen.

## Wie bleibt die Schreibweise beim Import erhalten?

Speichern Sie Berichtsnummern als Text. Beim Öffnen einer CSV-Datei kann ein Tabellenprogramm Zeichenfolgen aus Ziffern als Zahlen behandeln und führende Nullen entfernen. Ein späteres Umschalten auf Text macht aus der importierten Folge 11842 nicht wieder die ursprüngliche Folge 0011842. Die [Excel-Dokumentation von Microsoft zu führenden Nullen](https://support.microsoft.com/en-us/excel/keeping-leading-zeros-and-large-numbers) beschreibt diese Umwandlung und den Import mit einem ausdrücklich als Text definierten Feld. Kontrollieren Sie die Einstellung sowohl bei der Vorprüfung Ihrer Daten als auch in der Schnittstelle, welche die Daten tatsächlich übernimmt.

Bewahren Sie den Wert aus der Eingangsdatei und einen abgeleiteten Vergleichswert getrennt auf. Die Originalangabe zeigt, was der Lieferant geliefert hat. Im Vergleichswert können Sie offensichtlich versehentliche Leerzeichen vor oder nach der Zeichenfolge entfernen und bekannte Laborkürzel anhand einer gepflegten Zuordnung vereinheitlichen. Belassen Sie Präfixe, führende Nullen und Satzzeichen innerhalb der Nummer grundsätzlich so, wie sie übermittelt wurden. Eine weitergehende Umwandlung braucht eine bestätigte Regel des Ausstellers. Eine pauschale Bereinigung, die beispielsweise alle Buchstaben und Bindestriche entfernt, kann unterschiedliche Referenzen fälschlich gleichsetzen.

Das Ziel ist nicht die höchstmögliche Trefferquote, sondern ein nachvollziehbarer Treffer. Zeigt eine neu gelieferte Zeile nur 11842, ist weder belegt, dass die Nullen versehentlich fehlen, noch dass sie ergänzt werden dürfen. Fehlt der Aussteller ganz oder ist ein Kürzel mehrdeutig, gehen Sie ebenfalls auf einen Prüfstatus. Je nach Herkunft hilft die ursprüngliche Lieferdatei, der Originalbericht oder der bestätigte Abgleich mit der Annahme. Dokumentieren Sie, warum ein Vergleichswert geändert wurde, statt die zuerst empfangene Schreibweise still zu überschreiben.

Auch die Zuordnung von Spalten verdient einen Test. Importieren Sie in einer Testumgebung einige Zeilen mit absichtlich eingefügten führenden Nullen, einem Präfix, einer leeren Laborspalte und einem absichtlichen Leerzeichen am Rand. Prüfen Sie nicht nur, was die Bildschirmansicht anzeigt. Exportieren Sie den Testbestand erneut und vergleichen Sie die gespeicherten Werte mit der Quelle. Ein Zahlenformat kann auf dem Bildschirm führende Nullen darstellen, obwohl sie bereits im eigentlichen Datenwert fehlen. Vor allem beim Wechsel zwischen Warenwirtschaft, Lieferantenportal und Tabellenprogramm ist ein solcher Rundlauf aufschlussreicher als ein Blick in die Vorschau.

## Vier Fälle im Wareneingang und die richtige Entscheidung

Das folgende Beispiel ist ein fiktiver Datentest und keine Aussage über gültige Nummernformate der genannten Labore. Im Bestand liegt bereits der Stein D-1101 mit dem Testwert HRD 0011842. Eine weitere Zeile mit diesen Ziffern kann vier unterschiedliche Vorgänge bedeuten.

| **Eingehender Fall** | **Was muss belegt sein?** | **Was wird erfasst?** | **Auswirkung auf den Bestand** |
|---|---|---|---|
| Gleicher Lieferant sendet dieselbe Quellzeile nochmals, jetzt mit Leerzeichen um 0011842 | Quellschlüssel und Annahmebelege passen zur früheren Übernahme | Wiederholung im Importprotokoll, Originalwert bleibt erhalten | Kein weiterer Stein |
| Bestätigte Berichtsfassung mit derselben Referenz und späterem Ausstellerdatum für D-1101 | Aussteller bestätigt die Fassung und die Zuordnung zu demselben Stein | Neue Fassung anhängen, frühere behalten und aktuelle kennzeichnen | D-1101 bleibt unverändert |
| Getrennter physischer Stein mit 0011842 von einem anderen Labor | Anderer Aussteller und selbstständiger Wareneingang sind belegt | Eigene Laborreferenz und eigene Bestands-ID | Ein eigener Stein nach Prüfung |
| Zwei physische Päckchen beanspruchen HRD 0011842 | Widerspruch zwischen den Päckchen und derselben Laborreferenz ist festgestellt | Beide Zuordnungen sichern und als offenen Konflikt führen | Betroffene Steine aus der Verfügbarkeit nehmen |

Im ersten Fall ist der entscheidende Nachweis die bereits verarbeitete Quellzeile, nicht die gleiche Berichtsnummer. Ein zusammengesetzter Quellschlüssel kann beispielsweise den Lieferanten, dessen System und eine dort vergebene Zeilenkennung umfassen. Derselbe Schlüssel mit geändertem Gewicht, anderem Päckchen oder einem neuen Geschäftsvorgang ist keine risikofrei zu überspringende Wiederholung. Prüfen Sie dann anhand Ihrer Unterlagen, ob es sich um eine Korrektur, eine neue Lieferung oder widersprüchliche Daten handelt. Zeitstempel oder Dateinamen allein sind dafür wenig aussagekräftig, weil Lieferanten Dateien umbenennen oder erneut absenden können.

Im zweiten Fall ist der Stein bereits eindeutig identifiziert. Entscheidend ist, dass die Aktualisierung vom Aussteller belegt ist und denselben Stein betrifft. Verknüpfen Sie die neue Fassung so, dass die ältere Datei weiterhin für Belege aus ihrer Geltungszeit auffindbar bleibt. Benennen Sie eine zuständige Person, die eine Fassung zur aktuellen macht. Ohne diese Entscheidung kann eine erneute Freigabe oder ein Datenexport weiter eine alte Datei versenden. Wenn der Aussteller einen anderen Bericht mit einer neuen Referenz ausstellt, halten Sie den belegten Zusammenhang zu früheren Berichten fest. Überschreiben Sie nicht rückwirkend den Bericht, der einem Kunden bei einem früheren Geschäft vorlag.

Im dritten Fall zeigt der Vergleich nur gleiche Zeichen, nicht den gleichen Bericht. Ignorieren Sie den Fund aber nicht blind. Der Laboreintrag kann schlicht falsch zugeordnet sein, etwa wenn eine Tabelle standardmäßig den Namen des häufigsten Ausstellers einträgt. Prüfen Sie daher den Originalbeleg und den tatsächlichen Wareneingang. Erst nach diesen Prüfungen geben Sie den zweiten Stein regulär frei. Genau hier wäre eine technische Sperre auf der Nummer allein zu streng: Sie würde eine korrekt getrennte Referenz abweisen und Beschäftigte dazu verleiten, die Nummer zu verändern, damit der Import funktioniert.

Im vierten Fall entsteht aus einem Datenhinweis ein physischer Widerspruch. Halten Sie den Verbleib der Steine im Bestand nachvollziehbar und sperren Sie die betroffenen Datensätze für Angebote oder Ausgabe. Sichern Sie ursprüngliche Lieferzeilen, Fotos der vorhandenen Päckchenetiketten, interne IDs, Berichte und die Annahmeunterlagen in Ihrer kontrollierten Ablage. Prüfen Sie, wer den ersten Stein zugeordnet hat und ob ein dokumentierter Wareneingang zum anderen Päckchen vorliegt. Solange keine belastbare Zuordnung möglich ist, besteht kein Anlass, einen Datensatz zu löschen, beide Datensätze zusammenzuführen oder eines der Päckchen umzuetikettieren. Für eine fachliche Entscheidung ziehen Sie nach Ihrem Verfahren das Labor oder eine qualifizierte Stelle hinzu.

## Was kann eine Laborabfrage bestätigen?

Über [GIA Report Check](https://my.gia.edu/report-check-landing), die [Berichtsprüfung von IGI](https://www.igi.org/Verify-Your-Report/) und das Portal [My HRD](https://my.hrdantwerp.com/) gelangen Sie zu den jeweiligen Ausstellern. Halten Sie fest, welches Portal Sie wann geprüft haben und auf welchen Bericht sich der Fund bezieht. Vergleichen Sie die angezeigten Daten mit dem vorliegenden Dokument. Eine Archivabfrage belegt jedoch nicht, dass der physische Stein im Päckchen tatsächlich der Stein aus dem Bericht ist. GIA hat dokumentiert, dass untersuchte Steine mit gefälschten Inschriften auf tatsächlich existierende Berichtsnummern verwiesen. Das ist ein Grund, eine Datenbankübereinstimmung nicht als alleinige Freigabe zu verwenden. [GIA: Dokumentierte Fälle gefälschter Inschriften](https://www.gia.edu/gia-news-press/gia-counters-counterfeit-inscriptions)

Fällt eine Abfrage negativ aus, unterscheiden Sie ebenfalls zwischen einem technischen Ergebnis und einer fachlichen Feststellung. Ein Zahlendreher, falscher Aussteller, nicht eindeutig übernommener Präfix oder vorübergehend nicht zugängliches Portal kann den Abgleich verhindern. Eine fehlende Anzeige berechtigt weder zum Freigeben noch zum pauschalen Bezeichnen als Fälschung. Legen Sie den Vorgang zur Prüfung vor und folgen Sie der Regel Ihres Betriebs für Identitäts- und Belegkonflikte. Für die Bestandsentscheidung müssen Berichtsreferenz und tatsächlicher Stein zusammenpassen, nicht nur zwei Bildschirmansichten.

## Wie setzen Teams die Regel bei mehreren Importwegen durch?

Lassen Sie die Regeln für manuelle Anlage, CSV-Import, Sammeländerung und angebundene Feeds möglichst einheitlich anwenden. Eine rote Zelle in einer Bestandsliste hilft wenig, wenn der Lieferantenfeed denselben Eintrag ohne Prüfung schreibt. Im Test beginnen Sie mit einem vorhandenen Stein und spielen die vier Fälle einzeln durch. Notieren Sie pro Datei, wie viele Zeilen neu angelegt, als Wiederholung protokolliert, als Dokument verknüpft oder zur Klärung zurückgestellt wurden. Der nächste Import darf einen offenen Konflikt nicht still durch eine neuere Datei überschreiben. Prüfen Sie außerdem, wie sich zurückgestellte Fälle bearbeiten lassen, ohne die Quelle oder Entscheidungshistorie zu verlieren.

Testen Sie gleichzeitig eintreffende Schreibvorgänge ausdrücklich. Zwei Beschäftigte können denselben Bericht jeweils als noch nicht erfasst sehen, wenn ihre Abfragen vor den jeweiligen Speicherungen stattfinden. Lassen Sie im Test zwei Eingabekanäle zur gleichen Zeit versuchen, verschiedene verfügbare Steine für denselben Bericht desselben Labors anzulegen. Fragen Sie, welche Prüfung beim endgültigen Speichern gilt und wie das System den zweiten Vorgang behandelt. Ein Warnhinweis in der Oberfläche allein zeigt nicht, dass diese Prüfung für automatisierte Zuführungen gilt. Klären Sie auch, ob für belegte Berichtsänderungen und bereits vorhandene Dokumentkopien ein erlaubter Weg offenbleibt. Die Regel ist erfolgreich, wenn sie echte Konflikte zurückhält, nicht wenn alle Wiederholungen unterdrückt werden.

Wenn Altbestand betroffen ist, führen Sie zuerst einen schreibgeschützten Abzug aus. Gruppieren Sie Referenzen nach eindeutig zugeordnetem Aussteller und geschützter Textnummer, zählen Sie verschiedene interne Bestands-IDs und prüfen Sie Gruppen mit mehr als einer betroffenen ID. Ein zweiter Bericht zur selben ID ist ein anderer Fall als zwei aktive Steine. Ihre Prüfung kann zusätzlich inaktive oder bereits verkaufte Datensätze berücksichtigen, ohne deren Verkaufsvorgänge zu verändern. Ermitteln Sie für jede Gruppe, ob lediglich veraltete Angebote oder tatsächlich zwei physische Bestandsansprüche vorliegen. Lassen Sie bei einer rückwirkenden Korrektur Einkauf, Lager und Buchhaltung nachvollziehen, welche Bewegungen und Belege betroffen wären. Bereinigen Sie nicht einfach alle Treffer in einem Arbeitsgang.

Eine gute Prüfnotiz beantwortet später drei Fragen: Welcher Datensatz hat welches Päckchen beansprucht, welche Belege lagen vor und wer hat die Entscheidung getroffen? Halten Sie außerdem fest, ob die Freigabe den Stein, das Dokument oder nur eine Datenkorrektur betrifft. Wenn die Klärung bei der Vertretung landet, braucht sie keine mündliche Zusammenfassung, um zu verstehen, warum die Position noch nicht angeboten wird. Für die Schichtübergabe genügt eine Liste der offenen Fälle mit Verantwortlichkeit und nächstem Arbeitsschritt. Die Zahl offener Konflikte allein sagt nicht, welche Störung behoben werden muss.

## Was lässt sich mit Carat Logic im Test prüfen?

Die [Carat Logic Diamantenverwaltung](/de/features/diamond-inventory) beschreibt CSV-Import mit Spaltenzuordnung, Bestandsabfragen und Berichtsangaben zu GIA, IGI und HRD. Die Dokumentation nennt außerdem Bestands-ID und Berichtsnummer als mögliche Angaben auf Barcode- oder QR-Etiketten. Die [Bestandsübersicht](/de/inventory) nennt die Suche nach Zertifikaten. Damit können Sie einen Test rund um den Import und das Wiederfinden der zugeordneten Ware aufbauen. Aus diesen Angaben folgt jedoch nicht, dass jede doppelte Zuordnung automatisch blockiert, eine Berichtsfassung selbstständig erkannt oder ein Laborportal aus dem Programm abgefragt wird.

Nehmen Sie für eine [Carat Logic Demo](/de/contact-us?tab=demo) eine kleine anonymisierte Beispieldatei mit. Lassen Sie den Wareneingang die erste Datei einspielen, den Wiederholungsfall importieren und die betroffene Berichtsreferenz suchen. Testen Sie, wer Alt- und Neufassung sehen oder verknüpfen kann, was bei einem parallelen Import passiert und wie der Konflikt von der Annahme bis zur Freigabe protokolliert wird. Bitten Sie zum Schluss um einen Export der Testfälle. Die beste Auskunft ist das überprüfte Ergebnis an Ihren Daten, nicht die Aussage, dass das System grundsätzlich nach Zertifikatsnummern suchen kann.

### Welche Ergebnisse zeigen, dass die Prüfung im Alltag funktioniert?

Halten Sie die Ergebnisse für jede Annahmeschicht fest, ohne die bloße Trefferzahl mit der Qualität des Bestands gleichzusetzen. Sinnvoll sind etwa die Anzahl wiederholter Lieferantenzeilen ohne Bestandszugang, die Zahl bestätigter Dokumentfassungen und die Dauer offener Konflikte bis zur ersten fachlichen Entscheidung. Setzen Sie die Zahlen ins Verhältnis zu den gelesenen Zeilen und zu den tatsächlich angenommenen Steinen. Ein neuer Lieferant kann anfangs viele Rückfragen verursachen, obwohl keine Ware doppelt aufgenommen wurde. Schauen Sie zudem gezielt in ausgelieferte Angebote: Bei einer strittigen Zuordnung sollte weder der Bericht noch der Stein versehentlich im nächsten regulären Export landen. Ein solcher Test verbindet die statistische Auswertung mit dem Ergebnis, das für den Betrieb zählt.

## Häufige Fragen

### Darf dieselbe Zertifikatsnummer zweimal auftauchen?

Eine Ziffernfolge kann in unterschiedlichen Datenkontexten stehen, etwa bei verschiedenen Ausstellern oder mehreren Fassungen desselben Berichts. Ob ein Problem besteht, hängt von Labor, Referenz, Bericht und physischer Zuordnung ab.

### Welche Kennung sollte mein Team auf jedem Päckchen verwenden?

Verwenden Sie die interne Bestands-ID als eindeutige Kennung für den physischen Stein. Die Laborreferenz kann zusätzlich auf dem Etikett stehen, übernimmt aber nicht die Aufgabe der Bestands-ID.

### Wie erkenne ich, dass ein Lieferantenimport nur wiederholt wurde?

Vergleichen Sie Lieferantenkennung, Quellzeile und frühere Annahmebelege. Deuten neue Angaben auf eine geänderte Lieferung oder einen anderen Stein hin, bleibt der Vorgang offen, auch wenn der Schlüssel ähnlich aussieht.

### Wie sichere ich führende Nullen bei Berichtsnummern?

Definieren Sie die Spalte bereits beim Einlesen als Text. Wurden Nullen im ersten Import entfernt, stellen Sie die Originalform anhand einer belastbaren Quelle fest, statt fehlende Stellen zu raten.

### Kann ich Labornamen im Bestand vereinheitlichen?

Ja, wenn eine gepflegte Liste die gängigen Schreibweisen eindeutig auf denselben Aussteller abbildet. Der Rohwert bleibt erhalten. Mehrdeutige oder unbekannte Kürzel gehen zur Prüfung.

### Was mache ich bei einer neuen Berichtsfassung?

Bestätigen Sie Aussteller, Berichtsfassung und Steinzuordnung. Hängen Sie die Fassung an den bestehenden Stein, behalten Sie frühere Dokumente und vermerken Sie, welche Fassung operativ gültig ist.

### Soll ich zwei Datensätze mit gleicher Laborreferenz zusammenführen?

Nicht ohne Prüfung der physischen Zuordnung und der Beleggeschichte. Zwei Päckchen mit derselben Referenz sind ein Konflikt. Eine voreilige Zusammenführung kann echte Warenbewegungen und Eigentumsnachweise verdecken.

### Reicht ein Treffer im Laborportal zur Freigabe?

Nein. Der Treffer zeigt, dass der Aussteller einen entsprechenden Bericht führt. Prüfen Sie unabhängig davon, ob Bericht und tatsächlicher Stein zusammengehören.

### Was passiert, wenn in der Datei das Labor fehlt?

Die Zeile bleibt zur Prüfung zurückgestellt. Ergänzen Sie den Aussteller nur anhand einer verlässlichen Quelle, nicht anhand der Nummernlänge oder des am häufigsten verwendeten Labors.

### Muss ein Memo-Rücklauf als neuer Stein angelegt werden?

Nein, wenn derselbe physische Stein belegt zurückkehrt. Buchen Sie den Rücklauf als Bewegung zur bestehenden Bestands-ID und prüfen Sie unklare Fälle, bevor Sie die Ware wieder als verfügbar ausweisen.

### Hat Carat Logic nachweislich eine automatische Duplikatsperre?

Die öffentlich beschriebenen Funktionen umfassen Import, Berichtsangaben und Suche. Testen Sie Duplikatsperren, Ausnahmen, Berechtigungen und gleichzeitige Importe in Ihrer konkreten Konfiguration, bevor Sie sich darauf verlassen.
