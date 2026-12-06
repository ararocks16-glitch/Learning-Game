// ===== Game Room: party games with the Puppy Pals =====
// Simon Says, Sweet Treat Trail (a color board game), Poison the Candy, Make the Teacher Mad.
// The puppies are our own cartoon dogs (real dog breeds), drawn here with SVG.

const PUPS = {
  pepper: { name: 'Pepper', kind: 'Beagle', fur: '#c98a4b', belly: '#fff6ea', ear: '#6b4426', ears: 'flop', blaze: true, shirt: '#ef4444' },
  biscuit: { name: 'Biscuit', kind: 'Golden Retriever', fur: '#e8b45c', belly: '#f8e1ae', ear: '#cf9440', ears: 'flop', shirt: '#14b8a6' },
  ziggy: { name: 'Ziggy', kind: 'Corgi', fur: '#e0843a', belly: '#ffffff', ear: '#e0843a', ears: 'pointy', shirt: '#facc15' },
  dot: { name: 'Dot', kind: 'Dalmatian', fur: '#ffffff', belly: '#ffffff', ear: '#2b2b2b', ears: 'flop', spots: true, shirt: '#a855f7' },
  maple: { name: 'Ms. Maple', kind: 'Sheepdog', fur: '#c4bdb3', belly: '#f1eee9', ear: '#8d857b', ears: 'flop', glasses: true, shirt: '#16a34a', grownup: true }
};
const KIDS = ['pepper', 'biscuit', 'ziggy', 'dot'];

// pose: stand up clap nose ears wave jump stomp spin eyes eat write
// mood: happy mad yuck surprised laugh sad
function pupSVG(id, o = {}) {
  const p = PUPS[id];
  const pose = o.pose || 'stand', mood = o.mood || 'happy', back = !!o.back, size = o.size || 110;
  const dark = '#2b1d14';
  const ARMS = {
    stand: [[30, 100], [70, 100]], up: [[20, 50], [80, 50]], clap: [[47, 63], [53, 63]],
    nose: [[30, 100], [53, 47]], ears: [[27, 27], [73, 27]], wave: [[30, 100], [84, 46]],
    jump: [[18, 52], [82, 52]], stomp: [[24, 96], [76, 96]], spin: [[14, 80], [86, 80]],
    eyes: [[43, 34], [57, 34]], eat: [[30, 100], [51, 52]], write: [[30, 100], [80, 40]]
  };
  const arms = ARMS[pose] || ARMS.stand;
  let s = `<svg class="pup ${pose === 'spin' ? 'spin' : ''} ${pose === 'jump' ? 'jump' : ''}" viewBox="0 0 100 130" width="${size}" height="${size * 1.3}" aria-label="${p.name} the ${p.kind}">`;
  // tail
  s += back ? `<path d="M50 104 q-4 -14 6 -22" stroke="${p.fur}" stroke-width="7" fill="none" stroke-linecap="round"/>`
            : `<path d="M66 100 q16 -4 13 -22" stroke="${p.fur}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  // legs
  const lift = pose === 'stomp' ? 8 : 0;
  s += `<rect x="38" y="102" width="10" height="20" rx="5" fill="${p.fur}" stroke="#0002"/>`;
  s += `<rect x="52" y="${102 - lift}" width="10" height="20" rx="5" fill="${p.fur}" stroke="#0002"/>`;
  s += `<ellipse cx="42" cy="122" rx="7" ry="4" fill="${p.belly}" stroke="#0002"/><ellipse cx="58" cy="${122 - lift}" rx="7" ry="4" fill="${p.belly}" stroke="#0002"/>`;
  // body + shirt
  s += `<ellipse cx="50" cy="90" rx="20" ry="22" fill="${p.fur}" stroke="#0002"/>`;
  s += `<path d="M31 80 Q50 68 69 80 L70 104 Q50 111 30 104 Z" fill="${p.shirt}" stroke="#0002"/>`;
  if (p.spots) s += [[40, 98], [60, 92], [55, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#2b2b2b" opacity=".85"/>`).join('');
  // head
  const earL = p.ears === 'pointy'
    ? `<polygon points="31,28 25,4 45,19" fill="${p.ear}" stroke="#0002"/><polygon points="32,23 29,11 39,19" fill="#f7b3b8"/>`
    : `<ellipse cx="30" cy="36" rx="7.5" ry="15" fill="${p.ear}" transform="rotate(18 30 36)" stroke="#0002"/>`;
  const earR = p.ears === 'pointy'
    ? `<polygon points="69,28 75,4 55,19" fill="${p.ear}" stroke="#0002"/><polygon points="68,23 71,11 61,19" fill="#f7b3b8"/>`
    : `<ellipse cx="70" cy="36" rx="7.5" ry="15" fill="${p.ear}" transform="rotate(-18 70 36)" stroke="#0002"/>`;
  if (p.ears === 'pointy') s += earL + earR;
  s += `<circle cx="50" cy="38" r="21" fill="${p.fur}" stroke="#0002"/>`;
  if (p.ears !== 'pointy') s += earL + earR;
  if (p.grownup) s += `<path d="M34 24 q8 -10 16 -6 q8 -4 16 6 q-8 -3 -16 2 q-8 -5 -16 -2z" fill="${p.belly}"/>`;
  if (!back) {
    if (p.blaze) s += `<ellipse cx="50" cy="31" rx="4.5" ry="11" fill="${p.belly}"/>`;
    if (p.spots) s += [[38, 26], [62, 44], [60, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#2b2b2b" opacity=".85"/>`).join('');
    s += `<ellipse cx="50" cy="47" rx="11.5" ry="8.5" fill="${p.belly}"/>`;
    s += `<ellipse cx="50" cy="43" rx="4.2" ry="3" fill="${dark}"/>`;
    // eyes
    if (mood === 'yuck') s += `<path d="M39 30 l6 6 M45 30 l-6 6 M55 30 l6 6 M61 30 l-6 6" stroke="${dark}" stroke-width="2.2" stroke-linecap="round"/>`;
    else if (mood === 'laugh') s += `<path d="M38 34 q4 -5 8 0 M54 34 q4 -5 8 0" stroke="${dark}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    else {
      const r = mood === 'surprised' ? 3.8 : 3;
      s += `<circle cx="42" cy="33" r="${r}" fill="${dark}"/><circle cx="58" cy="33" r="${r}" fill="${dark}"/><circle cx="43" cy="32" r="1" fill="#fff"/><circle cx="59" cy="32" r="1" fill="#fff"/>`;
    }
    if (mood === 'mad') s += `<path d="M36 25 l10 4 M64 25 l-10 4" stroke="${dark}" stroke-width="2.4" stroke-linecap="round"/>`;
    if (mood === 'sad') s += `<path d="M37 28 l9 -3 M63 28 l-9 -3" stroke="${dark}" stroke-width="2" stroke-linecap="round"/>`;
    // mouth
    if (mood === 'happy') s += `<path d="M44 49 q6 6 12 0" stroke="${dark}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    if (mood === 'laugh') s += `<path d="M43 49 q7 10 14 0 z" fill="${dark}"/><ellipse cx="50" cy="53" rx="3.5" ry="2" fill="#f58ba0"/>`;
    if (mood === 'mad' || mood === 'sad') s += `<path d="M44 53 q6 -5 12 0" stroke="${dark}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    if (mood === 'surprised') s += `<ellipse cx="50" cy="52" rx="3" ry="4" fill="${dark}"/>`;
    if (mood === 'yuck') s += `<path d="M43 50 q2 -2 4 0 t4 0 t4 0 t4 0" stroke="${dark}" stroke-width="2" fill="none"/><ellipse cx="51" cy="54" rx="4" ry="3.5" fill="#7ac143"/>`;
    if (mood !== 'mad') s += `<circle cx="36" cy="44" r="3.5" fill="#ff7a90" opacity=".35"/><circle cx="64" cy="44" r="3.5" fill="#ff7a90" opacity=".35"/>`;
    if (o.red) s += `<circle cx="50" cy="38" r="21" fill="#ff2a2a" opacity="${Math.min(0.55, o.red)}"/>`;
    if (p.glasses) s += `<circle cx="42" cy="33" r="6.5" fill="none" stroke="#333" stroke-width="1.6"/><circle cx="58" cy="33" r="6.5" fill="none" stroke="#333" stroke-width="1.6"/><path d="M48.5 33 h3" stroke="#333" stroke-width="1.6"/>`;
    if (mood === 'yuck') s += `<circle cx="50" cy="38" r="21" fill="#7ac143" opacity=".25"/>`;
  }
  // arms (paws on top)
  [[36, 76], [64, 76]].forEach(([sx, sy], k) => {
    const [ex, ey] = arms[k];
    s += `<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="#0002" stroke-width="10" stroke-linecap="round"/>`;
    s += `<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="${p.fur}" stroke-width="8" stroke-linecap="round"/>`;
    s += `<circle cx="${ex}" cy="${ey}" r="4.5" fill="${p.belly}" stroke="#0002"/>`;
  });
  if (pose === 'write') s += `<rect x="78" y="32" width="3" height="9" fill="#fff" stroke="#999" stroke-width=".5"/>`;
  return s + '</svg>';
}

// ---------- the Game Room ----------
const GR = { me: null, timers: [], keys: null };
function grClearTimers() { GR.timers.forEach(t => { clearTimeout(t); clearInterval(t); }); GR.timers = []; if (GR.raf) { cancelAnimationFrame(GR.raf); GR.raf = 0; } if (typeof TG !== 'undefined' && TG) TG.over = true; }
function grLater(fn, ms) { const t = setTimeout(fn, ms); GR.timers.push(t); return t; }
function grBody(html) { $('#gr-body').innerHTML = html; }
function grShuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function grOthers() { return KIDS.filter(k => k !== GR.me); }
function grPick(a) { return a[Math.floor(Math.random() * a.length)]; }

function openGames() {
  let el = $('#gr');
  if (!el) {
    el = document.createElement('div');
    el.id = 'gr';
    el.innerHTML = `<div class="gr-top"><button class="btn" onclick="gamesMenu()">🎲 Games</button><b id="gr-title">Puppy Pals Game Room</b><button class="btn" onclick="closeGames()" aria-label="Close the Game Room">✖ Close</button></div><div id="gr-body"></div>`;
    document.body.appendChild(el);
  }
  el.classList.add('open');
  if (GR.me) gamesMenu(); else gamesPickPup();
}
function closeGames() {
  grClearTimers(); grStopKeys();
  const el = $('#gr'); if (el) el.classList.remove('open');
}
function grTitle(t) { $('#gr-title').textContent = t; }
function grStopKeys() { if (GR.keys) { window.removeEventListener('keydown', GR.keys.d, true); window.removeEventListener('keyup', GR.keys.u, true); GR.keys = null; } }

function gamesPickPup() {
  grClearTimers(); grStopKeys(); grTitle('Pick your puppy!');
  grBody(`<p class="gr-say">Who do you want to be? 🐾</p><div class="gr-pick">${KIDS.map(k =>
    `<button class="gr-card" onclick="GR.me='${k}';gamesMenu()">${pupSVG(k, { pose: 'wave' })}<b>${PUPS[k].name}</b><small>${PUPS[k].kind}</small></button>`).join('')}</div>`);
}

function gamesMenu() {
  if (!GR.me) return gamesPickPup();
  grClearTimers(); grStopKeys(); grTitle('Puppy Pals Game Room');
  const G = [
    ['simonStart', '🙋', 'Simon Says', 'Only move when Simon says so!'],
    ['trailStart', '🍭', 'Sweet Treat Trail', 'Draw color cards and race to the Ice Cream Party.'],
    ['poisonStart', '🍬', 'Poison the Candy', 'Pick the secret yucky candy. Who eats the most before finding it?'],
    ['teacherStart', '🍎', 'Make the Teacher Mad', 'Be silly while Ms. Maple writes on the board. Don\'t get caught!'],
    ['hideSeekStart', '🙈', 'Hide and Seek', 'Find your friends in the backyard, then find a good hiding spot!'],
    ['tagStart', '🏃', 'Tag', 'Run around the park. Don\'t get tagged, or you\'re It!']
  ];
  grBody(`<div class="gr-me">${pupSVG(GR.me, { pose: 'up', size: 80 })}<div><b>You are ${PUPS[GR.me].name}!</b><br><button class="btn" onclick="gamesPickPup()">Change puppy</button></div></div>
  <div class="gr-games">${G.map(g => `<button class="gr-game" onclick="${g[0]}()"><span>${g[1]}</span><b>${g[2]}</b><small>${g[3]}</small></button>`).join('')}</div>`);
}
function grLog(name) { if (typeof S !== 'undefined' && S && typeof log === 'function') { log(`🎲 You played ${name} with the Puppy Pals.`); } }

// ===================== 1. SIMON SAYS =====================
const SIMON_ACTS = [['nose', '👃', 'touch your nose'], ['up', '🙌', 'put your hands up'], ['clap', '👏', 'clap your hands'], ['jump', '🦘', 'jump'],
  ['ears', '👂', 'touch your ears'], ['wave', '👋', 'wave'], ['stomp', '🦶', 'stomp your foot'], ['spin', '🌀', 'spin around']];
let SIM = null;
function simonStart() {
  grClearTimers(); grTitle('🙋 Simon Says'); grLog('Simon Says');
  const o = grOthers();
  SIM = { leader: o[0], pals: o.slice(1), score: 0, lives: 3, round: 0, act: null, says: true, answered: false, myPose: 'stand', best: SIM ? SIM.best : 0 };
  grBody(`<p class="gr-say">${PUPS[SIM.leader].name} is Simon! Only do it when you hear <b>"Simon says"</b>. If Simon doesn't say it, don't move!</p>
    <div class="gr-center"><button class="btn primary big" onclick="simonRound()">Start! ▶</button></div>`);
}
function simonDraw(msg = '') {
  const timeLeft = SIM.answered ? 0 : 1;
  grBody(`<div class="gr-stats"><span>⭐ Score: <b>${SIM.score}</b></span><span>${'❤️'.repeat(SIM.lives)}${'🤍'.repeat(3 - SIM.lives)}</span><span>🏆 Best: ${SIM.best}</span></div>
  <div class="gr-stage">
    <div class="gr-leader"><div class="gr-bubble">${SIM.says ? 'Simon says… ' : ''}${SIM.act[2]}!</div>${pupSVG(SIM.leader, { pose: SIM.act[0], size: 120 })}<b>${PUPS[SIM.leader].name} (Simon)</b></div>
    <div class="gr-row">
      ${SIM.pals.map(k => `<div class="gr-pal">${pupSVG(k, { pose: SIM.palPose[k], mood: SIM.palPose[k] !== 'stand' && !SIM.says ? 'surprised' : 'happy', size: 70 })}<small>${PUPS[k].name}</small></div>`).join('')}
      <div class="gr-pal gr-you">${pupSVG(GR.me, { pose: SIM.myPose, mood: SIM.mood || 'happy', size: 90 })}<small>You</small></div>
    </div>
  </div>
  <div class="gr-timer"><div id="sim-bar" style="width:${timeLeft * 100}%"></div></div>
  <p class="gr-msg">${msg}</p>
  <div class="gr-acts">${SIMON_ACTS.map(a => `<button class="gr-act" onclick="simonDo('${a[0]}')" ${SIM.answered ? 'disabled' : ''}><span>${a[1]}</span>${a[2]}</button>`).join('')}</div>`);
}
function simonRound() {
  grClearTimers();
  SIM.round++; SIM.answered = false; SIM.myPose = 'stand'; SIM.mood = 'happy';
  SIM.act = grPick(SIMON_ACTS);
  SIM.says = Math.random() < 0.65;
  SIM.palPose = {};
  SIM.pals.forEach(k => { const right = Math.random() < 0.8; SIM.palPose[k] = (SIM.says === right) ? SIM.act[0] : 'stand'; });
  simonDraw('');
  const limit = Math.max(1400, 3600 - SIM.round * 120);
  const start = Date.now();
  const iv = setInterval(() => {
    const bar = $('#sim-bar'); if (bar) bar.style.width = Math.max(0, 100 - (Date.now() - start) / limit * 100) + '%';
  }, 50);
  GR.timers.push(iv);
  grLater(() => { clearInterval(iv); if (!SIM.answered) simonTimeUp(); }, limit);
}
function simonDo(id) {
  if (!SIM || SIM.answered) return;
  SIM.answered = true; SIM.myPose = id;
  const act = SIMON_ACTS.find(a => a[0] === id);
  if (!SIM.says) { SIM.mood = 'surprised'; return simonResult(false, `Oops! Simon didn't say! You did "${act[2]}".`); }
  if (id === SIM.act[0]) { SIM.mood = 'laugh'; return simonResult(true, 'Great job! ✅'); }
  SIM.mood = 'surprised';
  simonResult(false, `Oops! Simon said to ${SIM.act[2]}, not "${act[2]}".`);
}
function simonTimeUp() {
  SIM.answered = true;
  if (SIM.says) { SIM.mood = 'sad'; simonResult(false, 'Too slow! Simon said to do it. 🐢'); }
  else { SIM.mood = 'laugh'; simonResult(true, 'You stayed still! Simon didn\'t say! ✅'); }
}
function simonResult(good, msg) {
  grClearTimers();
  if (good) SIM.score++; else SIM.lives--;
  SIM.best = Math.max(SIM.best, SIM.score);
  simonDraw(msg);
  if (SIM.lives <= 0) {
    grLater(() => grBody(`<div class="gr-end">${pupSVG(SIM.leader, { pose: 'clap', mood: 'laugh' })}${pupSVG(GR.me, { pose: 'wave', mood: 'happy' })}
      <h2>Game over!</h2><p>You got <b>${SIM.score}</b> right. ${SIM.score >= SIM.best && SIM.score > 0 ? '🏆 That\'s your best!' : ''}</p>
      <button class="btn primary big" onclick="simonStart()">Play again</button> <button class="btn big" onclick="gamesMenu()">Other games</button></div>`), 1400);
  } else grLater(simonRound, 1500);
}

// ===================== 2. SWEET TREAT TRAIL (color board game) =====================
const TR_COLORS = [['Red', '#ef4444'], ['Orange', '#f97316'], ['Yellow', '#facc15'], ['Green', '#22c55e'], ['Blue', '#3b82f6'], ['Purple', '#a855f7']];
const TR_TREATS = { 9: ['🧁', 'Cupcake Corner'], 18: ['🍭', 'Lollipop Lane'], 27: ['🍩', 'Donut Dip'], 35: ['🍪', 'Cookie Hill'] };
const TR_JUMPS = { 4: [13, '🌈 Rainbow Bridge! Zoom ahead!'], 22: [30, '🍬 Gumball Shortcut! Zoom ahead!'] };
const TR_STICKY = 32, TR_END = 41, TR_COLS = 7;
let TR = null;
function trSquares() {
  const sq = []; let k = 0;
  for (let i = 0; i <= TR_END; i++) {
    if (i === 0) sq.push({ start: true });
    else if (i === TR_END) sq.push({ end: true });
    else if (TR_TREATS[i]) sq.push({ treat: TR_TREATS[i][0] });
    else sq.push({ color: (k++) % 6 });
  }
  return sq;
}
function trailStart() {
  grClearTimers(); grTitle('🍭 Sweet Treat Trail'); grLog('Sweet Treat Trail');
  const players = [GR.me, ...grOthers().slice(0, 2)];
  TR = { sq: trSquares(), players, pos: players.map(() => 0), stuck: players.map(() => false), turn: 0, card: null, msg: `Draw a card and move to the next square of that color. First to the 🍦 Ice Cream Party wins!`, over: false, busy: false };
  trDraw();
}
function trCardHTML(c) {
  if (!c) return `<div class="tr-card back">🍬</div>`;
  if (c.treat !== undefined) return `<div class="tr-card"><span class="tr-pic">${TR_TREATS[c.treat][0]}</span></div>`;
  const col = TR_COLORS[c.color][1];
  return `<div class="tr-card">${Array(c.double ? 2 : 1).fill(`<span class="tr-dot" style="background:${col}"></span>`).join('')}</div>`;
}
function trDraw() {
  const cells = TR.sq.map((q, i) => {
    const row = Math.floor(i / TR_COLS), c = i % TR_COLS, col = row % 2 ? TR_COLS - 1 - c : c;
    const bg = q.start ? '#ffffff' : q.end ? '#fde68a' : q.treat ? '#fbcfe8' : TR_COLORS[q.color][1];
    let label = q.start ? 'Start' : q.end ? '🍦 Party!' : q.treat || '';
    if (TR_JUMPS[i]) label = TR_JUMPS[i][1].slice(0, 2);
    if (i === TR_STICKY) label = '🍯';
    const toks = TR.players.map((p, n) => TR.pos[n] === i ? `<span class="tr-tok">${pupSVG(p, { size: 22 })}</span>` : '').join('');
    return `<div class="tr-sq" style="grid-row:${row + 1};grid-column:${col + 1};background:${bg}"><span class="tr-lbl ${q.start || q.end ? 'word' : ''}">${label}</span>${toks}</div>`;
  }).join('');
  const who = TR.players[TR.turn];
  grBody(`<div class="tr-wrap"><div class="tr-board">${cells}</div>
    <div class="tr-side">
      ${TR.players.map((p, n) => `<div class="tr-pl ${n === TR.turn && !TR.over ? 'on' : ''}">${pupSVG(p, { size: 34 })}<b>${n === 0 ? 'You' : PUPS[p].name}</b>${TR.stuck[n] ? ' 🍯' : ''}</div>`).join('')}
      ${trCardHTML(TR.card)}
      <p class="gr-msg">${TR.msg}</p>
      ${TR.over ? `<button class="btn primary" onclick="trailStart()">Play again</button> <button class="btn" onclick="gamesMenu()">Other games</button>`
        : TR.turn === 0 && !TR.busy ? `<button class="btn primary big" onclick="trTurn()">Draw a card 🃏</button>` : `<p>${PUPS[who].name} is drawing…</p>`}
      <small class="tr-help">🌈 🍬 = shortcut · 🍯 = sticky honey, miss a turn · treat cards send you to that treat!</small>
    </div></div>`);
}
function trTurn() {
  if (TR.over || TR.busy) return;
  const n = TR.turn, name = n === 0 ? 'You' : PUPS[TR.players[n]].name;
  if (TR.stuck[n]) {
    TR.stuck[n] = false; TR.card = null;
    TR.msg = `${name} ${n === 0 ? 'are' : 'is'} stuck in sticky honey 🍯 and miss${n === 0 ? '' : 'es'} this turn.`;
    return trNext();
  }
  const r = Math.random(); let card;
  if (r < 0.12) card = { treat: +grPick(Object.keys(TR_TREATS)) };
  else card = { color: Math.floor(Math.random() * 6), double: r > 0.75 };
  TR.card = card;
  let to;
  if (card.treat !== undefined) {
    to = card.treat;
    TR.msg = `${name} drew ${TR_TREATS[to][0]} and ${to < TR.pos[n] ? 'go back' : 'jump'} to ${TR_TREATS[to][1]}!`;
  } else {
    to = TR.pos[n];
    for (let t = 0; t < (card.double ? 2 : 1); t++) {
      let j = to + 1;
      while (j < TR_END && TR.sq[j].color !== card.color) j++;
      to = j;
    }
    TR.msg = `${name} drew ${card.double ? 'double ' : ''}${TR_COLORS[card.color][0]}.`;
  }
  TR.pos[n] = to;
  if (TR_JUMPS[to]) { TR.pos[n] = TR_JUMPS[to][0]; TR.msg += ' ' + TR_JUMPS[to][1]; }
  if (TR.pos[n] === TR_STICKY) { TR.stuck[n] = true; TR.msg += ' Uh oh, sticky honey! 🍯 Miss the next turn.'; }
  if (TR.pos[n] === TR_END) {
    TR.over = true;
    TR.msg = n === 0 ? `🎉 You made it to the Ice Cream Party first! You win! 🍦` : `🍦 ${PUPS[TR.players[n]].name} made it to the Ice Cream Party first! Good game!`;
    return trDraw();
  }
  trNext();
}
function trNext() {
  TR.turn = (TR.turn + 1) % TR.players.length;
  TR.busy = TR.turn !== 0;
  trDraw();
  if (TR.turn !== 0) grLater(() => { TR.busy = false; trTurn(); }, 1300);
}

// ===================== 3. POISON THE CANDY =====================
const CANDY = ['🍬', '🍭', '🍫', '🍩', '🧁', '🍪', '🍡', '🍮', '🍰', '🍦', '🥧', '🍓'];
let PC = null;
function poisonStart() {
  grClearTimers(); grTitle('🍬 Poison the Candy'); grLog('Poison the Candy');
  PC = { opp: grPick(grOthers()), phase: 'hide1', poison: -1, candies: [], themScore: 0, meScore: 0, count: 0, msg: '' };
  pcNewCandies();
  PC.msg = `${PUPS[PC.opp].name} is covering their eyes 🙈. Click one candy to make it the secret <b>POISON</b> candy!`;
  pcDraw();
}
function pcNewCandies() { PC.candies = grShuffle(CANDY.slice()).map(e => ({ e, eaten: false })); PC.poison = -1; PC.count = 0; }
function pcDraw() {
  const p = PC.phase;
  const oppPose = p === 'hide1' ? 'eyes' : p === 'eat1' ? 'eat' : 'stand';
  const oppMood = PC.oppMood || 'happy';
  const myPose = p === 'hide2' ? 'eyes' : p === 'eat2' ? 'eat' : 'stand';
  grBody(`<div class="gr-stats"><span>${PUPS[PC.opp].name}: <b>${PC.themScore === null ? '…' : PC.themScore}</b> safe candies</span><span>You: <b>${PC.meScore === null ? '…' : PC.meScore}</b> safe candies</span></div>
    <div class="pc-scene">
      <div class="gr-pal">${pupSVG(PC.opp, { pose: oppPose, mood: oppMood, size: 100 })}<small>${PUPS[PC.opp].name}</small></div>
      <div class="pc-table">${PC.candies.map((c, i) => `<button class="pc-candy ${c.eaten ? 'eaten' : ''} ${c.bad ? 'bad' : ''}" onclick="pcClick(${i})" ${c.eaten ? 'disabled' : ''}>${c.bad ? '🤢' : c.eaten ? '' : c.e}${p === 'eat1' && i === PC.poison && !c.eaten ? '<i>☠️</i>' : ''}</button>`).join('')}</div>
      <div class="gr-pal gr-you">${pupSVG(GR.me, { pose: myPose, mood: PC.myMood || 'happy', size: 100 })}<small>You</small></div>
    </div>
    <p class="gr-msg">${PC.msg}</p>
    <div class="gr-center">${p === 'hide2' ? `<button class="btn primary big" onclick="pcOppHides()">🙈 I'm not peeking!</button>` : ''}
    ${p === 'end' ? `<button class="btn primary big" onclick="poisonStart()">Play again</button> <button class="btn big" onclick="gamesMenu()">Other games</button>` : ''}</div>`);
}
function pcClick(i) {
  if (PC.phase === 'hide1') {
    PC.poison = i; PC.phase = 'eat1';
    PC.msg = `Shh! 🤫 Only you know which one it is (the ☠️ one). ${PUPS[PC.opp].name} opens their eyes and starts eating…`;
    pcDraw(); grLater(pcOppEat, 1400);
  } else if (PC.phase === 'eat2') {
    const c = PC.candies[i]; if (c.eaten) return;
    c.eaten = true;
    if (i === PC.poison) {
      c.bad = true; PC.myMood = 'yuck'; PC.meScore = PC.count; PC.phase = 'done2';
      PC.msg = `☠️ POISON! Bleh! 🤢 That was the yucky one! You ate <b>${PC.count}</b> safe candies.`;
      pcDraw(); grLater(pcEnd, 2000);
    } else { PC.count++; PC.myMood = 'laugh'; PC.msg = `Yum! ${c.e} That's <b>${PC.count}</b>. Pick another one… if you dare!`; pcDraw(); }
  }
}
function pcOppEat() {
  const left = PC.candies.map((c, i) => c.eaten ? -1 : i).filter(i => i >= 0);
  const i = grPick(left), c = PC.candies[i];
  c.eaten = true;
  if (i === PC.poison) {
    c.bad = true; PC.oppMood = 'yuck'; PC.themScore = PC.count;
    PC.msg = `☠️ POISON! ${PUPS[PC.opp].name} ate the yucky one! Bleh! 🤢 They got <b>${PC.count}</b> safe candies.`;
    pcDraw();
    grLater(() => { PC.phase = 'hide2'; pcNewCandies(); PC.oppMood = 'happy'; PC.msg = `Your turn to eat! Cover your eyes while ${PUPS[PC.opp].name} picks the poison candy.`; pcDraw(); }, 2300);
  } else {
    PC.count++; PC.oppMood = 'laugh';
    PC.msg = `${PUPS[PC.opp].name} ate ${c.e}. Yum! That's <b>${PC.count}</b>.`;
    pcDraw(); grLater(pcOppEat, 1000);
  }
}
function pcOppHides() {
  PC.phase = 'picking'; PC.msg = `${PUPS[PC.opp].name} is choosing… 🤔`; pcDraw();
  grLater(() => { PC.poison = Math.floor(Math.random() * PC.candies.length); PC.phase = 'eat2'; PC.myMood = 'happy'; PC.msg = 'Okay, open your eyes! 👀 Click candies to eat them. Watch out for the poison one!'; pcDraw(); }, 1300);
}
function pcEnd() {
  PC.phase = 'end';
  const a = PC.meScore, b = PC.themScore;
  PC.myMood = a > b ? 'laugh' : a < b ? 'sad' : 'happy';
  PC.oppMood = a < b ? 'laugh' : 'happy';
  PC.msg = a > b ? `🎉 You win! You ate ${a} safe candies and ${PUPS[PC.opp].name} ate ${b}.`
    : a < b ? `${PUPS[PC.opp].name} wins this time, ${b} to ${a}. Good game! 🤝` : `It's a tie! ${a} to ${b}. 🤝`;
  pcDraw();
}

// ===================== 4. MAKE THE TEACHER MAD =====================
const SILLY = [['✈️', 'threw a paper airplane'], ['🤪', 'made a funny face'], ['💃', 'did a wiggle dance'], ['🖍️', 'drew a doodle on the desk'], ['🐸', 'hopped like a frog'], ['🎶', 'hummed a silly song'], ['🧻', 'made a paper hat'], ['🍌', 'balanced a banana on their nose']];
const BOARD_LINES = ['2 + 2 = 4', 'Spelling: apple', 'The cat sat on the mat.', '5 - 3 = 2', 'Dogs have 4 legs.', 'Read page 10', '10 + 10 = 20', 'Be kind!'];
let TM = null;
function teacherStart() {
  grClearTimers(); grTitle('🍎 Make the Teacher Mad'); grLog('Make the Teacher Mad');
  TM = { state: 'back', grumpy: 0, chances: 3, mischief: 0, holding: false, silly: grPick(SILLY), floor: [], board: [], say: '', over: false };
  grBody(`<p class="gr-say">Ms. Maple is writing on the board. While her back is turned, <b>hold the Silly button</b> (or the space bar) to be silly!</p>
    <p class="gr-say">When she turns around and sees the mess, she gets grumpier. Fill her 😤 Grumpy meter to win.<br>But if she <b>catches you</b> being silly, you lose a chance! Watch for "Hmm?" 🤔 — that means she's about to turn!</p>
    <div class="gr-center"><button class="btn primary big" onclick="tmGo()">Start! ▶</button></div>`);
}
function tmGo() {
  tmDraw();
  GR.timers.push(setInterval(tmTick, 100));
  tmBack();
  GR.keys = {
    d: e => { if (e.code === 'Space') { e.preventDefault(); e.stopPropagation(); tmHold(true); } },
    u: e => { if (e.code === 'Space') { e.preventDefault(); e.stopPropagation(); tmHold(false); } }
  };
  window.addEventListener('keydown', GR.keys.d, true); window.addEventListener('keyup', GR.keys.u, true);
}
function tmSpeed() { return 1 - TM.grumpy / 200; }   // she gets quicker as she gets grumpier
function tmBack() {
  if (TM.over) return;
  TM.state = 'back'; TM.say = '';
  TM.board.push(grPick(BOARD_LINES)); if (TM.board.length > 4) TM.board.shift();
  tmDraw();
  grLater(tmWarn, (1600 + Math.random() * 2800) * tmSpeed());
}
function tmWarn() {
  if (TM.over) return;
  TM.state = 'warn'; TM.say = 'Hmm? 🤔'; tmDraw();
  grLater(tmFront, Math.random() < 0.2 ? 350 : 750 * tmSpeed() + 150);
}
function tmFront() {
  if (TM.over) return;
  TM.state = 'front';
  if (TM.holding) return tmCaught();
  if (TM.mischief > 0) {
    TM.grumpy = Math.min(100, TM.grumpy + TM.mischief);
    TM.say = TM.grumpy >= 100 ? 'WHO DID ALL THIS?! 😤' : grPick(['Who made this mess?! 😠', 'Hey! What is going on here?', 'Hmmph! Somebody is being silly!', 'Is that a paper airplane?!']);
    TM.mischief = 0;
  } else TM.say = grPick(['Good, everyone is working. 🙂', 'Nice and quiet. 🙂', 'Keep up the good work!']);
  tmDraw();
  if (TM.grumpy >= 100) return grLater(tmWin, 1800);
  grLater(tmBack, (1300 + Math.random() * 1300));
}
function tmCaught() {
  TM.chances--; TM.holding = false; TM.mischief = 0;
  TM.say = `${PUPS[GR.me].name}! I saw that! 😠 Back to work, please.`;
  TM.caught = true; tmDraw(); TM.caught = false;
  if (TM.chances <= 0) return grLater(tmLose, 1800);
  grLater(tmBack, 2000);
}
function tmHold(on) {
  if (!TM || TM.over || on === TM.holding) return;
  TM.holding = on;
  if (on) { TM.silly = grPick(SILLY); if (TM.state === 'front') return tmCaught(); }
  tmDraw();
}
function tmTick() {
  if (!TM || TM.over || !TM.holding) return;
  if (TM.state === 'front') return tmCaught();
  TM.mischief += 0.9;
  if (Math.random() < 0.08 && TM.floor.length < 24) { TM.floor.push(TM.silly[0]); }
  tmMeters();
}
function tmMeters() {
  const g = $('#tm-g'), m = $('#tm-m');
  if (g) g.style.width = TM.grumpy + '%';
  if (m) m.style.width = Math.min(100, TM.grumpy + TM.mischief) + '%';
  const f = $('#tm-floor'); if (f) f.innerHTML = TM.floor.map((e, i) => `<span style="left:${(i * 37) % 92}%;top:${(i * 53) % 70}%">${e}</span>`).join('');
}
function tmDraw() {
  if (!TM) return;
  const st = TM.state, back = st === 'back';
  const mood = TM.caught ? 'mad' : st === 'front' ? (TM.grumpy > 15 && TM.say && !TM.say.includes('🙂') && !TM.say.includes('good') ? 'mad' : 'happy') : 'surprised';
  const kids = grOthers();
  grBody(`<div class="gr-stats"><span>Chances: ${'❤️'.repeat(TM.chances)}${'🤍'.repeat(3 - TM.chances)}</span><span>😤 Grumpy meter</span></div>
  <div class="gr-timer tm-meter"><div class="tm-pend" id="tm-m" style="width:${Math.min(100, TM.grumpy + TM.mischief)}%"></div><div class="tm-g" id="tm-g" style="width:${TM.grumpy}%"></div></div>
  <div class="tm-room">
    <div class="tm-board">${TM.board.map(l => `<div>${l}</div>`).join('')}</div>
    <div class="tm-teacher ${st === 'warn' ? 'wiggle' : ''}">${TM.say ? `<div class="gr-bubble">${TM.say}</div>` : ''}${pupSVG('maple', { back, pose: back ? 'write' : TM.caught ? 'stand' : 'stand', mood, red: TM.grumpy / 180, size: 120 })}</div>
    <div class="tm-floor" id="tm-floor"></div>
    <div class="tm-desks">
      ${kids.map(k => `<div class="tm-desk">${pupSVG(k, { size: 56, mood: back ? 'laugh' : 'happy' })}<div class="desk"></div></div>`).join('')}
      <div class="tm-desk me">${TM.holding ? `<div class="gr-bubble small">${TM.silly[0]}</div>` : ''}${pupSVG(GR.me, { size: 70, pose: TM.holding ? 'jump' : 'stand', mood: TM.caught ? 'surprised' : TM.holding ? 'laugh' : 'happy' })}<div class="desk"></div><small>You</small></div>
    </div>
  </div>
  <div class="gr-center"><button id="tm-btn" class="btn primary big tm-btn ${TM.holding ? 'on' : ''}">🤪 Hold to be SILLY!</button></div>
  <p class="gr-msg">${TM.holding ? `You ${TM.silly[1]}! ${TM.silly[0]}` : 'Press and hold the button (or space bar) while her back is turned.'}</p>`);
  const b = $('#tm-btn');
  b.onpointerdown = e => { e.preventDefault(); tmHold(true); };
  b.onpointerup = b.onpointerleave = b.onpointercancel = () => tmHold(false);
  tmMeters();
}
function tmEnd(html) { TM.over = true; grClearTimers(); grStopKeys(); grBody(`<div class="gr-end">${html}<br><button class="btn primary big" onclick="teacherStart()">Play again</button> <button class="btn big" onclick="gamesMenu()">Other games</button></div>`); }
function tmWin() {
  tmEnd(`${pupSVG('maple', { mood: 'laugh', pose: 'up' })}${pupSVG(GR.me, { mood: 'laugh', pose: 'wave' })}
    <h2>You did it! Ms. Maple got grumpy! 😤</h2>
    <p>She takes a big deep breath… then she starts to laugh! 😂<br>"You silly pups! Okay, let's all clean up together."</p>
    <p>Everyone helps tidy the classroom 🧹 and says sorry. Ms. Maple gives out stickers ⭐ for being good helpers.</p>`);
}
function tmLose() {
  tmEnd(`${pupSVG('maple', { mood: 'happy', pose: 'clap' })}${pupSVG(GR.me, { mood: 'sad' })}
    <h2>Caught three times!</h2><p>Ms. Maple smiles: "Nice try, ${PUPS[GR.me].name}! Let's finish our work, then it's recess." 🙂</p>`);
}

// ===================== 5. HIDE AND SEEK =====================
const HS_SPOTS = [['🌳', 'Big tree', 8, 12], ['🌲', 'Pine tree', 78, 8], ['🛝', 'Slide', 44, 6], ['📦', 'Big box', 22, 52], ['🚗', 'Car', 70, 50],
  ['🌻', 'Flowers', 6, 72], ['🪵', 'Log pile', 46, 40], ['🏡', 'Shed', 86, 72], ['🧺', 'Laundry basket', 36, 76], ['🪴', 'Big plant', 60, 80]];
let HS = null;
function hideSeekStart() {
  grClearTimers(); grTitle('🙈 Hide and Seek'); grLog('Hide and Seek');
  HS = { phase: 'intro', hiders: grOthers(), at: {}, found: [], looked: [], tries: 0, maxTries: 7, seeker: null, myScore: 0, msg: '' };
  grBody(`<p class="gr-say">First, <b>you</b> are the seeker! Your friends hide in the backyard. You can look in <b>7</b> places to find all 3. Watch for wiggles and listen for giggles! 🤭</p>
    <p class="gr-say">Then it's your turn to <b>hide</b>!</p>
    <div class="gr-center"><button class="btn primary big" onclick="hsCount()">Start counting! 🙈</button></div>`);
}
function hsCount(n = 5) {
  grClearTimers();
  if (n === 5) {
    HS.phase = 'counting'; HS.found = []; HS.looked = []; HS.tries = 0; HS.at = {};
    const spots = grShuffle([...HS_SPOTS.keys()]);
    HS.hiders.forEach((k, i) => HS.at[k] = spots[i]);
  }
  if (n === 0) { HS.phase = 'seek'; HS.msg = 'Ready or not, here I come! 👀 Click a place to look there.'; hsDraw(); hsHints(); return; }
  grBody(`<div class="gr-end">${pupSVG(GR.me, { pose: 'eyes', size: 120 })}<h2>${n}…</h2><p>The puppies are running to hide! 🐾🐾🐾</p></div>`);
  grLater(() => hsCount(n - 1), 800);
}
function hsHints() {
  grLater(() => {
    if (HS.phase !== 'seek') return;
    const left = HS.hiders.filter(k => !HS.found.includes(k));
    if (left.length) {
      const k = grPick(left), el = document.getElementById('hs-' + HS.at[k]);
      if (el) { el.classList.add('wiggle'); setTimeout(() => el.classList.remove('wiggle'), 900); }
      if (Math.random() < 0.4) { HS.msg = '🤭 You hear a little giggle somewhere…'; const m = $('#hs-msg'); if (m) m.innerHTML = HS.msg; }
    }
    hsHints();
  }, 2600 + Math.random() * 2000);
}
function hsScene(clickFn, extra = () => '') {
  return `<div class="hs-yard">${HS_SPOTS.map((s, i) => `<button class="hs-spot ${HS.looked.includes(i) ? 'looked' : ''}" id="hs-${i}" style="left:${s[2]}%;top:${s[3]}%" onclick="${clickFn}(${i})" aria-label="${s[1]}"><span>${s[0]}</span><small>${s[1]}</small>${extra(i)}</button>`).join('')}</div>`;
}
function hsDraw() {
  const found = k => HS.found.includes(k);
  grBody(`<div class="gr-stats"><span>Found: <b>${HS.found.length}</b> of 3</span><span>Looks left: <b>${HS.maxTries - HS.tries}</b></span></div>
    <div class="hs-found">${HS.hiders.map(k => `<div class="gr-pal">${pupSVG(k, { size: 44, mood: found(k) ? 'laugh' : 'happy' })}<small>${found(k) ? '✅ ' : '❓ '}${PUPS[k].name}</small></div>`).join('')}</div>
    ${hsScene('hsLook', i => { const k = HS.hiders.find(h => HS.at[h] === i && found(h)); return k ? `<i class="hs-peek">${pupSVG(k, { size: 40, mood: 'laugh', pose: 'wave' })}</i>` : ''; })}
    <p class="gr-msg" id="hs-msg">${HS.msg}</p>`);
}
function hsLook(i) {
  if (HS.phase !== 'seek' || HS.looked.includes(i)) return;
  HS.looked.push(i); HS.tries++;
  const k = HS.hiders.find(h => HS.at[h] === i);
  if (k) { HS.found.push(k); HS.msg = `🎉 Found ${PUPS[k].name} behind the ${HS_SPOTS[i][1].toLowerCase()}! "Aww, you found me!"`; }
  else HS.msg = `Nobody behind the ${HS_SPOTS[i][1].toLowerCase()}. Keep looking! 🔍`;
  HS.myScore = HS.found.length;
  if (HS.found.length === 3) { HS.msg = '🏆 You found everybody! Great seeking!'; HS.phase = 'seekdone'; }
  else if (HS.tries >= HS.maxTries) {
    HS.phase = 'seekdone';
    HS.hiders.filter(h => !HS.found.includes(h)).forEach(h => HS.found.push(h));
    HS.msg = `Out of looks! The others come out: "Here we are!" 😄 You found ${HS.myScore}.`;
  }
  hsDraw();
  if (HS.phase === 'seekdone') { grClearTimers(); grLater(hsHideIntro, 2600); }
}
function hsHideIntro() {
  HS.phase = 'hide'; HS.looked = []; HS.seeker = grPick(HS.hiders); HS.mine = -1;
  HS.msg = `Now YOU hide! ${PUPS[HS.seeker].name} is counting… 10, 9, 8… Click a place to hide! (${PUPS[HS.seeker].name} can look in 4 places.)`;
  hsHideDraw();
}
function hsHideDraw() {
  grBody(`<div class="hs-found"><div class="gr-pal">${pupSVG(HS.seeker, { size: 60, pose: HS.phase === 'hide' ? 'eyes' : 'stand', mood: HS.seekMood || 'happy' })}<small>${PUPS[HS.seeker].name} (seeker)</small></div></div>
    ${hsScene('hsHideAt', i => i === HS.mine ? `<i class="hs-peek">${pupSVG(GR.me, { size: 40, mood: HS.meMood || 'happy' })}</i>` : '')}
    <p class="gr-msg" id="hs-msg">${HS.msg}</p>
    <div class="gr-center">${HS.phase === 'end' ? `<button class="btn primary big" onclick="hideSeekStart()">Play again</button> <button class="btn big" onclick="gamesMenu()">Other games</button>` : ''}</div>`);
}
function hsHideAt(i) {
  if (HS.phase !== 'hide') return;
  HS.mine = i; HS.phase = 'hiding'; HS.checks = 0;
  HS.msg = `Shh! You're hiding behind the ${HS_SPOTS[i][1].toLowerCase()}. 🤫 "Ready or not, here I come!"`;
  HS.order = grShuffle([...HS_SPOTS.keys()]).slice(0, 4);
  hsHideDraw(); grLater(hsSeekerLook, 1600);
}
function hsSeekerLook() {
  const i = HS.order[HS.checks++];
  HS.looked.push(i);
  if (i === HS.mine) {
    HS.phase = 'end'; HS.meMood = 'laugh'; HS.seekMood = 'laugh';
    HS.msg = `👀 "Found you, ${PUPS[GR.me].name}!" ${PUPS[HS.seeker].name} found you behind the ${HS_SPOTS[i][1].toLowerCase()}. Good hiding try! You found ${HS.myScore} of 3 when you were seeking.`;
    return hsHideDraw();
  }
  HS.msg = `${PUPS[HS.seeker].name} looks behind the ${HS_SPOTS[i][1].toLowerCase()}… nobody there! 😮`;
  if (HS.checks >= HS.order.length) {
    HS.phase = 'end'; HS.meMood = 'laugh'; HS.seekMood = 'surprised';
    HS.msg = `🏆 ${PUPS[HS.seeker].name} gives up: "I can't find you! Come out!" You win the hiding round! (And you found ${HS.myScore} of 3 when seeking.)`;
    return hsHideDraw();
  }
  hsHideDraw(); grLater(hsSeekerLook, 1500);
}

// ===================== 6. TAG =====================
let TG = null;
function tagStart() {
  grClearTimers(); grTitle('🏃 Tag'); grLog('Tag');
  grBody(`<p class="gr-say">Run around the park! Whoever is <b>"It"</b> 🔴 chases everyone else. If It touches you, now <b>you</b> are It!</p>
    <p class="gr-say">Move with the <b>arrow keys</b> (or W A S D), or <b>hold your finger / mouse</b> where you want to run.<br>No tag-backs: after a tag, the new It has to wait a moment. Try to be It for the shortest time! ⏱️</p>
    <div class="gr-center"><button class="btn primary big" onclick="tagGo()">Start! ▶</button></div>`);
}
function tagGo() {
  grClearTimers();
  const ids = [GR.me, ...grOthers()];
  const starts = [[50, 80], [15, 20], [85, 20], [50, 30]];
  TG = { W: 100, H: 62, t: 60, p: ids.map((id, i) => ({ id, x: starts[i][0], y: starts[i][1] * 0.62, vx: 0, vy: 0, itTime: 0 })),
    it: 1 + Math.floor(Math.random() * 3), freeze: 1.5, keys: {}, ptr: null, last: performance.now(), msg: '', over: false };
  TG.msg = `${PUPS[TG.p[TG.it].id].name} is It! Run! 🏃`;
  grBody(`<div class="gr-stats"><span>⏱️ <b id="tg-t">60</b> s</span><span>You were It: <b id="tg-me">0</b> s</span></div>
    <div class="tg-park" id="tg-park">${TG.p.map((p, i) => `<div class="tg-pup" id="tg-${i}">${pupSVG(p.id, { size: 46, pose: 'jump' })}<small>${i === 0 ? 'You' : PUPS[p.id].name}</small></div>`).join('')}
      <span class="tg-deco" style="left:6%;top:8%">🌳</span><span class="tg-deco" style="left:88%;top:62%">🌳</span><span class="tg-deco" style="left:42%;top:4%">🌷</span><span class="tg-deco" style="left:10%;top:80%">🌼</span><span class="tg-deco" style="left:72%;top:10%">🌼</span></div>
    <p class="gr-msg" id="tg-msg">${TG.msg}</p>`);
  const park = $('#tg-park');
  const setPtr = e => { const r = park.getBoundingClientRect(); TG.ptr = { x: (e.clientX - r.left) / r.width * TG.W, y: (e.clientY - r.top) / r.height * TG.H }; };
  park.onpointerdown = e => { e.preventDefault(); park.setPointerCapture(e.pointerId); setPtr(e); };
  park.onpointermove = e => { if (TG.ptr) setPtr(e); };
  park.onpointerup = park.onpointercancel = () => { TG.ptr = null; };
  const K = { ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r' };
  GR.keys = {
    d: e => { if (K[e.code]) { e.preventDefault(); e.stopPropagation(); TG.keys[K[e.code]] = true; } },
    u: e => { if (K[e.code]) { e.preventDefault(); e.stopPropagation(); TG.keys[K[e.code]] = false; } }
  };
  window.addEventListener('keydown', GR.keys.d, true); window.addEventListener('keyup', GR.keys.u, true);
  const loop = now => { if (!TG || TG.over) return; tagStep(Math.min(0.05, (now - TG.last) / 1000)); TG.last = now; GR.raf = requestAnimationFrame(loop); };
  GR.raf = requestAnimationFrame(loop);
}
function tagStep(dt) {
  const T = TG, me = T.p[0], it = T.p[T.it];
  T.t -= dt; T.freeze = Math.max(0, T.freeze - dt);
  it.itTime += dt;
  T.p.forEach((p, i) => {
    let ax = 0, ay = 0;
    const speed = (i === T.it ? 23 : 21) * (i === 0 ? 1.05 : 1);
    if (i === T.it && T.freeze > 0) { p.vx = p.vy = 0; return; }
    if (i === 0) {
      if (T.keys.l) ax--; if (T.keys.r) ax++; if (T.keys.u) ay--; if (T.keys.d) ay++;
      if (T.ptr && !ax && !ay) { ax = T.ptr.x - p.x; ay = T.ptr.y - p.y; if (Math.hypot(ax, ay) < 1.5) ax = ay = 0; }
    } else if (i === T.it) {   // chase the closest pup (not the one who just tagged)
      let best = null, bd = 1e9;
      T.p.forEach((q, j) => { if (j === i || j === T.lastIt) return; const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd) { bd = d; best = q; } });
      if (best) { ax = best.x - p.x; ay = best.y - p.y; }
    } else {                   // run away from It, and stay off the edges
      const d = Math.hypot(p.x - it.x, p.y - it.y);
      if (d < 35) { ax = (p.x - it.x) / d; ay = (p.y - it.y) / d; }
      else { p.wx = p.wx ?? Math.random() * 2 - 1; p.wy = p.wy ?? Math.random() * 2 - 1; if (Math.random() < 0.02) { p.wx = Math.random() * 2 - 1; p.wy = Math.random() * 2 - 1; } ax = p.wx * 0.4; ay = p.wy * 0.4; }
      const m = 10; if (p.x < m) ax += 1.2; if (p.x > T.W - m) ax -= 1.2; if (p.y < m) ay += 1.2; if (p.y > T.H - m) ay -= 1.2;
      ax += (Math.random() - 0.5) * 0.3;
    }
    const L = Math.hypot(ax, ay);
    if (L > 0) { ax /= L; ay /= L; }
    p.vx += (ax * speed - p.vx) * Math.min(1, dt * 6); p.vy += (ay * speed - p.vy) * Math.min(1, dt * 6);
    p.x = Math.max(3, Math.min(T.W - 3, p.x + p.vx * dt)); p.y = Math.max(4, Math.min(T.H - 3, p.y + p.vy * dt));
  });
  if (T.freeze === 0) T.p.forEach((q, j) => {
    if (j === T.it || j === T.lastIt && T.noBack > 0) return;
    if (Math.hypot(q.x - it.x, q.y - it.y) < 5.5) {
      T.lastIt = T.it; T.it = j; T.freeze = 1.5; T.noBack = 1;
      const a = T.lastIt === 0 ? 'You' : PUPS[it.id].name, b = j === 0 ? 'you' : PUPS[q.id].name;
      T.msg = `🔴 ${a} tagged ${b}! ${j === 0 ? 'Now YOU are It! Count to 3, then chase!' : `${PUPS[q.id].name} is It!`}`;
      const m = $('#tg-msg'); if (m) m.textContent = T.msg;
    }
  });
  if (T.it !== T.lastIt) T.noBack = Math.max(0, (T.noBack || 0) - dt * 0.4);
  T.p.forEach((p, i) => {
    const el = document.getElementById('tg-' + i); if (!el) return;
    el.style.left = (p.x / T.W * 100) + '%'; el.style.top = (p.y / T.H * 100) + '%';
    el.classList.toggle('it', i === T.it); el.classList.toggle('wait', i === T.it && T.freeze > 0);
  });
  const tt = $('#tg-t'), tm = $('#tg-me');
  if (tt) tt.textContent = Math.max(0, Math.ceil(T.t)); if (tm) tm.textContent = Math.round(me.itTime);
  if (T.t <= 0) tagEnd();
}
function tagEnd() {
  TG.over = true; grClearTimers(); grStopKeys();
  const rank = TG.p.slice().sort((a, b) => a.itTime - b.itTime);
  const place = rank.indexOf(TG.p[0]) + 1;
  grBody(`<div class="gr-end">${pupSVG(GR.me, { mood: place === 1 ? 'laugh' : 'happy', pose: place === 1 ? 'up' : 'wave' })}
    <h2>${place === 1 ? '🏆 You were It the least! You win!' : 'Time\'s up! Good running!'}</h2>
    <p>How long everyone was It:</p>
    <ol class="tg-rank">${rank.map(p => `<li>${p === TG.p[0] ? '<b>You</b>' : PUPS[p.id].name}: ${Math.round(p.itTime)} seconds</li>`).join('')}</ol>
    <p>Everyone is out of breath! Water break! 💧</p>
    <button class="btn primary big" onclick="tagGo()">Play again</button> <button class="btn big" onclick="gamesMenu()">Other games</button></div>`);
}

// ---------- styles ----------
(function () {
  const css = `
#gr { position: fixed; inset: 0; z-index: 45; background: linear-gradient(#bfe3ff, #e9f7e4); color: #1d2b3a; display: none; flex-direction: column; overflow: hidden; }
#gr.open { display: flex; }
.gr-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; background: #ffffffcc; box-shadow: 0 2px 8px #0002; }
.gr-top b { font-size: 1.15rem; text-align: center; }
#gr-body { flex: 1; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; align-items: center; gap: 10px; }
#gr .btn.big { font-size: 1.1rem; padding: 10px 20px; }
.gr-say { max-width: 620px; text-align: center; font-size: 1.05rem; margin: 4px; }
.gr-pick, .gr-games { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
.gr-card, .gr-game { background: #fff; border: 3px solid #fff; border-radius: 18px; padding: 10px; display: flex; flex-direction: column; align-items: center; cursor: pointer; box-shadow: 0 3px 10px #0002; color: #1d2b3a; font: inherit; }
.gr-card:hover, .gr-game:hover { border-color: #2f80ed; transform: translateY(-2px); }
.gr-game { width: 200px; min-height: 140px; gap: 4px; }
.gr-game span { font-size: 2.4rem; }
.gr-game small, .gr-card small { color: #64748b; text-align: center; }
.gr-me { display: flex; align-items: center; gap: 12px; background: #fff8; border-radius: 16px; padding: 6px 14px; }
.gr-stats { display: flex; gap: 18px; flex-wrap: wrap; justify-content: center; background: #fff; border-radius: 12px; padding: 6px 14px; }
.gr-stage { display: flex; flex-direction: column; align-items: center; }
.gr-leader, .gr-pal { display: flex; flex-direction: column; align-items: center; position: relative; }
.gr-row { display: flex; gap: 20px; align-items: flex-end; }
.gr-you small { font-weight: bold; color: #2f80ed; }
.gr-bubble { background: #fff; border-radius: 16px; padding: 8px 14px; font-weight: bold; font-size: 1.15rem; box-shadow: 0 2px 8px #0002; position: relative; margin-bottom: 6px; text-align: center; }
.gr-bubble::after { content: ''; position: absolute; bottom: -8px; left: 50%; margin-left: -8px; border: 8px solid transparent; border-top-color: #fff; border-bottom: 0; }
.gr-bubble.small { font-size: 1.4rem; padding: 2px 8px; position: absolute; top: -34px; }
.gr-timer { width: min(500px, 90%); height: 14px; background: #fff; border-radius: 8px; overflow: hidden; position: relative; }
#sim-bar { height: 100%; background: #22c55e; }
.gr-msg { font-size: 1.1rem; font-weight: bold; text-align: center; min-height: 1.4em; margin: 2px; }
.gr-acts { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; max-width: 620px; width: 100%; }
.gr-act { background: #fff; border: 2px solid #dbe4ee; border-radius: 14px; padding: 8px 4px; font: inherit; cursor: pointer; display: flex; flex-direction: column; align-items: center; color: #1d2b3a; }
.gr-act span { font-size: 1.7rem; }
.gr-act:disabled { opacity: .5; }
.gr-center { text-align: center; }
.gr-end { text-align: center; background: #fff; border-radius: 20px; padding: 16px 24px; max-width: 560px; }
.pup.jump { animation: grJump .5s ease-in-out infinite alternate; }
.pup.spin { animation: grSpin 1s linear infinite; }
.hs-found { display: flex; gap: 16px; justify-content: center; }
.hs-yard { position: relative; width: min(680px, 100%); height: 380px; background: linear-gradient(#bae6fd 0 18%, #86efac 18%); border-radius: 18px; box-shadow: 0 3px 10px #0002; overflow: hidden; }
.hs-spot { position: absolute; background: none; border: none; cursor: pointer; display: flex; flex-direction: column; align-items: center; font: inherit; color: #14532d; padding: 0; }
.hs-spot span { font-size: 3rem; line-height: 1.1; filter: drop-shadow(0 3px 2px #0003); }
.hs-spot small { background: #fffc; border-radius: 8px; padding: 0 6px; font-size: .75rem; }
.hs-spot.looked span { opacity: .55; }
.hs-spot:hover span { transform: scale(1.1); }
.hs-spot.wiggle span { animation: grWig .12s linear 7 alternate; }
.hs-peek { position: absolute; left: 60%; top: -6px; }
.tg-park { position: relative; width: min(720px, 100%); aspect-ratio: 100 / 62; background: repeating-linear-gradient(90deg, #86efac 0 40px, #7ddf9c 40px 80px); border: 6px solid #a16207; border-radius: 18px; touch-action: none; overflow: hidden; cursor: crosshair; user-select: none; }
.tg-pup { position: absolute; transform: translate(-50%, -70%); display: flex; flex-direction: column; align-items: center; pointer-events: none; z-index: 2; }
.tg-pup small { background: #fffd; border-radius: 6px; padding: 0 5px; font-weight: bold; font-size: .75rem; }
.tg-pup.it small { background: #ef4444; color: #fff; }
.tg-pup.it small::after { content: ' (It!)'; }
.tg-pup.it svg { filter: drop-shadow(0 0 6px #ef4444); }
.tg-pup.wait { opacity: .7; }
.tg-deco { position: absolute; font-size: 2.2rem; pointer-events: none; }
.tg-rank { text-align: left; display: inline-block; }
@keyframes grJump { to { transform: translateY(-12px); } }
@keyframes grSpin { 0% { transform: scaleX(1); } 50% { transform: scaleX(-1); } 100% { transform: scaleX(1); } }
.tr-wrap { display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; align-items: flex-start; }
.tr-board { display: grid; grid-template-columns: repeat(7, 62px); grid-template-rows: repeat(6, 62px); gap: 4px; background: #fff7; padding: 8px; border-radius: 16px; }
.tr-sq { border-radius: 12px; position: relative; display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: center; border: 2px solid #fff; box-shadow: inset 0 -3px #0002; }
.tr-lbl { position: absolute; top: 2px; left: 0; right: 0; text-align: center; font-size: .8rem; font-weight: bold; }
.tr-sq .tr-lbl { font-size: 1.3rem; }
.tr-sq .tr-lbl.word { font-size: .75rem; }
.tr-tok svg { display: block; }
.tr-side { background: #fff; border-radius: 16px; padding: 12px; width: 230px; display: flex; flex-direction: column; gap: 8px; align-items: center; }
.tr-pl { display: flex; align-items: center; gap: 6px; width: 100%; padding: 2px 8px; border-radius: 10px; }
.tr-pl.on { background: #fde68a; }
.tr-card { width: 90px; height: 120px; border-radius: 12px; background: #fff; border: 3px solid #f472b6; display: flex; flex-direction: column; gap: 8px; align-items: center; justify-content: center; box-shadow: 0 3px 8px #0003; }
.tr-card.back { background: repeating-linear-gradient(45deg, #fbcfe8, #fbcfe8 8px, #fff 8px, #fff 16px); font-size: 2rem; }
.tr-dot { width: 46px; height: 32px; border-radius: 8px; display: block; }
.tr-pic { font-size: 3rem; }
.tr-help { color: #64748b; text-align: center; }
@media (max-width: 560px) { .tr-board { grid-template-columns: repeat(7, 44px); grid-template-rows: repeat(6, 44px); } .gr-acts { grid-template-columns: repeat(2, 1fr); } }
.pc-scene { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; justify-content: center; }
.pc-table { display: grid; grid-template-columns: repeat(4, 60px); gap: 8px; background: #c08457; padding: 14px; border-radius: 50%/30%; box-shadow: inset 0 -6px #0003; padding: 24px 30px; }
.pc-candy { width: 60px; height: 60px; font-size: 2.2rem; border-radius: 50%; border: none; background: #fff; cursor: pointer; position: relative; box-shadow: 0 3px 6px #0003; }
.pc-candy.eaten { background: #fff5; box-shadow: none; }
.pc-candy.bad { background: #bbf7d0; }
.pc-candy i { position: absolute; top: -6px; right: -6px; font-size: 1rem; font-style: normal; }
.tm-meter { height: 20px; }
.tm-meter .tm-pend, .tm-meter .tm-g { position: absolute; left: 0; top: 0; bottom: 0; }
.tm-pend { background: #fecaca; } .tm-g { background: #ef4444; }
.tm-room { position: relative; width: min(680px, 100%); height: 400px; background: linear-gradient(#fef3c7 0 62%, #d6b48a 62%); border-radius: 18px; overflow: hidden; box-shadow: 0 3px 10px #0002; }
.tm-board { position: absolute; top: 14px; left: 10%; width: 80%; height: 130px; background: #1f5135; border: 8px solid #8b5a2b; border-radius: 6px; color: #f8fafc; font-family: 'Comic Sans MS', cursive; padding: 6px 14px; font-size: 1rem; }
.tm-teacher { position: absolute; top: 40px; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; }
.tm-teacher.wiggle svg { animation: grWig .15s linear infinite alternate; }
@keyframes grWig { from { transform: rotate(-4deg); } to { transform: rotate(4deg); } }
.tm-floor { position: absolute; left: 4%; right: 4%; top: 64%; bottom: 4%; pointer-events: none; }
.tm-floor span { position: absolute; font-size: 1.3rem; }
.tm-desks { position: absolute; bottom: 6px; left: 0; right: 0; display: flex; justify-content: space-around; align-items: flex-end; }
.tm-desk { display: flex; flex-direction: column; align-items: center; position: relative; }
.tm-desk .desk { width: 80px; height: 22px; background: #a16207; border-radius: 4px; margin-top: -26px; box-shadow: 0 4px #713f12; }
.tm-desk.me small { font-weight: bold; color: #1d4ed8; margin-top: 6px; }
.tm-btn { user-select: none; -webkit-user-select: none; touch-action: none; font-size: 1.3rem !important; padding: 14px 28px !important; }
.tm-btn.on { background: #f97316 !important; transform: scale(1.05); }
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();

// ---------- a Games button in the quick bar ----------
const _quickBarGames = quickBar;
quickBar = function () { return S ? _quickBarGames() + '<button class="qb" onclick="openGames()"><span>🎲</span>Games</button>' : ''; };
