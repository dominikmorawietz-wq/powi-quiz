POWI.add({
  id: 'q4-1', halbjahr: 'Q4', kc: 'Q4.1',
  title: 'Das politische System Europas: Vertiefung und Erweiterung',
  subtitle: 'EU-Organe, Gesetzgebung, Integrationsschritte, Beitrittskriterien, Demokratiedefizit',
  questions: [
    { type: 'match', q: 'Ordnet die EU-Organe ihrer Hauptaufgabe zu.',
      pairs: [
        ['Europäisches Parlament', 'Direkt gewählt, beschließt Gesetze gemeinsam mit dem Rat'],
        ['Rat der EU (Ministerrat)', 'Fachministerinnen und -minister der Mitgliedstaaten, Gesetzgebung'],
        ['Europäischer Rat', 'Staats- und Regierungschefs, legt politische Leitlinien fest'],
        ['Europäische Kommission', 'Initiativrecht, „Hüterin der Verträge“'],
        ['Europäischer Gerichtshof', 'Sichert die einheitliche Auslegung des EU-Rechts']
      ], info: 'Achtung Verwechslungsgefahr: Rat der EU und Europäischer Rat sind zwei verschiedene Organe.' },
    { type: 'order', q: 'Bringt die Schritte der europäischen Integration in die richtige Reihenfolge.',
      items: ['Montanunion (EGKS)', 'Römische Verträge: Gründung der EWG', 'Vertrag von Maastricht: Gründung der EU', 'Euro-Bargeld wird eingeführt', 'Vertrag von Lissabon tritt in Kraft', 'Austritt des Vereinigten Königreichs (Brexit)'],
      info: '1951/52 – 1957 – 1992/93 – 2002 – 2009 – 2020.' },
    { type: 'single', q: 'Wie läuft das ordentliche Gesetzgebungsverfahren der EU ab?',
      options: ['Die Kommission schlägt vor, Parlament und Rat beschließen gleichberechtigt', 'Das Parlament schlägt vor und beschließt allein', 'Der Europäische Rat beschließt Gesetze einstimmig', 'Der EuGH erlässt die Gesetze'],
      correct: 0, info: 'Verordnungen gelten unmittelbar, Richtlinien müssen die Mitgliedstaaten in nationales Recht umsetzen.' },
    { type: 'tf', q: 'Der Europäische Rat und der Europarat sind dasselbe Organ.',
      correct: false, info: 'Der Europarat ist eine eigenständige Organisation mit 46 Staaten (Sitz Straßburg). Zu ihm gehört der Europäische Gerichtshof für Menschenrechte.' },
    { type: 'estimate', q: 'Wie viele Mitgliedstaaten hat die Europäische Union?', min: 10, max: 40, step: 1, correct: 27, tolerance: 0, unit: 'Staaten',
      info: '27 seit dem Brexit 2020. Beitrittskandidaten sind u. a. die Staaten des Westbalkans, die Ukraine, die Republik Moldau und Georgien.' },
    { type: 'cloze', q: 'Ergänzt die Regel der doppelten Mehrheit im Rat.',
      text: 'Bei Abstimmungen mit qualifizierter Mehrheit im Rat müssen [[55|50|75]] % der Mitgliedstaaten zustimmen, die zusammen mindestens [[65|50|80]] % der EU-Bevölkerung vertreten.',
      info: 'In der Außen- und Sicherheitspolitik sowie bei Steuern gilt dagegen meist Einstimmigkeit – jedes Land hat ein Veto.' },
    { type: 'sort', q: 'Vertiefung oder Erweiterung?',
      categories: ['Vertiefung', 'Erweiterung'],
      items: [
        ['Osterweiterung um zehn Staaten 2004', 1],
        ['Einführung des Euro', 0],
        ['Beitrittsverhandlungen mit der Ukraine', 1],
        ['Vertrag von Lissabon', 0],
        ['Beitritt Kroatiens 2013', 1],
        ['Reform des Gemeinsamen Europäischen Asylsystems (GEAS)', 0]
      ], info: 'Vertiefung = mehr Zusammenarbeit/Kompetenzen; Erweiterung = mehr Mitglieder. Zielkonflikt: Mehr Mitglieder erschweren einstimmige Entscheidungen.' },
    { type: 'multi', q: 'Welche Bedingungen gehören zu den Kopenhagener Kriterien für einen EU-Beitritt?',
      options: ['Stabile Institutionen für Demokratie, Rechtsstaatlichkeit und Menschenrechte', 'Funktionsfähige Marktwirtschaft', 'Mitgliedschaft in der NATO', 'Übernahme des gesamten EU-Rechts (Acquis)'],
      correct: [0, 1, 3], info: 'Hinzu kommt die Aufnahmefähigkeit der EU selbst.' },
    { type: 'text', q: 'Nach welchem Prinzip soll die EU nur dann handeln, wenn Ziele auf Ebene der Mitgliedstaaten nicht ausreichend erreicht werden können?',
      accept: ['Subsidiarität', 'Subsidiaritätsprinzip', 'Subsidiaritaet'],
      info: 'Art. 5 EUV. Nationale Parlamente können eine „Subsidiaritätsrüge“ erheben.' },
    { type: 'single', q: 'Welches Argument wird häufig für ein „Demokratiedefizit“ der EU angeführt?',
      options: ['Das direkt gewählte Parlament hat kein eigenes Initiativrecht für Gesetze', 'Die EU hat kein Parlament', 'Die Bürgerinnen und Bürger dürfen nicht wählen', 'Alle Entscheidungen trifft der EuGH'],
      correct: 0, info: 'Gegenargument: Die Regierungen im Rat sind national demokratisch legitimiert; seit Lissabon hat das Parlament deutlich mehr Rechte.' },
    { type: 'scale', q: 'Positioniert euch: Die EU sollte in der Außenpolitik auf das Einstimmigkeitsprinzip verzichten.',
      left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 },
    { type: 'open', q: 'Welches Thema der EU-Politik betrifft euch persönlich am meisten – und warum?' }
  ]
});

POWI.add({
  id: 'q4-2', halbjahr: 'Q4', kc: 'Q4.2',
  title: 'Chancen und Risiken der wirtschaftlichen Integration Europas',
  subtitle: 'Binnenmarkt, Währungsunion, Konvergenzkriterien, Eurokrise, Fiskalregeln',
  questions: [
    { type: 'multi', q: 'Welche der folgenden gehören zu den vier Grundfreiheiten des Binnenmarkts?',
      options: ['Freier Warenverkehr', 'Personenfreizügigkeit', 'Einheitlicher Einkommensteuersatz', 'Freier Kapitalverkehr'],
      correct: [0, 1, 3], info: 'Die vierte Grundfreiheit ist die Dienstleistungsfreiheit. Steuern sind weitgehend Sache der Mitgliedstaaten.' },
    { type: 'estimate', q: 'Wie viele Staaten haben den Euro als Währung (Stand 2026)?', min: 10, max: 30, step: 1, correct: 21, tolerance: 0, unit: 'Staaten',
      info: '21 – Bulgarien ist am 1. Januar 2026 als jüngstes Mitglied beigetreten.' },
    { type: 'single', q: 'Wer ist für die Geldpolitik im Euroraum zuständig?',
      options: ['Die Europäische Zentralbank (EZB) in Frankfurt', 'Die Europäische Kommission', 'Die Finanzministerinnen und -minister der Eurostaaten', 'Das Europäische Parlament'],
      correct: 0, info: 'Die EZB ist unabhängig und vorrangig der Preisstabilität verpflichtet. Die Fiskalpolitik bleibt bei den Mitgliedstaaten.' },
    { type: 'match', q: 'Ordnet die Konvergenzkriterien (Maastricht) zu.',
      pairs: [
        ['Haushaltsdefizit', 'höchstens 3 % des BIP'],
        ['Staatsschuldenstand', 'höchstens 60 % des BIP'],
        ['Inflationsrate', 'höchstens 1,5 Prozentpunkte über den drei preisstabilsten Ländern'],
        ['Langfristige Zinsen', 'höchstens 2 Prozentpunkte über den drei preisstabilsten Ländern']
      ], info: 'Außerdem: zwei Jahre stabiler Wechselkurs im Wechselkursmechanismus WKM II.' },
    { type: 'sort', q: 'Chance oder Risiko der Währungsunion?',
      categories: ['Chance', 'Risiko'],
      items: [
        ['Kein Wechselkursrisiko im Handel zwischen Eurostaaten', 0],
        ['Ein einheitlicher Leitzins passt nicht für alle Länder', 1],
        ['Preise lassen sich leichter vergleichen', 0],
        ['Abwertung der eigenen Währung als Anpassungsinstrument fällt weg', 1],
        ['Geringere Kosten beim Geldumtausch', 0],
        ['Schuldenkrisen einzelner Staaten können andere anstecken', 1]
      ], info: 'Theorie des optimalen Währungsraums (Mundell): Ohne flexible Wechselkurse braucht es mobile Arbeitskräfte, flexible Löhne oder Transfers.' },
    { type: 'order', q: 'Bringt die Ereignisse der Euro- und Staatsschuldenkrise in die richtige Reihenfolge.',
      items: ['Weltfinanzkrise nach der Pleite von Lehman Brothers', 'Griechenland muss seine Defizitzahlen massiv nach oben korrigieren', 'Erste Hilfskredite für Griechenland und Rettungsschirm EFSF', 'EZB-Präsident Draghi: „Whatever it takes“', 'Corona-Aufbaufonds NextGenerationEU mit gemeinsamen EU-Schulden'],
      info: '2008 – 2009 – 2010 – 2012 – 2020. Der dauerhafte Rettungsschirm ESM folgte im Oktober 2012.' },
    { type: 'tf', q: 'Die „No-Bail-out-Klausel“ (Art. 125 AEUV) schließt grundsätzlich aus, dass die EU oder andere Mitgliedstaaten für die Schulden eines Mitgliedstaats haften.',
      correct: true, info: 'Die Rettungskredite der Eurokrise wurden deshalb als Kredite gegen Auflagen gestaltet – ihre Vereinbarkeit mit Art. 125 war heftig umstritten.' },
    { type: 'text', q: 'Wie heißt der dauerhafte Rettungsschirm, der seit 2012 Eurostaaten in Zahlungsschwierigkeiten Kredite gegen Auflagen gewährt? (Abkürzung reicht)',
      accept: ['ESM', 'Europäischer Stabilitätsmechanismus', 'Europaeischer Stabilitaetsmechanismus'],
      info: 'Europäischer Stabilitätsmechanismus mit Sitz in Luxemburg.' },
    { type: 'cloze', q: 'Ergänzt die Aussagen zu den EU-Fiskalregeln.',
      text: 'Der Stabilitäts- und Wachstumspakt wurde [[2024|2011|1999]] reformiert: Statt einheitlicher Sparvorgaben gibt es nun [[länderspezifische Ausgabenpfade|einen gemeinsamen EU-Finanzminister|feste Zinssätze]]. Die Referenzwerte von [[3|5|10]] % Defizit und 60 % Schuldenstand bleiben bestehen.',
      info: 'Neu ist eine nationale Ausweichklausel, die viele Staaten 2025 für höhere Verteidigungsausgaben genutzt haben.' },
    { type: 'scale', q: 'Positioniert euch: Die Eurostaaten sollten gemeinsame Anleihen (Eurobonds) ausgeben.',
      left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 }
  ]
});
