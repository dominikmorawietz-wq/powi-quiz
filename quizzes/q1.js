POWI.add({
  id: 'q1-1', halbjahr: 'Q1', kc: 'Q1.1',
  title: 'Verfassung und Verfassungswirklichkeit',
  subtitle: 'Verfassungsprinzipien, Verfassungsorgane, Gesetzgebung, Norm und Wirklichkeit',
  questions: [
    { type: 'match', q: 'Ordnet den Verfassungsorganen ihre zentrale Aufgabe zu.',
      pairs: [
        ['Bundestag', 'Gesetze beschließen, Kanzler/in wählen, Regierung kontrollieren'],
        ['Bundesrat', 'Mitwirkung der Länder an Gesetzgebung und Verwaltung des Bundes'],
        ['Bundespräsident/in', 'Staatsoberhaupt, fertigt Gesetze aus'],
        ['Bundesverfassungsgericht', 'Hüter der Verfassung'],
        ['Bundesregierung', 'Leitet die Exekutive, bringt die meisten Gesetzentwürfe ein']
      ], info: 'Gewaltenteilung im GG: horizontal (Legislative, Exekutive, Judikative) und vertikal (Bund, Länder, Kommunen).' },
    { type: 'multi', q: 'Welche Verfassungsprinzipien nennt Art. 20 GG?',
      options: ['Sozialstaat', 'Bundesstaat', 'Präsidialdemokratie', 'Republik'],
      correct: [0, 1, 3], info: 'Art. 20 GG: Demokratie, Republik, Sozialstaat, Bundesstaat, Rechtsstaat. Deutschland ist eine parlamentarische Demokratie.' },
    { type: 'tf', q: 'Die „Ewigkeitsklausel“ (Art. 79 Abs. 3 GG) schützt u. a. die Menschenwürde und die Gliederung des Bundes in Länder vor jeder Verfassungsänderung.',
      correct: true, info: 'Geschützt sind die Grundsätze der Art. 1 und 20 GG sowie die Mitwirkung der Länder an der Gesetzgebung.' },
    { type: 'order', q: 'Bringt die Stationen eines Bundesgesetzes (Regierungsentwurf) in die richtige Reihenfolge.',
      items: ['Die Bundesregierung beschließt einen Gesetzentwurf', 'Erster Durchgang im Bundesrat (Stellungnahme)', 'Drei Lesungen im Bundestag, Arbeit in den Ausschüssen', 'Gesetzesbeschluss im Bundestag', 'Zweiter Durchgang im Bundesrat (ggf. Vermittlungsausschuss)', 'Ausfertigung durch den Bundespräsidenten und Verkündung'],
      info: 'Bei Zustimmungsgesetzen kann der Bundesrat ein Gesetz endgültig stoppen, bei Einspruchsgesetzen kann der Bundestag den Einspruch überstimmen.' },
    { type: 'estimate', q: 'Wie viele Sitze hat der Bundestag seit der Wahlrechtsreform (erstmals bei der Wahl 2025)?', min: 500, max: 800, step: 1, correct: 630, tolerance: 5, unit: 'Sitze',
      info: 'Feste Größe von 630 Sitzen; Überhang- und Ausgleichsmandate gibt es nicht mehr. Zum Vergleich: 2021 waren es 736.' },
    { type: 'single', q: 'Wie kann der Bundestag eine Bundeskanzlerin oder einen Bundeskanzler abwählen?',
      options: ['Nur indem er mit Mehrheit eine Nachfolgerin oder einen Nachfolger wählt (konstruktives Misstrauensvotum)', 'Durch einfachen Mehrheitsbeschluss ohne Nachfolger', 'Durch eine Volksabstimmung', 'Gar nicht – nur der Bundespräsident kann den Kanzler entlassen'],
      correct: 0, info: 'Art. 67 GG – eine Lehre aus Weimar. Erfolgreich war es bisher nur 1982 (Kohl löst Schmidt ab).' },
    { type: 'cloze', q: 'Ergänzt die Regeln für eine Änderung des Grundgesetzes.',
      text: 'Für eine Grundgesetzänderung ist eine Mehrheit von [[zwei Dritteln|drei Vierteln|der Hälfte]] der Mitglieder des Bundestages und von [[zwei Dritteln|der Hälfte|drei Fünfteln]] der Stimmen des Bundesrates nötig.',
      info: 'Art. 79 Abs. 2 GG. Beispiel 2025: Änderung der Schuldenbremse für Verteidigung und Sondervermögen Infrastruktur.' },
    { type: 'sort', q: 'Verfassungsnorm oder Verfassungswirklichkeit?',
      categories: ['Norm (laut GG)', 'Wirklichkeit (Praxis)'],
      items: [
        ['Abgeordnete sind an Aufträge und Weisungen nicht gebunden', 0],
        ['Fraktionsdisziplin bestimmt meist das Abstimmungsverhalten', 1],
        ['Parteien wirken bei der politischen Willensbildung mit', 0],
        ['Parteien dominieren Kandidatenauswahl und öffentliche Debatten', 1],
        ['Das Parlament ist der Gesetzgeber', 0],
        ['Die meisten Gesetzentwürfe entstehen in den Ministerien', 1]
      ], info: 'Spannung zwischen Art. 38 GG (freies Mandat) und Art. 21 GG (Parteien) – ein klassisches Thema der Verfassungswirklichkeit.' },
    { type: 'text', q: 'Mit welchem Rechtsmittel können sich Bürgerinnen und Bürger beim Bundesverfassungsgericht gegen eine Verletzung ihrer Grundrechte wehren?',
      accept: ['Verfassungsbeschwerde', 'Verfassungsbeschwerden'],
      info: 'Jede und jeder kann sie einlegen – meist erst, nachdem der Rechtsweg ausgeschöpft ist. Über 95 % der Verfahren am BVerfG sind Verfassungsbeschwerden.' },
    { type: 'single', q: 'Wer wählt die Richterinnen und Richter des Bundesverfassungsgerichts?',
      options: ['Je zur Hälfte Bundestag und Bundesrat, jeweils mit Zweidrittelmehrheit', 'Die Bundesregierung', 'Der Bundespräsident allein', 'Die Bürgerinnen und Bürger direkt'],
      correct: 0, info: 'Die Zweidrittelmehrheit soll parteipolitisch ausgewogene Besetzungen sichern. Seit 2024 ist das auch im Grundgesetz abgesichert.' },
    { type: 'scale', q: 'Positioniert euch: Das Bundesverfassungsgericht sollte sich bei politischen Streitfragen stärker zurückhalten.',
      left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 }
  ]
});

POWI.add({
  id: 'q1-2', halbjahr: 'Q1', kc: 'Q1.2',
  title: 'Herausforderungen der Parteiendemokratie',
  subtitle: 'Funktionen von Parteien, Wahlrecht, Regierungsbildung, Partizipation, Populismus',
  questions: [
    { type: 'multi', q: 'Welche Funktionen erfüllen Parteien in der Demokratie?',
      options: ['Rekrutierung von politischem Personal', 'Bündelung gesellschaftlicher Interessen', 'Rechtsprechung in Verfassungsfragen', 'Mitwirkung an der politischen Willensbildung'],
      correct: [0, 1, 3], info: 'Art. 21 GG und § 1 Parteiengesetz. Rechtsprechung ist Sache der unabhängigen Gerichte.' },
    { type: 'single', q: 'Was hat die Wahlrechtsreform von 2023 vor allem verändert?',
      options: ['Überhang- und Ausgleichsmandate entfallen; Direktmandate müssen durch Zweitstimmen gedeckt sein', 'Die Erststimme wurde abgeschafft', 'Das Wahlalter wurde auf 16 Jahre gesenkt', 'Die Fünfprozenthürde wurde abgeschafft'],
      correct: 0, info: 'Folge: Bei der Wahl 2025 erhielten 23 Wahlkreissieger kein Mandat.' },
    { type: 'tf', q: 'Nach dem Urteil des Bundesverfassungsgerichts von 2024 gilt die Grundmandatsklausel (drei gewonnene Wahlkreise) vorerst weiter.',
      correct: true, info: 'Die Streichung war verfassungswidrig, solange die Fünfprozenthürde unverändert bleibt. Der Gesetzgeber kann eine Neuregelung treffen.' },
    { type: 'estimate', q: 'Wie hoch war die Wahlbeteiligung bei der Bundestagswahl im Februar 2025?', min: 50, max: 100, step: 0.5, correct: 82.5, tolerance: 2, unit: '%',
      info: '82,5 % – der höchste Wert seit der Wiedervereinigung.' },
    { type: 'match', q: 'Ordnet die Parteitypen ihrer Beschreibung zu.',
      pairs: [
        ['Volkspartei (Catch-all)', 'Breite Wählerschaft über Schichten und Milieus hinweg'],
        ['Klientelpartei', 'Vertritt vor allem die Interessen einer bestimmten Gruppe'],
        ['Weltanschauungs-/Milieupartei', 'Fest verankert in einem sozialen Milieu oder einer Weltanschauung'],
        ['Kartellpartei', 'Etablierte Parteien nutzen staatliche Ressourcen und schotten sich ab']
      ], info: 'Die klassischen Volksparteien verlieren seit Jahren an Bindungskraft – das Parteiensystem fragmentiert.' },
    { type: 'sort', q: 'Konventionelle oder unkonventionelle Partizipation?',
      categories: ['konventionell', 'unkonventionell'],
      items: [
        ['An einer Wahl teilnehmen', 0],
        ['An einer genehmigten Demonstration teilnehmen', 1],
        ['In einer Partei mitarbeiten', 0],
        ['Produkte aus politischen Gründen boykottieren', 1],
        ['Abgeordnete per E-Mail kontaktieren', 0],
        ['Sitzblockade (ziviler Ungehorsam)', 1]
      ], info: 'Konventionell = auf das institutionelle System bezogen (Wahlen, Parteien). Unkonventionell = außerhalb davon, legal oder (bei zivilem Ungehorsam) bewusst regelverletzend.' },
    { type: 'order', q: 'Von der Wahl zur Regierung: Bringt die Schritte in die richtige Reihenfolge.',
      items: ['Bundestagswahl', 'Sondierungsgespräche', 'Koalitionsverhandlungen', 'Unterzeichnung des Koalitionsvertrags', 'Wahl der Kanzlerin/des Kanzlers im Bundestag', 'Ernennung der Ministerinnen und Minister durch den Bundespräsidenten'],
      info: 'Zwischen Wahl und Vereidigung lagen 2025 rund zehn Wochen.' },
    { type: 'cloze', q: 'Ergänzt die Regeln zum Parteiverbot.',
      text: 'Über ein Parteiverbot entscheidet allein das [[Bundesverfassungsgericht|Bundesinnenministerium|Bundeskanzleramt]]. Den Antrag stellen können Bundestag, Bundesrat oder [[Bundesregierung|Bundespräsident|jede andere Partei]]. Voraussetzung ist, dass die Partei darauf ausgeht, die [[freiheitliche demokratische Grundordnung|Bundesregierung|Wirtschaftsordnung]] zu beseitigen.',
      info: 'Art. 21 Abs. 2 GG. Seit dem NPD-Urteil 2017 muss es zudem Anhaltspunkte geben, dass die Partei ihre Ziele auch erreichen könnte.' },
    { type: 'text', q: 'Wie heißt eine politische Strategie, die ein homogenes, „wahres Volk“ einer angeblich korrupten Elite gegenüberstellt?',
      accept: ['Populismus', 'Rechtspopulismus', 'Linkspopulismus'],
      info: 'Nach Jan-Werner Müller ist Populismus antipluralistisch: Populisten beanspruchen, allein für „das Volk“ zu sprechen.' },
    { type: 'single', q: 'Welche Aussage zur Parteienfinanzierung stimmt?',
      options: ['Staatliche Mittel dürfen die selbst erwirtschafteten Einnahmen einer Partei nicht übersteigen', 'Parteien werden vollständig vom Staat finanziert', 'Spenden an Parteien sind verboten', 'Jede Partei erhält unabhängig vom Wahlergebnis gleich viel Geld'],
      correct: 0, info: 'Relative Obergrenze: Die staatliche Teilfinanzierung hängt von Wählerstimmen sowie Beiträgen und Spenden ab.' },
    { type: 'scale', q: 'Positioniert euch: Das Wahlalter für Bundestagswahlen sollte auf 16 Jahre gesenkt werden.',
      left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 },
    { type: 'open', q: 'Was müssten Parteien tun, damit mehr junge Menschen bei ihnen mitmachen?' }
  ]
});
