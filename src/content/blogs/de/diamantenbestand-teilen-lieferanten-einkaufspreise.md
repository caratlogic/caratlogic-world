## Zusammenfassung

Erstellen Sie die Käuferansicht aus ausdrücklich freigegebenen Feldern. Geben Sie keine Kopie der internen Lagerakte weiter, in der Sie vertrauliche Spalten nur ausblenden. Im fiktiven Fall PUB-057 darf Käufer A den losen Diamanten D-057 mit 1,08 ct, ausgewählten freigegebenen Angaben und einem Angebotspreis von 4.250 EUR sehen. Lieferantenname und Einkaufskosten bleiben intern. Käufer B erhält den Preis für Käufer A nicht automatisch. Prüfen Sie vor der Freigabe die tatsächlich sichtbare externe Ansicht, sämtliche zugehörigen Dateien und Downloadmöglichkeiten. Halten Sie fest, welcher Ausgabeumfang für welchen Empfänger genehmigt wurde und welche Kopien sich nach einer Korrektur nicht wieder zurückholen lassen.

## Von der Käuferfrage aus planen, nicht von der Lagerakte aus

Eine interne Diamantenposition kann mehr als ein Dutzend Angaben enthalten, die beim Einkauf oder zur Bewertung gebraucht werden. Beim Weitergeben an einen Käufer lautet die Frage nicht, welche Felder man noch schnell verbergen kann. Fragen Sie, welche wenigen Informationen der Empfänger braucht, um genau diesen Stein zu beurteilen und eine Bestellung oder Rückfrage zuzuordnen. Häufig genügen eine freigegebene Bestandsnummer, das Gewicht, ausgewählte Merkmale und ein für diesen Empfänger genehmigter Preis. Andere Angaben bleiben in der Beschaffung, im internen Bestand oder in der Finanzakte. Die Verteilung beginnt bei einer gezielt aufgebauten Käuferansicht und nicht bei einer weitgehend unveränderten Lagerdatei.

Ein praktischer Unterschied liegt zwischen dem Recht, eine Position zu sehen, und dem Recht, alle Informationen dazu einzusehen. Zwei Käufer können für denselben losen Diamanten freigegeben sein. Trotzdem kann nur einer einen individuell verhandelten Preis erhalten. Ebenso kann ein Käufer ausdrücklich ein bestimmtes Dokument benötigen, während die allgemeine Verkaufsansicht ohne dieses Dokument vollständig ist. Freigaben sollten daher Empfänger, Positionen, Datenfelder und gegebenenfalls Anhänge umfassen. Wenn später eine weitere Person in die Anfrage einsteigt, prüfen Sie erneut den genehmigten Umfang. Übernehmen Sie nicht einfach die Einstellungen des zuerst angelegten Empfängers.

Als Orientierung beschreibt [NIST den Grundsatz der geringsten Rechte](https://csrc.nist.gov/glossary/term/least_privilege): Ein Zugriff soll nicht weiter reichen als für die Aufgabe nötig. Auf den Diamantenbestand übertragen heißt das, die erlaubten Informationen für den jeweiligen Käufer bewusst zu begrenzen und diesen Umfang tatsächlich zu testen. Der Grundsatz ersetzt keine rechtliche oder technische Prüfung. Er macht aber eine praktische Entscheidung leichter: Wenn ein Feld in der Käuferansicht keinen klaren Zweck erfüllt, sollte seine Freigabe nicht die Voreinstellung sein. Besonders gilt das für Einkaufskosten, Lieferantenbezüge und Preise anderer Kunden.

## Fall PUB-057: Was Käufer A sehen darf

D-057 ist in diesem fiktiven Vorgang ein loser Diamant mit 1,08 ct. Für Käufer A wird ein Angebot von 4.250 EUR freigegeben. Die vorgesehene externe Ansicht enthält die Referenz D-057, das Gewicht, ausgewählte genehmigte Merkmale und den für A bestimmten Preis. In der internen Bestandsakte stehen zusätzlich der fiktive Lieferant „Vendor S“ und Einkaufskosten von 3.350 EUR. Weder der Lieferant noch die Einkaufskosten werden in das Käuferangebot übernommen. Diese Angaben dienen hier nur zur Erläuterung der internen Seite des Beispiels. Sie gehören ausdrücklich nicht in die tatsächliche Beispielausgabe für den Kunden.

| **Freigegebene Ansicht für Käufer A** | **Erwarteter Inhalt** |
|---|---|
| Bestandsnummer | D-057 |
| Gewicht | 1,08 ct |
| Beschreibung | Ausgewählte genehmigte Angaben |
| Individueller Angebotspreis | 4.250 EUR |

Käufer B kann ebenfalls für die Betrachtung von D-057 berechtigt sein. Daraus ergibt sich nicht der Preis von Käufer A. Zeigen Sie für B nur den eigenen freigegebenen Preis, wenn ein solcher vorliegt. Falls der freigegebene Ausschnitt keine Preisangabe vorsieht, verwenden Sie einen entsprechend geprüften Hinweis oder lassen das Feld weg. Weder B noch A sollen Lieferant oder Einkaufskosten sehen. Die Frage lautet also nicht nur, ob die Käuferansicht in beiden Fällen gut aussieht. Sie lautet, ob jeder nur die Werte erhält, die tatsächlich für ihn vorgesehen sind.

Vergeben Sie für diese Freigabe eine nachvollziehbare Ausgabereferenz. Intern hält sie zusammen, welcher Datensatz, welcher Empfänger, welcher Feldumfang und welche Fassung gemeint sind. Fordert der Käufer später einen Nachweis zur damaligen Preisangabe, kann der Vertrieb den richtigen Stand finden, ohne auf alte Dateinamen oder Erinnerungen angewiesen zu sein. Die Referenz muss keinen vertraulichen Einkaufscode enthalten. Prüfen Sie, ob sie für die interne Zuordnung ausreicht und ob ein eventuell sichtbarer Teil für den Empfänger verständlich bleibt.

## Was in die genehmigte Käuferansicht gehört

Definieren Sie zu Beginn ein knappes Feldschema für die Käuferausgabe. Für D-057 bedeutet das, die freigegebene Referenz und das Gewicht als eigene sichtbare Werte aufzunehmen. Genehmigte Merkmale kommen nur hinzu, wenn sie der Käufer für den konkreten Zweck braucht und sie sich aus den vorhandenen Unterlagen belegen lassen. Der Angebotspreis bekommt einen eigenen, empfängerbezogenen Wert mit der passenden Währung. Ein interner Einstandspreis ist auch dann kein Ersatz für ein leeres Angebotsfeld, wenn beide Daten im Ausgangssystem dieselbe Währung und ein ähnliches Zahlenformat verwenden.

Erfassen Sie sensible Angaben möglichst nicht in derselben freigegebenen Datei. Wenn eine vertrauliche Spalte lediglich aus der Ansicht verschwindet, kann der Wert weiterhin in einer Tabellenmappe oder in der mitgelieferten Datei enthalten sein. Verlassen Sie sich ebenso wenig auf die sichtbare Gestaltung im Browser. Entscheidend ist, dass der Kundenausgabe nur die freigegebenen Werte bereitgestellt werden. Das ist einfacher zu prüfen und leichter auf weitere Vorlagen zu übertragen als eine lange Ausnahmeliste, in der für jeden neuen internen Wert ein eigener Ausschluss vergessen werden kann.

Prüfen Sie auch Angaben, die intern unverfänglich wirken, in Kombination aber mehr über den Einkauf verraten als beabsichtigt. Ein frei formulierter Satz zur Warenannahme kann einen Namen enthalten, obwohl das Lieferantenfeld fehlt. Eine Beschreibungszeile kann eine interne Abkürzung für den Einkauf statt einer verständlichen Steineigenschaft verwenden. Wenn Sie unsicher sind, ob ein Merkmal in die Käuferansicht gehört, lassen Sie es gezielt prüfen. Weder die Bezeichnung eines Felds noch sein Platz im Formular beantwortet die Freigabefrage von allein.

## Listen und Anhänge sind mehr als ihre erste sichtbare Seite

Bei einer Excel-Datei kann die erste Seite eine übersichtliche Auswahl zeigen und die Arbeitsmappe dennoch weitere Inhalte enthalten. Erstellen Sie die externe Liste aus den genehmigten Feldern und öffnen Sie anschließend genau die Datei, die an den Käufer gehen soll. Prüfen Sie die enthaltenen Blätter und die verwendeten Formeln, Kommentare und Verknüpfungen, soweit sie in der Vorlage vorkommen. Eine ausgeblendete Spalte, ein umgefärbter Text oder ein Filter ist kein Ersatz für eine getrennt erzeugte Datei. Der Käufer sollte die erlaubten Daten erhalten, nicht eine interne Mappe, die nur anders dargestellt wird.

Achten Sie auch auf Dokumenteigenschaften, Vorschauen und Namen von Dateien. Eine genehmigte Position kann im sichtbaren Bericht korrekt aussehen, während ein Anhang im Namen einen internen Lieferantenbezug enthält. Ein Foto kann beim Vorsortieren eine interne Referenzmarke, ein Lieferantenetikett oder eine andere für die Käuferansicht nicht vorgesehene Information zeigen. Prüfen Sie die wirklich versandte Fassung und dazugehörige Vorschaubilder. Wenn Sie eine separate genehmigte Käuferfassung erstellen, behalten Sie das unveränderte Original intern und ändern Sie keine Befunde eines Labors. Ist ein Bericht nur vollständig teilbar und enthält er Angaben, die nicht weitergegeben werden dürfen, muss vor der Freigabe geklärt werden, ob er überhaupt mitgeschickt werden kann.

Bei mehreren Anhängen lohnt es sich, die Freigabe als vollständige Zusammenstellung zu sehen. Ein geprüfter Hauptanhang macht einen ungeprüften Zusatz nicht harmlos. Prüfen Sie deshalb den tatsächlichen Sendestand mit der Liste aller vorgesehenen Dateien. Wenn eine Datei ersetzt wird, sollte die alte Fassung nicht zugleich im Ordner für Käufer sichtbar bleiben. Stimmen Empfänger, Betreff und Dateifassung miteinander überein? Bei einer unklaren Zuordnung hilft eine unabhängige Kontrolle durch eine zweite Person mehr als ein flüchtiger Blick auf die zuerst erzeugte Vorschau.

## Links und Downloads aus Käufersicht kontrollieren

Melden Sie sich für die Kontrolle mit einem genehmigten Testkonto an, das die für den Käufer vorgesehene Rolle hat. Eine administrative Ansicht ist dafür ungeeignet. Mit ihr sehen Sie mehr als der Empfänger oder treffen auf andere Einstellungen. Prüfen Sie die Hauptansicht, die Detailseite von D-057 und den Download, sofern er für diesen Ablauf angeboten wird. Enthält die Listenvorschau den richtigen Preis für A? Ist die Detailansicht auf denselben Empfänger abgestimmt? Ist in den vorgesehenen exportierten Feldern ebenfalls ausschließlich der genehmigte Umfang enthalten? Diese Prüfungen betreffen legitime Käuferansichten, nicht den Zugriff auf fremde Daten.

Machen Sie dieselbe Probe mit einem vorbereiteten Testkonto für B. Beobachten Sie, ob B eine eigene genehmigte Ansicht erhält und dass der Preis von A nicht einfach übernommen wird. Wenn B für D-057 gar nicht freigegeben ist, sollte er die Position nicht allein dadurch erhalten, dass er eine für A vorgesehene Weitergabe zugesandt bekommt. Prüfen Sie dazu den intendierten Umgang mit weitergegebenen Links, offenen und passwortgeschützten Varianten sowie eventuellen Downloads. Aussagen über Schutz, Weitergabemöglichkeiten oder Ablauf sollten sich auf die geprüfte Konfiguration beziehen, nicht auf den bloßen Namen der Funktion.

Ein Passwort beantwortet die Frage nach dem Datenumfang nicht. Es kann den Einstieg in eine eingerichtete Ansicht begrenzen, doch die zur Ansicht freigegebenen Werte müssen weiterhin stimmen. Auch wenn Sie einen Link später deaktivieren können, kann eine zuvor gespeicherte Datei fortbestehen. Versprechen Sie daher nicht, dass ein Empfänger nichts herunterladen, drucken oder weitergeben kann, solange Sie das tatsächliche Verhalten und dessen Grenzen nicht geprüft haben. Ein vom Zugang unabhängiger Download ist grundsätzlich anders zu behandeln als eine Ansicht, die erst beim Öffnen genehmigt werden muss.

## Eine Freigabe so dokumentieren, dass sie sich später prüfen lässt

Halten Sie im internen Verlauf fest, welcher Empfänger welche Ausgabe erhalten sollte, wann diese geprüft wurde und welche Anhänge oder Felder enthalten waren. Eine schlichte Ausgabereferenz reicht oft als verbindendes Element. Führen Sie zudem auf, wer die Veröffentlichung für den Käufer bestätigt hat. Für die Kontrolle ist die geprüfte Fassung relevanter als eine spätere, ähnlich benannte Datei. Falls individuelle Preise oder Auswahlen gelten, sollten sie im internen Verlauf nicht mit dem Stand eines anderen Käufers zusammenfallen.

Eine praktische Abnahmeprobe ist der Vergleich zwischen genehmigter Feldliste und tatsächlicher Ausgabe. Verwenden Sie für D-057 zunächst die erwartete Außenansicht von Käufer A und öffnen Sie dann den erzeugten Link beziehungsweise die Datei. Markieren Sie jedes tatsächlich sichtbare Feld gegen die Liste. Kontrollieren Sie die Anhänge gesondert und wechseln Sie anschließend zu Käufer B. Halten Sie Abweichungen mit der Referenz fest. Eine Liste, in der jemand nachträglich nur einen Haken bei „geprüft“ setzt, hilft weniger als ein kurzer Vermerk, dass Ansicht, Detail und Download mit den korrekten Testrollen verglichen wurden.

Wer eine Käuferansicht regelmäßig erzeugt, sollte nach Vorlagenänderungen eine erneute Probe einplanen. Neue interne Spalten, ein zusätzliches Dokumentenfeld oder eine geänderte Bildvorlage können andernfalls unbemerkt in die Freigabe einfließen. Das gilt auch dann, wenn die frühere Vorlage einwandfrei war. Eine Änderung gilt im Vertrieb erst dann als geprüft, wenn an einer tatsächlichen Beispielposition sichtbar ist, welche Werte die Empfänger erhalten. Entscheiden Sie vorher, wer die Ausgabe bei einem ungeklärten Feld anhält. So muss die Person am Verkaufstisch das Problem nicht unter Zeitdruck durch einen ungeprüften Export umgehen.

## Was bei einer fehlerhaften Freigabe zu tun ist

Wenn eine nicht genehmigte Angabe in einer Käuferausgabe auffällt, stoppen Sie nach dem internen Verfahren weitere Freigaben der betreffenden Fassung. Identifizieren Sie Version und betroffene Empfänger. Prüfen Sie, welche von Ihnen kontrollierten Ansichten geändert oder deaktiviert werden können. Erstellen Sie eine neue, getrennte Ausgabe, die nur das genehmigte Schema enthält, und wiederholen Sie die Empfängerprobe. Die erforderliche Kommunikation entscheidet die verantwortliche Stelle. Entscheidend ist, dass niemand aus der korrigierten Anzeige ableitet, sämtliche Kopien seien ebenfalls geändert oder ausgelöscht worden.

Bei einer per Datei verbreiteten Version lassen sich bereits gespeicherte Kopien nicht technisch aus einem fremden Postfach oder Dateispeicher zurückrufen. Auch die Korrektur einer Portalansicht ändert daran nichts. Bewahren Sie intern den Verlauf der Korrektur und die tatsächlich ausgeführten Schritte auf. Notieren Sie getrennt, was gesichert bekannt ist und wozu Sie keinen Einblick haben. Eine pauschale Aussage, die vertrauliche Information sei vollständig entfernt, ist ohne Kenntnis verteilter Kopien nicht haltbar. Eine neue verifizierte Fassung mit klarer Bezugnahme kann trotzdem verhindern, dass der falsche Stand intern weiterhin als verwendbares Angebot behandelt wird.

## Was sich mit Carat Logic prüfen lässt

Die [Carat-Logic-Seite zur Bestandsfreigabe](/de/inventory) beschreibt Bestandslinks mit eigenem Markenauftritt und die Trennung von internen Kosten und Lieferantendaten. Die [Übersicht zum Edelsteinbestand](/de/features/gem-inventory) nennt offene und passwortgeschützte Links für Kunden. Diese Beschreibungen sind ein geeigneter Ausgangspunkt für eine Prüfung, nicht der Nachweis, dass jede denkbare Freigabe, jeder Download und jede gewünschte Protokollierung bereits automatisch wie erwartet funktioniert. Bringen Sie deshalb eine anonymisierte Testposition und zwei unterschiedliche Käuferrollen zur [Carat-Logic-Demo](/de/contact-us?tab=demo) mit.

Zeigen Sie im Termin zuerst die beabsichtigte Käuferausgabe und nicht die gesamte interne Lagerakte. Lassen Sie die genehmigten Werte in Ansicht und Download prüfen. Testen Sie einen weiteren Empfänger mit anderer Preisfreigabe sowie den vorgesehenen Umgang mit einer weitergegebenen Verknüpfung. Prüfbar ist zum Beispiel, ob ein für A genehmigter Preis tatsächlich nur bei A erscheint und ob der Anhang genau die bewilligten Angaben enthält. Wenn das Team zur Absicherung einen internen Freigabevermerk anlegen muss, klären Sie, welche Arbeit die Software tatsächlich übernimmt und welcher Teil bewusst bei der zuständigen Person bleibt.

Bei einem Sammelangebot gilt dieselbe Prüfung für jede Position. Verwenden Sie zur Abnahme neben D-057 auch einen Stein mit vielen internen Zusatzdaten und einen ohne individuell genehmigten Preis. So erkennen Sie, ob die Vorlage fehlende Käuferwerte korrekt behandelt.

## Häufige Fragen

### Welche Angaben darf Käufer A zu D-057 sehen?

Die genehmigte Referenz D-057, das Gewicht von 1,08 ct, ausgewählte freigegebene Merkmale und den für ihn bestimmten Preis von 4.250 EUR.

### Darf Käufer B automatisch denselben Preis sehen?

Nein. Die Freigabe eines Steins und die Freigabe eines individuellen Preises sind getrennte Entscheidungen. B sieht nur die für ihn genehmigten Werte.

### Reicht es, vertrauliche Spalten auszublenden?

Nein. Bauen Sie die externe Datei aus genehmigten Feldern auf. Ausgeblendete Spalten entfernen die enthaltenen Daten nicht aus der Arbeitsmappe.

### Welche Stellen werden bei einer Käuferprobe geprüft?

Die vorgesehene Liste, Details, freigegebene Fotos und Anhänge sowie angebotene Downloads. Prüfen Sie genau die Fassung, die der Empfänger erhält.

### Was mache ich mit einem sensiblen Vermerk im Dateinamen?

Verwenden Sie eine getrennte genehmigte Käuferfassung mit neutralem Namen. Bewahren Sie die Originale auf und überprüfen Sie auch die sichtbaren Dateiinhalte.

### Darf ich Laborbefunde für die Käuferansicht umschreiben?

Nein. Teilen Sie Berichtsinformationen unverändert und nur im autorisierten Umfang. Klären Sie unabhängig davon, ob das Dokument überhaupt weitergegeben werden darf.

### Macht ein Passwort jede Käuferansicht ausreichend sicher?

Nein. Es kann den Zugriff auf eine Ansicht begrenzen, ersetzt aber weder die Kontrolle der enthaltenen Werte noch eine Probe der vorgesehenen Weitergabe und Downloads.

### Was kann nach einer fehlerhaften Freigabe zurückgerufen werden?

Kontrollierte Ansichten können je nach geprüftem Verfahren geändert oder deaktiviert werden. Bereits gespeicherte Empfängerkopien werden dadurch nicht gelöscht.

### Was gehört in einen internen Freigabevermerk?

Empfänger, Ausgabereferenz, Fassung, Datum sowie geprüfter Feld- und Anhangsumfang. Ergänzen Sie die zuständige Person und dokumentieren Sie spätere Korrekturen getrennt.

### Was soll die Software-Demo zeigen?

Zwei Käuferrollen, freigegebene Werte in Ansichten und Downloads sowie den vorgesehenen Umgang mit einem weitergegebenen Link. Prüfen Sie die genutzte Konfiguration.
