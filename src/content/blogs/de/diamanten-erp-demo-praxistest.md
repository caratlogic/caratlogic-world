## Zusammenfassung

Eine gute Demo für ein Diamanten-ERP zeigt nicht nur, wo die Funktionen liegen. Sie lässt Ihren Betrieb selbst prüfen, wie sich derselbe Stein vom Wareneingang bis zur Rechnung verhält. Verwenden Sie drei erfundene Steine. Geben Sie zwei davon auf Memo, buchen Sie eine Teilrückgabe, rechnen Sie den angenommenen Stein ab und prüfen Sie danach den Bestand aus Sicht des Verkaufs. Ein Export für Käufer darf weder Einkaufspreise noch Lieferantenangaben enthalten.

Vereinbaren Sie für jeden Testschritt einen erwarteten Zustand und einen Nachweis. Eine Aussage des Anbieters ersetzt keinen beobachteten Test. Planen Sie etwa 45 bis 60 Minuten ein und bewerten Sie zum Schluss jede Anforderung als bestanden, bedingt bestanden oder nicht bestanden. Alles, was in der Demo nicht gezeigt werden konnte, bleibt offen, statt als zugesicherte Funktion in die Kaufentscheidung einzugehen.

## Vor dem Termin: Wer führt welchen Schritt aus?

Bitten Sie den Anbieter um eine getrennte Testumgebung mit erfundenen Geschäftspartnern und ohne Verbindung zu laufenden Buchhaltungsdiensten, Kundenpostfächern oder Verkaufskanälen. Vereinbaren Sie, dass Ihre Mitarbeitenden mindestens die wesentlichen Entscheidungen und Eingaben selbst durchführen. Wenn der Anbieter aus technischen Gründen seinen Bildschirm bedient, soll er die Schritte genau nach Ihrer Anweisung ausführen und die verwendete Rolle zeigen. Andernfalls ist unklar, ob ein Vorgang nur wegen erweiterter Rechte möglich ist.

Benennen Sie drei Verantwortliche. Die Person für Lager und Bestand erfasst die Steine, öffnet den Memo-Vorgang und prüft die Teilrückgabe. Die Verkaufsrolle sucht frei verfügbare Steine und erstellt einen neutralen Käuferexport. Die Rolle für Buchhaltung prüft die Abrechnung und sieht vereinbarte interne Kaufdaten nur dort, wo dies erforderlich und zugelassen ist. Bei einem kleinen Team kann dieselbe Person mehrere Rollen nacheinander testen. Verwenden Sie trotzdem getrennte Benutzerkonten oder ausdrücklich getrennte Rollenansichten und notieren Sie jeden Wechsel.

Halten Sie fest, welches Ergebnis für den Betrieb zwingend ist. Dass sich die Spalten einer Ansicht anders anordnen lassen, kann praktisch sein. Dass ein bereits abgerechneter Stein nicht mehr als frei zum Anbieten erscheint, ist hingegen eine Schutzanforderung. Wenn ein Verkäufer im Test dieselbe Information weder über die Suche noch über den Export preisgeben oder falsch darstellen soll, dürfen Sie nicht nur eine der beiden Oberflächen ansehen. Trennen Sie Komfort, betriebliche Freigabe und ungeklärte Zusatzanforderungen.

Nutzen Sie eine schlichte Protokolltabelle mit Schritt, Rolle, erwarteter Wirkung, beobachteter Wirkung und Nachweis. Ein Screenshot aus der Testumgebung, eine fiktive Memo-Nummer oder eine gespeicherte Beispieldatei kann genügen. Schreiben Sie auf, ob die Prüfung mit Standardkonfiguration, einer geänderten Einstellung oder einer improvisierten Ausweichlösung durchgeführt wurde. Die Unterscheidung ist wichtig, wenn jemand später den Ablauf wiederholen soll oder wenn die angebotene Konfiguration noch nicht feststeht.

## Minuten 0 bis 12: Ausgangsbestand erfassen

Der fiktive Test DEMO-084 umfasst Stein A mit 1,02 ct, Stein B mit 0,80 ct und Stein C mit 1,20 ct. Weisen Sie jedem Stein eine andere eindeutige Testkennung zu und legen Sie die drei zu Beginn als frei verfügbar an. Geben Sie je nach Demo-Datenmodell etwa Form, Gewicht und Standort mit. Wenn Sie Laborangaben prüfen wollen, nehmen Sie ausdrücklich erfundene Kennungen; es geht um die Zuordnung zur Position, nicht um die Echtheit eines realen Reports.

Die [Carat-Logic-Funktionsseite zur Diamantenverwaltung](/de/features/diamond-inventory) beschreibt CSV-Import mit Spaltenzuordnung, Bestandsstatus, Memo-Vorgänge sowie auswählbare Spalten bei Exporten. Wenn der Import für Ihr Unternehmen wichtig ist, führen Sie eine der drei Positionen oder den kleinen Testbestand über die vorgesehene CSV ein. Prüfen Sie nach dem Import alle drei IDs und Gewichte. Eine grüne Erfolgsmeldung genügt nicht: Zwei Steine können irrtümlich dieselbe Kennung haben oder ein Dezimalzeichen kann anders eingelesen worden sein. Halten Sie die verwendete Spaltenzuordnung für einen späteren Vergleich fest.

Melden Sie sich mit der Verkaufsrolle an und lassen Sie die drei frei verfügbaren Positionen abrufen. Speichern Sie eine neutrale Startansicht oder schreiben Sie die drei IDs ab. Öffnen Sie anschließend jede relevante Position über ihre Kennung; die geprüfte Suche muss nicht nur eine plausible Gesamtzahl liefern. Hat das System eine eigene Spalte für Lagerort und eine andere für Status, halten Sie fest, welches Feld bei Ihren Freigaben tatsächlich entscheidet.

## Minuten 12 bis 30: Memo und Teilrückgabe prüfen

Geben Sie A und B zusammen in einem ausgehenden Memo an einen erfundenen Geschäftspartner. Lassen Sie sich Memo-Kennung, beide Zeilen und offenen Status anzeigen. Prüfen Sie danach unter der Verkaufsrolle die Suche nach frei verfügbaren Steinen. Im Beispiel ist jetzt nur C frei. Ein Bestandsbericht darf A und B weiterhin führen, etwa weil sie dem Händler gehören. Das bedeutet aber nicht, dass er sie einem zweiten Käufer frei anbieten kann. Der prüfende Mitarbeiter muss daher erkennen, ob er gerade auf den gesamten Bestand oder auf den zum Anbieten freigegebenen Bestand schaut.

Erstellen Sie zu diesem Zeitpunkt einen Käuferexport für freie Angebote. C darf darin erscheinen; A und B dürfen nicht auftauchen. Verlassen Sie sich nicht auf die zuletzt geöffnete Liste, sondern erzeugen Sie die Datei mit der vorgesehenen Rolle aus dem aktuellen Zustand. Vergleichen Sie die Kennungen in der tatsächlich ausgegebenen Datei. Wenn das System zusätzlich einen anderen Export aller Bestände anbietet, vermerken Sie getrennt, wer ihn benötigt und wie er vom Käuferexport unterschieden wird.

Buchen Sie anschließend nur B als Teilrückgabe. Im Test gibt es dafür eine interne Freigabeprüfung, etwa den Abgleich von Stein-ID und Zustand. B soll erst nach dem bestätigten Prüfschritt wieder frei angeboten werden. Die Funktion kann je nach System und Vereinbarung anders umgesetzt sein: Wenn die Rücknahme technisch sofort als verfügbar gilt, muss der Anbieter zeigen, wie der Betrieb eine noch ungeprüfte Position nachvollziehbar zurückhält. Beobachten Sie den tatsächlichen Ablauf; nehmen Sie keine automatische Sperre an.

Kontrollieren Sie, dass A im offenen Memo verbleibt und die Rückgabe sich tatsächlich auf B bezieht. C bleibt frei. Wenn ein Bildschirm das gesamte Memo als erledigt markiert, obwohl A noch offen ist, notieren Sie den Widerspruch und bitten Sie um Erklärung oder Wiederholung mit dokumentierter Einstellung. Bevor die Freigabe von B erteilt wurde, wäre auch ein Käuferexport mit B ein Fehler. Die Demo sollte zeigen, wo Mitarbeitende die bestätigte Rücknahme finden und wie sie später belegen, wer B wann freigegeben hat.

## Minuten 30 bis 42: Einen angenommenen Stein abrechnen

Bestätigen Sie A als angenommen und führen Sie die genehmigte Position in eine Testrechnung über. Wählen Sie nur A aus und vergleichen Sie danach Rechnungszeile, Stein-ID, Gewicht und Bezug auf das Memo. B gehört nicht zur Rechnung, C ebenso wenig. Kennzeichnen Sie die Rechnung deutlich als Test und übermitteln Sie sie weder an einen Kunden noch an ein aktives Rechnungsnetz. Falls eine Schnittstelle Bestandteil des Angebots ist, kann der Anbieter für diesen Termin eine isolierte Testansicht oder ein vorbereitetes Muster verwenden.

Kontrollieren Sie danach den frei anbietbaren Bestand. A darf dort nicht erscheinen. B und C können beim erfolgreich abgeschlossenen Ablauf frei sein, vorausgesetzt die Rücknahmeprüfung für B ist bestanden und im Ausgangszustand gab es keine weiteren Sperrgründe. Je nach Konfiguration kann A in einer Historie, einer Rechnungsansicht oder in einem allgemeinen Bestandsexport weiterhin sichtbar bleiben. Die Frage lautet nicht, ob A aus dem System gelöscht wurde, sondern ob seine tatsächliche kommerzielle Verfügbarkeit eindeutig ausgewiesen wird.

| **Schritt** | **Erwartet frei anbietbar** | **Was zusätzlich belegt wird** |
|---|---|---|
| Startbestand | A, B und C | Drei eindeutige Kennungen und Gewichte |
| A und B auf Memo | Nur C | Zwei zugehörige Zeilen und offene Übergabe |
| B zurück, ungeprüft | Nur C | A bleibt offen, B ist noch nicht freigegeben |
| B nach Prüfung | B und C | Teilrückgabe ohne unbeabsichtigte Änderung an A |
| A abgerechnet | B und C | Nur A in der Testrechnung, Bezug zum Memo vorhanden |

## Minuten 42 bis 55: Käuferdatei und Rollen kontrollieren

Lassen Sie die Verkaufsrolle einen vorgesehenen Kundenexport erstellen und öffnen Sie genau die Datei, die an einen Käufer gehen würde. Prüfen Sie neben dem sichtbaren Tabellenbereich auch alle enthaltenen Spalten und gegebenenfalls weitere Blätter. Bestätigen Sie, dass die zulässigen Steinangaben, der vorgesehene Preis und der richtige Status vorhanden sind. Stellen Sie sicher, dass Einkaufspreis und Lieferantenangaben nach Ihrer Freigaberegel nicht enthalten sind. Ein ausgeblendetes Feld ist nicht dasselbe wie ein Feld, das gar nicht in der Datei gespeichert wird.

Wiederholen Sie die Prüfung mit der für interne Abstimmung bestimmten Rolle. Diese soll die vereinbarten internen Angaben dort sehen, wo sie die Arbeit benötigt. Eine Einstellung, die vertrauliche Spalten aus dem Kundenexport entfernt, sollte nicht versehentlich den nötigen Zugriff der Buchhaltung auf die geprüften Daten nehmen. Wenn der Anbieter denselben Bildschirm über ein anderes Menü öffnet, ist das kein ausreichender Rollenwechsel. Halten Sie fest, mit welchem Konto oder mit welcher eindeutig aktivierten Rolle der jeweilige Nachweis entstanden ist.

Vereinbaren Sie bei Bedarf einen zweiten Abruf aus einem gespeicherten Exportprofil. Einige Fehler zeigen sich erst, wenn ein Kollege das Profil aus einer anderen Rolle oder nach einer Änderung der Daten erneut nutzt. Öffnen Sie die so erzeugte Datei, vergleichen Sie die Ergebnisse und halten Sie fest, wer Vorlagen ändern darf. Für eine kurze Demo genügt ein repräsentatives Muster; verlangen Sie aber keine Freigabe aller produktiven Vorlagen, wenn nur dieses Muster geprüft wurde.

Prüfen Sie die Käuferdatei zuletzt mit den Augen eines Empfängers. Kann die Person ohne Zugriff auf die Warenwirtschaft erkennen, auf welche Stücke sich die Datei bezieht und aus welchem Stand die Angaben stammen? Notieren Sie, wie der Verkauf eine korrigierte Liste kennzeichnet, falls nach dem Download ein Stein belegt wird. Das ist keine Zusage, dass eine einmal erzeugte Datei später automatisch aktuell bleibt.

Nehmen Sie außerdem einen Wechsel der zuständigen Person in das Protokoll auf. Eine zweite Verkäuferin sollte anhand der Testkennungen und des gespeicherten Vorgangs dieselbe Entscheidung treffen können. Braucht sie mündliche Zusatzinformationen, um zu verstehen, warum B noch nicht frei ist, fehlt im getesteten Ablauf womöglich eine sichtbare Information. Halten Sie die konkrete Frage fest und prüfen Sie sie nach einer erläuterten Anpassung erneut.

## Einen doppelten Vorgang ausschließlich im Test erkennen

Im echten Betrieb kann jemand nicht sicher sein, ob eine Buchung angenommen wurde. Bei der Demo lässt sich diese Situation ohne eine Aktion im laufenden System besprechen oder in einer ausdrücklich isolierten Umgebung nachstellen. Nehmen Sie die fiktive Testrechnung für A und prüfen Sie zuerst anhand der Referenz, welcher Zustand gespeichert ist. Lassen Sie sich zeigen, wie ein Mitarbeiter erkennt, ob ein Vorgang noch offen, schon abgeschlossen oder zur Prüfung zu eskalieren ist. Die richtige Reaktion hängt davon ab, welche Aussage das System zu dieser Situation belegen kann.

Wenn der Anbieter einen kontrollierten Test für den erneuten Aufruf desselben fiktiven Ablaufs unterstützt, vereinbaren Sie das erwartete Ergebnis vorab. Entweder verhindert das System die doppelte Aktion nachvollziehbar, oder der vereinbarte Prozess hält sie bis zur Kontrolle zurück. Prüfen Sie danach Zahl und Referenzen der Testrechnungen sowie den Zustand von A. Wird keine technische Verhinderung nachgewiesen, notieren Sie die angebotene manuelle Kontrolle und entscheiden Sie, ob sie im eigenen Betrieb ausreicht. Senden oder buchen Sie im Rahmen der Übung nichts in eine produktive Umgebung.

Ein Sonderfall sollte die Hauptprüfung nicht verdrängen. Wenn der Termin knapp ist, priorisieren Sie die zwei Stellentypen, die besonders teuer werden können: eine falsche Freigabe als verfügbar und eine falsche Abrechnung. Legen Sie für den Wiederholungsfall fest, wer den Nachweis bis zum nächsten Termin erbringt. Eine nicht gezeigte Anforderung zählt nicht plötzlich als bestanden, nur weil der restliche Ablauf überzeugte.

## Schlussentscheidung: Was ist bewiesen und was bleibt offen?

Bewerten Sie jeden kritischen Schritt einzeln. Bestanden bedeutet, dass die vorgesehene Rolle die Aufgabe in der vorgesehenen Testkonfiguration erledigt hat und das richtige Ergebnis belegt ist. Bedingt bestanden eignet sich für einen nachvollziehbaren, dokumentierten Vorbehalt mit festgelegter Nachprüfung, etwa eine erst noch zu testende Kundenvorlage. Nicht bestanden ist angemessen, wenn der beobachtete Ablauf einen kritischen Fehler zeigt. Markieren Sie ungezeigte Anforderungen ausdrücklich als nicht geprüft; setzen Sie sie nicht mit einem negativen Testergebnis gleich.

Verlangen Sie keine Entscheidung anhand der Summe grüner Markierungen. Ein falscher Stein auf einer Kundenliste kann wichtiger sein als mehrere gut funktionierende Komfortfunktionen. Fassen Sie nach dem Termin die wichtigsten Ergebnisse auf einer Seite zusammen: verwendete Testdaten, bestandene Nachweise, offene Fragen, benötigte Änderungen, Verantwortliche und Datum einer Wiederholung. Wenn eine Abweichung nur durch einen Sonderprozess gelöst wird, klären Sie, ob die dafür nötige Person an jedem regulären Arbeitstag verfügbar ist und ob eine Vertretung denselben Ablauf beherrscht.

Prüfen Sie auch, ob die im Protokoll festgehaltene Konfiguration zum tatsächlich angebotenen Paket gehört. Ein gezeigter Export, ein zusätzlicher Benutzer oder ein bestimmter Ablauf kann eine Konfiguration voraussetzen, die nicht Teil des Angebots ist. Lassen Sie solche Unterschiede beim Kauf schriftlich klären. Auf diese Weise bleibt die Entscheidung an nachvollziehbaren Arbeitsabläufen ausgerichtet, statt an einer Präsentation, deren Voraussetzungen sich später nicht wiederherstellen lassen.

Wenn Sie die Variante mit Carat Logic beurteilen möchten, nutzen Sie die [Demo-Anfrage](/de/contact-us?tab=demo) und nennen Sie kurz die drei Rollen sowie den Ablauf von Memo, Teilrückgabe, Rechnung und Käuferexport. Fragen Sie nach einer getrennten Umgebung und einem Beispiel für einen dokumentierten Fehlerfall. DEMO-084 ist eine Prüfanleitung mit fiktiven Daten, keine Behauptung, dass jede Konfiguration die erwarteten Ergebnisse automatisch liefert.

## Häufige Fragen

### Wie lange sollte ein Praxistest für ein Diamanten-ERP dauern?

Für den Beispieldurchlauf sind etwa 45 bis 60 Minuten sinnvoll. Wenn eine wichtige Anforderung nicht geprüft werden kann, vereinbaren Sie einen Zusatztermin statt einer voreiligen Freigabe.

### Muss ich echte Bestandslisten mitbringen?

Nein. Drei erfundene Steine mit unterschiedlichen Kennungen und Gewichten reichen aus, um den gezeigten Ablauf zu beurteilen. Echte Kunden- oder Lieferantendaten werden nicht benötigt.

### Was soll der erste Bestandsabruf zeigen?

Alle drei Teststeine müssen zu Beginn eindeutig auffindbar und im vorgesehenen Beispiel frei verfügbar sein. Prüfen Sie die Kennungen, nicht nur die angezeigte Anzahl.

### Warum brauchen wir im Test eine Teilrückgabe?

Sie zeigt, ob die Rückgabe einer Position den Status des anderen Steins korrekt unverändert lässt. B kommt zurück, während A zunächst auf Memo bleibt.

### Wann darf B wieder in den Käuferexport?

Erst wenn die vorgesehene Freigabeprüfung bestanden ist. Der Export darf B in der Zwischenzeit nicht als frei anbieten.

### Wie kontrolliere ich den Übergang vom Memo zur Rechnung?

Vergleichen Sie die angenommene Position mit der Rechnungszeile und prüfen Sie den Bezug zum ursprünglichen Memo. Im Beispiel darf nur A abgerechnet werden.

### Was darf der Käuferexport nicht enthalten?

Bei der hier beschriebenen Zugriffsregel dürfen Einkaufspreise und Lieferantenangaben nicht enthalten sein. Öffnen Sie die ausgegebene Datei und prüfen Sie nicht nur die Vorschau.

### Wie zeigt die Demo, ob ein erneuter Aufruf zu einem Duplikat führt?

Verwenden Sie eine getrennte Testumgebung, prüfen Sie zuerst die vorhandene Referenz und zählen Sie danach die fiktiven Ausgaben. Testen Sie keine Wiederholung mit echten Kunden, Rechnungen oder Verkaufskanälen.

### Was heißt bedingt bestanden?

Ein nachvollziehbarer Vorbehalt hat einen bekannten Umfang und eine konkrete Nachprüfung mit zuständiger Person. Ein kritischer beobachteter Fehler sollte nicht allein wegen einer Zusage so eingestuft werden.

### Ist eine erfolgreiche Demo ein Nachweis für jeden Produktionsablauf?

Nein. Sie belegt nur die beobachteten Schritte in der getesteten Umgebung. Prüfen Sie später relevante Unterschiede bei Rollen, Einstellungen, Integrationen und Daten.
