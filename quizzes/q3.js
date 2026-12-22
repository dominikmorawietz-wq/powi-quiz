POWI.add({
  id: 'q3-1', halbjahr: 'Q3', kc: 'Q3.1',
  title: 'Internationale Konflikte und Konfliktbearbeitung',
  subtitle: 'Theorien der internationalen Beziehungen, Vereinte Nationen, NATO, neue Kriege',
  questions: [
    { type: 'match', q: 'Ordnet die Theorien und Begriffe der internationalen Beziehungen zu.',
      pairs: [
        ['Realismus', 'Staaten streben in einem anarchischen System nach Macht und Sicherheit'],
        ['Liberalismus/Institutionalismus', 'Kooperation durch Verflechtung und internationale Institutionen'],
        ['Konstruktivismus', 'Ideen, Normen und Identitäten prägen die Interessen der Staaten'],
        ['Sicherheitsdilemma', 'Aufrüstung des einen erzeugt Unsicherheit beim anderen']
      ], info: 'Die Theorien sind „Brillen“: Sie lenken die Analyse eines Konflikts auf unterschiedliche Faktoren.' },
    { type: 'estimate', q: 'Wie viele Mitgliedstaaten haben die Vereinten Nationen?', min: 100, max: 250, step: 1, correct: 193, tolerance: 2, unit: 'Staaten',
      info: '193 Mitglieder; der Vatikan und Palästina haben Beobachterstatus.' },
    { type: 'multi', q: 'Welche Staaten sind ständige Mitglieder im UN-Sicherheitsrat?',
      options: ['China', 'Deutschland', 'Frankreich', 'Indien'],
      correct: [0, 2], info: 'Die „P5“: USA, Russland, China, Frankreich, Vereinigtes Königreich – jeweils mit Vetorecht. Dazu kommen 10 nichtständige Mitglieder für zwei Jahre.' },
    { type: 'order', q: 'Kapitel VII der UN-Charta: Bringt die Schritte des Sicherheitsrats in die richtige Reihenfolge.',
      items: ['Feststellung einer Bedrohung oder eines Bruchs des Friedens (Art. 39)', 'Aufforderung zu vorläufigen Maßnahmen (Art. 40)', 'Nichtmilitärische Sanktionen, z. B. Wirtschaftsembargo (Art. 41)', 'Militärische Maßnahmen (Art. 42)'],
      info: 'Militärische Gewalt ist nur als letztes Mittel vorgesehen – und scheitert oft am Veto eines ständigen Mitglieds.' },
    { type: 'tf', q: 'Art. 51 der UN-Charta erkennt das Recht auf individuelle und kollektive Selbstverteidigung im Fall eines bewaffneten Angriffs an.',
      correct: true, info: 'Darauf beruft sich die Ukraine seit dem russischen Angriff 2022; Unterstützung durch andere Staaten ist kollektive Selbstverteidigung.' },
    { type: 'sort', q: 'Militärische oder nichtmilitärische Konfliktbearbeitung?',
      categories: ['nichtmilitärisch', 'militärisch'],
      items: [
        ['Vermittlung durch eine neutrale dritte Partei (Mediation)', 0],
        ['UN-Blauhelmmission zur Überwachung eines Waffenstillstands', 1],
        ['Wirtschaftssanktionen', 0],
        ['Waffenlieferungen an eine Konfliktpartei', 1],
        ['Wahlbeobachtung durch die OSZE', 0],
        ['Luftschläge gegen militärische Ziele', 1]
      ], info: 'Zivile Krisenprävention ist meist günstiger und nachhaltiger – setzt aber die Bereitschaft der Konfliktparteien voraus.' },
    { type: 'text', q: 'Wie heißt das 2005 von der UN anerkannte Prinzip, nach dem die Staatengemeinschaft eingreifen soll, wenn ein Staat seine Bevölkerung nicht vor Völkermord oder schweren Verbrechen schützt?',
      accept: ['Schutzverantwortung', 'Responsibility to Protect', 'R2P', 'Responsibility to protect'],
      info: 'Responsibility to Protect (R2P). Angewendet z. B. in Libyen 2011 – seitdem umstritten.' },
    { type: 'cloze', q: 'Ergänzt die Fakten zur NATO.',
      text: 'Die NATO wurde [[1949|1955|1990]] gegründet. Nach Artikel [[5|51|20]] des Nordatlantikvertrags gilt ein bewaffneter Angriff auf ein Mitglied als Angriff auf alle. Als bisher letzte Staaten traten Finnland (2023) und [[Schweden|die Ukraine|Österreich]] (2024) bei.',
      info: 'Der Bündnisfall wurde bisher nur einmal ausgerufen: nach den Anschlägen vom 11. September 2001. Die NATO hat heute 32 Mitglieder.' },
    { type: 'single', q: 'Welches Merkmal kennzeichnet laut Herfried Münkler die „neuen Kriege“?',
      options: ['Entstaatlichung und Privatisierung der Gewalt, z. B. durch Warlords und Milizen', 'Kriegserklärungen zwischen souveränen Staaten', 'Klare Trennung von Soldaten und Zivilbevölkerung', 'Kurze Dauer mit eindeutigem Friedensschluss'],
      correct: 0, info: 'Weitere Merkmale: Asymmetrie und lange Dauer. Der Krieg Russlands gegen die Ukraine zeigt, dass auch klassische zwischenstaatliche Kriege zurück sind.' },
    { type: 'estimate', q: 'Wie viel Prozent ihres BIP sollen die NATO-Staaten laut Gipfel in Den Haag (2025) bis 2035 insgesamt für Verteidigung und Sicherheit ausgeben?', min: 0, max: 10, step: 0.5, correct: 5, tolerance: 0, unit: '%',
      info: '5 % – davon 3,5 % für Kernverteidigung und 1,5 % für sicherheitsrelevante Infrastruktur. Das alte Ziel lag bei 2 %.' },
    { type: 'scale', q: 'Positioniert euch: Deutschland sollte in Europa eine militärische Führungsrolle übernehmen.',
      left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 }
  ]
});

POWI.add({
  id: 'q3-2', halbjahr: 'Q3', kc: 'Q3.2',
  title: 'Globalisierung und Welthandel',
  subtitle: 'Dimensionen der Globalisierung, Freihandel und Protektionismus, WTO, Lieferketten',
  questions: [
    { type: 'match', q: 'Ordnet die Dimensionen der Globalisierung einem Beispiel zu.',
      pairs: [
        ['ökonomisch', 'Ein Smartphone wird aus Teilen aus über 30 Ländern gebaut'],
        ['politisch', 'Staaten verhandeln in internationalen Organisationen über globale Regeln'],
        ['kulturell', 'Serien und Musik werden weltweit gleichzeitig gestreamt'],
        ['ökologisch', 'CO₂-Emissionen wirken unabhängig davon, wo sie entstehen']
      ], info: 'Globalisierung = zunehmende weltweite Verflechtung in allen Lebensbereichen.' },
    { type: 'single', q: 'Was besagt David Ricardos Theorie der komparativen Kostenvorteile?',
      options: ['Handel lohnt sich für beide Länder, wenn sich jedes auf das spezialisiert, was es relativ günstiger herstellt', 'Nur das Land mit den absolut niedrigsten Kosten profitiert vom Handel', 'Länder sollten alle Güter selbst herstellen', 'Zölle erhöhen den Wohlstand aller Länder'],
      correct: 0, info: 'Selbst ein Land, das alles günstiger herstellen kann, gewinnt durch Spezialisierung und Handel.' },
    { type: 'sort', q: 'Freihandel oder Protektionismus?',
      categories: ['Freihandel', 'Protektionismus'],
      items: [
        ['Zölle auf Stahlimporte', 1],
        ['Abbau von Zöllen durch ein Handelsabkommen', 0],
        ['Importquoten', 1],
        ['Subventionen, um heimische Unternehmen vor ausländischer Konkurrenz zu schützen', 1],
        ['Meistbegünstigungsprinzip der WTO', 0],
        ['EU-Mercosur-Abkommen', 0]
      ], info: 'Auch technische Standards oder Exportbeschränkungen können als „nichttarifäre Handelshemmnisse“ wirken.' },
    { type: 'tf', q: 'Die Streitschlichtung der Welthandelsorganisation (WTO) ist seit 2019 nur eingeschränkt arbeitsfähig, weil die USA die Neubesetzung der Berufungsinstanz blockieren.',
      correct: true, info: 'Ohne Berufungsinstanz können Staaten Urteile „ins Leere“ anfechten. Die EU und andere nutzen eine Ersatzlösung (MPIA).' },
    { type: 'estimate', q: 'Wie hoch ist die Exportquote Deutschlands (Exporte von Waren und Dienstleistungen in % des BIP) ungefähr?', min: 0, max: 100, step: 1, correct: 43, tolerance: 6, unit: '%',
      info: 'Allein die Warenexporte entsprechen 35 % des BIP (Destatis 2025), mit Dienstleistungen sind es gut 40 % – viel höher als in den USA (gut 10 %). Das macht Deutschland verwundbar für Handelskonflikte.' },
    { type: 'order', q: 'Bringt die Meilensteine der Globalisierung in die richtige Reihenfolge.',
      items: ['Allgemeines Zoll- und Handelsabkommen GATT', 'Ende des Kalten Krieges', 'Gründung der Welthandelsorganisation WTO', 'WTO-Beitritt Chinas', 'Weltfinanzkrise nach der Lehman-Pleite', 'Pauschale US-Zölle auf Importe aus fast allen Ländern („Liberation Day“)'],
      info: '1947 – 1989/91 – 1995 – 2001 – 2008/09 – 2025.' },
    { type: 'multi', q: 'Welche Faktoren haben die Globalisierung seit den 1990er-Jahren beschleunigt?',
      options: ['Sinkende Transportkosten (z. B. Container)', 'Digitalisierung und Internet', 'Abbau von Handelsschranken', 'Rückkehr zum Goldstandard'],
      correct: [0, 1, 2], info: 'Heute spricht man eher von „Slowbalisation“: Handel wächst langsamer, Lieferketten werden politisch abgesichert.' },
    { type: 'text', q: 'Wie nennt man die Verlagerung von Lieferketten in politisch verbündete Staaten?',
      accept: ['Friendshoring', 'Friend-Shoring', 'Friend Shoring', 'Ally-Shoring', 'Allyshoring'],
      info: 'Verwandt: Reshoring (Rückverlagerung ins Inland) und Nearshoring (in Nachbarländer). Ziel ist weniger Abhängigkeit, etwa von China.' },
    { type: 'cloze', q: 'Ergänzt die Wirkungen eines Importzolls.',
      text: 'Ein Zoll auf Importe [[erhöht|senkt|verändert nicht]] die Preise importierter Güter im Inland. Kurzfristig schützt er [[heimische Produzenten|ausländische Exporteure|die Verbraucher]], kann aber [[Gegenzölle|Exportsubventionen|Wechselkursgewinne]] der Handelspartner auslösen.',
      info: 'Den Zoll zahlen zunächst die importierenden Unternehmen – meist geben sie ihn über höhere Preise an Verbraucher weiter.' },
    { type: 'single', q: 'Was versteht man unter „Global Governance“?',
      options: ['Das Regieren über Staatsgrenzen hinweg durch Staaten, internationale Organisationen und nichtstaatliche Akteure', 'Eine Weltregierung mit eigener Armee', 'Die Herrschaft eines Staates über alle anderen', 'Die Verwaltung multinationaler Konzerne'],
      correct: 0, info: 'Beispiele: Klimakonferenzen, G20, WTO – oft ohne Durchsetzungsmacht, daher auf Kooperation angewiesen.' },
    { type: 'scale', q: 'Positioniert euch: Die Globalisierung hat für Deutschland mehr Vorteile als Nachteile.',
      left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 }
  ]
});
