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
  id: 'e1-2b', halbjahr: 'E1', kc: 'E1.2',
  title: 'Herausforderungen des sozialen Wandels für die Politik',
  subtitle: 'Politikzyklus, Politikdimensionen, Familien-, Bildungs-, Geschlechter- und Migrationspolitik',
  questions: [
    { type: 'order', q: 'Bringt die Phasen des Politikzyklus in die richtige Reihenfolge.',
      items: ['Problemwahrnehmung', 'Agenda-Setting: Das Problem kommt auf die politische Tagesordnung', 'Politikformulierung und Entscheidung', 'Umsetzung (Implementierung)', 'Bewertung (Evaluation)', 'Neuformulierung oder Beendigung'],
      info: 'Der Politikzyklus ist ein Modell: In der Wirklichkeit überlappen sich die Phasen oft.' },
    { type: 'sort', q: 'Polity, Policy oder Politics?',
      categories: ['Polity (Form)', 'Policy (Inhalt)', 'Politics (Prozess)'],
      items: [
        ['Das Grundgesetz weist die Bildung den Ländern zu', 0],
        ['Die Höhe des Kindergeldes', 1],
        ['Streit in der Koalition über Kürzungen beim Elterngeld', 2],
        ['Zustimmungspflicht des Bundesrates', 0],
        ['Die Ziele des Startchancen-Programms', 1],
        ['Sozialverbände machen öffentlich Druck', 2]
      ], info: 'Polity = Institutionen und Regeln, Policy = Inhalte und Ziele, Politics = Konflikte, Interessen, Machtkampf.' },
    { type: 'match', q: 'Ordnet den Politikfeldern jeweils eine passende Maßnahme zu.',
      pairs: [
        ['Familienpolitik', 'Elterngeld'],
        ['Bildungspolitik', 'BAföG'],
        ['Geschlechterpolitik', 'Mindestanteil von Frauen in Vorständen großer Unternehmen'],
        ['Migrationspolitik', 'Integrations- und Sprachkurse']
      ], info: 'Viele Herausforderungen betreffen mehrere Politikfelder zugleich, z. B. der Fachkräftemangel.' },
    { type: 'single', q: 'Warum wird das Ehegattensplitting aus gleichstellungspolitischer Sicht kritisiert?',
      options: ['Es begünstigt Ehen mit großem Einkommensunterschied und setzt geringe Anreize zur Erwerbstätigkeit des zweiten Partners', 'Es benachteiligt Ehepaare gegenüber Unverheirateten', 'Es gilt nur für Paare mit Kindern', 'Es wurde 2020 abgeschafft'],
      correct: 0, info: 'Befürworter sehen darin den Schutz der Ehe als Wirtschaftsgemeinschaft (Art. 6 GG); Kritiker fordern eine Individualbesteuerung.' },
    { type: 'estimate', q: 'Wie hoch ist der unbereinigte Gender Pay Gap in Deutschland ungefähr? (Frauen verdienen pro Stunde … % weniger als Männer)', min: 0, max: 40, step: 1, correct: 16, tolerance: 2, unit: '%',
      info: 'Laut Statistischem Bundesamt rund 16 % (2025). Bereinigt um Beruf, Branche, Arbeitszeit u. a. bleiben etwa 6 %.' },
    { type: 'tf', q: 'Seit 2013 haben Kinder ab dem ersten Geburtstag einen Rechtsanspruch auf einen Betreuungsplatz.',
      correct: true, info: 'Seit August 2026 gibt es zudem schrittweise einen Rechtsanspruch auf Ganztagsbetreuung für Grundschulkinder, beginnend mit Klasse 1.' },
    { type: 'multi', q: 'Welche Faktoren tragen laut Bildungsstudien zur Bildungsungleichheit in Deutschland bei?',
      options: ['Enge Kopplung von sozialer Herkunft und Kompetenzen', 'Frühe Aufteilung auf verschiedene Schulformen', 'Ein in allen Bundesländern einheitliches Schulsystem', 'Unterschiedliche Sprachkenntnisse beim Schuleintritt'],
      correct: [0, 1, 3], info: 'Bildung ist Ländersache – die Schulsysteme unterscheiden sich daher deutlich.' },
    { type: 'text', q: 'Wie heißt die Leistung, die Eltern nach der Geburt eines Kindes als Lohnersatz (meist 65–67 % des Nettoeinkommens) erhalten?',
      accept: ['Elterngeld'], info: 'Zusätzliche Partnermonate sollen Väter stärker an der Betreuung beteiligen.' },
    { type: 'cloze', q: 'Ergänzt die Angaben zum Startchancen-Programm.',
      text: 'Mit dem Startchancen-Programm fördern Bund und Länder seit [[2024|2015|2030]] rund [[4.000|400|40.000]] Schulen mit einem hohen Anteil [[sozial benachteiligter|besonders leistungsstarker|ausländischer]] Schülerinnen und Schüler.',
      info: 'Laufzeit 10 Jahre, rund 20 Mrd. €. Beispiel für Zusammenarbeit von Bund und Ländern trotz Länderzuständigkeit.' },
    { type: 'scale', q: 'Positioniert euch: Der Besuch einer Kita sollte ab drei Jahren verpflichtend sein.',
      left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 },
    { type: 'open', q: 'Welcher gesellschaftliche Wandel stellt die Politik aus eurer Sicht vor die größte Herausforderung?' }
  ]
});


POWI.add({
  id: 'e1-3', halbjahr: 'E1', kc: 'E1.3',
  title: 'Hineinwachsen in Gesellschaft – Politische Sozialisation',
  subtitle: 'Sozialisationsinstanzen, Hurrelmann, Habitus und Kapitalarten (Bourdieu), Jugend und Politik',
  questions: [
    { type: 'single', q: 'Was versteht man unter Sozialisation?',
      options: ['Den Prozess, in dem ein Mensch Werte, Normen und Rollen erlernt und dabei eine eigene Persönlichkeit entwickelt', 'Die Verstaatlichung von Unternehmen', 'Die Mitgliedschaft in einer Partei', 'Das Erlernen einer Fremdsprache'],
      correct: 0, info: 'Sozialisation ist lebenslang – und kein bloßes Anpassen, sondern eine aktive Auseinandersetzung.' },
    { type: 'sort', q: 'Primäre, sekundäre oder tertiäre Sozialisationsinstanz?',
      categories: ['primär', 'sekundär', 'tertiär'],
      items: [
        ['Familie', 0],
        ['Schule', 1],
        ['Arbeitsplatz', 2],
        ['Kindergarten', 1],
        ['Weiterbildung im Erwachsenenalter', 2],
        ['Eltern und Geschwister', 0]
      ], info: 'Peergroups und Medien wirken quer zu diesen Phasen – für Jugendliche sind sie oft besonders prägend.' },
    { type: 'match', q: 'Ordnet die Theorien ihrem Kerngedanken zu.',
      pairs: [
        ['Hurrelmann', 'Modell der produktiven Realitätsverarbeitung'],
        ['Bourdieu', 'Habitus: verinnerlichte, schichtspezifische Denk- und Handlungsmuster'],
        ['Mead', 'Identität entsteht durch Rollenübernahme („I“ und „Me“)'],
        ['Parsons', 'Übernahme gesellschaftlich vorgegebener Rollen und Normen']
      ], info: 'Zentrale Frage: Wie viel Wahlfreiheit hat der Einzelne – und wie viel ist durch Herkunft vorgeprägt?' },
    { type: 'multi', q: 'Welche Kapitalarten unterscheidet Pierre Bourdieu?',
      options: ['ökonomisches Kapital', 'kulturelles Kapital', 'digitales Kapital', 'soziales Kapital'],
      correct: [0, 1, 3], info: 'Dazu kommt das symbolische Kapital (Prestige, Anerkennung). Kulturelles Kapital wird stark in der Familie weitergegeben.' },
    { type: 'text', q: 'Wie nennt Bourdieu die verinnerlichten, von der sozialen Herkunft geprägten Wahrnehmungs-, Denk- und Handlungsmuster?',
      accept: ['Habitus'], info: 'Der Habitus zeigt sich z. B. in Geschmack, Sprache, Freizeitverhalten – und beeinflusst Bildungswege.' },
    { type: 'cloze', q: 'Ergänzt die Aussagen zu Hurrelmanns Modell.',
      text: 'Nach Hurrelmann ist Sozialisation ein [[aktiver|passiver|abgeschlossener]] Prozess: Der Mensch setzt sich mit seiner [[inneren und äußeren Realität|Erbanlage allein|Umwelt allein]] auseinander und bleibt dabei [[lebenslang|bis zur Volljährigkeit|nur in der Kindheit]] lernfähig.',
      info: 'Innere Realität = Anlagen, Körper, Psyche; äußere Realität = soziale und materielle Umwelt.' },
    { type: 'tf', q: 'Laut Shell-Jugendstudie 2024 ist das politische Interesse Jugendlicher heute höher als Anfang der 2000er-Jahre.',
      correct: true, info: 'Rund die Hälfte der 12- bis 25-Jährigen bezeichnet sich als politisch interessiert, 2002 war es rund ein Drittel.' },
    { type: 'estimate', q: 'Ab welchem Alter durften Jugendliche in Deutschland erstmals bei der Europawahl 2024 wählen?', min: 14, max: 21, step: 1, correct: 16, tolerance: 0, unit: 'Jahre',
      info: 'Ab 16 Jahren. Für Bundestags- und hessische Landtagswahlen gilt weiterhin 18.' },
    { type: 'single', q: 'Was versteht man unter einer „Filterblase“?',
      options: ['Algorithmen zeigen vor allem Inhalte an, die zu den bisherigen Vorlieben und Meinungen passen', 'Ein Werbeblocker im Browser', 'Eine Regel des Jugendschutzes', 'Ein Verfahren zur Faktenprüfung'],
      correct: 0, info: 'Wie stark Filterblasen wirken, ist in der Forschung umstritten. Sicher ist: Soziale Medien sind eine wichtige Sozialisationsinstanz.' },
    { type: 'scale', q: 'Positioniert euch: Meine politischen Einstellungen sind stark von meiner Familie geprägt.',
      left: 'stimme gar nicht zu', right: 'stimme voll zu', steps: 5 },
    { type: 'open', q: 'Was hat eure politischen Einstellungen bisher am stärksten geprägt?' }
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
      info: 'Laut Mikrozensus 2025 gut ein Viertel (26 %, 21,8 Millionen Menschen). Nach der älteren, weiteren Definition „Migrationshintergrund“ rund 31 %.' },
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

