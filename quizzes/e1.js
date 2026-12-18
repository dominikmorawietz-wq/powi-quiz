POWI.add({
  id: 'e1-1', halbjahr: 'E1', kc: 'E1.1',
  title: 'Leben und arbeiten in einer sich wandelnden Gesellschaft',
  subtitle: 'Sozialstruktur, soziale Ungleichheit, demografischer Wandel, Arbeitswelt',
  questions: [
    { type: 'single', q: 'Was beschreibt der Begriff „Sozialstruktur“?',
      options: ['Die Gliederung einer Gesellschaft nach Merkmalen wie Einkommen, Bildung, Beruf und Alter', 'Die Organisation der sozialen Sicherungssysteme', 'Die Zahl der Vereine in einer Gemeinde', 'Das Verhältnis von Bundestag und Bundesrat'],
      correct: 0, info: 'Sozialstruktur = dauerhafte Verteilung von Gruppen und Ressourcen in einer Gesellschaft.' },
    { type: 'match', q: 'Ordnet die Modelle sozialer Ungleichheit ihrem Kerngedanken zu.',
      pairs: [
        ['Klassenmodell (Marx)', 'Stellung zu den Produktionsmitteln'],
        ['Schichtmodell', 'Rangordnung nach Einkommen, Bildung und Beruf'],
        ['Sinus-Milieus', 'Soziale Lage kombiniert mit Werthaltungen und Lebensstil'],
        ['Individualisierungsthese (Beck)', 'Herauslösung aus traditionellen Bindungen, „Fahrstuhleffekt“']
      ], info: 'Je jünger das Modell, desto stärker rücken Lebensstile und individuelle Entscheidungen in den Blick.' },
    { type: 'tf', q: 'Als armutsgefährdet gilt in der EU, wer weniger als 60 % des mittleren Nettoäquivalenzeinkommens (Median) zur Verfügung hat.',
      correct: true, info: 'Es handelt sich um relative Armut: Gemessen wird am mittleren Einkommen der jeweiligen Gesellschaft.' },
    { type: 'estimate', q: 'Wie hoch ist die Armutsgefährdungsquote in Deutschland ungefähr?', min: 0, max: 40, step: 1, correct: 15, tolerance: 2, unit: '%',
      info: 'Laut Statistischem Bundesamt (EU-SILC) liegt sie seit Jahren bei etwa 15 bis 16 % der Bevölkerung.' },
    { type: 'order', q: 'Bringt die Formen des Altersaufbaus der Bevölkerung in Deutschland in die zeitliche Reihenfolge.',
      items: ['Pyramide (viele Junge, wenige Alte)', 'Glocke (Geburtenrückgang nach Kriegen und Krisen)', 'Urne (schmale Basis, breite mittlere und obere Jahrgänge)'],
      info: 'Um 1910 Pyramide, Mitte des 20. Jh. eher Glocke, heute Urne: Die Babyboomer gehen jetzt in Rente.' },
    { type: 'multi', q: 'Welche Faktoren treiben den demografischen Wandel in Deutschland an?',
      options: ['Geburtenrate deutlich unter dem Bestandserhaltungsniveau von 2,1', 'Steigende Lebenserwartung', 'Starker Rückgang der Lebenserwartung seit 1990', 'Renteneintritt der geburtenstarken Babyboomer-Jahrgänge'],
      correct: [0, 1, 3], info: 'Die Geburtenrate liegt zuletzt bei rund 1,35 Kindern pro Frau. Zuwanderung bremst die Alterung, hält sie aber nicht auf.' },
    { type: 'text', q: 'Wie nennt Ulrich Beck den Befund, dass alle Schichten gemeinsam „eine Etage höher“ fahren, die Abstände aber bleiben?',
      accept: ['Fahrstuhleffekt', 'Fahrstuhl-Effekt', 'Fahrstuhl'], hint: 'Ein Gerät im Treppenhaus …',
      info: 'Fahrstuhleffekt: Wohlstand und Bildung steigen für (fast) alle, die Ungleichheit bleibt jedoch bestehen.' },
    { type: 'sort', q: 'Normalarbeitsverhältnis oder atypische Beschäftigung?',
      categories: ['Normalarbeitsverhältnis', 'atypisch'],
      items: [
        ['Unbefristete Vollzeitstelle mit Sozialversicherung', 0],
        ['Leiharbeit über eine Zeitarbeitsfirma', 1],
        ['Minijob', 1],
        ['Befristeter Arbeitsvertrag', 1],
        ['Festanstellung als Industriemechanikerin in Vollzeit', 0],
        ['Solo-Selbstständigkeit als Lieferfahrer über eine App', 1]
      ], info: 'Atypische Beschäftigung (befristet, Teilzeit unter 20 Std., Leiharbeit, Minijob) und Plattformarbeit verändern die Arbeitswelt.' },
    { type: 'cloze', q: 'Ergänzt den Lückentext zum Strukturwandel.',
      text: 'Der Wandel von der Industrie- zur [[Dienstleistungsgesellschaft|Agrargesellschaft|Ständegesellschaft]] zeigt sich daran, dass heute rund [[drei Viertel|ein Viertel|die Hälfte]] der Erwerbstätigen im [[tertiären|primären|sekundären]] Sektor arbeiten.',
      info: 'Gut 75 % arbeiten im Dienstleistungssektor; Digitalisierung und KI verändern nun auch viele Bürotätigkeiten.' },
    { type: 'single', q: 'Was meint „Pluralisierung der Lebensformen“?',
      options: ['Neben der klassischen Familie gewinnen andere Lebensformen an Bedeutung, z. B. Alleinlebende, Patchwork- und Regenbogenfamilien', 'Immer mehr Menschen leben in Großfamilien', 'Die Zahl der Eheschließungen hat sich seit 1990 verdoppelt', 'Alle Lebensformen werden rechtlich abgeschafft'],
      correct: 0, info: 'Pluralisierung = Vielfalt der Lebensformen wächst; Individualisierung = mehr Wahlfreiheit, aber auch mehr Risiken.' },
    { type: 'scale', q: 'Positioniert euch: Die Digitalisierung bringt meiner Generation auf dem Arbeitsmarkt mehr Chancen als Risiken.',
      left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 }
  ]
});

POWI.add({
  id: 'e1-2', halbjahr: 'E1', kc: 'E1.5',
  title: 'Migration und Integration',
  subtitle: 'Ursachen von Migration, Asyl und Staatsangehörigkeit, Integrationsdimensionen',
  questions: [
    { type: 'sort', q: 'Push- oder Pull-Faktor?',
      categories: ['Push (Herkunftsland)', 'Pull (Zielland)'],
      items: [
        ['Krieg und politische Verfolgung', 0],
        ['Fachkräftemangel und offene Stellen', 1],
        ['Dürren und Ernteausfälle durch den Klimawandel', 0],
        ['Rechtssicherheit und politische Stabilität', 1],
        ['Hohe Arbeitslosigkeit', 0],
        ['Familie und Bekannte leben bereits dort', 1]
      ], info: 'Push-Faktoren drängen aus dem Herkunftsland, Pull-Faktoren ziehen ins Zielland. Meist wirken beide zusammen.' },
    { type: 'order', q: 'Bringt die Etappen der Migrationsgeschichte der Bundesrepublik in die richtige Reihenfolge.',
      items: ['Anwerbeabkommen mit Italien („Gastarbeiter“)', 'Anwerbestopp', 'Starker Zuzug von (Spät-)Aussiedlern nach dem Ende des Kalten Krieges', 'Zuwanderungsgesetz: Deutschland erkennt sich als Einwanderungsland an', 'Hohe Fluchtzuwanderung, v. a. aus Syrien', 'Weiterentwickeltes Fachkräfteeinwanderungsgesetz mit „Chancenkarte“'],
      info: '1955 – 1973 – um 1990 – 2005 – 2015/16 – 2023/24.' },
    { type: 'match', q: 'Ordnet die Dimensionen der Integration (nach Heckmann) zu.',
      pairs: [
        ['strukturell', 'Zugang zu Bildung, Arbeitsmarkt, Wohnungsmarkt'],
        ['kulturell', 'Spracherwerb, Kenntnis von Normen und Regeln'],
        ['sozial', 'Freundschaften, Vereine, Kontakte zur Aufnahmegesellschaft'],
        ['identifikativ', 'Gefühl der Zugehörigkeit zum Aufnahmeland']
      ], info: 'Integration ist ein wechselseitiger Prozess – Zugewanderte und Aufnahmegesellschaft sind gefordert.' },
    { type: 'tf', q: 'Das Asylrecht für politisch Verfolgte ist im Grundgesetz als Grundrecht verankert (Art. 16a GG).',
      correct: true, info: 'Seit dem Asylkompromiss 1993 gilt es eingeschränkt: Wer über einen sicheren Drittstaat einreist, kann sich nicht darauf berufen. Viele erhalten daher Schutz nach der Genfer Flüchtlingskonvention oder subsidiären Schutz.' },
    { type: 'single', q: 'Wer ist nach der Genfer Flüchtlingskonvention ein Flüchtling?',
      options: ['Wer wegen Rasse, Religion, Nationalität, politischer Überzeugung oder Zugehörigkeit zu einer sozialen Gruppe verfolgt wird', 'Jede Person, die in einem anderen Land arbeiten möchte', 'Wer vor Armut flieht', 'Jede Person ohne Pass'],
      correct: 0, info: 'Wirtschaftliche Not allein begründet keinen Flüchtlingsstatus. Bei Krieg kann subsidiärer Schutz greifen.' },
    { type: 'text', q: 'Wie heißt das Integrationsmodell, bei dem Zugewanderte ihre Herkunftskultur weitgehend aufgeben und sich vollständig anpassen?',
      accept: ['Assimilation', 'Assimilierung'],
      info: 'Gegenmodelle: Multikulturalismus (Nebeneinander der Kulturen) und Integration als wechselseitige Annäherung.' },
    { type: 'estimate', q: 'Welcher Anteil der Bevölkerung in Deutschland hat eine Einwanderungsgeschichte (selbst oder beide Eltern seit 1950 eingewandert)?', min: 0, max: 60, step: 1, correct: 25, tolerance: 3, unit: '%',
      info: 'Laut Mikrozensus 2024 gut ein Viertel. Nach der älteren, weiteren Definition „Migrationshintergrund“ knapp 30 %.' },
    { type: 'multi', q: 'Was gilt nach dem reformierten Staatsangehörigkeitsrecht (Stand 2026)?',
      options: ['Mehrstaatigkeit ist grundsätzlich erlaubt', 'Einbürgerung ist in der Regel nach 5 Jahren rechtmäßigem Aufenthalt möglich', '„Turbo-Einbürgerung“ schon nach 3 Jahren bei besonderen Integrationsleistungen', 'Deutschkenntnisse sind für die Einbürgerung nicht nötig'],
      correct: [0, 1], info: 'Die Reform von 2024 erlaubte Mehrstaatigkeit und verkürzte die Frist auf 5 Jahre. Die 3-Jahres-Regel hat der Bundestag 2025 wieder abgeschafft.' },
    { type: 'cloze', q: 'Ergänzt die Prinzipien des Staatsangehörigkeitsrechts.',
      text: 'Das [[Ius soli|Ius sanguinis|Ius civile]] (Geburtsortprinzip) ergänzt in Deutschland seit [[2000|1949|2015]] das [[Abstammungsprinzip|Territorialprinzip|Wohnortprinzip]].',
      info: 'Kinder ausländischer Eltern werden mit Geburt deutsch, wenn ein Elternteil seit einigen Jahren rechtmäßig hier lebt (heute: 5 Jahre).' },
    { type: 'scale', q: 'Positioniert euch: Deutschland ist ein Einwanderungsland – und sollte das auch offensiv sagen.',
      left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 },
    { type: 'open', q: 'Was ist aus eurer Sicht der wichtigste Schlüssel für gelingende Integration?' }
  ]
});
