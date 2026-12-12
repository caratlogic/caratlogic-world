## Zusammenfassung

Halten Sie bei einem Farbedelstein getrennt fest, welche Abbauherkunft der Lieferant angibt, von wo aus die Ware versandt wurde und was ein eindeutig zugeordneter Laborbericht zur geografischen Herkunft aussagt. Im fiktiven Vorgang ORG-051 nennt der Lieferant für den blauen Saphir O-051 Sri Lanka. Die Versandunterlagen weisen Thailand als Abgangsland aus. Das Labor kommt zu keiner eindeutigen Herkunftsbestimmung. Für Käufer lautet die Angabe im Beispiel deshalb „Geografische Herkunft nicht festgestellt“. Bewahren Sie alle drei Quellen samt Datum und Umfang auf. Ein Herkunftsgutachten ist weder ein Nachweis einer bestimmten Mine noch ein Beleg über die gesamte Lieferkette.

## Warum „Herkunft“ als einzelnes Lagerfeld nicht ausreicht

Wenn am Morgen ein Stein aus Bangkok ankommt und der Vertrieb am Mittag eine Bestandsliste verschickt, kann aus einer simplen Übernahme schnell eine unzutreffende Herkunftsaussage werden. Der Lieferschein enthält einen Absender, die Einkaufsakte nennt ein vermutetes Abbaugebiet, und das Labor untersucht den Stein unter einer eigenen Berichtsnummer. Füllt eine Person das Feld „Herkunft“ nach dem Lieferschein aus und eine andere nach dem Lieferantenschreiben, sehen später zwei gleich aufgebauten Zeilen nach gleichwertigen Aussagen aus. Inhaltlich sind sie das nicht.

Beginnen Sie beim Datenmodell mit der Frage: Welche Aussage ist gemeint und wer kann sie belegen? „Versandt aus Thailand“ beschreibt die Warenbewegung. „Abbauherkunft laut Lieferant: Sri Lanka“ gibt die Erklärung eines Geschäftspartners wieder. „Geografische Herkunft nicht eindeutig bestimmbar“ beschreibt in diesem Fall das Ergebnis einer Laborprüfung. Auch ein Land in einer Zollunterlage darf nicht automatisch als Abbauort oder gemmologische Zuordnung in der Artikelbeschreibung erscheinen. Falls eine Zollangabe benötigt wird, gehört sie mit Dokumentbezug in einen dafür vorgesehenen Bereich.

Handelsnamen und regionale Begriffe sind ein weiterer Stolperstein. Ein Ausdruck, den ein Lieferant zur Beschreibung von Farbe oder Erscheinungsbild verwendet, kann beim Käufer wie ein geografischer Hinweis ankommen. Belassen Sie solche Ausdrücke zunächst im Originalbeleg. Übernehmen Sie sie nur nach Prüfung in den freigegebenen Text. Wenn eine eindeutige, geografisch neutrale Farbbeschreibung den Stein gut beschreibt, ist sie für die Verkaufsansicht oft die bessere Wahl. Auch aus einer Behandlung, der Farbe oder einem bekannten Handelsweg lässt sich im Lageralltag kein belastbarer Abbauort ableiten.

## Welche Felder der Lagerdatensatz braucht

Kennzeichnen Sie jeden Eintrag so, dass die nächste Person ihn ohne Rückfrage einordnen kann. Bei der Warenannahme helfen die interne Stein-ID, die Referenz des Lieferanten sowie eine eindeutige Verknüpfung zum Beleg. Speichern Sie das Belegdatum und, wenn es vom Eingangsdatum abweicht, beide Daten. Bei einem Laborbericht kommen Aussteller, Berichtsnummer, Berichtstyp und der genaue Wortlaut der Herkunftsaussage hinzu. Bei einer Übersetzung bleiben Original und gekennzeichnete Übersetzung nebeneinander erhalten. Die Kundenformulierung steht als eigener Wert mit Freigabestatus und Freigabedatum im Datensatz.

| **Datenfeld** | **Was hier hingehört** | **Was hier nicht hingehört** |
|---|---|---|
| Abbauherkunft laut Lieferant | Wortlaut der Erklärung mit Quelle und Datum | Eigene Bestätigung des Abbauorts |
| Versandland | Abgangsland der erfassten Sendung mit Versandbeleg | Ersatzwert für eine unbekannte Abbauherkunft |
| Geografische Laborbeurteilung | Genauer Befund, Aussteller, Nummer, Datum und Bezug zum Stein | Vereinfachter Länderwert bei uneindeutigem Ergebnis |
| Käuferangabe | Geprüfter Wortlaut und Geltungsbereich der Freigabe | Ungeprüfte Rohdaten aus Einkauf oder Versand |

Achten Sie besonders auf leere Felder. „Kein Beleg eingegangen“, „Bericht enthält keine Herkunftsaussage“, „Untersuchung beauftragt“ und „Labor konnte die Herkunft nicht eindeutig bestimmen“ sind unterschiedliche Zustände. Wenn alle vier in der Oberfläche leer bleiben, können Vertrieb und Einkauf weder den Käufer korrekt informieren noch entscheiden, ob weitere Unterlagen sinnvoll sind. Auch für Auswertungen lohnt sich die Trennung: Ein Bericht, der den Stein nur identifiziert, zählt nicht automatisch als abgeschlossene Herkunftsprüfung. Ein abgeschlossenes Gutachten ohne eindeutige Zuordnung ist dagegen ein dokumentiertes Ergebnis, auch wenn darin kein Land genannt wird.

Für die Freigabe genügt anfangs eine kleine Zahl von klaren Zuständen. Nennen Sie zusätzlich die zuständige Rolle und den Anlass für eine Wiedervorlage. Ein knapper Vermerk wie „Neue Laborfassung prüfen, Kundenliste bis dahin ohne Länderangabe“ ist nützlicher als ein allgemeines „offen“, das niemand zu bearbeiten weiß. Bei einem Sammelimport sollten fehlende Werte nicht mit dem Land des Lieferanten, der Währung der Rechnung oder einer Standardvorlage befüllt werden. Prüfen Sie das mit einem Testdatensatz, bei dem diese Angaben absichtlich voneinander abweichen.

## Was ein Laborbericht zur geografischen Herkunft leisten kann

Die [GIA-Übersicht zu Labordienstleistungen für Farbedelsteine](https://www.gia.edu/gem-lab-service/colored-stone) unterscheidet zwischen der Identifikation und Berichten mit geografischer Herkunftsbeurteilung. Nicht jeder Stein und nicht jeder Bericht fallen in denselben Untersuchungsumfang. Die [GIA-Lesehilfe zum Identifikations- und Herkunftsbericht](https://www.gia.edu/doc/How_to_Read_a_GIA_Identification_and_Origin_Report.pdf) erläutert, wie eine geografische Einschätzung und ein nicht eindeutiges Ergebnis dargestellt werden können. Lesen Sie deshalb im tatsächlichen Bericht nach, welche Leistung erbracht wurde, auf welches Objekt er sich bezieht und wie das Ergebnis formuliert ist.

Nennt ein zugeordneter Bericht ein Land, dokumentieren Sie die Aussage mit Aussteller und Berichtsdatum. Aus der geografischen Einschätzung folgt nicht, dass das Labor eine bestimmte Mine, den Weg über einzelne Händler oder den lückenlosen Besitzwechsel nachvollzogen hat. Daraus folgt auch keine Aussage über ethische Beschaffung, Eigentumsnachweise oder den zollrechtlichen Ursprung. Diese Fragen können für denselben Verkauf wichtig sein, benötigen aber eigene Unterlagen und eine getrennte Prüfung. Vermeiden Sie den Kurzschluss von „Gutachten liegt vor“ zu „Herkunft und Lieferkette sind zertifiziert“.

Vergleichen Sie vor der Zuordnung die im Bericht dokumentierten und am Stein verfügbaren Merkmale. Nummer, Materialbeschreibung, Maße, Gewicht und Abbildung können je nach Unterlage Anhaltspunkte liefern. Bei einer Abweichung reicht es nicht, den nächstliegenden Stein auszuwählen, weil zwei Positionen zusammen eingekauft wurden. Legen Sie die Zuordnung zur Prüfung vor. Wenn der Stein nach dem Bericht neu geschliffen wurde, dokumentieren Sie die Veränderung und prüfen Sie, ob die Verbindung zur früher beschriebenen Position noch nachvollziehbar ist. Ein korrekt ausgestellter Bericht nützt wenig, wenn er an der falschen Lagerposition hängt.

## Der Fall ORG-051: Sri Lanka genannt, aus Thailand versandt

Der fiktive blaue Saphir O-051 liegt als loser Einzelstein im Bestand. Die Lieferantenerklärung nennt Sri Lanka als Abbauherkunft. Die Versandunterlagen zeigen, dass die Sendung aus Thailand abgegangen ist. Ein späterer Identifikations- und Herkunftsbericht wurde dem Stein eindeutig zugeordnet; die geografische Herkunft ließ sich darin nicht eindeutig bestimmen. Die drei Unterlagen bleiben im Bestand getrennt erfasst, jeweils mit eigenem Datum und Bezug. Keines der Dokumente wird durch ein anderes ersetzt.

Für das Angebot wird „Geografische Herkunft nicht festgestellt“ freigegeben. Wenn der Käufer nach dem Gutachten fragt, kann der Vertrieb erklären, dass es zur geografischen Herkunft zu keinem eindeutigen Ergebnis kommt. Falls es für die konkrete Anfrage relevant und freigegeben ist, lässt sich zusätzlich sagen, dass der Lieferant Sri Lanka genannt hat. Die Quelle muss dann unmittelbar bei der Aussage stehen. „Sri Lanka, laut Lieferant; im Laborbericht geografisch nicht eindeutig bestimmbar“ kommuniziert etwas anderes als „Sri-Lanka-Saphir mit Laborbericht“. Die zweite Formulierung legt nahe, dass das Labor gerade diese Herkunft festgestellt hat.

Thailand ist in diesem Vorgang nur als Versandland dokumentiert. Dort aufgegebene Ware muss nicht dort abgebaut worden sein. Ebenso ist ein nicht eindeutiges Laborergebnis kein Gegenbeweis zur Erklärung des Lieferanten und kein Anlass, dessen Redlichkeit zu beurteilen. Das Team weiß, welche Erklärung abgegeben wurde, kennt den Versandweg dieser Sendung und hat ein Laborergebnis ohne eindeutige geografische Zuordnung. Eine darüber hinausgehende Behauptung trägt die Akte zum Zeitpunkt der Freigabe nicht.

## Einzelsteine, Paare und Partien sicher abgrenzen

Bei einer Partie kann eine Lieferantenerklärung einen ganzen Beutel betreffen, während ein Labor nur einen ausgewählten Stein beurteilt hat. Dokumentieren Sie beide Aussagen mit ihrem jeweiligen Geltungsbereich. Nach dem Teilen der Partie kann der Einzelbericht nur an der Position hängen, die er tatsächlich beschreibt. Eine Verknüpfung zur ursprünglichen Partie erleichtert es, die Warenannahme später nachzuvollziehen; sie erweitert den Laborbefund nicht auf weitere Steine. Speichern Sie den Bereich „ein Einzelstein“ oder „bestimmte dokumentierte Teilmenge“ ausdrücklich, statt ihn aus dem Dateinamen abzuleiten.

Auch bei einem passenden Paar besteht die Gefahr, dass die Aussage zu einem Mitglied über die Paarbeschreibung auf das andere übergeht. Prüfen Sie bei der Erstellung eines Angebots, ob der Käufer ohne Einsicht in Ihr Lager erkennen kann, zu welchem Stein die Aussage gehört. Ein neutraler Satz kann in diesem Fall klarer als eine gemeinsame Länderangabe sein: „Ein Bericht liegt für den einzeln ausgewiesenen Stein vor; für den zweiten Stein liegt keine geografische Beurteilung vor.“ Wenn das Angebot mehrere Größen, Paare oder Exemplare umfasst, darf ein Beleg aus einer repräsentativen Produktansicht nicht automatisch in jede Positionszeile wandern.

Importe und Exporte sind gute Prüfstellen für diese Abgrenzung. Legen Sie im Testbestand einmal einen Einzelbericht an einer Unterposition und einmal eine Lieferantenerklärung an der übergeordneten Partie an. Erzeugen Sie die tatsächlich verwendete Kundenliste und öffnen Sie die Datei außerhalb der Lageranwendung. Prüfen Sie, welche Felder die Vorlage zusammenführt, ob Länderwerte aus dem Los vererbt werden und ob der Bericht nur zu seinem Mitglied erscheint. Der Nachweis für die interne Zuordnung und das, was der Käufer am Ende liest, sollten beide kontrolliert werden.

## Was bei neuen, abweichenden oder korrigierten Unterlagen passiert

Neue Unterlagen sind Anlass für eine Prüfung, nicht für das kommentarlos überschriebene Feld. Legen Sie die Version mit Eingangsdatum ab. Prüfen Sie zunächst, ob sie denselben Stein betrifft und dieselbe Frage beantwortet. Ein korrigierter Lieferantenbeleg ersetzt nicht von selbst eine Laboreinschätzung. Zwei voneinander abweichende Laborberichte sind wiederum anders zu behandeln als ein Lieferantenschreiben und ein Versandbeleg, die von vornherein Verschiedenes beschreiben. Notieren Sie die konkrete Abweichung, statt alle Fälle pauschal als Widerspruch einzustufen.

Bei einer sachlich offenen Abweichung ist es vernünftig, die betroffene Länderangabe nicht erneut freizugeben, bis die zuständige Person den Umfang und die Zuordnung geprüft hat. Im Prüfeintrag stehen alter und neuer Wortlaut, die jeweils betroffenen Belege, Entscheidung, Datum und nächster Schritt. Halten Sie bei einer Ausnahme zusätzlich fest, für welche Position und welche Ausgabe sie gilt. Eine einmalig genehmigte, klar zugeordnete Lieferantenaussage in einer Antwort auf eine Käuferfrage sollte nicht stillschweigend zur Standardangabe im Katalog werden.

Prüfen Sie auch, welche Fassungen bereits außerhalb des Bestands kursieren. Ein geänderter Datensatz aktualisiert keine zuvor verschickte PDF-Liste oder ältere Datei beim Vertriebspartner. Wenn die Änderung für eine frühere sachliche Aussage relevant ist, ermitteln Sie die betroffenen Angebotsstände und übergeben Sie die Entscheidung über eine Berichtigung an die zuständige Person. Legen Sie neue Exporte mit einem nachvollziehbaren Stand ab. Sonst wissen Mitarbeitende beim nächsten Rückruf zwar, dass sich etwas geändert hat, aber nicht, welchen Wortlaut der Käufer gesehen hat.

## Umsetzung im Alltag: eine Kontrollprobe vor dem ersten Export

Wählen Sie für einen kurzen Probelauf vier Positionen: einen Stein ohne Herkunftsbeleg, einen mit einer reinen Lieferantenerklärung, einen mit zugeordneter Laboreinschätzung und den Fall O-051. Lassen Sie den Einkauf die Originalbelege zuordnen. Eine zweite Person prüft anhand der IDs, welche Aussagen überhaupt auf welchen Stein zutreffen. Der Vertrieb erzeugt anschließend die gewöhnliche Angebotsliste mit der tatsächlichen Vorlage. Die Probe ist erst bestanden, wenn im fertigen Dokument bei O-051 weder Sri Lanka noch Thailand als festgestellte Herkunft erscheinen und die übrigen drei Fälle unterscheidbar bleiben.

Der Test lohnt sich auch beim Datenabgleich zwischen Lager und Shop. Manchmal zieht ein Kanal den geprüften Käufertext, während ein zweiter ein älteres Länderfeld verwendet. Kontrollieren Sie deshalb nicht nur das erste Angebot, sondern auch die Liste, mit der Vertretungen arbeiten, und den nächsten turnusmäßigen Export. Stichproben sollten Quellbeleg, Lagerdatensatz und Kundenansicht zusammen betrachten. Wo ein Prüfschritt ausnahmsweise nicht möglich ist, kennzeichnen Sie die Ausgabe so, dass kein ungeprüfter Länderwert als sicher erscheint. Eine bewusst zurückgehaltene Angabe ist leichter nachzureichen als eine scheinbar gesicherte Herkunft wieder einzufangen.

Die öffentliche Übersicht zum [Edelsteinbestand in Carat Logic](/de/features/gem-inventory) beschreibt Herkunftsdaten, verknüpfte Zertifikate, Bestandsdatensätze, benutzerdefinierte Felder und Exporte. Das ist ein Ausgangspunkt, um die Ablage und Ausgabe anhand Ihrer eigenen Fälle zu besprechen. Daraus ergibt sich keine automatische Bewertung oder Verifizierung von Herkunftsaussagen. Nehmen Sie zur [Carat-Logic-Demo](/de/contact-us?tab=demo) eine anonymisierte Position mit mehreren Quellen mit. Lassen Sie sich zeigen, wie Ihre gewünschten Felder abgebildet werden und welche Angaben in der konkret vorgesehenen Exportvorlage beim Käufer landen.

## Käuferanfragen ohne missverständliche Zusagen beantworten

Fragt ein Juwelier nach einem Stein „mit Gutachten aus Sri Lanka“, klären Sie zuerst, was für seine Auswahl entscheidend ist. Benötigt er eine geografische Beurteilung zum Stein, reicht der vorliegende Bericht bei O-051 für die gewünschte Länderzuordnung nicht aus. Möchte er dagegen den Status der Unterlagen verstehen, nennen Sie die Art des vorhandenen Berichts und das nicht eindeutige Ergebnis. Verweisen Sie bei einer Erklärung des Lieferanten nicht einfach auf die angehängte Labor-PDF. Der Empfänger könnte sonst annehmen, dass die fragliche Behauptung in genau dieser Datei bestätigt wird.

Für wiederkehrende Anfragen eignet sich eine kurze, geprüfte Antwortvorlage mit Platz für Stein-ID, Berichtsquelle und konkreten Befund. Verwenden Sie diese Vorlage aber nicht als Genehmigung für jede dort einsetzbare Angabe. So kann der Vertrieb einem Interessenten transparent erklären, dass sein Bedarf mit dem vorhandenen Beleg nicht abgedeckt ist, und gegebenenfalls nach einer Position suchen, für die eine geeignete geografische Beurteilung vorliegt. Vermerkt der Vertrieb die bestätigte Käuferanforderung in der Anfrage, muss das Lager beim nächsten Kontakt nicht erneut aus E-Mail-Betreff oder Länderfilter erraten, welches Dokument tatsächlich benötigt wird.

## Häufige Fragen

### Ist die Erklärung des Lieferanten ein Herkunftsgutachten?

Nein. Sie dokumentiert die Aussage des Lieferanten. Erfassen Sie sie mit Quelle, Datum und Bezug zum Stein, ohne sie als unabhängiges Laborergebnis auszugeben.

### Bedeutet „aus Thailand versandt“, dass der Stein dort abgebaut wurde?

Nein. Die Angabe bezeichnet das Abgangsland der dokumentierten Sendung und sagt für sich genommen nichts über den Abbauort aus.

### Wie gebe ich einen nicht eindeutigen Laborbefund gegenüber Käufern an?

Verwenden Sie nach Prüfung einen neutralen Text, etwa „Geografische Herkunft nicht festgestellt“. Wenn Sie den Bericht erläutern, geben Sie seinen tatsächlichen Befund wieder und ergänzen Sie kein Herkunftsland als bestätigt.

### Ist ein nicht eindeutiger Herkunftsbefund ein Gegenbeweis zur Lieferantenaussage?

Nein. Das Ergebnis zeigt, dass das Labor im konkreten Fall zu keiner eindeutigen geografischen Zuordnung gekommen ist. Es belegt weder das genannte Land noch dessen Ausschluss.

### Enthält jeder Farbedelsteinbericht eine geografische Herkunftsbeurteilung?

Nein. Prüfen Sie zuerst den Berichtstyp, die beschriebenen Leistungen und die Eignung des Materials für die jeweilige Untersuchung. Ein reiner Identifikationsbericht darf nicht als Herkunftsbericht behandelt werden.

### Belegt eine Herkunftsbeurteilung eine bestimmte Mine oder ethische Beschaffung?

Nicht allein. Eine geografische Laborbeurteilung ist kein Ersatz für Unterlagen zur Mine, zur Lieferkette, zu Besitzübergängen, zur ethischen Beschaffung oder zum zollrechtlichen Ursprung.

### Darf ein Einzelgutachten für eine ganze Partie verwendet werden?

Nein. Ein Gutachten zu einem einzelnen Stein wird nur mit der belegten Position verknüpft. Auf andere Teile der Partie lässt sich die Aussage nicht übertragen, sofern diese nicht tatsächlich vom Beleg erfasst werden.

### Kann ich Herkunft aus der Farbe oder Behandlung eines Saphirs ableiten?

Nein. Farbe und Behandlung ersetzen weder eine tatsächliche Laborbeurteilung noch andere passende Herkunftsunterlagen. Speichern Sie sie, wenn belegt, in ihren eigenen Feldern.

### Was passiert, wenn später ein neuer Bericht eintrifft?

Halten Sie die vorherigen Unterlagen und den damaligen Freigabestand fest. Prüfen Sie Identität, Umfang und geänderte Aussage, bevor Sie einen neuen Wortlaut für künftige Ausgaben genehmigen.

### Prüft Carat Logic Herkunftsaussagen automatisch?

Die öffentliche Beschreibung der Bestandsfunktionen bestätigt keine automatische Prüfung der Herkunft. Lassen Sie in einer Demo zeigen, wie Ihr Team Belege, getrennte Felder und die Kundenansicht im Bestand abbilden kann.
