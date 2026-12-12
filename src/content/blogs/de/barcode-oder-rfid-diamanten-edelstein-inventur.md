## Zusammenfassung

Ein Barcode eignet sich gut, wenn Mitarbeitende einzelne Pakete ohnehin in die Hand nehmen und jedes Etikett gezielt erfassen können. Passives UHF-RFID kann mehrere geeignete Tags in einem definierten Lesebereich erfassen, ohne dass jedes Etikett sichtbar sein muss. Welche Technik im Alltag schneller ist, zeigt erst die Zeit bis zum **abgeglichenen Bestand**, nicht die Dauer des ersten Scans. Bei einem fiktiven Test mit 120 erwarteten Paketen finden beide Verfahren zunächst je 119 passende IDs. RFID erfasst zusätzlich ein Paket aus dem Nachbarbereich; beim Barcode wird ein Etikett doppelt gescannt. Beide Geräte können also 120 anzeigen, obwohl eine erwartete ID fehlt. Die Identität des Pakets beziehungsweise Stückzahl und Karatgewicht einer Partie bleiben eigenständige Prüfungen.

## Was soll der Zähler eigentlich zählen?

Am Tresor soll nicht bloß eine Zahl auf dem Handgerät erscheinen. Das Team muss wissen, ob die erwarteten Pakete im richtigen Fach liegen, welche davon überprüft wurden und welche Fragen zum Abschluss noch offen sind. In einem Fach können einzelne Diamanten im Steinpapier liegen, daneben eine Sendung mit mehreren losen Saphiren. Wer nur die Zahl der gelesenen Etiketten notiert, vermischt schnell drei Dinge: Datensätze, physische Pakete und Steine im Paket.

Legen Sie deshalb zuerst die Zähleinheit fest. Ein einzelner Diamant kann einen eigenen Bestandsdatensatz haben. Ein versiegelter Beutel mit einer Partie kann ebenfalls einen Datensatz haben, obwohl er mehrere Steine enthält. Die Zählung auf Paketebene bestätigt dann zunächst die Präsenz des Beutels, nicht die Anzahl seiner Steine. Ob das Siegel intakt ist und ob das aufgezeichnete Gewicht oder die Stückzahl stimmen, folgt aus einem eigenen Prüfschritt. Welcher Prüfschritt nötig ist, richtet sich nach Ihrem Waren- und Sicherheitsprozess, nicht nach dem Leseverfahren.

Frieren Sie für den Vergleich eine Stichtagsliste ein. Darin stehen die erwarteten IDs, Ort und Zähleinheit. Bestimmen Sie außerdem, wie bereits gebuchte Umlagerungen, Ware beim Kunden zur Ansicht und Lieferantenware zu behandeln sind. Ein mitgezähltes Paket im Tresor ist nicht automatisch Eigentum des Hauses. Ein Paket am richtigen physischen Ort kann wiederum zum falschen Zählumfang gehören, wenn eine getrennte Eigentümerliste geprüft wird. Stimmen Sie die Soll-Liste ab, bevor Sie die Erfassungszeiten vergleichen, und halten Sie danach jede Bewegung mit Uhrzeit und Beleg fest.

## Wann ein Barcode die einfachere Lösung ist

Ein Barcode ist ein optischer Datenträger. Der Scanner muss den Code sehen und ausreichend sauber erfassen können. Das gilt auch für einen QR-Code, der zu den zweidimensionalen Barcodes gehört. Die Etiketten sollten nicht vom Umschlagrand verdeckt, schlecht kontrastiert oder an einer regelmäßig geknickten Stelle angebracht sein. In [GS1s Vergleich der Inventurerfassung](https://support.gs1.org/support/solutions/articles/43000734236-what-are-the-advantages-of-rain-rfid-for-inventory-) ist dieser notwendige Sichtkontakt der grundlegende Unterschied zur funkbasierten Erfassung.

Wenn die Arbeit ohnehin einzeln am Tisch erfolgt, passt dieses Verfahren oft gut zum Handgriff: Paket nehmen, lesbaren Code erfassen, Nummer am Bildschirm kontrollieren, Paket in den geprüften Stapel legen. Fehlende oder beschädigte Etiketten fallen dort eher auf, weil jede Einheit behandelt wird. Das heißt nicht, dass Barcode-Scans automatisch fehlerfrei sind. Ein gut lesbares falsches Etikett wird genauso zuverlässig gelesen wie das richtige; ein Doppelscan kann eine fehlende ID in der Ereignissumme verdecken. Prüfen Sie also, wie das System einen bereits erfassten Datensatz anzeigt und wie die Person am Tisch mit einem beschädigten Code umgeht.

Bei wenigen Paketen, gut sichtbaren Labels und einem geübten Team würde ich mit Barcode beginnen. Besonders dann, wenn es bei der Inventur eher um kontrolliertes Handling als um große Stückzahlen geht. Bei sehr dicht gepackten Trays kann das Vereinzeln allerdings der größte Zeitposten sein. Ein Test sollte daher nicht nur das eigentliche Lesen, sondern auch das Heranholen, Drehen und Zurücklegen der Pakete erfassen.

## Wann RFID die Arbeit verkürzen kann

RFID bezeichnet eine Familie von Funktechniken. Hier geht es um **passives UHF-RFID**, oft als RAIN RFID bezeichnet, nicht um eine Zusage für beliebige NFC- oder RFID-Geräte. Ein geeignetes Lesegerät kann mehrere Tags im Feld erfassen, ohne dass deren optische Codes zur Kamera zeigen. Der Vorteil ist besonders interessant, wenn viele einzeln identifizierte Pakete wiederholt in vergleichbaren Trays liegen. Man kann einen Zählbereich in einem Durchgang prüfen und die wenigen Abweichungen gezielt nacharbeiten, statt jedes Paket für das Ablesen umzudrehen.

Das Funkfeld hält sich aber nicht an die Schubladenlinie des Teams. In einem Bereich direkt neben einer zweiten Ablage kann ein fremdes Etikett im Ergebnis erscheinen. Ein Tag nahe einer Metallfläche oder in dichter Stapelung kann gleichzeitig schlechter erfasst werden. [GS1s Hinweise zu Metall und Wasser](https://support.gs1.org/support/solutions/articles/43000734154-does-rfid-work-around-metal-and-water-) und die [Testkonfiguration für etikettierte Objekte](https://ref.gs1.org/guidelines/tipp/test-configuration/) geben Gründe, nicht mit losen Muster-Tags am Schreibtisch auf einen funktionierenden Tresorprozess zu schließen. Prüfen Sie die tatsächlichen Trays, Abstände und Ausrichtungen mit dem vorgesehenen Lesegerät. Klären Sie die zulässige Gerätekonfiguration für den Einsatzort, bevor Sie Hardware beschaffen.

Notieren Sie im Pilot, welcher physische Aufbau verlässlich funktioniert. Kann die Nachbarablage beim Zählen unverändert bleiben oder muss sie weggeschoben werden? Sind mehrere kurze Durchgänge in klar getrennten Zonen sinnvoller als ein langer Durchgang? Wo sollte ein Tag sitzen, damit er normal gelesen werden kann, ohne dass das Öffnen oder Beschriften der Ware erschwert wird? Diese Entscheidungen beeinflussen sowohl die Laufzeit als auch die Chance, dass ein anderer Mitarbeitender den Prozess genauso ausführen kann.

## Ein fairer Pilot mit 120 erwarteten Paketen

Verwenden Sie dieselbe Soll-Liste, denselben Stichtag und dieselben geschlossenen Pakete für beide Durchgänge. Bauen Sie absichtlich Prüfstellen ein: eine schwer lesbare optische Markierung, einen für RFID ungünstig platzierten Tag und einen korrekt erfassten Tag an einem falsch zugeordneten Paket. Legen Sie außerdem einen bekannten Tag neben den Zählbereich. Protokollieren Sie die Versuchsvorbereitung separat und lassen Sie beide Verfahren nach denselben Abschlusskriterien laufen. Tauschen Sie anschließend die Bedienperson und ändern Sie die Reihenfolge. Ein erster Lauf kann von zusätzlicher Aufmerksamkeit profitieren, die im Alltag fehlt.

Im Beispiel werden beim Barcode **120 Scanereignisse** gespeichert. Darin stecken 119 unterschiedliche erwartete IDs und eine Wiederholung. Das Ereignisprotokoll zeigt keine fremde ID; dafür fehlt eine erwartete ID wegen eines unlesbaren Etiketts. Beim RFID-Durchgang erscheinen **120 eindeutige IDs**: 119 erwartete und eine zusätzliche ID aus dem Nachbarbereich. Eine andere erwartete ID fehlt in diesem Durchgang. Die Trefferquote der erwarteten Liste beträgt bei beiden zunächst 119 ÷ 120 = **99,17 %**. Die jeweils fehlende ID muss nicht dieselbe sein.

| **Kennzahl nach dem ersten Durchgang** | **Barcode** | **RFID** |
|---|---|---|
| Erwartete IDs der festgeschriebenen Liste | 120 | 120 |
| Eindeutig erfasste erwartete IDs | 119 | 119 |
| Fehlende erwartete IDs | 1 | 1 |
| Eindeutig erfasste fremde IDs | 0 | 1 |
| Was die angezeigte 120 bedeutet | 120 Ereignisse, davon eine Wiederholung | 120 eindeutige IDs, davon eine außerhalb des Umfangs |
| Zeit für die Erfassung | 32 Minuten | 6 Minuten |
| Zeit für Prüfung und Klärung | 4 Minuten | 11 Minuten |
| Gesamte Zeit je abgeschlossenem Zähltest | 36 Minuten | 17 Minuten |

Die Kennzahlen bleiben getrennt: Entfernen Sie Wiederholungen zur Auswertung, aber lassen Sie das ursprüngliche Protokoll bestehen. Gleichen Sie die erwarteten IDs anschließend einzeln mit der gelesenen Menge ab. Eine zusätzliche ID gleicht eine fehlende nicht aus. Zählen Sie die erfassten Soll-IDs und führen Sie sowohl die Liste der fehlenden als auch die Liste der zusätzlich erfassten IDs zu Ende. Bei beiden Methoden ist im Beispiel die anfängliche Trefferquote gleich. RFID verlagert in diesem Versuch nur einen größeren Anteil der Arbeit aus der Erfassung in die Nachprüfung.

Besonders tückisch ist die absichtlich falsche Zuordnung. Sind zwei Etiketten untereinander vertauscht, kann ein Scan sämtliche IDs der Liste korrekt anzeigen. Trotzdem verbindet der Datensatz den falschen Inhalt mit dem falschen Paket. Vergleichen Sie dafür die sichtbare Paketkennzeichnung, die beim Eingang geführte Zuordnung und bei entsprechender Vorgabe den Stein oder die Partiedaten. Ein zweiter Leser ohne physischen Abgleich entdeckt den Fehler nicht zwingend. Prüfen Sie bei beschädigtem Siegel oder unerwartetem Inhalt nach dem vorgesehenen Sicherheitsprozess und halten Sie die Abweichung fest, statt das Paket nach einer plausiblen Nummer freizugeben.

Die Zahlen im Beispiel stammen aus einem erfundenen Einzelbediener-Test. Beide Verfahren werden erst gestoppt, wenn die erwarteten Pakete geklärt sind und das Team die vorgesehene Identitäts- und Inhaltsprüfung abgeschlossen hat. So ergibt sich eine Differenz von 36 − 17 = **19 Minuten**, entsprechend **52,8 %** weniger Zeit gegenüber dem Barcode-Durchgang. Das ist kein Leistungswert für eine bestimmte Hard- oder Software. Sind zwei Personen am RFID-Durchgang beteiligt, müssen Sie die Arbeitszeit beider berücksichtigen. Ein schnellerer Ablauf für den Raum kann im Personalaufwand trotzdem teurer sein.

## Kopiervorlage: Auswertungsbogen für den Zählpilot

| **Feld** | **Wert für Barcode** | **Wert für RFID** |
|---|---|---|
| Zählort, Stichtag, Listenstand, Prüfer | … | … |
| Erwartete eindeutige Paket-IDs | … | … |
| Anzahl Leseereignisse vor Bereinigung | … | … |
| Eindeutige erwartete Treffer | … | … |
| Fehlende IDs nach Erstlauf | … | … |
| Fremde IDs nach Erstlauf | … | … |
| Offene Identitäts- oder Inhaltsfälle | … | … |
| Erfassung: Dauer und Personenzahl | … | … |
| Klärung: Dauer und Personenzahl | … | … |
| Person-Minuten insgesamt | … | … |
| Ergebnis nach Abschluss, Restfälle, Freigabe | … | … |

Zu jeder Abweichung gehören die ID, die beobachtete Situation, die Prüfung und die Entscheidung. Bei einem fremden RFID-Tag kann das bedeuten: auf dem Nachbartablett gefunden, nicht im Soll-Umfang, keine Bestandsänderung. Bei einem unlesbaren Barcode kann es heißen: Paket identifiziert, zweite Kennung geprüft, beschädigten Datenträger zur Ersetzung gemeldet. Bei einer ausstehenden Freigabe nennen Sie die verantwortliche Person und halten den Datensatz offen. Die Tabelle darf nicht dazu verleiten, eine ungeklärte Zeile als gezählt zu markieren, nur damit die Endsumme aufgeht.

Für eine Einkaufsentscheidung vergleichen Sie mehrere vergleichbare Durchgänge. Multiplizieren Sie die gemessenen eingesparten Personenstunden je abgeschlossenem Zählprozess mit der Zahl jährlicher Zählungen und einem sinnvollen internen Kostensatz. Rechnen Sie Geräte, Etiketten, Ersatz, Einrichtung, Schulung und Support dagegen. Wenn RFID nur in einem Hochfrequenzbereich überzeugt, muss nicht automatisch der gesamte Betrieb umgestellt werden. Vielleicht lohnt es sich nur für einen häufig gezählten Tresor, während ein anderes Lager mit gut lesbaren Barcodes verlässlich und günstiger arbeitet.

## Für welche Bereiche lohnt sich ein zweiter Test?

Beginnen Sie mit dem Fach, in dem sich ein Fehler tatsächlich auswirkt. Im Tagesgeschäft kann das eine Ablage für reservierte lose Steine sein. Wenn Ware laufend zur Ansicht entnommen wird, beobachten Sie nicht nur den Zähler, sondern auch den Ablauf zwischen Zählung und dokumentierter Bewegung. Eine Sendung, die nach dem vereinbarten Stichtag umgelagert wurde, braucht im Abgleich einen Beleg mit Zeitangabe. Sonst erscheint dieselbe Situation leicht einmal als fehlendes Paket und einmal als unberechtigte zusätzliche Erfassung. Kontrollieren Sie bei beiden Durchgängen dieselbe Bewegungsregel. Unterscheiden Sie einen erklärten Stichtagseffekt von einem physisch ungeklärten Fehlbestand.

Wiederholen Sie den Versuch anschließend in einer weniger günstigen Umgebung. In einem Musterlauf liegen die Pakete mit allen Labels nach oben. Im Arbeitsalltag werden sie nach Form, Gewicht oder Kundenauftrag sortiert; dadurch ändern sich Stapelhöhe und Lesepositionen. Auch ein Tisch mit besonders breiter freier Fläche kann den Ersttest beschleunigen, ohne dass der Ablauf im engen Tresorfach davon profitiert. Vergleichen Sie deshalb normale, belastete und durch Personalwechsel geprägte Schichten. Halten Sie fest, ob die Ursache eines Fehlers beim Datenträger, bei der räumlichen Zuordnung oder in der ursprünglichen Bestandsliste lag. Nur so hilft der Pilot beim nächsten Schritt: Etikett verbessern, Ablauf ändern oder Technik wechseln.

Definieren Sie eine Abbruchregel vor dem Versuch. Bleibt die Herkunft einer fremden Kennung ungeklärt oder steht eine vorgeschriebene Inhaltsprüfung aus, gibt es keinen erfolgreichen Abschluss. Vergleichen Sie einen offenen Test nicht mit einem vollständig abgeglichenen Test, als hätten beide dasselbe Ergebnis.

## Ein Datensatz, zwei Wege zur Erfassung

Wenn beide Techniken im Betrieb bleiben, ordnen Sie dem optischen Code und der RFID-Kennung dieselbe stabile interne Paket-ID zu. Ein aufgedruckter Barcode, ein Klartext und ein Funk-Tag können unterschiedliche Darstellungen sein, die im System zur gleichen Bestandseinheit führen. Die Ausweichlösung soll den vorhandenen Datensatz finden, nicht eine zweite Bestandseinheit anlegen. [GS1 erläutert die Serialisierung](https://support.gs1.org/support/solutions/articles/43000734238-how-does-serialisation-differ-from-unique-identification-in-the-gs1-system-): Ein Produkttyp und sein einzelnes Exemplar sind zwei verschiedene Ebenen der Identifikation. Das ist ein Beispiel für Systemgestaltung, keine Annahme über das verwendete Datenformat in Ihrer Anwendung.

Erfassen Sie bei einem Etikettenwechsel, welcher Datenträger zu welcher Paket-ID gehörte und welcher zurückgezogen wurde. Lassen Sie alte und neue Kennungen nicht unbemerkt nebeneinander als zwei aktive Pakete auftauchen. Geht der RFID-Tag am Beutel verloren, kann ein noch lesbarer Barcode beim Wiederfinden des Datensatzes helfen. Bevor ein neuer Tag zugeordnet wird, muss aber feststehen, zu welchem Paket er gehört. Halten Sie Lesestatus, Standortbestätigung und Inhaltskontrolle getrennt, um eine schnelle technische Erfassung nicht mit einem vollständigen Warenabgleich zu verwechseln.

## Was Sie in Carat Logic prüfen können

[Carat Logic für Diamantenbestände](/de/features/diamond-inventory) und [Carat Logic für Edelsteinbestände](/de/features/gem-inventory) beschreiben Bestandszählungen mit Barcode- oder RFID-Erfassung und Abgrenzung beispielsweise nach Lager, Tresor, Bestandsart oder Eigentum. Die Edelsteinseite beschreibt zugeordnete und offene Datensätze, Abweichungen einschließlich abweichender Karatgewichte bei Partien und die Historie der Bestandsprüfungen. Welche Hardware in Ihrem Fall geeignet ist und wie Zonen, Dateiexporte, Ersatzetiketten oder Ausfälle tatsächlich behandelt werden, sollte Teil der Einführung und des Tests sein.

[Eine Demo mit Carat Logic vereinbaren](/de/contact-us?tab=demo): Bringen Sie eine anonymisierte Testliste, Beispiele Ihrer Etiketten und eine typische Ausnahmesituation mit. Lassen Sie beide Verfahren auf einer identischen Soll-Liste zeigen. Fragen Sie nach dem Unterschied zwischen doppeltem Scan, fehlendem Paket, fremder ID und falsch beschriftetem Paket. Prüfen Sie danach, ob sich ein optisches Ersatzlabel demselben Datensatz zuordnen lässt und welche Fälle getrennt manuell freigegeben werden müssen. Die Antwort auf diese Fragen ist aussagekräftiger als ein Zähler, der auf der Demo-Ablage schnell auf 120 springt.

## Häufige Fragen

### Wann sollte ein Diamanthändler mit Barcode beginnen?

Bei überschaubarem Bestandsumfang und Einzelprüfung am Tisch ist Barcode ein sinnvoller Ausgangspunkt. Er lässt sich in den Handgriff integrieren, ohne dass die Zählung auf einen Funkbereich abgestimmt sein muss.

### Wann ist RFID für die Edelsteininventur einen Test wert?

Wenn viele einzeln gekennzeichnete Pakete in dichten Trays wiederholt gezählt werden und das einzelne Ausrichten der Etiketten viel Zeit bindet. Bestätigen Sie die Wirkung mit realen Paketen und Nachbarbereichen.

### Kann eine Anzeige von 120 bei 120 erwarteten Paketen trotzdem falsch sein?

Ja. Ein doppelter optischer Scan oder ein RFID-Tag aus der Nachbarzone kann eine fehlende Soll-ID in der Summe verdecken. Vergleichen Sie eindeutige IDs gegen die festgeschriebene Liste.

### Was passiert mit wiederholten Leseereignissen?

Behalten Sie sie im Rohprotokoll und zählen Sie die erwartete Paket-ID bei der Auswertung einmal. Wenn zwei physische Pakete dieselbe Kennung tragen, ist das ein zusätzlicher Identitätsfall.

### Muss ich den Tresor für RFID komplett umrüsten?

Nicht pauschal. Testen Sie Geräte und Tagpositionen mit dem realen Aufbau, einschließlich Metall, benachbarter Ablage und tatsächlicher Stapelung. Erst die Testergebnisse zeigen, welche Änderungen Sie brauchen.

### Zählt ein RFID-Tag alle Steine einer Partie mit?

Nein. Der gelesene Tag identifiziert den zuvor zugeordneten Beutel oder Datensatz. Stückzahl und Karatgewicht bestätigen Sie nach dem vorgesehenen Verfahren separat.

### Worauf kommt es bei der Zeitmessung an?

Messen Sie von der vereinbarten Vorbereitung bis zur geklärten Abweichungsliste und vergleichen Sie dieselben Kriterien. Bei mehreren Personen ist die Summe ihrer Arbeitsminuten neben der Gesamtzeit aussagekräftig.

### Kann dieselbe Ware einen Barcode und einen RFID-Tag haben?

Ja. Beide Datenträger sollten zum gleichen Bestandsdatensatz führen. So bleibt die zweite Erfassungsart eine Ausweichmöglichkeit statt einer Quelle für doppelte Bestände.

### Erkennen Barcode oder RFID ein vertauschtes Etikett?

Nicht zuverlässig. Wenn beide Labels technisch lesbar sind und alle IDs erscheinen, ist der Tausch in der Liste womöglich unsichtbar. Eine eindeutige physische Zuordnung und gegebenenfalls eine Inhaltskontrolle bleiben notwendig.

### Wofür ist der kopierbare Auswertungsbogen gedacht?

Nutzen Sie ihn, um Treffer, Fehlstellen, fremde IDs, Arbeitsaufwand und offene Fälle pro Verfahren auf derselben Soll-Liste zu vergleichen. So können Sie über einen begrenzten Pilot statt einen ungetesteten Komplettwechsel entscheiden.
