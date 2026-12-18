POWI.add({
  id: 'e2-1', halbjahr: 'E2', kc: 'E2.1 · E2.2',
  title: 'Markt, Preisbildung und Marktversagen',
  subtitle: 'Marktmodell, Marktformen, Funktionen des Preises, staatliche Eingriffe',
  questions: [
    { type: 'single', q: 'Was passiert im Marktmodell, wenn beim aktuellen Preis ein Angebotsüberhang besteht?',
      options: ['Der Preis sinkt', 'Der Preis steigt', 'Die Nachfrage sinkt weiter', 'Nichts – der Markt ist im Gleichgewicht'],
      correct: 0, info: 'Anbieter bleiben auf Ware sitzen und senken die Preise, bis Angebot und Nachfrage übereinstimmen.' },
    { type: 'order', q: 'Bringt die Schritte nach einem Anstieg der Nachfrage in die richtige Reihenfolge.',
      items: ['Die Nachfrage steigt (Nachfragekurve verschiebt sich nach rechts)', 'Beim alten Preis entsteht ein Nachfrageüberhang', 'Der Preis steigt', 'Anbieter weiten das Angebot aus, einige Nachfrager steigen aus', 'Neues Gleichgewicht mit höherem Preis und höherer Menge'],
      info: 'Der Preis übernimmt hier seine Lenkungs- und Ausschaltungsfunktion.' },
    { type: 'match', q: 'Ordnet die Marktformen zu.',
      pairs: [
        ['Monopol', 'Ein Anbieter, viele Nachfrager'],
        ['Oligopol', 'Wenige Anbieter, viele Nachfrager'],
        ['Polypol', 'Viele Anbieter, viele Nachfrager'],
        ['Nachfragemonopol (Monopson)', 'Viele Anbieter, ein Nachfrager']
      ], info: 'Beispiele: Netzbetreiber (Monopol), Mineralöl (Oligopol), Wochenmarkt (Polypol).' },
    { type: 'multi', q: 'Welche Funktionen erfüllt der Preis auf einem Wettbewerbsmarkt?',
      options: ['Informations-/Signalfunktion', 'Lenkungsfunktion', 'Umverteilungsfunktion', 'Ausschaltungsfunktion'],
      correct: [0, 1, 3], info: 'Der Marktpreis sorgt nicht für gerechte Verteilung – das ist Aufgabe der Sozialpolitik.' },
    { type: 'sort', q: 'Welche Form von Marktversagen liegt vor?',
      categories: ['Externe Effekte', 'Öffentliche Güter', 'Informations­asymmetrie'],
      items: [
        ['CO₂-Ausstoß eines Kohlekraftwerks', 0],
        ['Deichschutz an der Küste', 1],
        ['Gebrauchtwagen mit verschwiegenem Unfallschaden', 2],
        ['Straßenbeleuchtung', 1],
        ['Fluglärm für Anwohner', 0],
        ['Versicherung kennt das Risiko der Kundin nicht genau', 2]
      ], info: 'In all diesen Fällen führt der Markt allein nicht zu einem effizienten Ergebnis – ein Grund für Staatseingriffe.' },
    { type: 'tf', q: 'Ein staatlicher Höchstpreis unterhalb des Gleichgewichtspreises führt zu einem Nachfrageüberhang.',
      correct: true, info: 'Beispiel Mietpreisregulierung: Mehr Menschen suchen zu diesem Preis Wohnungen, als angeboten werden.' },
    { type: 'estimate', q: 'Mietpreisbremse: Um wie viel Prozent darf die Miete bei Wiedervermietung höchstens über der ortsüblichen Vergleichsmiete liegen?', min: 0, max: 50, step: 1, correct: 10, tolerance: 0, unit: '%',
      info: 'Höchstens 10 %. Die Mietpreisbremse gilt in angespannten Wohnungsmärkten und wurde bis Ende 2029 verlängert.' },
    { type: 'text', q: 'Welcher Ökonom prägte das Bild der „unsichtbaren Hand“ des Marktes?',
      accept: ['Adam Smith', 'Smith'], info: 'Adam Smith, „Der Wohlstand der Nationen“ (1776).' },
    { type: 'cloze', q: 'Ergänzt die Aussagen zum Marktmodell.',
      text: 'Steigt die Nachfrage bei unverändertem Angebot, verschiebt sich die Nachfragekurve nach [[rechts|links|unten]]. Gleichgewichtspreis und Gleichgewichtsmenge [[steigen|sinken|bleiben gleich]].',
      info: 'Merke: Verschiebung der Kurve = Änderung bei gleichem Preis; Bewegung auf der Kurve = Reaktion auf den Preis.' },
    { type: 'single', q: 'Welche Aufgabe hat das Bundeskartellamt?',
      options: ['Es schützt den Wettbewerb, z. B. durch Fusionskontrolle und Verbot von Preisabsprachen', 'Es legt die Preise für Lebensmittel fest', 'Es zieht die Steuern ein', 'Es entscheidet über den Leitzins'],
      correct: 0, info: 'Grundlage ist das Gesetz gegen Wettbewerbsbeschränkungen (GWB).' },
    { type: 'scale', q: 'Positioniert euch: Der Staat sollte stärker in Märkte eingreifen, etwa bei Mieten oder Energiepreisen.',
      left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 }
  ]
});

POWI.add({
  id: 'e2-2', halbjahr: 'E2', kc: 'E2.1 · E2.3',
  title: 'Wachstum, Lebensqualität und Nachhaltigkeit',
  subtitle: 'BIP und alternative Wohlstandsindikatoren, Umweltpolitik, Emissionshandel',
  questions: [
    { type: 'single', q: 'Was misst das Bruttoinlandsprodukt (BIP)?',
      options: ['Den Wert aller im Inland in einem Jahr hergestellten Waren und Dienstleistungen (Endprodukte)', 'Das Vermögen aller Bürgerinnen und Bürger', 'Die Zufriedenheit der Bevölkerung', 'Die Summe aller Steuereinnahmen'],
      correct: 0, info: 'Das BIP ist ein Maß für die Wirtschaftsleistung – nicht automatisch für Wohlstand oder Lebensqualität.' },
    { type: 'multi', q: 'Was berücksichtigt das BIP nicht (angemessen)?',
      options: ['Unbezahlte Haus- und Pflegearbeit', 'Wie das Einkommen verteilt ist', 'Umsätze von Friseursalons', 'Umweltschäden als Wohlstandsverlust'],
      correct: [0, 1, 3], info: 'Paradox: Nach einem Unfall steigt das BIP sogar (Reparatur, Behandlung).' },
    { type: 'match', q: 'Ordnet die alternativen Wohlstandsindikatoren zu.',
      pairs: [
        ['Human Development Index (HDI)', 'Lebenserwartung, Bildung und Einkommen'],
        ['Nationaler Wohlfahrtsindex (NWI)', 'Konsum, gewichtet nach Verteilung, plus Hausarbeit, minus Umweltschäden'],
        ['Gini-Koeffizient', 'Ungleichheit der Einkommensverteilung (0 bis 1)'],
        ['Ökologischer Fußabdruck', 'Fläche, die zur Deckung des Ressourcenverbrauchs nötig ist']
      ], info: 'Jeder Indikator rückt andere Aspekte von Wohlstand in den Blick.' },
    { type: 'tf', q: 'Das reale BIP ist um Preisänderungen bereinigt, das nominale nicht.',
      correct: true, info: 'Wächst nur das nominale BIP, kann das allein an der Inflation liegen.' },
    { type: 'sort', q: 'Welche Art umweltpolitischer Instrumente ist das?',
      categories: ['Ordnungsrecht (Gebote/Verbote)', 'Marktbasiert/Anreize'],
      items: [
        ['Abgasgrenzwerte für Autos', 0],
        ['EU-Emissionshandel', 1],
        ['Verbot von Einweg-Plastikbesteck', 0],
        ['CO₂-Preis auf Heizöl und Benzin', 1],
        ['Förderprogramm für Wärmepumpen', 1],
        ['Pflicht zur Wärmedämmung bei Neubauten', 0]
      ], info: 'Marktbasierte Instrumente setzen Preise für Umweltverbrauch („externe Kosten internalisieren“), Ordnungsrecht schreibt Verhalten direkt vor.' },
    { type: 'order', q: 'Wie funktioniert der Emissionshandel („Cap and Trade“)? Bringt die Schritte in die richtige Reihenfolge.',
      items: ['Die Politik legt eine Obergrenze (Cap) für den CO₂-Ausstoß fest', 'Verschmutzungsrechte (Zertifikate) werden versteigert oder zugeteilt', 'Unternehmen handeln die Zertifikate untereinander', 'Wer günstig CO₂ einsparen kann, verkauft überschüssige Zertifikate', 'Emissionen sinken dort, wo es am kostengünstigsten ist'],
      info: 'Die Obergrenze sinkt jedes Jahr – so wird CO₂ knapper und teurer.' },
    { type: 'text', q: 'Gesucht ist der Leitbegriff: Entwicklung, die die Bedürfnisse der Gegenwart befriedigt, ohne künftigen Generationen die Möglichkeit dazu zu nehmen (Brundtland-Bericht 1987).',
      accept: ['Nachhaltigkeit', 'nachhaltige Entwicklung', 'Nachhaltige Entwicklung', 'sustainable development'],
      info: 'Häufig dargestellt im Drei-Säulen-Modell: ökologisch, ökonomisch, sozial.' },
    { type: 'estimate', q: 'Wie hoch war 2025 der feste CO₂-Preis pro Tonne im deutschen Brennstoffemissionshandel (Heizen und Verkehr)?', min: 0, max: 150, step: 5, correct: 55, tolerance: 5, unit: '€',
      info: '2025: 55 € pro Tonne, 2026: Preiskorridor 55–65 €. Danach soll der europäische Emissionshandel für Gebäude und Verkehr (ETS 2) übernehmen.' },
    { type: 'cloze', q: 'Ergänzt die Positionen in der Wachstumsdebatte.',
      text: 'Befürworter von [[grünem Wachstum|Postwachstum|Planwirtschaft]] setzen auf die [[Entkopplung|Verdopplung|Verstaatlichung]] von Wirtschaftswachstum und Ressourcenverbrauch durch technischen Fortschritt. Vertreter der Postwachstumsökonomie halten das für [[unrealistisch|selbstverständlich|bereits erreicht]].',
      info: 'Kernfrage: Gelingt eine absolute Entkopplung schnell genug, um die Klimaziele zu erreichen?' },
    { type: 'scale', q: 'Positioniert euch: Wirtschaftswachstum und wirksamer Klimaschutz sind miteinander vereinbar.',
      left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 }
  ]
});
