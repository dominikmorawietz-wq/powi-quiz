# PoWi-Quiz Live

Ein Live-Quiz für den Einstieg in eine Unterrichtseinheit und für die Sicherung an ihrem Ende, in Politik und Wirtschaft (Oberstufe Hessen), ähnlich wie Kahoot. Die Fragen erscheinen am Beamer, die Schülerinnen und Schüler antworten auf dem Handy, am Ende gibt es eine Rangliste, ein Siegertreppchen und eine Auswertung, bei welchen Aufgaben es noch hakt.

Die App läuft komplett im Browser und lässt sich kostenlos über **GitHub Pages** veröffentlichen. Man braucht keinen eigenen Server, kein Konto für die Schülerinnen und Schüler und keine App-Installation.

## So läuft eine Stunde ab

1. Die Seite am Lehrerrechner öffnen, oben **Einstieg** oder **Sicherung** wählen, dann das Halbjahr (E1 bis Q4) und beim gewünschten Quiz **„Live starten“** anklicken.
2. Am Beamer erscheinen ein QR-Code und ein Raum-Code. Die Klasse scannt den QR-Code und gibt einen Spitznamen ein.
3. Mit **„Quiz starten“** geht es los. Jede Aufgabe hat einen Timer. Sobald alle geantwortet haben oder die Zeit abgelaufen ist, wird aufgelöst (oder per Klick auf „Auflösen“).
4. Nach jeder Aufgabe erscheinen die Lösung, eine kurze **„Merke“-Erklärung** und auf Wunsch der Zwischenstand. Auf dem Handy steht jeweils „Richtig“, „Teilweise richtig“ oder „Leider falsch“ mit Punkten und Platz.
5. Am Ende zeigt die Siegerehrung die besten drei. Darunter steht die Auswertung **„Wo hakt es noch?“** mit dem Anteil richtiger Antworten je Aufgabe. Die Ergebnisse lassen sich als CSV-Datei herunterladen.

**„Nur Beamer“** startet dasselbe Quiz ohne Handys. Man löst die Aufgaben dann gemeinsam im Plenum, zum Beispiel wenn das WLAN streikt.

## Aufgabentypen

| Typ | Auf dem Handy | Punkte |
|---|---|---|
| Eine Antwort | 2 bis 4 farbige Kacheln | ja |
| Mehrere Antworten | Kacheln an- und abwählen | ja, Teilpunkte |
| Richtig oder falsch | zwei große Kacheln | ja |
| Reihenfolge | Einträge mit ▲ ▼ sortieren | ja, Teilpunkte |
| Zuordnen | Auswahlliste je Begriff | ja, Teilpunkte |
| Sortieren | jede Aussage einer Kategorie zuordnen | ja, Teilpunkte |
| Lückentext | Auswahlliste je Lücke | ja, Teilpunkte |
| Schätzfrage | Schieberegler | ja, je näher, desto mehr |
| Begriff gesucht | Begriff eintippen (kleine Tippfehler zählen als richtig) | ja |
| Positioniert euch | Skala 1 bis 5, vorne als Balkendiagramm | nein (Urteilsbildung) |
| Offene Frage | Freitext, vorne anonym als Kärtchen | nein |
| Umfrage | Bis zu vier Antworten zur Wahl, vorne als Meinungsbild in Prozent | nein |

Punkte: bis zu 1000 je Aufgabe, mit **Tempo-Bonus** für schnelle Antworten (abschaltbar) und +100 ab drei richtigen Antworten in Folge. Die Rangliste sortiert nach Punkten, bei Gleichstand nach Zahl der richtigen Antworten.

In den **Einstellungen** (unten auf der Startseite) lassen sich der Tempo-Bonus, die Bearbeitungszeit (bis „ohne Zeitlimit“), eine zufällige Reihenfolge der Fragen und der Verbindungsserver einstellen.

## Einstiegsquizze

Zu jedem Themenfeld mit Sicherungsquiz gibt es ein Einstiegsquiz (15 Quizze, 135 Aufgaben). Sie aktivieren Vorwissen aus der Sekundarstufe I und dem Alltag, erheben ein Meinungsbild (Umfrage, Positionierung) und machen mit überraschenden Zahlen neugierig (Schätzfragen). Statt „Merke“ steht nach dem Auflösen „Gut zu wissen“, am Ende heißt die Auswertung „Was wussten wir schon?“.

**Vorher-Nachher-Vergleich:** Die Positionierung („Positioniert euch“) im Einstiegsquiz ist jeweils wortgleich mit der im Sicherungsquiz derselben Einheit. Ein Foto vom Balkendiagramm am Anfang der Einheit lässt sich am Ende mit dem neuen Ergebnis vergleichen: Hat sich das Urteil der Klasse verändert?

## Enthaltene Quizze (Sicherung)

| Halbjahr | Themenfeld | Quiz |
|---|---|---|
| E1 | E1.1 | Leben und arbeiten in einer sich wandelnden Gesellschaft |
| E1 | E1.2 | Herausforderungen des sozialen Wandels für die Politik |
| E1 | E1.3 | Hineinwachsen in Gesellschaft – Politische Sozialisation |
| E1 | E1.5 (mit Bezug zu E1.2) | Migration und Integration |
| E2 | E2.1 · E2.2 | Markt, Preisbildung und Marktversagen |
| E2 | E2.1 · E2.3 | Wachstum, Lebensqualität und Nachhaltigkeit |
| Q1 | Q1.1 | Verfassung und Verfassungswirklichkeit |
| Q1 | Q1.2 | Herausforderungen der Parteiendemokratie |
| Q2 | Q2.1 | Konjunkturanalyse und Konjunkturpolitik |
| Q2 | Q2.2 | Nachhaltiges Wachstum und fairer Wettbewerb |
| Q2 | Q2.4 | Arbeitsmarkt- und Tarifpolitik |
| Q3 | Q3.1 | Internationale Konflikte und Konfliktbearbeitung |
| Q3 | Q3.2 | Globalisierung und Welthandel |
| Q4 | Q4.1 | Das politische System Europas: Vertiefung und Erweiterung |
| Q4 | Q4.2 | Chancen und Risiken der wirtschaftlichen Integration Europas |

Insgesamt 15 Quizze mit 166 Aufgaben, Stand der Fakten Dezember 2026. Grundlage ist das Kerncurriculum gymnasiale Oberstufe Politik und Wirtschaft (KCGO, Fassung vom 21.04.2026). Verbindlich sind in E1/E2 die Themenfelder 1–3, in Q1–Q3 die Themenfelder 1 und 2 (plus ein Themenfeld per Abiturerlass).

Noch ohne eigenes Quiz (verbindliches Themenfeld): E2.2 (wird in den beiden E2-Quizzen mit abgedeckt).

## Veröffentlichen mit GitHub Pages

1. Ein (öffentliches) Repository anlegen und alle Dateien dieses Ordners hochladen.
2. Im Repository: **Settings → Pages → Build and deployment → Source: „Deploy from a branch“**, Branch `main`, Ordner `/ (root)`, speichern.
3. Nach ein bis zwei Minuten ist die Seite unter `https://<benutzername>.github.io/<repository>/` erreichbar. Diese Adresse am Lehrerrechner öffnen; den QR-Code für die Klasse erzeugt die App selbst.

## Wie die Verbindung funktioniert und was mit den Daten passiert

GitHub Pages kann nur fertige Seiten ausliefern, aber keine Nachrichten zwischen Geräten weiterleiten. Dafür nutzt die App einen **öffentlichen MQTT-Relay-Server** (Standard: HiveMQ, alternativ EMQX oder Mosquitto). Beamer und Handys tauschen darüber kurze Nachrichten aus (Spitzname, gewählte Antwort, Punktestand). Diese Nachrichten:

- laufen verschlüsselt (WSS) und nur unter einem zufälligen Raum-Code,
- werden nicht dauerhaft gespeichert: Den letzten Spielstand löscht die App beim Beenden,
- enthalten keine echten Namen, wenn die Klasse wie vorgesehen Spitznamen nutzt.

Unpassende Spitznamen lassen sich in der Lobby antippen und entfernen.

**Falls es im Schul-WLAN nicht klappt:** Manche Schulfilter sperren die Ports 8884/8084/8081. Dann in den Einstellungen einen anderen Server wählen. Die App wechselt in der Lobby nach 8 Sekunden ohne Verbindung auch selbst. Schülerinnen und Schüler können außerdem mobile Daten nutzen. Als Notlösung gibt es den Modus „Nur Beamer“.

## Als App auf dem Desktop

Die Seite ist eine installierbare Web-App. In **Chrome** oder **Edge** die Adresse öffnen und rechts in der Adressleiste auf das Symbol „App installieren“ klicken (Edge: alternativ Menü „…“ → Apps → „Diese Website als App installieren“). Danach liegt „PoWi-Quiz“ mit eigenem Symbol auf dem Desktop und im Startmenü und öffnet sich in einem eigenen Fenster. Neue Quizze kommen automatisch an, weil die App immer zuerst die aktuelle Version aus dem Netz lädt.

## Testen ohne Internet

`index.html?local=1` öffnen, Quiz live starten und den Beitrittslink in weiteren Tabs **desselben Browsers** öffnen. Jeder Tab spielt dann ein Handy (Kommunikation über `BroadcastChannel`, kein Server nötig).

## Eigene Quizze ergänzen

Jedes Quiz ist ein Eintrag in `quizzes/*.js`. Der Aufbau und alle Aufgabentypen sind am Anfang von `quizzes/_library.js` beschrieben. Ein Beispiel für eine Lückentext-Aufgabe:

```js
{ type: 'cloze', q: 'Ergänzt den Lückentext.',
  text: 'Der [[Bundestag|Bundesrat|Bundespräsident]] wählt die Kanzlerin oder den Kanzler.',
  info: 'Art. 63 GG.' }
```

Die erste Option in `[[...]]` ist die richtige. Die App mischt die Optionen.

Ein Quiz wird zum Einstiegsquiz, wenn es das Feld `phase: 'einstieg'` hat (ohne das Feld gilt es als Sicherung). Die Einstiegsquizze stehen in `quizzes/einstieg.js`.

Neue Dateien in `index.html` als `<script>` eintragen. Alternativ lässt sich ein Quiz als JSON-Datei über **Einstellungen → Eigenes Quiz importieren** laden; es bleibt dann nur in diesem Browser gespeichert.

## Gestaltung und Bilder

Das Titelbild und die Farbwelt stammen aus **Canva** (KI-Bildgenerierung, Aquarell-Stil). Die Bilder liegen in `assets/`:

- `titel.jpg` (Startseite, Beitrittsseite auf dem Handy)
- `e1.jpg`, `e2.jpg`, `q1.jpg`, `q2.jpg`, `q3.jpg`, `q4.jpg` (Kopfbilder der Quizkarten je Halbjahr)

Fehlt ein Bild, zeigt die App stattdessen einen Farbverlauf in der Halbjahresfarbe. Bilder im Format 16:9, ab etwa 1600 px Breite.

## Technik

Reines HTML, CSS und JavaScript, ohne Build-Schritt. Mitgelieferte Bibliotheken in `vendor/`: [MQTT.js](https://github.com/mqttjs/MQTT.js) (MIT) und [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT). Schriften in `fonts/`: Baloo 2 und Nunito (SIL Open Font License).
