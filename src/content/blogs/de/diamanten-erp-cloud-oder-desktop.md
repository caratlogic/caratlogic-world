## Zusammenfassung

Ein Cloud-ERP kann dem Diamantenhandel helfen, Bestand und laufende Geschäfte an mehreren Orten gemeinsam zu bearbeiten. Eine installierte Warenwirtschaft kann gut passen, wenn die Arbeit überwiegend an einem Standort stattfindet und lokale Geräte oder spezialisierte Abläufe im Vordergrund stehen. Keine der beiden Bezeichnungen verrät allein, ob Mitarbeitende bei einer Störung weiterarbeiten können oder ob eine Auskunft zur Verfügbarkeit tatsächlich aktuell ist.

Vergleichen Sie deshalb nicht nur Zugriffswege und Lizenzpreise. Prüfen Sie am selben Beispiel, wie Büro, Lager und Außendienst eine Reservierung, einen ausgehenden Memo-Vorgang und eine Kundenzusage handhaben. Ein vorübergehend nicht erreichbarer Datenbestand braucht einen klaren betrieblichen Ablauf, unabhängig davon, wo der Server steht. Wählen Sie die Architektur danach, welche Entscheidungen Ihre Mitarbeitenden an ihren realen Arbeitsplätzen verlässlich treffen können.

## Desktop, lokaler Server und Cloud sind unterschiedliche Fragen

Ein Desktop-Programm wird auf einem Rechner installiert. Das sagt zunächst etwas darüber aus, wie Mitarbeitende die Anwendung öffnen, nicht darüber, wo die Datenbank liegt oder wer sie betreibt. Ein Einzelplatzsystem kann Programm und Daten lokal auf einem Rechner halten. In einer Client-Server-Umgebung können mehrere installierte Programme über das interne Netz auf einen gemeinsamen Bestand zugreifen. Eine weitere Variante ist der Zugriff auf eine gehostete Desktop-Sitzung: Das Programm läuft auf einem entfernten Rechner, während Mitarbeitende dessen Oberfläche über eine Verbindung bedienen.

Bei einer Cloud-Anwendung als Softwaredienst, kurz SaaS, stellt der Anbieter die Anwendung und den Zugang bereit. [NIST SP 800-145](https://csrc.nist.gov/pubs/sp/800/145/final) liefert eine allgemeine technische Einordnung von Cloud-Diensten und dem Zugriff über ein Netz. Aus der Einordnung lassen sich weder ein konkreter Leistungsumfang noch die Verfügbarkeit eines bestimmten Angebots ableiten. Eine Weboberfläche ist zum Beispiel kein Nachweis, dass die Bestandsbearbeitung bei einem Internetausfall möglich ist.

Für den Vergleich eines Diamanten-ERP sollten drei Antworten feststehen: Wo liegt der maßgebliche Bestand? Über welchen Weg greifen die verschiedenen Rollen darauf zu? Wer betreibt und betreut die dafür nötigen Komponenten? Sobald diese Fragen getrennt beantwortet sind, lassen sich Angebote sinnvoll vergleichen. Ein entfernter Desktop und eine SaaS-Anwendung können für den Verkäufer ähnlich erreichbar aussehen, aber beim Drucken, bei Updates oder im Störungsfall andere Zuständigkeiten haben.

| **Betriebsform** | **Maßgebliche Daten** | **Typische Prüffrage** |
|---|---|---|
| Einzelplatz | Datenbestand am einzelnen Arbeitsplatz | Wie arbeiten Kollegen und Vertretungen ohne diesen Rechner? |
| Lokaler Client und Server | Gemeinsame Datenbank im Firmennetz | Wie kommen externe Teams zum verbindlichen Status? |
| Gehosteter Desktop | Daten und Anwendung in einer entfernten Umgebung | Funktionieren Sitzung, Druck und Support am tatsächlichen Arbeitsplatz? |
| Cloud-Softwaredienst | Zentral bereitgestellte Anwendung | Was können die Rollen bei Netz- oder Dienstunterbrechung tun? |

## Verfügbarkeit ist ein Geschäftsvorgang, nicht nur ein Suchergebnis

Eine Bestandsliste kann einen Stein zeigen, der schon reserviert ist oder einem Geschäftspartner zur Ansicht überlassen wurde. Entscheidend ist nicht, ob die Suche den Artikel findet, sondern ob der Verkauf seinen aktuellen Zustand richtig liest. Bei teuren Einzelsteinen kann eine überholte Verfügbarkeitsangabe zu einer zweiten Zusage für denselben Artikel führen. Preis, Karat und Reportnummer können auf dem Bildschirm richtig sein, während genau das kaufentscheidende Statusfeld nicht stimmt.

Legen Sie fest, welcher Arbeitsvorgang eine Statusänderung verbindlich macht. Der bloße Entwurf eines Angebots ist nicht unbedingt eine Reservierung. Ein ausgehender Memo-Vorgang kann bedeuten, dass ein Stein nicht frei angeboten werden darf, auch wenn er noch zum bilanziellen Bestand gehört. Welche Zusage erlaubt ist, muss das Team im jeweiligen Prozess festlegen. Die Software sollte die Rollen und Entscheidungen abbilden oder einen nachvollziehbaren Weg vorsehen, wenn eine Entscheidung außerhalb der Software fällt.

Eine gemeinsam genutzte Datenbank ist dafür hilfreich, wenn die Beteiligten tatsächlich dieselbe Quelle verwenden und Änderungen erfassen. Prüfen Sie, ob eine geöffnete Suche von selbst aktualisiert werden muss, wann eine Integration Status übernimmt und ob Mitarbeitende einen Abrufzeitpunkt erkennen. Ein mobiles Gerät mit einer gestern heruntergeladenen Liste hat keinen besseren Informationsstand, nur weil sein Nutzer normalerweise mit einem Cloud-Dienst arbeitet. Auch ein lokaler Server schützt nicht vor veralteten Kopien, die das Büro verlassen haben.

## ERP-082: Auf der Messe fällt das WLAN aus

Im fiktiven Beispiel ERP-082 arbeitet ein Lagerteam im Antwerpener Büro. Ein Verkäufer mit Kundenkontakt steht gleichzeitig auf einer Messe. Ein Diamant mit 1,02 ct steht in seiner zuletzt angesehenen Liste als verfügbar. Während das Messe-WLAN ausfällt, übergibt das Lager den Stein in einem ausgehenden Memo-Vorgang und erfasst die Änderung im führenden Bestand.

Der Verkäufer nimmt die Anfrage mit einem eindeutigen Steinbezug auf und kennzeichnet sie als ungeprüft. Er bestätigt keine Verfügbarkeit und keine Reservierung auf Grundlage der älteren Liste. Nach Wiederherstellung des Zugriffs prüft er den aktuellen Status und gibt die Anfrage an die verantwortliche Person im Lager weiter. Falls der Stein weiterhin auf Memo liegt, entscheidet diese Person nach der internen Regel, ob ein anderer Stein angeboten werden soll oder ob eine spätere Rückmeldung möglich ist. Die Aufzeichnung der Anfrage wird nicht automatisch als Bestandszusage behandelt.

Das Ergebnis ist für mehrere Architekturen denkbar. Ein Einzelplatzprogramm im Büro könnte dort nutzbar bleiben, während dem Messepersonal kein direkter Zugriff zur Verfügung steht. Beim Zugriff auf einen lokalen Server über eine Fernverbindung oder auf einen gehosteten Desktop kann die Messeverbindung ebenfalls ausfallen. Bei einem erreichbaren Cloud-Dienst liegt das Problem in diesem Szenario am Zugang des Verkäufers; ein Wechsel der Betriebsform stellt dessen Internetleitung nicht wieder her. Wie parallele Änderungen technisch abgefangen werden, muss das jeweilige System im konkreten Test zeigen.

Ergänzen Sie das Beispiel um einen zweiten Durchlauf im Büro. Trennen Sie unter Testbedingungen nur den Weg zum externen Netz, nicht die interne Verbindung und nicht den Kontakt zu Kunden. Prüfen Sie anhand desselben fiktiven Steins, ob Lager und Verkauf ihre jeweiligen Aufgaben ausführen können und welche Funktionen gar nicht zur Verfügung stehen. Die gewonnenen Erkenntnisse helfen mehr als eine pauschale Aussage, ein System laufe immer offline oder sei überall erreichbar.

## Ausfälle nach Wirkung unterscheiden

Erfassen Sie wenigstens drei Unterbrechungen: Ein Mobilgerät verliert seine Verbindung, ein Standort ist vollständig vom externen Netz getrennt, oder der zentrale Dienst beziehungsweise Server reagiert nicht. Die erste Unterbrechung kann nur einen Verkäufer betreffen. Die zweite kann auch webbasierte Dienste und Marktplatzverbindungen im Büro abschneiden. Die dritte kann alle Arbeitsplätze treffen, selbst wenn das Internet weiterhin funktioniert. Legen Sie je Szenario fest, wer die Störung erkennt und wie die Rollen einander informieren.

Ein lokales System kann beim Ausfall einer Internetleitung weiter nutzbar sein, falls die relevanten Funktionen vollständig im lokalen Netz laufen. Das gilt nicht automatisch für externe Dienste wie Marktplätze, Rechnungswege oder Fernzugriff. Ebenso kann ein SaaS-Angebot einen besonderen Offline-Modus haben oder auch nicht. Fragen Sie nach den unterstützten Funktionen im unterbrochenen Zustand, den Konflikten nach Wiederverbindung und der Freigabe von Entscheidungen, die zwischenzeitlich aufgeschoben wurden.

Ein kurzer Notfallablauf für den Verkauf muss praktisch sein. Notieren Sie Stein-ID, Zeit, zuständige Person und Art der Anfrage, beschränken Sie den Zugriff auf dieses Protokoll und versprechen Sie nur das, was Ihr Team ohne aktuellen Status versprechen darf. Halten Sie nicht ungeprüft alte Exportlisten als zweite Bestandsführung am Leben. Legen Sie auch fest, wer nach der Störung offene Anfragen abgleicht und wann die normale Arbeitsweise wieder freigegeben wird.

## Peripherie und Partnerdienste am echten Arbeitsplatz prüfen

Ein Etikettendrucker am Packtisch ist nicht automatisch von jedem Zugangsweg aus benutzbar. Bei einem Browser, einem installierten Desktop-Programm und einer entfernten Sitzung können Betriebssystem, Treiber und Druckpfad verschieden sein. Testen Sie einen Streifen Originaletiketten mit Ihrem vorgesehenen Drucker, nicht nur die PDF-Vorschau. Prüfen Sie, ob der Scanner das Kennzeichen vollständig erfasst und ob die Suchmaske es ohne abgeschnittene Zeichen verarbeitet.

Eine seltene Tätigkeit kann die Wahl stärker beeinflussen als ein täglich genutztes Dashboard. Ein Beschäftigter möchte am Wochenende vielleicht eine Korrektur vorbereiten, ein Lagerteam braucht vor der Kurierabholung mehrere hundert Ausdrucke, oder der Verkauf arbeitet im Messestand mit wechselnden Netzen und strengen Vorgaben zur Einsicht in Einkaufspreise. Wählen Sie drei bis fünf solcher Vorgänge und prüfen Sie jedes Angebot mit denselben Voraussetzungen. Fragen Sie, ob benötigte Programme, Schnittstellen oder Geräte auch nach einem vorgesehenen Update unterstützt werden.

Partnerdienste sind eine weitere Grenze. Ein Börsenfeed, ein Marktplatz oder ein Rechnungsdienst kann unabhängig von der Warenwirtschaft verzögert sein. Halten Sie fest, welchen Bestand der interne Verkäufer sieht und wann ein externer Kanal einen geänderten Status erhält. Legen Sie fest, wer eine abweichende oder gescheiterte Übertragung erkennt und bearbeitet. Eine gelungene Verbindung im Test sagt noch nicht, dass jeder Datensatz unter Zeitdruck korrekt behandelt wird.

## Verantwortlichkeiten und Wartungsfenster vereinbaren

Bei eigenem Betrieb müssen die Verantwortlichen für Server, Betriebssystem, Anwendungsupdate, Arbeitsplatzgeräte und Support erkennbar sein. Auch wenn ein IT-Partner die Arbeit erledigt, sollte Ihre Organisation eine Person benennen, die Freigaben erteilt und bei Problemen die richtigen Beteiligten zusammenbringt. Fragen Sie, wer für Urlaubsvertretung und Reaktionswege außerhalb der üblichen Bürozeiten sorgt. Das ist besonders wichtig, wenn Messen und Kundentermine nicht mit einem normalen Wartungsfenster zusammenfallen.

Bei SaaS übernimmt der Anbieter bestimmte Betriebsaufgaben, aber Ihr Unternehmen bleibt für eigene Rollen, Geräte, Netzverbindungen, Freigaben und das richtige Ergebnis seiner Arbeit verantwortlich. Klären Sie, wie der Anbieter geplante Wartung ankündigt und wie interne Kundenanfragen während eines Ausfalls behandelt werden. Halten Sie fest, wann eine Änderung am System mit den zuständigen Anwendern getestet werden muss. Nutzen Sie dabei schriftliche Zusagen und beobachtete Testergebnisse getrennt: Beide sind nützlich, aber nicht austauschbar.

Ein Wartungsfenster außerhalb der Bürozeit kann dennoch mit einem verkaufsstarken Abend oder einem Termin in einer anderen Zeitzone kollidieren. Prüfen Sie konkrete Daten aus Ihrem Kalender: Messeaufbau, Auslieferung, Übergaben zum Buchhaltungsschluss und Zeiten mit knapper Personaldecke. Legen Sie pro Vorgang fest, wie lange eine Unterbrechung akzeptabel wäre, wann aufgeschobene Arbeit abgeglichen wird und welchen Ansprechpartner ein Verkäufer dann erreichen kann.

## Gesamtaufwand statt Lizenzpreis vergleichen

Vergleichen Sie dieselbe Nutzerzahl, dieselben Standorte und denselben Funktionsumfang über denselben Zeitraum. Zu einer Desktop- oder Serverlösung können Geräte, Einrichtung, laufende Betreuung, Fernzugriff, Überwachung und Ersatz gehören. Bei Cloud-Angeboten können Abonnement, zusätzliche Rollen, Module, Integrationen und Aufwände bei Netzwerk oder Einführung relevant sein. Beide Modelle können Schulung, Geräte, lokale Supportkosten und Arbeitszeit der eigenen Beschäftigten erfordern.

Vermerken Sie bei jeder Kostenposition, ob sie ein Angebotspreis, eine interne Schätzung oder noch offen ist. Trennen Sie einmalige, wiederkehrende und ereignisabhängige Kosten wie die Betreuung eines zusätzlichen Messestandorts. Schätzen Sie die Auswirkungen einer Unterbrechung nicht nur in verlorenen Verkäufen; auch manuelle Nacharbeit, vermiedene Falschzusagen und zeitkritische Abstimmungen kosten Kapazität oder schützen sie. Rechnerische Genauigkeit bringt wenig, wenn Mengen, Zuständigkeiten und Bedingungen der Angebote nicht vergleichbar sind.

Wägen Sie den Aufwand gegen die Arbeitsweise ab. Ein kleines Büro mit einer stabilen lokalen Umgebung kann andere Prioritäten haben als eine Firma mit mehreren Lagerorten und reisendem Verkaufsteam. Ein Betrieb mit ungewöhnlichen Geräten sollte deren Funktion früh prüfen. Ein Händler mit vielen externen Verkäufern sollte den Zugriff und den Umgang mit unterbrochenen Verbindungen früh testen. Damit ergibt sich eine Reihenfolge der Kriterien, keine allgemeine Rangliste der Betriebsformen.

## Fernzugriff und Berechtigungen gehören in denselben Vergleich

Fragen Sie nicht nur, ob sich ein Benutzer von außen anmelden kann. Prüfen Sie, welche Informationen er unterwegs benötigt und welche er nicht mitnehmen soll. Für ein Erstgespräch reichen möglicherweise Gewicht, wesentliche Merkmale und Status, während Einkaufsdaten, Lieferantenangaben und interne Bemerkungen nur im Büro sichtbar sein sollen. Rufen Sie dieselbe Position mit dem Konto einer Vertretung, eines Verkäufers und eines Lagerverantwortlichen auf. Vergleichen Sie nicht nur die Ansicht, sondern auch, welche Dateien und Ausdrucke jeder dieser Nutzer erzeugen kann.

Diese Prüfung ist auch intern wichtig. Wenn ein lokales Programm an einem gemeinsam genutzten Arbeitsplatz ständig offen bleibt, kann das praktische Zugriffsmodell von der geplanten Rollenaufteilung abweichen. Bei einem gehosteten Desktop können Freigaben in der entfernten Sitzung und auf dem angeschlossenen Gerät unterschiedlich wirken. Bei einer zentralen Anwendung sollte die Verwaltung zeigen, wie sie Konten und Zugriffe bei einem Rollenwechsel überprüft. Die Architektur gibt allenfalls einen Rahmen; nachvollziehbare Rollentests zeigen, was im Betrieb passiert.

Für die Entscheidung genügt eine einfache Aufzeichnung mit Rolle, tatsächlich verwendetem Arbeitsplatz, gewünschter Aktion, beobachtetem Ergebnis und zuständiger Person. Wenn eine Rolle nur über eine Ausweichlösung zuverlässig arbeiten kann, behandeln Sie diese Lösung als Teil des Angebotsvergleichs. Ermitteln Sie beispielsweise, wer sie einrichtet, wer sie bei einem Wechsel des Geräts wieder testet und wie lange das Team ohne sie auskommt. Kosten und Betriebsverantwortung werden so sichtbar, bevor aus einer vorläufigen Einrichtung der Alltag wird.

## So treffen Sie eine belastbare Entscheidung

Legen Sie vor der Auswahl schriftlich fest, welche Aufgaben zwingend funktionieren müssen: aktuelle Auskunft am Verkaufspunkt, nachvollziehbare Statusänderung durch das Lager, angemessene Zugriffsrechte und korrekte Geschäftsausgaben sind mögliche Beispiele. Spielen Sie diese Aufgaben mit zwei Rollen durch und halten Sie pro Aufgabe Zustand, Zeitpunkt und Ergebnis fest. Im Fall ERP-082 zählen insbesondere die Behandlung der offenen Anfrage, der Zuständigkeitswechsel nach Wiederverbindung und der Ausschluss einer vorzeitigen Zusage.

[Carat Logic](/de) beschreibt eine cloudbasierte Warenwirtschaft für Diamanten und Edelsteine, einschließlich Bestandsstatus und Memo-Vorgängen. Prüfen Sie in einer [Carat-Logic-Demo](/de/contact-us?tab=demo), wie die für Sie wichtigen Schritte mit Ihren vorgesehenen Rollen und Geräten aussehen. Verwenden Sie einen erfundenen oder anonymisierten Bestand. Lassen Sie sich offene Fragen zum Betrieb schriftlich beantworten, bevor Sie die Beobachtung aus der Demo auf Dauerbetrieb, Offline-Funktionen oder bestimmte Verfügbarkeitswerte übertragen.

## Häufige Fragen

### Ist ein Desktop-ERP immer ein Einzelplatzsystem?

Nein. Eine installierte Anwendung kann auf eine gemeinsame Datenbank im Firmennetz zugreifen. Fragen Sie getrennt nach Installation, Datenbank und Fernzugriff.

### Kann ein lokales ERP ohne Internet arbeiten?

Manche lokale Funktionen können ohne Internet verfügbar sein, wenn Anwendung und Datenbank im lokalen Netz erreichbar bleiben. Partnerdienste und Fernzugriff sind separat zu testen.

### Bedeutet Cloud, dass ich auf einer Messe offline verkaufen kann?

Nein. Eine Cloud-Bereitstellung belegt keinen Offline-Modus. Prüfen Sie mobile Verbindung, unterstützte Funktionen und den Prozess für Anfragen ohne bestätigten Bestandsstatus.

### Wie vermeide ich während eines Ausfalls eine falsche Zusage?

Kennzeichnen Sie die Anfrage als ungeprüft, bis der aktuelle Status geprüft wurde. Geben Sie ihr eine Zuständigkeit und vereinbaren Sie, wann und wie das Team zurückmeldet.

### Kann ein gehosteter Desktop alle Etikettendrucker erreichen?

Das hängt von der Umgebung, den Geräten und der Konfiguration ab. Testen Sie den tatsächlichen Druckpfad am vorgesehenen Arbeitsplatz mit Ihrem Material.

### Ist eine gemeinsame Datenbank allein genug für verlässliche Verfügbarkeit?

Nein. Auch Eingabezeitpunkt, Freigaberegeln und ältere Kopien beeinflussen, was jemand sieht. Prüfen Sie den ganzen Ablauf von der Statusänderung bis zur Auskunft.

### Ist Cloud-ERP immer günstiger?

Nein. Vergleichen Sie Angebote mit gleicher Anzahl an Nutzern und Standorten sowie demselben Funktionsumfang. Berücksichtigen Sie interne Betreuung und mögliche Unterbrechungen neben dem Preis.

### Wer ist in einer Cloud-Anwendung für die Benutzerrollen zuständig?

Der Anbieter stellt die Funktionen bereit; Ihr Unternehmen muss klären, wer Konten und Berechtigungen einrichtet, prüft und bei Rollenwechseln anpasst.

### Welche Unterbrechung soll der Pilot abdecken?

Testen Sie sowohl den Verlust einer Verbindung an einem Arbeitsplatz als auch den Ausfall eines Standorts oder des zentralen Systems. Halten Sie für jede Lage eine Zuständigkeit und den erlaubten Umgang mit Kundenanfragen fest.

### Was sollte ein Diamantenhändler in die ERP-Demo mitbringen?

Ein kleiner Testbestand, ein ausgehender Memo-Vorgang, zwei Arbeitsrollen und ein typisches Ausgabegerät genügen für einen gezielten ersten Vergleich. Formulieren Sie vorab, was als bestanden gilt.
