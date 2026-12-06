// ===================== PET ADOPTION CENTER (its own game) =====================
// You run your own rescue. Dogs, cats, small pets (hamsters, guinea pigs, rabbits), fish and birds live there.
// Care for them and get to know them, tell families the honest truth about them, and when a pet and a family
// are a good match, the family adopts it and pays the adoption fee. Spend the money in the Pet Shop on
// food, cleaning supplies, toys and upgrades for your center. Each day runs from 8 AM to 8 PM.
{
const $ = s => document.querySelector(s);
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const money = n => '$' + Math.round(n).toLocaleString();
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pickR = a => a[Math.floor(Math.random() * a.length)];
const cap = s => s[0].toUpperCase() + s.slice(1);
const SAVE = 'pet-adoption-center-save';
const OPEN = 8, CLOSE = 20;

// ---------- the 5 kinds of animals ----------
const SP = {
  dog:   { icon: '🐶', word: 'dog', words: 'dogs', young: 'puppy', kinds: ['dog', 'dog', 'dog', 'lab', 'golden', 'beagle', 'shepherd', 'poodle', 'bulldog', 'dachshund', 'husky', 'chihuahua', 'corgi'],
           food: 'food', clean: 'shampoo', cleanBtn: '🛁 Bath', petBtn: '🤚 Pet', playBtn: '🎾 Play fetch', vet: 25, odds: 0.32 },
  cat:   { icon: '🐱', word: 'cat', words: 'cats', young: 'kitten', kinds: ['cat', 'cat', 'cat', 'cat', 'siamese', 'persian', 'mainecoon', 'ragdoll'],
           food: 'catfood', clean: 'litter', cleanBtn: '🧹 Clean litter box', petBtn: '🤚 Pet', playBtn: '🪶 Feather wand', vet: 25, odds: 0.26 },
  small: { icon: '🐹', word: 'small pet', words: 'small pets', young: 'baby', kinds: ['hamster', 'hamster', 'guinea', 'guinea', 'rabbit'],
           food: 'pellets', clean: 'bedding', cleanBtn: '🧹 Clean the cage', petBtn: '🤲 Hold gently', playBtn: '🎉 Play time', vet: 10, odds: 0.16 },
  fish:  { icon: '🐠', word: 'fish', words: 'fish', kinds: ['fish', 'fish', 'betta'],
           food: 'flakes', clean: 'conditioner', cleanBtn: '🫧 Clean the tank', vet: 5, odds: 0.12 },
  bird:  { icon: '🐦', word: 'bird', words: 'birds', young: 'baby', kinds: ['cockatiel', 'canary', 'cockatiel'],
           food: 'seed', clean: 'bedding', cleanBtn: '🧹 Clean the cage', petBtn: '🎵 Talk & whistle', playBtn: '🔔 Bird toys', vet: 10, odds: 0.14 },
};
const FEES = { dog: 90, cat: 60, siamese: 120, persian: 120, mainecoon: 120, ragdoll: 120, hamster: 20, guinea: 35, rabbit: 50, fish: 10, betta: 15, canary: 30, cockatiel: 60 };
const KIND_NAMES = { cat: 'Mixed-Breed Cat' };
const NAMES = {
  pet: ['Max', 'Luna', 'Bella', 'Charlie', 'Coco', 'Biscuit', 'Peanut', 'Pepper', 'Ziggy', 'Mochi', 'Rocky', 'Daisy', 'Nugget', 'Sunny', 'Pickles', 'Oreo', 'Waffles', 'Pumpkin', 'Shadow', 'Noodle',
    'Buddy', 'Rosie', 'Teddy', 'Maple', 'Scout', 'Hazel', 'Bear', 'Lucy', 'Milo', 'Ginger', 'Duke', 'Penny', 'Toby', 'Willow', 'Ollie', 'Cookie', 'Bingo', 'Lady', 'Jasper', 'Honey', 'Whiskers', 'Mittens', 'Smokey', 'Tiger', 'Cleo', 'Felix'],
  small: ['Peanut', 'Nugget', 'Mochi', 'Biscuit', 'Cinnamon', 'Pip', 'Hazel', 'Clover', 'Squeak', 'Button', 'Marshmallow', 'Acorn', 'Cocoa', 'Popcorn', 'Bean'],
  fish: ['Bubbles', 'Goldie', 'Finn', 'Splash', 'Sunny', 'Coral', 'Blue', 'Flash', 'Pebble', 'Ripple', 'Sparkle', 'Captain'],
  bird: ['Kiwi', 'Sunny', 'Mango', 'Pip', 'Sky', 'Lemon', 'Peaches', 'Echo', 'Melody', 'Chirp', 'Banana', 'Rio'],
};
const GIRLS = ['Luna', 'Bella', 'Daisy', 'Rosie', 'Maple', 'Hazel', 'Lucy', 'Ginger', 'Penny', 'Willow', 'Lady', 'Honey', 'Mittens', 'Cleo', 'Melody', 'Peaches', 'Coral', 'Clover'];
const BOYS = ['Max', 'Charlie', 'Rocky', 'Buddy', 'Teddy', 'Bear', 'Milo', 'Duke', 'Toby', 'Jasper', 'Ollie', 'Bingo', 'Felix', 'Tiger', 'Finn', 'Captain'];
const STORIES = {
  pet: ['was found wandering near a farm, with no collar', 'came from a family who moved to a home that doesn\'t allow pets', 'came on the rescue van from a crowded shelter in another town',
    'was brought in by a kind neighbor who found them in the rain', 'lived with an older lady who can\'t take care of a pet anymore', 'was found sleeping under a picnic table at the park',
    'came from a family where someone turned out to be allergic', 'was saved from a flood in a faraway town'],
  cage: ['lived in a school classroom, and now school is out for the summer', 'came from a family who had too many pets to care for', 'was found in a box outside a pet shop with a note that said "please love me"',
    'came from a family who moved far away', 'was given up because the kids in the family grew up and went to college'],
  fish: ['lived in a classroom tank, and now school is out for the summer', 'was won at a fair, and needs a real tank instead of a tiny bag', 'came from a family who moved far away', 'came from an office that closed its fish tank'],
};
const FAMILIES = ['Garcia', 'Nguyen', 'Johnson', 'Patel', 'Kim', 'Smith', 'Okafor', 'Rossi', 'Brown', 'Lopez', 'Chen', 'Miller', 'Haddad', 'Wilson', 'Silva', 'Murphy', 'Cohen', 'Yamamoto', 'Davis', 'Ali'];
const ENERGY = { calm: ['😌', 'calm', 'likes naps and quiet time'], playful: ['🙂', 'playful', 'likes to play, then rest'], active: ['⚡', 'very active', 'needs lots of playing every day'] };
const HOMES = { apartment: ['🏢', 'an apartment'], house: ['🏡', 'a house with a yard'], farm: ['🌾', 'a farm with lots of space'] };
const TRICKS = ['Sit', 'Shake a paw', 'Lie down', 'Roll over'];

// Real facts you learn by reading about each kind of animal
const FACTS = {
  dog: ['Mixed-breed dogs (also called "mutts") have parents of different breeds, so every one is one of a kind.', 'Mixed-breed dogs are often very healthy, because they get a mix of genes from many breeds.', 'A DNA test can tell you which breeds are in a mixed-breed dog!'],
  lab: ['Labrador Retrievers come from Newfoundland in Canada, where they helped fishermen pull in nets.', 'Labs have webbed toes, which make them great swimmers.', 'Labs come in 3 colors: yellow, black and chocolate.'],
  golden: ['Golden Retrievers were first raised in Scotland to fetch birds for hunters without biting them.', 'Goldens are one of the most popular guide dogs for people who are blind.', 'Golden Retrievers have a water-proof outer coat and a soft undercoat.'],
  beagle: ['A Beagle\'s nose has about 220 million smell sensors. People have about 5 million!', 'Beagles work at airports sniffing bags for fruits and plants that aren\'t allowed.', 'Beagles "bay", which is a long, loud howl, when they find a smell.'],
  shepherd: ['German Shepherds are police dogs, rescue dogs and guide dogs, because they learn so fast.', 'German Shepherds can learn a new command after hearing it only about 5 times.', 'Their big pointy ears can turn to hear sounds from far away.'],
  poodle: ['Poodles are among the smartest dog breeds in the world.', 'Poodles come in 3 sizes: toy, miniature and standard.', 'Poodle fur keeps growing like people hair, so they need haircuts.'],
  bulldog: ['Bulldogs have short snouts, so they can get too hot easily. Keep them cool in summer!', 'Most Bulldogs can\'t swim well because of their heavy bodies.', 'Bulldogs are gentle and calm, and many love to snore.'],
  dachshund: ['Dachshund means "badger dog" in German.', 'Dachshunds should not jump off high furniture, because their long backs can get hurt.', 'Dachshunds come with smooth, long or wiry fur.'],
  husky: ['Siberian Huskies were raised to pull sleds for long distances in the snow.', 'Huskies can have blue eyes, brown eyes, or one of each!', 'Huskies "talk" with howls and woo-woo sounds instead of barking much.'],
  chihuahua: ['Chihuahuas are the smallest dog breed, named after a state in Mexico.', 'Chihuahuas get cold easily, so many wear sweaters in winter.', 'Chihuahuas can live 15 to 20 years.'],
  corgi: ['Corgis were herding dogs that nipped at cows\' heels to move them along.', 'Queen Elizabeth II of England had more than 30 Corgis in her life.', 'Corgis have short legs but can run fast!'],
  cat: ['Most pet cats are mixed-breed, sometimes called "domestic shorthair" or "domestic longhair".', 'Cats sleep about 12 to 16 hours a day!', 'A cat\'s purr can mean it\'s happy, and cats also purr to calm themselves down.'],
  siamese: ['Siamese cats come from Thailand, which used to be called Siam.', 'Siamese kittens are born all white. Their dark ears, face and paws come in as they grow.', 'Siamese cats are famous for "talking" with loud meows.'],
  persian: ['Persian cats have very long fur that needs brushing every day so it doesn\'t tangle.', 'Persians are one of the oldest cat breeds in the world.', 'Persians are calm cats that like quiet homes.'],
  mainecoon: ['Maine Coons are one of the biggest house cat breeds. Some weigh more than 20 pounds!', 'Maine Coons have furry, tufted paws that work like snowshoes.', 'Many Maine Coons love playing with water.'],
  ragdoll: ['Ragdolls got their name because they go floppy and relaxed when you pick them up.', 'Ragdolls have bright blue eyes.', 'Ragdolls often follow their people from room to room, like a puppy.'],
  hamster: ['Hamsters are awake mostly at night, and sleep during the day.', 'Hamsters stuff food into stretchy cheek pouches to carry it home.', 'Syrian hamsters must live alone, or they will fight.'],
  guinea: ['Guinea pigs are happiest living with a guinea pig friend.', 'Guinea pigs need vitamin C every day, from foods like bell peppers.', 'When guinea pigs are happy, they jump in the air. This is called "popcorning"!'],
  rabbit: ['A rabbit\'s teeth never stop growing, so they chew hay all day to wear them down.', 'Rabbits can turn their ears to hear in two directions at once.', 'Happy rabbits jump and twist in the air. This is called a "binky"!'],
  fish: ['Goldfish need a big tank with a filter, not a small bowl, to stay healthy.', 'Goldfish can live more than 10 years with good care.', 'Goldfish like to live with other goldfish.'],
  betta: ['Male betta fish must live alone, because they fight other male bettas.', 'Bettas can breathe air from the top of the water, using a special body part called a labyrinth.', 'Bettas come from rice paddies and slow streams in Thailand.'],
  cockatiel: ['Cockatiels come from Australia.', 'Cockatiels raise the feathers on their heads (their crest) when they\'re excited.', 'Many cockatiels learn to whistle songs they hear.'],
  canary: ['Canaries are famous for singing. Usually the boys sing the most.', 'Canaries are named after the Canary Islands, where they come from.', 'Canaries like to look at people but don\'t like to be held.'],
};
const CARE = {
  dog: ['Dogs should eat about the same time each day.', 'Never give dogs chocolate, grapes or onions. They can make dogs very sick.', 'Let a new dog sniff your hand before you pet it.', 'A dog that wags its tail low and slow may be nervous, not happy.', 'A microchip is a tiny chip under the skin that helps lost pets get home.', 'Most dogs need at least one walk every day.'],
  cat: ['Cats need a clean litter box. Scoop it every day!', 'When a cat blinks slowly at you, it is saying it trusts you.', 'Cats need a scratching post to keep their claws healthy.', 'Cats should live indoors, where they are safe from cars.'],
  small: ['Small pets need a big cage with a hiding place, a water bottle and fresh bedding.', 'Always hold small pets low, over a soft place, in case they wiggle.', 'Small pets need things to chew, like wooden toys and hay.'],
  fish: ['Feed fish only a pinch of food. Too much food makes the water dirty.', 'Tap water must get water conditioner before fish can live in it.', 'Change part of the tank water every week to keep fish healthy.'],
  bird: ['Birds need time out of their cage every day, in a safe room.', 'Birds like a cover over their cage at night so they can sleep.', 'Birds need fresh water every day, and some fruits and veggies too.'],
};
// True-or-false questions from visiting school classes. [statement, true?, explanation]
const QUIZ = [
  ['Goldfish need a big tank with a filter, not a tiny bowl.', true, 'Goldfish grow big and make the water dirty fast, so they need lots of clean water.'],
  ['Rabbits should mostly eat carrots.', false, 'Rabbits should mostly eat hay! Carrots are a sweet treat, only a little at a time.'],
  ['Chocolate is a yummy treat for dogs.', false, 'Chocolate can make dogs very sick. Never give it to them.'],
  ['A cat blinking slowly at you means it trusts you.', true, 'A slow blink is like a cat kiss. You can slowly blink back!'],
  ['Syrian hamsters like to live in pairs.', false, 'Syrian hamsters must live alone, or they will fight.'],
  ['Guinea pigs need vitamin C every day.', true, 'Their bodies can\'t make it, so they get it from foods like bell peppers.'],
  ['A wagging tail always means a dog is happy.', false, 'A low, slow wag can mean a dog is nervous. Look at the whole dog!'],
  ['You should let a new dog sniff your hand before petting it.', true, 'Sniffing is how dogs say hello and learn who you are.'],
  ['Milk is the best drink for cats.', false, 'Many grown-up cats get tummy aches from milk. Water is best.'],
  ['Tap water needs water conditioner before fish can live in it.', true, 'Tap water has chlorine, which keeps people safe but hurts fish.'],
  ['Male betta fish can share a tank with other male bettas.', false, 'Male bettas fight each other, so each one needs its own tank.'],
  ['A rabbit\'s teeth never stop growing.', true, 'That\'s why rabbits chew hay all day, to keep their teeth short.'],
  ['Dogs only need a walk once a month.', false, 'Most dogs need a walk every day, and active dogs need even more.'],
  ['A microchip helps lost pets get back home.', true, 'A vet or shelter scans the chip and finds the owner\'s phone number.'],
  ['Birds like a cover over their cage at night.', true, 'A cover makes it dark and quiet, so they can sleep.'],
  ['Cats can see in total darkness.', false, 'Cats see very well in dim light, but they need a little bit of light to see.'],
];

// Supplies sold in the Pet Shop: [icon, name, price, how many, unit, about, stock key]
const SUPPLIES = {
  food:        ['🍖', 'Dog Food Bag', 18, 20, 'dog meals', '20 meals. Each dog eats 1 meal a day.'],
  bigfood:     ['🍖', 'Giant Dog Food Bag', 45, 60, 'dog meals', '60 meals. Bigger bags cost less per meal!', 'food'],
  catfood:     ['🐟', 'Cat Food (wet & dry)', 15, 20, 'cat meals', '20 meals. Cats eat 1 meal a day.'],
  litter:      ['🪣', 'Cat Litter', 10, 8, 'litter cleanings', 'For cleaning the cats\' litter boxes 8 times.'],
  pellets:     ['🥕', 'Small Pet Pellets & Hay', 10, 20, 'small pet meals', 'Food for hamsters, guinea pigs and rabbits.'],
  bedding:     ['🌾', 'Cage Bedding', 8, 8, 'cage cleanings', 'Fresh bedding for small pet and bird cages.'],
  flakes:      ['🐠', 'Fish Flakes', 5, 40, 'fish meals', 'Only a pinch at a time!'],
  conditioner: ['💧', 'Tank Water Conditioner', 7, 6, 'tank cleanings', 'Makes tap water safe for fish.'],
  seed:        ['🌻', 'Bird Seed', 7, 25, 'bird meals', 'Seeds and pellets for cockatiels and canaries.'],
  shampoo:     ['🧴', 'Dog Shampoo', 9, 8, 'dog baths', '8 baths. Clean dogs get adopted faster.'],
  treats:      ['🦴', 'Training Treats', 8, 15, 'treats', '15 treats for teaching dogs tricks.'],
  toys:        ['🎾', 'Box of Pet Toys', 14, 5, 'toy boxes', 'Balls, feather wands, chew sticks and bird bells for everyone.'],
  kit:         ['🎀', 'Take-Home Kit', 12, 1, 'kits', 'A collar or carrier, a bowl and a name tag. Families pay more!'],
  bed:         ['🛏️', 'Comfy Pet Bed', 30, 1, 'beds', 'For dogs and cats. Pets with beds stay happier.'],
  brush:       ['🪮', 'Pet Brush', 10, 1, 'brush', 'Lets you brush dogs and cats. You only need one.'],
};
const STOCK_KEYS = ['food', 'catfood', 'litter', 'pellets', 'bedding', 'flakes', 'conditioner', 'seed', 'shampoo', 'treats', 'toys', 'kit', 'bed', 'brush'];
// Upgrades for your center: [icon, name, price, about]
const UPGRADES = {
  space:  ['🏠', 'Build another space', 150, 'Room for one more animal. Up to 12 spaces.'],
  yard:   ['🌳', 'Outdoor play yard', 300, 'Dogs play outside every morning, so they stay happier.'],
  tree:   ['🐈', 'Cat tree & scratching posts', 120, 'Cats climb and scratch, so they stay happier.'],
  filter: ['🫧', 'Tank filters', 80, 'Fish tanks stay clean much longer.'],
  sign:   ['🪧', 'Big sign out front', 100, 'More families find your center. One more family visits each day.'],
  helper: ['🙋', 'Hire a night helper', 250, 'Every night, a helper feeds the hungry animals (using your food).'],
  van:    ['🚐', 'Rescue van', 400, 'Each morning there\'s room, the van may bring a rescue animal for free.'],
};

// ---------- the saved game ----------
let G = null, tab = 'animals', selected = null;
function fresh(name, center) {
  return { v: 1, name, center, day: 1, hour: OPEN, money: 100, rep: 0, adopted: 0, earned: 0, honest: 0, quizRight: 0, quizToday: 0, kindsAdopted: {},
    pets: [], fams: [], stock: Object.fromEntries(STOCK_KEYS.map(k => [k, 0])), spaces: 6, up: {}, book: {}, care: {}, tails: [], log: [], goals: {}, nextId: 1 };
}
function save() { try { localStorage.setItem(SAVE, JSON.stringify(G)); } catch (e) { /* the game still works, it just won't remember */ } }
function load() { try { const s = JSON.parse(localStorage.getItem(SAVE)); if (s && s.v) return s; } catch (e) { /* no save */ } return null; }

// ---------- little helpers ----------
const spOf = d => PET_TYPES[d.kind].base;
const He = d => d.boy ? 'He' : 'She', he = d => d.boy ? 'he' : 'she', him = d => d.boy ? 'him' : 'her', his = d => d.boy ? 'his' : 'her';
const sizeOf = d => { const t = PET_TYPES[d.kind]; return t.tiny || t.size === 'small' ? 'small' : ['golden', 'lab', 'shepherd', 'husky'].includes(d.kind) || d.big ? 'big' : 'medium'; };
const kindName = k => KIND_NAMES[k] || PET_TYPES[k].name;
const petById = id => G.pets.find(d => d.id === id);
const clock = h => { const hh = Math.floor(h), mm = Math.round((h - hh) * 60); return `${(hh + 11) % 12 + 1}:${String(mm).padStart(2, '0')} ${hh < 12 ? 'AM' : 'PM'}`; };
function log(text, kind = '') { G.log.unshift({ t: `Day ${G.day}, ${clock(G.hour)}`, text, kind }); G.log.length = Math.min(G.log.length, 60); }
function toast(text, kind = '') {
  const box = $('#toasts'), el = document.createElement('div');
  el.className = 'toast ' + kind; el.textContent = text;
  while (box.children.length >= 3) box.firstChild.remove();
  box.appendChild(el); setTimeout(() => el.classList.add('gone'), 2600); setTimeout(() => el.remove(), 3100);
}
const nope = t => toast(t, 'bad');
function useTime(h) {
  if (G.hour + h > CLOSE + 1e-6) { nope('It\'s closing time! Tap "🌙 Close for the night" to start a new day.'); return false; }
  G.hour += h; return true;
}
function spend(n, label) { if (G.money < n) { nope(`You need ${money(n)} but only have ${money(G.money)}. Find homes for more pets to earn money!`); return false; } G.money -= n; return true; }
function earn(n) { G.money += n; G.earned += n; }
function done() { checkGoals(); save(); render(); }
function modal(html, buttons = [{ label: 'OK' }]) {
  $('#mbody').innerHTML = html;
  const bar = $('#mbtns'); bar.innerHTML = '';
  buttons.forEach(b => { const btn = document.createElement('button'); btn.className = 'btn ' + (b.cls || ''); btn.textContent = b.label; btn.onclick = () => { $('#modal').classList.remove('open'); if (b.fn) b.fn(); }; bar.appendChild(btn); });
  $('#modal').classList.add('open');
  drawPics();
  const f = bar.querySelector('button'); if (f && !$('#mbody input')) f.focus();
}

// ---------- new animals and families ----------
function pickSpecies() { let r = Math.random(); for (const [k, s] of Object.entries(SP)) { r -= s.odds; if (r < 0) return k; } return 'dog'; }
function newPet(sp = pickSpecies()) {
  const kind = pickR(SP[sp].kinds), t = PET_TYPES[kind], used = G.pets.map(d => d.name);
  const list = NAMES[sp === 'dog' || sp === 'cat' ? 'pet' : sp];
  const name = pickR(list.filter(n => !used.includes(n))) || pickR(list);
  const energy = kind === 'husky' ? 'active' : ['bulldog', 'persian', 'ragdoll'].includes(kind) ? 'calm' : pickR(['calm', 'playful', 'playful', 'active']);
  const d = { id: G.nextId++, name, kind, boy: kind === 'betta' ? true : BOYS.includes(name) ? true : GIRLS.includes(name) ? false : Math.random() < 0.5, color: pickR(t.colors),
    age: sp === 'fish' || sp === 'small' ? 1 + Math.floor(Math.random() * 3) : 1 + Math.floor(Math.random() * 9), big: kind === 'dog' && Math.random() < 0.35,
    energy, kids: Math.random() < (sp === 'small' || sp === 'bird' ? 0.6 : 0.7), pets: sp === 'fish' ? kind !== 'betta' : Math.random() < 0.5,
    story: pickR(STORIES[sp === 'fish' ? 'fish' : sp === 'small' || sp === 'bird' ? 'cage' : 'pet']), tricks: 0, happy: 55, clean: 45, full: 60, trust: sp === 'fish' ? 100 : 10, knows: {}, petted: 0, walked: false, day: G.day };
  if (d.age === 1 && SP[sp].young) d.young = true;
  G.pets.push(d);
  return d;
}
function newFamily() {
  const used = G.fams.map(f => f.name);
  const name = pickR(FAMILIES.filter(n => !used.includes(n))) || pickR(FAMILIES);
  const here = [...new Set(G.pets.map(spOf))];
  const sp = here.length && Math.random() < 0.7 ? pickR(here) : pickSpecies();
  const home = pickR(['apartment', 'house', 'house', 'farm']);
  const energy = home === 'farm' ? pickR(['playful', 'active']) : pickR(['calm', 'playful', 'playful', 'active']);
  return { name, sp, home, kids: Math.random() < 0.6, other: Math.random() < (sp === 'fish' ? 0.4 : 0.3), energy, day: G.day };
}

// ---------- the night: a new day begins ----------
function closeForNight() {
  const lines = [];
  // the night helper feeds hungry animals
  if (G.up.helper) { let n = 0; G.pets.forEach(d => { const k = SP[spOf(d)].food; if (d.full < 60 && G.stock[k] > 0) { G.stock[k]--; d.full = 100; n++; } }); if (n) lines.push(`🙋 Your night helper fed ${n} hungry animal${n > 1 ? 's' : ''}.`); }
  G.day++; G.hour = OPEN; G.quizToday = 0;
  G.pets.forEach((d, i) => {
    const sp = spOf(d), fish = sp === 'fish';
    d.full = clamp(d.full - (fish ? 30 : 40), 5);
    d.clean = clamp(d.clean - (fish ? (G.up.filter ? 3 : 7) : 10));
    let mood = d.full < 20 ? -20 : fish ? -5 : -10;
    if ((sp === 'dog' || sp === 'cat') && G.stock.bed > i) mood += 5;
    if (sp === 'dog' && G.up.yard) mood += 10;
    if (sp === 'cat' && G.up.tree) mood += 10;
    d.happy = clamp(d.happy + mood); d.walked = false; d.petted = 0;
  });
  const gone = G.fams.filter(f => G.day - f.day >= 3);
  if (gone.length) lines.push(`👋 The ${gone.map(f => f.name).join(' and ')} famil${gone.length > 1 ? 'ies' : 'y'} found pets somewhere else.`);
  G.fams = G.fams.filter(f => G.day - f.day < 3);
  const maxF = Math.min(5, 2 + Math.floor(G.rep / 8) + (G.up.sign ? 1 : 0));
  let came = 0; while (G.fams.length < maxF && Math.random() < 0.75) { G.fams.push(newFamily()); came++; }
  if (came) lines.push(`👨‍👩‍👧 ${came} new famil${came > 1 ? 'ies' : 'y'} came looking for a pet.`);
  if (G.pets.length < 2 || (G.up.van && G.pets.length < G.spaces && Math.random() < 0.5)) { const d = newPet(); lines.push(`🚐 The rescue van brought ${d.name}, a ${kindName(d.kind)}!`); }
  const hungry = G.pets.filter(d => d.full < 25);
  if (hungry.length) lines.push(`🍖 ${hungry.map(d => d.name).join(', ')} ${hungry.length > 1 ? 'are' : 'is'} hungry! Feed them first thing.`);
  log(`☀️ Day ${G.day} begins.`);
  lines.forEach(l => log(l));
  done();
  modal(`<h2>☀️ Good morning! Day ${G.day}</h2>${lines.length ? `<ul>${lines.map(l => `<li>${l}</li>`).join('')}</ul>` : '<p>A quiet night. Everyone slept well.</p>'}
    <p class="lesson">💡 Every morning: feed everyone, then clean, play and get to know the animals before families come to meet them.</p>`);
}

// ---------- caring for the animals (and learning about them) ----------
function care(id, what) {
  const d = petById(id); if (!d) return;
  const sp = spOf(d), S = SP[sp];
  let msg = '', learned = '';
  const t = { pet: 1 / 6, play: 1 / 3, walk: 0.5, meetdog: 0.25, watch: 0.25, clean: sp === 'fish' || sp === 'dog' ? 0.5 : 0.25, brush: 0.25, feed: 1 / 12, trick: 1 / 3 }[what];
  // checks first (before any time passes)
  if (what === 'pet' && d.petted >= 3) return nope(`${d.name} has had lots of attention! Try something else now.`);
  if (what === 'walk' && d.walked) return nope(`${d.name} already had a walk today.`);
  if (what === 'meetdog' && d.knows.pets) return nope(`You already know how ${d.name} acts with dogs.`);
  if (what === 'clean' && G.stock[S.clean] < 1) return nope(`You're out of ${SUPPLIES[S.clean][1].toLowerCase()}! Buy some in the Pet Shop.`);
  if (what === 'brush' && !G.stock.brush) return nope('You need a pet brush. Buy one in the Pet Shop.');
  if (what === 'feed' && G.stock[S.food] < 1) return nope(`You're out of ${SUPPLIES[S.food][1].toLowerCase()}! Buy some in the Pet Shop.`);
  if (what === 'feed' && d.full > 85) return nope(`${d.name} is full!`);
  if (what === 'trick' && d.tricks >= TRICKS.length) return nope(`${d.name} already knows all the tricks!`);
  if (what === 'trick' && G.stock.treats < 3) return nope('You need 3 training treats. Buy them in the Pet Shop.');
  if (!useTime(t)) return;
  if (what === 'pet') {
    d.petted++; d.trust = clamp(d.trust + 12); d.happy = clamp(d.happy + 8); hearts(d.id);
    msg = {
      dog: pickR([`🤚 You let ${d.name} sniff your hand, then scratched behind ${his(d)} ears. ${He(d)} leaned in for more!`, `🤚 You petted ${d.name}'s soft back. ${He(d)} wagged and wagged!`, `🤚 ${d.name} rolled over for a belly rub. So cute!`]),
      cat: pickR([`🤚 You held out a finger and ${d.name} rubbed ${his(d)} cheek on it. Purrrr!`, `🤚 You stroked ${d.name} from head to tail. ${He(d)} kneaded ${his(d)} paws like making bread!`, `🤚 ${d.name} hopped onto your lap and curled up.`]),
      small: pickR([`🤲 You sat on the floor and scooped up ${d.name} gently with two hands. ${He(d)} sniffed your fingers.`, `🤲 You gave ${d.name} a tiny piece of carrot from your hand. Nibble nibble!`]),
      bird: pickR([`🎵 You whistled a little song to ${d.name}. ${He(d)} tilted ${his(d)} head and listened.`, `🎵 You talked softly to ${d.name}. ${He(d)} fluffed up ${his(d)} feathers and chirped back!`]),
    }[sp];
    if (d.trust >= 40 && !d.knows.kids) {
      d.knows.kids = true;
      learned = {
        dog: d.kids ? `${d.name} is gentle and patient, so ${he(d)}'d be good with kids. 👧` : `${d.name} gets nervous when things are loud and busy, so ${he(d)}'s better in a home without little kids.`,
        cat: d.kids ? `${d.name} is gentle and loves being held, so ${he(d)}'d be good with kids. 👧` : `${d.name} hides when it gets noisy, so ${he(d)}'s better in a quiet home without little kids.`,
        small: d.kids ? `${d.name} sits calmly in your hands. ${He(d)} likes being held, so ${he(d)}'s great for kids! 👧` : `${d.name} squirms and wants to get down. ${He(d)}'s shy, so ${he(d)}'s better with a calm grown-up who doesn't hold ${him(d)} much.`,
        bird: d.kids ? `${d.name} steps right onto your finger. ${He(d)}'s friendly, so ${he(d)}'s great for kids! 👧` : `${d.name} stays on ${his(d)} perch and fluffs up when hands come close. ${He(d)}'s shy, so ${he(d)}'s better with a patient grown-up.`,
      }[sp];
    }
  }
  if (what === 'play') {
    d.happy = clamp(d.happy + 18); d.trust = clamp(d.trust + 6); d.full = clamp(d.full - 5); hearts(d.id);
    msg = {
      dog: pickR([`🎾 You threw the ball and ${d.name} brought it back ${d.energy === 'active' ? '30 times and still wanted more!' : d.energy === 'calm' ? 'twice, then lay down for a rest.' : '10 times!'}`, `🪢 You played tug-of-war with a rope toy. ${d.name} ${d.energy === 'calm' ? 'gently tugged, then took a nap.' : 'growled a happy play growl!'}`]),
      cat: `🪶 You wiggled a feather wand. ${d.name} ${d.energy === 'active' ? 'leaped, flipped and chased it all around the room!' : d.energy === 'calm' ? 'batted it twice with a paw, then yawned.' : 'pounced on it again and again!'}`,
      small: `🎉 You set up cardboard tunnels for ${d.name}. ${He(d)} zoomed through them and ${d.kind === 'hamster' ? 'ran on the wheel' : d.kind === 'rabbit' ? 'did a happy jump-and-twist (a "binky")!' : 'jumped in the air (that\'s called "popcorning")!'}`,
      bird: `🔔 You hung a new bell toy in ${d.name}'s cage. ${He(d)} rang it and climbed all over it!`,
    }[sp];
    if ((sp === 'dog' || sp === 'cat') && !d.knows.energy) { d.knows.energy = true; learned = `${d.name} is ${ENERGY[d.energy][1]} (${ENERGY[d.energy][2]}).`; }
  }
  if (what === 'walk') {
    d.walked = true; d.happy = clamp(d.happy + 15); d.trust = clamp(d.trust + 6); hearts(d.id);
    msg = `🦮 You clipped on a leash and walked ${d.name} around the block. ${He(d)} sniffed every tree!`;
    if (!d.knows.pets) { d.knows.pets = true; learned = d.pets ? `On the walk you passed a neighbor's cat. ${d.name} just wagged and sniffed. ${He(d)} gets along with cats! 🐱` : `On the walk you passed a neighbor's cat, and ${d.name} barked and pulled to chase it. ${He(d)} should live in a home without cats.`; }
  }
  if (what === 'meetdog') {
    d.knows.pets = true;
    msg = `🐕 You let ${d.name} meet Pudding, your calm old office dog, through a baby gate.`;
    learned = d.pets ? `${d.name} sniffed Pudding's nose and blinked slowly. ${He(d)} gets along with dogs! 🐶` : `${d.name} hissed and puffed up ${his(d)} tail. ${He(d)} should live in a home without dogs.`;
  }
  if (what === 'watch') {
    d.happy = clamp(d.happy + 5);
    msg = `👀 You watched ${d.name} swim around the plants and through the little castle. So relaxing!`;
    if (!d.knows.pets) { d.knows.pets = true; learned = d.pets ? `${d.name} swims peacefully next to other fish. ${He(d)} can share a tank! 🐟` : `${d.name} flared ${his(d)} fins at ${his(d)} own reflection! Bettas fight other bettas, so ${he(d)} needs a tank all alone.`; }
  }
  if (what === 'clean') {
    G.stock[S.clean]--; d.clean = 100; d.happy = clamp(d.happy + 3);
    msg = {
      dog: `🛁 You gave ${d.name} a warm bath with bubbles. ${He(d)} shook and splashed you! Now ${he(d)} smells great.`,
      cat: `🧹 You scooped ${d.name}'s litter box and filled it with fresh litter. Cats clean their own fur, but they need a clean litter box!`,
      small: `🧹 You cleaned ${d.name}'s cage, put in fresh bedding and filled the water bottle. ${He(d)} dug a cozy nest right away!`,
      fish: `🫧 You scooped out some old water and added fresh water with water conditioner. ${d.name}'s tank is sparkling!`,
      bird: `🧹 You changed the paper in ${d.name}'s cage, washed the dishes and gave fresh water. ${He(d)} took a splashy bird bath!`,
    }[sp];
  }
  if (what === 'brush') { d.clean = clamp(d.clean + 20); d.happy = clamp(d.happy + 6); d.trust = clamp(d.trust + 5); msg = `🪮 You brushed ${d.name}'s fur until it was shiny and soft.`; }
  if (what === 'feed') {
    G.stock[S.food]--; d.full = 100; d.happy = clamp(d.happy + 5);
    msg = { dog: `🍖 You filled ${d.name}'s bowl with dog food and fresh water. Crunch crunch!`, cat: `🐟 You gave ${d.name} a bowl of cat food. ${He(d)} ate it all and licked ${his(d)} whiskers.`,
      small: `🥕 You gave ${d.name} pellets, fresh hay and a little piece of veggie.`, fish: `🐠 You sprinkled a tiny pinch of fish flakes. ${d.name} gobbled them up at the top of the water!`,
      bird: `🌻 You filled ${d.name}'s dish with seeds and added a slice of apple. Chirp!` }[sp];
  }
  if (what === 'trick') {
    G.stock.treats -= 3;
    if (Math.random() < 0.45 + d.trust / 200) { msg = `🦴 You taught ${d.name} to "${TRICKS[d.tricks]}"! Good ${d.boy ? 'boy' : 'girl'}! Families love dogs that know tricks.`; d.tricks++; d.happy = clamp(d.happy + 8); hearts(d.id); }
    else msg = `🦴 You practiced "${TRICKS[d.tricks]}" with ${d.name}. Almost! Try again. (Dogs learn faster when they trust you.)`;
  }
  log(msg, 'good');
  if (learned) { log(`📝 You learned: ${learned}`, 'good'); toast(`📝 You learned something new about ${d.name}!`); }
  done();
}
function feedAll() {
  const hungry = G.pets.filter(d => d.full <= 85);
  if (!hungry.length) return nope('All the animals are full!');
  const out = new Set(); let n = 0;
  if (!hungry.some(d => G.stock[SP[spOf(d)].food] > 0)) return nope('You\'re out of food for the hungry animals! Buy some in the Pet Shop.');
  if (!useTime(0.25)) return;
  hungry.forEach(d => { const k = SP[spOf(d)].food; if (G.stock[k] > 0) { G.stock[k]--; d.full = 100; d.happy = clamp(d.happy + 5); n++; } else out.add(SUPPLIES[k][1].toLowerCase()); });
  log(`🍖 You fed ${n} animal${n > 1 ? 's' : ''} and gave everyone fresh water.${out.size ? ` You ran out of ${[...out].join(' and ')}!` : ''}`, out.size ? 'bad' : 'good'); done();
}
function giveToys() {
  if (G.stock.toys < 1) return nope('You don\'t have any pet toys. Buy a box in the Pet Shop.');
  if (!useTime(1 / 6)) return;
  G.stock.toys--; G.pets.forEach(d => { if (spOf(d) !== 'fish') { d.happy = clamp(d.happy + 20); hearts(d.id); } });
  log('🎾 You handed out new toys: balls, feather wands, chew sticks and bird bells. Everyone is happy!', 'good'); done();
}
function readAbout(id) {
  const d = petById(id); if (!d) return;
  const sp = spOf(d), facts = FACTS[d.kind], n = G.book[d.kind] || 0, cf = CARE[sp], c = G.care[sp] || 0;
  if (n >= facts.length && c >= cf.length) return nope(`You've read everything about ${SP[sp].words}! Check your Animal Book.`);
  if (!useTime(0.25)) return;
  if (n < facts.length) { G.book[d.kind] = n + 1; log(`📖 You read about ${kindName(d.kind)}s: ${facts[n]}`, 'good'); }
  else { G.care[sp] = c + 1; log(`📖 You read a ${SP[sp].word} care book: ${cf[c]}`, 'good'); }
  toast('📖 New fact in your Animal Book!');
  done();
}
function rescue(sp) {
  const S = SP[sp];
  if (G.pets.length >= G.spaces) return nope('All your spaces are full! Find homes for some animals first, or build another space in the Pet Shop.');
  if (G.money < S.vet) return spend(S.vet);
  if (!useTime(0.5)) return;
  spend(S.vet);
  const d = newPet(sp);
  log(`🚐 You took in ${d.name}, a ${kindName(d.kind)}. The vet checked ${him(d)}${sp === 'dog' || sp === 'cat' ? ', gave vaccines and a microchip' : ''} (${money(S.vet)}). ${d.name} ${d.story}.`, 'good');
  selected = d.id; done();
}

// ---------- families: tell them about the animals ----------
function questions(f, d) {
  const sp = spOf(d), q = [];
  if (sp === 'dog' || sp === 'cat') { q.push('energy'); if (f.kids) q.push('kids'); if (f.other) q.push('pets'); }
  if (sp === 'small' || sp === 'bird') q.push('kids');
  if (sp === 'fish' && f.other) q.push('pets');
  return q;
}
function note(d, key) {
  const sp = spOf(d);
  if (key === 'energy') return ENERGY[d.energy][1];
  if (key === 'kids') return sp === 'small' ? (d.kids ? 'likes being held' : 'shy, doesn\'t like being held') : sp === 'bird' ? (d.kids ? 'friendly, steps on your finger' : 'shy') : (d.kids ? 'good with kids' : 'not with little kids');
  return sp === 'fish' ? (d.pets ? 'can share a tank' : 'must live alone') : sp === 'cat' ? (d.pets ? 'OK with dogs' : 'doesn\'t like dogs') : (d.pets ? 'OK with cats' : 'chases cats');
}
function tell(fi, id) {
  const f = G.fams[fi], d = petById(id); if (!f || !d) return;
  if (G.hour + 0.5 > CLOSE) return nope('It\'s closing time! Families will come back tomorrow.');
  const sp = spOf(d), n = esc(d.name);
  const q = (key, text, opts) => `<div class="q"><b>${text}</b><div>${d.knows[key] ? `<span class="chip">📝 Your notes: ${note(d, key)}</span>` : '<span class="chip q">❔ You haven\'t found out yet</span>'}</div>
    <div>${opts.map(([v, l], i) => `<label class="opt"><input type="radio" name="q_${key}" value="${v}" ${i === opts.length - 1 ? 'checked' : ''}> ${l}</label>`).join('')}</div></div>`;
  const idk = ['idk', '🤷 I don\'t know yet'];
  const Q = {
    energy: () => q('energy', `"How much energy does ${n} have?"`, [['calm', '😌 Calm'], ['playful', '🙂 Playful'], ['active', '⚡ Very active'], idk]),
    kids: () => sp === 'small' ? q('kids', `"Does ${n} like being held?"`, [['yes', '🤲 Yes'], ['no', `🙅 No, ${he(d)}'s shy`], idk])
      : sp === 'bird' ? q('kids', `"Is ${n} friendly? Will ${he(d)} step onto our finger?"`, [['yes', '🐦 Yes'], ['no', `🙅 No, ${he(d)}'s shy`], idk])
      : q('kids', `"Is ${n} good with kids?"`, [['yes', '👧 Yes'], ['no', '🙅 Not with little kids'], idk]),
    pets: () => sp === 'fish' ? q('pets', `"We already have fish. Can ${n} share their tank?"`, [['yes', '🐟 Yes'], ['no', `🙅 No, ${he(d)} must live alone`], idk])
      : sp === 'cat' ? q('pets', `"We have a dog. Does ${n} get along with dogs?"`, [['yes', '🐶 Yes'], ['no', '🙅 No'], idk])
      : q('pets', `"We have a cat. Does ${n} get along with cats?"`, [['yes', '🐱 Yes'], ['no', '🙅 No, chases cats'], idk]),
  };
  const asks = questions(f, d), fact = (FACTS[d.kind] || []).slice(0, G.book[d.kind] || 0);
  modal(`<h2>🗣️ Tell the ${esc(f.name)} family about ${n}</h2>
    <canvas class="pic big" data-kind="${d.kind}" data-color="${d.color}" width="240" height="120"></canvas>
    <p>${n} is a ${d.age}-year-old ${sp === 'dog' ? sizeOf(d) + ' ' : ''}${kindName(d.kind)}. ${He(d)} ${d.story}.${d.tricks ? ` ${He(d)} knows ${d.tricks} trick${d.tricks > 1 ? 's' : ''}!` : ''}</p>
    ${asks.length ? '<p class="muted small">The family asks you some questions. Answer honestly! Only say what you really know.</p>' : `<p class="muted small">The family just wants to meet ${n}.</p>`}
    ${asks.map(k => Q[k]()).join('')}
    ${fact.length ? `<label class="opt"><input type="checkbox" id="q_fact"> 📖 Share a fun fact: "${esc(pickR(fact))}"</label>` : `<p class="muted small">📖 Tip: read about ${kindName(d.kind)}s to share fun facts with families.</p>`}`,
    [{ label: 'Cancel', cls: 'alt' }, { label: '🗣️ Tell them', fn: () => tellDone(fi, id) }]);
}
function tellDone(fi, id) {
  const f = G.fams[fi], d = petById(id); if (!f || !d) return;
  const sp = spOf(d), n = esc(d.name);
  const val = k => { const el = document.querySelector(`input[name="q_${k}"]:checked`); return el ? el.value : 'idk'; };
  const truth = { energy: d.energy, kids: d.kids ? 'yes' : 'no', pets: d.pets ? 'yes' : 'no' };
  const asked = questions(f, d), ans = {}; asked.forEach(k => ans[k] = val(k));
  const sharedFact = !!($('#q_fact') || {}).checked;
  const wrong = asked.filter(k => ans[k] !== 'idk' && ans[k] !== truth[k]);
  const idk = asked.filter(k => ans[k] === 'idk');
  useTime(0.5);
  const why = [];
  if (sp === 'dog' || sp === 'cat') {
    if (!{ calm: ['calm'], playful: ['playful', 'calm'], active: ['active', 'playful'] }[f.energy].includes(d.energy)) why.push(`${d.name} is ${ENERGY[d.energy][1]}, but they want a ${ENERGY[f.energy][1]} ${sp}`);
    if (f.kids && !d.kids) why.push(`${d.name} isn't comfortable around little kids`);
    if (f.other && !d.pets) why.push(sp === 'cat' ? `${d.name} doesn't like dogs, and they have a dog` : `${d.name} chases cats, and they have a cat`);
    if (sp === 'dog' && f.home === 'apartment' && sizeOf(d) === 'big') why.push(`${d.name} is a big dog and they live in a small apartment`);
  }
  if ((sp === 'small' || sp === 'bird') && f.kids && !d.kids) why.push(`${d.name} is shy and doesn't like being held, and their kids want a pet to hold`);
  if (sp === 'fish' && f.other && !d.pets) why.push(`${d.name} is a betta and must live alone, but they want a fish for their shared tank`);
  let html;
  if (wrong.length) {
    G.rep = Math.max(0, G.rep - 2);
    const k = wrong[0];
    const real = k === 'energy' ? `is really ${ENERGY[d.energy][1]}` : k === 'kids' ? (d.kids ? 'is actually very friendly' : 'got scared and wiggled away from their kids')
      : sp === 'fish' ? (d.pets ? 'actually can share a tank' : 'chased their fish around the tank') : sp === 'cat' ? (d.pets ? 'actually likes dogs' : 'hissed at their dog') : (d.pets ? 'actually likes cats' : 'really does chase cats');
    html = `<h2>😟 Oops!</h2><p>At the meet-and-greet, the ${esc(f.name)} family found out that ${n} ${real}. That's not what you told them, so they decided to keep looking.</p>
      <p class="lesson">💡 Only tell people what you really know. Spend time with an animal to learn about it before you tell families.</p>`;
    log(`😟 The ${f.name} family left. What you told them about ${d.name} wasn't right.`, 'bad');
    G.fams.splice(fi, 1);
  } else if (idk.length) {
    html = `<h2>🤔 "Can you find out?"</h2><p>The ${esc(f.name)} family says: "Thanks for being honest! Could you find out ${idk.map(k => k === 'energy' ? `how much energy ${n} has` : k === 'kids' ? `if ${he(d)}'s friendly with kids` : sp === 'fish' ? `if ${he(d)} can share a tank` : `if ${he(d)} gets along with ${sp === 'cat' ? 'dogs' : 'cats'}`).join(' and ')}? We'll wait."</p>
      <p class="lesson">💡 ${sp === 'fish' ? 'Watch a fish swim to see how it acts with others.' : sp === 'dog' ? 'Play with a dog to learn its energy, pet it a lot to see if it\'s gentle enough for kids, and walk it to see how it acts with cats.' : sp === 'cat' ? 'Play with a cat to learn its energy, pet it a lot to see if it\'s gentle, and let it meet a calm dog.' : `Spend time with ${n} (${SP[sp].petBtn.replace(/^\S+\s/, '').toLowerCase()}) until ${he(d)} trusts you, and you'll see if ${he(d)}'s friendly.`}</p>`;
  } else if (why.length) {
    f.no = (f.no || []).concat(id); G.rep += 1; G.honest++;
    html = `<h2>🤝 Not the right match</h2><p>You told the truth: ${esc(why[0])}. The ${esc(f.name)} family says: "Thank you for being honest! We'll wait for the right pet."</p>
      <p class="lesson">💡 A good match matters more than a quick adoption. The right family will come for ${n} too!</p>`;
    log(`🤝 You were honest with the ${f.name} family: ${d.name} wasn't the right pet for them.`, 'good');
  } else if (d.happy < 40 || d.clean < 40 || d.full < 25) {
    const need = d.full < 25 ? `${he(d)} looks hungry` : d.clean < 40 ? (sp === 'dog' ? `${he(d)} is muddy and smelly` : sp === 'fish' ? `${his(d)} tank water is cloudy` : sp === 'cat' ? `${his(d)} litter box is dirty` : `${his(d)} cage is messy`) : `${he(d)} looks a little sad and lonely`;
    html = `<h2>💭 Almost!</h2><p>The ${esc(f.name)} family really likes ${n}, but ${need}. "We'll come back after ${he(d)}'s had some care!"</p>
      <p class="lesson">💡 Happy, clean, well-fed animals get adopted. ${d.full < 25 ? 'Feed' : d.clean < 40 ? `Use "${SP[sp].cleanBtn.replace(/^\S+\s/, '')}" for` : 'Play with'} ${n}, then try again.</p>`;
  } else {
    let fee = FEES[d.kind] || 150;
    if (sp === 'dog' && d.kind !== 'dog') fee = 150;
    if (d.young) fee += sp === 'dog' ? 50 : sp === 'cat' ? 30 : 5;
    fee += d.tricks * 10;
    if (d.happy >= 80 && d.clean >= 80) fee += sp === 'dog' || sp === 'cat' ? 10 : 5;
    const kit = G.stock.kit > 0; if (kit) { G.stock.kit--; fee += sp === 'dog' || sp === 'cat' ? 20 : 10; }
    const tip = sharedFact ? 10 : 0;
    earn(fee + tip); G.adopted++; G.rep += 2; G.kindsAdopted[sp] = (G.kindsAdopted[sp] || 0) + 1;
    G.tails.unshift({ name: d.name, kind: d.kind, color: d.color, fam: f.name, day: G.day }); G.tails.length = Math.min(G.tails.length, 30);
    G.pets = G.pets.filter(x => x.id !== id); G.fams.splice(fi, 1);
    if (selected === id) selected = null;
    log(`🏡 The ${f.name} family adopted ${d.name}! You earned ${money(fee + tip)}.`, 'good');
    const joy = { dog: `${n} is wagging so hard ${his(d)} whole body wiggles!`, cat: `${n} purred the whole time in ${his(d)} carrier.`, small: `${n} is snuggled in a little travel box with some hay.`,
      fish: `${n} is going home in a bag of water inside a cozy box, to a big new tank.`, bird: `${n} whistled a happy song all the way to the car.` }[sp];
    html = `<h2>🏡 ${n} found a forever home!</h2>
      <canvas class="pic big" data-kind="${d.kind}" data-color="${d.color}" width="240" height="120"></canvas>
      <p>The ${esc(f.name)} family is taking ${n} home to ${HOMES[f.home][1]}${f.kids ? ' with their kids' : ''}. ${joy}</p>
      <p>Adoption fee: <b>${money(fee)}</b>${kit ? ' (with a take-home kit)' : ''}${tip ? ` + <b>$10</b> tip for teaching them a fun fact` : ''}.</p>
      <p class="lesson">💡 Adoption fees help pay for vet checkups${sp === 'dog' || sp === 'cat' ? ', vaccines and microchips' : ''}, and for food for the animals still waiting.</p>`;
  }
  done();
  modal(html);
}

// ---------- quiz from a visiting school class ----------
function quiz() {
  if (G.quizToday >= 3) return nope('The school classes have all gone home. More will visit tomorrow!');
  if (!useTime(0.25)) return;
  const [st, ok, why] = pickR(QUIZ);
  const answer = a => {
    G.quizToday++;
    if (a === ok) { G.quizRight++; earn(5); log(`🎒 You answered a school class's question right! Their teacher gave a $5 donation.`, 'good'); done(); modal(`<h2>🎉 Right!</h2><p>${esc(why)}</p><p>The class gave your center a <b>$5</b> donation.</p>`); }
    else { log('🎒 A school class asked you a question. You learned something new!'); done(); modal(`<h2>🤓 Good try!</h2><p>That one is <b>${ok ? 'true' : 'false'}</b>. ${esc(why)}</p><p class="muted">Now you know! Reading about animals helps.</p>`); }
  };
  modal(`<h2>🎒 A school class is visiting!</h2><p>A kid raises a hand and asks: <b>"Is this true or false?"</b></p><p class="q" style="font-size:19px">"${esc(st)}"</p>`,
    [{ label: '✅ True', fn: () => answer(true) }, { label: '❌ False', fn: () => answer(false) }]);
}

// ---------- the Pet Shop ----------
function buy(k) {
  const [icon, name, price, n, unit] = SUPPLIES[k];
  if (k === 'brush' && G.stock.brush) return nope('You already have a pet brush.');
  if (k === 'bed' && G.stock.bed >= G.spaces) return nope('Every space already has a bed!');
  if (!spend(price)) return;
  const key = SUPPLIES[k][6] || k;
  G.stock[key] += n;
  log(`${icon} You bought ${name.toLowerCase()}. Now you have ${G.stock[key]} ${unit}.`); toast(`${icon} Bought ${name}!`); done();
}
function upgrade(k) {
  const [icon, name, price] = UPGRADES[k];
  if (k === 'space' ? G.spaces >= 12 : G.up[k]) return nope('You already have that!');
  if (!spend(price)) return;
  if (k === 'space') G.spaces++; else G.up[k] = true;
  log(`${icon} ${name}: done! ${k === 'space' ? `Now you have room for ${G.spaces} animals.` : ''}`, 'good'); toast(`${icon} ${name}!`); done();
}

// ---------- goals ----------
const GOALS = [
  ['first', '🏡', 'Forever Home', 'Help your first pet get adopted.', () => G.adopted >= 1],
  ['five', '🐾', 'Matchmaker', 'Help 5 pets get adopted.', () => G.adopted >= 5],
  ['ten', '🌟', 'Super Matchmaker', 'Help 10 pets get adopted.', () => G.adopted >= 10],
  ['twentyfive', '🏆', 'Rescue Hero', 'Help 25 pets get adopted.', () => G.adopted >= 25],
  ['allkinds', '🌈', 'Every Kind of Friend', 'Find homes for a dog, a cat, a small pet, a fish and a bird.', () => Object.keys(SP).every(k => G.kindsAdopted[k])],
  ['honest', '🤝', 'Honest Helper', 'Tell 5 families the truth when a pet wasn\'t right for them.', () => G.honest >= 5],
  ['facts', '📖', 'Animal Expert', 'Learn 20 facts in your Animal Book.', () => factCount() >= 20],
  ['quiz', '🎒', 'Great Teacher', 'Answer 10 school class questions right.', () => G.quizRight >= 10],
  ['tricks', '🦴', 'Dog Trainer', 'Teach a dog all 4 tricks.', () => G.pets.some(d => d.tricks >= 4) || G.goals.tricks],
  ['money', '💵', 'Thriving Center', 'Earn $1,000 from adoptions and donations.', () => G.earned >= 1000],
  ['stars', '⭐', 'Five-Star Center', 'Get 5 stars.', () => stars() >= 5],
  ['upgrades', '🏗️', 'Dream Center', 'Buy every upgrade in the Pet Shop.', () => Object.keys(UPGRADES).every(k => k === 'space' || G.up[k])],
];
function checkGoals() { GOALS.forEach(([id, icon, name, , test]) => { if (!G.goals[id] && test()) { G.goals[id] = G.day; log(`🏆 Goal reached: ${icon} ${name}!`, 'good'); toast(`🏆 Goal: ${icon} ${name}!`); } }); }
const factCount = () => Object.entries(G.book).reduce((t, [, n]) => t + n, 0) + Object.values(G.care).reduce((t, n) => t + n, 0);
const stars = () => Math.min(5, 1 + Math.floor(G.rep / 6));

// ---------- drawing the room ----------
let fx = [], fxRaf = 0, spots = [];
const noMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
function hearts(id) { if (noMotion) return; fx.push({ id, t: performance.now() }); if (!fxRaf) fxRaf = requestAnimationFrame(animate); }
function animate() { drawScene(); fx = fx.filter(f => performance.now() - f.t < 1300); fxRaf = fx.length ? requestAnimationFrame(animate) : 0; if (!fx.length) drawScene(); }
function drawScene() {
  const cv = $('#scene'); if (!cv || !G) return;
  const W = 1000, H = 420, c = cv.getContext('2d');
  if (cv.width !== W * 2) { cv.width = W * 2; cv.height = H * 2; }
  c.setTransform(2, 0, 0, 2, 0, 0);
  const night = G.hour >= 18;
  // wall and floor
  const wg = c.createLinearGradient(0, 0, 0, 250); wg.addColorStop(0, night ? '#e9d3b8' : '#ffe9cf'); wg.addColorStop(1, night ? '#dcbf9c' : '#ffd9ad');
  c.fillStyle = wg; c.fillRect(0, 0, W, 250);
  c.fillStyle = '#f4b183'; c.fillRect(0, 236, W, 14);
  const fg = c.createLinearGradient(0, 250, 0, H); fg.addColorStop(0, '#e2c49c'); fg.addColorStop(1, '#c9a374');
  c.fillStyle = fg; c.fillRect(0, 250, W, H - 250);
  c.strokeStyle = 'rgba(120,80,40,.18)'; c.lineWidth = 1; for (let x = -200; x < W; x += 70) { c.beginPath(); c.moveTo(x, 250); c.lineTo(x + 120, H); c.stroke(); }
  // windows show the time of day
  [[40, 30], [870, 30]].forEach(([x, y]) => {
    const sky = c.createLinearGradient(0, y, 0, y + 80); const h = G.hour;
    sky.addColorStop(0, h >= 18 ? '#3f51b5' : h >= 16 ? '#ffb74d' : '#81d4fa'); sky.addColorStop(1, h >= 18 ? '#9575cd' : h >= 16 ? '#ffe0b2' : '#e1f5fe');
    c.fillStyle = '#fff'; rrect(c, x - 6, y - 6, 102, 92, 8); c.fill();
    c.fillStyle = sky; c.fillRect(x, y, 90, 80);
    if (h < 18) { c.fillStyle = '#ffeb3b'; c.beginPath(); c.arc(x + 66, y + 22 + (h - 8) * 3, 10, 0, Math.PI * 2); c.fill(); } else { c.fillStyle = '#fff9c4'; c.beginPath(); c.arc(x + 64, y + 22, 9, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = '#7cb342'; c.fillRect(x, y + 62, 90, 18);
    c.fillStyle = '#fff'; c.fillRect(x + 43, y, 4, 80); c.fillRect(x, y + 38, 90, 4);
  });
  // the sign
  const title = G.center.toUpperCase();
  c.font = '800 22px "Baloo 2", system-ui, sans-serif'; const tw = Math.min(560, c.measureText(title).width + 70);
  c.fillStyle = '#ef6c00'; rrect(c, W / 2 - tw / 2, 18, tw, 44, 12); c.fill();
  c.fillStyle = 'rgba(0,0,0,.15)'; rrect(c, W / 2 - tw / 2, 56, tw, 6, 4); c.fill();
  txt(c, '🐾 ' + title, W / 2, 41, '#fff', 22, 800);
  if (G.up.sign) txt(c, 'ADOPT, DON\'T SHOP ❤️', W / 2, 78, '#c2185b', 13, 800);
  // a rug, the front desk and a toy basket on the floor
  c.fillStyle = '#ffab91'; c.beginPath(); c.ellipse(W / 2, 372, 190, 26, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#fff3e0'; c.lineWidth = 3; c.beginPath(); c.ellipse(W / 2, 372, 168, 19, 0, 0, Math.PI * 2); c.stroke();
  c.fillStyle = 'rgba(0,0,0,.14)'; c.beginPath(); c.ellipse(115, 408, 95, 9, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#8d6e63'; rrect(c, 25, 330, 180, 76, 8); c.fill();
  c.fillStyle = '#a1887f'; rrect(c, 18, 322, 194, 14, 5); c.fill();
  c.fillStyle = '#37474f'; rrect(c, 120, 286, 54, 36, 4); c.fill(); c.fillStyle = '#80deea'; c.fillRect(124, 290, 46, 27);
  c.fillStyle = '#ef6c00'; rrect(c, 52, 352, 126, 30, 6); c.fill(); txt(c, 'ADOPT ❤️', 115, 367.5, '#fff', 15, 800);
  c.fillStyle = '#e91e63'; c.beginPath(); c.arc(70, 314, 9, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(0,0,0,.14)'; c.beginPath(); c.ellipse(900, 404, 60, 7, 0, 0, Math.PI * 2); c.fill();
  [['#43a047', 870, 368], ['#fdd835', 900, 362], ['#1e88e5', 928, 370]].forEach(([col, x, y]) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, 12, 0, Math.PI * 2); c.fill(); });
  c.fillStyle = '#c9a06a'; rrect(c, 850, 372, 100, 32, 8); c.fill();
  c.strokeStyle = '#a07040'; c.lineWidth = 2; for (let k = 860; k < 950; k += 12) { c.beginPath(); c.moveTo(k, 374); c.lineTo(k, 402); c.stroke(); }
  // the spaces
  const n = G.spaces, perRow = n <= 6 ? n : Math.ceil(n / 2), rows = n <= 6 ? 1 : 2;
  const sw = Math.min(150, (W - 60) / perRow - 10), sh = rows === 1 ? 150 : 104;
  spots = [];
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / perRow), col = i % perRow, inRow = r === rows - 1 ? n - perRow * (rows - 1) : perRow;
    const x0 = W / 2 - (inRow * (sw + 10) - 10) / 2 + col * (sw + 10), y0 = rows === 1 ? 140 : 108 + r * (sh + 34);
    const d = G.pets[i], sp = d ? spOf(d) : null, cage = sp === 'small' || sp === 'bird' || sp === 'fish';
    spots.push({ x: x0, y: y0, w: sw, h: sh, id: d ? d.id : null });
    c.fillStyle = 'rgba(0,0,0,.12)'; c.beginPath(); c.ellipse(x0 + sw / 2, y0 + sh + 4, sw / 2, 6, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = d ? '#fff3e0' : '#f1e2cf'; rrect(c, x0, y0, sw, sh, 8); c.fill();
    if (d && selected === d.id) { c.strokeStyle = '#e91e63'; c.lineWidth = 4; rrect(c, x0 - 2, y0 - 2, sw + 4, sh + 4, 10); c.stroke(); }
    if (d && cage) { c.fillStyle = '#a1887f'; rrect(c, x0 + 6, y0 + sh - 22, sw - 12, 18, 4); c.fill(); }
    else if (d && G.stock.bed > i) { c.fillStyle = '#7e57c2'; c.beginPath(); c.ellipse(x0 + sw / 2, y0 + sh - 12, sw * 0.36, 9, 0, 0, Math.PI * 2); c.fill(); }
    const s = sh / 140;
    if (d) {
      const base = sp, fy = cage ? y0 + sh - 22 : y0 + sh - 12;
      drawPetAt(c, { kind: d.kind, color: d.color, happy: d.happy, clean: d.clean, name: '' }, base === 'dog' || base === 'cat' ? x0 + sw / 2 - 12 * s : x0 + sw / 2, base === 'bird' ? fy - 16 * s : fy, (base === 'fish' ? 1.5 : base === 'small' ? 1.3 : 1.15) * s, true);
      if (!cage) { c.strokeStyle = 'rgba(110,120,130,.75)'; c.lineWidth = 2; for (let j = 8; j < sw; j += 14) { c.beginPath(); c.moveTo(x0 + j, y0 + 4); c.lineTo(x0 + j, y0 + sh); c.stroke(); } }
      // name tag (the "kennel card")
      c.font = '800 12px Nunito, system-ui, sans-serif'; const nw = c.measureText(d.name).width + 18;
      c.fillStyle = '#e91e63'; rrect(c, x0 + sw / 2 - nw / 2, y0 - 12, nw, 20, 6); c.fill();
      txt(c, d.name, x0 + sw / 2, y0 - 1.5, '#fff', 12, 800);
      if (d.full < 25) txt(c, '🍖?', x0 + sw - 16, y0 + 18, '#c62828', 14, 800);
    } else {
      c.setLineDash([6, 5]); c.strokeStyle = '#d7b993'; c.lineWidth = 2; rrect(c, x0 + 3, y0 + 3, sw - 6, sh - 6, 7); c.stroke(); c.setLineDash([]);
      txt(c, 'empty', x0 + sw / 2, y0 + sh / 2, '#b48d62', 13, 800);
    }
  }
  // floating hearts
  const now = performance.now();
  fx.forEach(f => {
    const sp = spots.find(p => p.id === f.id); if (!sp) return;
    const k = (now - f.t) / 1300;
    for (let j = 0; j < 3; j++) { c.globalAlpha = Math.max(0, 1 - k); txt(c, '❤️', sp.x + sp.w / 2 - 20 + j * 20, sp.y + sp.h * 0.4 - k * 60 - j * 8, '#e91e63', 18, 800); }
    c.globalAlpha = 1;
  });
  if (night) { c.fillStyle = 'rgba(30,20,60,.18)'; c.fillRect(0, 0, W, H); }
}
function drawPics(root = document) {
  root.querySelectorAll('canvas.pic').forEach(cv => {
    if (cv.dataset.done) return; cv.dataset.done = 1;
    const w = +cv.getAttribute('width'), h = +cv.getAttribute('height'), c = cv.getContext('2d'), kind = cv.dataset.kind, base = PET_TYPES[kind].base;
    cv.width = w * 2; cv.height = h * 2; c.scale(2, 2);
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#fff4e0'); g.addColorStop(0.72, '#ffe6c7'); g.addColorStop(0.72, '#e2c49c'); g.addColorStop(1, '#c9a374');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const s = h / 90 * (base === 'fish' || base === 'bird' ? 1.3 : base === 'small' ? 1.2 : 1);
    drawPetAt(c, { kind, color: cv.dataset.color, happy: cv.dataset.sad === '1' ? 10 : 90, clean: 100, name: '' }, base === 'dog' || base === 'cat' ? w / 2 - 14 * s : w / 2, h * (base === 'bird' ? 0.7 : 0.82), s, true);
  });
}

// ---------- the screens ----------
const btn = (label, fn, cls = '', dis = false) => `<button class="btn ${cls}" ${dis ? 'disabled' : ''} onclick="${fn}">${label}</button>`;
const meter = (v, label) => `<span>${label}</span><div class="bar"><i class="${v < 25 ? 'low' : v < 50 ? 'mid' : ''}" style="width:${v}%"></i></div>`;
function petCard(d) {
  const kn = d.knows, sp = spOf(d), S = SP[sp], chips = [];
  if (sp === 'dog') chips.push(`📏 ${sizeOf(d)}`);
  if (sp === 'dog' || sp === 'cat') chips.push(kn.energy ? `${ENERGY[d.energy][0]} ${ENERGY[d.energy][1]}` : '?energy');
  if (sp !== 'fish') chips.push(kn.kids ? `${d.kids ? '👧' : '🙅'} ${note(d, 'kids')}` : sp === 'dog' || sp === 'cat' ? '?kids' : '?friendly');
  if (sp === 'dog' || sp === 'cat' || sp === 'fish') chips.push(kn.pets ? `${d.pets ? (sp === 'fish' ? '🐟' : sp === 'cat' ? '🐶' : '🐱') : '🙅'} ${note(d, 'pets')}` : sp === 'fish' ? '?tank mates' : sp === 'cat' ? '?dogs' : '?cats');
  const b = [];
  if (S.petBtn) b.push(btn(S.petBtn, `PAC.care(${d.id},'pet')`));
  if (S.playBtn) b.push(btn(S.playBtn, `PAC.care(${d.id},'play')`));
  if (sp === 'dog') b.push(btn(d.walked ? '✅ Walked' : '🦮 Walk', `PAC.care(${d.id},'walk')`, d.walked ? 'alt' : ''));
  if (sp === 'cat' && !kn.pets) b.push(btn('🐕 Meet a calm dog', `PAC.care(${d.id},'meetdog')`));
  if (sp === 'fish') b.push(btn('👀 Watch them swim', `PAC.care(${d.id},'watch')`));
  b.push(btn(sp === 'fish' ? '🐠 Feed a pinch' : '🍖 Feed', `PAC.care(${d.id},'feed')`, 'alt'), btn(S.cleanBtn, `PAC.care(${d.id},'clean')`, 'alt'));
  if ((sp === 'dog' || sp === 'cat') && G.stock.brush) b.push(btn('🪮 Brush', `PAC.care(${d.id},'brush')`, 'alt'));
  if (sp === 'dog' && d.tricks < TRICKS.length) b.push(btn(`🦴 Teach "${TRICKS[d.tricks]}"`, `PAC.care(${d.id},'trick')`, 'alt'));
  b.push(btn('📖 Read about them', `PAC.readAbout(${d.id})`, 'alt'));
  return `<div class="card pet" id="pet-${d.id}">
    <canvas class="pic" data-kind="${d.kind}" data-color="${d.color}" data-sad="${d.happy < 30 ? 1 : 0}" width="200" height="100" aria-label="${esc(d.name)} the ${kindName(d.kind)}"></canvas>
    <div class="head"><b>${PET_TYPES[d.kind].icon} ${esc(d.name)} ${d.boy ? '♂' : '♀'}</b><span class="muted small">${d.age} yr${d.age > 1 ? 's' : ''}${d.young ? ' · ' + S.young : ''}</span></div>
    <div class="muted small">${kindName(d.kind)}${d.tricks ? ` · knows: ${TRICKS.slice(0, d.tricks).join(', ')}` : ''}</div>
    <div class="chips">${chips.map(x => `<span class="chip ${x[0] === '?' ? 'q' : ''}">${x[0] === '?' ? '❔ ' + x.slice(1) + '?' : x}</span>`).join('')}</div>
    <div class="bars">${meter(d.full, '🍖 Food')}${meter(d.happy, '😊 Happy')}${meter(d.clean, sp === 'fish' ? '💧 Water' : sp === 'dog' ? '🧽 Clean' : sp === 'cat' ? '🧽 Litter' : '🧽 Cage')}${sp === 'fish' ? '' : meter(d.trust, '🤝 Trust')}</div>
    <div class="row">${b.join('')}</div></div>`;
}
function viewAnimals() {
  const groups = Object.keys(SP).map(sp => [sp, G.pets.filter(d => spOf(d) === sp)]).filter(([, l]) => l.length);
  return `<div class="grid two">
      <div class="card"><h3>🚐 Take in a rescue animal</h3><p class="muted small">The vet checks each new animal. You have ${G.pets.length} of ${G.spaces} spaces filled.</p>
        <div class="row">${Object.entries(SP).map(([sp, s]) => btn(`${s.icon} ${cap(s.word)} (${money(s.vet)})`, `PAC.rescue('${sp}')`, 'alt', G.pets.length >= G.spaces)).join('')}</div></div>
      <div class="card"><h3>📰 What happened</h3><ul class="log">${G.log.slice(0, 5).map(l => `<li class="${l.kind}">${l.text}</li>`).join('') || '<li>Nothing yet!</li>'}</ul></div>
    </div>
    ${groups.length ? groups.map(([sp, l]) => `<div class="sect"><h2>${SP[sp].icon} ${cap(SP[sp].words)}</h2></div><div class="grid">${l.map(petCard).join('')}</div>`).join('') : '<p class="card">No animals right now. Take in a rescue animal!</p>'}`;
}
function viewFamilies() {
  if (!G.fams.length) return '<div class="card"><h3>No families right now</h3><p>New families come every morning. Get more ⭐ stars, or buy the big sign in the Pet Shop, and more families will come!</p></div>';
  return `<p class="muted">Pick a pet to show each family. Answer their questions honestly!</p><div class="grid two">${G.fams.map((f, i) => {
    const S = SP[f.sp], no = f.no || [], pets = G.pets.filter(d => spOf(d) === f.sp && !no.includes(d.id)), wait = G.day - f.day;
    const nos = G.pets.filter(d => no.includes(d.id));
    const want = {
      dog: `We'd love a <b>${ENERGY[f.energy][1]}</b> dog."${f.kids ? ' We have <b>kids</b> 👧👦.' : ''}${f.other ? ' We have a <b>cat</b> 🐱.' : ''}${f.home === 'apartment' ? ' Our place is small, so <b>no big dogs</b>.' : ''}`,
      cat: `We'd love a <b>${ENERGY[f.energy][1]}</b> cat."${f.kids ? ' We have <b>kids</b> 👧👦.' : ''}${f.other ? ' We have a <b>dog</b> 🐶.' : ''}`,
      small: `We'd love a hamster, guinea pig or rabbit${f.kids ? ' that our <b>kids can hold</b> 👧👦' : ''}."`,
      fish: `We'd love a fish${f.other ? ' to join the <b>other fish in our tank</b> 🐟' : ' for our new tank'}."`,
      bird: `We'd love a bird that sings${f.kids ? ', and is <b>friendly with our kids</b> 👧👦' : ''}."`,
    }[f.sp];
    return `<div class="card"><h3>${S.icon} The ${esc(f.name)} family</h3><p class="muted small">Wants a ${S.word} · ${wait ? `waiting ${wait} day${wait > 1 ? 's' : ''} (they'll leave after 3)` : 'came today'}</p>
      <p>"We live in ${HOMES[f.home][0]} ${HOMES[f.home][1]}. ${want}</p>
      <div class="row">${pets.map(d => btn(`Show ${esc(d.name)}`, `PAC.tell(${i},${d.id})`, 'alt')).join('') || `<span class="muted">${nos.length ? `No other ${S.words} to show them yet. Take in a rescue ${S.word}!` : `No ${S.words} here right now. Take in a rescue ${S.word}!`}</span>`}</div>
      ${nos.length ? `<p class="small muted">🤝 Not a match for them: ${nos.map(d => esc(d.name)).join(', ')}</p>` : ''}</div>`;
  }).join('')}</div>`;
}
function viewShop() {
  const supply = Object.entries(SUPPLIES).map(([k, [icon, name, price, , unit, about, key]]) => `<div class="card shopitem"><div class="head row" style="justify-content:space-between"><b>${icon} ${name}</b><span class="price">${money(price)}</span></div>
    <p class="small muted">${about} <b>You have ${G.stock[key || k]}${k === 'brush' ? '' : ' ' + unit}.</b></p>${btn('Buy', `PAC.buy('${k}')`, '', G.money < price)}</div>`).join('');
  const ups = Object.entries(UPGRADES).map(([k, [icon, name, price, about]]) => { const have = k === 'space' ? G.spaces >= 12 : G.up[k];
    return `<div class="card shopitem"><div class="row" style="justify-content:space-between"><b>${icon} ${name}</b><span class="price">${money(price)}</span></div><p class="small muted">${about}${k === 'space' ? ` You have ${G.spaces}.` : ''}</p>${have ? '<span class="chip">✅ You have it</span>' : btn('Buy', `PAC.upgrade('${k}')`, '', G.money < price)}</div>`; }).join('');
  return `<div class="sect"><h2>🛒 Happy Paws Pet Shop</h2><span class="muted">You have ${money(G.money)} to spend.</span></div>
    <h3>🍖 Food & supplies</h3><div class="grid">${supply}</div>
    <div class="sect"><h3>🏗️ Upgrades for your center</h3></div><div class="grid">${ups}</div>`;
}
function viewBook() {
  const facts = Object.entries(G.book).flatMap(([k, n]) => FACTS[k].slice(0, n).map(f => `<li><b>${kindName(k)}:</b> ${esc(f)}</li>`))
    .concat(Object.entries(G.care).flatMap(([sp, n]) => CARE[sp].slice(0, n).map(f => `<li><b>${SP[sp].icon} ${cap(SP[sp].word)} care:</b> ${esc(f)}</li>`)));
  const all = Object.values(FACTS).reduce((t, l) => t + l.length, 0) + Object.values(CARE).reduce((t, l) => t + l.length, 0);
  return `<div class="grid two">
    <div class="card"><h3>📖 My Animal Book <span class="muted small">· ${facts.length} of ${all} facts</span></h3>${facts.length ? `<ul class="facts">${facts.join('')}</ul>` : '<p class="muted">Tap "📖 Read about them" on any animal to learn real facts. You can share them with families for a tip!</p>'}</div>
    <div class="card"><h3>🎒 School class visit</h3><p>Classes visit to learn about animals. Answer a kid's true-or-false question, and if you're right, their teacher gives a $5 donation. (${3 - G.quizToday} more visits today)</p>${btn('🎒 Answer a question (15 min)', 'PAC.quiz()', '', G.quizToday >= 3)}
      <h3 style="margin-top:14px">📸 Happy Tails</h3>${G.tails.length ? G.tails.slice(0, 12).map(h => `<div>${PET_TYPES[h.kind].icon} <b>${esc(h.name)}</b> went home with the ${esc(h.fam)} family <span class="muted small">(day ${h.day})</span></div>`).join('') : '<p class="muted">No adoptions yet. You can do it!</p>'}</div>
  </div>`;
}
function viewGoals() {
  const n = GOALS.filter(([id]) => G.goals[id]).length;
  return `<div class="sect"><h2>🏆 Goals</h2><span class="muted">${n} of ${GOALS.length} done</span></div><div class="grid">${GOALS.map(([id, icon, name, desc]) => `<div class="card goal ${G.goals[id] ? 'done' : ''}"><span class="gi">${icon}</span><div><b>${name}</b><div class="small muted">${desc}</div></div></div>`).join('')}</div>
    <div class="card" style="margin-top:14px"><h3>📊 Your center</h3><p>🏡 ${G.adopted} pets adopted · 💵 ${money(G.earned)} earned · 🤝 ${G.honest} honest answers · ⭐ ${stars()} stars · 📅 Day ${G.day}</p>
    <p class="small muted">Want to start over? ${btn('Start a new center', 'PAC.restart()', 'alt')}</p></div>`;
}
const TABS = [['animals', '🐾 Animals'], ['families', '👨‍👩‍👧 Families'], ['shop', '🛒 Pet Shop'], ['book', '📖 Learn'], ['goals', '🏆 Goals']];
function render() {
  if (!G) return;
  $('#cname').textContent = G.center;
  $('#owner').textContent = `Run by ${G.name}`;
  document.title = G.center;
  $('#stats').innerHTML = `<span class="stat">📅 Day <b>${G.day}</b></span><span class="stat">💵 <b>${money(G.money)}</b></span><span class="stat">${'⭐'.repeat(stars())}${'☆'.repeat(5 - stars())}</span><span class="stat">🏡 <b>${G.adopted}</b> adopted</span>`;
  const late = G.hour >= CLOSE - 0.01;
  $('#stagebar').innerHTML = `<span class="clock">🕗 ${clock(G.hour)}${late ? ' · closing time!' : ''}</span>${btn('🍖 Feed everyone', 'PAC.feedAll()')}${btn('🎾 Hand out toys', 'PAC.giveToys()', 'alt')}${btn('🌙 Close for the night', 'PAC.night()', late ? 'night' : 'alt night')}`;
  const counts = { families: G.fams.length };
  $('#tabs').innerHTML = TABS.map(([id, label]) => `<button class="tab ${tab === id ? 'on' : ''}" onclick="PAC.setTab('${id}')">${label}${counts[id] ? `<span class="n">${counts[id]}</span>` : ''}</button>`).join('');
  $('#view').innerHTML = { animals: viewAnimals, families: viewFamilies, shop: viewShop, book: viewBook, goals: viewGoals }[tab]();
  drawPics($('#view'));
  drawScene();
}

// ---------- starting ----------
function setup() {
  modal(`<h2>🐾 Welcome to your own Pet Adoption Center!</h2>
    <p>Rescue animals need loving homes, and you're in charge! Take care of dogs, cats, hamsters, guinea pigs, rabbits, fish and birds. Get to know each one, then help families find the right pet.</p>
    <label class="field">Your name<input id="f_name" maxlength="16" placeholder="Type your name"></label>
    <label class="field">Name your center<input id="f_center" maxlength="28" value="Forever Friends"></label>`,
    [{ label: '🐾 Open my center!', fn: () => {
      const name = ($('#f_name').value || '').trim() || 'You', center = ($('#f_center').value || '').trim() || 'Forever Friends';
      G = fresh(name, center);
      ['dog', 'dog', 'cat', 'small'].forEach(sp => newPet(sp));
      G.fams = [newFamily(), newFamily()];
      Object.assign(G.stock, { food: 10, catfood: 8, pellets: 8, flakes: 20, seed: 8, shampoo: 3, litter: 3, bedding: 3, conditioner: 2, treats: 5 });
      log(`🐾 You opened ${center}! 2 dogs, a cat and a small pet moved in. The town gave you some food to start.`, 'good');
      done();
      modal(`<h2>🐾 How to play</h2><ul>
        <li>🍖 <b>Feed</b> everyone each morning, and keep them clean.</li>
        <li>🤚 <b>Pet, play and walk</b> the animals. That's how you learn about them (look for the ❔ marks).</li>
        <li>👨‍👩‍👧 Go to <b>Families</b> and show them a pet. Answer their questions <b>honestly</b>.</li>
        <li>💵 When it's a good match, they <b>adopt</b> and pay the fee. Spend it in the <b>Pet Shop</b>.</li>
        <li>🌙 At 8 PM, <b>close for the night</b> to start a new day.</li></ul>`);
    } }]);
  setTimeout(() => { const i = $('#f_name'); if (i) i.focus(); }, 50);
}
function restart() {
  modal('<h2>Start a new center?</h2><p>All your animals, money and goals will be gone.</p>', [{ label: 'Keep playing', cls: 'alt' }, { label: 'Start over', fn: () => { try { localStorage.removeItem(SAVE); } catch (e) { /* ignore */ } G = null; setup(); } }]);
}
$('#scene').addEventListener('click', e => {
  if (!G) return;
  const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 1000, y = (e.clientY - r.top) / r.height * 420;
  const s = spots.find(p => x >= p.x && x <= p.x + p.w && y >= p.y - 14 && y <= p.y + p.h);
  if (!s || !s.id) return;
  selected = s.id; tab = 'animals'; render();
  const el = document.getElementById('pet-' + s.id);
  if (el) { el.scrollIntoView({ behavior: noMotion ? 'auto' : 'smooth', block: 'center' }); el.classList.add('flash'); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#modal').classList.contains('open') && $('#mbtns').children.length > 1) $('#modal').classList.remove('open'); });

window.PAC = { care, readAbout, rescue, tell, feedAll, giveToys, buy, upgrade, quiz, restart, night: closeForNight, setTab: t => { tab = t; render(); } };
G = load();
if (G) render(); else setup();
if (document.fonts) document.fonts.ready.then(() => drawScene());
}
