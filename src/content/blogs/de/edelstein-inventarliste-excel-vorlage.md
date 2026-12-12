## Kurzfassung

Für eine Edelstein-Inventarliste reicht eine Spalte „Auf Lager“ nicht aus. Erfassen Sie für jede aktuelle Bestandseinheit eine eindeutige ID, Stückzahl und Gesamtgewicht in Karat. Führen Sie Eigentum, physischen Lagerort und Angebotsfreigabe getrennt. Ein eigener Saphir beim Kunden bleibt Ihr Eigentum, liegt aber nicht bei Ihnen. Ein Lieferantenpaar im Tresor zählt zum physischen Bestand, kann jedoch vom Angebot ausgeschlossen sein. Die Vorlage unten enthält kopierbare Spaltenblöcke und vier Testzeilen. Wenn Ihre Auswertung zwischen aktivem, eigenem, vor Ort befindlichem und freigegebenem Bestand unterscheidet, erhalten Sie im Beispiel 8, 6, 7 und 5 Steine.

## Wofür diese Excel-Vorlage gedacht ist

Die Vorlage hilft Edelsteinhändlern, die lose Farbedelsteine einzeln, in Partien oder als abgestimmte Paare führen. Sie beantwortet drei Fragen, die im Tagesgeschäft oft gleichzeitig gestellt werden: Wo liegt die Ware? Wem gehört sie? Darf der Vertrieb sie jetzt anbieten? Die letzte Frage ist nicht schon beantwortet, wenn eine Person den Tresor öffnet und das Päckchen findet. Möglicherweise ist es schon für einen Kunden reserviert. Vielleicht gehört es einem Lieferanten, der nur einer Prüfung zugestimmt hat. Oder im Artikelstamm fehlt noch die belastbare Behandlungsangabe.

Legen Sie eine Arbeitsmappe mit den Blättern Bestand, Bewegungen und Auswertung an. Der Bestand beschreibt den aktuellen Stand je Bestands-ID. Die Bewegungen halten fest, wie er entstanden ist. Dort buchen Sie beispielsweise Sendung, Rückkehr oder Teilung mit Datum, Beleg und Bearbeiter. In der Auswertung sehen Einkauf, Lager und Vertrieb unterschiedliche Summen aus derselben Grundlage. Eine für den Kunden bestimmte Datei legen Sie erst für die betreffende Anfrage an und nehmen dafür nur freigegebene Spalten und Zeilen mit.

Diese Vorlage ist zum Nachbauen gedacht. Sie ist keine fertige XLSX-Datei und keine Importspezifikation für ein Warenwirtschaftssystem. Kopieren Sie die Tabellen in ein Testblatt und setzen Sie die Spalten für die eigentliche Liste nach den folgenden Blöcken zusammen. Erst wenn die Beispielauswertung stimmt, übernehmen Sie einen kleinen Ausschnitt Ihres tatsächlichen Bestands. So fallen falsche Datentypen oder zweideutige Statuswerte auf, bevor sich andere Mitarbeiter auf die Zahlen verlassen.

## Welche Spalten gehören in die Bestandsliste?

Definieren Sie die Bestands-ID als Text, bevor Sie Daten einfügen. Das gilt auch für eine Berichtsnummer mit führenden Nullen. Stückzahl und Gewicht bleiben Zahlen. Verwenden Sie beispielsweise „Gesamtgewicht (ct)“ als Überschrift und geben Sie in die Zelle nur 6,50 ein. Falls eine Lieferantendatei den Punkt als Dezimaltrennzeichen verwendet, prüfen Sie die importierten Werte. Nicht jedes Zahlenformat, das in einem Katalog lesbar aussieht, lässt sich in Ihrer Excel-Einstellung summieren.

### Block A: Identität, Herkunft des Datensatzes und Beschreibung

| **Bestands-ID** | **Eltern-ID** | **Einheitstyp** | **Datensatzstatus** |
|---|---|---|---|
| P-120 |  | Partie | Archiviert |
| P-121 | P-120 | Partie | Aktiv |
| S-122 | P-120 | Einzelstein | Aktiv |
| PAIR-123 |  | Paar | Aktiv |

Die Eltern-ID verweist auf die ursprüngliche Bestandszeile nach einer Teilung. Sie ist keine Lieferantennummer und enthält keine Aussage zur geographischen Herkunft der Steine. Schreiben Sie in separate Spalten „Steinart oder Varietät“, „Farbe“, „Schliff“ und bei Bedarf „Maße (mm)“. Für Maße können Sie Länge, Breite und Tiefe als eigenständige numerische Spalten führen. Bei einer Partie mit unterschiedlichen Größen kann eine dokumentierte Spanne sinnvoller sein als ein Maß, das irrtümlich für jeden Stein verwendet wird.

Die Einheit ist das, was Sie als Ganzes führen oder anbieten. Das intakte Paar ist eine Einheit mit zwei Steinen. Eine Partie mit fünf Steinen ist ebenfalls eine Einheit. Wenn Sie die Mitglieder eines Paares einzeln erfassen müssen, verknüpfen Sie die Detailzeilen mit der Paar-ID und legen Sie fest, ob für die Stück- und Karatsummen das Paar oder seine aktiven Bestandsteile zählen. Zählen Sie nicht beides. Fotos und Berichte dürfen an mehreren Stellen referenziert sein, ohne dadurch zusätzliche Ware zu erzeugen.

### Block B: Stückzahl, Karat und Eigentum

| **Bestands-ID** | **Stückzahl** | **Gesamtgewicht (ct)** | **Eigentum** |
|---|---|---|---|
| P-120 | 6 | 7,80 | Eigen |
| P-121 | 5 | 6,50 | Eigen |
| S-122 | 1 | 1,30 | Eigen |
| PAIR-123 | 2 | 2,00 | Lieferant |

Das Einzelgewicht gehört in ein eigenes Feld oder in die verknüpfte Detailtabelle. Ist nur das Gesamtgewicht einer Partie bekannt, rechnen Sie daraus keine scheinbar gemessenen Gewichte je Stein zurück. Das durchschnittliche Gewicht kann für eine interne Schätzung nützlich sein, ist aber kein Ersatz für einen Einzelwert. Beim Paar im Beispiel sagt die Angabe 2,00 ct gesamt nicht, dass beide Steine genau je 1,00 ct wiegen.

Führen Sie interne Anschaffungskosten und Angebotspreise in unterschiedlichen Feldern. Schreiben Sie die Währung als eigenes Feld dazu. Bei Lieferantenware kann ein vereinbarter Wert für die Ansicht dokumentiert sein. Benennen Sie ihn nach seinem Zweck. Er gehört nicht einfach in das Feld „Anschaffungskosten“ und macht das Paar nicht zum Eigenbestand. Wenn Sie mehrere Währungen verwenden, summieren Sie nicht blind Zahlen aus verschiedenen Währungen. Werten Sie sie getrennt aus oder rechnen Sie mit dokumentiertem Kurs und Stichtag um.

### Block C: Verwahrung, Freigabe und Grund

| **Bestands-ID** | **Verwahrung** | **Angebotsstatus** | **Statusgrund** |
|---|---|---|---|
| P-120 | Kein aktueller Ort | Nicht freigegeben | Ursprungspartie geteilt |
| P-121 | Eigener Tresor | Freigegeben | Restpartie geprüft |
| S-122 | Beim Kunden | Nicht freigegeben | Ausgehende Ansicht |
| PAIR-123 | Eigener Tresor | Nicht freigegeben | Nur zur Prüfung; Behandlung ungeklärt |

Verwahrung ist der tatsächliche Aufenthaltsort. Falls Sie mehrere Standorte führen, trennen Sie das Feld „Standort“ vom Fach oder sicheren Aufbewahrungsort. Legen Sie für die interne Auswertung eindeutig fest, welche Orte als „vor Ort“ gelten. Ein Stein beim externen Labor ist weiterhin auffindbar, aber nicht im eigenen Tresor. Ein Stein auf dem Rückweg gilt erst vor Ort, wenn sein Eingang tatsächlich bestätigt wurde.

Beim Angebotsstatus zählt die Freigabe Ihrer Organisation. Als Werte können „Freigegeben“, „Reserviert“, „Prüfung offen“ und „Gesperrt“ dienen. Entscheiden Sie, wer eine Reservierung aufheben darf und wer offene Behandlungsangaben prüft. Eine Freigabe ist eine geschäftliche Entscheidung nach Beleglage und Vereinbarung. Der Vertrieb sollte sie nicht durch Umschreiben des Lagerortes auslösen können.

### Block D: Ansichtsbelege, Behandlung und Laborberichte

| **Bestands-ID** | **Ansichtsrichtung** | **Ansichtsbeleg** | **Fällig am** |
|---|---|---|---|
| P-120 |  |  |  |
| P-121 |  |  |  |
| S-122 | Ausgang | A-1201 | 15.12.2026 |
| PAIR-123 | Eingang | E-1202 | 17.12.2026 |

Die Belege und Termine sind fiktiv. Erfassen Sie zusätzlich die Gegenpartei und den vereinbarten Zweck. Ein Lieferant kann Ware zur Prüfung überlassen, ohne ein Angebot an Dritte zu erlauben. Andere Verträge können anders lauten. Das Feld „Ansicht“ allein ist deshalb zu ungenau: Der Beleg für den Eingang ist nicht derselbe wie der Beleg für einen Ausgang beim eigenen Kunden. Für beendete Vorgänge bleibt der ursprüngliche Termin im Bewegungsblatt auffindbar. Eine neue Leihfrist überschreibt nicht stillschweigend die alte.

| **Feldgruppe** | **Kopierbare Spaltenköpfe** | **Zweck** |
|---|---|---|
| Behandlung | Behandlungsangabe; Quelle Behandlung; Beleg Behandlung | Angabe und Grundlage getrennt halten |
| Herkunft | Herkunftsangabe; Quelle Herkunft; Beleg Herkunft | Lieferantenangabe und Laborbefund unterscheiden |
| Labor | Berichtsaussteller; Berichtsnummer; Berichtsdatum; Berichtsdatei | Dokument zum richtigen Bestand zuordnen |
| Kontrolle | Geprüft von; Geprüft am; Freigabe durch; Änderung am | Freigabe und Prüfung nachvollziehen |

Orientieren Sie sich bei der Bezeichnung und Offenlegung an den relevanten Handelsstandards und den Anforderungen des jeweiligen Vertriebsmarktes. Der aktuelle englische CIBJO-Leitfaden unterscheidet Einzel- und Gesamtgewichte, empfiehlt korrekte schriftliche Beschreibungen beim Einkauf und betont die Offenlegung von Behandlungen vor und beim Verkauf. Für die Tabelle bedeutet das konkret: Schreiben Sie nicht „unbehandelt“, weil das Behandlungsfeld leer ist. Falls ein Labor keine Hinweise auf eine bestimmte Behandlung nennt, behalten Sie den Anwendungsbereich dieser Aussage bei. Eine schriftliche Lieferantenerklärung und ein Laborbericht sind zwei unterschiedliche Quellen. Setzen Sie auch eine geographische Herkunftseinschätzung eines Labors nicht mit einem Lieferkettennachweis gleich.

## Vier Auswertungen, die Ihre Vorlage bestehen sollte

Gleichen Sie die Spaltenblöcke über die Bestands-ID ab. Zum ersten Test können Sie sie auf einem Blatt nebeneinander anordnen, solange die IDs genau übereinstimmen. Verlassen Sie sich bei späteren Sortierungen nicht darauf, dass dieselbe Zeilennummer noch zum richtigen Stein gehört. Wenn die Blöcke auf verschiedenen Blättern liegen, verknüpfen Sie sie über die ID und prüfen Sie, ob jeder Schlüssel genau einmal vorkommt. Verbinden Sie für diese Abfrage keine zwei Listen allein aufgrund der sichtbaren Reihenfolge.

| **Auswertung** | **Auswahl im Beispiel** | **Stückzahl** | **Gesamtgewicht (ct)** |
|---|---|---|---|
| Aktiv | P-121, S-122, PAIR-123 | 8 | 9,80 |
| Eigen | P-121, S-122 | 6 | 7,80 |
| Vor Ort | P-121, PAIR-123 | 7 | 8,50 |
| Angebotsfähig | P-121 | 5 | 6,50 |

Alle vier Berechnungen beginnen mit dem gleichen Filter: Der Datensatz ist aktiv. Die übrigen Bedingungen stehen in der Tabelle: „Eigen“ prüft zusätzlich das Eigentum, „Vor Ort“ im Beispiel den eigenen Tresor und „Angebotsfähig“ die ausdrückliche Freigabe. Summieren Sie die Spalte für Stückzahl und die für Gesamtgewicht jeweils getrennt. Die Anzahl der Zeilen ist ein anderes Maß. In diesem Beispiel stehen drei aktive Bestandseinheiten für acht Steine. Eine Summe über alle vier Zeilen ergäbe dagegen 14 Steine und 17,60 ct. Sie würde die bereits geteilte Ursprungspartie doppelt mitrechnen.

Für eine kleine Datei können Sie die Auswahl nach Filtern zunächst manuell gegenrechnen. Für ein laufendes Blatt verwenden Sie etwa SUMMEWENNS mit den expliziten Bedingungen. Erstellen Sie dazu in Excel aus dem zusammengeführten Bereich eine Tabelle mit dem Namen Bestand. Für das eigene Gewicht lautet der Ausdruck dann beispielsweise „=SUMMEWENNS(Bestand\[Gesamtgewicht (ct)\];Bestand\[Datensatzstatus\];"Aktiv";Bestand\[Eigentum\];"Eigen")“. Verwenden Sie für die Stückzahl dieselben Kriterien mit der anderen Summenspalte. Falls Ihre Excel-Version englische Funktionsnamen oder andere Argumenttrennzeichen verwendet, passen Sie die Schreibweise an. Eine Formel mit klaren Bedingungen ist verlässlicher als eine Summe, die sich nur deshalb richtig anfühlt, weil momentan bestimmte Zeilen auf dem Bildschirm ausgeblendet sind.

### Rückkehrtest: Ein Stein ist wieder da, aber noch nicht verfügbar

Stellen Sie sich vor, S-122 kommt vom Kunden zurück. Der Wareneingang prüft die Kennzeichnung, verbucht die Rückgabe gegen A-1201 und bestätigt den physischen Eingang. Der Stein liegt wieder im eigenen Tresor, bleibt aber bis zur Zustandsprüfung gesperrt. Ändern Sie seine Verwahrung und den Statusgrund. Aktiv und Eigen bleiben bei 8 Steinen und 9,80 ct beziehungsweise 6 Steinen und 7,80 ct. Vor Ort steigt auf 8 Steine und 9,80 ct. Angebotsfähig bleibt bei 5 Steinen und 6,50 ct. Wenn die zuständige Person S-122 nach Prüfung freigibt, steigt die letzte Auswertung auf 6 Steine und 7,80 ct.

Bei einer Teilrückgabe aus einer Partie müssen Sie zuerst entscheiden, ob die Partie weiter als gemeinsame Einheit geführt werden kann. Die Vorlage setzt voraus, dass jede aktuelle Einheit genau eine Kombination aus Eigentum, Verwahrung und Freigabe besitzt. Liegt ein Teil woanders, ist für die betroffenen Anteile eine Aufteilung mit Rückverweis meist klarer. Eine einzige Zeile mit „teilweise beim Kunden“ macht sonst die Summen kaum überprüfbar. Entscheidend ist, dass am Ende jede aktive Menge genau einmal zugeordnet ist.

## So richten Sie die Liste für den Alltag ein

### Eingabe prüfen, bevor ein Fehler in der Auswertung landet

Hinterlegen Sie zulässige Werte für Einheitstyp, Datensatzstatus, Eigentum, Verwahrung und Angebotsstatus auf einem eigenen Blatt. Mit der Excel-Datenüberprüfung können Sie diese Werte als Dropdown anbieten. Nutzen Sie die Liste als Eingabehilfe, nicht als Beweis fehlerfreier Daten. Fremddateien können zum Beispiel abweichende Statuswerte einführen, und eingefügte Zellen können Prüfungen umgehen. Lassen Sie nach jedem größeren Import eine Kontrollansicht laufen. Sie sollte doppelte IDs, nicht gefundene Eltern-IDs, leere notwendige Belege und aktive Zeilen mit widersprüchlichem Lagerort zeigen.

Prüfen Sie auch die Stückzahl. Für die hier verwendeten Arten muss sie eine positive ganze Zahl sein. Ein unverändert geführtes Paar hat zwei Stück. Bei einer archivierten Partie bleibt die ursprüngliche Menge sichtbar, auch wenn sie nicht mehr in die operative Auswertung eingeht. Ein fehlendes Gewicht darf nicht als null Gramm oder null Karat durchrutschen. Markieren Sie es als offen und klären Sie, ob es die Freigabe blockiert. Die Ausnahme muss auffindbar bleiben, damit das Team einen unvollständigen Datensatz nicht mit einer bestätigten Null verwechselt.

Gehen Sie mit Markierungen sparsam um. Eine bedingte Formatierung kann fällige Ansichten und fehlende Nachweise hervorheben. Die Farbe selbst ist aber kein verwertbarer Status. Zwei Mitarbeiter können Rot unterschiedlich interpretieren. Verwenden Sie für jede Markierung einen auswertbaren Grund im Datensatz und dokumentieren Sie, wann er erledigt ist.

### Bewegungen festhalten, nicht nur den letzten Stand

Ein guter Bewegungsdatensatz enthält Zeitpunkt, Bestands-ID, Vorgang, vorherigen und neuen Ort oder Status, Bearbeiter und Beleg. Bei einer Rückgabe kann dort auch festgehalten werden, ob die Packung intakt war und ob eine Prüfung offen blieb. Zeitpunkt und Bearbeiter liefern Kontext für den Vertriebsstand am Morgen. Sie machen eine Tabelle jedoch nicht automatisch revisionssicher. Wer Schreibrechte auf dieselbe Datei hat, kann auch eine Zeile ändern oder löschen. Regeln Sie, wer Bewegungen erfassen darf, und bewahren Sie die Belege getrennt auf.

Testen Sie nach der Beispielpartie einen kleinen realen Ausschnitt: einen eigenen Stein, eine Partie mit Teilung und eine Ansicht, sofern Sie mit solchen Geschäften arbeiten. Vergleichen Sie Etiketten und Belege mit den Zeilen. Lassen Sie eine zweite Person dieselben Auswertungen aufrufen, ohne dass sie die erwarteten Ergebnisse vorab kennt. Wenn beide zu verschiedenen Antworten gelangen, ist meist ein Begriff unklar oder ein manueller Arbeitsschritt fehlt. Korrigieren Sie die Regel, bevor Sie die Vorlage auf den Rest des Bestands anwenden.

### Eine Käuferliste aus freigegebenen Daten erstellen

Kopieren Sie für ein konkretes Angebot nur die freigegebenen Artikel und die dafür vorgesehenen Spalten in eine separate Datei. Bestandsreferenz, Steinbeschreibung, Stückzahl, zutreffende Gewichte und relevante Behandlungsangaben können dazugehören. Datum und Angebotswährung machen eine Datei später zuordenbar. Einkaufspreise, Lieferantenkontakte, Tresorfächer und interne Ansichtsbedingungen gehören nicht in die Standardausgabe. Ausgeblendete Spalten sind kein Zugriffsschutz. Kontrollieren Sie die exportierte Datei selbst, auch auf zusätzliche Blätter und Verknüpfungen zum Original.

Achten Sie bei einer erneuten Anfrage auf den aktuellen Status. Ein gestern exportierter Saphir kann heute reserviert sein. Übernehmen Sie daher nicht ungeprüft einen alten Anhang. Bei mehr als einem Vertriebskanal bestimmen Sie, wer die Freigabe für Angebote pflegt. Die getrennten Spalten helfen nur, wenn die zuständige Person vor Versand tatsächlich in die aktuelle Liste schaut.

## Die Vorlage mit Ihren Arbeitsabläufen vergleichen

Messen Sie den Nutzen an einer konkreten Frage aus Ihrem Alltag. Kann eine Kollegin ohne Rückfrage erkennen, ob ein Paar im eigenen Tresor zum Verkauf angeboten werden darf? Kann der Einkauf einen Einzelstein wieder zur Ursprungspartie zurückverfolgen? Kann der Vertrieb einen Kundenexport anfertigen, ohne interne Kosten zu zeigen? Wenn der Test mit einer kleinen Datei funktioniert, haben Sie eine Grundlage für ein gleichmäßiges Vorgehen, unabhängig davon, welches System Sie später nutzen.

Carat Logic dokumentiert Bestandsdatensätze für einzelne Farbedelsteine, Partien, Paare und Zusammenstellungen sowie Abläufe für eingehende und ausgehende Ansichtsware. Vergleichen Sie beim [Demo-Termin](/de/contact-us?tab=demo) Ihre Angaben für Bestands-ID, Verwahrung und Freigabe anhand eines eigenen anonymisierten Beispiels. Die Felder dieses Artikels sind ein Arbeitsmuster und keine Zusage einer unveränderten Dateiübernahme.

## Häufige Fragen zur Edelstein-Inventarliste

### Was ist die wichtigste Spalte in der Vorlage?

Die dauerhafte Bestands-ID ist die Grundlage. Sie bleibt gleich, wenn sich Ort, Preis oder Freigabe ändern. Sie verbindet den Stein oder die Partie mit Belegen und Bewegungen, während jede dieser Informationen ihren eigenen Platz behält.

### Soll ich jedes Stück einer Partie einzeln anlegen?

Nur wenn es tatsächlich einzeln geführt werden muss. Bleibt eine Partie geschlossen und wird gemeinsam gehandelt, genügt eine Zeile mit Stückzahl und Gesamtgewicht. Werden einzelne Stücke entnommen, bilden Sie sie und den Rest als eindeutig zugeordnete Bestände ab.

### Wie trage ich ein passendes Steinpaar ein?

Führen Sie es als eine Bestandseinheit mit zwei Stück und einem Gesamtgewicht. Speichern Sie bekannte Einzelgewichte in Detailfeldern. Zählen Sie nicht zugleich das Paar und seine Mitglieder in der Gesamtsumme.

### Zählt Ansichtsware zum Lagerbestand?

Sie kann zur physischen Verwahrung zählen, ohne Ihnen zu gehören oder für ein Angebot freigegeben zu sein. Beim ausgehenden Fall kann ein eigener Stein beim Kunden liegen und damit weiterhin in Ihrem Eigenbestand stehen.

### Was mache ich mit der ursprünglichen Zeile nach einer Teilung?

Archivieren Sie sie und verweisen Sie aus den neuen Zeilen auf diese Eltern-ID. Dadurch bleibt die ursprüngliche Menge nachprüfbar. Sie darf nicht mehr in operativen Stück- und Karatsummen erscheinen.

### Wie verhindere ich, dass Berichtsnummern ihre vorderen Nullen verlieren?

Formatieren Sie das Feld vor dem Import als Text und prüfen Sie den Wert anschließend am Originalbericht. Führen Sie den Namen des Ausstellers getrennt. Eine Nummer sollte nicht zugleich als Mengenfeld oder Bestandsschlüssel dienen.

### Bedeutet „Behandlung unbekannt“ dasselbe wie „unbehandelt“?

Nein. „Unbekannt“ beschreibt die Datenlage. Ein Prüfergebnis hat dagegen eine konkrete Quelle und einen Aussageumfang. Speichern Sie diesen Wortlaut und den zugehörigen Beleg, statt eine Lücke mit einer positiven Behauptung zu füllen.

### Gehört der Preis pro Karat in dieselbe Zelle wie der Gesamtpreis?

Nein. Führen Sie Preisbasis, Betrag und Währung nachvollziehbar. Wenn ein Paar gemeinsam angeboten wird, muss erkennbar sein, ob der Preis für das Paar oder pro Karat gilt. Verwenden Sie nicht die gleiche Spalte für interne Kosten und externe Angebote.

### Wann ist ein zurückgegebener Stein wieder angebotsfähig?

Erst wenn die zuständige Person ihn nach dem vorgesehenen Ablauf freigibt. Ein bestätigter Wareneingang ändert den physischen Bestand, nicht automatisch den Angebotsstatus. Das ist die zentrale Probe für das getrennte Statusmodell.

### Genügen ausgeblendete Spalten für eine Datei an den Käufer?

Nein. Erstellen Sie einen unabhängigen Export mit freigegebenen Zeilen und Spalten. Prüfen Sie vor Versand, welche Daten und Verknüpfungen tatsächlich enthalten sind.
