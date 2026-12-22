POWI.add({
  id: 'q2-1', halbjahr: 'Q2', kc: 'Q2.1',
  title: 'Konjunkturanalyse und Konjunkturpolitik',
  subtitle: 'Konjunkturzyklus, Indikatoren, magisches Viereck, Fiskal- und Geldpolitik',
  questions: [
    { type: 'order', q: 'Bringt die Phasen des Konjunkturzyklus in die richtige Reihenfolge – beginnend mit dem Aufschwung.',
      items: ['Aufschwung (Expansion)', 'Boom (Hochkonjunktur)', 'Abschwung (Rezession)', 'Tiefstand (Depression)'],
      info: 'Von „technischer Rezession“ spricht man meist, wenn das reale BIP zwei Quartale in Folge sinkt.' },
    { type: 'sort', q: 'Früh-, Präsens- oder Spätindikator?',
      categories: ['Frühindikator', 'Präsensindikator', 'Spätindikator'],
      items: [
        ['ifo-Geschäftsklimaindex', 0],
        ['Auftragseingänge in der Industrie', 0],
        ['Kapazitätsauslastung', 1],
        ['Bruttoinlandsprodukt', 1],
        ['Arbeitslosenquote', 2],
        ['Inflationsrate', 2]
      ], info: 'Unternehmen stellen erst ein oder entlassen, wenn sich ein Trend verfestigt hat – deshalb reagiert der Arbeitsmarkt verzögert.' },
    { type: 'match', q: 'Magisches Viereck: Ordnet jedem Ziel den passenden Messwert zu.',
      pairs: [
        ['Preisniveaustabilität', 'Inflationsrate (Verbraucherpreisindex)'],
        ['Hoher Beschäftigungsstand', 'Arbeitslosenquote'],
        ['Außenwirtschaftliches Gleichgewicht', 'Außenbeitrag bzw. Leistungsbilanzsaldo'],
        ['Stetiges und angemessenes Wachstum', 'Veränderung des realen BIP']
      ], info: 'Stabilitäts- und Wachstumsgesetz 1967. „Magisch“, weil sich nicht alle Ziele gleichzeitig erreichen lassen. Oft ergänzt um Umweltschutz und gerechte Verteilung (magisches Sechseck).' },
    { type: 'sort', q: 'Nachfrage- oder angebotsorientierte Wirtschaftspolitik?',
      categories: ['nachfrageorientiert', 'angebotsorientiert'],
      items: [
        ['Kreditfinanziertes Konjunkturprogramm in der Krise', 0],
        ['Senkung der Unternehmenssteuern', 1],
        ['Abbau von Bürokratie und Regulierung', 1],
        ['Mehr staatliche Investitionen im Abschwung', 0],
        ['Haushaltskonsolidierung, Schuldenbremse einhalten', 1],
        ['Kaufprämie für Elektroautos', 0]
      ], info: 'Nachfrageorientiert (Keynes): Der Staat stabilisiert die Gesamtnachfrage. Angebotsorientiert (Friedman, Hayek): bessere Bedingungen für Unternehmen.' },
    { type: 'text', q: 'Auf welchen Ökonomen geht die nachfrageorientierte, antizyklische Wirtschaftspolitik zurück?',
      accept: ['Keynes', 'John Maynard Keynes', 'J. M. Keynes'], info: 'John Maynard Keynes, „Allgemeine Theorie der Beschäftigung, des Zinses und des Geldes“ (1936).' },
    { type: 'single', q: 'Was versteht man unter antizyklischer Fiskalpolitik?',
      options: ['Im Abschwung erhöht der Staat Ausgaben oder senkt Steuern, im Aufschwung baut er Schulden ab', 'Der Staat spart in der Krise besonders stark', 'Der Staat verändert den Leitzins', 'Der Staat greift nie in die Wirtschaft ein'],
      correct: 0, info: 'Problem in der Praxis: Im Aufschwung wird selten gespart – und Maßnahmen wirken oft zeitverzögert.' },
    { type: 'tf', q: 'Die Schuldenbremse erlaubt dem Bund in konjunkturellen Normallagen eine strukturelle Neuverschuldung von höchstens 0,35 % des BIP.',
      correct: true, info: 'Seit der Grundgesetzänderung 2025 sind Verteidigungsausgaben über 1 % des BIP ausgenommen; dazu kommt ein Sondervermögen von 500 Mrd. € für Infrastruktur und Klimaneutralität.' },
    { type: 'estimate', q: 'Welche Inflationsrate strebt die Europäische Zentralbank mittelfristig an?', min: 0, max: 10, step: 0.5, correct: 2, tolerance: 0, unit: '%',
      info: 'Symmetrisches Ziel von 2 %: Abweichungen nach oben und unten sind gleichermaßen unerwünscht.' },
    { type: 'multi', q: 'Welche Instrumente gehören zur Geldpolitik der EZB?',
      options: ['Leitzinsen ändern', 'Wertpapiere ankaufen oder verkaufen (Offenmarktgeschäfte)', 'Steuersätze festlegen', 'Mindestreservesatz festlegen'],
      correct: [0, 1, 3], info: 'Steuern sind Fiskalpolitik – zuständig sind die Parlamente der Mitgliedstaaten.' },
    { type: 'cloze', q: 'Ergänzt die Wirkungskette einer Leitzinserhöhung.',
      text: 'Erhöht die EZB den Leitzins, werden Kredite [[teurer|billiger|abgeschafft]]. Unternehmen investieren und Haushalte konsumieren [[weniger|mehr|genauso viel]]. Der Preisauftrieb wird dadurch [[gebremst|beschleunigt|nicht beeinflusst]].',
      info: 'Zielkonflikt: Was die Inflation bremst, kann zugleich Wachstum und Beschäftigung dämpfen.' },
    { type: 'single', q: 'Was bezeichnet der Begriff „Stagflation“?',
      options: ['Stagnierende Wirtschaft bei gleichzeitig hoher Inflation', 'Sinkende Preise bei hohem Wachstum', 'Ein stabiles Preisniveau', 'Eine Phase der Vollbeschäftigung'],
      correct: 0, info: 'Bekanntes Beispiel: die Ölkrisen der 1970er-Jahre. Für die Politik besonders schwierig, weil die Rezepte gegen Rezession und Inflation gegensätzlich sind.' },
    { type: 'scale', q: 'Positioniert euch: Die Schuldenbremse sollte für Zukunftsinvestitionen (Bildung, Klima, Digitalisierung) weiter gelockert werden.',
      left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 }
  ]
});

POWI.add({
  id: 'q2-2', halbjahr: 'Q2', kc: 'Q2.2',
  title: 'Nachhaltiges Wachstum und fairer Wettbewerb',
  subtitle: 'Wachstumsfaktoren, Soziale Marktwirtschaft, angebotsorientierte Politik, Wettbewerbspolitik',
  questions: [
    { type: 'multi', q: 'Welche Faktoren bestimmen das langfristige Wirtschaftswachstum?',
      options: ['Investitionen in den Kapitalstock', 'Technischer Fortschritt', 'Kurzfristige Stimmung der Konsumenten', 'Bildung und Qualifikation (Humankapital)'],
      correct: [0, 1, 3], info: 'Kurzfristige Nachfrageschwankungen erklären die Konjunktur, nicht den langfristigen Wachstumstrend.' },
    { type: 'single', q: 'Was bestimmt laut neoklassischem Wachstumsmodell (Solow) langfristig das Wachstum pro Kopf?',
      options: ['Vor allem der technische Fortschritt', 'Vor allem die Staatsverschuldung', 'Vor allem die Höhe des Leitzinses', 'Vor allem die Exportquote'],
      correct: 0, info: 'Mehr Kapital allein bringt wegen abnehmender Grenzerträge kein dauerhaftes Wachstum.' },
    { type: 'sort', q: 'Soziale Marktwirtschaft oder freie Marktwirtschaft?',
      categories: ['Soziale Marktwirtschaft', 'freie Marktwirtschaft'],
      items: [
        ['Pflichtversicherung gegen Krankheit und Arbeitslosigkeit', 0],
        ['Der Staat schützt nur Eigentum und Verträge', 1],
        ['Kartellverbot zum Schutz des Wettbewerbs', 0],
        ['Tarifautonomie und Mitbestimmung', 0],
        ['Laissez-faire: Der Markt regelt alles selbst', 1],
        ['Keine staatliche Umverteilung von Einkommen', 1]
      ], info: 'Leitidee nach Müller-Armack: das Prinzip der Freiheit auf dem Markt mit dem des sozialen Ausgleichs verbinden.' },
    { type: 'match', q: 'Ordnet die Personen ihrer Rolle zu.',
      pairs: [
        ['Ludwig Erhard', 'Wirtschaftsminister, setzte die Soziale Marktwirtschaft politisch durch'],
        ['Alfred Müller-Armack', 'Prägte den Begriff „Soziale Marktwirtschaft“'],
        ['Walter Eucken', 'Ordoliberalismus: Der Staat setzt den Ordnungsrahmen'],
        ['Adam Smith', 'Klassischer Liberalismus, „unsichtbare Hand“']
      ], info: 'Der Ordoliberalismus der Freiburger Schule prägt bis heute das Wettbewerbsrecht.' },
    { type: 'order', q: 'Bringt die Wirkungskette angebotsorientierter Politik in die richtige Reihenfolge.',
      items: ['Steuern auf Unternehmensgewinne sinken', 'Renditeerwartungen steigen', 'Unternehmen investieren mehr', 'Produktivität und Produktion steigen', 'Mehr Beschäftigung und Wachstum'],
      info: 'Kritik: Entlastungen können auch in Gewinnausschüttungen fließen, wenn die Nachfrage fehlt.' },
    { type: 'estimate', q: 'Wie hoch ist der Körperschaftsteuersatz in Deutschland (2026)?', min: 0, max: 50, step: 1, correct: 15, tolerance: 0, unit: '%',
      info: '15 % (plus Solidaritätszuschlag und Gewerbesteuer, insgesamt rund 30 %). Beschlossen ist eine schrittweise Senkung auf 10 % bis 2032.' },
    { type: 'cloze', q: 'Ergänzt die Unterscheidung.',
      text: '[[Ordnungspolitik|Prozesspolitik|Geldpolitik]] setzt die dauerhaften Rahmenbedingungen des Wirtschaftens, z. B. das Wettbewerbsrecht. [[Prozesspolitik|Ordnungspolitik|Sozialpolitik]] greift dagegen kurzfristig in den Wirtschaftsablauf ein, z. B. mit Konjunkturprogrammen.',
      info: 'Ordnungspolitik = Spielregeln festlegen, Prozesspolitik = in das laufende Spiel eingreifen.' },
    { type: 'tf', q: 'Das Bundeskartellamt kann eine Fusion untersagen, wenn sie wirksamen Wettbewerb erheblich behindern würde.',
      correct: true, info: 'In Ausnahmefällen kann der Bundeswirtschaftsminister die Fusion trotzdem erlauben (Ministererlaubnis).' },
    { type: 'text', q: 'Wie heißt die Kennzahl „Arbeitskosten je produzierter Einheit“, mit der die Wettbewerbsfähigkeit von Standorten verglichen wird?',
      accept: ['Lohnstückkosten', 'Lohnstueckkosten'], info: 'Hohe Löhne sind kein Nachteil, solange die Produktivität entsprechend hoch ist.' },
    { type: 'single', q: 'Wer führt in der EU Wettbewerbsverfahren gegen große Digitalkonzerne, z. B. nach dem Digital Markets Act?',
      options: ['Die Europäische Kommission', 'Das Europäische Parlament', 'Die Europäische Zentralbank', 'Der Europäische Rat'],
      correct: 0, info: 'Die Kommission kann Bußgelder von bis zu 10 % des weltweiten Jahresumsatzes verhängen (bei Wiederholung bis zu 20 %).' },
    { type: 'scale', q: 'Positioniert euch: Steuersenkungen für Unternehmen sind der beste Weg zu mehr Wachstum.',
      left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 }
  ]
});

POWI.add({
  id: 'q2-4', halbjahr: 'Q2', kc: 'Q2.4',
  title: 'Arbeitsmarkt- und Tarifpolitik',
  subtitle: 'Arten von Arbeitslosigkeit, Tarifautonomie, Arbeitskampf, Mindestlohn',
  questions: [
    { type: 'match', q: 'Ordnet die Arten der Arbeitslosigkeit einem Beispiel zu.',
      pairs: [
        ['friktionell', 'Eine Absolventin sucht nach dem Studium drei Monate eine Stelle'],
        ['saisonal', 'Ein Dachdecker hat im Winter keine Aufträge'],
        ['konjunkturell', 'In der Rezession baut eine Maschinenbaufirma Stellen ab'],
        ['strukturell', 'Durch den Umstieg auf E-Autos fallen Jobs bei Zulieferern für Verbrennermotoren weg']
      ], info: 'Strukturelle Arbeitslosigkeit ist am hartnäckigsten – oft passen Qualifikationen und neue Stellen nicht zusammen (Mismatch).' },
    { type: 'single', q: 'Was bedeutet Tarifautonomie (Art. 9 Abs. 3 GG)?',
      options: ['Gewerkschaften und Arbeitgeber(verbände) handeln Löhne und Arbeitsbedingungen ohne staatliche Einmischung aus', 'Der Staat legt alle Löhne fest', 'Jeder Betrieb darf die Steuern selbst festlegen', 'Beschäftigte müssen Mitglied einer Gewerkschaft sein'],
      correct: 0, info: 'Grundlage ist die Koalitionsfreiheit. Tarifverträge gelten zunächst nur für Mitglieder der Tarifparteien.' },
    { type: 'order', q: 'Bringt den typischen Ablauf eines Tarifkonflikts in die richtige Reihenfolge.',
      items: ['Tarifvertrag läuft aus, Friedenspflicht endet', 'Tarifverhandlungen, begleitet von Warnstreiks', 'Scheitern der Verhandlungen (ggf. Schlichtung)', 'Urabstimmung: mind. 75 % der Mitglieder stimmen für Streik', 'Streik', 'Einigung, zweite Urabstimmung, neuer Tarifvertrag mit Friedenspflicht'],
      info: 'Ablauf nach den Satzungen vieler DGB-Gewerkschaften; die Annahme des Ergebnisses braucht meist nur 25 % Zustimmung.' },
    { type: 'estimate', q: 'Wie hoch ist der gesetzliche Mindestlohn seit dem 1. Januar 2026 (brutto pro Stunde)?', min: 8, max: 20, step: 0.1, correct: 13.9, tolerance: 0.3, unit: '€',
      info: '13,90 €. Zum 1. Januar 2027 steigt er auf 14,60 € (Beschluss der Mindestlohnkommission 2025).' },
    { type: 'tf', q: 'Die Tarifbindung in Deutschland ist in den letzten 25 Jahren deutlich gesunken.',
      correct: true, info: 'Nur noch etwa die Hälfte der Beschäftigten arbeitet in tarifgebundenen Betrieben (Ende der 1990er: rund drei Viertel im Westen). Ein Bundestariftreuegesetz soll gegensteuern.' },
    { type: 'multi', q: 'Welche Maßnahmen gehören zur aktiven Arbeitsmarktpolitik?',
      options: ['Weiterbildung und Umschulung', 'Eingliederungszuschüsse für Arbeitgeber', 'Zahlung von Arbeitslosengeld', 'Vermittlung und Bewerbungstraining'],
      correct: [0, 1, 3], info: 'Passive Arbeitsmarktpolitik sichert das Einkommen (z. B. Arbeitslosengeld), aktive will Menschen wieder in Arbeit bringen.' },
    { type: 'text', q: 'Wie heißt die Leistung der Arbeitsagentur, die bei vorübergehendem Arbeitsausfall einen Teil des Lohns ersetzt, damit keine Entlassungen nötig sind?',
      accept: ['Kurzarbeitergeld', 'Kurzarbeit', 'Kug'], info: 'In der Corona-Krise waren zeitweise rund 6 Millionen Menschen in Kurzarbeit.' },
    { type: 'cloze', q: 'Ergänzt die Regeln zum Arbeitslosengeld I.',
      text: 'Das Arbeitslosengeld I ist eine [[Versicherungsleistung|steuerfinanzierte Fürsorgeleistung|freiwillige Leistung der Arbeitgeber]]. Es beträgt in der Regel [[60|80|40]] Prozent (mit Kind 67 %) des pauschalierten Nettoentgelts.',
      info: 'Finanziert aus Beiträgen von Beschäftigten und Arbeitgebern. Danach greift die steuerfinanzierte Grundsicherung.' },
    { type: 'sort', q: 'Argument für oder gegen eine kräftige Erhöhung des Mindestlohns?',
      categories: ['dafür', 'dagegen'],
      items: [
        ['Stärkt die Kaufkraft und damit die Binnennachfrage', 0],
        ['Gefährdet Jobs für Geringqualifizierte', 1],
        ['Weniger Beschäftigte müssen mit Sozialleistungen aufstocken', 0],
        ['Politische Festlegung greift in die Tarifautonomie ein', 1],
        ['Schützt vor Lohndumping', 0],
        ['Belastet kleine Betriebe mit hohen Personalkosten', 1]
      ], info: 'Die befürchteten großen Jobverluste nach Einführung 2015 und der Erhöhung auf 12 € 2022 sind laut den meisten Studien ausgeblieben.' },
    { type: 'single', q: 'Wer bestimmt in Deutschland in der Regel die Höhe des Mindestlohns?',
      options: ['Die Mindestlohnkommission aus Gewerkschaften und Arbeitgebern; die Bundesregierung setzt ihn per Verordnung um', 'Der Bundestag jedes Jahr per Gesetz', 'Jede Gewerkschaft für ihre Branche', 'Die Europäische Kommission'],
      correct: 0, info: 'Ausnahme: 2022 hat der Bundestag den Mindestlohn per Gesetz auf 12 € angehoben. Die EU-Mindestlohnrichtlinie nennt 60 % des Bruttomedianlohns als Richtwert.' },
    { type: 'scale', q: 'Positioniert euch: Der Mindestlohn sollte politisch festgelegt werden statt durch die Kommission.',
      left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 }
  ]
});
