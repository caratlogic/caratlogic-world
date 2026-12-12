## Zusammenfassung

Drucken Sie die interne Bestandsnummer als lesbaren Text und hinterlegen Sie im Barcode vorzugsweise nur diese stabile Referenz. Weitere Angaben wie die Steinart oder ein geprüftes Gewicht können als Text sinnvoll sein, wenn sie für die jeweilige Etikettenansicht benötigt werden. Im fiktiven Fall LBL-054 steht auf dem Beutel „Bestand D-054“ und „Diamant“, optional „0,82 ct“. Der Barcode enthält nur D-054. Lagerplatz, Einkaufspreis und Berichtsdaten bleiben im dafür vorgesehenen Bestandssystem. Zieht der Stein von A2 nach C1 um, ändert sich der Lagerplatz im Datensatz, nicht die Bestandsnummer. Vor der Freigabe sollte der Ausdruck am tatsächlichen Beutel und mit den eingesetzten Scannern getestet werden.

## Zwei Ebenen auf demselben Etikett

Ein Lageretikett muss auch dann verständlich bleiben, wenn im entscheidenden Moment kein Scanner zur Hand ist. Wer einen Beutel aus dem Tresor nimmt, sollte die Referenz unmittelbar lesen und bei Bedarf manuell nachschlagen können. Der Barcode erfüllt eine andere Aufgabe. Er stellt eine maschinenlesbare Zeichenfolge bereit, die den passenden Datensatz aufruft oder in ein Suchfeld übergibt. Der gedruckte Klartext ist deshalb nicht notwendigerweise eine vollständige Abschrift aller Daten, die zum betreffenden Stein im System vorliegen. Er dient vor allem der schnellen Unterscheidung und als Ersatz für einen vorübergehend nicht möglichen Scan.

Notieren Sie bei der Vorlagenerstellung den vorgesehenen Barcode-Inhalt ausdrücklich. In der einfachsten internen Variante ist es die Bestandsnummer, ohne Preis, Lieferantenangaben oder Standort. Ein Ausdruck, den eine Person als „interner Barcode“ bezeichnet, ist nicht automatisch auf eine einzige Zeichenfolge beschränkt. Prüfen Sie mit einer geeigneten Testanwendung, was Ihr Scanner wirklich zurückgibt. Unterschiedliche Scanner können zum Beispiel ein Präfix oder ein abschließendes Steuerzeichen an die Anwendung übergeben. Entscheidend für den Arbeitsablauf ist, dass genau der erwartete Lagerdatensatz geöffnet wird und nicht versehentlich eine zweite Suche oder Buchung ausgelöst wird.

Begrenzen Sie den sichtbaren Text auf Angaben, die direkt am Beutel einen Zweck erfüllen. Eine verständliche Warenbezeichnung kann im Alltag hilfreich sein, wenn viele ähnliche Verpackungen nebeneinander liegen. Ein geprüftes Gewicht kann eine zusätzliche Orientierung bieten, wenn der Ausdruck mit dem aktuellen Datensatz abgeglichen wird. Wenn ein Attribut häufig wechselt, wenn es nicht verlässlich überprüft werden kann oder wenn sein Zweck nur im Hintergrund besteht, gehört es eher in den Datensatz. Ein volles Etikett erleichtert die Arbeit nicht, wenn die Bestandsnummer zwischen veralteten Angaben kaum noch lesbar ist.

## Welche Felder gedruckt, codiert oder im Bestand gehalten werden

| **Angabe** | **Auf dem Etikett** | **Im Barcode oder Datensatz** |
|---|---|---|
| Interne Bestandsnummer | Gut lesbarer Klartext | Als stabiler Schlüssel im Barcode |
| Warenbezeichnung | Kurzer Text, wo er zur Orientierung hilft | Ausführliche Beschreibung im Datensatz |
| Karatgewicht und Stückzahl | Optional, geprüft und eindeutig bezeichnet | Nicht dauerhaft in der internen Kennung codieren |
| Lagerplatz, Kosten, Lieferant und Laborbezug | Nicht auf der beschriebenen Steinvorlage | In getrennten Feldern mit passender Zugriffsregelung |

Der Datenbestand kann Informationen enthalten, die der tägliche Etikettengebrauch nicht benötigt. Dazu zählen Einkaufspreise, Kostenverläufe, Namen oder Kontaktdaten einzelner Personen, Zugangsdaten und interne Notizen. Solche Angaben sollten weder im Klartext noch im Barcode erscheinen. Dass eine Zeichenfolge nicht mit bloßem Auge lesbar ist, macht sie nicht vertraulich. Wer den Code mit einem passenden Gerät ausliest, kann grundsätzlich den enthaltenen Wert sehen. Zugangsdaten gehören gar nicht in eine Warenkennzeichnung. Vertrauliche Bestandsdetails sollten nur im dafür vorgesehenen System mit der nötigen Berechtigung sichtbar werden.

Eine direkt codierte Laborberichtsnummer ist in dieser internen Vorlage ebenfalls nicht erforderlich. Der Bericht wird im Lagerdatensatz abgelegt, für die tatsächliche Position abgeglichen und nach dem vorgesehenen Verfahren separat geprüft. Das Auslesen von D-054 sagt aus, welcher interne Datensatz angesprochen wird. Es bestätigt weder die Echtheit des Berichts noch, dass der Inhalt des Beutels zum Bericht passt. Wenn Käufer nach einem Bericht fragen, sollten sie eine dafür geprüfte Information erhalten, nicht die bloße Versicherung, der Barcode sei vorhanden.

## Praxisfall LBL-054: der lose Diamant im Beutel

D-054 ist die interne Bestandsnummer eines losen Diamanten. Auf dem Beutel steht „Bestand D-054“ und daneben oder darunter „Diamant“. Das geprüfte Gewicht von 0,82 ct kann optional in Klarschrift erscheinen. Der Barcode trägt jedoch nur D-054. Auf dem Etikett und im Code stehen weder Lieferant, Kosten, Zugangsdaten und personenbezogene Informationen noch eine direkte Laborberichtsnummer. Der Lagerplatz bleibt im Datensatz. Das Lager kann so den Beutel identifizieren, ohne dass jemand für das Lesen eines Gewichts oder für die Suche nach dem Bericht aufwendig einen anderen Etikettentyp entschlüsseln muss.

Wechselt der Beutel von A2 nach C1, buchen Sie die Bewegung für D-054. Das macht aus demselben Diamanten weder einen neuen Artikel noch einen zweiten gleichzeitig verfügbaren Bestand. Ein Regal kann ein eigenes, davon getrenntes Platzetikett haben. In einem Ablauf mit getrennten Scans kann der Operator erst die Ware und dann das Fach erfassen; welcher Scan tatsächlich eine Bewegung auslöst, muss die verwendete Anwendung eindeutig behandeln. Testen Sie, dass ein versehentlich an der Warenposition gescannter Fachcode keine neue Steinreferenz und keinen falschen Zielort erzeugt.

Wird D-054 später erneut gewogen und stimmt der angezeigte Wert nicht mehr mit der kontrollierten Messung überein, untersuchen Sie die Abweichung, bevor Sie drucken. Prüfen Sie die Zuordnung zum Stein, die Einheit und die bisherige Quelle des Gewichts. Korrigieren Sie, sofern genehmigt, zuerst den betroffenen Datensatz und ersetzen Sie dann den alten Aufdruck, wenn die Vorlage das Gewicht enthält. Die Bestandsnummer bleibt bei demselben Stein D-054. Halten Sie fest, welcher Ausdruck ersetzt wurde, und ziehen Sie die veraltete Kopie aus dem Umlauf. Eine Änderung eines Zusatztexts ist kein Grund, stillschweigend mehrere aktive Kennzeichnungen desselben physischen Beutels zu behalten.

## Praxisfall G-054: Ein Etikett für die aktive Partie

G-054 bezeichnet eine Partie aus 18 Steinen mit einem dokumentierten Gesamtgewicht von 6,30 ct zum Zeitpunkt des Drucks. Wenn Stückzahl und Gewicht im Tagesgeschäft nötig sind, kann „18 Steine, gesamt 6,30 ct“ in Klarschrift erscheinen. Die Formulierung macht deutlich, dass das Gewicht für die Partie gilt und nicht für jeden einzelnen Stein. Im Barcode bleibt die interne Bestandsnummer G-054 ohne den vorübergehenden Mengenstand. Zählung, Gewicht und die Historie der Materialbewegungen bleiben im Datensatz. Ohne den erläuternden Zusatz könnten Empfänger der Liste dasselbe Gewicht unterschiedlich interpretieren, obwohl alle Beteiligten auf dieselbe Position schauen.

Wird die Partie geteilt oder mit einer anderen Position zusammengeführt, muss das Lager wissen, welche Einheit noch aktiv ist. Eine überholte Gruppenkennzeichnung darf nicht für zwei neue Beutel parallel verwendet werden. Legen Sie fest, ob G-054 einen klar bestimmten Rest bezeichnet oder ob die alte Einheit aus der aktiven Verwendung genommen wird. Aktualisieren beziehungsweise ersetzen Sie die Etiketten der aktiven Einheiten entsprechend der gebuchten Entscheidung. Bewahren Sie die Beziehung zu den Vorgängern im Datensatz. Der neue Aufdruck zeigt den richtigen Zustand für die aktuelle Verpackung; die alte Bestandsbewegung bleibt weiterhin nachvollziehbar.

Es lohnt sich, die Zählprobe einmal mit einem bereits verwendeten Ausdruck durchzuspielen. Legen Sie eine überholte Version mit 18 Steinen neben den aktuellen Beutel einer veränderten Partie. Kann eine Vertretung erkennen, welches Etikett gültig ist, und findet sie beim Scan den richtigen aktiven Zustand? Wenn die Antwort von internem Vorwissen über den Teilvorgang abhängt, ist der Ablauf noch nicht belastbar. Veraltete Etiketten sollten entfernt oder eindeutig ungültig gemacht werden. Historische Informationen gehören in eine nachvollziehbare Anzeige, nicht auf einen weiterhin in Verwendung befindlichen Beutel.

## Käuferetikett und internes Lageretikett getrennt entwerfen

Prüfen Sie zunächst, wer das Etikett beim Verpacken, im Versand oder beim Empfänger sieht. Eine Fassung für den Tresor darf nicht ungeprüft auf eine Käuferverpackung übernommen werden. Dort können beispielsweise eine freigegebene Warenbeschreibung, eine für die Bestellung vorgesehene Referenz oder ein ausdrücklich geprüftes Gewicht sinnvoll sein. Legen Sie fest, ob die interne Nummer überhaupt benötigt wird. Selbst wenn im Barcode nur diese Nummer steht, ist zu klären, welche Anwendung darauf reagiert und welche Informationen eine Person ohne interne Berechtigung sehen würde.

Ein Käuferetikett darf nicht den Eindruck einer gemmologischen Zertifizierung erwecken, nur weil ein Barcode oder QR-Code gedruckt ist. Trennen Sie in der Vorlage die reine Bestandskennzeichnung von einer Aussage zu einem bestimmten Bericht. Enthält ein Auftrag geprüfte Berichtsdetails, geben Sie diese in der dafür freigegebenen Form weiter. Verwenden Sie stattdessen keinen unklaren Vermerk wie „durch Scan bestätigt“. Ein Käufer sollte ohne Erklärung erkennen können, ob er eine Warenreferenz, eine Bestellreferenz oder einen separat geprüften Bericht vor sich hat.

Bevor Sie eine neue Fassung verteilen, betrachten Sie den fertigen Aufdruck aus Sicht eines Empfängers. Achten Sie auf abgeschnittene Wörter, interne Abkürzungen, unbeschriftete Zahlen und auf Informationen, die über die Zielansicht des Scans zugänglich werden könnten. Testen Sie bei einer getrennten Käufer- und Lagerversion außerdem, ob dem Packteam die Auswahl der richtigen Vorlage leichtfällt. Ein gut gedrucktes Etikett ist keine Hilfe, wenn es mit der falschen Vorlage erzeugt wurde. Eine klare Bezeichnung im Druckmenü oder eine kurze Kontrollprobe an realen Beuteln kann diesen Fehler sichtbar machen.

## Druck, Material und Scanner gemeinsam prüfen

Machen Sie die erste Druckprobe nicht auf dem normalen Büropapier, sondern auf dem tatsächlich vorgesehenen Etikettenmaterial und der verwendeten Verpackung. Eine kleine Markierung am Rand eines weichen Beutels kann sich falten oder unter Licht spiegeln. Prüfen Sie, ob das Material bei üblicher Handhabung scheuert, ob die Befestigung auf der Beuteloberfläche hält und ob der Klartext auch nach einer Abriebprobe lesbar bleibt. Ein aufgelegter Probedruck auf einer flachen Fläche bildet weder die Rundung der Verpackung noch den Blickwinkel am Arbeitsplatz zuverlässig ab.

Testen Sie die Etiketten mit repräsentativen Scannern und Druckern, nicht nur mit einem Gerät an einem besonders hellen Tisch. Prüfen Sie einen normalen Scan, eine eingegebene Klartextnummer und eine unleserliche Probe. Versuchen Sie dabei auch, den falschen Beutel oder dieselbe Nummer wiederholt zu scannen. Die Beteiligten sollten eine falsche oder doppelte Erfassung erkennen können, bevor daraus eine Bestandsänderung entsteht. Speichern Sie die geprüfte Vorlage mit Datum und Einsatzbereich. Bei einem neuen Drucker, Material oder Scanner ist ein kurzer erneuter Test sinnvoll.

Ein QR-Code ist eine mögliche Option, wenn die eingesetzten Geräte und die Anwendung das vorgesehene Format zuverlässig unterstützen. Er ändert nichts an der Entscheidung, welche Daten zum Vorgang gehören. Die exakte Auswahl des Codes, die benötigte Größe und weitere Druckparameter hängen unter anderem von Format, Druckqualität, Oberfläche und Scanner ab. Der [GS1-Rahmen für technische Spezifikationen](https://ref.gs1.org/standards/genspecs/) ist eine externe technische Referenz. Ein intern funktionierendes D-054-Etikett ist allein dadurch nicht GS1-konform. Prüfen Sie konkrete Vorgaben des eingesetzten Vertriebssystems getrennt und nehmen Sie keine universelle Mindestgröße für alle Lageretiketten an.

## Nachdrucke und Ersatzkennzeichnungen kontrollieren

Legen Sie fest, wer einen Nachdruck anstoßen darf und wie der Anlass festgehalten wird. Eine beschädigte Kennzeichnung, ein falsch gewähltes Layout und ein korrigiertes Gewicht unterscheiden sich in ihrer Ursache. Vor dem Nachdruck sollte die richtige Position geprüft und bei einem geänderten Attribut die Freigabe dokumentiert werden. Bei einem reinen Ersatzdruck bleibt die Identität gleich. Sichern Sie anschließend, dass die bisherige und die neue Kennzeichnung nicht an zwei unterschiedlichen Beuteln so erscheinen, als handle es sich jeweils um dieselbe aktive Ware.

Wenn ein Etikett unbemerkt abfällt, setzen Sie nicht ohne Prüfung voraus, dass der einzige Beutel ohne Kennzeichnung zu der gefundenen Nummer gehört. Verknüpfen Sie den Ersatz erst, nachdem der Inhalt mit den verfügbaren Merkmalen und dem Lagerstand abgeglichen wurde. Dokumentieren Sie Zweifelsfälle und halten Sie den betroffenen Bestand nötigenfalls aus der Freigabe, bis die Zuordnung geklärt ist. Die Maschinenlesbarkeit des neuen Etiketts bestätigt nur, dass es technisch hergestellt wurde. Sie löst die physische Zuordnungsfrage nicht.

Die öffentliche Beschreibung des [Edelsteinbestands in Carat Logic](/de/features/gem-inventory) nennt auswählbare Felder für Barcode- und QR-Etiketten sowie rollenbasierte Kontrollen. Ob Ihre konkrete Kombination aus Scanner, Drucker, Etikettenformat, Vorlage und Barcode-Inhalt wie gewünscht funktioniert, sollte anhand eines echten Musterablaufs geprüft werden. Bringen Sie zur [Carat-Logic-Demo](/de/contact-us?tab=demo) einen Beutel, eine Partienummer und die gewünschten Angaben für beide Zielgruppen mit. Bitten Sie darum, den Druck, den tatsächlichen Scannerwert, die manuelle Suche und den genehmigten Nachdruck gemeinsam durchzuspielen.

## Freigabeprobe mit drei Etiketten durchführen

Legen Sie vor der Einführung drei beschriftete Testbeutel bereit: einen für den Einzelstein, einen für die Partie und einen mit einer absichtlich veralteten Kopie. Lassen Sie eine Person ohne Kenntnis der Vorlage die Nummern zuerst vorlesen und anschließend scannen. Sie sollte dieselbe Position durch beide Wege erreichen und beim Gewicht erkennen, ob es sich auf einen Stein oder auf die gesamte Partie bezieht. Prüfen Sie anschließend, welche Ansicht eine Person außerhalb des Lagers beim gleichen Scan erhält. Unterscheiden sich die Ergebnisse je nach Rolle, dokumentieren Sie den erwarteten Zugriff, statt aus einer Ansicht auf alle anderen zu schließen.

Der auffällige Testfall ist nicht der einmal korrekt gelesene Code, sondern der plausibel aussehende Fehler. Stellen Sie beispielsweise zwei Beutel mit ähnlichen Nummern nebeneinander und prüfen Sie, ob die Anwendung vor einer Buchung die Referenz und den erwarteten Artikel anzeigt. Tauschen Sie das Etikett nach der Probe kontrolliert aus und prüfen Sie, ob der abgezogene Ausdruck noch auf dem Arbeitstisch liegt. Legen Sie zum Schluss fest, wer bei einer unerwarteten Anzeige die Buchung stoppt und wie die Abweichung dokumentiert wird. So wird aus einer Etikettenvorlage ein überprüfter Arbeitsablauf.

## Häufige Fragen

### Welche Angabe sollte auch ohne Scanner lesbar sein?

Die interne Bestandsnummer in Klarschrift. Sie dient als Ersatz für den Scan und hilft, den physischen Beutel eindeutig vom benachbarten Bestand zu unterscheiden.

### Was steht im Barcode von D-054?

Nur D-054 als interner Schlüssel. Der Code enthält weder das optionale Gewicht noch Lagerplatz, Lieferant, Kosten oder eine direkte Berichtsnummer.

### Darf das Gewicht aufgedruckt werden?

Ja, wenn die Vorlage es benötigt und der Wert geprüft ist. Kennzeichnen Sie Einheit und Bedeutung eindeutig, etwa 0,82 ct für den losen Diamanten oder 6,30 ct gesamt für die Partie G-054.

### Muss D-054 beim Wechsel von A2 nach C1 neu nummeriert werden?

Nein. Der Lagerplatz ändert sich im Datensatz. Ein optionales Platzetikett gehört zum Regal beziehungsweise Fach und ist von der Steinkennung getrennt.

### Bestätigt ein Barcode einen Laborbericht?

Nein. Der Code kann zum internen Datensatz führen, ersetzt aber weder die Prüfung des Berichts noch seine eindeutige Zuordnung zum tatsächlichen Stein.

### Was geschieht beim Teilen der Partie G-054?

Erfassen Sie die tatsächlich entstandenen aktiven Einheiten, ersetzen oder deaktivieren Sie alte Kennzeichnungen nach dem gebuchten Vorgang und bewahren Sie die bisherige Beziehung in der Historie.

### Können Käufer- und Lageretiketten dieselbe Vorlage verwenden?

Nur wenn die ausgewiesenen Angaben und der zugängliche Scaninhalt wirklich für beide Zielgruppen freigegeben sind. Getrennte Vorlagen erleichtern diese Kontrolle.

### Gibt es eine universelle Mindestgröße für Lagerbarcodes?

Nein. Prüfen Sie die Abmessungen im Kontext von Format, Drucker, Material und Scanner sowie den Vorgaben des tatsächlich genutzten Systems.

### Was ist bei einem genehmigten Nachdruck besonders wichtig?

Prüfen Sie den Datensatz und den Grund des Drucks. Ersetzen oder entwerten Sie die alte Kopie, damit der gleiche Code nicht unbemerkt an falscher Stelle im Umlauf bleibt.

### Kann Carat Logic jede Drucker- und Scannerkombination garantieren?

Aus der öffentlichen Funktionsbeschreibung folgt keine solche Garantie. Testen Sie Ihre konkrete Kombination mit Musteretikett, echtem Beutel und den vorgesehenen Rollen.
