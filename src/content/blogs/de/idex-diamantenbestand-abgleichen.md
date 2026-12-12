## Kurzfassung

Gleichen Sie ein IDEX-Angebot anhand einer stabilen internen Bestandsnummer und der richtigen Referenz für Verkäuferkonto und Vertriebskanal ab. Entscheidend ist nicht, welche Meldung zuletzt eingetroffen ist, sondern auf welche Fassung sie sich bezieht und welcher Status für den Stein heute bestätigt ist. Prüfen Sie Preis, Einheiten und sichtbare Verfügbarkeit getrennt. Liegt ein neuerer Memo-Vorgang vor, darf die nachträgliche Bestätigung einer älteren Übertragung den Stein nicht wieder für den Verkauf freigeben. Prüfen Sie anschließend, was ein berechtigter Käufer tatsächlich sieht.

Wer im Diamantengroßhandel mehrere Kanäle pflegt, kennt die unangenehme Rückfrage: Der Stein ist laut System nicht verfügbar, ein Kunde hat ihn aber gerade online gefunden. Ein erneuter Export klingt in diesem Moment schneller als eine Prüfung. Doch ohne zu wissen, welche Fassung bereits bestätigt wurde, kann ein zweiter Export genau den Fehler wiederholen, den das Team beheben wollte. Ein verlässlicher Abgleich braucht eine Reihenfolge, die auch unter Zeitdruck funktioniert.

## Was wird beim IDEX-Abgleich eigentlich verglichen?

Der interne Bestand beschreibt den Stein und die geschäftliche Entscheidung darüber, ob er angeboten werden darf. Ein Kanalangebot beschreibt, was für diesen Stein auf dem Handelsplatz veröffentlicht beziehungsweise zuletzt überprüft wurde. Eine Übertragungs- oder Handelsmeldung ist ein weiteres Ereignis mit eigenem Zeitpunkt und Bezug. Diese drei Dinge können übereinstimmen, sie sind aber nicht austauschbar. Ein abgeschickter Änderungsauftrag ist kein Nachweis der Käuferanzeige, und eine sichtbare Anzeige ist kein Nachweis dafür, dass der Stein Ihnen gehört oder frei verfügbar ist.

IDEX beschreibt für den [Diamond Trading Network](https://api.idexonline.com/DiamondTradingNetwork) Wege zur Bereitstellung von Beständen per API oder FTP. Die [Manage Listings API](https://api.idexonline.com/DiamondTradingNetwork/ManageListings) dient laut IDEX der Synchronisierung des eigenen Diamantenbestands. Einen eingehenden Handelsstatus sollten Sie trotzdem nicht ohne Prüfung als Freigabe im Lager behandeln. Welche Rückmeldungen bei Ihrem Konto eingehen, welche Bereiche sie betreffen und welche Änderungen Sie damit steuern können, muss Ihr Team für die eingerichtete Verbindung bestätigen.

Unterscheiden Sie davon [IDEX Onsite](https://www.idexonline.com/OnsiteLP). IDEX beschreibt Onsite als Angebot für ausgewählte Händlerbestände, die unter den jeweiligen Bedingungen beispielsweise auf einer Website angezeigt werden können. Eine solche empfangene Auswahl ist nicht Ihre eigene Liste freigegebener Verkäuferangebote. Wenn Ihr Unternehmen beide Wege nutzt, benennen Sie sie intern so, dass Beschäftigte nicht versehentlich eine empfangene Position als eigenes Lagerangebot bearbeiten.

## 1. Den richtigen Stein im richtigen Kanal finden

Verwenden Sie eine dauerhaft gepflegte interne Bestandsnummer für jeden Stein. Halten Sie daneben fest, welches Verkäuferkonto, welche kanalbezogene Referenz und welche konkrete Angebotsfassung dazu gehören. Schon ein Unternehmenswechsel oder ein zweiter Vertriebskanal kann dazu führen, dass eine Nummer in verschiedenen Zusammenhängen auftaucht. Wo Ihr Team noch mit Tabellen arbeitet, sollten diese Angaben in getrennten Spalten liegen. Eine einzige Spalte mit zusammenkopierten Werten ist schlechter zu filtern und lädt zu stillen Änderungen ein.

Der Laborbericht ist ein wertvoller zweiter Prüfpunkt, ersetzt aber weder die Bestandsnummer noch die Kanalreferenz. Vergleichen Sie das ausstellende Labor und die zugehörige Berichtsreferenz zusammen mit Diamanttyp, Form und Gewicht. Eine Übereinstimmung der Form und des gerundeten Gewichts reicht bei hoch ähnlichen Steinen nicht aus. Kann der Bearbeiter für eine Meldung keine eindeutige Zuordnung treffen, bleibt sie zur Klärung offen. Übertragen Sie sie nicht auf den ersten scheinbar passenden Eintrag.

Für eine Übergabe genügt oft ein kurzer Satz: „Bestandsnummer eindeutig; IDEX-Referenz für Konto A geprüft; betreute Fassung noch zu ermitteln.“ Ein klar benanntes offenes Feld reicht dem Folge-Team, um mit der richtigen Frage anzufangen. Setzen Sie nötigenfalls eine vorläufige Sperre auf die betroffene Position. Vermeiden Sie einen großflächigen Abgleich nach Augenmaß, nur weil mehrere Einträge gleichzeitig auffällig geworden sind.

## 2. Die Reihenfolge der Ereignisse rekonstruieren

Tragen Sie zusammen, wann die Ausgangsdaten erstellt, wann sie übertragen und wann sie bestätigt wurden. Danach vergleichen Sie diese Zeitpunkte mit der letzten bestätigten internen Änderung am Stein. Es hilft, die zugehörige Zeitzone sichtbar zu machen und nicht nur Uhrzeiten aus mehreren Systemen nebeneinanderzustellen. Eine Meldung, die um 14:07 Uhr eintrifft, kann einen Export von 13:58 Uhr betreffen. Sie ist dann die neueste eingegangene Nachricht, aber nicht zwingend die aktuelle Aussage zum Verkaufsstatus.

Sie brauchen dazu kein kompliziertes technisches Protokoll. Für kleinere Teams genügen oft der Exportname oder die interne Versionskennung, die referenzierte Position und ein Zeitstempel. Bei größeren Abläufen sind eindeutige Vorgangskennungen hilfreich, sofern sie tatsächlich im vereinbarten Prozess verfügbar sind. Die Regel ist dieselbe: Wenn kein belastbarer Bezug zwischen Nachricht und Änderung hergestellt werden kann, darf eine Meldung keine neuere Freigabeentscheidung überschreiben.

Bei einem unklaren Ergebnis empfiehlt sich eine kurze Pause vor dem Wiederholen. Prüfen Sie zunächst, ob die Änderung wirklich fehlt oder bereits sichtbar ist. Eine wiederholte Übertragung desselben Satzes hilft nicht, wenn er inhaltlich veraltet war. Auch eine überholte Bestätigung ist nicht wertlos: Sie kann zeigen, welche ältere Fassung das System gesehen hat. Sie sollte aber als Rückmeldung zu genau dieser Fassung gespeichert und nicht als aktuelle Zustimmung behandelt werden.

## 3. Feldabweichung und Statusabweichung getrennt prüfen

Ein sachlicher Datenfehler verlangt eine andere Entscheidung als eine vorübergehende Sperre. Bei einem falschen Gewicht oder einem unpassenden Bericht klären Sie zuerst den Beleg und korrigieren die Quelle. Bei einer Abweichung der Verfügbarkeit muss die Verkaufsentscheidung geklärt werden, auch wenn alle übrigen Angaben korrekt sind. Versuchen Sie nicht, einen nicht verfügbaren Stein nur über einen neuen Preis oder eine Notiz vor Anfragen zu schützen. Nutzen Sie die im Konto vereinbarte Änderung für Angebot und Sichtbarkeit.

| **Vergleich** | **Maßgeblicher Nachweis** | **Wenn etwas nicht zusammenpasst** |
|---|---|---|
| Stein und Bericht | Bestandskennung und verknüpfter Beleg | Zuordnung prüfen und Veröffentlichung aussetzen |
| Angebotsfassung | Exportreferenz und empfangene Meldung | Fassung klären, bevor Sie erneut übertragen |
| Preis und Währung | Freigegebener Preis mit eindeutiger Bezugsbasis | Quelle korrigieren und Anzeige erneut prüfen |
| Verfügbarkeit | Bestätigter interner Geschäftsstatus | Kanalstatus nach dem vereinbarten Weg korrigieren |
| Käuferansicht | Sichtprüfung mit berechtigtem Zugang | Abweichung offenhalten und zuständigen Kontakt einbinden |

Prüfen Sie bei einem Preisvergleich die freigegebene Währung und ob sich der Preis auf den Stein oder eine Bezugsmenge bezieht. Gleiche Zahlen in zwei Feldern können wirtschaftlich Verschiedenes bedeuten. Verwechseln Sie auch ein Komma in einer deutschsprachigen Ansicht nicht mit dem Format, das eine Datei für den vereinbarten Übertragungsweg verlangt. Eine Formatkorrektur ist keine neue Preisfreigabe. Vermerken Sie, welche Quelle den Betrag vorgibt und wer Abweichungen genehmigen darf.

## Praxisbeispiel IDX-062: Die ältere Meldung trifft zuletzt ein

D-062 ist ein fiktiver natürlicher, runder Diamant mit 1,24 ct. Um 13:58 Uhr verschickt das Team eine freigegebene Bestandsfassung, in der der Stein für den Verkauf verfügbar ist. Um 14:05 Uhr wird der Stein verbindlich für ein Memo ausgebucht. Im Beispiel ist diese Ausbuchung ein bestätigter Geschäftsprozess, keine bloße Anfrage. Der Betrieb behandelt ihn deshalb bis zur Freigabe nicht als frei verkäuflich. Ein Memo ist dabei nicht mit einem abgeschlossenen Verkauf gleichzusetzen.

Um 14:07 Uhr trifft eine Bestätigung zur Übertragung von 13:58 Uhr ein. Der Bearbeiter prüft, welche Fassung bestätigt wurde, und ordnet die Nachricht dem Datenstand von 13:58 Uhr zu. Er setzt D-062 nicht aufgrund dieser Meldung auf „verfügbar“ zurück. Diesen älteren Datensatz als aktuellen Stand zu werten wäre besonders riskant, wenn ein anderer Kanal inzwischen auf denselben Bestand zugreift. Der aktuelle Memo-Status bleibt maßgeblich.

Das Team kontrolliert nun den korrekten Verkäufer- und Kanalbezug und prüft die Käuferansicht. Ist der Stein dort noch als frei erhältlich markiert, stößt der zuständige Mitarbeiter den vereinbarten Korrektur- oder Rücknahmeprozess an und prüft anschließend erneut. Eine nur abgeschickte Korrektur wird im Vorgangsprotokoll als offen erfasst. Erst wenn die richtige Anzeige oder das erwartete Ergebnis für die zuständige Person bestätigt ist, ist der Fall auf diesem Kanal erledigt. Bleibt die Abweichung bestehen, wird sie an die verantwortliche Stelle eskaliert.

Der Fall kann sich später in zwei Richtungen entwickeln. Kommt der Stein aus dem Memo zurück, darf das Team erst nach bestätigter Rückgabe und erneuter Freigabe prüfen, ob ein neues Angebot sinnvoll ist. Wird aus dem Memo ein Verkauf, übernimmt das teaminterne System den nachgewiesenen Geschäftsabschluss; eine alte IDEX-Meldung ist dafür nicht der Beleg. Durch diese Trennung können mehrere Beschäftigte weiterarbeiten, ohne aus einer technischen Nachricht eine unberechtigte Verkaufszusage zu machen.

## 4. Den Abgleich mit wenigen gezielten Kontrollen testen

Wählen Sie einen Stein, der unverändert angeboten wird, einen mit genehmigter Preisänderung und einen nicht mehr frei verfügbaren Stein. Prüfen Sie bewusst auch einen Fall, in dem eine ältere Rückmeldung nach einer neueren internen Änderung eintrifft. Die Auswahl ist aussagekräftiger als ein Test, bei dem nur neue und unproblematische Artikel übertragen werden. Beschreiben Sie im Voraus, was in jeder Käuferansicht zu erwarten ist. So kann ein Kollege beurteilen, ob der Test gelungen ist, ohne die Bedeutung eines Bildschirmfotos erraten zu müssen.

Verwenden Sie Einblicke in Käuferansichten ausschließlich über Ihren autorisierten Zugang und im zulässigen Umfang. Protokollieren Sie, wann Sie geprüft haben, welche Angebotsreferenz betroffen war und welcher Status tatsächlich zu sehen war. Vermeiden Sie unnötige Kundendaten und vertrauliche Einkäuferinformationen in Prüfunterlagen. Prüfen Sie bei einem fehlenden Angebot auch, ob Sie die richtige Ansicht und passende Filter verwenden. Nicht gefunden bedeutet nicht für alle Käufer unsichtbar.

Legen Sie für wiederkehrende Abweichungen eine Verantwortlichkeit fest. Der Export kann bei der Bestandsführung liegen, während nur der Vertrieb oder ein benannter Vorgesetzter eine Freigabe erteilt. Für Betriebsunterbrechungen sollte klar sein, wer bei offenen, weiterhin sichtbaren Positionen übernimmt. Eine einfache Liste nach Dringlichkeit schafft mehr Übersicht als viele gleich gewichtete rote Markierungen. Ein sichtbar freies Angebot für einen gebundenen Stein verdient meist eine schnellere Entscheidung als ein optionales Beschreibungsfeld.

Ergänzen Sie im Protokoll nicht nur den Befund, sondern auch die nächste überprüfbare Handlung: etwa „freigegebene Fassung abgleichen, Anzeige neu prüfen, Verantwortlichen informieren, wenn der Stand unverändert bleibt“. Wenn dieselbe Art von Abweichung häufiger vorkommt, behandeln Sie die Ursache getrennt vom Einzelfall. Prüfen Sie den Zeitpunkt der Exporte, die Herkunft der Statuswerte und die Zuordnung der Nachrichten. Eine dauerhafte Lösung lässt sich erst beurteilen, wenn auch ein Gegenbeispiel mit verspäteter Rückmeldung erwartungsgemäß behandelt wird.

## 5. Ausnahmen nachvollziehbar abschließen

Ein offener Vorgang braucht ein Ende, auf das sich Bestand und Vertrieb einigen können. Notieren Sie nach der Sichtprüfung, welche Änderung tatsächlich bestätigt wurde und ob eine weitere Bearbeitung nötig ist. Trennen Sie im Vermerk die Korrektur am Stein von einer separaten Korrektur an der Angebotsreferenz. Wenn eine als verkauft markierte Position nicht mehr sichtbar ist, schließen Sie damit die Abweichung auf dem betreffenden Kanal, nicht automatisch die Rechnung oder Zahlung.

Prüfen Sie bei einer Häufung von Fehlern, ob dieselben Felder oder immer dieselben Zeitfenster betroffen sind. Drei verspätete Meldungen nach der täglichen Bestandsrunde deuten auf eine andere Ursache als drei falsche Zuordnungen nach dem Export aus einer neuen Vorlage. Besprechen Sie anhand weniger identifizierter Fälle, welche Änderung zuerst geprüft werden soll. Verbessern Sie den Ablauf dort, wo die Verwechslung entsteht, statt am Ende weitere manuelle Nacharbeiten anzuhängen.

Fragen Sie auch, wer Verkäuferkonten verwaltet und welche Zugangsdaten bei einem Zuständigkeitswechsel ersetzt werden müssen. Ein alter Export kann noch auf einem gemeinsam genutzten Laufwerk liegen. Legen Sie fest, wer ihn bei Bedarf wiederverwenden darf, und weisen Sie veraltete Dateien ausdrücklich als überholt aus. Bei getrennten Verkäuferkonten lohnt es sich, neben dem Dateidatum den Kanal in der Freigabe zu notieren. So findet ein Bearbeiter auch nach einem Wechsel die richtige Stelle, ohne Daten in ein fremdes Konto zu übertragen.

Beurteilen Sie die Qualität des Abgleichs anhand von Fällen statt anhand der Anzahl übertragener Zeilen. Wie schnell findet das Team die richtige Referenz? Wie viele unerledigte Abweichungen wurden am Ende der Woche übernommen? Wie häufig blieb eine nicht verfügbare Position trotz angestoßener Korrektur sichtbar? Solche Fragen zeigen, ob die Übergaben funktionieren. Für einen kleinen Großhandel genügt eine wöchentliche Stichprobe, solange dringende Statusabweichungen unabhängig davon bearbeitet werden.

## Wo Carat Logic unterstützt und was die Demo zeigen sollte

Die [IDEX-Anbindung von Carat Logic](/de/integrations/idex) verbindet laut Produktbeschreibung die Bestandsarbeit mit der Bereitstellung von Angeboten und der Rückführung von Handelsaktualisierungen. Das ist ein Ansatzpunkt, um Vorgänge und Lagerbestand zusammen anzusehen. Es folgt daraus jedoch nicht, dass jedes externe Statusfeld vorhanden ist, eine Aktualisierung in einem bestimmten Intervall erfolgt oder Wiederholungen immer automatisch unterdrückt werden. Fragen Sie nach den Schritten, die in Ihrem konkreten Konto unterstützt werden.

Bringen Sie zur [Carat-Logic-Demo](/de/contact-us?tab=demo) einen anonymisierten Fall mit Verkaufskanal, interner Kennung, zwei Datensatzfassungen und widersprüchlicher Anzeige. Lassen Sie zeigen, woran Sie erkennen, welche Fassung bestätigt wurde und wie Sie den aktuellen Stand separat überprüfen. Gehen Sie auch durch, welche Schritte manuell bleiben und wer im Betrieb Änderungen genehmigen sollte. Wer diese Fragen vor dem Pilot klärt, kann die Wirkung einer Anbindung im Alltag besser beurteilen als mit einem fehlerfreien Einzelfall allein.

## Häufige Fragen

### Was ist ein Abgleich von IDEX-Angeboten?

Der Lieferant vergleicht den internen Diamantdatensatz und dessen freigegebenen Handelsstatus mit der passenden Angebotsreferenz und dem bestätigten Stand auf IDEX. Bei einer Abweichung klärt er zuerst, ob Daten, Veröffentlichung oder Status betroffen sind.

### Welche Nummer ist für die Zuordnung entscheidend?

Beginnen Sie mit der internen Bestandsnummer und der richtigen Referenz für Verkäuferkonto und Vertriebskanal. Der Laborbericht stützt die Zuordnung, ersetzt aber keine eindeutige Identifikation des Angebots und keine Fassungshistorie.

### Belegt eine technische Bestätigung die Sichtbarkeit?

Nein. Sie dokumentiert, je nach Übertragungsweg, einen technischen Schritt zu einer bestimmten Fassung. Ob die vorgesehene Änderung für einen berechtigten Käufer sichtbar ist, sollte das Team gesondert überprüfen.

### Was mache ich mit einer verspäteten Meldung?

Ordnen Sie sie der ursprünglichen Übertragung zu und vergleichen Sie diese mit dem neueren bestätigten internen Zustand. Eine Rückmeldung zu einer alten Fassung darf eine spätere Sperre oder Memo-Entscheidung nicht allein überschreiben.

### Wird ein Memo dadurch automatisch zum Verkauf?

Nein. Eine bestätigte Ausbuchung für ein Memo kann die freie Verfügbarkeit ändern, ohne dass ein Verkauf abgeschlossen ist. Eine bloße Anfrage ist nicht einmal eine bestätigte Ausbuchung. Prüfen Sie die tatsächliche geschäftliche Entscheidung.

### Sollte ich bei einem unklaren Status erneut exportieren?

Nicht bevor geklärt ist, welchen Stand Sie übertragen würden und welcher Vorgang bereits verarbeitet wurde. Ein ungezielter Wiederholungsversuch kann eine alte Fassung erneut nach außen bringen. Prüfen Sie zuerst Quelle, Referenz und Käuferansicht.

### Was unterscheidet IDEX Onsite vom Abgleich eigener Listings?

Onsite betrifft laut IDEX eine Auswahl aus Marketplace-Beständen für den jeweiligen Bezugs- oder Darstellungsweg. Der vorliegende Abgleich betrifft die eigene Verkäuferposition und Ihre geschäftliche Freigabe. Beide Wege brauchen getrennte Zuständigkeiten.

### Wie sollte ich einen abweichenden Preis überprüfen?

Vergleichen Sie den freigegebenen Betrag samt Währung, Bezugsbasis und beabsichtigter Angebotsfassung. Korrigieren Sie belegte Abweichungen in der zuständigen Quelle und kontrollieren Sie anschließend den tatsächlich angezeigten Stand.

### Was passiert, wenn ein nicht verfügbarer Stein sichtbar bleibt?

Halten Sie die Abweichung offen, nutzen Sie die vorgesehene Korrektur oder Rücknahme und prüfen Sie erneut. Solange die Änderung nicht bestätigt ist, sollte der Vertrieb das alte Angebot nicht als aktuelle Zusage behandeln.

### Welche Fragen sollte ich zur IDEX-Anbindung stellen?

Klären Sie unterstützte Felder, verfügbare Rückmeldungen, den vereinbarten Weg für Statusänderungen und die verbleibende manuelle Sichtkontrolle. Testen Sie insbesondere, wie das Team eine verspätete Meldung einer älteren Fassung zuordnet.
