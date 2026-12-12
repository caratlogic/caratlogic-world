## Zusammenfassung

Ein Marktplatz kann einen einzelnen Diamanten weiterhin als verfügbar anzeigen, obwohl er im Warenwirtschaftssystem schon reserviert ist. Häufig wurde die richtige Bestandsänderung nicht der richtigen Angebots-ID zugeordnet, eine Zeile wurde abgelehnt oder eine ältere Datei hat den aktuellen Stand überschrieben. Prüfen Sie je Stein und Kanal drei Dinge getrennt: den intern beabsichtigten Zustand, die Annahme der konkreten Änderung und das tatsächlich für Käufer sichtbare Angebot. Das Beispiel D-027 zeigt, wie ein Händler eine verspätete Ausbuchung erkennt, absichert und nachvollziehbar abschließt.

## Ein Diamant, zwei Interessenten und ein veraltetes Angebot

Um 10:00 Uhr reserviert der Innendienst einen Diamanten für einen Käufer. Wenig später ruft ein Kollege an: Auf einem Handelsportal ist derselbe Stein noch gelistet; dort liegt schon die nächste Anfrage vor. Das Portal hat nicht unbedingt einen falschen Datensatz angelegt. Es kann den letzten gültigen Stand anzeigen, weil die Änderung auf dem Weg vom Bestand bis zum Angebot nicht durchgekommen ist. Für den zweiten Käufer macht dieser Unterschied allerdings keinen Unterschied: Er hätte einen Stein einplanen können, den der Verkäufer nicht mehr frei zusagen kann.

Bei Einzelsteinen hilft es wenig, dass die Anzahl der exportierten Zeilen ungefähr mit der Anzahl der Angebote übereinstimmt. Zwei Steine gleicher Form und ähnlichen Gewichts können unterschiedliche Berichte, Eigentümer oder Lieferfristen haben. Selbst wenn die Summen identisch sind, kann der falsche Stein fehlen und der bereits reservierte weiterhin angeboten werden. Der Abgleich braucht deshalb die eindeutige interne Stein-ID und die dazugehörige Angebotskennung pro Kanal. Die Anzahl ist ein Warnsignal, kein Nachweis einer lückenlosen Synchronisierung.

Es lohnt sich, die Rolle der Plattform vorab zu klären. Auf einem Portal kann der Käufer eine Anfrage stellen, auf einem anderen eventuell unmittelbar kaufen. Eine sichtbare, aber nicht bestellbare Produktseite ist von einem tatsächlich als verfügbar ausgewiesenen Angebot zu unterscheiden. Legen Sie pro Kanal fest, welche Käuferansicht Sie prüfen und woran Sie erkennen, dass keine weitere verbindliche Zusage möglich ist. Interne Statusnamen und die Bedingungen eines Handelsportals sind nicht automatisch deckungsgleich.

## Was überträgt die Schnittstelle tatsächlich?

Drei Zustände beantworten drei verschiedene Fragen. **Soll:** Darf das Unternehmen den Stein zu diesem Zeitpunkt auf genau diesem Kanal noch anbieten? **Annahme:** Hat der Kanal die beabsichtigte Änderung für die richtige Angebotszeile verarbeitet? **Käuferansicht:** Was sieht ein berechtigter Käufer im Suchergebnis, im Detailangebot oder bei der vorgesehenen Bestellaktion? Eine grüne Übertragungsanzeige kann bedeuten, dass eine Datei angenommen oder eine Anfrage zugestellt wurde. Sie belegt nicht ohne Weiteres, dass jede Zeile angenommen und die Käuferansicht schon angepasst wurde.

Im internen Bestand können beispielsweise eine Reservierung mit Ablaufdatum, eine abgeschlossene Übergabe und eine technische Sperre getrennte Gründe dafür sein, dass ein Artikel gerade nicht verkauft werden darf. Ein Kanal mag nur veröffentlichen, ausblenden oder entfernen können. Ein anderer verwendet eigene Statuswerte: Prüfen Sie in seiner Dokumentation und mit Ihrem Vertragspartner, welche Varianten er tatsächlich unterstützt. Übersetzen Sie nicht einfach „reserviert“ in einen ähnlich klingenden Kanalstatus. Entscheidend ist, ob die Übersetzung eine ungewollte Zusage verhindert und ob sie sich nach der Freigabe korrekt zurücknehmen lässt.

Ein Stein kann zudem intern frei und trotzdem für einen bestimmten Kanal ungeeignet sein. Der [offizielle Rapaport-Trade-Leitfaden für Diamantangebote](https://help.rapaport.com/en/articles/2982445-guide-to-uploading-diamonds-to-rapaport-trade-formerly-rapnet) erläutert die geltenden Angebotsregeln, darunter die Beschränkung der Diamantsparte auf Naturdiamanten. Halten Sie Zulässigkeit und aktuelle Verfügbarkeit als getrennte Entscheidungen fest. Wenn Sie beispielsweise den Status eines laborgeschaffenen Steins intern von „reserviert“ auf „frei“ ändern, folgt daraus nicht, dass ein Angebot auf einem Kanal für ausschließlich Naturdiamanten entstehen darf. Verifizieren Sie bei jedem Anschluss die aktuellen Anforderungen, auch für gesonderte Warenarten und Listenformate.

## Die häufigsten Ursachen für abweichende Angebote

**Die Kennungen passen nicht mehr zusammen.** Ein alter Kanalimport verwendete vielleicht eine Lieferantenreferenz, während die neue Übertragung mit der internen Stein-ID arbeitet. Bei identischen Lieferantenkürzeln oder nach einer Korrektur kann die Änderung am falschen Angebot ankommen oder abgelehnt werden. Eine Berichtnummer ist ein wertvolles Kontrollmerkmal, aber kein Ersatz für die Zuordnung der konkreten Angebotszeile zum Bestand. Prüfen Sie, ob die externe Kennung zum richtigen Konto, zur Produktart und zur internen ID gehört. Achten Sie auch darauf, dass eine Tabellenkalkulation führende Nullen nicht entfernt.

**Die Übertragung wird teilweise angenommen.** Ein Feld hat das falsche Format, die Angebotskennung ist unbekannt oder eine verbindliche Angabe fehlt. Der Rest des Stapels läuft durch. Wenn das Team nur auf eine Dateimeldung schaut, bleibt genau die abgelehnte einzelne Zeile unbearbeitet. Führen Sie eine Fehlerliste, die den betroffenen Stein, den betroffenen Kanal und die konkrete angeforderte Änderung nennt. Ein Wiederholungsversuch ohne korrigierte Zuordnung erzeugt meist nur einen weiteren offenen Vorgang.

**Die Reihenfolge der Änderungen geht verloren.** Eine nicht zugestellte Aktualisierung wird verzögert erneut versendet. Inzwischen ist dieselbe Ware bereits reserviert oder verkauft. Wer dann den alten Zustand noch einmal einspielt, kann eine aktuelle Sperre unbeabsichtigt überschreiben. Stellen Sie vor der Wiederholung fest, ob die ursprüngliche Änderung noch beabsichtigt ist. Führen Sie eine eigene Revision oder eindeutige Änderungsreferenz, wenn der Kanal dafür kein verlässliches Vergleichsfeld anbietet. Allein anhand der Eingangszeit lässt sich nicht entscheiden, ob eine Rückmeldung einen aktuellen Geschäftsvorgang oder einen alten Versuch betrifft.

**Ein Vollimport wird mit einer Änderungsdatei verwechselt.** Die Datei enthält nur Positionen, die sich seit gestern geändert haben. Wird sie als vollständiger Ersatz eingespielt, können unbeteiligte Angebote verschwinden. Der umgekehrte Irrtum ist ebenso teuer: Wer einen verkauften Stein einfach aus einer Änderungsdatei weglässt, darf nicht erwarten, dass das alte Angebot entfernt wird. Der [Rapaport-Trade-Leitfaden zu Einzel-, Mehrfach- und Datei-Uploads](https://help.rapaport.com/en/articles/2982447-how-to-upload-diamonds-to-rapaport-trade-formerly-rapnet-single-multiple-and-ftp-uploads) unterscheidet hier „Replace All“ und „Add and Update“. Beim vollständigen Ersatz entfallen nicht enthaltene Positionen; beim Ergänzen und Aktualisieren bedeutet das Fehlen einer Zeile nicht automatisch deren Löschung. Für andere Anbieter sind deren eigene Regeln maßgeblich.

**Mehrere Stellen ändern dasselbe Feld.** Ein Mitarbeiter korrigiert eine Anzeige im Portal, die Warenwirtschaft exportiert am Abend einen anderen Wert und eine alte Rückmeldung landet morgens wieder intern. Legen Sie pro Feld fest, welche Stelle den gültigen Stand festlegt. Für die Verkaufsfreigabe ist meist die zentrale Reservierungsentscheidung relevant. Käufertext oder lokal erlaubte Preisaktionen können anderen Regeln folgen. Eine Änderung mit unklarer Herkunft gehört zur Prüfung, nicht automatisch in den Stammdatensatz. Ein beabsichtigter manueller Eingriff braucht einen Vermerk, damit ihn der nächste Lauf nicht ohne Prüfung aufhebt.

## Praxisfall: D-027, Revision 42 gegen Revision 41

Das folgende Beispiel ist fiktiv; Uhrzeit und Kennungen beschreiben kein zugesichertes Intervall eines Anbieters. Um 10:00 Uhr wird D-027 im führenden Bestand reserviert. Die interne Revision 42 bedeutet: bis zur Freigabe nicht verkaufsfähig. Auf Kanal A wird die Änderung für das zugeordnete Angebot bestätigt. Die reguläre Käuferansicht zeigt nach der Kontrolle keine Verfügbarkeit mehr. Kanal B lehnt die Änderung ab, weil die verknüpfte Angebotskennung nicht mit dem dortigen Datensatz übereinstimmt. Für Käufer bleibt auf Kanal B der vorherige Zustand sichtbar: Revision 41 in der internen Historie, weiterhin verfügbar. Der Kanal muss diese Revisionsnummer nicht anzeigen; sie bezeichnet hier den intern nachvollziehbaren Ursprungsstand.

Der Mitarbeiter reserviert den Stein nicht noch einmal und hebt die bestehende Reservierung nicht auf, um die Listen gleich aussehen zu lassen. Er notiert die Abweichung und informiert den zuständigen Vertrieb intern, damit keine zweite Zusage erfolgt. Ein Berechtigter prüft, ob das konkrete Angebot auf Kanal B über den freigegebenen Weg gesperrt oder aus dem Verkauf genommen werden kann. Kann er den Vorgang nicht selbst erledigen, bleibt der Fall offen und geht an den benannten Verantwortlichen. Der bloße Auftrag zur Sperre gilt nicht als Bestätigung.

Anschließend grenzt das Team die fehlerhafte Zuordnung ab. Die aktuelle Stein-ID, Konto und alte Angebotskennung werden mit dem beabsichtigten Ziel verglichen. Erst nach der Korrektur wird die neueste fachlich gültige Änderung erneut veranlasst. Ein alter Warteschlangeneintrag für Revision 41 darf nicht blind folgen. Nach Annahme vergleicht das Team die Käuferansicht von Kanal B mit dem Soll und dokumentiert, wann es die Übereinstimmung gesehen hat. Wenn die Käuferansicht noch den alten Stand zeigt, bleibt der Fall trotz angenommener Zeile offen.

Eine spätere Stornierung der Reservierung ist ein neuer Geschäftsvorgang. Sie darf nicht dadurch abgebildet werden, dass jemand die alte Datei einfach erneut hochlädt. Prüfen Sie zunächst, ob der Stein inzwischen auf anderem Wege gebunden wurde und ob er auf dem betroffenen Kanal überhaupt zulässig ist. Wenn er tatsächlich wieder angeboten werden darf, erfassen Sie die Freigabe mit einer neuen Änderungsreferenz. So lässt sich auch erklären, warum ein zwischenzeitlich korrekt zurückgezogenes Angebot wieder erscheinen soll.

## Arbeitsblatt: Soll, Annahme und Käuferansicht vergleichen

Übernehmen Sie dieses Blatt in Ihre eigenen Arbeitsunterlagen und führen Sie eine Zeile je Stein und Vertriebskanal. Ergänzen Sie bei Bedarf Konto, Zeitstempel mit Zeitzone, letzte Bedienaktion und Verweise auf die Belege in separaten Feldern. In einer breiter verteilten Auswertung reichen interne Referenzen; Einkaufspreise, Zugangsdaten und Käuferinformationen gehören nicht in eine frei geteilte Fehlerliste.

| **Stein-ID / Kanal** | **Soll mit Revision** | **Annahme / Käuferansicht** | **Verantwortung und nächste Aktion** |
|---|---|---|---|
| D-027 / A | Reserviert; nicht verkaufsfähig, 42 | Änderung angenommen; keine Verfügbarkeit sichtbar | Bestandsdienst; Prüfnachweis ablegen |
| D-027 / B | Reserviert; nicht verkaufsfähig, 42 | Kennung abgelehnt; alter Stand 41 noch verfügbar | Kanalverantwortliche; Angebot absichern, Kennung korrigieren, neuen Stand bestätigen |
| Neuer Fall | Gültige Entscheidung und Änderungsreferenz | Ergebnis je Zeile und geprüfter Kanalzustand | Name, Maßnahme und nächste Prüffrist |

Starten Sie bei der täglichen Prüfung mit reservierten oder verkauften Steinen, die der Kanal noch anbietet. Prüfen Sie danach unerwartet fehlende Angebote und übrige Abweichungen. Ein sinnvoller Bericht trennt Fehler, die eine doppelte Zusage ermöglichen, von Fehlern, die lediglich die Auffindbarkeit beeinträchtigen. Erfassen Sie außerdem Rückstände: nicht bestätigte Änderungszeilen, offene Fälle nach Zuständigkeit und Zeit seit der letzten erfolgreich geprüften Änderung. Wählen Sie Fristen und Kontrollhäufigkeit passend zum Wert der Ware und zu der Geschwindigkeit, mit der Zusagen eingehen. Eine Tagesliste genügt nicht zwingend für einen Kanal, auf dem ein Käufer unmittelbar bestellen kann.

Kontrollieren Sie gezielt auch neue Angebote und Kanalwechsel. Taucht derselbe Stein unter einem alten und einem neuen Angebot gleichzeitig auf, kann eine korrekte Änderung nur eines der beiden treffen. Ordnen Sie beide Anzeigen derselben internen ID zu und klären Sie, welche gültig ist. Ist eine doppelte Anzeige fachlich gewollt, etwa für unterschiedliche Angebote desselben berechtigten Vertriebskontos, muss dennoch klar sein, wie jede betroffene Anzeige bei einer Reservierung behandelt wird. Den Bestand pauschal mehrfach zu zählen, löst diesen Konflikt nicht.

## Wer übernimmt welche Kontrolle?

Geben Sie der Person am Verkaufstisch eine klare Handlungsregel: Zusagen stützen sich auf den führenden Verkaufsstatus, nicht ausschließlich auf die Anzeige eines Portals. Bei einem Widerspruch hält der Vertrieb den Vorgang offen und gibt dem Betrieb die konkrete Stein-ID mit. Der Bestandsdienst prüft, ob eine bereits dokumentierte Reservierung oder eine andere Sperre vorliegt. Die Kanalverantwortlichen vergleichen Angebotskennung und Sichtbarkeit und dokumentieren die technische Korrektur. Eine kurze Verantwortungsliste ist hier hilfreicher als ein gemeinsam genutztes Postfach, bei dem alle eine Warnung sehen, aber niemand den nächsten Schritt übernimmt.

Für die Übergabe im Störungsfall reichen eine betroffene Stein-ID, das Konto, der beabsichtigte Zustand, der beobachtete Zustand und ein nachvollziehbarer Zeitpunkt. Ergänzen Sie, was bereits unternommen wurde. So kann der zweite Bearbeiter eine offene Zeile von einer abgeschlossenen Korrektur unterscheiden. Ist die Käuferansicht für einen Mitarbeiter ohne Berechtigung nicht prüfbar, vermerken Sie genau das und lassen Sie sie von einem zuständigen Teammitglied prüfen. Die öffentliche Suche kann andere Ergebnisse liefern als ein zugelassenes Handelskonto; ein nicht auffindbarer Eintrag in der Websuche allein belegt daher nicht, dass der Stein für Käufer im Portal nicht mehr verfügbar ist.

Beim Abschluss zählt, dass der Verantwortliche denselben Stein und dasselbe Konto überprüft hat, auf denen der Fehler auftrat. Müssen mehrere Kanäle nachgezogen werden, dokumentieren Sie die erfolgreichen Prüfungen getrennt. So bleibt eine kleinere Zahl tatsächlich offener Fälle sichtbar, auch wenn der ursprüngliche Stapel erheblich größer war.

## So prüfen Sie den Prozess ohne Live-Angebote

Beginnen Sie mit einer Vorschau oder einem vereinbarten Testkonto, wenn der Anbieter eines zur Verfügung stellt. Alternativ spielen Sie den Vorgang mit Testdateien und einer nachgebildeten Käuferansicht in Ihrem Team durch. Wählen Sie dafür einen reservierten Teststein, eine unbekannte Kennung, zwei gleichzeitig eintreffende Anfragen, eine verzögerte alte Rückmeldung und ein nicht geändertes Angebot als Kontrollposition. Eine tragfähige Prüfung zeigt, wer die erste Zusage festhält und wie der zweite Verkauf gebremst wird, auch wenn einer der Verteiler noch nicht bestätigt hat. Das ist eine organisatorische Entscheidung; eine Schnittstelle allein verspricht keinen kanalübergreifenden atomaren Verkaufsschutz.

Testen Sie Dateiimporte getrennt. Lassen Sie in der Änderungsdatei bewusst eine unveränderte Testposition weg und überprüfen Sie, ob sie bestehen bleibt. Lassen Sie danach im simulierten Vollbestand dieselbe Position weg und prüfen Sie, ob ein Abgleich die unbeabsichtigte Entfernung vor der Freigabe erkennen würde. Nutzen Sie keine produktive Ersetzung zur Probe. Für eine tatsächliche Vollersetzung sollten Umfang und Kontozuordnung geprüft, die Änderung ausdrücklich freigegeben und ein Wiederherstellungs- oder Vergleichsweg vorbereitet sein. Eine alte Sicherung ist dabei Referenzmaterial, nicht automatisch der richtige neue Bestand: Änderungen seit der Sicherung müssen berücksichtigt werden.

[Carat Logic](/de) beschreibt Anschlüsse an Handelsplattformen und den Austausch von Bestandsinformationen. Auf der Seite zum [Diamantenbestand](/de/features/diamond-inventory) sind unter anderem Bestands- und Verfügbarkeitsinformationen sowie zuordenbare CSV-Spalten beschrieben. Fragen Sie für Ihren konkreten Anschluss nach Übertragungsrichtung, unterstützten Feldern, Rückmeldungen je Änderung und dem Vorgehen bei Teilfehlern. Die öffentlich beschriebenen Funktionen sind kein Nachweis für eine bestimmte Laufzeit oder für gleiches Verhalten auf allen Kanälen. [Fragen Sie eine Carat Logic Demo an](/de/contact-us?tab=demo) und bringen Sie ein anonymisiertes Beispiel mit abgelehnter Zeile, alter Rückmeldung und Käuferansicht mit.

## Häufige Fragen

### Woran erkennt man einen Bestandsfehler auf einem Diamantmarktplatz?

Der beabsichtigte Zustand einer bestimmten Stein-ID stimmt nicht mit dem verarbeiteten oder sichtbaren Angebot überein. Vergleichen Sie beide anhand der zugeordneten Angebots-ID statt anhand von Form, Gewicht oder Zeilenanzahl.

### Reicht die Meldung „Datei übertragen“ als Nachweis?

Nein. Sie kann nur die Zustellung belegen. Prüfen Sie, ob die betreffende Zeile akzeptiert wurde und die Käuferansicht den vorgesehenen Zustand zeigt.

### Was tun, wenn ein reservierter Stein noch verfügbar erscheint?

Stoppen Sie weitere interne Zusagen und prüfen Sie die autorisierte Sperrmöglichkeit für das konkrete Angebot. Halten Sie den Fall offen, bis der Käuferzustand kontrolliert oder ein zuständiger Mitarbeiter mit einer nachweislichen Zwischenmaßnahme betraut ist.

### Löscht eine fehlende Zeile ein Angebot?

Nur wenn die konkrete Importart das so vorsieht. Bei Rapaport Trade unterscheidet der offizielle Leitfaden den vollständigen Ersatz vom Ergänzen und Aktualisieren. Prüfen Sie die Regeln Ihres jeweiligen Kanals.

### Kann die Laborberichtnummer als einzige Zuordnung dienen?

In der Regel sollte sie ein Prüfmerkmal bleiben. Die Bestandssynchronisierung braucht eine nachvollziehbare Beziehung zwischen interner Stein-ID, Vertriebskonto und Angebotskennung.

### Welche Änderungen kommen zuerst in die Fehlerliste?

Zuerst falsche Verfügbarkeit mit Risiko einer Doppelzusage, dann unerwartet entfernte oder doppelte Angebote. Die Reihenfolge kann die fachliche Verantwortung und den Wert der Ware berücksichtigen.

### Warum zeigt ein Kanal einen alten Preis oder Status?

Eine abgelehnte oder verspätete Änderung, ein manuell überschriebenes Feld oder ein später eingespielter alter Export kann der Grund sein. Prüfen Sie gültige Änderungsreferenz, Quelle und Annahme, bevor Sie erneut senden.

### Soll ein alter fehlgeschlagener Vorgang erneut versendet werden?

Nur wenn seine beabsichtigte Wirkung noch dem aktuellen Soll entspricht. Sonst kann er eine jüngere Reservierung oder Freigabe überschreiben. Prüfen Sie zuerst die gültige Änderung.

### Bedeutet „intern frei“, dass der Stein überall angeboten werden darf?

Nein. Prüfen Sie getrennt, ob die Ware auf dem jeweiligen Kanal überhaupt zulässig und tatsächlich verfügbar ist.

### Wann ist der Abgleich für einen Stein abgeschlossen?

Wenn die Änderung für alle betroffenen Kanäle nachvollziehbar angenommen wurde und die Käuferansicht dem Soll entspricht und keine offene Abweichung mehr besteht. Solange das nicht belegt ist, führen Sie den Fall als offene Ausnahme mit dokumentierter Zwischenmaßnahme weiter.
