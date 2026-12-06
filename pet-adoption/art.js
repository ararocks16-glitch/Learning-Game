// Animal drawings, copied from The Big Game of Life (js/pets.js, js/room.js, js/map.js).
function rgb(hex) { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function tone(hex, amt, a = 1) {
  const [r, g, b] = rgb(hex);
  const f = v => Math.max(0, Math.min(255, Math.round(amt >= 0 ? v + (255 - v) * amt : v * (1 + amt))));
  return `rgba(${f(r)},${f(g)},${f(b)},${a})`;
}
function rrect(c, x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }
function metal(c, x, y, w, h, r = 4, base = '#d9dee2') {
  const g = c.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, tone(base, -0.12)); g.addColorStop(0.18, tone(base, 0.5)); g.addColorStop(0.32, base);
  g.addColorStop(0.7, tone(base, -0.06)); g.addColorStop(0.88, tone(base, 0.25)); g.addColorStop(1, tone(base, -0.2));
  c.fillStyle = g; rrect(c, x, y, w, h, r); c.fill();
  c.strokeStyle = 'rgba(60,70,80,.35)'; c.lineWidth = 1; rrect(c, x + 0.5, y + 0.5, w - 1, h - 1, r); c.stroke();
}
function knob(c, x, y, r, col) {
  c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.arc(x + r * 0.35, y + r * 0.4, r, 0, Math.PI * 2); c.fill();
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
  g.addColorStop(0, tone(col, 0.6)); g.addColorStop(0.5, col); g.addColorStop(1, tone(col, -0.4));
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
function glass(c, x, y, w, h, tint = 'rgba(190,225,245,.35)') {
  c.fillStyle = tint; c.fillRect(x, y, w, h);
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = 'rgba(255,255,255,.35)';
  c.beginPath(); c.moveTo(x + w * 0.15, y); c.lineTo(x + w * 0.35, y); c.lineTo(x + w * 0.05, y + h); c.lineTo(x - w * 0.15, y + h); c.fill();
  c.fillStyle = 'rgba(255,255,255,.18)';
  c.beginPath(); c.moveTo(x + w * 0.45, y); c.lineTo(x + w * 0.52, y); c.lineTo(x + w * 0.22, y + h); c.lineTo(x + w * 0.15, y + h); c.fill();
  c.restore();
}
function tri(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(...pts[0]); pts.slice(1).forEach(p => c.lineTo(...p)); c.closePath(); c.fill(); }
function txt(c, s, x, y, col, size = 10, weight = 700, align = 'center') {
  c.fillStyle = col; c.font = `${weight} ${size}px system-ui, sans-serif`; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
const PET_TYPES = {
  // ---- dogs (walk them every day!) ----
  dog:       { base: 'dog', name: 'Mixed-Breed Dog',    icon: '🐶', price: 250, adopt: 60, eats: 1, walks: true, colors: ['#c8913c', '#3b2a1e', '#f2e6d0', '#8a5a2b'], ears: 'floppy', about: 'Every mixed-breed dog is one of a kind. Lots of shelter dogs need homes!' },
  golden:    { base: 'dog', name: 'Golden Retriever',   icon: '🐕', price: 900, eats: 1.2, walks: true, colors: ['#d9a14a'], ears: 'floppy', fluffy: true, about: 'Friendly and gentle. Golden Retrievers love to swim and fetch.' },
  lab:       { base: 'dog', name: 'Labrador Retriever', icon: '🐕', price: 800, eats: 1.2, walks: true, colors: ['#e8c88a', '#2a2420', '#6b4226'], ears: 'floppy', about: 'One of the most popular dogs in the world. Great family dogs!' },
  shepherd:  { base: 'dog', name: 'German Shepherd',    icon: '🐕‍🦺', price: 1000, eats: 1.3, walks: true, colors: ['#b8742e'], pattern: 'saddle', ears: 'pointy', about: 'Smart and brave. Many work as police and rescue dogs.' },
  poodle:    { base: 'dog', name: 'Poodle',             icon: '🐩', price: 1100, eats: 0.8, walks: true, size: 'small', colors: ['#f7f3ea', '#2b2b2b', '#c9a27a'], ears: 'floppy', curly: true, about: 'Very smart, with curly fur that doesn\'t shed much.' },
  bulldog:   { base: 'dog', name: 'Bulldog',            icon: '🐶', price: 1500, eats: 1, walks: true, colors: ['#e9dcc8', '#c99a6a'], ears: 'small', stocky: true, pattern: 'patches', about: 'Calm and wrinkly. Bulldogs love naps more than running.' },
  beagle:    { base: 'dog', name: 'Beagle',             icon: '🐶', price: 700, eats: 0.9, walks: true, colors: ['#f4f0e6'], pattern: 'tricolor', ears: 'floppy', about: 'Has an amazing nose! Beagles sniff out everything.' },
  dachshund: { base: 'dog', name: 'Dachshund',          icon: '🌭', price: 750, eats: 0.6, walks: true, size: 'small', colors: ['#8a4a20', '#2b1d14'], ears: 'floppy', long: true, about: 'Long body, short legs. They were bred to chase badgers!' },
  husky:     { base: 'dog', name: 'Siberian Husky',     icon: '🐺', price: 1000, eats: 1.3, walks: true, energetic: true, colors: ['#7d8791'], pattern: 'mask', ears: 'pointy', curlTail: true, about: 'Built for snow! Huskies have tons of energy and need LONG walks.' },
  chihuahua: { base: 'dog', name: 'Chihuahua',          icon: '🐕', price: 600, eats: 0.4, walks: true, size: 'small', tiny: true, colors: ['#d9b07a', '#f2e6d0', '#3b2a1e'], ears: 'big', about: 'The smallest dog breed in the world, with a big personality!' },
  corgi:     { base: 'dog', name: 'Corgi',              icon: '🐕', price: 1200, eats: 0.8, walks: true, size: 'small', colors: ['#d9853a'], pattern: 'whitebelly', ears: 'pointy', short: true, about: 'Short legs, fluffy butt! Corgis were herding dogs on farms.' },
  // ---- cats ----
  cat:       { base: 'cat', name: 'Shelter Cat',        icon: '🐱', price: 150, adopt: 50, eats: 1, colors: ['#f2a65a', '#7a7a7a', '#2b2b2b', '#f5f0e6'], about: 'Cuddly and curious. Shelter cats make wonderful pets.' },
  siamese:   { base: 'cat', name: 'Siamese Cat',        icon: '🐈', price: 600, eats: 1, colors: ['#f1e4cc'], points: '#5a3e2b', eyes: '#4fa3e6', about: 'Very talkative! Siamese cats have bright blue eyes.' },
  persian:   { base: 'cat', name: 'Persian Cat',        icon: '🐈', price: 900, eats: 1, colors: ['#f5f5f5', '#b0b0b0'], fluffy: true, about: 'Super fluffy with a flat face. Needs brushing every day.' },
  mainecoon: { base: 'cat', name: 'Maine Coon',         icon: '🐈', price: 1000, eats: 1.3, colors: ['#8a6a4a'], stripes: true, big: true, about: 'One of the biggest house cats. Gentle giants with tufted ears.' },
  ragdoll:   { base: 'cat', name: 'Ragdoll Cat',        icon: '🐈', price: 900, eats: 1, colors: ['#f3ece0'], points: '#8a7a6a', eyes: '#4fa3e6', fluffy: true, about: 'Goes floppy like a rag doll when you pick it up!' },
  // ---- small animals ----
  rabbit:    { base: 'small', name: 'Holland Lop Rabbit', icon: '🐰', price: 90, eats: 1, colors: ['#f5f0e6', '#a07850', '#5a4a3a'], about: 'Floppy ears! Rabbits eat lots of hay and veggies.' },
  guinea:    { base: 'small', name: 'Guinea Pig',       icon: '🐹', price: 55, eats: 1, colors: ['#d9a066', '#f5f0e6', '#6b4a2b'], about: 'Guinea pigs "wheek" loudly when they\'re excited for food.' },
  hamster:   { base: 'small', name: 'Syrian Hamster',   icon: '🐹', price: 40, eats: 0.5, colors: ['#e0b07a', '#f5ebe0'], about: 'Stuffs food in its cheeks! Runs miles on its wheel at night.' },
  chinchilla:{ base: 'small', name: 'Chinchilla',       icon: '🐭', price: 250, eats: 0.6, colors: ['#a8a8a8'], about: 'The softest fur of any land animal. Takes baths in dust!' },
  hedgehog:  { base: 'small', name: 'Hedgehog',         icon: '🦔', price: 200, eats: 0.5, colors: ['#8a6a4a'], about: 'Covered in spines. Rolls into a ball when it\'s scared.' },
  ferret:    { base: 'small', name: 'Ferret',           icon: '🦦', price: 180, eats: 0.8, colors: ['#e6d2b5', '#6b4a2b'], about: 'Playful and wiggly. Ferrets do a happy "weasel war dance"!' },
  // ---- birds ----
  parrot:    { base: 'bird', name: 'Macaw Parrot',      icon: '🦜', price: 1200, eats: 1, colors: ['#e53935', '#1e88e5', '#2e9d58'], loud: true, about: 'Big, colorful and LOUD. Macaws can live 50 years or more!' },
  cockatiel: { base: 'bird', name: 'Cockatiel',         icon: '🐦', price: 150, eats: 0.4, colors: ['#9e9e9e'], crest: true, about: 'Has a yellow crest and orange cheeks. Loves to whistle songs.' },
  canary:    { base: 'bird', name: 'Canary',            icon: '🐤', price: 80, eats: 0.3, colors: ['#ffd23f'], about: 'A tiny yellow bird famous for its beautiful singing.' },
  // ---- reptiles ----
  turtle:    { base: 'reptile', name: 'Red-Eared Slider Turtle', icon: '🐢', price: 65, eats: 0.5, colors: ['#5a8a3a'], water: true, about: 'Swims and suns itself. Turtles can live 30 years!' },
  beardie:   { base: 'reptile', name: 'Bearded Dragon', icon: '🦎', price: 180, eats: 0.6, colors: ['#c9a06a'], about: 'Puffs out its spiky "beard" and waves its arm to say hi.' },
  gecko:     { base: 'reptile', name: 'Leopard Gecko',  icon: '🦎', price: 90, eats: 0.4, colors: ['#f2d06a'], spots: true, about: 'Spotted like a leopard. Geckos lick their own eyeballs to clean them!' },
  cornsnake: { base: 'reptile', name: 'Corn Snake',     icon: '🐍', price: 120, eats: 0.3, colors: ['#e2703a'], snake: true, about: 'A gentle, colorful snake. Only eats about once a week.' },
  // ---- fish & water pets ----
  fish:      { base: 'fish', name: 'Goldfish',          icon: '🐠', price: 25, eats: 0.25, colors: ['#ff8c1a', '#ffd23f', '#e53935'], about: 'Easy to care for. Comes with a fish bowl.' },
  betta:     { base: 'fish', name: 'Betta Fish',        icon: '🐟', price: 20, eats: 0.2, colors: ['#3949ab', '#e53935', '#8e24aa'], fancy: true, about: 'Has long flowing fins. Bettas need their own tank.' },
  axolotl:   { base: 'fish', name: 'Axolotl',           icon: '🦎', price: 100, eats: 0.4, colors: ['#f8b4c8'], axolotl: true, about: 'A smiling salamander that lives underwater. Can regrow its legs!' },
};
function fur(c, x, y, rx, ry, col, ang = 0) {
  const g = c.createRadialGradient(x - rx * 0.3, y - ry * 0.5, 1, x, y, Math.max(rx, ry));
  g.addColorStop(0, tone(col, 0.22)); g.addColorStop(1, tone(col, -0.22));
  c.fillStyle = g; c.beginPath(); c.ellipse(x, y, rx, ry, ang, 0, Math.PI * 2); c.fill();
}
function drawDog(c, x, y, t, col, sad, s = 1) {
  const S2 = (t.tiny ? 0.6 : t.size === 'small' ? 0.82 : 1) * s;
  const bodyL = (t.long ? 40 : t.stocky ? 26 : 28) * S2, bodyH = (t.stocky ? 15 : 12) * S2, leg = (t.long || t.short ? 5 : t.tiny ? 7 : 10) * S2;
  const by = y - leg - bodyH * 0.6;
  c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(x + 4, y + 2, bodyL + 6, 5 * S2, 0, 0, Math.PI * 2); c.fill();
  // tail
  c.strokeStyle = tone(col, -0.1); c.lineWidth = (t.fluffy || t.curlTail ? 7 : 4) * S2; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - bodyL * 0.9, by - 2 * S2);
  if (t.curlTail) c.bezierCurveTo(x - bodyL * 1.3, by - 22 * S2, x - bodyL * 0.6, by - 26 * S2, x - bodyL * 0.6, by - 12 * S2);
  else if (t.short) c.lineTo(x - bodyL * 1.05, by - 4 * S2);
  else c.quadraticCurveTo(x - bodyL * 1.4, by - (sad ? -6 : 18) * S2, x - bodyL * 1.25, by - (sad ? -10 : 24) * S2);
  c.stroke();
  // legs
  const lc = t.pattern === 'tricolor' || t.pattern === 'whitebelly' ? '#f4f0e6' : tone(col, -0.12);
  [[-0.7, 0], [-0.45, 1], [0.45, 0], [0.7, 1]].forEach(([f, back]) => { c.fillStyle = back ? tone(lc, -0.15) : lc; rrect(c, x + bodyL * f - 3 * S2, by, 6 * S2, leg + bodyH * 0.5, 2 * S2); c.fill(); });
  // body
  if (t.curly) { for (let k = 0; k < 9; k++) fur(c, x - bodyL * 0.8 + k * bodyL * 0.2, by - (k % 2) * 3 * S2, 8 * S2, 9 * S2, col); }
  else fur(c, x, by, bodyL, bodyH, col);
  if (t.pattern === 'saddle' || t.pattern === 'tricolor') { c.fillStyle = t.pattern === 'saddle' ? '#2b1d14' : '#3b2a1e'; c.beginPath(); c.ellipse(x - 2 * S2, by - bodyH * 0.45, bodyL * 0.7, bodyH * 0.6, 0, Math.PI, 0); c.fill(); if (t.pattern === 'tricolor') { c.fillStyle = '#b8742e'; c.beginPath(); c.ellipse(x + bodyL * 0.55, by - 2 * S2, 8 * S2, 7 * S2, 0, 0, Math.PI * 2); c.fill(); } }
  if (t.pattern === 'whitebelly' || t.pattern === 'mask') { c.fillStyle = '#f4f0e6'; c.beginPath(); c.ellipse(x + 4 * S2, by + bodyH * 0.45, bodyL * 0.75, bodyH * 0.45, 0, 0, Math.PI); c.fill(); }
  if (t.pattern === 'patches') { c.fillStyle = '#b07a4a'; c.beginPath(); c.ellipse(x - 8 * S2, by - 3 * S2, 9 * S2, 6 * S2, 0.3, 0, Math.PI * 2); c.fill(); }
  // head
  const hx = x + bodyL * 0.95, hy = by - bodyH * (t.tiny ? 1.2 : 0.9), hr = (t.tiny ? 11 : t.stocky ? 12 : 11) * S2 * (t.tiny ? 1.25 : 1);
  if (t.curly) { fur(c, hx, hy - 4 * S2, 10 * S2, 10 * S2, col); fur(c, hx - 2 * S2, hy - 12 * S2, 8 * S2, 7 * S2, col); }
  fur(c, hx, hy, hr, hr * 0.95, col);
  const snoutL = t.stocky ? 5 : t.tiny ? 6 : t.pattern === 'saddle' || t.energetic ? 12 : 10;
  fur(c, hx + hr * 0.75, hy + 3 * S2, snoutL * S2, 6 * S2, t.pattern === 'mask' || t.pattern === 'tricolor' || t.pattern === 'whitebelly' ? '#f4f0e6' : col);
  if (t.pattern === 'mask') { c.fillStyle = '#f4f0e6'; c.beginPath(); c.ellipse(hx + 2 * S2, hy + 2 * S2, hr * 0.7, hr * 0.55, 0, 0, Math.PI * 2); c.fill(); }
  if (t.stocky) { c.strokeStyle = tone(col, -0.35, 0.6); c.lineWidth = 1; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(hx, hy - 5 * S2 + k * 3 * S2, 5 * S2, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } }
  // ears
  const ec = t.pattern === 'tricolor' ? '#8a4a20' : tone(col, t.pattern === 'saddle' ? -0.5 : -0.3);
  c.fillStyle = ec;
  if (t.ears === 'pointy') { tri(c, [[hx - 8 * S2, hy - 6 * S2], [hx - 4 * S2, hy - 22 * S2], [hx + 2 * S2, hy - 8 * S2]], ec); tri(c, [[hx - 1 * S2, hy - 8 * S2], [hx + 4 * S2, hy - 22 * S2], [hx + 8 * S2, hy - 6 * S2]], tone(col, -0.15)); }
  else if (t.ears === 'big') { tri(c, [[hx - 10 * S2, hy - 4 * S2], [hx - 14 * S2, hy - 20 * S2], [hx - 1 * S2, hy - 8 * S2]], ec); tri(c, [[hx + 1 * S2, hy - 8 * S2], [hx + 9 * S2, hy - 22 * S2], [hx + 10 * S2, hy - 4 * S2]], tone(col, -0.15)); c.fillStyle = '#f4b6b6'; tri(c, [[hx + 3 * S2, hy - 9 * S2], [hx + 8 * S2, hy - 18 * S2], [hx + 8 * S2, hy - 6 * S2]], '#f4b6b6'); }
  else if (t.ears === 'small') { c.beginPath(); c.ellipse(hx - 7 * S2, hy - 8 * S2, 4 * S2, 3 * S2, -0.5, 0, Math.PI * 2); c.fill(); }
  else { c.beginPath(); c.ellipse(hx - 6 * S2, hy + 2 * S2, 5 * S2, (t.fluffy ? 12 : 10) * S2, 0.25, 0, Math.PI * 2); c.fill(); }
  // face
  c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(hx + hr * 0.75 + snoutL * S2 * 0.8, hy + 1 * S2, 2.6 * S2, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(hx + 3 * S2, hy - 3 * S2, 1.9 * S2, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(hx + 3.6 * S2, hy - 3.6 * S2, 0.6 * S2, 0, Math.PI * 2); c.fill();
  if (!sad) { c.fillStyle = '#ef8fa0'; c.beginPath(); c.ellipse(hx + hr * 0.7 + snoutL * S2 * 0.4, hy + 8 * S2, 2.6 * S2, 4 * S2, 0, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = '#e53935'; c.fillRect(hx - 8 * S2, hy + hr * 0.7, 12 * S2, 2.6 * S2); knob(c, hx - 2 * S2, hy + hr * 0.7 + 4 * S2, 1.8 * S2, '#d4af37');
}
function drawCat(c, x, y, t, col, sad, s = 1) {
  const S2 = (t.big ? 1.25 : 1) * s, pts = t.points;
  c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x + 2, y + 1, 24 * S2, 5 * S2, 0, 0, Math.PI * 2); c.fill();
  const furCol = col;
  if (t.fluffy) for (let k = 0; k < 7; k++) fur(c, x - 14 * S2 + k * 5 * S2, y - 8 * S2 - (k % 2) * 2, 8 * S2, 9 * S2, furCol);
  else fur(c, x, y - 7 * S2, 20 * S2, 11 * S2, furCol);
  if (t.stripes) { c.strokeStyle = tone(col, -0.45, 0.7); c.lineWidth = 2 * S2; for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(x - 8 * S2 + k * 6 * S2, y - 8 * S2, 9 * S2, Math.PI * 1.2, Math.PI * 1.6); c.stroke(); } }
  c.strokeStyle = pts || tone(col, -0.15); c.lineWidth = (t.fluffy ? 7 : 4) * S2; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 18 * S2, y - 5 * S2); c.quadraticCurveTo(x - 12 * S2, y + 6 * S2, x + 6 * S2, y + 3 * S2); c.stroke();
  const hx = x + 16 * S2, hy = y - 13 * S2;
  fur(c, hx, hy, 9 * S2, 8 * S2, furCol);
  if (pts) { c.fillStyle = pts; c.beginPath(); c.ellipse(hx + 1 * S2, hy + 2 * S2, 5 * S2, 4.5 * S2, 0, 0, Math.PI * 2); c.fill(); }
  const ec = pts || tone(col, -0.1);
  tri(c, [[hx - 7 * S2, hy - 4 * S2], [hx - 5 * S2, hy - 14 * S2], [hx, hy - 7 * S2]], ec); tri(c, [[hx + 1 * S2, hy - 7 * S2], [hx + 7 * S2, hy - 14 * S2], [hx + 8 * S2, hy - 3 * S2]], ec);
  if (t.big) { c.strokeStyle = ec; c.lineWidth = 1; c.beginPath(); c.moveTo(hx - 5 * S2, hy - 14 * S2); c.lineTo(hx - 6 * S2, hy - 18 * S2); c.moveTo(hx + 7 * S2, hy - 14 * S2); c.lineTo(hx + 8 * S2, hy - 18 * S2); c.stroke(); }
  if (sad || t.eyes) { const eye = t.eyes || '#8bc34a'; [[hx - 3 * S2], [hx + 3.5 * S2]].forEach(([ex]) => { c.fillStyle = eye; c.beginPath(); c.ellipse(ex, hy - 1 * S2, 1.8 * S2, 2 * S2, 0, 0, Math.PI * 2); c.fill(); c.fillStyle = '#111'; c.fillRect(ex - 0.4 * S2, hy - 2.6 * S2, 0.8 * S2, 3.2 * S2); }); }
  else { c.strokeStyle = '#222'; c.lineWidth = 1 * S2; c.beginPath(); c.arc(hx - 3 * S2, hy - 1 * S2, 1.8 * S2, 0, Math.PI); c.stroke(); c.beginPath(); c.arc(hx + 3.5 * S2, hy - 1 * S2, 1.8 * S2, 0, Math.PI); c.stroke(); }
  c.fillStyle = '#ef8fa0'; c.beginPath(); c.arc(hx + 0.5 * S2, hy + 2 * S2, 1.2 * S2, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 0.6; [-1, 1].forEach(d => { c.beginPath(); c.moveTo(hx + d * 3 * S2, hy + 3 * S2); c.lineTo(hx + d * 11 * S2, hy + 1 * S2); c.stroke(); });
}
function drawSmall(c, x, y, p, t, inCage) {
  const col = p.color;
  if (inCage) { c.fillStyle = '#e8d9b0'; c.fillRect(x, y + 2, 60, 6); }
  const k = p.kind;
  if (k === 'hedgehog') {
    c.fillStyle = tone(col, -0.2); for (let a = Math.PI; a < Math.PI * 2; a += 0.22) { c.beginPath(); c.moveTo(x + 28 + Math.cos(a) * 9, y - 2 + Math.sin(a) * 6); c.lineTo(x + 28 + Math.cos(a) * 17, y - 2 + Math.sin(a) * 13); c.lineTo(x + 28 + Math.cos(a + 0.12) * 9, y - 2 + Math.sin(a + 0.12) * 6); c.fill(); }
    fur(c, x + 28, y - 3, 13, 8, col); fur(c, x + 40, y - 2, 6, 5, '#e6cfa8'); c.fillStyle = '#111'; c.beginPath(); c.arc(x + 46, y - 2, 1.5, 0, Math.PI * 2); c.arc(x + 41, y - 4, 1.1, 0, Math.PI * 2); c.fill();
  } else if (k === 'ferret') {
    fur(c, x + 26, y - 4, 20, 6, col); fur(c, x + 46, y - 7, 7, 5.5, '#f2e6d6'); c.fillStyle = '#4a3020'; c.beginPath(); c.ellipse(x + 46, y - 8, 5, 2, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = tone(col, -0.3); c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 7, y - 4); c.quadraticCurveTo(x - 2, y - 8, x - 2, y - 14); c.stroke();
    c.fillStyle = '#111'; c.beginPath(); c.arc(x + 48, y - 8, 1.2, 0, Math.PI * 2); c.fill();
  } else {
    const big = k === 'rabbit' ? 13 : k === 'chinchilla' ? 11 : k === 'guinea' ? 12 : 8;
    fur(c, x + 28, y - 5, big, big * 0.75, col);
    if (k === 'rabbit') { c.fillStyle = tone(col, -0.15); c.beginPath(); c.ellipse(x + 34, y - 10, 3.5, 11, 1.2, 0, Math.PI * 2); c.ellipse(x + 30, y - 9, 3.5, 11, 1.4, 0, Math.PI * 2); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 16, y - 6, 4, 0, Math.PI * 2); c.fill(); }
    if (k === 'chinchilla') { fur(c, x + 33, y - 15, 5, 6, col); fur(c, x + 39, y - 15, 5, 6, col); c.strokeStyle = tone(col, -0.2); c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 17, y - 4); c.quadraticCurveTo(x + 8, y - 14, x + 12, y - 20); c.stroke(); }
    if (k === 'guinea') { c.fillStyle = '#f5f0e6'; c.beginPath(); c.ellipse(x + 22, y - 8, 6, 5, 0, 0, Math.PI * 2); c.fill(); }
    if (k === 'hamster') { fur(c, x + 34, y - 4, 4, 3.5, '#f5ebe0'); c.strokeStyle = '#9aa3aa'; c.lineWidth = 2; c.beginPath(); c.arc(x + 50, y - 12, 12, 0, Math.PI * 2); c.stroke(); for (let a = 0; a < 6; a++) { c.beginPath(); c.moveTo(x + 50, y - 12); c.lineTo(x + 50 + Math.cos(a) * 12, y - 12 + Math.sin(a) * 12); c.stroke(); } }
    c.fillStyle = '#111'; c.beginPath(); c.arc(x + 28 + big * 0.6, y - 7, 1.4, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ef8fa0'; c.beginPath(); c.arc(x + 28 + big * 0.95, y - 4, 1.3, 0, Math.PI * 2); c.fill();
  }
  if (inCage) { c.strokeStyle = 'rgba(120,130,140,.8)'; c.lineWidth = 1; for (let k2 = 0; k2 <= 60; k2 += 5) { c.beginPath(); c.moveTo(x + k2, y + 2); c.lineTo(x + k2, y - 28); c.stroke(); } c.beginPath(); c.moveTo(x, y - 28); c.lineTo(x + 60, y - 28); c.stroke(); }
}
function drawBird(c, x, y, p, t, cage) {
  const col = p.color, sc = t.loud ? 1 : 0.75;
  if (cage) {
    if (t.loud) { metal(c, x - 2, y, 4, 96, 1, '#8a7340'); c.fillStyle = '#8a7340'; c.beginPath(); c.ellipse(x, y + 94, 16, 4, 0, 0, Math.PI * 2); c.fill(); }
    else { metal(c, x - 1, y - 60, 2, 12, 1, '#8a7340'); }
    c.strokeStyle = '#c9a54a'; c.lineWidth = 1.2; for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(x + k * 7, y - 2); c.quadraticCurveTo(x + k * 7, y - 46, x, y - 50); c.stroke(); } c.beginPath(); c.ellipse(x, y - 2, 22, 4, 0, 0, Math.PI * 2); c.stroke();
    metal(c, x - 14, y - 14, 28, 2, 1, '#8a6a44');
  }
  const by = y - 20;
  fur(c, x, by, 7 * sc, 11 * sc, col); fur(c, x + 2 * sc, by - 11 * sc, 6 * sc, 6 * sc, col);
  if (t.loud) { tri(c, [[x - 4, by + 8], [x - 3, by + 26], [x + 2, by + 8]], '#1e88e5'); fur(c, x - 3, by + 2, 4, 8, '#ffd23f'); }
  else tri(c, [[x - 3 * sc, by + 8 * sc], [x - 2 * sc, by + 18 * sc], [x + 2 * sc, by + 8 * sc]], tone(col, -0.3));
  if (t.crest) { c.strokeStyle = '#ffd23f'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 2, by - 15); c.quadraticCurveTo(x + 4, by - 24, x + 9, by - 26); c.stroke(); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(x + 3, by - 12, 3.5, 0, Math.PI * 2); c.fill(); c.fillStyle = '#ff8a50'; c.beginPath(); c.arc(x + 5, by - 9, 2, 0, Math.PI * 2); c.fill(); }
  tri(c, [[x + 6 * sc, by - 13 * sc], [x + 12 * sc, by - 10 * sc], [x + 7 * sc, by - 7 * sc]], t.loud ? '#3a3a3a' : '#f2b705');
  c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 4 * sc, by - 12 * sc, 2 * sc, 0, Math.PI * 2); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(x + 4.5 * sc, by - 12 * sc, 1 * sc, 0, Math.PI * 2); c.fill();
}
function drawTank(c, x, y, w, h, water, kind) {
  c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(x + w / 2, y + 6, w / 2 + 6, 5, 0, 0, Math.PI * 2); c.fill();
  const tg = c.createLinearGradient(0, y - h, 0, y);
  if (water) { tg.addColorStop(0, 'rgba(160,215,240,.65)'); tg.addColorStop(1, 'rgba(60,130,175,.85)'); } else { tg.addColorStop(0, 'rgba(240,235,220,.45)'); tg.addColorStop(1, 'rgba(225,200,150,.7)'); }
  c.fillStyle = tg; c.fillRect(x, y - h, w, h);
  c.fillStyle = water ? '#9e8a6a' : '#d9b77a'; c.fillRect(x, y - 7, w, 7);
  if (!water) { c.fillStyle = '#8d7a62'; c.beginPath(); c.ellipse(x + w * 0.75, y - 8, 14, 7, 0, Math.PI, 0); c.fill(); metal(c, x + w * 0.2, y - h - 14, 3, 14, 1, '#555'); const lg = c.createRadialGradient(x + w * 0.2, y - h - 2, 1, x + w * 0.2, y - h + 10, 40); lg.addColorStop(0, 'rgba(255,180,80,.6)'); lg.addColorStop(1, 'rgba(255,180,80,0)'); c.fillStyle = lg; c.fillRect(x - 20, y - h - 10, 80, 60); c.fillStyle = '#333'; c.beginPath(); c.moveTo(x + w * 0.2 - 10, y - h); c.lineTo(x + w * 0.2 + 13, y - h); c.lineTo(x + w * 0.2 + 7, y - h - 8); c.lineTo(x + w * 0.2 - 4, y - h - 8); c.fill(); }
  glass(c, x, y - h, w, h, 'rgba(255,255,255,0)');
  c.strokeStyle = '#333'; c.lineWidth = 1.5; c.strokeRect(x, y - h, w, h); c.fillStyle = '#333'; c.fillRect(x - 2, y - h - 3, w + 4, 3);
}
function drawReptile(c, x, y, p, t) {
  const col = p.color;
  if (t.snake) {
    c.strokeStyle = col; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + 8, y - 10); c.bezierCurveTo(x + 20, y - 22, x + 30, y - 2, x + 42, y - 12); c.bezierCurveTo(x + 50, y - 18, x + 56, y - 10, x + 54, y - 6); c.stroke();
    c.strokeStyle = '#b33a1a'; c.lineWidth = 2; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(x + 8, y - 10); c.bezierCurveTo(x + 20, y - 22, x + 30, y - 2, x + 42, y - 12); c.stroke(); c.setLineDash([]);
    fur(c, x + 56, y - 7, 4.5, 3.5, col); c.fillStyle = '#111'; c.beginPath(); c.arc(x + 58, y - 8, 0.9, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#e53935'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(x + 60, y - 6); c.lineTo(x + 64, y - 5); c.stroke();
  } else if (t.water) {
    fur(c, x + 28, y - 9, 13, 7, col); c.strokeStyle = tone(col, -0.4); c.lineWidth = 0.8; c.beginPath(); c.moveTo(x + 22, y - 13); c.lineTo(x + 34, y - 13); c.moveTo(x + 28, y - 15); c.lineTo(x + 28, y - 9); c.stroke();
    fur(c, x + 43, y - 8, 4.5, 4, tone(col, 0.25)); c.fillStyle = '#e53935'; c.fillRect(x + 41, y - 9, 3, 1.5); c.fillStyle = '#111'; c.beginPath(); c.arc(x + 45, y - 9, 0.9, 0, Math.PI * 2); c.fill();
  } else {
    const L = p.kind === 'beardie' ? 1.2 : 1;
    c.strokeStyle = tone(col, -0.1); c.lineWidth = 3.5 * L; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 18, y - 9); c.quadraticCurveTo(x + 6, y - 6, x + 2, y - 10); c.stroke();
    fur(c, x + 28, y - 10, 12 * L, 5 * L, col); fur(c, x + 28 + 14 * L, y - 12, 6 * L, 4.5 * L, col);
    if (p.kind === 'beardie') { c.fillStyle = tone(col, -0.3); for (let k = 0; k < 5; k++) tri(c, [[x + 40 + k * 1.5, y - 8], [x + 39 + k * 1.5, y - 4], [x + 42 + k * 1.5, y - 7]], tone(col, -0.3)); }
    if (t.spots) { c.fillStyle = '#3b2a1e'; for (let k = 0; k < 7; k++) { c.beginPath(); c.arc(x + 20 + k * 3, y - 11 + (k % 2) * 2, 1, 0, Math.PI * 2); c.fill(); } }
    [[22, 1], [34, 1]].forEach(([lx]) => { c.strokeStyle = tone(col, -0.2); c.lineWidth = 2; c.beginPath(); c.moveTo(x + lx, y - 7); c.lineTo(x + lx - 3, y - 2); c.stroke(); });
    c.fillStyle = '#111'; c.beginPath(); c.arc(x + 30 + 16 * L, y - 13, 1, 0, Math.PI * 2); c.fill();
  }
}
function drawFishPet(c, x, y, p, t) {
  const col = p.color;
  if (t.axolotl) {
    fur(c, x, y, 13, 5, col); fur(c, x + 14, y - 1, 6, 5, col);
    ['#e57399', '#e57399', '#e57399'].forEach((g, k) => { c.strokeStyle = g; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x + 12, y - 4 + k * 3); c.lineTo(x + 7, y - 9 + k * 4); c.stroke(); c.beginPath(); c.moveTo(x + 16, y - 4 + k * 3); c.lineTo(x + 21, y - 9 + k * 4); c.stroke(); });
    c.fillStyle = '#111'; c.beginPath(); c.arc(x + 17, y - 2, 0.9, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#a3466a'; c.lineWidth = 0.8; c.beginPath(); c.arc(x + 15, y, 2.5, 0.2, Math.PI - 0.2); c.stroke();
  } else {
    if (t.fancy) { c.fillStyle = tone(col, 0.1); c.beginPath(); c.moveTo(x + 4, y); c.quadraticCurveTo(x + 18, y - 14, x + 20, y + 2); c.quadraticCurveTo(x + 18, y + 16, x + 4, y); c.fill(); c.beginPath(); c.moveTo(x - 2, y - 3); c.quadraticCurveTo(x, y - 12, x - 6, y - 10); c.fill(); }
    else tri(c, [[x + 4, y], [x + 11, y - 5], [x + 11, y + 5]], col);
    const g = c.createLinearGradient(x - 8, y - 4, x + 4, y + 4); g.addColorStop(0, tone(col, 0.35)); g.addColorStop(1, tone(col, -0.15));
    c.fillStyle = g; c.beginPath(); c.ellipse(x - 2, y, 7, 4.5, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(x - 6, y - 1, 1, 0, Math.PI * 2); c.fill();
  }
}
// draw one pet (inHome = draw its cage/bowl/stand too)
function drawPetAt(c, p, x, y, s = 1, shopPic = false) {
  const t = PET_TYPES[p.kind], b = t.base, sad = p.happy < 30;
  if (b === 'dog') drawDog(c, x, y, t, p.color, sad, s);
  else if (b === 'cat') drawCat(c, x, y, t, p.color, sad, s);
  else if (b === 'small') { c.save(); c.translate(x - 30 * s, y); c.scale(s, s); drawSmall(c, 0, 0, p, t, !shopPic); c.restore(); }
  else if (b === 'bird') { c.save(); c.translate(x, y); c.scale(s, s); drawBird(c, 0, 0, p, t, true); c.restore(); }
  else if (b === 'reptile') { c.save(); c.translate(x - 32 * s, y); c.scale(s, s); drawTank(c, 0, 4, 64, 34, !!t.water, p.kind); drawReptile(c, 0, 2, p, t); c.restore(); }
  else {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (t.axolotl) { drawTank(c, -32, 6, 64, 36, true); drawFishPet(c, -6, -12, p, t); }
    else {
      const bg = c.createRadialGradient(-6, -26, 2, 0, -20, 24); bg.addColorStop(0, 'rgba(220,245,255,.95)'); bg.addColorStop(1, `rgba(${p.clean < 40 ? '120,150,90' : '90,170,220'},.85)`);
      c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(0, 2, 22, 5, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = bg; c.beginPath(); c.arc(0, -20, 22, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(0, -38, 16, 4, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#e0c080'; c.beginPath(); c.ellipse(0, -2, 16, 4, 0, Math.PI, 0); c.fill();
      drawFishPet(c, 0, -18, p, t);
    }
    c.restore();
  }
}
