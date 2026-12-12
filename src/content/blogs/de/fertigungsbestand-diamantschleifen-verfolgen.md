## Zusammenfassung

Wer offene Diamantlose steuern will, muss für jede aktive Teilmenge drei Fragen beantworten können: Wo ist sie nachweislich, welche Bearbeitungsstufe ist bestätigt und wer schuldet das nächste Ereignis? Als Fertigungsbestand oder Work in Progress (WIP) gelten hier die nach einer betrieblichen Regel noch offenen Mengen. Eine Ankunft beim Schleifbetrieb ist kein Arbeitsbeginn; eine interne Rücknahme ist keine Qualitätsfreigabe. Nach bestandener Prüfung kann ein Stein zudem noch auf die Lagerbuchung warten. Führen Sie dafür einen eigenen Status und zählen Sie jede operative Kennung genau einmal. Das fiktive Los WIP-032 zeigt, wie vier Teilmengen mit insgesamt 5,25 ct aus einem Eingangsgewicht von 6,00 ct am Montag um 09:00 Uhr berichtet werden. Die Differenz von 0,75 ct ist zu klären, nicht pauschal als Verlust zu buchen.

## Für ein Los gibt es nicht immer nur einen aktuellen Ort

Ein Rohlos kann nach der Sortierung oder einem freigegebenen Schnitt aufgeteilt werden. Eine Teilmenge ist dann möglicherweise noch außer Haus, eine andere bereits zurück, eine dritte in der Qualitätsprüfung. Ein einziger Status am Ursprungsdatensatz verschleiert diese Aufteilung. „Beim Schleifer“ als Losstatus ist zugleich zu grob für den Einkauf, zu optimistisch für die Kundenbetreuung und nicht konkret genug für die Qualitätsprüfung. Jede dieser Funktionen braucht dieselbe belegte Ausgangslage, darf aber unterschiedliche Schlüsse daraus ziehen.

Vergeben Sie bei einer genehmigten Teilung dauerhafte Kennungen, erfassen Sie den Bezug zum Ursprung und stellen Sie das Ursprungslos für die operative Mengenzählung zurück. Als Herkunftsdatensatz bewahrt es das Eingangsgewicht, den Eingang und die Verbindung zu späteren Teilmengen. Es bleibt in der Historie sichtbar, wird aber nicht neben denselben Teilmengen summiert. Bei einer weiteren genehmigten Teilung gilt das analog: Das alte Teilobjekt liefert die Herkunft, seine aktiven Nachfolger bilden den operativen Bestand. Vor der Umstellung prüfen Sie ausdrücklich, ob ein Rest als eigene aktive Menge verbleibt. Ein Restbestand darf weder aus der Zählung verschwinden noch zweimal enthalten sein.

Legen Sie die Berichtseinheit vor der ersten Auswertung fest. Eine Teilkennung kann mehrere Stücke umfassen, solange sie als Einheit zusammenbleiben und denselben Status sowie dieselbe Beleglage haben. Brauchen zwei Steine derselben Teilmenge verschiedene Arbeitsaufträge oder Rückwege, genügt eine gemeinsame Statuszeile nicht mehr. Die Lösung ist dann eine dokumentierte Unterteilung, keine zweite Zeile mit derselben Kennung. Verwechseln Sie außerdem die Stückzahl nicht mit der Anzahl aktiver Teilkennungen: Vier Teilmengen können mehr als vier Steine umfassen.

## Bearbeitungsstufe, Standort und nächste Verantwortung trennen

Der Status „beim Auftragnehmer“ beschreibt eine bestätigte Verwahrung, sagt aber noch nicht, dass die Schleifarbeit begonnen hat. „Poliert“ beschreibt eine Bearbeitungsstufe, nicht das Ergebnis der Qualitätsprüfung. Und „angenommen“ ist zu ungenau: Der Wareneingang kann eine Sendung übernommen haben, während die Fachprüfung dieselben Steine noch nicht akzeptiert hat. Verwenden Sie daher drei getrennte Felder für Prozessstufe, physischen Ort oder dokumentierte Verwahrung und die Rolle für den nächsten Schritt.

Mögliche Prozessstufen sind Eingang, Sortierung, Vorbereitung, Schleifen, Polieren, Qualitätsprüfung, Nacharbeit und Übergabe an den Bestand. Nicht jedes Los durchläuft alle Schritte; die konkrete Route hängt vom Auftrag ab. Als bestätigter Ort kommen beispielsweise die interne Vorbereitung, der Versanddienstleister, ein externer Schleifbetrieb oder der Bereich für Wareneingangsprüfung infrage. Nennen Sie bei offenen Übergaben den letzten nachgewiesenen Status und ergänzen Sie den geplanten Zielort getrennt. Eine im Auftrag hinterlegte Zieladresse belegt nicht, dass das Paket dort angekommen ist.

Für die nächste Aktion reichen eine Rolle, eine erwartete Handlung und eine Frist nicht aus, wenn unklar ist, wie die Erledigung aussieht. „Eingang prüfen“ lässt sich etwa als „Empfangsbestätigung mit Teilkennung und Stückzahl abgleichen“ konkretisieren. Ein beidseitig nutzbarer Übergabebeleg hält mindestens Kennung, Ereigniszeit, Ort oder übernehmende Stelle und die Art der Übergabe fest. Bei späterer Erfassung können Ereigniszeit und Erfassungszeit auseinanderfallen. Beide zu speichern hilft, eine verspätete Dateneingabe von einer verspäteten Übergabe zu unterscheiden. Das vom [GS1 erläuterte Ereignismodell EPCIS](https://support.gs1.org/support/solutions/articles/43000755325-what-is-electronic-product-code-information-services-epcis-) zeigt dieses Prinzip für die Rückverfolgbarkeit über Orte und Organisationen hinweg. Es ist eine Referenz für den Datenentwurf, keine Aussage über eine Integration.

## Praxisbeispiel: WIP-032 am Montag um 09:00 Uhr

Der fiktive Eingang WIP-032 wog 6,00 ct. Die genehmigte Teilung erzeugte vier getrennte Kennungen. Montag um 09:00 Uhr beruht die Sicht auf den jeweils jüngsten belegten Ereignissen und vorhandenen Wägungen, die bis zum gewählten Berichtsstichtag vorliegen. Der Status eines Teilbestands bedeutet deshalb nicht, dass sein Gewicht am Montag erneut gemessen wurde. Bei einer Sendung unterwegs bleibt das zuletzt gemessene Gewicht mit seinem Messzeitpunkt sichtbar.

| **Teilkennung** | **Letztes gemessenes Gewicht** | **Bestätigter Stand** | **Nächste Zuständigkeit** |
|---|---|---|---|
| C1 | 2,40 ct | Beim externen Schleifbetrieb | Fremdfertigung: nächsten Status mit dem Betrieb klären |
| C2 | 1,65 ct | Zurück; Qualitätsprüfung steht aus | Qualitätssicherung: Eingang prüfen und Entscheidung erfassen |
| C3 | 0,80 ct | Qualitätsprüfung bestanden; Lagerbuchung steht aus | Lager: Zugang prüfen und buchen |
| C4 | 0,40 ct | Transport bestätigt | Versand: Übergabe an der Zielstelle nachweisen |

Die vier Gewichte ergeben **5,25 ct**. Gegenüber den **6,00 ct** Eingang bleiben **0,75 ct** abzugleichen. Das ist weder eine Endausbeute noch ein Schadensnachweis. Prüfen Sie die Belege zur genehmigten Teilung, dokumentierte Abträge, erfasste Reststücke und die Wägungen in ihrer zeitlichen Reihenfolge. Ein früheres Gewicht kann aus einem Zustand vor weiterer Bearbeitung stammen. Eine Wägung ohne identifizierbare Teilkennung oder ohne klare Nettoangabe hilft erst, wenn sie eindeutig zugeordnet werden kann. Wenn keine belastbare Erklärung vorliegt, bleibt die Differenz offen; das Team ersetzt sie nicht durch einen geschätzten Prozessverlust.

Für die Mengensteuerung gibt es hier zwei sinnvolle Zählgrenzen. Endet WIP erst mit der gebuchten Bestandsübernahme, umfasst der offene Fertigungsbestand **5,25 ct**, darunter **0,80 ct** technisch angenommen, aber ungebucht. Endet der engere Bearbeitungsbestand mit der Qualitätsabnahme, umfasst er **4,45 ct**, und die **0,80 ct** werden gesondert in der Übergabewarteschlange ausgewiesen. Bei beiden Definitionen ist die **0,80 ct** schwere Teilmenge nicht schon als gebuchter Lagerbestand auszugeben. Ein Bericht mit beiden Sichten sollte die Definitionen über der Tabelle nennen. So erkennen die Leserinnen und Leser, dass sie dieselbe Teilmenge in zwei erklärenden Ansichten sehen und nicht zusätzlich aufsummieren sollen.

Die Differenz erhält im Beispiel einen eigenen Klärvorgang. Verantwortlich ist die Produktionskoordination. Sie vergleicht den Eingangsbeleg und die genehmigte Teilung mit den letzten Wägebelegen von C1 bis C4 und prüft, ob Abträge oder Reststücke einzeln erfasst wurden. Nächster Prüftermin: Montag um 14:00 Uhr. Liegt bis dahin nur eine Rückmeldung ohne passenden Beleg vor, bleibt der Vorgang offen und erhält einen neuen Termin. Das aktualisierte Prüfdatum ändert nicht den Stichtag des ursprünglichen Berichts. Unabhängig davon bearbeitet das Lager C3, sofern kein konkreter Sperrgrund für diese Teilmenge besteht.

## Externe Übergaben: Welche Uhr gerade läuft

Für Fremdfertigung sind mindestens drei Zeitmessungen nützlich. Die Zeit seit Versand zeigt, wie lange Material seit der Abgabe außer Haus ist. Die Zeit seit bestätigt eingegangenem Material beginnt mit dem belegten Empfang beim Auftragnehmer. Die tatsächliche Bearbeitungszeit meint dagegen die Dauer, in der gearbeitet wurde. Ohne dokumentierte Arbeitsintervalle kann sie nicht aus zwei Logistikmeldungen berechnet werden. Auch eine bestätigte Ankunft kann eine Liegezeit vor dem ersten Arbeitsgang enthalten. Das [Lean Enterprise Institute unterscheidet Bearbeitungszeit und Durchlaufzeit](https://www.lean.org/lexicon-terms/cycle-time/); die Trennung ist auch für die Auftragsbesprechung mit dem Schleifbetrieb sinnvoll.

Die folgende C1-Zeitachse ist ein **separates fiktives Rechenbeispiel**, keine Rückdatierung der Montagstabelle. Alle Angaben erfolgen in UTC. C1 wird **Mittwoch um 08:00 Uhr UTC** versandt. Die Empfangsbestätigung ist **Mittwoch um 16:00 Uhr UTC** fällig. Der belegte Empfang wird **Donnerstag um 10:00 Uhr UTC** bestätigt, also **26 Stunden nach Versand** und **18 Stunden nach der vereinbarten Bestätigungsfrist**. Am **Freitag um 12:00 Uhr UTC** ist das Material seit **52 Stunden außer Haus**; seit bestätigtem Empfang sind **26 Stunden** vergangen. Die tatsächliche Schleifzeit ist unbekannt, da Start und Ende der Arbeit nicht vorliegen. Auch die Rückgabe ist nicht zwangsläufig überfällig: Ihre Frist muss separat geprüft werden.

Die 52 und 26 Stunden sind verstrichene Kalenderstunden. Enthält die Vereinbarung eine Frist in Arbeitstagen, braucht ihre Berechnung den zuständigen Kalender, die lokale Zeitzone, einen klaren Startpunkt und gegebenenfalls eine Annahmeschlusszeit. Ein Freitagabend vor einem Feiertag kann kalenderzeitlich alt aussehen und nach der Geschäftsvereinbarung noch rechtzeitig sein. Umgekehrt kann eine verfehlte Eingangsbestätigung sofort eine Nachfrage auslösen, obwohl für die Rückgabe noch genügend Zeit bleibt. Halten Sie deshalb für Versandbestätigung, Empfang, Rücklieferung und gegebenenfalls Prüfung getrennte Ziele fest. Meldungen wie „18 Stunden verspätet“ müssen sagen, welches Ziel verfehlt wurde.

## Teilrücklauf, Prüfung und Nacharbeit sauber abbilden

Ein Eingang kann nur für die empfangenen Kennungen gebucht werden. Kommen aus einem Auftrag mehrere Teilmengen zurück, bestätigt die interne Annahme nacheinander jede tatsächliche Rücknahme, statt den Fremdauftrag pauschal als zurückgemeldet zu schließen. Der Datensatz des Partners, der Transportnachweis und die interne Empfangsprüfung haben unterschiedliche Funktionen. Bei einer Abweichung zwischen Packstück, Etikett und angekündigtem Inhalt bleibt die Identität offen, bis ein belastbarer Abgleich erfolgt. Ein fehlendes Update ist nicht automatisch ein fehlender Stein.

In der Qualitätsprüfung muss die Entscheidung erkennbar sein. „Wartet auf Prüfung“, „bestanden“, „gesperrt“ und „Nacharbeit nötig“ haben unterschiedliche Folgen. Ein physisch zurückgekehrter Stein, der die Prüfung nicht bestanden hat, bleibt als Nacharbeit im Fertigungsbestand; seine Anwesenheit im eigenen Haus ändert daran nichts. Erfassen Sie das Prüfergebnis als Ereignis und halten Sie für die Nacharbeit den konkreten Schritt, die zuständige Rolle und den Zieltermin fest. Erst eine belegte erneute Prüfung ändert das Ergebnis. Wird eine Teilmenge dafür erneut versandt, erhält sie ein neues Versand- und Empfangsereignis, nicht einen überschriebenen alten Verlauf.

Auch die Übergabe an das Lager braucht einen Abschlussbeleg. Dokumentieren Sie, welcher Zugang zu welcher Teilkennung und welchem Gewicht gebucht wurde, und lassen Sie die Produktionssicht diese Teilmenge danach nicht mehr im ungebuchten Bestand führen. Zeigt die Qualitätsprüfung einen akzeptierten Wert, aber die Lagerbuchung einen anderen, klären Sie die Abweichung mit beiden Belegen. Ein unklarer oder teilweise fehlgeschlagener Buchungslauf ist kein Grund, die Menge als verfügbar an Kundschaft zu versprechen. Umgekehrt braucht ein erledigter Lagerzugang keine weitere WIP-Zeile mit derselben Menge.

## Eine kurze Arbeitsübersicht für die Schichtübergabe

Für die tägliche Besprechung genügt zunächst eine kompakte Ansicht mit vier Spalten. Sie ersetzt das Ereignisprotokoll nicht. Dieses enthält die vollständigen Kennungen, Zeitstempel, Belegverweise, gemessenen Werte und den Verlauf. In der Übersicht sind die nächsten Entscheidungen wichtiger als eine lange Liste gleichfarbiger Statusmeldungen. Geben Sie im Kopf den Stichtag, die Zeitzone, die Zählgrenze und den betrachteten Standort oder Auftragnehmer an.

| **Prüffall** | **Was im Beleg zu prüfen ist** | **Nächste Aktion und Rolle** | **Wiedervorlage** |
|---|---|---|---|
| WIP-032: 0,75 ct offen | Eingang, Teilungsfreigabe, letzte Nettowägungen, dokumentierte Abträge oder Reste | Produktionskoordination: Differenz aufklären; nichts ohne Beleg als Verlust buchen | Montag 14:00 am Berichtsort |
| C2: zurück, ohne Prüfentscheidung | Empfang derselben Kennung, Wägebeleg und Prüfauftrag | Qualitätssicherung: Prüfung durchführen und Entscheidung erfassen | Zum vereinbarten Prüfslot |
| C3: angenommen, noch ungebucht | Prüfentscheidung und Referenz des Lagerzugangs | Lager: buchen und Übergabe bestätigen; Verfügbarkeit erst nach bestätigtem Zugang melden | Vor der nächsten Lagerfreigabe |

Ordnen Sie die Vorgänge nach der anstehenden Entscheidung: ungeklärte Verwahrung und unbestätigte Übergaben zuerst, dann fällige Prüfungen und Buchungen. Ergänzen Sie gegebenenfalls eine Sperre, wenn Verwechslung, unklarer Zugang oder ein anderer konkreter Befund vorliegt. Eine allgemeine Warnfarbe ohne Frist, Rolle und nächste Handlung hilft bei der Übergabe kaum. Wiederkehrende Rückfragen geben dagegen Hinweise auf fehlende Felder. Fragt die Frühschicht regelmäßig nach dem letzten Wiegedatum, gehört dieses Datum in die Detailansicht. Fragt sie nach der verantwortlichen Stelle, gehört diese in die Entscheidungsspalte.

## Einführung: zuerst Übergaben prüfen, dann Kennzahlen vergleichen

Starten Sie mit einem tatsächlich überschaubaren Ablauf, etwa einem externen Schleifauftrag mit mehreren Teilrückläufen. Testen Sie neben dem normalen Ablauf eine verspätete Bestätigung, einen nach Prüfung zurückgewiesenen Stein und eine offene Lagerbuchung. Vergleichen Sie am Ende der Schicht die Anzeige mit Belegen und verfügbaren Mengen. Prüfen Sie, ob Herkunft und aktueller Bestand getrennt bleiben, ob eine Teilkennung in zwei Listen zu sehen ist und ob der Bericht das klar kennzeichnet. Dann erweitern Sie dieselben Regeln auf weitere Auftragnehmer und interne Stationen.

Für eine Wochenkontrolle helfen die Anzahl offener Teilmengen, die zugehörigen zuletzt gemessenen Karat, die Dauer im letzten belegten Status und der Anteil fälliger, noch unbestätigter Übergaben. Notieren Sie, was der Nenner enthält: Bei verspäteten Bestätigungen sollten nicht sämtliche jemals versandten Lose mitgezählt werden, sondern die Fälle mit im betrachteten Zeitraum fälliger Bestätigung. Bei der Dauer zählen Sie ab dem Ereigniszeitpunkt der definierten Stufe und kennzeichnen fehlende Zeitpunkte als unbekannt. Verwenden Sie keinen künstlichen Nullwert. Wenn ein Auftragnehmer Belege erst am Ende der Woche nachreicht, ist zudem eine Korrektur des Auswertungsstands erforderlich, keine stillschweigende Verschiebung der tatsächlichen Ereignisse.

Die offene Fertigung beantwortet eine andere Frage als die Roh-zu-poliert-Ausbeute oder die Kalkulation ausgelagerter Arbeit. In der täglichen WIP-Runde zählt, was noch offen ist und wer es abschließen kann. Die endgültige Ausbeute braucht freigegebene Endgewichte nach einer eigenen Regel. Die Kostenrechnung braucht belastbare Rechnungen oder vereinbarte Sätze. Wer diese drei Fragen trennt, muss aus einer Zwischenwägung weder eine endgültige Leistungsquote noch einen Abrechnungsbetrag machen.

## Was sich mit Carat Logic abbilden lässt

Die [Fertigungsfunktion von Carat Logic](/de/features/manufacturing) dokumentiert aktive Lose, Karat im Fertigungsprozess, die Filterung nach Bearbeitungsstufe sowie Angaben zu beteiligten Personen, Auftragnehmern, Durchlaufzeiten, Kosten und Produktionsnotizen. Auch Qualitätsprüfungen und die Übernahme fertiger Steine in den Bestand gehören zum beschriebenen Ablauf. Die Beispielregeln dieses Artikels sind dagegen betriebliche Entscheidungen. Prüfen Sie in einer [Carat Logic Demo](/de/contact-us?tab=demo) anhand eines realistischen eigenen Loses, wie Teilkennungen, Empfangsbestätigungen, Stichtagsansichten und die Abgrenzung zwischen Qualitätsfreigabe und Lagerbuchung in Ihrem konkreten Ablauf erfasst und dargestellt werden können.

## Häufige Fragen

### Was gehört zum Fertigungsbestand einer Diamantschleiferei?

Dazu zählen Teilmengen, die nach der festgelegten betrieblichen Regel noch offen sind, etwa beim Schleifen, unterwegs, vor der Qualitätsprüfung oder in Nacharbeit. Angenommene, aber ungebuchte Mengen sollten unabhängig von der gewählten Zählgrenze getrennt sichtbar bleiben.

### Zähle ich bei einer Teilung das Ursprungslos mit?

Nein, wenn seine gesamte Menge in aktiven Teilkennungen fortgeführt wird. Das Ursprungslos bleibt als Herkunftsdatensatz erhalten. Für die operative Summe zählen die aktiven Teilmengen jeweils einmal.

### Warum sind in WIP-032 die 0,75 ct kein bestätigter Verlust?

Die 0,75 ct entsprechen zunächst der Differenz zwischen 6,00 ct Eingang und 5,25 ct zuletzt gemessenem Gewicht. Erst die Prüfung von Wägungen, Teilung, Resten und belegten Abträgen erlaubt eine Zuordnung.

### Wie melde ich eine bestätigte Sendung im Transport?

Nennen Sie die Teilkennung, die dokumentierte Übergabe, den Transportstatus und das zuletzt gemessene Gewicht mit Messzeitpunkt. Kennzeichnen Sie den Zielort als geplant, bis der Empfang dort belegt ist.

### Sind 52 Stunden außer Haus gleich 52 Stunden Schleifarbeit?

Nein. Im separaten Beispiel liegen 52 Kalenderstunden zwischen Versand und Freitagmittag. Seit Empfangsbestätigung sind 26 Stunden vergangen. Die tatsächliche Arbeit bleibt ohne dokumentierte Arbeitszeiten unbekannt.

### Wann zählt eine Rücklieferung als verspätet?

Wenn die konkret vereinbarte Rückgabefrist überschritten ist. Die verspätete Empfangsbestätigung ist ein eigener Vorgang. Beachten Sie den vereinbarten Startpunkt, Arbeitskalender und die Zeitzone.

### Was passiert nach einer nicht bestandenen Qualitätsprüfung?

Der zurückgekehrte Stein bleibt als Nacharbeit im WIP. Halten Sie Grund, nächsten Arbeitsgang, Zuständigkeit und Frist fest und verknüpfen Sie die anschließende Prüfung mit derselben Teilkennung.

### Darf eine angenommene Teilmenge schon als Lagerbestand erscheinen?

Nicht als gebuchter Bestand, solange der Zugang fehlt. Zeigen Sie den Status „angenommen, Lagerbuchung offen“ separat und übernehmen Sie die Menge erst mit dem vorgesehenen Buchungsnachweis.

### Was mache ich bei einer rückwirkend eingetragenen Übergabe?

Speichern Sie getrennt, wann sie stattfand und wann sie erfasst wurde. Korrigieren Sie betroffene Berichte nachvollziehbar, statt den ursprünglichen Stichtagsstand geräuschlos zu ersetzen.

### Welche drei Angaben braucht eine handlungsfähige WIP-Zeile?

Sie braucht die eindeutige Teilkennung, den aktuell belegten Stand und eine konkrete nächste Aktion mit Zuständigkeit und Frist. Gewicht, Messzeitpunkt und Belegverweise machen die Zeile prüfbar.
