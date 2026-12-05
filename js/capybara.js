// ===================== CAPYBARA HOT SPRINGS: a board game for you, your friends and robots =====================
// Buy it at the Mall (Toys aisle). Up to 6 players: real people take turns on this screen, robots play by themselves.

const CAPY_COLORS = ['#e74c3c', '#2e86de', '#27ae60', '#8e44ad', '#ff6fb5', '#f1c40f'];
const CAPY_ROBOTS = ['Robo-Bolt', 'Beep', 'Gizmo', 'Sprocket', 'Zippy', 'Chip'];
const CAPY_END = 49;

// what is on each space of the board (0 = Start, 49 = the Big Hot Spring)
const CAPY_SPACES = (() => {
  const s = {};
  [3, 11, 18, 26, 33, 41, 46].forEach(i => s[i] = { t: 'orange' });
  [[5, 12], [15, 22], [28, 35], [38, 44]].forEach(([a, b]) => s[a] = { t: 'river', to: b });
  [[14, 9], [24, 17], [31, 25], [43, 36], [47, 40]].forEach(([a, b]) => s[a] = { t: 'mud', to: b });
  [8, 20, 37].forEach(i => s[i] = { t: 'bird' });
  [13, 30, 45].forEach(i => s[i] = { t: 'nap' });
  [2, 10, 19, 27, 34, 42].forEach(i => s[i] = { t: 'fact' });
  [23, 39].forEach(i => s[i] = { t: 'spring' });
  return s;
})();
const CAPY_ICONS = { orange: '🍊', river: '🌊', mud: '🟫', bird: '🐦', nap: '😴', fact: '💡', spring: '♨️' };

// real capybara facts
const CAPY_FACTS = [
  'Capybaras are the biggest rodents in the whole world!',
  'Capybaras live in South America, near rivers, lakes and swamps.',
  'A capybara can hold its breath underwater for up to 5 minutes.',
  'Capybaras have webbed toes that help them swim.',
  'Capybaras eat grass and water plants. They are herbivores (plant eaters).',
  'Capybaras live together in groups, often 10 to 20 of them.',
  'Birds like to sit on capybaras\' backs and eat the bugs off them.',
  'A capybara\'s front teeth never stop growing. Chewing grass keeps them short.',
  'Capybaras can nap in the water with just their nose, eyes and ears sticking out.',
  'Capybaras "talk" with purrs, whistles, clicks and little barks.',
  'A grown-up capybara can weigh about as much as a grown-up person.',
  'In some zoos in Japan, capybaras relax in warm hot-spring baths in winter.',
  'Capybaras are so calm that lots of other animals like to sit next to them.',
  'Capybaras can run fast on land, about as fast as a horse for a short dash!',
];

let CG = null; // the game being played right now
let capySetup = null;

// a drawn capybara with a colored scarf (and an orange on its head if it has some)
function capySVG(color, size = 36, orange = false) {
  return `<svg width="${size}" height="${size * 0.8}" viewBox="0 0 40 32" aria-hidden="true">
    <ellipse cx="17" cy="20" rx="14" ry="9" fill="#a8743f"/>
    <rect x="6" y="25" width="4" height="6" rx="2" fill="#8a5a2e"/><rect x="22" y="25" width="4" height="6" rx="2" fill="#8a5a2e"/>
    <rect x="24" y="8" width="14" height="13" rx="6" fill="#9a6837"/>
    <rect x="33" y="11" width="6" height="9" rx="3" fill="#7d5229"/>
    <circle cx="27" cy="8" r="2.4" fill="#7d5229"/>
    <circle cx="31" cy="12.5" r="1.4" fill="#222"/>
    <ellipse cx="37.2" cy="13.5" rx="1" ry="0.7" fill="#222"/>
    <path d="M22 11 Q24 22 30 20 L31 25 Q20 27 19 13 Z" fill="${color}" stroke="#fff" stroke-width=".8"/>
    ${orange ? '<circle cx="30" cy="5" r="3.4" fill="#ff9f1a"/><rect x="29.5" y="0.8" width="1.4" height="1.8" fill="#3a7d2c"/>' : ''}
  </svg>`;
}

function capyGame() {
  ensureToyState();
  if (!hasToy('capyboard')) return nope('♨️ You need the Capybara Hot Springs board game! Buy it at the 🛍️ Mall (Toys aisle).');
  if (S.needs.energy < 8) return nope('You\'re too tired to play. Take a nap first!');
  if (!capySetup) {
    const fr = S.friends || [];
    capySetup = [
      { type: 'person', name: S.name || 'Me' },
      { type: 'robot', name: CAPY_ROBOTS[0] },
      ...[1, 2, 3, 4].map(i => ({ type: 'off', name: fr[i - 1] ? fr[i - 1].name : `Friend ${i}` })),
    ];
  }
  capySetup[0].name = capySetup[0].name || S.name || 'Me';
  capyOpen();
  capyRenderSetup();
}

function capyOpen() {
  let ov = document.getElementById('capy');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'capy';
    document.body.appendChild(ov);
  }
  ov.className = 'capy-ov open';
}

function capyRenderSetup() {
  const ov = document.getElementById('capy');
  const n = capySetup.filter(s => s.type !== 'off').length;
  ov.innerHTML = `<div class="capy-box">
    <div class="capy-head"><h2>♨️ Capybara Hot Springs</h2><button class="btn ghost" onclick="capyClose()">✖ Close</button></div>
    <p class="muted">Race your capybara along the river to the Big Hot Spring! Pick who is playing. 🙂 People take turns on this screen. 🤖 Robots play by themselves.</p>
    <div class="capy-slots">${capySetup.map((s, i) => `
      <div class="capy-slot ${s.type}">
        ${capySVG(CAPY_COLORS[i], 44)}
        ${s.type === 'person' ? `<input maxlength="14" value="${esc(s.name)}" oninput="capySetup[${i}].name=this.value" aria-label="Player ${i + 1} name">`
          : s.type === 'robot' ? `<b>🤖 ${esc(CAPY_ROBOTS[i])}</b>` : `<b class="muted">Empty seat</b>`}
        <div class="capy-pick">
          <button class="${s.type === 'person' ? 'on' : ''}" onclick="capySeat(${i},'person')">🙂 Person</button>
          <button class="${s.type === 'robot' ? 'on' : ''}" onclick="capySeat(${i},'robot')">🤖 Robot</button>
          ${i ? `<button class="${s.type === 'off' ? 'on' : ''}" onclick="capySeat(${i},'off')">✖ Off</button>` : ''}
        </div>
      </div>`).join('')}
    </div>
    <details class="capy-rules"><summary>📖 How to play</summary>
      <ul>
        <li>🎲 Roll the die and hop your capybara that many spaces.</li>
        <li>🍊 Orange: pick up an orange. Use 2 oranges for a <b>Super Roll</b> (2 dice!).</li>
        <li>🌊 River: swim ahead with the current!</li>
        <li>🟫 Mud: oops, you slide back down the muddy bank.</li>
        <li>♨️ Little hot spring: warm and happy, hop 2 more.</li>
        <li>🐦 Bird friend: a bird rides on your back. Roll again!</li>
        <li>😴 Nap spot: capybaras love naps. Skip your next turn.</li>
        <li>💡 Fact: learn a real capybara fact and get an orange.</li>
        <li>🏆 The first capybara to reach the Big Hot Spring wins!</li>
      </ul>
    </details>
    <div class="capy-foot"><span class="muted">${n} player${n === 1 ? '' : 's'}${n < 2 ? ' · you need at least 2' : ''}</span>
      <button class="btn primary" ${n < 2 ? 'disabled' : ''} onclick="capyStart()">▶ Start the game!</button></div>
  </div>`;
}
function capySeat(i, type) {
  capySetup[i].type = type;
  if (type === 'person' && !capySetup[i].name) capySetup[i].name = `Friend ${i}`;
  capyRenderSetup();
}

function capyStart() {
  capyApply();
  const players = capySetup.map((s, i) => s.type === 'off' ? null : {
    name: s.type === 'robot' ? CAPY_ROBOTS[i] : (s.name.trim() || `Player ${i + 1}`),
    robot: s.type === 'robot', color: CAPY_COLORS[i], pos: 0, oranges: 0, skip: false, you: i === 0,
  }).filter(Boolean);
  if (players.length < 2) return;
  CG = { id: Date.now(), players, turn: 0, busy: false, over: false, dice: [1], turns: 0, msg: `Everyone is at the Start. ${players[0].name} goes first!`, fact: '', applied: false, facts: CAPY_FACTS.slice().sort(() => Math.random() - 0.5) };
  capyRender();
  capyBeginTurn();
}

function capyCell(i) { // where space i is on the 10 x 5 board (it zig-zags like a river)
  const row = Math.floor(i / 10), col = row % 2 ? 9 - (i % 10) : i % 10;
  return [row + 1, col + 1];
}

function capyRender() {
  const ov = document.getElementById('capy');
  if (!ov || !CG) return;
  const p = CG.players[CG.turn];
  const cells = [];
  for (let i = 0; i <= CAPY_END; i++) {
    const sp = CAPY_SPACES[i], [r, c] = capyCell(i);
    const here = CG.players.filter(q => q.pos === i);
    const sz = here.length > 3 ? 20 : here.length > 1 ? 24 : 30;
    const label = i === 0 ? '🏁' : i === CAPY_END ? '♨️' : sp ? CAPY_ICONS[sp.t] : '';
    const arrow = sp && sp.to !== undefined ? `<small class="capy-to">→${sp.to}</small>` : '';
    cells.push(`<div class="capy-cell ${i === 0 ? 'start' : i === CAPY_END ? 'end' : sp ? sp.t : ''}" style="grid-row:${r};grid-column:${c}">
      <span class="capy-num">${i === 0 ? 'Start' : i === CAPY_END ? 'Finish' : i}</span><span class="capy-ic">${label}</span>${arrow}
      <div class="capy-tokens">${here.map(q => capySVG(q.color, sz, q.oranges > 0)).join('')}</div></div>`);
  }
  const canSuper = p && !p.robot && p.oranges >= 2;
  const myTurn = !CG.over && !CG.busy && p && !p.robot;
  ov.innerHTML = `<div class="capy-box wide">
    <div class="capy-head"><h2>♨️ Capybara Hot Springs</h2><button class="btn ghost" onclick="capyClose()">${CG.over ? '✔ Done' : '✖ Stop playing'}</button></div>
    <div class="capy-board">${cells.join('')}</div>
    <div class="capy-side">
      <div class="capy-players">${CG.players.map((q, i) => `<div class="capy-pl ${i === CG.turn && !CG.over ? 'now' : ''}" style="border-color:${q.color}">
        ${capySVG(q.color, 30, q.oranges > 0)}<b>${q.robot ? '🤖 ' : ''}${esc(q.name)}</b><small>Space ${q.pos} · 🍊 ${q.oranges}${q.skip ? ' · 😴' : ''}</small></div>`).join('')}</div>
      <div class="capy-msg"><span class="capy-dice">${CG.dice.map(d => '⚀⚁⚂⚃⚄⚅'[d - 1]).join(' ')}</span><span>${CG.msg}</span></div>
      ${CG.fact ? `<div class="capy-fact">💡 <b>Capybara fact:</b> ${CG.fact}</div>` : ''}
      ${CG.over ? capyWinnerHTML() : myTurn ? `<div class="capy-roll">
        <button class="btn primary big" onclick="capyRoll(false)">🎲 Roll, ${esc(p.name)}!</button>
        ${canSuper ? `<button class="btn" onclick="capyRoll(true)">🍊🍊 Super Roll (2 dice)</button>` : ''}</div>`
        : `<div class="capy-roll muted">${p && p.robot ? `🤖 ${esc(p.name)} is thinking... beep boop` : '...'}</div>`}
    </div>
  </div>`;
}

function capyWinnerHTML() {
  const order = CG.players.slice().sort((a, b) => b.pos - a.pos || b.oranges - a.oranges);
  return `<div class="capy-win"><h3>🏆 ${esc(order[0].name)} reached the Big Hot Spring first!</h3>
    <ol>${order.map(q => `<li>${q.robot ? '🤖 ' : ''}${esc(q.name)} <small class="muted">(space ${q.pos}, 🍊 ${q.oranges})</small></li>`).join('')}</ol>
    <p>Good game, everyone! 🤝</p>
    <button class="btn primary" onclick="capyStart()">🔁 Play again</button> <button class="btn" onclick="capyApply();capyRenderSetup()">👥 Change players</button></div>`;
}

const capyWait = (ms, fn) => { const id = CG && CG.id; setTimeout(() => { if (CG && CG.id === id) fn(); }, ms); };

function capyBeginTurn() {
  const p = CG.players[CG.turn];
  CG.busy = false;
  if (p.skip) {
    p.skip = false; CG.busy = true;
    CG.msg = `😴 ${esc(p.name)} is still napping... zzz. They wake up for next time!`;
    capyRender();
    return capyWait(1400, capyNext);
  }
  capyRender();
  if (p.robot) {
    CG.busy = true; capyRender();
    capyWait(1000, () => {
      const lead = Math.max(...CG.players.map(q => q.pos));
      capyRoll(p.oranges >= 2 && (p.pos < lead || Math.random() < 0.4), true);
    });
  }
}

function capyRoll(superRoll, robot) {
  if (!CG || CG.over || (CG.busy && !robot)) return;
  const p = CG.players[CG.turn];
  if (superRoll && p.oranges < 2) superRoll = false;
  if (superRoll) p.oranges -= 2;
  CG.busy = true; CG.turns++; CG.fact = '';
  const nd = superRoll ? 2 : 1;
  let frame = 0;
  const spin = () => {
    CG.dice = Array.from({ length: nd }, () => 1 + Math.floor(Math.random() * 6));
    capyRender();
    if (++frame < 7) return capyWait(80, spin);
    const total = CG.dice.reduce((a, b) => a + b, 0);
    CG.msg = `${p.robot ? '🤖 ' : ''}${esc(p.name)} rolled <b>${total}</b>${superRoll ? ' with a 🍊 Super Roll' : ''}!`;
    capyHop(p, total, () => capyLand(p));
  };
  spin();
}

function capyHop(p, steps, then) { // move one space at a time so you can watch it
  if (steps <= 0 || p.pos >= CAPY_END) return then();
  p.pos += steps > 0 ? 1 : -1;
  capyRender();
  capyWait(170, () => capyHop(p, steps - 1, then));
}
function capyJump(p, to, then) {
  capyWait(650, () => { p.pos = to; capyRender(); capyWait(500, then); });
}

function capyLand(p) {
  const name = esc(p.name);
  if (p.pos >= CAPY_END) return capyWinGame(p);
  const sp = CAPY_SPACES[p.pos];
  const end = () => capyWait(p.robot ? 900 : 700, capyNext);
  if (!sp) { capyRender(); return end(); }
  if (sp.t === 'orange') { p.oranges++; CG.msg += ` 🍊 ${name} found a yummy orange!`; capyRender(); return end(); }
  if (sp.t === 'fact') { p.oranges++; CG.fact = CG.facts[CG.turns % CG.facts.length]; CG.msg += ` 💡 ${name} learned a capybara fact and got an orange!`; capyRender(); return capyWait(1200, capyNext); }
  if (sp.t === 'river') { CG.msg += ` 🌊 Splash! ${name} swims with the river current to space ${sp.to}!`; capyRender(); return capyJump(p, sp.to, end); }
  if (sp.t === 'mud') { CG.msg += ` 🟫 Oh no, a muddy bank! ${name} slides back to space ${sp.to}.`; capyRender(); return capyJump(p, sp.to, end); }
  if (sp.t === 'spring') { CG.msg += ` ♨️ A little hot spring! ${name} feels warm and hops 2 more.`; capyRender(); return capyWait(500, () => capyHop(p, 2, () => p.pos >= CAPY_END ? capyWinGame(p) : end())); }
  if (sp.t === 'nap') { p.skip = true; CG.msg += ` 😴 A sunny nap spot! ${name} will skip the next turn.`; capyRender(); return end(); }
  if (sp.t === 'bird') {
    CG.msg += ` 🐦 A bird friend hopped on ${name}'s back. Roll again!`;
    capyRender();
    return capyWait(900, capyBeginTurn);
  }
}

function capyNext() {
  if (!CG || CG.over) return;
  CG.turn = (CG.turn + 1) % CG.players.length;
  const p = CG.players[CG.turn];
  if (!p.skip) CG.msg += `<br>Now it's ${p.robot ? '🤖 ' : ''}${esc(p.name)}'s turn.`;
  capyBeginTurn();
}

function capyWinGame(p) {
  p.pos = CAPY_END; CG.over = true; CG.busy = false; CG.winner = p;
  CG.msg = `🎉 ${p.robot ? '🤖 ' : ''}${esc(p.name)} made it to the Big Hot Spring! Ahhh, so warm. ♨️`;
  if (p.robot) CG.msg += ` "Beep boop! Good game, everyone!"`;
  capyRender();
}

// what playing does in your life: time goes by, it's fun, and you practice counting
function capyApply() {
  if (!CG || CG.applied) return;
  CG.applied = true;
  if (CG.turns < 2) return;
  ensureToyState();
  const t = TOYS.capyboard, people = CG.players.filter(q => !q.robot).length;
  pass(CG.over ? t.hours : 0.5, 'relax');
  const f = toyFun('capyboard', t.fun); fun2(f);
  addSkill('math', 0.6);
  if (people > 1) addSkill('comm', 1);
  const me = CG.players.find(q => q.you);
  let msg;
  if (!CG.over) msg = '♨️ You played some Capybara Hot Springs, then put the game away.';
  else if (CG.winner === me) { S.toys.capyWins = (S.toys.capyWins || 0) + 1; msg = `♨️ You played Capybara Hot Springs and YOUR capybara won! 🏆 (${S.toys.capyWins} win${S.toys.capyWins > 1 ? 's' : ''} so far)`; }
  else msg = `♨️ You played Capybara Hot Springs. ${esc(CG.winner.name)} won this time. Good game!`;
  log(msg, 'good');
  done();
}

function capyClose() {
  capyApply();
  CG = null;
  const ov = document.getElementById('capy');
  if (ov) ov.remove();
}
