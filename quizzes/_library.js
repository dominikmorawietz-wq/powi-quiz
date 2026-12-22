/*
  Quiz-Bibliothek PoWi-Quiz Live
  ------------------------------------------------------------
  Jede Datei in /quizzes ruft POWI.add({...}) auf.
  Aufbau eines Quiz:
    {
      id: 'q1-1',                 // eindeutig
      halbjahr: 'Q1',             // E1, E2, Q1, Q2, Q3, Q4
      kc: 'Q1.1',                 // Themenfeld laut KCGO (Kürzel)
      title: 'Verfassung und Verfassungswirklichkeit',
      subtitle: 'Kurzbeschreibung',
      phase: 'einstieg',          // optional: 'einstieg' oder 'sicherung' (Standard)
      questions: [ ...Fragen... ]
    }

  Fragetypen (alle Felder außer q/type sind typabhängig, info = Erklärung nach dem Auflösen,
  time = Sekunden, optional):
    single   { options:[...2-4], correct: 0 }                 Eine Antwort richtig
    multi    { options:[...], correct:[0,2] }                  Mehrere Antworten richtig
    tf       { correct:true }                                  Richtig oder falsch
    order    { items:[...in richtiger Reihenfolge] }           Reihenfolge bilden
    match    { pairs:[[links, rechts], ...] }                  Zuordnen
    sort     { categories:[A,B,(C)], items:[[text, kat], ...] } In Kategorien sortieren
    cloze    { text:'Der [[Bundestag|Bundesrat|Bundespräsident]] wählt ...' }
             Lückentext: erste Option in [[...]] ist richtig, wird gemischt
    estimate { min, max, step, correct, tolerance, unit }      Schätzfrage mit Schieberegler
    text     { accept:['Antwort','Variante'] }                 Begriff eintippen (Tippfehler werden toleriert)
    poll     { options:[...2-4] }                              Umfrage/Meinungsbild, ohne Punkte
    scale    { left:'...', right:'...', steps:5 }               Positionierung, ohne Punkte
    open     { }                                               Freitext, ohne Punkte (Antworten erscheinen vorne)
*/
window.POWI = {
  quizzes: [],
  halbjahre: {
    E1: { name: 'E1', title: 'Herausforderungen gesellschaftlichen Wandels', img: 'assets/e1.jpg', color: '#14a3a0' },
    E2: { name: 'E2', title: 'Wachstum und Lebensqualität in marktwirtschaftlich organisierten Volkswirtschaften', img: 'assets/e2.jpg', color: '#3a9d4b' },
    Q1: { name: 'Q1', title: 'Demokratie im politischen Mehrebenensystem', img: 'assets/q1.jpg', color: '#2563b8' },
    Q2: { name: 'Q2', title: 'Wirtschaft und Wirtschaftspolitik in der Sozialen Marktwirtschaft', img: 'assets/q2.jpg', color: '#e07a1f' },
    Q3: { name: 'Q3', title: 'Internationale Beziehungen im Zeitalter der Globalisierung', img: 'assets/q3.jpg', color: '#c2414b' },
    Q4: { name: 'Q4', title: 'Gegenwart und Zukunft Europas in einer globalisierten Welt', img: 'assets/q4.jpg', color: '#1f3f9a' }
  },
  add(quiz) { this.quizzes.push(quiz); }
};
