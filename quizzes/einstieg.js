/*
  Einstiegsquizze (phase: 'einstieg')
  Ziel: Vorwissen aktivieren, Meinungsbild erheben, neugierig machen.
  Die Positionierung (scale) ist jeweils dieselbe wie im Sicherungsquiz derselben Einheit:
  So lässt sich am Ende der Einheit ein Vorher-Nachher-Vergleich ziehen.
*/
const VN = 'Vorher-Nachher: Dieselbe Positionierung kommt am Ende der Einheit im Sicherungsquiz noch einmal. Ein Foto vom Ergebnis machen!';
const SKALA = { left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 };

// ------------------------------------------------------------------ E1
POWI.add({
  id: 'e1-1-ein', phase: 'einstieg', halbjahr: 'E1', kc: 'E1.1',
  title: 'Leben und arbeiten in einer sich wandelnden Gesellschaft',
  subtitle: 'Einstieg: Arbeitswelt von morgen, Alterung, Ungleichheit',
  questions: [
    { type: 'poll', q: 'Wie stellt ihr euch euer Arbeitsleben mit 30 vor?',
      options: ['Feste Stelle, Vollzeit, ein Arbeitgeber', 'Teilzeit oder flexible Arbeitszeiten', 'Selbstständig oder eigenes Start-up', 'Mehrere Jobs und Projekte gleichzeitig'],
      info: 'Darauf kommen wir zurück: Wie verändern Digitalisierung und Wertewandel die Arbeitswelt – und welche Modelle sind realistisch?' },
    { type: 'estimate', q: 'Wie viel Prozent der Menschen in Deutschland sind 67 Jahre oder älter?', min: 0, max: 50, step: 1, correct: 20, tolerance: 3, unit: '%',
      info: 'Rund jede fünfte Person (Destatis, 2024: 20 %). Bis 2035 wird es schon jede vierte sein: Bis Ende der 2030er-Jahre gehen die geburtenstarken Jahrgänge der Babyboomer in Rente.' },
    { type: 'tf', q: 'In Deutschland leben heute mehr Menschen über 65 Jahre als unter 20 Jahre.',
      correct: true, info: 'Rund 19 Millionen Menschen sind 65 oder älter, deutlich weniger sind jünger als 20 (Destatis). Folgen: Fachkräftemangel, Druck auf Rente und Pflege.' },
    { type: 'single', q: 'Wie viel vom gesamten Vermögen in Deutschland besitzen die reichsten 10 % der Haushalte?',
      options: ['rund ein Fünftel', 'rund ein Drittel', 'mehr als die Hälfte', 'rund 90 %'],
      correct: 2, info: 'Laut Bundesbank deutlich mehr als die Hälfte des Nettovermögens. Die ärmere Hälfte der Haushalte besitzt zusammen nur rund 1 %.' },
    { type: 'single', q: 'Welchen dieser Berufe gab es vor 20 Jahren so noch nicht?',
      options: ['Social-Media-Manager/in', 'Mechatroniker/in', 'Altenpfleger/in', 'Bankkaufmann/-frau'],
      correct: 0, info: 'Die Arbeitswelt wandelt sich schnell: Neue Berufe entstehen, andere verändern sich durch Digitalisierung und KI stark.' },
    { type: 'cloze', q: 'Ergänzt die Aussagen zur Arbeitswelt.',
      text: 'Rund [[drei Viertel|ein Viertel|die Hälfte]] der Erwerbstätigen in Deutschland arbeiten im Dienstleistungsbereich, nur etwa [[1 %|10 %|25 %]] in der Land- und Forstwirtschaft.',
      info: 'Strukturwandel: von der Agrar- über die Industrie- zur Dienstleistungs- und Wissensgesellschaft.' },
    { type: 'text', q: 'Wie heißt die Veränderung der Bevölkerung durch wenige Geburten und eine steigende Lebenserwartung? (… Wandel)',
      accept: ['demografischer Wandel', 'demographischer Wandel'], info: 'Der demografische Wandel ist eine der großen Herausforderungen dieses Halbjahres.' },
    { type: 'scale', q: 'Positioniert euch: Die Digitalisierung bringt meiner Generation auf dem Arbeitsmarkt mehr Chancen als Risiken.', ...SKALA, info: VN },
    { type: 'open', q: 'Was bedeutet für euch „soziale Ungleichheit“? Nennt ein Beispiel aus dem Alltag.' }
  ]
});

POWI.add({
  id: 'e1-2b-ein', phase: 'einstieg', halbjahr: 'E1', kc: 'E1.2',
  title: 'Herausforderungen des sozialen Wandels für die Politik',
  subtitle: 'Einstieg: Wer ist zuständig? Wie wird ein Problem zur Politik?',
  questions: [
    { type: 'poll', q: 'Welches Problem sollte die Politik in Deutschland zuerst angehen?',
      options: ['Bildung und Schulen', 'Rente und Pflege', 'Wohnen und Mieten', 'Klimaschutz'],
      info: 'Welches Problem auf die politische Tagesordnung kommt, hängt von Aufmerksamkeit, Interessen und Macht ab. Das untersucht der Politikzyklus.' },
    { type: 'single', q: 'Wer ist in Deutschland für die Schulen zuständig?',
      options: ['die Bundesländer', 'der Bund', 'die Europäische Union', 'jede Schule selbst'],
      correct: 0, info: 'Bildung ist Ländersache (Kulturhoheit). Die Kommunen sind Schulträger und kümmern sich um Gebäude und Ausstattung.' },
    { type: 'sort', q: 'Wer entscheidet darüber – der Bund oder das Land?',
      categories: ['Bund', 'Land'],
      items: [
        ['Höhe des Kindergeldes', 0],
        ['Lehrpläne für die Schulen', 1],
        ['Elterngeld', 0],
        ['Termine der Sommerferien', 1],
        ['Regeln für die Einbürgerung', 0],
        ['Ablauf der Abiturprüfungen', 1]
      ], info: 'Viele soziale Leistungen regelt der Bund, Bildung die Länder. Das erklärt manche Unterschiede zwischen Hessen und anderen Ländern.' },
    { type: 'tf', q: 'Frauen und Männer verdienen in Deutschland pro Stunde im Durchschnitt gleich viel.',
      correct: false, info: 'Unbereinigt verdienen Frauen pro Stunde rund 16 % weniger (Destatis). Woran das liegt, klären wir in der Einheit.' },
    { type: 'multi', q: 'Welche dieser Leistungen bekommen Familien in Deutschland vom Staat?',
      options: ['Kindergeld', 'Elterngeld', 'Kinderzuschlag für Familien mit geringem Einkommen', 'Kostenloser Führerschein für alle 17-Jährigen'],
      correct: [0, 1, 2], info: 'Familienpolitik soll Familien finanziell entlasten und die Vereinbarkeit von Familie und Beruf verbessern.' },
    { type: 'estimate', q: 'Wie viel Kindergeld gibt es 2026 pro Kind und Monat?', min: 0, max: 500, step: 1, correct: 259, tolerance: 15, unit: '€',
      info: 'Seit Januar 2026 sind es 259 € pro Kind und Monat (2025: 255 €), unabhängig vom Einkommen.' },
    { type: 'order', q: 'Wie wird aus einem Problem Politik? Bringt die Schritte in eine sinnvolle Reihenfolge.',
      items: ['Viele Eltern finden keinen Kita-Platz', 'Medien berichten über das Problem', 'Parteien greifen das Thema auf', 'Ein Gesetz wird beschlossen', 'Kitas werden ausgebaut'],
      info: 'So ähnlich beschreibt der Politikzyklus, wie aus einem Problem Politik wird.' },
    { type: 'scale', q: 'Positioniert euch: Der Besuch einer Kita sollte ab drei Jahren verpflichtend sein.', ...SKALA, info: VN },
    { type: 'open', q: 'Welche Veränderung in der Gesellschaft merkt ihr in eurem Alltag am stärksten?' }
  ]
});

POWI.add({
  id: 'e1-3-ein', phase: 'einstieg', halbjahr: 'E1', kc: 'E1.3',
  title: 'Hineinwachsen in Gesellschaft – Politische Sozialisation',
  subtitle: 'Einstieg: Was prägt uns – Familie, Freunde, Schule, Social Media?',
  questions: [
    { type: 'poll', q: 'Wer hat eure Sicht auf Politik bisher am stärksten geprägt?',
      options: ['Familie', 'Freundinnen und Freunde', 'Schule', 'Social Media und andere Medien'],
      info: 'Familie, Peergroup, Schule und Medien sind Sozialisationsinstanzen. Wie stark welche wirkt, klären wir in der Einheit.' },
    { type: 'scale', q: 'Positioniert euch: Meine politischen Einstellungen sind stark von meiner Familie geprägt.', ...SKALA, info: VN },
    { type: 'match', q: 'Wo findet hier politische Sozialisation statt? Ordnet zu.',
      pairs: [
        ['Am Esstisch wird über die Nachrichten diskutiert', 'Familie'],
        ['Im Unterricht wird eine Pro-und-Contra-Debatte geübt', 'Schule'],
        ['Die Clique geht gemeinsam zu einer Klimademo', 'Peergroup'],
        ['Der Algorithmus schlägt immer ähnliche Clips vor', 'Soziale Medien']
      ], info: 'Sozialisation geschieht oft nebenbei – nicht nur dort, wo es um Politik geht.' },
    { type: 'tf', q: 'Laut Shell-Jugendstudie 2024 bezeichnet sich rund die Hälfte der Jugendlichen als politisch interessiert.',
      correct: true, info: 'Rund 50 % der 12- bis 25-Jährigen. Anfang der 2000er-Jahre war es nur etwa ein Drittel.' },
    { type: 'estimate', q: 'Wie viele Stunden am Tag verbringen Jugendliche (12–19 Jahre) im Schnitt am Smartphone?', min: 0, max: 10, step: 0.5, correct: 4, tolerance: 1, unit: 'Stunden',
      info: 'Laut JIM-Studie 2025 zeigt die Bildschirmzeit-Anzeige im Schnitt 231 Minuten am Tag, also fast vier Stunden. 2024 waren es noch rund 200 Minuten.' },
    { type: 'single', q: 'Wann ist Sozialisation abgeschlossen?',
      options: ['Nie – sie dauert das ganze Leben', 'mit dem Schulabschluss', 'mit dem 18. Geburtstag', 'mit dem Auszug von zu Hause'],
      correct: 0, info: 'Man unterscheidet primäre (Familie), sekundäre (z. B. Schule) und tertiäre Sozialisation (z. B. Beruf).' },
    { type: 'cloze', q: 'Ergänzt die Altersgrenzen fürs Wählen.',
      text: 'Bei der Europawahl 2024 durfte man ab [[16|18|14]] Jahren wählen, bei der Bundestagswahl und bei der hessischen Landtagswahl ab [[18|16|21]] Jahren.',
      info: 'Ob das Wahlalter allgemein auf 16 sinken soll, ist politisch umstritten.' },
    { type: 'text', q: 'Wie nennt man den Prozess, in dem Menschen die Werte, Normen und Rollen ihrer Gesellschaft erlernen?',
      accept: ['Sozialisation'], info: 'Sozialisation ist keine bloße Anpassung: Menschen setzen sich aktiv mit ihrer Umwelt auseinander.' },
    { type: 'open', q: 'Welche Werte habt ihr von zu Hause mitbekommen – und welche seht ihr anders?' }
  ]
});

POWI.add({
  id: 'e1-2-ein', phase: 'einstieg', halbjahr: 'E1', kc: 'E1.5',
  title: 'Migration und Integration',
  subtitle: 'Einstieg: Gründe für Migration, Staatsangehörigkeit, Bilder im Kopf',
  questions: [
    { type: 'scale', q: 'Positioniert euch: Deutschland ist ein Einwanderungsland – und sollte das auch offensiv sagen.', ...SKALA, info: VN },
    { type: 'estimate', q: 'Wie viel Prozent der Menschen in Deutschland haben eine Einwanderungsgeschichte (selbst eingewandert oder beide Eltern)?', min: 0, max: 60, step: 1, correct: 26, tolerance: 4, unit: '%',
      info: 'Gut ein Viertel: 26 % bzw. 21,8 Millionen Menschen (Destatis, Mikrozensus 2025). Nach der älteren, weiteren Definition „Migrationshintergrund“ sind es rund 31 %.' },
    { type: 'poll', q: 'Was ist eurer Einschätzung nach der häufigste Grund, nach Deutschland zu kommen?',
      options: ['Krieg und Verfolgung', 'Arbeit und bessere Lebensbedingungen', 'Familie', 'Studium und Ausbildung'],
      info: 'Viele Menschen kommen aus anderen EU-Staaten zum Arbeiten. Flucht ist nur ein Teil der Migration – in der Öffentlichkeit aber oft der sichtbarste.' },
    { type: 'sort', q: 'Push- oder Pull-Faktor?',
      categories: ['Push (drückt weg)', 'Pull (zieht an)'],
      items: [
        ['Krieg im Heimatland', 0],
        ['Gute Jobchancen', 1],
        ['Dürre und Ernteausfälle', 0],
        ['Familienangehörige leben bereits dort', 1],
        ['Politische Verfolgung', 0],
        ['Sichere, demokratische Verhältnisse', 1]
      ], info: 'Push-Faktoren drängen Menschen aus ihrer Heimat, Pull-Faktoren machen ein Zielland attraktiv.' },
    { type: 'tf', q: 'Wer in Deutschland geboren wird, ist automatisch deutsch.',
      correct: false, info: 'Nur wenn ein Elternteil deutsch ist oder seit mindestens fünf Jahren rechtmäßig in Deutschland lebt (seit 2024, vorher acht Jahre).' },
    { type: 'single', q: 'Wie viele Jahre muss man in der Regel in Deutschland gelebt haben, um eingebürgert zu werden?',
      options: ['5 Jahre', '3 Jahre', '8 Jahre', '10 Jahre'],
      correct: 0, info: 'Seit 2024 fünf statt acht Jahre; dazu kommen u. a. Sprachkenntnisse und eigener Lebensunterhalt. Die Einbürgerung nach drei Jahren wurde 2025 wieder abgeschafft.' },
    { type: 'match', q: 'Ordnet die Begriffe zu.',
      pairs: [
        ['Asyl', 'Schutz für politisch Verfolgte (Art. 16a GG)'],
        ['Arbeitsmigration', 'Zuwanderung, um hier zu arbeiten'],
        ['Integration', 'Gleichberechtigte Teilhabe am Leben in der Gesellschaft'],
        ['Einbürgerung', 'Erwerb der deutschen Staatsangehörigkeit']
      ], info: 'Diese Begriffe werden in Debatten oft vermischt. Genau unterscheiden lohnt sich!' },
    { type: 'open', q: 'Was gehört für euch zu gelungener Integration?' }
  ]
});

// ------------------------------------------------------------------ E2
POWI.add({
  id: 'e2-1-ein', phase: 'einstieg', halbjahr: 'E2', kc: 'E2.1 · E2.2',
  title: 'Markt, Preisbildung und Marktversagen',
  subtitle: 'Einstieg: Wer bekommt knappe Güter? Wann soll der Staat eingreifen?',
  questions: [
    { type: 'poll', q: 'Konzertkarten sind ausverkauft und werden für das Dreifache weiterverkauft. Was findet ihr?',
      options: ['Fair – so funktioniert der Markt', 'Unfair – der Weiterverkauf sollte begrenzt werden', 'Der Veranstalter hätte teurer verkaufen sollen', 'Eine Verlosung wäre gerechter'],
      info: 'Wer bekommt ein knappes Gut? Der Preis entscheidet – oder andere Regeln. Das ist die Frage nach den Funktionen des Preises.' },
    { type: 'order', q: 'Im Sommer sind Erdbeeren billig. Bringt die Wirkungskette in die richtige Reihenfolge.',
      items: ['Im Sommer reifen viele Erdbeeren', 'Das Angebot steigt stark', 'Händler wollen ihre Ware loswerden', 'Der Preis sinkt'],
      info: 'Im Marktmodell bestimmen Angebot und Nachfrage gemeinsam den Preis.' },
    { type: 'tf', q: 'Wenn der Preis eines Gutes steigt, wird davon in der Regel weniger nachgefragt.',
      correct: true, info: 'Das „Gesetz der Nachfrage“. Ausnahmen gibt es z. B. bei Luxusgütern, die gerade wegen ihres hohen Preises gekauft werden.' },
    { type: 'sort', q: 'Wie viele Anbieter gibt es auf diesem Markt?',
      categories: ['viele', 'wenige', 'einen'],
      items: [
        ['Bäckereien in einer Großstadt', 0],
        ['Mobilfunknetze in Deutschland', 1],
        ['Schienennetz in Deutschland', 2],
        ['Obststände auf dem Wochenmarkt', 0],
        ['Mineralölkonzerne an Tankstellen', 1],
        ['Wasserversorgung in einer Stadt', 2]
      ], info: 'Fachbegriffe: Polypol (viele), Oligopol (wenige), Monopol (einer). Je weniger Anbieter, desto größer ihre Marktmacht.' },
    { type: 'estimate', q: 'Wie viel kostet das Deutschlandticket 2026 pro Monat?', min: 0, max: 150, step: 1, correct: 63, tolerance: 5, unit: '€',
      info: 'Start 2023 mit 49 €, 2025 waren es 58 €, seit Januar 2026 63 €, ab 2027 66,80 €. Der Preis wird politisch festgelegt – er ist kein Marktpreis.' },
    { type: 'single', q: 'Der Staat legt für Mieten eine Obergrenze unter dem Marktpreis fest. Was passiert kurzfristig?',
      options: ['Mehr Menschen wollen eine Wohnung, als angeboten werden', 'Es werden sofort mehr Wohnungen gebaut', 'Die Nachfrage nach Wohnungen sinkt', 'Es ändert sich nichts'],
      correct: 0, info: 'Ein Höchstpreis unter dem Gleichgewichtspreis führt zu einem Nachfrageüberhang. Beispiel: die Diskussion um die Mietpreisbremse.' },
    { type: 'text', q: 'Wie heißt der Preis, bei dem die angebotene und die nachgefragte Menge genau gleich groß sind?',
      accept: ['Gleichgewichtspreis', 'Marktgleichgewicht'], info: 'Am Gleichgewichtspreis wird der Markt „geräumt“: Niemand bleibt auf Ware sitzen, niemand geht leer aus, der den Preis zahlen will.' },
    { type: 'scale', q: 'Positioniert euch: Der Staat sollte stärker in Märkte eingreifen, etwa bei Mieten oder Energiepreisen.', ...SKALA, info: VN },
    { type: 'open', q: 'Wo erlebt ihr im Alltag, dass ein Markt nicht gut funktioniert?' }
  ]
});

POWI.add({
  id: 'e2-2-ein', phase: 'einstieg', halbjahr: 'E2', kc: 'E2.1 · E2.3',
  title: 'Wachstum, Lebensqualität und Nachhaltigkeit',
  subtitle: 'Einstieg: Was ist Wohlstand? Was misst das BIP – und was nicht?',
  questions: [
    { type: 'poll', q: 'Was macht für euch ein gutes Leben am meisten aus?',
      options: ['Geld und Wohlstand', 'Gesundheit', 'Freundschaft und Familie', 'Freizeit und Freiheit'],
      info: 'Wohlstand ist mehr als Einkommen. Ob das Bruttoinlandsprodukt Lebensqualität messen kann, untersuchen wir in dieser Einheit.' },
    { type: 'cloze', q: 'Was misst das Bruttoinlandsprodukt (BIP)?',
      text: 'Das BIP misst den Wert aller [[Waren und Dienstleistungen|Steuereinnahmen|Exporte]], die in einem Jahr [[im Inland|weltweit|von Deutschen]] hergestellt werden.',
      info: 'Das BIP ist die wichtigste Kennzahl für Wirtschaftswachstum.' },
    { type: 'tf', q: 'Ein schwerer Autounfall lässt das BIP steigen.',
      correct: true, info: 'Reparatur, Abschleppdienst und Behandlung sind bezahlte Leistungen und erhöhen das BIP. Mehr Wohlstand bedeutet das nicht.' },
    { type: 'multi', q: 'Was erfasst das BIP NICHT?',
      options: ['Unbezahlte Hausarbeit und Pflege in der Familie', 'Ehrenamtliche Arbeit', 'Der Kauf eines neuen Autos', 'Umweltschäden als Verlust'],
      correct: [0, 1, 3], info: 'Deshalb gibt es alternative Wohlstandsindikatoren, z. B. den Nationalen Wohlfahrtsindex oder den Human Development Index.' },
    { type: 'estimate', q: 'Wie viele Tonnen CO₂ (genauer: CO₂-Äquivalente) verursacht ein Mensch in Deutschland im Schnitt pro Jahr?', min: 0, max: 30, step: 0.5, correct: 10, tolerance: 2, unit: 't',
      info: 'Knapp 10 Tonnen: laut Umweltbundesamt 9,8 Tonnen, erstmals unter 10. Klimaverträglich wäre langfristig deutlich weniger als 1 Tonne pro Person.' },
    { type: 'single', q: 'Bis wann soll Deutschland laut Klimaschutzgesetz treibhausgasneutral sein?',
      options: ['2045', '2030', '2050', '2060'],
      correct: 0, info: 'Das Ziel wurde 2021 nach einem Urteil des Bundesverfassungsgerichts von 2050 auf 2045 vorgezogen.' },
    { type: 'match', q: 'Ordnet die Begriffe zu.',
      pairs: [
        ['Ökologische Nachhaltigkeit', 'Natürliche Lebensgrundlagen erhalten'],
        ['Ökonomische Nachhaltigkeit', 'Wohlstand und Arbeitsplätze dauerhaft sichern'],
        ['Soziale Nachhaltigkeit', 'Gerechte Teilhabe für heutige und künftige Generationen'],
        ['Externe Kosten', 'Schäden, die nicht der Verursacher bezahlt']
      ], info: 'Nachhaltigkeit hat drei Dimensionen, die oft in Konflikt geraten.' },
    { type: 'scale', q: 'Positioniert euch: Wirtschaftswachstum und wirksamer Klimaschutz sind miteinander vereinbar.', ...SKALA, info: VN },
    { type: 'open', q: 'Woran würdet ihr erkennen, dass es einem Land gut geht – ohne auf Geld zu schauen?' }
  ]
});

// ------------------------------------------------------------------ Q1
POWI.add({
  id: 'q1-1-ein', phase: 'einstieg', halbjahr: 'Q1', kc: 'Q1.1',
  title: 'Verfassung und Verfassungswirklichkeit',
  subtitle: 'Einstieg: Was steht im Grundgesetz? Wer hat die Macht?',
  questions: [
    { type: 'poll', q: 'Wer hat in Deutschland politisch am meisten Macht?',
      options: ['Bundeskanzler/in', 'Bundestag', 'Bundesverfassungsgericht', 'Bundespräsident/in'],
      info: 'Das Grundgesetz verteilt die Macht bewusst auf mehrere Organe (Gewaltenteilung). Wie das in der Praxis aussieht, klären wir in der Einheit.' },
    { type: 'estimate', q: 'In welchem Jahr ist das Grundgesetz in Kraft getreten?', min: 1900, max: 2000, step: 1, correct: 1949, tolerance: 0, unit: '',
      info: 'Am 23. Mai 1949. Es war als Provisorium gedacht und gilt seit 1990 für das wiedervereinigte Deutschland.' },
    { type: 'cloze', q: 'Ergänzt Artikel 1 des Grundgesetzes.',
      text: 'Die [[Würde des Menschen|Freiheit des Einzelnen|Einheit der Nation]] ist unantastbar.',
      info: 'Art. 1 GG ist eine bewusste Antwort auf die Verbrechen des Nationalsozialismus.' },
    { type: 'sort', q: 'Steht das als Grundrecht im Grundgesetz?',
      categories: ['steht im GG', 'steht nicht im GG'],
      items: [
        ['Meinungsfreiheit', 0],
        ['Recht auf schnelles Internet', 1],
        ['Versammlungsfreiheit', 0],
        ['Recht auf einen Arbeitsplatz', 1],
        ['Gleichberechtigung von Männern und Frauen', 0],
        ['Recht auf eine Wohnung', 1]
      ], info: 'Soziale Rechte wie Arbeit oder Wohnung sind keine einklagbaren Grundrechte. Das Sozialstaatsprinzip (Art. 20 GG) verpflichtet den Staat aber zu sozialem Ausgleich.' },
    { type: 'match', q: 'Ordnet den Verfassungsorganen ihre Aufgabe zu.',
      pairs: [
        ['Bundestag', 'Beschließt Gesetze und wählt die Bundeskanzlerin oder den Bundeskanzler'],
        ['Bundesrat', 'Die Länder wirken an der Gesetzgebung mit'],
        ['Bundesverfassungsgericht', 'Prüft, ob Gesetze mit dem Grundgesetz vereinbar sind'],
        ['Bundespräsident/in', 'Unterzeichnet Gesetze und vertritt den Staat nach außen']
      ], info: 'Wie diese Organe zusammenarbeiten – und sich gegenseitig kontrollieren – ist Thema der Einheit.' },
    { type: 'tf', q: 'Das Grundgesetz kann mit einfacher Mehrheit im Bundestag geändert werden.',
      correct: false, info: 'Nötig sind zwei Drittel im Bundestag und zwei Drittel im Bundesrat. Einige Grundsätze sind durch die „Ewigkeitsklausel“ (Art. 79 Abs. 3) gar nicht änderbar.' },
    { type: 'single', q: 'Wer kann beim Bundesverfassungsgericht eine Verfassungsbeschwerde einlegen?',
      options: ['Jede Person, die sich in ihren Grundrechten verletzt sieht', 'nur Abgeordnete des Bundestages', 'nur die Bundesländer', 'nur andere Gerichte'],
      correct: 0, info: 'Die Verfassungsbeschwerde ist ein Bürgerrecht. Die meisten Beschwerden scheitern allerdings schon an der Zulassung.' },
    { type: 'scale', q: 'Positioniert euch: Das Bundesverfassungsgericht sollte sich bei politischen Streitfragen stärker zurückhalten.', ...SKALA, info: VN },
    { type: 'open', q: 'Welches Grundrecht ist euch persönlich am wichtigsten – und warum?' }
  ]
});

POWI.add({
  id: 'q1-2-ein', phase: 'einstieg', halbjahr: 'Q1', kc: 'Q1.2',
  title: 'Herausforderungen der Parteiendemokratie',
  subtitle: 'Einstieg: Parteien, Wahlen, Beteiligung – und was ihr davon haltet',
  questions: [
    { type: 'poll', q: 'Könntet ihr euch vorstellen, in einer Partei mitzumachen?',
      options: ['Ja, auf jeden Fall', 'Vielleicht', 'Eher nicht', 'Auf keinen Fall'],
      info: 'Nur ein kleiner Teil der Wahlberechtigten ist Mitglied einer Partei; seit 1990 hat sich die Zahl der Parteimitglieder etwa halbiert. Trotzdem wirken die Parteien laut Grundgesetz an der politischen Willensbildung mit.' },
    { type: 'estimate', q: 'Wie hoch war die Wahlbeteiligung bei der Bundestagswahl 2025?', min: 40, max: 100, step: 0.5, correct: 82.5, tolerance: 2, unit: '%',
      info: '82,5 % (2021: 76,4 %) – so hoch wie seit 1987 nicht mehr.' },
    { type: 'tf', q: 'Mit der Erststimme wird entschieden, wie viele Sitze eine Partei im Bundestag bekommt.',
      correct: false, info: 'Entscheidend ist die Zweitstimme. Mit der Erststimme wählt man eine Person im eigenen Wahlkreis.' },
    { type: 'match', q: 'Ordnet die Begriffe zu.',
      pairs: [
        ['Fünf-Prozent-Hürde', 'Parteien mit weniger Zweitstimmen bekommen meist keine Sitze'],
        ['Koalition', 'Bündnis von Parteien, um eine Regierung zu bilden'],
        ['Opposition', 'Parteien im Parlament, die nicht an der Regierung beteiligt sind'],
        ['Fraktion', 'Zusammenschluss der Abgeordneten einer Partei im Parlament']
      ], info: 'Ausnahme von der Fünf-Prozent-Hürde: Wer mindestens drei Wahlkreise gewinnt, zieht trotzdem ein (Grundmandatsklausel).' },
    { type: 'multi', q: 'Was dürft ihr mit 16 Jahren politisch schon tun?',
      options: ['An einer Demonstration teilnehmen', 'Eine Petition an den Bundestag richten', 'Bei der Bundestagswahl wählen', 'Mitglied einer Partei werden'],
      correct: [0, 1, 3], info: 'Petitionen kann jede Person einreichen, unabhängig vom Alter. Parteien nehmen meist ab 14 oder 16 Jahren Mitglieder auf.' },
    { type: 'single', q: 'Welche Parteien bilden seit 2025 die Bundesregierung?',
      options: ['CDU/CSU und SPD', 'CDU/CSU und Grüne', 'SPD, Grüne und FDP', 'CDU/CSU und FDP'],
      correct: 0, info: 'Nach der Bundestagswahl 2025 bildeten CDU/CSU und SPD eine Koalition, Bundeskanzler wurde Friedrich Merz.' },
    { type: 'cloze', q: 'Ergänzt Artikel 21 des Grundgesetzes.',
      text: 'Die Parteien wirken bei der [[politischen Willensbildung|Rechtsprechung|Verwaltung]] des Volkes mit.',
      info: 'Parteien haben im Grundgesetz eine eigene Stellung – und können vom Bundesverfassungsgericht verboten werden, wenn sie die Demokratie bekämpfen.' },
    { type: 'scale', q: 'Positioniert euch: Das Wahlalter für Bundestagswahlen sollte auf 16 Jahre gesenkt werden.', ...SKALA, info: VN },
    { type: 'open', q: 'Was müssten Parteien tun, damit sich mehr junge Menschen für sie interessieren?' }
  ]
});

// ------------------------------------------------------------------ Q2
POWI.add({
  id: 'q2-1-ein', phase: 'einstieg', halbjahr: 'Q2', kc: 'Q2.1',
  title: 'Konjunkturanalyse und Konjunkturpolitik',
  subtitle: 'Einstieg: Wie geht es der Wirtschaft – und wer kann etwas tun?',
  questions: [
    { type: 'poll', q: 'Wie schätzt ihr die wirtschaftliche Lage in Deutschland gerade ein?',
      options: ['sehr gut', 'eher gut', 'eher schlecht', 'sehr schlecht'],
      info: 'Ob das Bauchgefühl stimmt, prüfen wir mit Konjunkturindikatoren wie BIP-Wachstum, Arbeitslosenquote und ifo-Geschäftsklima.' },
    { type: 'estimate', q: 'Wie hoch war die Inflationsrate in Deutschland im Rekordjahr 2022?', min: 0, max: 20, step: 0.1, correct: 6.9, tolerance: 1, unit: '%',
      info: 'Nach heutiger Berechnung 6,9 % (Basisjahr 2020); damals wurden zunächst 7,9 % gemeldet, das zählt auch als richtig. Der höchste Wert seit Jahrzehnten, vor allem wegen stark gestiegener Energiepreise nach Russlands Angriff auf die Ukraine.' },
    { type: 'order', q: 'Bringt die Phasen des Konjunkturzyklus in die richtige Reihenfolge, beginnend mit dem Aufschwung.',
      items: ['Aufschwung', 'Hochkonjunktur (Boom)', 'Abschwung', 'Tiefstand (Rezession)'],
      info: 'Danach beginnt ein neuer Aufschwung. In der Wirklichkeit sind die Phasen unterschiedlich lang und nicht immer klar abgrenzbar.' },
    { type: 'tf', q: 'Die deutsche Wirtschaftsleistung ist 2023 und 2024 geschrumpft.',
      correct: true, info: 'Nach aktuellem Stand sank das BIP 2023 um 0,9 % und 2024 um 0,5 % (Destatis). 2025 gab es wieder ein kleines Plus von 0,2 %.' },
    { type: 'sort', q: 'Wer macht das: die Bundesregierung oder die Europäische Zentralbank?',
      categories: ['Bundesregierung', 'EZB'],
      items: [
        ['Den Leitzins senken', 1],
        ['Ein Investitionsprogramm für Brücken und Schienen', 0],
        ['Steuern senken', 0],
        ['Staatsanleihen am Markt kaufen', 1],
        ['Eine Kaufprämie für E-Autos', 0],
        ['Für stabile Preise im Euroraum sorgen', 1]
      ], info: 'Fiskalpolitik (Staatshaushalt) macht die Regierung, Geldpolitik die unabhängige EZB.' },
    { type: 'single', q: 'Welcher Indikator zeigt früh an, wie sich die Konjunktur entwickeln wird?',
      options: ['ifo-Geschäftsklimaindex', 'Arbeitslosenquote', 'Zahl der Insolvenzen', 'Steuereinnahmen des Vorjahres'],
      correct: 0, info: 'Das ifo-Geschäftsklima beruht auf Erwartungen von Unternehmen (Frühindikator). Arbeitslosigkeit und Insolvenzen reagieren erst später (Spätindikatoren).' },
    { type: 'text', q: 'Wie nennt man einen allgemeinen Anstieg des Preisniveaus?',
      accept: ['Inflation', 'Teuerung'], info: 'Das Ziel der EZB: Inflation von 2 % auf mittlere Sicht.' },
    { type: 'scale', q: 'Positioniert euch: Die Schuldenbremse sollte für Zukunftsinvestitionen (Bildung, Klima, Digitalisierung) weiter gelockert werden.', ...SKALA, info: VN },
    { type: 'open', q: 'Woran merkt ihr oder eure Familie im Alltag, wie es der Wirtschaft geht?' }
  ]
});

POWI.add({
  id: 'q2-2-ein', phase: 'einstieg', halbjahr: 'Q2', kc: 'Q2.2',
  title: 'Nachhaltiges Wachstum und fairer Wettbewerb',
  subtitle: 'Einstieg: Was braucht die Wirtschaft? Wie viel Macht haben Konzerne?',
  questions: [
    { type: 'poll', q: 'Was braucht die deutsche Wirtschaft am dringendsten?',
      options: ['Niedrigere Steuern für Unternehmen', 'Bessere Bildung und mehr Forschung', 'Weniger Bürokratie, schnellere Genehmigungen', 'Moderne Infrastruktur (Schiene, Netz, Energie)'],
      info: 'All das sind „Angebotsbedingungen“. Welche am meisten Wachstum bringt, ist politisch umstritten.' },
    { type: 'single', q: 'Wer gilt als „Vater des Wirtschaftswunders“ und warb mit „Wohlstand für alle“?',
      options: ['Ludwig Erhard', 'Konrad Adenauer', 'Willy Brandt', 'Helmut Schmidt'],
      correct: 0, info: 'Erhard setzte als Wirtschaftsminister ab 1949 die Soziale Marktwirtschaft politisch durch.' },
    { type: 'sort', q: 'Was übernimmt in der Sozialen Marktwirtschaft eher der Markt, was der Staat?',
      categories: ['Markt', 'Staat'],
      items: [
        ['Preise bilden sich durch Angebot und Nachfrage', 0],
        ['Absicherung bei Arbeitslosigkeit', 1],
        ['Unternehmen entscheiden, was sie herstellen', 0],
        ['Absprachen zwischen Konkurrenten verbieten', 1],
        ['Verbraucherinnen und Verbraucher wählen frei aus', 0],
        ['Schulen und Straßen bereitstellen', 1]
      ], info: 'Die Soziale Marktwirtschaft verbindet freien Wettbewerb mit sozialem Ausgleich durch den Staat.' },
    { type: 'match', q: 'Ordnet die Konzerne dem Markt zu, auf dem sie in Europa besonders stark sind.',
      pairs: [
        ['Google', 'Suchmaschinen'],
        ['Meta', 'Soziale Netzwerke'],
        ['Amazon', 'Onlinehandel'],
        ['Microsoft', 'Betriebssysteme für PCs']
      ], info: 'Die EU stuft solche Konzerne als „Gatekeeper“ ein und schreibt ihnen mit dem Digital Markets Act besondere Regeln vor.' },
    { type: 'estimate', q: 'Wie viel Prozent aller Suchanfragen in Europa laufen über Google?', min: 0, max: 100, step: 1, correct: 90, tolerance: 5, unit: '%',
      info: 'Rund 88 bis 90 %, je nach Messung (z. B. Statcounter 2026). Bei so großer Marktmacht spricht man von einer marktbeherrschenden Stellung.' },
    { type: 'tf', q: 'Unternehmen dürfen in Deutschland Preise untereinander absprechen, solange die Kundschaft nichts davon merkt.',
      correct: false, info: 'Preisabsprachen (Kartelle) sind verboten. Das Bundeskartellamt und die EU-Kommission verhängen dafür hohe Bußgelder.' },
    { type: 'cloze', q: 'Was passiert, wenn der Wettbewerb fehlt?',
      text: 'Beherrschen wenige Unternehmen einen Markt, steigen oft die [[Preise|Löhne|Steuern]] und die Auswahl für Kundinnen und Kunden [[sinkt|steigt|bleibt gleich]].',
      info: 'Deshalb ist Wettbewerbspolitik eine Kernaufgabe staatlicher Ordnungspolitik.' },
    { type: 'scale', q: 'Positioniert euch: Steuersenkungen für Unternehmen sind der beste Weg zu mehr Wachstum.', ...SKALA, info: VN },
    { type: 'open', q: 'Wann ist Wettbewerb für euch „fair“?' }
  ]
});

POWI.add({
  id: 'q2-4-ein', phase: 'einstieg', halbjahr: 'Q2', kc: 'Q2.4',
  title: 'Arbeitsmarkt- und Tarifpolitik',
  subtitle: 'Einstieg: Lohn, Mindestlohn, Streik – was ist fair?',
  questions: [
    { type: 'poll', q: 'Was ist euch bei eurem späteren Job am wichtigsten?',
      options: ['Ein hohes Gehalt', 'Ein sicherer Arbeitsplatz', 'Eine sinnvolle Tätigkeit', 'Freizeit und flexible Arbeitszeiten'],
      info: 'Was „gute Arbeit“ ist, wird zwischen Gewerkschaften, Arbeitgebern und Politik immer wieder neu ausgehandelt.' },
    { type: 'estimate', q: 'Wie hoch ist der gesetzliche Mindestlohn 2026 pro Stunde?', min: 5, max: 25, step: 0.1, correct: 13.9, tolerance: 0.5, unit: '€',
      info: 'Seit Januar 2026 13,90 €, ab 2027 sollen es 14,60 € sein. Festgelegt hat das die Mindestlohnkommission.' },
    { type: 'tf', q: 'Der Mindestlohn gilt auch für 16-jährige Schülerinnen und Schüler im Nebenjob.',
      correct: false, info: 'Jugendliche unter 18 ohne abgeschlossene Berufsausbildung sind vom Mindestlohn ausgenommen. Begründung: Sie sollen keinen Anreiz bekommen, eine Ausbildung auszulassen.' },
    { type: 'estimate', q: 'Wie viele Menschen sind in Deutschland ungefähr arbeitslos gemeldet (in Millionen)?', min: 0, max: 8, step: 0.1, correct: 3, tolerance: 0.3, unit: 'Mio.',
      info: 'Rund 2,9 Millionen im November 2026, Quote 6,2 % (Bundesagentur für Arbeit). Im Winter steigt die Zahl meist über 3 Millionen.' },
    { type: 'single', q: 'Wer handelt in Deutschland die Tariflöhne aus?',
      options: ['Gewerkschaften und Arbeitgeberverbände', 'die Bundesregierung', 'der Bundestag', 'die Bundesagentur für Arbeit'],
      correct: 0, info: 'Tarifautonomie (Art. 9 Abs. 3 GG): Der Staat hält sich aus den Lohnverhandlungen heraus.' },
    { type: 'match', q: 'Ordnet die Gewerkschaften ihrem Bereich zu.',
      pairs: [
        ['IG Metall', 'Metall- und Elektroindustrie'],
        ['ver.di', 'Dienstleistungen, z. B. Handel und öffentlicher Dienst'],
        ['GEW', 'Bildung und Wissenschaft'],
        ['GDL', 'Lokführerinnen und Lokführer']
      ], info: 'Die meisten großen Gewerkschaften sind im Deutschen Gewerkschaftsbund (DGB) zusammengeschlossen – die GDL nicht.' },
    { type: 'multi', q: 'Was kann zu Arbeitslosigkeit führen?',
      options: ['Eine Wirtschaftskrise', 'Die eigene Qualifikation passt nicht mehr zu den freien Stellen', 'Der Winter, z. B. im Baugewerbe', 'Steigende Steuereinnahmen des Staates'],
      correct: [0, 1, 2], info: 'Fachbegriffe: konjunkturelle, strukturelle und saisonale Arbeitslosigkeit.' },
    { type: 'text', q: 'Wie heißt die gemeinsame Arbeitsniederlegung, mit der Beschäftigte bessere Arbeitsbedingungen durchsetzen wollen?',
      accept: ['Streik'], info: 'Streiks sind erlaubt, wenn eine Gewerkschaft sie im Rahmen von Tarifverhandlungen ausruft.' },
    { type: 'scale', q: 'Positioniert euch: Der Mindestlohn sollte politisch festgelegt werden statt durch die Kommission.', ...SKALA, info: VN },
    { type: 'open', q: 'Wie sieht für euch ein fairer Arbeitsplatz aus?' }
  ]
});

// ------------------------------------------------------------------ Q3
POWI.add({
  id: 'q3-1-ein', phase: 'einstieg', halbjahr: 'Q3', kc: 'Q3.1',
  title: 'Internationale Konflikte und Konfliktbearbeitung',
  subtitle: 'Einstieg: Was bedroht den Frieden? Wer kann Konflikte lösen?',
  questions: [
    { type: 'poll', q: 'Was bedroht den Frieden in der Welt heute am meisten?',
      options: ['Kriege zwischen Staaten', 'Terrorismus', 'Folgen des Klimawandels', 'Cyberangriffe und Desinformation'],
      info: 'Sicherheit ist heute mehr als militärische Sicherheit („erweiterter Sicherheitsbegriff“).' },
    { type: 'estimate', q: 'Wie viele Staaten sind Mitglied der Vereinten Nationen?', min: 100, max: 250, step: 1, correct: 193, tolerance: 3, unit: '',
      info: '193 Staaten. Fast alle Staaten der Welt sind Mitglied.' },
    { type: 'multi', q: 'Welche Staaten sind ständige Mitglieder im UN-Sicherheitsrat?',
      options: ['USA', 'China', 'Deutschland', 'Frankreich'],
      correct: [0, 1, 3], info: 'Dazu kommen Russland und Großbritannien. Jedes ständige Mitglied kann Beschlüsse mit seinem Veto blockieren.' },
    { type: 'tf', q: 'Die NATO ist eine Unterorganisation der Vereinten Nationen.',
      correct: false, info: 'Die NATO ist ein eigenständiges Verteidigungsbündnis (gegründet 1949) mit heute 32 Mitgliedern.' },
    { type: 'single', q: 'Wann begann Russlands umfassender Angriffskrieg gegen die Ukraine?',
      options: ['Februar 2022', 'März 2014', 'September 2020', 'Januar 2024'],
      correct: 0, info: 'Am 24. Februar 2022. Bereits 2014 hatte Russland die Krim annektiert und Separatisten in der Ostukraine unterstützt.' },
    { type: 'order', q: 'Bringt die Ereignisse in die zeitliche Reihenfolge.',
      items: ['Gründung der Vereinten Nationen', 'Gründung der NATO', 'Fall der Berliner Mauer', 'Terroranschläge vom 11. September', 'Russlands Angriff auf die gesamte Ukraine'],
      info: '1945 – 1949 – 1989 – 2001 – 2022.' },
    { type: 'match', q: 'Ordnet die Begriffe zu.',
      pairs: [
        ['Sanktionen', 'Wirtschaftlicher Druck, um ein Verhalten zu ändern'],
        ['Blauhelme', 'Friedenstruppen der Vereinten Nationen'],
        ['Bündnisfall', 'Ein Angriff auf ein NATO-Mitglied gilt als Angriff auf alle'],
        ['Diplomatie', 'Verhandeln statt Gewalt']
      ], info: 'Das sind Instrumente der Konfliktbearbeitung, die wir in der Einheit vergleichen.' },
    { type: 'scale', q: 'Positioniert euch: Deutschland sollte in Europa eine militärische Führungsrolle übernehmen.', ...SKALA, info: VN },
    { type: 'open', q: 'Welcher internationale Konflikt beschäftigt euch gerade am meisten – und warum?' }
  ]
});

POWI.add({
  id: 'q3-2-ein', phase: 'einstieg', halbjahr: 'Q3', kc: 'Q3.2',
  title: 'Globalisierung und Welthandel',
  subtitle: 'Einstieg: Globalisierung im Alltag, Exporte, faire Lieferketten',
  questions: [
    { type: 'poll', q: 'Würdet ihr für ein T-Shirt aus fairer Produktion mehr bezahlen?',
      options: ['Ja, deutlich mehr', 'Ja, ein bisschen mehr', 'Nein, der Preis entscheidet', 'Weiß nicht'],
      info: 'Zwischen Einstellung und Kaufverhalten klafft oft eine Lücke. Wer ist für faire Lieferketten verantwortlich – Kundschaft, Unternehmen oder Staat?' },
    { type: 'sort', q: 'Welche Dimension der Globalisierung zeigt sich hier?',
      categories: ['wirtschaftlich', 'politisch', 'kulturell'],
      items: [
        ['Ein Smartphone besteht aus Teilen aus vielen Ländern', 0],
        ['Klimakonferenzen der Vereinten Nationen', 1],
        ['Weltweit dieselben Serien bei Streamingdiensten', 2],
        ['Deutsche Autobauer produzieren in China', 0],
        ['Der Internationale Strafgerichtshof', 1],
        ['K-Pop-Fans in Deutschland', 2]
      ], info: 'Globalisierung meint die weltweite Vernetzung in Wirtschaft, Politik, Kultur und Umwelt.' },
    { type: 'estimate', q: 'Die Warenexporte Deutschlands entsprechen wie viel Prozent der Wirtschaftsleistung (BIP)?', min: 0, max: 100, step: 1, correct: 35, tolerance: 5, unit: '%',
      info: '35 % (Destatis, 2025), mit Dienstleistungen noch mehr. Deutschland ist damit stark vom Welthandel abhängig – und anfällig für Zölle und Handelskonflikte.' },
    { type: 'tf', q: 'Mehr als die Hälfte der deutschen Exporte geht in andere EU-Staaten.',
      correct: true, info: 'Rund 56 % gingen 2025 in die EU (Destatis). Wichtigstes einzelnes Abnehmerland sind die USA, wichtigster Handelspartner insgesamt ist wieder China.' },
    { type: 'cloze', q: 'Ergänzt die Aussagen zu Zöllen.',
      text: 'Erhebt ein Staat Zölle auf eingeführte Waren, werden diese im Inland [[teurer|billiger|verboten]]. Eine Politik, die die eigene Wirtschaft so abschirmt, heißt [[Protektionismus|Freihandel|Globalisierung]].',
      info: 'Die US-Zollpolitik seit 2025 hat den Streit um Freihandel und Protektionismus neu entfacht.' },
    { type: 'single', q: 'Was regelt das deutsche Lieferkettengesetz?',
      options: ['Große Unternehmen müssen bei ihren Zulieferern auf Menschenrechte und Umweltschutz achten', 'Wie schnell Pakete zugestellt werden müssen', 'Welche Waren eingeführt werden dürfen', 'Wie hoch Zölle sein dürfen'],
      correct: 0, info: 'Seit 2023 in Kraft. Die Pflichten wurden inzwischen teils abgeschwächt und sollen an die EU-Lieferkettenrichtlinie angepasst werden.' },
    { type: 'text', q: 'Wie heißt die internationale Organisation, die über die Regeln des Welthandels wacht? (Abkürzung reicht)',
      accept: ['WTO', 'Welthandelsorganisation'], info: 'Die World Trade Organization hat 166 Mitglieder. Ihr Streitschlichtungssystem ist seit Jahren blockiert.' },
    { type: 'scale', q: 'Positioniert euch: Die Globalisierung hat für Deutschland mehr Vorteile als Nachteile.', ...SKALA, info: VN },
    { type: 'open', q: 'Welche Dinge in eurem Alltag kommen von weit her?' }
  ]
});

// ------------------------------------------------------------------ Q4
POWI.add({
  id: 'q4-1-ein', phase: 'einstieg', halbjahr: 'Q4', kc: 'Q4.1',
  title: 'Das politische System Europas: Vertiefung und Erweiterung',
  subtitle: 'Einstieg: Was verbindet ihr mit der EU? Wer entscheidet dort?',
  questions: [
    { type: 'poll', q: 'Was verbindet ihr zuerst mit der EU?',
      options: ['Reisen ohne Grenzkontrollen und mit dem Euro', 'Frieden in Europa', 'Bürokratie und Vorschriften', 'Erasmus und Studieren im Ausland'],
      info: 'Die EU ist für viele im Alltag selbstverständlich – und zugleich weit weg. Wie sie funktioniert, klären wir in der Einheit.' },
    { type: 'estimate', q: 'Wie viele Mitgliedstaaten hat die Europäische Union?', min: 10, max: 40, step: 1, correct: 27, tolerance: 1, unit: '',
      info: '27 Staaten, seit dem Austritt Großbritanniens 2020.' },
    { type: 'tf', q: 'Die Abgeordneten des Europäischen Parlaments werden direkt von den Bürgerinnen und Bürgern gewählt.',
      correct: true, info: 'Seit 1979 alle fünf Jahre. Die nächste Europawahl ist 2029.' },
    { type: 'match', q: 'Ordnet den EU-Organen ihre Aufgabe zu.',
      pairs: [
        ['Europäische Kommission', 'Schlägt Gesetze vor und überwacht ihre Einhaltung'],
        ['Europäisches Parlament', 'Direkt gewählt, beschließt Gesetze gemeinsam mit dem Rat'],
        ['Rat der EU', 'Die Fachministerinnen und -minister der Mitgliedstaaten'],
        ['Europäischer Rat', 'Die Staats- und Regierungschefs legen die großen Linien fest']
      ], info: 'Achtung Verwechslungsgefahr: Rat der EU, Europäischer Rat und Europarat sind drei verschiedene Dinge.' },
    { type: 'single', q: 'Wer ist Präsidentin der Europäischen Kommission?',
      options: ['Ursula von der Leyen', 'Roberta Metsola', 'Christine Lagarde', 'Kaja Kallas'],
      correct: 0, info: 'Seit 2019, 2024 wiedergewählt. Metsola ist Präsidentin des Parlaments, Lagarde der EZB, Kallas die Außenbeauftragte der EU.' },
    { type: 'order', q: 'Bringt die Etappen der europäischen Integration in die zeitliche Reihenfolge.',
      items: ['Römische Verträge', 'Erste Direktwahl des Europäischen Parlaments', 'Vertrag von Maastricht', 'Euro-Bargeld wird eingeführt', 'Großbritannien tritt aus der EU aus'],
      info: '1957 – 1979 – 1992 – 2002 – 2020.' },
    { type: 'multi', q: 'Welche dieser Staaten sind offizielle Beitrittskandidaten der EU?',
      options: ['Ukraine', 'Norwegen', 'Moldau', 'Schweiz'],
      correct: [0, 2], info: 'Die Ukraine und Moldau sind seit 2022 Kandidaten. Norwegen und die Schweiz wollen nicht beitreten, sind aber eng mit der EU verbunden.' },
    { type: 'scale', q: 'Positioniert euch: Die EU sollte in der Außenpolitik auf das Einstimmigkeitsprinzip verzichten.', ...SKALA, info: VN },
    { type: 'open', q: 'Was sollte die EU in den nächsten Jahren unbedingt besser machen?' }
  ]
});

POWI.add({
  id: 'q4-2-ein', phase: 'einstieg', halbjahr: 'Q4', kc: 'Q4.2',
  title: 'Chancen und Risiken der wirtschaftlichen Integration Europas',
  subtitle: 'Einstieg: Binnenmarkt und Euro – was bringen sie uns?',
  questions: [
    { type: 'poll', q: 'Wie wichtig ist euch der Euro als gemeinsame Währung?',
      options: ['sehr wichtig', 'eher wichtig', 'eher unwichtig', 'Ich hätte lieber die D-Mark zurück'],
      info: 'Für eure Generation ist der Euro selbstverständlich. Welche Chancen und Risiken er hat, zeigt die Einheit.' },
    { type: 'estimate', q: 'Wie viele Staaten haben den Euro als Währung (2026)?', min: 10, max: 27, step: 1, correct: 21, tolerance: 1, unit: '',
      info: '21 Staaten. Zuletzt kam im Januar 2026 Bulgarien dazu.' },
    { type: 'multi', q: 'Was garantiert der EU-Binnenmarkt?',
      options: ['Freier Warenverkehr', 'Freizügigkeit für Personen', 'Gleiche Steuersätze in allen Staaten', 'Freier Kapitalverkehr'],
      correct: [0, 1, 3], info: 'Die vier Grundfreiheiten: Waren, Personen, Dienstleistungen, Kapital. Steuern regelt jeder Staat weitgehend selbst.' },
    { type: 'tf', q: 'Jedes EU-Land muss den Euro einführen.',
      correct: false, info: 'Dänemark hat eine Ausnahme vereinbart. Die anderen Staaten sind grundsätzlich verpflichtet, sobald sie die Kriterien erfüllen – Schweden etwa zögert das bewusst hinaus.' },
    { type: 'single', q: 'Wer entscheidet über den Leitzins im Euroraum?',
      options: ['Die Europäische Zentralbank', 'Die Deutsche Bundesbank', 'Die Europäische Kommission', 'Das Europäische Parlament'],
      correct: 0, info: 'Die EZB in Frankfurt am Main ist unabhängig. Ihr Hauptziel ist Preisstabilität.' },
    { type: 'sort', q: 'Ist das eher ein Vorteil oder ein Risiko des Euro?',
      categories: ['eher Vorteil', 'eher Risiko'],
      items: [
        ['Kein Geldumtausch auf Reisen', 0],
        ['Ein Land kann seinen Leitzins nicht mehr selbst festlegen', 1],
        ['Preise sind direkt vergleichbar', 0],
        ['Eine Schuldenkrise in einem Land kann andere anstecken', 1],
        ['Keine Wechselkursschwankungen im Handel', 0],
        ['Ein Land kann seine Währung nicht abwerten, um wettbewerbsfähiger zu werden', 1]
      ], info: 'Ob die Vorteile überwiegen, war in der Eurokrise ab 2010 heftig umstritten.' },
    { type: 'cloze', q: 'Ergänzt die Angaben zum Euro.',
      text: 'Euro-Banknoten und -Münzen gibt es seit [[2002|1999|1992]]. Die Europäische Zentralbank hat ihren Sitz in [[Frankfurt am Main|Brüssel|Straßburg]].',
      info: 'Als Buchgeld gibt es den Euro schon seit 1999.' },
    { type: 'scale', q: 'Positioniert euch: Die Eurostaaten sollten gemeinsame Anleihen (Eurobonds) ausgeben.', ...SKALA, info: VN },
    { type: 'open', q: 'Was hat sich für euch persönlich durch die EU verändert?' }
  ]
});
