## Zusammenfassung

Eine Fälligkeitsanalyse ordnet offene Kundenrechnungen nach den Tagen seit ihrem Fälligkeitsdatum. Rechnen Sie zum selben Stichtag mit offenen Bruttorestbeträgen, nachdem bestätigte und zugeordnete Zahlungen sowie gebuchte und verrechnete Gutschriften berücksichtigt wurden. Für die Reihenfolge der Bearbeitung zählen neben dem Alter auch die Höhe des Restbetrags, offene Einwände und verpasste Zahlungszusagen. Im fiktiven Fall AR-044 sind am 30. November 2026 insgesamt 12.600 EUR offen. Davon sind 5.100 EUR überfällig, darunter 1.200 EUR strittig. Die 900 EUR mit verpasster Zusage gehen zur internen Prüfung; eine unstrittige Rechnung über 3.000 EUR bearbeitet der Kundenverantwortliche. Der strittige Betrag braucht zunächst einen Liefernachweis. Die größte Position über 7.500 EUR ist noch nicht fällig.

## Warum weder Betrag noch Alter allein entscheiden

Montagmorgen liegen einer Diamanthändlerin vier offene Rechnungen vor. Eine war im August fällig; zu ihr hat der Kunde einen angekündigten Zahlungstermin nicht eingehalten. Eine zweite ist erst seit zehn Tagen fällig, bindet aber mehr als dreimal so viel Geld wie die alte Rechnung. Bei der dritten fehlt ein Nachweis zur Lieferung. Die vierte ist die größte, wird erst Anfang Dezember fällig und steht trotzdem ganz oben, wenn die Buchhaltung nach Betrag sortiert. Aus einer einzigen Reihenfolge wird nicht ersichtlich, wo das Team heute etwas bewirken kann.

Die Altersstruktur der offenen Posten ist der Ausgangspunkt. Sie beantwortet zunächst drei Fragen: Welche Rechnung ist zum Stichtag noch offen? Seit wann ist sie überfällig? Welcher Betrag ist noch offen? Die Entscheidung über den nächsten Schritt braucht weitere Angaben. Ein gemeldeter, aber noch nicht zugeordneter Zahlungseingang erfordert einen Abgleich. Bei einem Einwand zur Lieferung braucht das Team die richtige Unterlage. Eine belastbare Forderung mit vergangener Zahlungszusage kann dagegen eine interne Eskalation rechtfertigen. Dafür sind unterschiedliche Personen zuständig, und keine dieser Aufgaben ist durch die Angabe „91+“ bereits erledigt.

Konzentrieren Sie den Bericht auf ausgestellte, als offene Forderungen geführte Rechnungen. Ein Angebot signalisiert mögliche Aufträge, ist aber kein offener Posten. Ein Diamant, den ein Käufer auf Memo zur Ansicht hat und für den noch keine Rechnung vorliegt, kann eine erhebliche gebundene Warenposition sein. Verfolgen Sie ihn separat mit den vereinbarten Rückgabe- oder Entscheidungsterminen. Andernfalls tauchen der Stein als Warenrisiko und ein nur vermuteter Rechnungsbetrag in derselben Geldsumme auf. Ein vollständiger Blick auf das Kundengeschäft kann beide Ansichten nebeneinander zeigen, sollte ihre Summen aber nicht vermischen.

## Stichtag, Fälligkeit und Restbetrag bestimmen

Der Stichtag erfüllt in dieser Anleitung zwei Aufgaben. Er legt fest, welche Buchungen im offenen Saldo enthalten sind, und dient als Bezugsdatum für die Tage seit Fälligkeit. Andere Berichtsmodelle können diese Zeitpunkte getrennt führen. Die öffentliche [Dokumentation zu den offenen Kundenposten in Microsoft Dynamics 365](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/customer-aging) erläutert diese Unterscheidung und nennt das Fälligkeitsdatum als mögliche Grundlage für die Einteilung. Für die hier gezeigte Wochenansicht ist ein gemeinsamer Stichtag leichter nachzuprüfen und zu erklären.

Nutzen Sie das belegte Fälligkeitsdatum der Rechnung beziehungsweise der ausgewiesenen Rate. Das Rechnungsdatum dient zum Nachweis des Vorgangs, beantwortet aber nicht automatisch, wann die Zahlung erwartet wird. Zwei am selben Tag ausgestellte Rechnungen können unterschiedliche Zahlungsziele haben. Hat der Kunde später eine Zahlung zugesagt, gehört die Zusage in ein eigenes Feld. Ändern Sie das Fälligkeitsdatum nicht nur deshalb, weil jemand einen späteren Termin angekündigt hat. Ist eine wirksame Änderung der Zahlungsbedingungen belegt und freigegeben, sollte die Historie dennoch erkennen lassen, was sich wann geändert hat.

Für diese Analyse gilt: Fälligkeitsdatum vor dem Stichtag bedeutet überfällig. Das Fälligkeitsdatum am Stichtag bedeutet „heute fällig“ und wird noch nicht als überfällig gezählt. Ein zukünftiges Fälligkeitsdatum bedeutet „noch nicht fällig“. Rechnen Sie in Kalendertagen und verwenden Sie dieselbe Einteilung im gesamten Bericht: aktuell oder heute fällig, 1 bis 30 Tage überfällig, 31 bis 60, 61 bis 90 und 91 oder mehr. Wo kein Fälligkeitsdatum vorliegt, weisen Sie die Position gesondert als Ausnahme aus. Die Forderung bleibt offen; ihr Alter lässt sich nicht verlässlich einordnen.

Verwenden Sie für jede Rechnung den offenen Bruttorestbetrag in der Berichtswährung, also nicht den ursprünglichen Rechnungsbetrag unabhängig von bereits berücksichtigten Zahlungen. Bei einer Bruttorechnung über 4.800 EUR und einer bestätigten, zugeordneten Zahlung von 1.800 EUR lautet der offene Betrag 3.000 EUR. Eine Gutschrift mindert den Rechnungssaldo in dieser Ansicht dann, wenn sie zum Stichtag gebucht und der Position zugeordnet ist. Eine bloß angekündigte Gutschrift bleibt als Hinweis sichtbar. Das verhindert, dass der Vertrieb auf Basis eines Wunschbetrags arbeitet und die Buchhaltung gleichzeitig einen höheren Saldo ausweist.

## Was ein ungeklärter Zahlungseingang mit der Liste macht

Manchmal enthält eine Überweisung nur den Namen des Kunden oder verweist auf eine Bestellung statt auf die Rechnung. Ist nicht eindeutig, welche Forderung damit beglichen werden sollte, halten Sie den Zahlungseingang gesondert zur Klärung fest. Ziehen Sie ihn nicht einfach von der ältesten Rechnung ab. Der Kunde könnte damit eine andere Rechnung oder mehrere Teilsalden begleichen. Bis zum Abgleich kann der offene Posten in der Liste stehen bleiben; markieren Sie jedoch den möglichen Zahlungseingang, damit er nicht als uneingeschränkt bereit für die Kontaktaufnahme behandelt wird.

Auch der Zeitpunkt ist wichtig. Geht das Geld am 1. Dezember ein, ändert das nicht automatisch den beschriebenen historischen Stand am Abend des 30. November. Bewahren Sie die erste Liste auf und dokumentieren Sie den späteren Ausgleich im nächsten Stand. Wer nachträglich unvermerkt neue Vorgänge in eine alte Liste einträgt, kann nicht mehr erkennen, welche Information dem Team bei der Priorisierung vorlag. Muss ein alter Bericht wegen eines belegten Buchungsfehlers korrigiert werden, kennzeichnen Sie die Überarbeitung und halten Sie den Grund fest.

Über Währungen hinweg reicht eine nominelle Summe nicht. Eine offene Rechnung über 10.000 US-Dollar und eine über 10.000 EUR stellen nicht denselben Wert dar. Führen Sie die Originalwährung und bei einer gemeinsamen Berichtswährung den dokumentierten Umrechnungskurs mitsamt Bezugsdatum. Wenn eine verlässliche Umrechnung nicht verfügbar ist, lassen sich die Fälle zunächst innerhalb der jeweiligen Währung priorisieren. Der hier verwendete Fall besteht ausschließlich aus EUR-Beträgen und benötigt keine Umrechnung.

## AR-044: vier offene Posten, vier nächste Schritte

Für den fiktiven Stand am 30. November 2026 gelten die folgenden Bruttorestbeträge. Alle Rechnungen lauten auf EUR. Der Betrag für A berücksichtigt eine bestätigte Zahlung von 1.800 EUR auf die ursprüngliche Rechnung über 4.800 EUR. B ist offen, aber strittig; für den Einwand fehlt noch der zugehörige Liefernachweis. D ist als Forderung geprüft und unstrittig, doch eine frühere Zahlungszusage wurde nicht eingehalten.

| **Rechnung und Fälligkeit** | **Offener Betrag** | **Stand zum 30. November** | **Nächster Schritt** |
|---|---|---|---|
| A, 20. November | 3.000 EUR | 10 Tage überfällig, unstrittig | Kundenverantwortliche Person klärt den offenen Restbetrag im üblichen Ablauf |
| B, 15. Oktober | 1.200 EUR | 46 Tage überfällig, strittig | Für Reklamation zuständige Person beschafft den Liefernachweis |
| C, 5. Dezember | 7.500 EUR | Noch nicht fällig | Als aktuell führen; bei Bedarf Rechnungseingang frühzeitig prüfen |
| D, 20. August | 900 EUR | 102 Tage überfällig, Zusage verpasst | Verantwortliche Person für das Forderungsmanagement prüft intern den weiteren Umgang |

Die offene Summe beträgt 12.600 EUR: 3.000 EUR aus A, 1.200 EUR aus B, 7.500 EUR aus C und 900 EUR aus D. Überfällig sind A, B und D zusammen mit 5.100 EUR. Davon sind 3.900 EUR unstrittig, nämlich die Restbeträge von A und D. B fällt nicht aus der überfälligen Gesamtsumme heraus, weil ein Einwand vorliegt. Der Einwand ändert die Bearbeitung, nicht ohne Weiteres den gebuchten Saldo. C bleibt mit 7.500 EUR in der offenen Gesamtsumme enthalten, aber nicht in der überfälligen Summe.

D kommt zuerst in die interne Ausnahmeprüfung, weil nicht nur das Fälligkeitsdatum weit zurückliegt: Eine konkrete Zusage blieb bereits unerfüllt. A geht parallel in die reguläre Bearbeitung und verdient wegen des höheren kurzfristig klärbaren Geldbetrags Aufmerksamkeit. B wandert zur Person, die Unterlagen zur Lieferung beschaffen und den Einwand klären kann. C gehört nicht in eine Überfälligkeitsliste. Gerade bei einem strategischen Kunden und einem hohen Betrag kann das Team jedoch vorab prüfen, ob die Rechnung bei der richtigen Person angekommen ist. Dieser Schritt ändert weder die Fälligkeit noch die Priorität als überfälliger Posten.

## Aus der Altersstruktur eine Aufgabenliste ableiten

Zunächst sollten Buchhaltung und Kundenverantwortliche entscheiden, welche Positionen geklärt werden müssen, bevor eine Forderung bearbeitet werden kann. Achten Sie auf fehlende Fälligkeiten, mögliche nicht zugeordnete Zahlungen, offene Reklamationen und offensichtliche Dubletten. Geben Sie diesen Fällen je einen eigenen Grundcode. „Rechnung strittig“ ist zu allgemein, wenn der nächste Schritt davon abhängt, ob eine unterschriebene Empfangsbestätigung fehlt, die Abnahme der Ware noch nicht geklärt ist oder ein Preisnachlass überprüft werden muss. Die Beschreibung soll sich auf dokumentierte Tatsachen und benötigte Unterlagen beschränken.

Danach ordnen Sie bestätigte und unstrittige Posten einer verantwortlichen Person zu. Für eine reguläre Rückfrage zählen Höhe und Alter, aber auch der bisherige Verlauf und die Handlungsfähigkeit. Bei einer überfälligen Teilzahlung kann die Kundenbetreuung den offenen Betrag mit der Rechnung erklären. Bei einer gebrochenen Zusage prüft die Leitung intern den bisherigen Verlauf und die verfügbaren Handlungsmöglichkeiten. In einem anderen Fall kann sich ein hoher offener Gesamtbetrag auf viele kleine Rechnungen verteilen. Nutzen Sie dann sowohl die Ansicht je Rechnung für den Abgleich als auch die Kundensicht, um Doppelarbeit durch mehrere Ansprechpersonen zu vermeiden.

Ergänzen Sie pro Posten einen nächsten Schritt, eine zuständige Person und einen internen Termin für die Nachprüfung. „In Arbeit“ hilft wenig, wenn alle Beteiligten davon ausgehen, dass jemand anderes die Lieferunterlage sucht. „Versandnachweis zu Rechnung B bis zum nächsten Review prüfen“ beschreibt dagegen eine Aufgabe, deren Erledigung sich feststellen lässt. Eine Eskalation ist hier eine interne Entscheidung, nicht die automatische Beauftragung Dritter, eine Kontosperre oder eine rechtliche Maßnahme. Welche Schritte extern zulässig und angemessen sind, hängt vom Einzelfall ab und folgt nicht allein aus einer Altersklasse.

## Die Wochenansicht auf einen Blick erklären können

Ein brauchbarer Bericht zeigt oben Stichtag und verwendete Währung. Darunter stehen die offenen, überfälligen und unstrittig überfälligen Summen. In der Zeile zur Rechnung finden sich Belegnummer, Kunde, Fälligkeit und Tage seit Fälligkeit, Bruttorestbetrag sowie der Status zur Klärung. Daneben sollte sich erkennen lassen, wer sich kümmert und welcher Schritt als Nächstes ansteht. Für Wochenvergleiche ist wichtig, dass Filter und Altersklassen gleich bleiben. Falls sich die Grundgesamtheit ändert, etwa weil ab diesem Monat eine weitere Niederlassung aufgenommen wird, vermerken Sie das, statt die Differenz als Leistungssprung zu deuten.

Prüfen Sie zu Beginn einer Besprechung zwei oder drei Belege aus verschiedenen Gruppen. Stimmt das Fälligkeitsdatum mit der dokumentierten Vereinbarung überein? Wurde bei einer Teilzahlung nur der am Stichtag zugeordnete Betrag abgesetzt? Ist ein Einwand in der Aufgabenliste beschrieben, ohne versehentlich die Rechnung zu entfernen? Lassen sich die Gruppensummen aus den Belegzeilen reproduzieren? Danach braucht nicht jeder Posten Gesprächszeit. Besprechen Sie die Positionen, die ohne Entscheidung liegen bleiben würden, und schließen Sie erledigte Aufgaben mit einem nachvollziehbaren Vermerk ab.

Eine Fälligkeitsanalyse ist eine Momentaufnahme. Der Wechsel von 30 auf 31 Tage sagt nur, dass zwei Stichtage aufeinanderfolgen und die Forderung noch offen ist. Daraus folgt weder, wann Geld eingeht, noch dass die Position bilanziell uneinbringlich ist. Für eine Liquiditätsplanung brauchen Sie eigene Annahmen und nachvollziehbare Hinweise auf erwartete Zahlungstermine. Bilanzielle Bewertungen und mögliche Wertberichtigungen folgen wiederum anderen Verfahren. Eine Liste für die tägliche Bearbeitung kann solche Prozesse mit Informationen versorgen, sollte aber nicht so beschriftet sein, als liefere sie bereits deren Ergebnis.

[Carat Logic für Finanzvorgänge im Diamant- und Edelsteinhandel](/de/features/invoicing-transactions) beschreibt Rechnungen, Gutschriften und die Zuordnung von Zahlungen zu offenen Rechnungen. Die Produktbeschreibung unterscheidet zudem offene Memo-Ware von der späteren Rechnung. Nehmen Sie zu einer [Carat Logic Demo](/de/contact-us?tab=demo) einen anonymisierten Export mit einer Teilzahlung, einer strittigen Rechnung und einem offenen Memo-Vorgang mit. Fragen Sie, welche Daten sich für Ihre Fälligkeitsübersicht nutzen lassen und welche Bearbeitungsschritte Sie separat organisieren. Prüfen Sie den Ablauf am konkreten Beleg, statt eine automatische Altersklassifizierung oder Kontaktaufnahme vorauszusetzen.

## Wenn ein Fall in die nächste Woche rutscht

Geben Sie einer offenen Aufgabe ein Wiedervorlagedatum, aber lassen Sie die ursprüngliche Fälligkeit stehen. Angenommen, bei B wurde am Dienstag der Versandbeleg gefunden, doch er weist nur die Abholung statt der vereinbarten Zustellung nach. Der Bearbeitungsstatus lautet dann nicht „erledigt“. Dokumentieren Sie, was die Unterlage tatsächlich belegt und welche Bestätigung noch gebraucht wird. So bleibt für die nächste Vertretung erkennbar, warum der Fall nicht den gleichen Weg nimmt wie die unstrittige Rechnung A. Die handlungsrelevante Information ist nicht allein die inzwischen höhere Zahl der überfälligen Tage.

Schließen Sie eine Aufgabe nicht allein aufgrund einer neuen Zusage. Halten Sie fest, wann der Kunde welchen Betrag angekündigt hat und welchen Beleg das Team zum nächsten Prüftermin erwartet. Bei einer Zusage über einen Teilbetrag bleiben die Restforderung und die Zusage zwei getrennte Angaben. Geht die bestätigte Zahlung tatsächlich ein und wird sie zugeordnet, zeigt der nächste Bericht einen entsprechend geringeren Saldo. So können Team und Leitung unterscheiden, ob sich eine Position im Bericht wegen einer Zahlung, wegen einer Gutschrift oder lediglich wegen eines neuen Datums verändert hat.

## Häufige Fragen

### Ist das Rechnungsdatum die Grundlage für die Überfälligkeit?

In dieser Ansicht nicht. Verglichen werden das belegte Fälligkeitsdatum und der Stichtag. Das Rechnungsdatum bleibt als Beleginformation erhalten, wird aber nicht als Ersatz verwendet.

### Ist eine am Stichtag fällige Rechnung bereits überfällig?

Nein. Für diesen Bericht gibt es die Kennzeichnung „heute fällig“. Überfällig wird die Position ab dem folgenden Kalendertag, solange sie noch offen ist.

### Wie berechne ich bei einer Teilzahlung den offenen Posten?

Ziehen Sie die bestätigte und zugeordnete Zahlung vom relevanten Rechnungssaldo ab. A aus AR-044 steht nach 1.800 EUR Zahlung auf 4.800 EUR Rechnung mit 3.000 EUR in der Liste.

### Zählt eine strittige Rechnung zur überfälligen Summe?

Ja, solange sie zum Stichtag als offene, überfällige Forderung geführt wird. Weisen Sie sie zusätzlich als strittig aus. In AR-044 sind 1.200 EUR von 5.100 EUR überfälligen Forderungen strittig.

### Warum geht D vor der größeren Rechnung A in die Ausnahmeprüfung?

D ist 102 Tage überfällig und eine frühere Zusage wurde nicht eingehalten. A ist 10 Tage überfällig und erhält gleichzeitig die reguläre Bearbeitung durch die Kundenverantwortlichen.

### Was mache ich bei fehlendem Fälligkeitsdatum?

Führen Sie die Position als Ausnahme, ohne sie einer Altersklasse zuzuordnen. Lassen Sie die Zahlungsbedingungen prüfen. Ein leeres Datum ist kein Beleg für „noch nicht fällig“.

### Wie gehe ich mit einer Zahlung ohne eindeutigen Verwendungszweck um?

Halten Sie sie getrennt zur Klärung fest und verknüpfen Sie sie erst nach gesichertem Abgleich mit der Rechnung. Markieren Sie den möglichen Zahlungseingang bei der Bearbeitungsentscheidung.

### Zählt ein Diamant auf Memo als offene Forderung?

Nicht in dieser Berichtssicht, solange die Ware auf Memo liegt und keine Forderung aus einer Rechnung geführt wird. Verfolgen Sie den Verbleib und vereinbarte Termine separat.

### Sollte ich noch nicht fällige Rechnungen ganz ausblenden?

Nicht, wenn der Bericht auch die offenen Forderungen insgesamt zeigen soll. C ist mit 7.500 EUR offen, aber nicht überfällig. Eine freiwillige Vorabprüfung sollte als solche erkennbar bleiben.

### Zeigt eine sehr alte Rechnung, dass sie ausgebucht werden muss?

Nein. Die Altersklasse zeigt den zeitlichen Abstand zur Fälligkeit. Sie ist ein Hinweis für die Bearbeitung, keine Entscheidung über Werthaltigkeit, Ausbuchung oder rechtliche Schritte.
