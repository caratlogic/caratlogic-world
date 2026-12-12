## Zusammenfassung

Geben Sie jeder Person nur die Bestandsdaten und Funktionen, die sie für ihre Aufgabe braucht. Der Vertrieb benötigt oft Verfügbarkeit, Steindaten und eine freigegebene Kundenliste, aber keine Einstandskosten oder Lieferantenkonditionen. Das Tresorteam darf Bestandsbewegungen erfassen; eine andere Person bestätigt den tatsächlichen Empfang. Korrekturen und Ausbuchungen mit wesentlichen Auswirkungen sollten unabhängig geprüft und freigegeben werden. Die Finanzabteilung braucht Kostenbelege zur Abstimmung, und die Administration verwaltet Benutzerkonten. Ob die eingesetzte Software all diese Grenzen technisch durchsetzt, müssen Sie mit genehmigten Testkonten und Mustersteinen prüfen. Eine ausgeblendete Spalte allein ist kein Nachweis dafür, dass ihr Inhalt in keinem Export erscheint.

## Erst den Arbeitsablauf beschreiben, dann die Rollen vergeben

Eine Lagerrolle namens „Vertrieb“ sagt noch nicht, was ihr Inhaber tun darf. Vielleicht soll er einem Käufer sagen können, ob ein Diamant verfügbar ist. Das berechtigt ihn nicht automatisch, die Lagerzuordnung zu ändern, einen Bestand abzuschreiben oder die vollständige interne Liste zu versenden. Umgekehrt darf eine Rolle nicht so eng sein, dass Verkäufer aus Bequemlichkeit um das Konto eines Kollegen bitten müssen. Definieren Sie für jede Aufgabe, welche Informationen sie benötigt, an welchen Standorten sie erledigt wird und wer eine Änderung bestätigen soll.

Unterscheiden Sie zunächst die Handlungen **lesen, bearbeiten, umlagern, freigeben, exportieren und Rechte vergeben**. Auch innerhalb dieser Kategorien lohnt sich eine Unterscheidung. Die Spezifikation eines Steins lesen zu dürfen bedeutet nicht, auch den zugehörigen Einkaufspreis sehen zu dürfen. Eine Bewegung vorzubereiten ist nicht dasselbe wie sie abzuschließen. Ein Export für Käufer hat einen anderen Zweck als der allgemeine Bestandsabzug für die Finanzabteilung. Und wer neue Konten einrichtet, braucht nicht schon deshalb die kaufmännische Befugnis, erfasste Verluste freizugeben.

Halten Sie bei jeder Handlung den Geltungsbereich fest. Kann ein Benutzer alle Steinpositionen sehen oder nur die des eigenen Standorts? Darf er Lagerorte ändern oder lediglich eine Bewegung zur Prüfung vorschlagen? Benötigt er historische Einkaufsbelege, aktuelle Marktinformationen, Kundenpreise oder nur eine gerundete Verfügbarkeitsangabe? Beantworten Sie diese Fragen von der Tätigkeit ausgehend. Die Oberfläche eines Produkts liefert Anhaltspunkte, sollte aber nicht stillschweigend festlegen, wer für welchen Vorgang verantwortlich ist.

Die [NIST-Definition des Prinzips der geringsten Rechte](https://csrc.nist.gov/glossary/term/least_privilege) beschreibt den allgemeinen Grundsatz, Rechte auf das für die Aufgabe erforderliche Maß zu begrenzen. Der [NIST-Katalog SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) behandelt außerdem die Trennung von Aufgaben und die Begrenzung von Berechtigungen als Kontrollprinzipien. Das sind Orientierungspunkte für diese Rollenmatrix, keine Aussage über eine Zertifizierung, rechtliche Pflichten oder die Freigabe Ihres konkreten Lagerprozesses.

## Eine Rollenmatrix für den Alltag anlegen

Beginnen Sie mit den bestehenden Aufgaben und einem Blatt, das sowohl Datenzugriffe als auch Freigaben zeigt. Vermerken Sie pro Zeile, was die Rolle tun darf, worauf sie keinen Zugriff braucht und wer Änderungen genehmigt. Die Matrix ist eine Sollbeschreibung. Konfigurieren und prüfen Sie danach, welche Grenzen Ihre Systeme tatsächlich abbilden. Behalten Sie außerdem eine verantwortliche Person pro Rolle bei, die auf Rückfragen zur vorgesehenen Aufgabe antworten kann.

| **Rolle** | **Vorgesehene Aufgaben** | **Typische Grenze** |
|---|---|---|
| Vertrieb | Verfügbarkeit und Spezifikationen lesen, freigegebene Kundenliste ausgeben | Kein Einstand, keine Lieferantenkonditionen, keine Bestandskorrektur |
| Tresorteam am Abgangsort | Bewegung für den zugewiesenen Standort anlegen und Versandstatus gemäß Prozess erfassen | Keine eigene wertverändernde Korrektur oder Ausbuchung freigeben |
| Empfang am Zielort | Eingetroffenen Stein physisch prüfen und Empfang bestätigen | Keine Bestätigung ohne tatsächlichen Empfang |
| Genehmigende Leitung | Abweichungen, Korrekturen und Ausbuchungen anhand der Belege prüfen | Eigene Erfassung nicht selbst genehmigen, soweit organisatorisch möglich |
| Finanzabteilung | Kosten und Lieferantenbelege zur Abstimmung lesen | Lesezugriff begründet keine Vollmacht zur Lagerbewegung |
| Administration | Benutzerkonten anlegen, Rechte ändern und entziehen | Standardmäßig keine eigenen kaufmännischen Freigaben |

Eine Person kann in einem kleinen Betrieb mehrere Aufgaben erfüllen. Entscheidend ist dann, welche Kombinationen den vorgesehenen Kontrollschritt aufheben. Ein Mitarbeiter kann zum Beispiel Ware am Morgen prüfen und nachmittags eine Liste für Käufer erstellen. Das rechtfertigt nicht, dass er eine ungeklärte Differenz allein ausbuchen kann. Ordnen Sie persönliche Konten den erforderlichen Rollen zu. Falls ein technisches System mehrere Rollen zusammenführt, prüfen Sie die tatsächlich wirksamen Rechte der Kombination, nicht nur jede Rolle für sich.

Überlegen Sie auch, ob die Finanzabteilung einen ganzen Lagerbestand oder nur einen begrenzten Abstimmungsbestand braucht. Für manche Aufgaben genügt ein freigegebener Bericht zu einer Kostenperiode. Andere erfordern den Einblick in einzelne Belege. Vermerken Sie im Sollbild, ob der Zugriff ständig, standortbezogen oder nur während einer Prüfung erforderlich ist. Auf dieser Grundlage können Sie später entscheiden, ob ein fester Zugriff oder eine befristete, genehmigte Freigabe passender ist.

## Beispiel ACL-049: D-049 zwischen zwei Standorten

Im fiktiven Beispiel ACL-049 gibt es einen losen Diamanten mit der ID **D-049**. Er liegt zunächst in Standort A. Die Verkaufsabteilung sieht seine Spezifikation und kann prüfen, ob er für ein Angebot verfügbar ist. Ihre freigegebene Liste für Käufer zeigt die nötigen Produktinformationen. Einstandskosten und Lieferantenkonditionen erscheinen dort nicht. Die beiden Aussagen sind getrennt zu prüfen: was der Mitarbeiter intern sehen kann und was am Ende in der tatsächlich erzeugten Datei steht.

Das zuständige Tresorteam legt eine Umlagerung von A nach B an. Der Versand ist erfasst, aber die Zielstelle hat den Stein noch nicht bestätigt. Bis dahin bleibt der Vorgang offen. Ein vermerkter Versand ist kein Nachweis für einen vollendeten Empfang. Die für Standort B zuständige Person prüft den eingetroffenen Stein anhand der freigegebenen Identifikation und erfasst den physischen Empfang. Erkennt sie eine Abweichung, dokumentiert sie diese zur Prüfung, statt den Datensatz passend zu machen. Der Status soll den Sachverhalt ausdrücken, nicht nur eine Zeile aus der offenen Liste entfernen.

Angenommen, der Stein taucht bei der erwarteten Übergabe nicht auf. Das Tresorteam hält den Vorgang fest, darf aber keine von ihm selbst veranlasste Ausbuchung oder Bestandskorrektur genehmigen. Eine dazu befugte Leitung überprüft Bewegungsdaten, Empfangsstatus und Belege unabhängig. Die Entscheidung kann ergeben, dass noch keine Korrektur gerechtfertigt ist. Die Finanzabteilung kann parallel auf Kosten und Lieferantenbelege zugreifen, damit sie eine etwaige Differenz nachvollzieht; der Auslöser für die Entscheidung bleibt der geprüfte Sachverhalt. Die Administration richtet bei Bedarf Zugänge ein oder entzieht sie. In dieser Rolle genehmigt sie nicht automatisch die kommerzielle Ausbuchung.

Der Ablauf trennt fünf Fragen: Wer darf wissen, dass es D-049 gibt? Wer darf seine Bewegung beginnen? Wer darf den physischen Empfang bestätigen? Wer entscheidet über eine notwendige Korrektur? Wer braucht die sensible Kostenbasis, um das Ergebnis abzustimmen? Wenn eine Rolle im Test alle fünf Aufgaben ausführen kann, obwohl die Matrix sie trennt, ist die beabsichtigte Kontrolle noch nicht durchgesetzt. Das Beispiel dient zur Abnahme einer eigenen Rollenverteilung und beschreibt keine Standardkonfiguration von Carat Logic.

## Kundenlisten und interne Ausgaben getrennt prüfen

Ein Vertriebsexport kann eine Vielzahl anderer Daten enthalten als die Bildschirmansicht. Behandeln Sie den Export als eigenes Recht und vergeben Sie es bewusst. Prüfen Sie etwa, ob die Datei neben Artikel-ID, Beschreibung und freigegebener Verfügbarkeit unbeabsichtigt interne Kosten, Lieferantenmerkmale oder Informationen zu einem anderen Standort enthält. Eine Kundenansicht ist kein ausreichender Nachweis, wenn die tatsächlich verschickte Datei aus einer allgemeinen Auswertung stammt. Prüfen Sie das erzeugte Dokument selbst in einer genehmigten Testumgebung mit neutralen Musterwerten.

Notieren Sie für jede freigegebene Vorlage, welche Felder enthalten sein sollen und wer die Vorlage ändern darf. Wenn mehrere Dateien an unterschiedliche Empfänger gehen, geben Sie ihnen unterscheidbare Namen. Eine eng gefasste Vorlage für Käufer und ein interner Kostenbericht dürfen nicht miteinander verwechselt werden. Achten Sie außerdem darauf, dass eine Rolle beim Wechsel in eine andere freigegebene Ansicht nicht plötzlich mehr Daten sieht als vorgesehen. Die Prüfung erfolgt mit normalen, genehmigten Arbeitsschritten in der Testumgebung; verwenden Sie dabei keine echten Kunden- und Lieferantendaten.

Führen Sie diesen Test erneut durch, wenn Spalten einer Vorlage geändert werden oder ein neuer Exportweg hinzukommt. Ein einmal freigegebener Dateiname sagt nichts über die aktuelle Version der Ausgabe. Halten Sie deshalb den Stand der Vorlage und das Ergebnis der Prüfung zusammen fest. Im Fall ACL-049 wären eine geprüfte Käuferliste ohne Kosten und eine interne Finanzansicht mit Kosten zwei getrennte Belege dafür, dass die Rollen jeweils die vorgesehenen Informationen erhalten.

## Den Sollzustand mit konkreten Prüfungen belegen

Legen Sie für die Abnahme autorisierte persönliche Testkonten an. Verwenden Sie harmlose Musterpositionen wie D-049 und dokumentieren Sie, welche Aktion oder Ausgabe bei welcher Rolle erlaubt sein soll. Prüfen Sie zuerst den erlaubten Weg. Kann der Vertrieb die nötigen Spezifikationen abrufen und die vorgesehene Liste erstellen? Kann der Empfang die Bewegung registrieren, sobald die Testware im Musterablauf angekommen ist? Eine Kontrolle, die auch den berechtigten Weg blockiert, sollte vor der Einführung korrigiert werden.

Prüfen Sie danach, wo die Funktion im Rahmen des normalen Testablaufs nicht zur Verfügung stehen soll. Kann die Vertriebsrolle keine finanzielle Bestandskorrektur genehmigen? Bleibt der Testtransfer offen, wenn die zweite Bestätigung fehlt? Kann das zugewiesene Tresorteam die vorgesehenen Positionen am eigenen Standort bearbeiten, ohne in der getesteten Oberfläche unnötige Zugriffe auf fremde Bereiche zu bekommen? Beschränken Sie die Prüfung auf ausdrücklich freigegebene Konten, Testdaten und normale Funktionen. Ein unerwartetes Ergebnis wird als Abweichung dokumentiert und an die zuständige Stelle gegeben.

Nicht jede erwartete Grenze ist in jedem System technisch einstellbar. Falls etwa eine Funktion nicht nach Standort oder einzelner Aktion getrennt werden kann, sollten Sie die Einschränkung nicht als umgesetzt behandeln. Begrenzen Sie den betreffenden Zugriff so weit wie möglich und beurteilen Sie, ob das restliche Risiko mit einem dokumentierten Freigabeprozess und unabhängiger Kontrolle tragbar ist. Alternativ ändern Sie den Ablauf oder wählen eine passendere Konfiguration. Die Entscheidung braucht einen Verantwortlichen, einen Prüfzeitpunkt und eine nachvollziehbare Begründung, nicht nur den Vermerk „Rollen eingerichtet“.

Führen Sie die Prüfung nach Änderungen am Personal weiter. Beim Eintritt erhält ein Mitarbeiter die freigegebenen Rechte für seine Tätigkeit. Beim Wechsel in eine andere Aufgabe prüfen Sie, welche alten Rechte entfallen müssen, bevor neue hinzukommen. Beim Austritt entziehen Sie die Zugänge nach dem internen Verfahren und berücksichtigen Sie auch temporäre Zuweisungen. Befristete Notfallrechte brauchen einen benannten Anlass, ein Ende und eine nachträgliche Kontrolle. Überprüfen Sie nach Ablauf, dass die Rechte tatsächlich wieder der regulären Rolle entsprechen.

## Wenn das Team zu klein für getrennte Vollzeitrollen ist

Nicht jeder Diamantenhändler hat für jede Zeile in der Matrix eine andere Person. Ein kleiner Betrieb kann eine zweite Prüfung einer dazu berechtigten Inhaberin oder einem dazu berechtigten Inhaber zuweisen. Legen Sie fest, welche Änderungen vorab eine Freigabe benötigen und welche durch eine nachvollziehbare nachgelagerte Prüfung kontrolliert werden dürfen. Speichern Sie Anlass, Nachweis, Prüfdatum und Verantwortliche. Falls eine unabhängige Freigabe für einen wesentlichen Vorgang verlangt wird, aber niemand verfügbar ist, bleibt der Vorgang bis zur Eskalation oder einer genehmigten Ausnahme offen.

Geteilte Kennungen sind dafür keine gute Lösung, denn sie verdecken, wer eine Handlung ausgeführt hat. Lassen Sie stattdessen jede Person mit ihrem eigenen Konto arbeiten. Auch wenn die Administration eine Ausnahme einrichtet, sollte die Genehmigung aus der dafür vorgesehenen Geschäftsfunktion kommen. Legen Sie eine regelmäßige Stichprobe fest, die Ausbuchungen, besondere Transfers und Änderungen von Rechten betrachtet. In einem kleinen Betrieb hilft diese Routine, versehentlich dauerhafte Ausnahmeberechtigungen zu erkennen, bevor sie zur Gewohnheit werden.

## Was Sie in einer Carat Logic Demo prüfen sollten

Die öffentliche Beschreibung der [Diamanten-Bestandsverwaltung in Carat Logic](/de/features/diamond-inventory) nennt rollenbezogene Beschränkungen für sensible Angaben wie Kosten und Lieferantendetails, auswählbare Exportspalten sowie standortbezogene Bestandsabläufe mit Versand und Empfang. Daraus folgt nicht, dass jede Kombination in Ihrer Rollenmatrix bis auf einzelne Handlungen oder Standorte durchgesetzt wird. Die Seite bestätigt für sich auch keinen erzwungenen Prozess mit zwei unabhängigen Rollen, keine bestimmte Anmeldetechnik und kein lückenloses Prüfprotokoll. Trennen Sie in Ihrer Entscheidung zwischen veröffentlichten Funktionen und noch zu bestätigenden Anforderungen.

Bringen Sie zu einer [Carat Logic Demo](/de/contact-us?tab=demo) die Rollenmatrix und eine anonymisierte Version von ACL-049 mit. Lassen Sie sich zeigen, welche Informationen die jeweilige Rolle lesen und exportieren darf, welchen Status ein Versand ohne Zielbestätigung erhält und wie die verantwortliche Person eine Abweichung prüft. Fragen Sie nach dem Umgang mit persönlichen Konten, Rollenwechsel und zeitlich begrenzten Zuweisungen. Bestehen Sie besonders bei den für Sie wichtigen Grenzen auf einer Prüfung mit Ihrem geplanten Ablauf. Speichern Sie das Testprotokoll unabhängig von der Präsentation, damit bei einer späteren Änderung nachvollziehbar bleibt, was tatsächlich bestätigt wurde.

## Die Prüfergebnisse für spätere Änderungen festhalten

Ergänzen Sie die Rollenmatrix um ein knappes Änderungsprotokoll. Darin stehen der geprüfte Umfang, das Datum, die betroffene Rolle und eine verantwortliche Person. Notieren Sie auch, ob eine erwartete Grenze durch die Software erzwungen oder durch einen organisatorischen Schritt abgesichert wird. Das macht einen Unterschied, wenn sich der Arbeitsablauf ändert. Eine zusätzliche Exportvorlage kann zum Beispiel eine erneute Prüfung der Ausgabe verlangen, während eine neue Schicht am Zielort vor allem die Zuordnung für die Empfangsbestätigung betrifft.

Wie vollständig die Dokumentation sein muss, hängt vom jeweiligen Vorgang ab. Für einen unveränderten Lesezugriff genügt oft eine kurze Bestätigung der Zuständigkeit. Für die Freigabe einer Bestandskorrektur möchten Sie später nachvollziehen können, welche Musterprüfung vorlag, welche Kriterien erfüllt sein mussten und wer Abweichungen bearbeitet. Bewahren Sie keine vertraulichen Rohdaten in der Testdokumentation auf, wenn neutrale Feldnamen und Belegreferenzen für den Nachweis ausreichen. Ein gutes Protokoll beantwortet Fragen zur Rolle, ohne dadurch eine weitere breit zugängliche Kopie der Bestandsliste zu schaffen.

## Häufige Fragen

### Welche Bestandsdaten sollte der Vertrieb sehen?

In vielen Fällen genügen Spezifikationen und Verfügbarkeit plus eine freigegebene Ausgabe für Käufer. Einstandskosten und Lieferantenkonditionen sollten nur dort zugänglich sein, wo die Aufgabe sie tatsächlich verlangt.

### Darf das Tresorteam eine Umlagerung anlegen?

Ja, wenn es diese Aufgabe hat und der Geltungsbereich geklärt ist. Erfassung, physischer Empfang und gegebenenfalls Freigabe sollten dabei als eigene Schritte erkennbar bleiben.

### Wer bestätigt den Empfang eines Diamanten?

Im Beispiel ACL-049 erfasst eine zuständige Person am Zielort den Empfang nach physischer Prüfung. Bis dahin bleibt die Bewegung im vorgesehenen Verfahren offen.

### Sollte ein Mitarbeiter seine eigene Ausbuchung freigeben?

Für wesentliche Korrekturen und Ausbuchungen ist eine unabhängige Freigabe sinnvoll. Wo das organisatorisch schwer ist, braucht der Betrieb eine klare Eskalation oder dokumentierte zweite Prüfung durch eine berechtigte Person.

### Warum muss ich eine Exportdatei separat prüfen?

Weil eine Datei andere Spalten oder Werte enthalten kann als die Bildschirmansicht. Prüfen Sie die tatsächlich erzeugte Ausgabe mit neutralen Musterwerten.

### Wer braucht Zugriff auf Kosten und Lieferantenbelege?

Typischerweise die mit Kostenprüfung oder Abstimmung beauftragte Finanzfunktion und andere ausdrücklich berechtigte Personen. Der Zugriff ist keine Freigabebefugnis für Lagerbewegungen.

### Was tun, wenn die Software keine Rechte pro Standort abbildet?

Dokumentieren Sie die Lücke und prüfen Sie, ob eingeschränkte Zugänge, ein anderer Ablauf oder zusätzliche unabhängige Kontrollen das Risiko angemessen begrenzen. Weisen Sie den Schutz nicht als technisch umgesetzt aus.

### Darf die Administration kaufmännische Vorgänge genehmigen?

Nicht allein aufgrund ihrer technischen Rolle. Wenn dieselbe Person eine kaufmännische Aufgabe hat, sollte diese Befugnis separat vergeben und auf Interessenkonflikte geprüft werden.

### Welche Rechte brauchen Mitarbeitende nach einem Rollenwechsel?

Nur die Rechte für die neue Tätigkeit. Lassen Sie alte Zuweisungen prüfen und entziehen Sie nicht mehr benötigte oder abgelaufene Rechte.

### Ist die Rollenmatrix eine Aussage über Carat Logic?

Nein. Sie beschreibt ein fachliches Soll. Prüfen Sie mit einer Demo und freigegebenen Testkonten, welche Grenzen in der geplanten Konfiguration tatsächlich abgebildet werden.
