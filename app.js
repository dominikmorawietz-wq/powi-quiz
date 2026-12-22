/* PoWi-Quiz Live – Lehrer- und Schüleransicht in einer Datei.
   Verbindung: MQTT über WebSocket (öffentlicher Relay-Server), kein eigener Server nötig.
   Testmodus ohne Internet: ?local=1 (alle Fenster im selben Browser). */
(() => {
'use strict';

// ---------------------------------------------------------------- Helfer
const app = document.getElementById('app');
const params = new URLSearchParams(location.search);
const LOCAL = params.get('local') === '1';

function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style' && typeof v === 'object') for (const [sk, sv] of Object.entries(v)) { if (sk.startsWith('--')) el.style.setProperty(sk, sv); else el.style[sk] = sv; }
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat(Infinity)) {
    if (k == null || k === false) continue;
    el.append(k instanceof Node ? k : document.createTextNode(String(k)));
  }
  return el;
}
const mount = (...nodes) => { app.replaceChildren(...nodes.filter(n => n != null && n !== false)); window.scrollTo(0, 0); };
const uid = (n = 8) => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');
const roomCode = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), b => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');
function shuffle(arr, rnd = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function shuffledIdx(n) {
  // Mischen, aber nie die Originalreihenfolge (bei n>1)
  const base = [...Array(n).keys()];
  if (n < 2) return base;
  let p; do { p = shuffle(base); } while (p.every((v, i) => v === i));
  return p;
}
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const fmtNum = n => Number(n).toLocaleString('de-DE', { maximumFractionDigits: 2 });
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function norm(s) {
  return String(s).toLowerCase().trim()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]/g, '');
}
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
const SHAPES = [
  '<svg viewBox="0 0 24 24"><path d="M12 3 22 20H2z"/></svg>',
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/></svg>',
  '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M12 1.5 22.5 12 12 22.5 1.5 12z"/></svg>'
];
const shape = i => h('span', { class: 'shape', html: SHAPES[i % 4] });
const LETTERS = 'ABCDEFGHIJKLMNOP';

// ---------------------------------------------------------------- Fragetypen
const TYPES = {
  single:   { label: 'Eine Antwort', icon: '◉', time: 20, scored: true },
  multi:    { label: 'Mehrere Antworten', icon: '☑', time: 30, scored: true },
  tf:       { label: 'Richtig oder falsch?', icon: '⇄', time: 15, scored: true },
  order:    { label: 'Reihenfolge', icon: '↕', time: 45, scored: true },
  match:    { label: 'Zuordnen', icon: '⇆', time: 50, scored: true },
  sort:     { label: 'Sortieren', icon: '▤', time: 45, scored: true },
  cloze:    { label: 'Lückentext', icon: '▭', time: 45, scored: true },
  estimate: { label: 'Schätzfrage', icon: '≈', time: 25, scored: true },
  text:     { label: 'Begriff gesucht', icon: '✎', time: 30, scored: true },
  poll:     { label: 'Umfrage', icon: '📊', time: 25, scored: false },
  scale:    { label: 'Positioniert euch', icon: '⟷', time: 25, scored: false },
  open:     { label: 'Offene Frage', icon: '💬', time: 60, scored: false }
};

// Bereitet eine Frage für eine Runde vor: pub = was Handys und Beamer sehen (ohne Lösung)
function prepare(q) {
  const pub = { type: q.type, q: q.q, img: q.img || null };
  switch (q.type) {
    case 'single': case 'multi': case 'poll': pub.options = q.options; break;
    case 'tf': pub.options = ['Richtig', 'Falsch']; break;
    case 'order': { const p = shuffledIdx(q.items.length); pub.items = p.map(i => ({ id: i, t: q.items[i] })); break; }
    case 'match': {
      const p = shuffledIdx(q.pairs.length);
      pub.left = q.pairs.map(x => x[0]);
      pub.right = p.map(i => ({ id: i, t: q.pairs[i][1] }));
      break;
    }
    case 'sort': pub.categories = q.categories; pub.items = q.items.map(x => x[0]); break;
    case 'cloze': {
      pub.parts = [];
      const re = /\[\[(.+?)\]\]/g; let last = 0, m, gi = 0;
      while ((m = re.exec(q.text))) {
        if (m.index > last) pub.parts.push(q.text.slice(last, m.index));
        const opts = m[1].split('|').map((t, id) => ({ id, t }));
        pub.parts.push({ gap: gi++, options: shuffle(opts) });
        last = m.index + m[0].length;
      }
      if (last < q.text.length) pub.parts.push(q.text.slice(last));
      pub.gaps = gi;
      break;
    }
    case 'estimate': Object.assign(pub, { min: q.min, max: q.max, step: q.step || 1, unit: q.unit || '' }); break;
    case 'scale': Object.assign(pub, { left: q.left, right: q.right, steps: q.steps || 5 }); break;
    case 'text': case 'open': break;
  }
  return pub;
}

function solutionOf(q) {
  switch (q.type) {
    case 'single': return q.options[q.correct];
    case 'tf': return q.correct ? 'Richtig' : 'Falsch';
    case 'text': return q.accept[0];
    case 'estimate': return fmtNum(q.correct) + (q.unit ? ' ' + q.unit : '');
    default: return '';
  }
}

// Bewertung: Anteil 0..1 (null = ohne Punkte); "ok" = vollständig richtig
function evaluate(q, a) {
  if (a == null) return { frac: 0, ok: false };
  switch (q.type) {
    case 'single': return { frac: +(a === q.correct), ok: a === q.correct };
    case 'tf': { const v = a === 0; return { frac: +(v === q.correct), ok: v === q.correct }; }
    case 'multi': {
      const set = new Set(a), cor = new Set(q.correct);
      let hit = 0, wrong = 0; set.forEach(i => cor.has(i) ? hit++ : wrong++);
      const ok = hit === cor.size && wrong === 0;
      return { frac: ok ? 1 : Math.max(0, (hit - wrong) / cor.size) * 0.7, ok };
    }
    case 'order': {
      if (!Array.isArray(a)) return { frac: 0, ok: false };
      let pos = 0; a.forEach((v, i) => { if (v === i) pos++; });
      const ok = pos === q.items.length;
      return { frac: ok ? 1 : 0.6 * pos / q.items.length, ok };
    }
    case 'match': case 'sort': case 'cloze': {
      if (!Array.isArray(a)) return { frac: 0, ok: false };
      const n = q.type === 'match' ? q.pairs.length : q.type === 'sort' ? q.items.length : (q.text.match(/\[\[/g) || []).length;
      let r = 0;
      for (let i = 0; i < n; i++) {
        const want = q.type === 'match' ? i : q.type === 'sort' ? q.items[i][1] : 0;
        if (a[i] === want) r++;
      }
      const ok = r === n;
      return { frac: ok ? 1 : 0.7 * r / n, ok, part: r / n };
    }
    case 'estimate': {
      const d = Math.abs(Number(a) - q.correct), tol = q.tolerance || 0;
      if (d <= tol) return { frac: 1, ok: true };
      return { frac: Math.max(0, 1 - (d - tol) / ((q.max - q.min) * 0.25)) * 0.8, ok: false };
    }
    case 'text': {
      const s = norm(a);
      const ok = q.accept.some(acc => {
        const t = norm(acc);
        const tol = t.length >= 10 ? 2 : t.length >= 5 ? 1 : 0;
        return s === t || (s.length > 2 && lev(s, t) <= tol);
      });
      return { frac: +ok, ok };
    }
    default: return { frac: null, ok: null };
  }
}

// ---------------------------------------------------------------- Verbindung
const BROKERS = [
  { name: 'HiveMQ', url: 'wss://broker.hivemq.com:8884/mqtt' },
  { name: 'EMQX', url: 'wss://broker.emqx.io:8084/mqtt' },
  { name: 'Mosquitto', url: 'wss://test.mosquitto.org:8081/mqtt' }
];
const TOPIC = room => `powi-quiz-live/v1/${room}`;

function connect(room, brokerIdx, role, onMsg, onStatus) {
  const base = TOPIC(room);
  const listenTo = role === 'host' ? base + '/s' : base + '/h';
  if (LOCAL) {
    const bc = new BroadcastChannel('powiquiz-' + room);
    bc.onmessage = e => { if (e.data.topic === listenTo) onMsg(e.data.msg); };
    setTimeout(() => onStatus('online'), 50);
    return {
      send(sub, msg) { bc.postMessage({ topic: base + '/' + sub, msg }); },
      close() { bc.close(); }
    };
  }
  if (!window.mqtt) { onStatus('error'); return { send() {}, close() {} }; }
  const custom = params.get('mqtt'); // eigener Server, z. B. ?mqtt=wss://mein-server:8884/mqtt
  const b = custom ? { url: custom } : (BROKERS[brokerIdx] || BROKERS[0]);
  const client = mqtt.connect(b.url, {
    clientId: 'pq_' + role + '_' + uid(10), clean: true, keepalive: 30,
    reconnectPeriod: 2000, connectTimeout: 8000, protocolVersion: 4
  });
  client.on('connect', () => { client.subscribe(listenTo, { qos: 1 }); onStatus('online'); });
  client.on('reconnect', () => onStatus('connecting'));
  client.on('offline', () => onStatus('offline'));
  client.on('error', () => onStatus('error'));
  client.on('message', (t, payload) => {
    if (!payload || !payload.length) return;
    try { onMsg(JSON.parse(payload.toString())); } catch (e) { /* ignorieren */ }
  });
  return {
    send(sub, msg, retain = false) { client.publish(base + '/' + sub, JSON.stringify(msg), { qos: 1, retain }); },
    clear() { client.publish(base + '/h', '', { qos: 1, retain: true }); },
    close() { try { client.end(true); } catch (e) {} },
    client
  };
}

// ================================================================ LEHRKRAFT
const SETTINGS_KEY = 'powiquiz-settings';
const settings = Object.assign({ speed: true, timeFactor: 1, broker: 0, shuffleQuestions: false }, JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'));
const saveSettings = () => localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));

function customQuizzes() { try { return JSON.parse(localStorage.getItem('powiquiz-custom') || '[]'); } catch (e) { return []; } }
function allQuizzes() { return [...POWI.quizzes, ...customQuizzes().map(q => Object.assign({ custom: true }, q))]; }

let G = null; // laufendes Spiel (Lehrkraft)

function hostHome(selHj) {
  const hjKeys = Object.keys(POWI.halbjahre);
  let current = selHj || sessionStorage.getItem('powiquiz-hj') || 'Q1';
  let phase = sessionStorage.getItem('powiquiz-phase') || 'sicherung';
  const phaseOf = q => q.phase === 'einstieg' ? 'einstieg' : 'sicherung';
  const PH = { einstieg: { label: 'Einstieg', icon: '🚀', hint: 'Vorwissen aktivieren, Meinungsbild erheben, neugierig machen' },
               sicherung: { label: 'Sicherung', icon: '🏁', hint: 'Am Ende der Einheit: Was sitzt, wo hakt es noch?' } };
  const phaseBar = h('div', { class: 'phase-switch', role: 'tablist' });
  const grid = h('div', { class: 'quiz-grid' });
  const tabs = h('div', { class: 'hj-tabs', role: 'tablist' });
  const hjHead = h('div', { class: 'hj-head' });

  function show(k) {
    current = k; sessionStorage.setItem('powiquiz-hj', k);
    const hj = POWI.halbjahre[k];
    document.documentElement.style.setProperty('--accent', hj.color);
    tabs.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.k === k));
    hjHead.replaceChildren(
      h('div', { class: 'hj-badge' }, k),
      h('div', null, h('div', { class: 'eyebrow' }, 'Kurshalbjahr ' + k), h('h2', null, hj.title))
    );
    phaseBar.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.p === phase));
    const list = allQuizzes().filter(q => q.halbjahr === k && phaseOf(q) === phase);
    grid.replaceChildren(...(list.length ? list.map(quizCard) : [h('p', { class: 'muted' }, 'Für dieses Halbjahr gibt es noch keine ' + PH[phase].label + 'squizze.')]));
  }
  function quizCard(qz) {
    const types = [...new Set(qz.questions.map(q => q.type))];
    return h('article', { class: 'quiz-card', style: { '--img': `url(${POWI.halbjahre[qz.halbjahr].img})` } },
      h('div', { class: 'quiz-card-img' }, h('span', { class: 'kc' }, qz.kc || qz.halbjahr), phaseOf(qz) === 'einstieg' ? h('span', { class: 'kc phase' }, '🚀 Einstieg') : null, qz.custom ? h('span', { class: 'kc custom' }, 'eigenes') : null),
      h('div', { class: 'quiz-card-body' },
        h('h3', null, qz.title),
        qz.subtitle ? h('p', { class: 'muted' }, qz.subtitle) : null,
        h('div', { class: 'type-row' }, types.map(t => h('span', { class: 'type-chip', title: TYPES[t].label }, TYPES[t].icon + ' ' + TYPES[t].label))),
        h('div', { class: 'card-actions' },
          h('span', { class: 'muted small' }, qz.questions.length + ' Aufgaben'),
          h('button', { class: 'btn ghost', onclick: () => startGame(qz, false) }, 'Nur Beamer'),
          h('button', { class: 'btn primary', onclick: () => startGame(qz, true) }, 'Live starten ▸')
        )
      )
    );
  }
  Object.entries(PH).forEach(([key, v]) => phaseBar.append(h('button', { 'data-p': key, role: 'tab', onclick: () => { phase = key; sessionStorage.setItem('powiquiz-phase', key); show(current); } },
    h('b', null, v.icon + ' ' + v.label), h('small', null, v.hint))));
  hjKeys.forEach(k => tabs.append(h('button', { 'data-k': k, role: 'tab', onclick: () => show(k), style: { '--c': POWI.halbjahre[k].color } }, k)));

  const resume = loadSaved();
  mount(
    h('header', { class: 'hero' },
      h('div', { class: 'hero-text' },
        h('div', { class: 'logo' }, h('span', { class: 'logo-mark' }, '?!'), 'PoWi-Quiz ', h('em', null, 'Live')),
        h('h1', null, 'Einstieg und Sicherung mit dem Handy – ', h('span', { class: 'hl' }, 'die ganze Klasse ist dabei.')),
        h('p', null, 'Quiz auswählen, QR-Code zeigen, die Klasse antwortet auf dem Handy. Zum Einstieg: Vorwissen und Meinungsbild. Zur Sicherung: Rangliste, Siegertreppchen und eine Auswertung, wo es noch hakt.')
      ),
      heroArt()
    ),
    resume ? h('div', { class: 'resume' }, '⏸ Ein Quiz läuft noch: „' + resume.quiz.title + '“ (Raum ' + resume.room + ').',
      h('button', { class: 'btn primary', onclick: () => resumeGame(resume) }, 'Fortsetzen'),
      h('button', { class: 'btn ghost', onclick: () => { localStorage.removeItem('powiquiz-game'); hostHome(current); } }, 'Verwerfen')) : null,
    h('main', { class: 'home' },
      phaseBar, tabs, hjHead, grid,
      settingsPanel(),
      h('p', { class: 'footnote' }, 'Inhalte orientiert am Kerncurriculum Politik und Wirtschaft (KCGO) Hessen. Schülerinnen und Schüler nutzen nur einen Spitznamen; es werden keine Daten gespeichert, nur kurz über einen öffentlichen Relay-Server weitergeleitet.')
    )
  );
  show(current);
}

function heroArt() {
  // Platzhalter (Mini-Quiz), bis das Canva-Titelbild assets/titel.jpg vorhanden ist
  const el = h('div', { class: 'hero-art mock', role: 'img', 'aria-label': 'Illustration: Quiz mit Smartphones' },
    h('div', { class: 'mock-q' }, 'Wer wählt die Bundeskanzlerin oder den Bundeskanzler?'),
    h('div', { class: 'mock-tiles' }, ['Bundestag', 'Bundesrat', 'Volk', 'Bundespräsident'].map((t, i) => h('div', { class: 'tile c' + i }, shape(i), t))),
    h('div', { class: 'mock-phone' }, h('i', { class: 'c0' }), h('i', { class: 'c1' }), h('i', { class: 'c2' }), h('i', { class: 'c3' })));
  const img = new Image();
  img.onload = () => { el.classList.remove('mock'); el.replaceChildren(); };
  img.src = 'assets/titel.jpg';
  return el;
}

function settingsPanel() {
  const fileIn = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      const arr = Array.isArray(data) ? data : [data];
      arr.forEach(q => { if (!q.title || !q.halbjahr || !Array.isArray(q.questions)) throw new Error('Format'); q.id = q.id || 'custom-' + uid(5); });
      const cur = customQuizzes().filter(c => !arr.some(a => a.id === c.id));
      localStorage.setItem('powiquiz-custom', JSON.stringify([...cur, ...arr]));
      alert(arr.length + ' Quiz(ze) importiert.'); hostHome(arr[0].halbjahr);
    } catch (err) { alert('Die Datei hat nicht das erwartete Format (siehe README).'); }
  } });
  return h('details', { class: 'settings' },
    h('summary', null, '⚙ Einstellungen'),
    h('div', { class: 'settings-grid' },
      h('label', null, h('input', { type: 'checkbox', checked: settings.speed, onchange: e => { settings.speed = e.target.checked; saveSettings(); } }), ' Tempo-Bonus (schnelle Antworten bringen mehr Punkte)'),
      h('label', null, h('input', { type: 'checkbox', checked: settings.shuffleQuestions, onchange: e => { settings.shuffleQuestions = e.target.checked; saveSettings(); } }), ' Fragen in zufälliger Reihenfolge'),
      h('label', null, 'Bearbeitungszeit ',
        h('select', { onchange: e => { settings.timeFactor = +e.target.value; saveSettings(); } },
          [[0.75, 'kürzer'], [1, 'normal'], [1.5, 'länger'], [2, 'doppelt'], [0, 'ohne Zeitlimit']].map(([v, t]) => h('option', { value: v, selected: settings.timeFactor === v }, t)))),
      h('label', null, 'Verbindungsserver ',
        h('select', { onchange: e => { settings.broker = +e.target.value; saveSettings(); } },
          BROKERS.map((b, i) => h('option', { value: i, selected: settings.broker === i }, b.name)))),
      h('div', null, h('button', { class: 'btn ghost', onclick: () => fileIn.click() }, 'Eigenes Quiz importieren (JSON)'), fileIn,
        customQuizzes().length ? h('button', { class: 'btn ghost', onclick: () => { if (confirm('Alle importierten Quizze entfernen?')) { localStorage.removeItem('powiquiz-custom'); hostHome(); } } }, 'Importierte entfernen') : null)
    )
  );
}

function saveGame() {
  if (!G) return;
  const { conn, timer, ...rest } = G;
  localStorage.setItem('powiquiz-game', JSON.stringify(rest));
}
function loadSaved() {
  try { const g = JSON.parse(localStorage.getItem('powiquiz-game') || 'null'); return g && g.phase !== 'end' ? g : null; } catch (e) { return null; }
}
function resumeGame(saved) {
  G = saved; G.conn = null; openConn(); renderHost();
}

function startGame(quiz, live) {
  if (G && G.conn) G.conn.close();
  const order = settings.shuffleQuestions ? shuffle([...quiz.questions.keys()]) : [...quiz.questions.keys()];
  G = {
    room: roomCode(), broker: settings.broker, live, quiz, order,
    phase: 'lobby', qi: -1, pub: null, startedAt: 0, duration: 0,
    players: {}, answers: {}, history: [], status: 'connecting', showOpen: false
  };
  document.documentElement.style.setProperty('--accent', POWI.halbjahre[quiz.halbjahr].color);
  if (live) openConn();
  if (live) renderHost(); else nextQuestion();
}

function openConn() {
  if (!G.live) return;
  let triedNext = false;
  G.conn = connect(G.room, G.broker, 'host', onHostMsg, st => {
    G.status = st;
    const el = document.getElementById('conn'); if (el) el.replaceWith(connBadge());
    if (st === 'online') broadcast();
  });
  // Fallback: nach 8 s ohne Verbindung (nur in der Lobby) den nächsten Server probieren
  setTimeout(() => {
    if (G && G.status !== 'online' && G.phase === 'lobby' && !triedNext && !LOCAL && !params.get('mqtt')) {
      triedNext = true; G.conn.close(); G.broker = (G.broker + 1) % BROKERS.length; openConn(); renderHost();
    }
  }, 8000);
}
function connBadge() {
  const st = G.live ? G.status : 'beamer';
  const txt = { online: 'verbunden', connecting: 'verbinde …', offline: 'offline', error: 'Verbindungsfehler', beamer: 'Beamer-Modus' }[st] || st;
  return h('span', { id: 'conn', class: 'conn ' + st }, '● ' + txt);
}

function joinUrl() {
  const u = new URL(location.href);
  u.search = ''; u.hash = '';
  u.searchParams.set('r', G.room);
  if (G.broker) u.searchParams.set('b', G.broker);
  if (LOCAL) u.searchParams.set('local', '1');
  if (params.get('mqtt')) u.searchParams.set('mqtt', params.get('mqtt'));
  return u.toString();
}

function curQ() { return G.quiz.questions[G.order[G.qi]]; }

// Zustand an alle Handys senden (retained, damit Nachzügler ihn sofort bekommen)
function broadcast() {
  if (!G || !G.live || !G.conn) return;
  const s = { phase: G.phase, room: G.room, title: G.quiz.title, n: G.order.length, qi: G.qi, players: Object.keys(G.players).length };
  if (G.phase === 'lobby') s.ids = Object.keys(G.players);
  if (G.phase === 'question') {
    s.pub = G.pub; s.qid = G.qid; s.duration = G.duration;
    s.remaining = G.duration ? Math.max(0, G.startedAt + G.duration - Date.now()) : 0;
    s.answered = Object.keys(G.answers);
  }
  if (G.phase === 'reveal' || G.phase === 'board' || G.phase === 'end') {
    s.qid = G.qid;
    s.scored = TYPES[curQ().type].scored;
    s.solution = solutionOf(curQ());
    s.res = {};
    const ranking = rankPlayers();
    ranking.forEach((p, i) => {
      const a = G.lastResults && G.lastResults[p.id];
      s.res[p.id] = { r: i + 1, s: p.score, c: p.correct, ok: a ? a.ok : null, pts: a ? a.pts : 0, ans: a ? a.answered : false };
    });
  }
  if (G.phase === 'end') s.total = G.history.filter(x => x.scored).length;
  G.conn.send('h', s, true);
  saveGame();
}

function onHostMsg(m) {
  if (!G || !m || !m.id) return;
  if (m.type === 'hello') { broadcast(); return; }
  if (m.type === 'join') {
    const name = String(m.name || '').trim().slice(0, 18) || 'Gast';
    if (G.kicked && G.kicked.includes(m.id)) return;
    if (!G.players[m.id]) G.players[m.id] = { id: m.id, name, score: 0, correct: 0, streak: 0 };
    else G.players[m.id].name = name;
    broadcast(); updateLobby(); return;
  }
  if (m.type === 'answer' && G.phase === 'question' && m.qid === G.qid && G.players[m.id]) {
    if (G.answers[m.id]) { broadcast(); return; } // nur erste Antwort zählt
    G.answers[m.id] = { a: m.a, t: Date.now() - G.startedAt };
    broadcast(); updateAnswerCount();
    const n = Object.keys(G.players).length;
    if (n && Object.keys(G.answers).length >= n) setTimeout(() => { if (G.phase === 'question') reveal(); }, 600);
  }
}

function rankPlayers() {
  return Object.values(G.players).sort((a, b) => b.score - a.score || b.correct - a.correct || a.name.localeCompare(b.name));
}

function nextQuestion() {
  clearInterval(G.timer);
  G.qi++;
  if (G.qi >= G.order.length) return endGame();
  const q = curQ();
  G.pub = prepare(q);
  G.qid = G.qi + '-' + uid(4);
  G.answers = {};
  G.showOpen = false;
  G.duration = settings.timeFactor ? Math.round((q.time || TYPES[q.type].time) * settings.timeFactor) * 1000 : 0;
  if (!G.live) G.duration = 0;
  G.startedAt = Date.now();
  G.phase = 'question';
  broadcast(); renderHost();
}

function reveal() {
  clearInterval(G.timer);
  const q = curQ(); const T = TYPES[q.type];
  G.lastResults = {};
  let okCount = 0, answered = 0;
  for (const p of Object.values(G.players)) {
    const ans = G.answers[p.id];
    if (!ans) { G.lastResults[p.id] = { ok: T.scored ? false : null, pts: 0, answered: false }; p.streak = 0; continue; }
    answered++;
    const ev = evaluate(q, ans.a);
    let pts = 0;
    if (T.scored) {
      const speed = settings.speed && G.duration ? 1 - 0.5 * Math.min(1, ans.t / G.duration) : 1;
      pts = Math.round(1000 * ev.frac * speed);
      if (ev.ok) { p.correct++; p.streak++; okCount++; if (p.streak >= 3) pts += 100; } else p.streak = 0;
      p.score += pts;
    }
    G.lastResults[p.id] = { ok: ev.ok, pts, answered: true };
  }
  G.history.push({ q: q.q, type: q.type, scored: T.scored, answered, ok: okCount, players: Object.keys(G.players).length });
  G.phase = 'reveal';
  broadcast(); renderHost();
}

function endGame() {
  clearInterval(G.timer);
  G.phase = 'end';
  broadcast(); renderHost();
}

// ---------------- Lehrkraft: Darstellung
function topBar(extra) {
  const total = G.order.length;
  return h('div', { class: 'topbar' },
    h('button', { class: 'btn icon', title: 'Quiz beenden', onclick: () => {
      if (G.phase !== 'end' && !confirm('Quiz wirklich beenden?')) return;
      clearInterval(G.timer);
      if (G.conn) { G.conn.clear && G.conn.clear(); setTimeout(() => G && G.conn && G.conn.close(), 400); }
      localStorage.removeItem('powiquiz-game'); hostHome(G.quiz.halbjahr);
    } }, '✕'),
    h('div', { class: 'topbar-title' }, h('strong', null, G.quiz.title), h('span', { class: 'muted' }, ' · ' + (G.quiz.kc || G.quiz.halbjahr))),
    G.qi >= 0 && G.phase !== 'end' ? h('div', { class: 'progress' }, h('span', null, `Aufgabe ${G.qi + 1}/${total}`), h('div', { class: 'bar' }, h('i', { style: { width: pct(G.qi + 1, total) + '%' } }))) : null,
    G.live ? h('span', { class: 'room-pill', title: 'Raum-Code' }, G.room) : null,
    connBadge(),
    extra || null
  );
}

function renderHost() {
  clearInterval(G.timer);
  ({ lobby: hostLobby, question: hostQuestion, reveal: hostReveal, board: hostBoard, end: hostEnd })[G.phase]();
}

function qrSvg(text) {
  const qr = qrcode(0, 'M'); qr.addData(text); qr.make();
  return qr.createSvgTag({ cellSize: 8, margin: 2, scalable: true });
}

function hostLobby() {
  const url = joinUrl();
  mount(
    topBar(),
    h('main', { class: 'lobby' },
      h('section', { class: 'lobby-join' },
        h('h2', null, 'Mitmachen!'),
        h('div', { class: 'qr', html: qrSvg(url) }),
        h('p', { class: 'join-url' }, h('a', { href: url, target: '_blank', rel: 'noopener' }, url.replace(/^https?:\/\//, ''))),
        h('p', { class: 'muted' }, 'QR-Code scannen, Spitznamen eingeben, fertig. Bitte keine vollen Namen.')
      ),
      h('section', { class: 'lobby-players' },
        h('div', { class: 'lobby-head' },
          h('h2', null, h('span', { id: 'pcount', class: 'big-num' }, Object.keys(G.players).length), ' dabei'),
          h('button', { class: 'btn primary big', onclick: nextQuestion }, 'Quiz starten ▸')
        ),
        h('div', { id: 'plist', class: 'chips' }),
        h('p', { class: 'muted small' }, 'Tipp: Unpassende Namen antippen, um sie zu entfernen.')
      )
    )
  );
  updateLobby();
}
function updateLobby() {
  const list = document.getElementById('plist'); if (!list) return;
  document.getElementById('pcount').textContent = Object.keys(G.players).length;
  const ps = Object.values(G.players);
  list.replaceChildren(...(ps.length ? ps.map(p => h('button', { class: 'chip pop', title: 'Entfernen', onclick: () => {
    if (!confirm(`„${p.name}“ entfernen?`)) return;
    delete G.players[p.id]; (G.kicked = G.kicked || []).push(p.id); broadcast(); updateLobby();
  } }, p.name)) : [h('p', { class: 'waiting' }, h('span', { class: 'dots' }), 'Warte auf die ersten Handys …')]));
}

function typeBadge(q) {
  const T = TYPES[q.type];
  return h('span', { class: 'type-badge t-' + q.type }, T.icon + ' ' + T.label);
}

function questionBody(pub, q, mode) {
  // mode: 'ask' (Frage) oder 'reveal' (mit Lösung, q = Originalfrage)
  const R = mode === 'reveal';
  const counts = R ? countAnswers(q, pub) : null;
  switch (pub.type) {
    case 'single': case 'tf': case 'multi': case 'poll': {
      const poll = pub.type === 'poll';
      const correct = q && !poll ? (q.type === 'multi' ? q.correct : q.type === 'tf' ? [q.correct ? 0 : 1] : [q.correct]) : [];
      const total = R ? Object.keys(G.answers).length : 0;
      return h('div', { class: 'tiles n' + pub.options.length + (pub.type === 'tf' ? ' tf' : '') },
        pub.options.map((o, i) => h('div', { class: 'tile c' + i + (R ? (poll ? ' poll-r' : correct.includes(i) ? ' right' : ' dim') : ''), style: R && poll ? { '--share': pct(counts[i] || 0, total) + '%' } : null },
          shape(i), h('span', { class: 'tile-text' }, o),
          R ? h('span', { class: 'tile-count' }, (counts[i] || 0), h('small', null, ' · ' + pct(counts[i] || 0, total) + '%')) : null,
          R && correct.includes(i) ? h('span', { class: 'check' }, '✓') : null
        )));
    }
    case 'order': {
      if (!R) return h('ol', { class: 'olist letters' }, pub.items.map((it, i) => h('li', null, h('b', null, LETTERS[i]), it.t)));
      return h('ol', { class: 'olist solution' }, q.items.map((t, i) => h('li', { style: { animationDelay: i * 120 + 'ms' } }, h('b', null, i + 1), t)));
    }
    case 'match': {
      if (!R) return h('div', { class: 'match' },
        h('ol', { class: 'olist' }, pub.left.map((t, i) => h('li', null, h('b', null, i + 1), t))),
        h('ol', { class: 'olist letters' }, pub.right.map((r, i) => h('li', null, h('b', null, LETTERS[i]), r.t))));
      return h('div', { class: 'pairs' }, q.pairs.map((p, i) => h('div', { class: 'pair', style: { animationDelay: i * 120 + 'ms' } }, h('span', null, p[0]), h('i', null, '⟶'), h('span', null, p[1]))));
    }
    case 'sort': {
      if (!R) return h('div', null,
        h('div', { class: 'cat-row' }, pub.categories.map((c, i) => h('span', { class: 'cat c' + i }, c))),
        h('div', { class: 'chips center' }, pub.items.map(t => h('span', { class: 'chip static' }, t))));
      return h('div', { class: 'cat-cols n' + q.categories.length }, q.categories.map((c, ci) =>
        h('div', { class: 'cat-col' }, h('div', { class: 'cat c' + ci }, c), q.items.filter(x => x[1] === ci).map(x => h('div', { class: 'chip static' }, x[0])))));
    }
    case 'cloze': {
      return h('p', { class: 'cloze' }, pub.parts.map(p => typeof p === 'string' ? p :
        R ? h('mark', { class: 'gap filled' }, p.options.find(o => o.id === 0).t)
          : h('span', { class: 'gap' }, h('small', null, p.gap + 1), p.options.map(o => o.t).join(' / '))));
    }
    case 'estimate': {
      if (!R) return h('div', { class: 'estimate-show' }, h('span', null, fmtNum(pub.min) + ' ' + pub.unit), h('div', { class: 'rangebar' }), h('span', null, fmtNum(pub.max) + ' ' + pub.unit));
      const vals = Object.values(G.answers).map(a => Number(a.a)).filter(v => !isNaN(v));
      const pos = v => ((v - q.min) / (q.max - q.min) * 100).toFixed(2) + '%';
      const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
      return h('div', { class: 'estimate-reveal' },
        h('div', { class: 'numline' },
          vals.map(v => h('i', { class: 'dot', style: { left: pos(v) } })),
          q.tolerance ? h('span', { class: 'tolband', style: { left: pos(Math.max(q.min, q.correct - q.tolerance)), width: ((2 * q.tolerance) / (q.max - q.min) * 100) + '%' } }) : null,
          h('span', { class: 'truth', style: { left: pos(q.correct) } }, h('b', null, fmtNum(q.correct) + ' ' + (q.unit || ''))),
          avg != null ? h('span', { class: 'avg', style: { left: pos(avg) } }, 'Ø ' + fmtNum(Math.round(avg * 10) / 10)) : null
        ),
        h('div', { class: 'numline-scale' }, h('span', null, fmtNum(q.min)), h('span', null, fmtNum(q.max) + ' ' + (q.unit || ''))));
    }
    case 'text': {
      if (!R) return h('div', { class: 'text-hint' }, '✎ Tippt den gesuchten Begriff auf eurem Handy ein.', q && q.hint ? h('div', { class: 'muted' }, 'Tipp: ' + q.hint) : null);
      const freq = {};
      Object.values(G.answers).forEach(a => { const k = String(a.a).trim(); if (k) freq[k] = (freq[k] || 0) + 1; });
      const top = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8);
      return h('div', { class: 'text-reveal' },
        h('div', { class: 'solution-word' }, q.accept[0]),
        q.accept.length > 1 ? h('p', { class: 'muted' }, 'Auch richtig: ' + q.accept.slice(1).join(', ')) : null,
        h('div', { class: 'chips center' }, top.map(([k, n]) => h('span', { class: 'chip static ' + (evaluate(q, k).ok ? 'ok' : 'no') }, k + (n > 1 ? ' ×' + n : '')))));
    }
    case 'scale': {
      const steps = pub.steps;
      if (!R) return h('div', { class: 'scale-show' }, h('span', null, pub.left), h('div', { class: 'scale-dots' }, [...Array(steps)].map((_, i) => h('i', null, i + 1))), h('span', null, pub.right));
      const c = Array(steps).fill(0); Object.values(G.answers).forEach(a => { if (a.a >= 1 && a.a <= steps) c[a.a - 1]++; });
      const max = Math.max(1, ...c); const n = c.reduce((a, b) => a + b, 0);
      const mean = n ? c.reduce((s, v, i) => s + v * (i + 1), 0) / n : 0;
      return h('div', { class: 'scale-reveal' },
        h('div', { class: 'bars' }, c.map((v, i) => h('div', { class: 'bar-col' }, h('div', { class: 'bar-v', style: { height: (v / max * 100) + '%', '--d': i * 80 + 'ms' } }, h('span', null, v)), h('small', null, i + 1)))),
        h('div', { class: 'scale-labels' }, h('span', null, '1 = ' + pub.left), n ? h('b', null, 'Ø ' + fmtNum(Math.round(mean * 10) / 10)) : null, h('span', null, steps + ' = ' + pub.right)));
    }
    case 'open': {
      if (!R) return h('div', { class: 'text-hint' }, '💬 Schreibt eure Antwort auf dem Handy. Die Antworten erscheinen danach anonym hier.');
      const answers = Object.values(G.answers).map(a => String(a.a).trim()).filter(Boolean);
      if (!G.showOpen) return h('div', { class: 'text-hint' }, answers.length + ' Antworten eingegangen. ',
        h('button', { class: 'btn primary', onclick: () => { G.showOpen = true; renderHost(); } }, 'Antworten anzeigen'));
      return h('div', { class: 'open-wall' }, shuffle(answers).map((t, i) => h('div', { class: 'note n' + (i % 5) }, t)));
    }
  }
}

function countAnswers(q, pub) {
  const c = {};
  if (['single', 'tf', 'poll'].includes(pub.type)) Object.values(G.answers).forEach(a => { c[a.a] = (c[a.a] || 0) + 1; });
  if (pub.type === 'multi') Object.values(G.answers).forEach(a => (a.a || []).forEach(i => { c[i] = (c[i] || 0) + 1; }));
  return c;
}

function hostQuestion() {
  const q = curQ(); const pub = G.pub;
  const ring = h('div', { class: 'timer' + (G.duration ? '' : ' none') },
    h('svg', { viewBox: '0 0 44 44', html: '<circle class="trk" cx="22" cy="22" r="19"/><circle id="tarc" class="arc" cx="22" cy="22" r="19"/>' }),
    h('span', { id: 'tnum' }, G.duration ? Math.ceil(G.duration / 1000) : '∞'));
  mount(
    topBar(),
    h('main', { class: 'stage' },
      h('div', { class: 'q-head' }, typeBadge(q), q.type === 'multi' ? h('span', { class: 'hint-badge' }, 'Mehrere richtig!') : null),
      h('h1', { class: 'q-text' }, pub.q),
      q.img ? h('img', { class: 'q-img', src: q.img, alt: '' }) : null,
      h('div', { class: 'q-body' }, questionBody(pub, q, 'ask')),
      h('div', { class: 'q-foot' },
        ring,
        G.live ? h('div', { class: 'acount' }, h('span', { id: 'acount', class: 'big-num' }, Object.keys(G.answers).length), h('span', null, ' / ' + Object.keys(G.players).length + ' Antworten')) : h('div'),
        h('button', { class: 'btn primary big', onclick: reveal }, G.live ? 'Auflösen' : 'Lösung zeigen')
      )
    )
  );
  if (G.duration) {
    const arc = document.getElementById('tarc'), num = document.getElementById('tnum');
    const C = 2 * Math.PI * 19; arc.style.strokeDasharray = C;
    const tick = () => {
      const left = Math.max(0, G.startedAt + G.duration - Date.now());
      num.textContent = Math.ceil(left / 1000);
      arc.style.strokeDashoffset = C * (1 - left / G.duration);
      ring.classList.toggle('hurry', left < 5000);
      if (left <= 0) { clearInterval(G.timer); reveal(); }
    };
    tick(); G.timer = setInterval(tick, 200);
  }
}
function updateAnswerCount() { const el = document.getElementById('acount'); if (el) { el.textContent = Object.keys(G.answers).length; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); } }

function hostReveal() {
  const q = curQ(); const T = TYPES[q.type]; const last = G.history[G.history.length - 1];
  const isLast = G.qi >= G.order.length - 1;
  mount(
    topBar(),
    h('main', { class: 'stage reveal' },
      h('div', { class: 'q-head' }, typeBadge(q), T.scored && G.live ? h('span', { class: 'rate' }, pct(last.ok, last.players) + ' % vollständig richtig') : null),
      h('h1', { class: 'q-text small' }, G.pub.q),
      h('div', { class: 'q-body' }, questionBody(G.pub, q, 'reveal')),
      q.info ? h('div', { class: 'info' }, h('b', null, G.quiz.phase === 'einstieg' ? 'Gut zu wissen: ' : 'Merke: '), q.info) : null,
      h('div', { class: 'q-foot' },
        h('div'), h('div'),
        G.live && T.scored ? h('button', { class: 'btn primary big', onclick: () => { G.phase = 'board'; broadcast(); renderHost(); } }, 'Rangliste ▸')
          : h('button', { class: 'btn primary big', onclick: isLast ? endGame : nextQuestion }, isLast ? 'Zum Ergebnis ▸' : 'Nächste Aufgabe ▸')
      )
    )
  );
}

function hostBoard() {
  const ranking = rankPlayers().slice(0, 8);
  const isLast = G.qi >= G.order.length - 1;
  mount(
    topBar(),
    h('main', { class: 'stage board' },
      h('h1', null, 'Zwischenstand'),
      h('ol', { class: 'ranking' }, ranking.map((p, i) => {
        const r = G.lastResults[p.id] || {};
        return h('li', { style: { animationDelay: i * 90 + 'ms' } },
          h('span', { class: 'rk' }, i + 1), h('span', { class: 'nm' }, p.name, p.streak >= 3 ? h('span', { class: 'streak', title: 'Serie' }, ' 🔥' + p.streak) : null),
          r.pts ? h('span', { class: 'plus' }, '+' + r.pts) : h('span'),
          h('span', { class: 'sc' }, p.score));
      })),
      h('div', { class: 'q-foot' }, h('div'), h('div'),
        h('button', { class: 'btn primary big', onclick: isLast ? endGame : nextQuestion }, isLast ? 'Siegerehrung ▸' : 'Nächste Aufgabe ▸'))
    )
  );
}

function hostEnd() {
  localStorage.removeItem('powiquiz-game');
  const ranking = rankPlayers();
  const scoredQs = G.history.filter(x => x.scored);
  const podium = [1, 0, 2].map(i => ranking[i]).map((p, j) => p ? h('div', { class: 'pod p' + [2, 1, 3][j], style: { animationDelay: [600, 1200, 200][j] + 'ms' } },
    h('div', { class: 'pod-name' }, p.name), h('div', { class: 'pod-score' }, p.score + ' Punkte · ' + p.correct + '/' + scoredQs.length + ' richtig'),
    h('div', { class: 'pod-block' }, [2, 1, 3][j])) : h('div', { class: 'pod empty' }));
  const csv = () => {
    const rows = [['Platz', 'Spitzname', 'Punkte', 'richtig', 'von']].concat(ranking.map((p, i) => [i + 1, p.name, p.score, p.correct, scoredQs.length]));
    rows.push([]); rows.push(['Aufgabe', 'Typ', 'vollständig richtig', 'Antworten', 'Teilnehmende']);
    G.history.forEach((x, i) => rows.push([(i + 1) + '. ' + x.q, TYPES[x.type].label, x.scored ? x.ok : '–', x.answered, x.players]));
    const text = rows.map(r => r.map(v => '"' + String(v ?? '').replace(/"/g, '""') + '"').join(';')).join('\n');
    const a = h('a', { href: URL.createObjectURL(new Blob(['\ufeff' + text], { type: 'text/csv' })), download: `PoWi-Quiz ${G.quiz.kc || ''} ${G.quiz.title}.csv` });
    a.click();
  };
  mount(
    topBar(),
    h('main', { class: 'stage end' },
      G.live && ranking.length ? h('div', null, h('h1', { class: 'center' }, '🏆 Siegerehrung'), h('div', { class: 'podium' }, podium)) : h('h1', { class: 'center' }, 'Geschafft!'),
      h('div', { class: 'end-grid' },
        G.live && ranking.length ? h('details', { class: 'panel' }, h('summary', null, 'Gesamte Rangliste (' + ranking.length + ')'),
          h('ol', { class: 'ranking compact' }, ranking.map((p, i) => h('li', null, h('span', { class: 'rk' }, i + 1), h('span', { class: 'nm' }, p.name), h('span', { class: 'muted' }, p.correct + '/' + scoredQs.length), h('span', { class: 'sc' }, p.score))))) : null,
        G.live ? h('div', { class: 'panel' }, h('h3', null, G.quiz.phase === 'einstieg' ? 'Was wussten wir schon?' : 'Wo hakt es noch?'),
          h('ul', { class: 'diag' }, G.history.map((x, i) => x.scored ? h('li', null,
            h('div', { class: 'diag-bar' }, h('i', { style: { width: pct(x.ok, x.players) + '%', background: pct(x.ok, x.players) < 50 ? 'var(--bad)' : pct(x.ok, x.players) < 75 ? 'var(--warn)' : 'var(--good)' } })),
            h('span', { class: 'diag-p' }, pct(x.ok, x.players) + '%'), h('span', { class: 'diag-q' }, (i + 1) + '. ' + x.q)) : null)),
          h('button', { class: 'btn ghost', onclick: csv }, '⬇ Ergebnisse als CSV')) : null
      ),
      h('div', { class: 'q-foot' }, h('div'), h('div'),
        h('button', { class: 'btn primary big', onclick: () => { if (G.conn) { G.conn.clear && G.conn.clear(); setTimeout(() => G.conn.close(), 400); } hostHome(G.quiz.halbjahr); } }, 'Zur Übersicht'))
    )
  );
  if (G.live && ranking.length) confetti();
}

function confetti() {
  const c = h('div', { class: 'confetti' });
  const cols = ['#f4c542', '#e4572e', '#2e86de', '#3bb273', '#9b5de5', '#14a3a0'];
  for (let i = 0; i < 90; i++) c.append(h('i', { style: { left: Math.random() * 100 + '%', background: cols[i % cols.length], animationDelay: Math.random() * 1.5 + 's', animationDuration: 2.5 + Math.random() * 2 + 's', transform: `rotate(${Math.random() * 360}deg)` } }));
  document.body.append(c); setTimeout(() => c.remove(), 6000);
}

// ================================================================ SCHÜLER/INNEN
function student(room, brokerIdx) {
  const key = 'powiquiz-me-' + room;
  const store = LOCAL ? sessionStorage : localStorage; // Testmodus: jeder Tab = eigenes Handy
  const me = JSON.parse(store.getItem(key) || 'null') || { id: uid(10), name: '' };
  let S = null; // letzter Zustand vom Beamer
  let conn = null, status = 'connecting', joined = false;
  let myAnswer = null, answeredQid = null, deadline = 0, tick = null, resendT = null, draft = null, draftQid = null;
  document.documentElement.classList.add('student');

  const statusDot = () => h('span', { id: 'sconn', class: 'conn ' + status }, status === 'online' ? '● verbunden' : '● verbinde …');
  const shell = (...kids) => mount(h('div', { class: 's-shell' },
    h('div', { class: 's-top' }, h('span', { class: 'logo small' }, h('span', { class: 'logo-mark' }, '?!'), 'PoWi-Quiz'), me.name && joined ? h('span', { class: 's-name' }, me.name) : null, statusDot()),
    h('main', { class: 's-main' }, kids)));

  function send(type, extra) { if (conn) conn.send('s', Object.assign({ type, id: me.id }, extra)); }

  function joinScreen() {
    const inp = h('input', { class: 'name-in', maxlength: 18, placeholder: 'Spitzname', value: me.name, autocomplete: 'off', autocapitalize: 'words' });
    const go = e => {
      e.preventDefault();
      const n = inp.value.trim(); if (!n) { inp.focus(); return; }
      me.name = n; store.setItem(key, JSON.stringify(me));
      joined = true; send('join', { name: n }); render();
    };
    shell(h('form', { class: 's-card join', onsubmit: go },
      h('div', { class: 'join-art' }),
      h('h1', null, 'Willkommen!'),
      h('p', null, 'Raum ', h('b', null, room), '. Gib einen Spitznamen ein – bitte nicht deinen vollen Namen.'),
      inp, h('button', { class: 'btn primary big block', type: 'submit' }, 'Los geht’s')));
    setTimeout(() => inp.focus(), 100);
  }

  function render() {
    clearInterval(tick);
    if (!joined) return joinScreen();
    if (!S || S.phase === 'lobby') {
      const inList = S && S.ids && S.ids.includes(me.id);
      return shell(h('div', { class: 's-card center' },
        h('div', { class: 'bigicon' }, inList ? '✅' : '⏳'),
        h('h1', null, inList ? 'Du bist dabei!' : 'Verbinde …'),
        h('p', null, inList ? 'Schau nach vorne – gleich geht es los.' : 'Einen Moment, dein Handy meldet sich an.'),
        S ? h('p', { class: 'muted' }, S.title) : null));
    }
    if (S.phase === 'question') {
      if (answeredQid === S.qid || (S.answered && S.answered.includes(me.id))) {
        const ok = S.answered && S.answered.includes(me.id);
        return shell(h('div', { class: 's-card center' }, h('div', { class: 'bigicon spin' }, ok ? '📨' : '⏳'),
          h('h1', null, ok ? 'Antwort ist angekommen' : 'Wird gesendet …'), h('p', { class: 'muted' }, 'Warte auf die Auflösung vorne.')));
      }
      return answerScreen();
    }
    if (S.phase === 'reveal' || S.phase === 'board') {
      const r = S.res && S.res[me.id];
      if (!r) return shell(h('div', { class: 's-card center' }, h('h1', null, 'Auflösung vorne'), h('p', null, 'Du bist ab der nächsten Aufgabe dabei.')));
      if (!S.scored) return shell(h('div', { class: 's-card center' }, h('div', { class: 'bigicon' }, '💬'), h('h1', null, r.ans ? 'Danke für deine Antwort!' : 'Keine Antwort'), h('p', { class: 'muted' }, 'Diese Aufgabe gibt keine Punkte.'), rankLine(r)));
      const cls = !r.ans ? 'none' : r.ok ? 'good' : r.pts > 0 ? 'part' : 'bad';
      const title = !r.ans ? 'Zu spät!' : r.ok ? 'Richtig!' : r.pts > 0 ? 'Teilweise richtig' : 'Leider falsch';
      return shell(h('div', { class: 's-result ' + cls },
        h('div', { class: 'bigicon' }, { good: '🎉', part: '👍', bad: '✗', none: '⌛' }[cls]),
        h('h1', null, title),
        r.pts ? h('div', { class: 'pts' }, '+' + r.pts) : null,
        S.solution && !r.ok ? h('p', null, 'Lösung: ', h('b', null, S.solution)) : null,
        rankLine(r)));
    }
    if (S.phase === 'end') {
      const r = S.res && S.res[me.id];
      if (!r) return shell(h('div', { class: 's-card center' }, h('h1', null, 'Quiz beendet')));
      return shell(h('div', { class: 's-result end' },
        h('div', { class: 'bigicon' }, r.r === 1 ? '🥇' : r.r === 2 ? '🥈' : r.r === 3 ? '🥉' : '🏁'),
        h('h1', null, 'Platz ' + r.r),
        h('div', { class: 'pts' }, r.s + ' Punkte'),
        h('p', null, r.c + ' von ' + S.total + ' Aufgaben vollständig richtig'),
        h('p', { class: 'muted' }, 'Danke fürs Mitmachen!')));
    }
  }
  const rankLine = r => h('div', { class: 'rankline' }, h('span', null, 'Platz ', h('b', null, r.r), ' von ' + S.players), h('span', null, h('b', null, r.s), ' Punkte'));

  function submit(a) {
    myAnswer = a; answeredQid = S.qid;
    send('answer', { qid: S.qid, a });
    if (navigator.vibrate) navigator.vibrate(30);
    clearTimeout(resendT);
    const qid = S.qid;
    const retry = n => { resendT = setTimeout(() => { if (S && S.phase === 'question' && S.qid === qid && !(S.answered || []).includes(me.id) && n < 5) { send('answer', { qid, a }); retry(n + 1); } }, 2500); };
    retry(0);
    render();
  }

  function answerScreen() {
    const p = S.pub;
    if (draftQid !== S.qid) { draft = null; draftQid = S.qid; }
    const bar = h('div', { class: 's-timer' }, h('i', { id: 'stbar' }));
    const head = h('div', { class: 's-qhead' },
      h('span', { class: 'type-badge t-' + p.type }, TYPES[p.type].icon + ' ' + TYPES[p.type].label),
      h('span', { class: 'muted' }, (S.qi + 1) + '/' + S.n));
    const qtext = h('p', { class: 's-q' }, p.q);
    let body;
    const submitBtn = (label, fn) => h('button', { class: 'btn primary big block submit', onclick: fn }, label || 'Antwort abgeben');
    const complete = arr => !arr.some(v => v == null) || confirm('Du hast noch nicht alles ausgefüllt. Trotzdem abgeben?');
    switch (p.type) {
      case 'single': case 'tf': case 'poll':
        body = h('div', { class: 's-tiles n' + p.options.length + (p.type === 'tf' ? ' tf' : '') },
          p.options.map((o, i) => h('button', { class: 'tile c' + i, onclick: () => submit(i) }, shape(i), h('span', { class: 'tile-text' }, o))));
        break;
      case 'multi': {
        const sel = new Set(draft || []);
        body = h('div', null, h('p', { class: 'hint' }, 'Mehrere Antworten können richtig sein.'),
          h('div', { class: 's-tiles n' + p.options.length },
            p.options.map((o, i) => h('button', { class: 'tile c' + i + (sel.has(i) ? ' sel' : ''), onclick: e => {
              sel.has(i) ? sel.delete(i) : sel.add(i); draft = [...sel]; e.currentTarget.classList.toggle('sel');
            } }, shape(i), h('span', { class: 'tile-text' }, o)))),
          submitBtn(null, () => { if (!sel.size) return; submit([...sel].sort()); }));
        break;
      }
      case 'order': {
        let list = draft || p.items.map(x => x.id);
        const ul = h('ol', { class: 's-order' });
        const paint = () => {
          ul.replaceChildren(...list.map((id, i) => h('li', null,
            h('b', null, i + 1), h('span', null, p.items.find(x => x.id === id).t),
            h('span', { class: 'mv' },
              h('button', { disabled: i === 0, 'aria-label': 'nach oben', onclick: () => { [list[i - 1], list[i]] = [list[i], list[i - 1]]; draft = list; paint(); } }, '▲'),
              h('button', { disabled: i === list.length - 1, 'aria-label': 'nach unten', onclick: () => { [list[i + 1], list[i]] = [list[i], list[i + 1]]; draft = list; paint(); } }, '▼')))));
        };
        paint();
        body = h('div', null, h('p', { class: 'hint' }, 'Mit ▲ ▼ in die richtige Reihenfolge bringen (oben = zuerst).'), ul, submitBtn(null, () => submit(list.slice())));
        break;
      }
      case 'match': {
        const pick = draft || Array(p.left.length).fill(null);
        body = h('div', null, h('p', { class: 'hint' }, 'Ordne jedem Begriff das Passende zu.'),
          h('div', { class: 's-match' }, p.left.map((l, i) => h('label', null, h('span', null, h('b', null, (i + 1) + ' '), l),
            h('select', { onchange: e => { pick[i] = e.target.value === '' ? null : +e.target.value; draft = pick; } },
              h('option', { value: '' }, '– wählen –'),
              p.right.map((r, j) => h('option', { value: r.id, selected: pick[i] === r.id }, LETTERS[j] + ') ' + r.t)))))),
          submitBtn(null, () => { if (complete(pick)) submit(pick.slice()); }));
        break;
      }
      case 'sort': {
        const pick = draft || Array(p.items.length).fill(null);
        body = h('div', null, h('p', { class: 'hint' }, 'Tippe für jede Aussage die passende Kategorie an.'),
          h('div', { class: 's-sort' }, p.items.map((t, i) => h('div', { class: 's-sort-row' }, h('span', null, t),
            h('div', { class: 'seg n' + p.categories.length }, p.categories.map((c, ci) => h('button', { class: 'cat c' + ci + (pick[i] === ci ? ' sel' : ''), onclick: e => {
              pick[i] = ci; draft = pick; [...e.currentTarget.parentNode.children].forEach((b, k) => b.classList.toggle('sel', k === ci));
            } }, c)))))),
          submitBtn(null, () => { if (complete(pick)) submit(pick.slice()); }));
        break;
      }
      case 'cloze': {
        const pick = draft || Array(p.gaps).fill(null);
        body = h('div', null, h('p', { class: 's-cloze' }, p.parts.map(part => typeof part === 'string' ? part :
          h('select', { class: 'gap-sel', onchange: e => { pick[part.gap] = e.target.value === '' ? null : +e.target.value; draft = pick; } },
            h('option', { value: '' }, '…'), part.options.map(o => h('option', { value: o.id, selected: pick[part.gap] === o.id }, o.t))))),
          submitBtn(null, () => { if (complete(pick)) submit(pick.slice()); }));
        break;
      }
      case 'estimate': {
        const mid = draft != null ? draft : Math.round(((p.min + p.max) / 2) / p.step) * p.step;
        const out = h('output', { class: 'est-out' }, fmtNum(mid) + ' ' + p.unit);
        const rng = h('input', { type: 'range', min: p.min, max: p.max, step: p.step, value: mid, oninput: e => { draft = +e.target.value; out.textContent = fmtNum(draft) + ' ' + p.unit; } });
        const nudge = d => { const v = Math.min(p.max, Math.max(p.min, +rng.value + d * p.step)); rng.value = v; draft = v; out.textContent = fmtNum(v) + ' ' + p.unit; };
        body = h('div', { class: 's-est' }, out, rng,
          h('div', { class: 'est-row' }, h('button', { class: 'btn ghost', onclick: () => nudge(-1) }, '−'), h('span', { class: 'muted' }, fmtNum(p.min) + ' – ' + fmtNum(p.max)), h('button', { class: 'btn ghost', onclick: () => nudge(1) }, '+')),
          submitBtn(null, () => submit(+rng.value)));
        break;
      }
      case 'text': case 'open': {
        const inp = h(p.type === 'open' ? 'textarea' : 'input', { class: 'name-in', maxlength: p.type === 'open' ? 120 : 40, placeholder: p.type === 'open' ? 'Deine Antwort (anonym vorne sichtbar)' : 'Begriff eingeben', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', oninput: e => { draft = e.target.value; } });
        inp.value = draft || '';
        body = h('form', { onsubmit: e => { e.preventDefault(); if (inp.value.trim()) submit(inp.value.trim()); } }, inp, h('button', { class: 'btn primary big block submit', type: 'submit' }, 'Antwort abgeben'));
        break;
      }
      case 'scale': {
        body = h('div', { class: 's-scale' }, h('div', { class: 'scale-ends' }, h('span', null, '1 = ' + p.left), h('span', null, p.steps + ' = ' + p.right)),
          h('div', { class: 'seg n' + p.steps }, [...Array(p.steps)].map((_, i) => h('button', { class: 'scale-btn', onclick: () => submit(i + 1) }, i + 1))));
        break;
      }
    }
    shell(bar, head, qtext, body);
    if (S.duration) {
      const el = document.getElementById('stbar');
      const upd = () => { const left = Math.max(0, deadline - Date.now()); el.style.width = (left / S.duration * 100) + '%'; el.classList.toggle('hurry', left < 5000); };
      upd(); tick = setInterval(upd, 250);
    } else bar.remove();
  }

  function onMsg(s) {
    if (!s || !s.phase) return;
    const prev = S;
    S = s;
    if (s.phase === 'question' && (!prev || prev.qid !== s.qid)) { deadline = Date.now() + (s.remaining || 0); }
    if (s.phase === 'lobby' && joined && s.ids && !s.ids.includes(me.id)) {
      // Lehrkraft hat (noch) nicht bestätigt – Join erneut senden
      clearTimeout(onMsg.jt); onMsg.jt = setTimeout(() => send('join', { name: me.name }), 1500);
    }
    if (joined && s.phase !== 'lobby' && !(s.res ? s.res[me.id] : true)) send('join', { name: me.name });
    // Nicht neu zeichnen, solange man den Namen eingibt oder auf derselben Frage tippt
    if (!joined) return;
    if (prev && prev.phase === 'question' && s.phase === 'question' && prev.qid === s.qid && answeredQid !== s.qid) return;
    render();
  }

  conn = connect(room, brokerIdx, 'student', onMsg, st => {
    status = st;
    const el = document.getElementById('sconn'); if (el) el.replaceWith(statusDot());
    if (st === 'online') { send('hello'); if (joined) send('join', { name: me.name }); }
  });
  if (me.name) { joined = true; }
  render();
  // Bei Rückkehr in den Tab neu anmelden (Handys schlafen gern ein)
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { send('hello'); if (joined) send('join', { name: me.name }); } });
}

// ---------------------------------------------------------------- Start
const r = params.get('r');
if (r) student(r.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8), +(params.get('b') || 0));
else hostHome();

})();
