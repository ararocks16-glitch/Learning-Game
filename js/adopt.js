// ===================== YOUR OWN PET ADOPTION CENTER =====================
// You run "Forever Friends Pet Adoption Center". Rescue dogs, cats, small pets (hamsters, guinea pigs, rabbits), fish and birds
// live there. You pet them, play, walk, clean and feed them, and get to know each animal. Families come in looking for a pet:
// you tell them honestly about the animals, and when one is a good match, the family adopts it and pays the adoption fee.
// Buy supplies (food, litter, bedding, fish flakes, bird seed, shampoo, toys, beds) at Happy Paws Pet Shop. Loads after wallet.js.
// (The list of animals is still saved as S.adopt.dogs so older saved games keep working.)

// ---------- the 5 kinds of animals ----------
const AD_SP = {
  dog:   { icon: '🐶', word: 'dog', words: 'dogs', young: 'puppy', kinds: ['dog', 'dog', 'dog', 'lab', 'golden', 'beagle', 'shepherd', 'poodle', 'bulldog', 'dachshund', 'husky', 'chihuahua', 'corgi'],
           food: 'food', clean: 'shampoo', cleanBtn: '🛁 Bath', petBtn: '🤚 Pet', playBtn: '🎾 Play', other: 'cat', vet: 25, odds: 0.34 },
  cat:   { icon: '🐱', word: 'cat', words: 'cats', young: 'kitten', kinds: ['cat', 'cat', 'cat', 'cat', 'siamese', 'persian', 'mainecoon', 'ragdoll'],
           food: 'catfood', clean: 'litter', cleanBtn: '🧹 Clean litter box', petBtn: '🤚 Pet', playBtn: '🪶 Feather wand', other: 'dog', vet: 25, odds: 0.26 },
  small: { icon: '🐹', word: 'small pet', words: 'small pets', young: 'baby', kinds: ['hamster', 'hamster', 'guinea', 'guinea', 'rabbit'],
           food: 'pellets', clean: 'bedding', cleanBtn: '🧹 Clean the cage', petBtn: '🤲 Hold gently', playBtn: '🎉 Play time', vet: 10, odds: 0.16 },
  fish:  { icon: '🐠', word: 'fish', words: 'fish', kinds: ['fish', 'fish', 'betta'],
           food: 'flakes', clean: 'conditioner', cleanBtn: '🫧 Clean the tank', other: 'fish', vet: 5, odds: 0.12 },
  bird:  { icon: '🐦', word: 'bird', words: 'birds', young: 'baby', kinds: ['cockatiel', 'canary', 'cockatiel'],
           food: 'seed', clean: 'bedding', cleanBtn: '🧹 Clean the cage', petBtn: '🎵 Talk & whistle', playBtn: '🔔 Bird toys', vet: 10, odds: 0.12 },
};
const AD_FEES = { dog: 90, cat: 60, siamese: 120, persian: 120, mainecoon: 120, ragdoll: 120, hamster: 20, guinea: 35, rabbit: 50, fish: 10, betta: 15, canary: 30, cockatiel: 60 };
const AD_KIND_NAMES = { cat: 'Mixed-Breed Cat' };

const AD_NAMES = {
  pet: ['Max', 'Luna', 'Bella', 'Charlie', 'Coco', 'Biscuit', 'Peanut', 'Pepper', 'Ziggy', 'Mochi', 'Rocky', 'Daisy', 'Nugget', 'Sunny', 'Pickles', 'Oreo', 'Waffles', 'Pumpkin', 'Shadow', 'Noodle',
    'Buddy', 'Rosie', 'Teddy', 'Maple', 'Scout', 'Hazel', 'Bear', 'Lucy', 'Milo', 'Ginger', 'Duke', 'Penny', 'Toby', 'Willow', 'Ollie', 'Cookie', 'Bingo', 'Lady', 'Jasper', 'Honey', 'Whiskers', 'Mittens', 'Smokey', 'Tiger', 'Cleo', 'Felix'],
  small: ['Peanut', 'Nugget', 'Mochi', 'Biscuit', 'Cinnamon', 'Pip', 'Hazel', 'Clover', 'Squeak', 'Button', 'Marshmallow', 'Acorn', 'Cocoa', 'Popcorn', 'Bean'],
  fish: ['Bubbles', 'Goldie', 'Finn', 'Splash', 'Sunny', 'Coral', 'Blue', 'Flash', 'Pebble', 'Ripple', 'Sparkle', 'Captain'],
  bird: ['Kiwi', 'Sunny', 'Mango', 'Pip', 'Sky', 'Lemon', 'Peaches', 'Echo', 'Melody', 'Chirp', 'Banana', 'Rio'],
};
const AD_GIRLS = ['Luna', 'Bella', 'Daisy', 'Rosie', 'Maple', 'Hazel', 'Lucy', 'Ginger', 'Penny', 'Willow', 'Lady', 'Honey', 'Mittens', 'Cleo', 'Melody', 'Peaches', 'Coral', 'Clover'];
const AD_BOYS = ['Max', 'Charlie', 'Rocky', 'Buddy', 'Teddy', 'Bear', 'Milo', 'Duke', 'Toby', 'Jasper', 'Ollie', 'Bingo', 'Felix', 'Tiger', 'Finn', 'Captain'];
const AD_STORIES = {
  pet: ['was found wandering near the farm, with no collar', 'came from a family who moved to a home that doesn\'t allow pets', 'came on the rescue van from a crowded shelter in another town',
    'was brought in by a kind neighbor who found them in the rain', 'lived with an older lady who can\'t take care of a pet anymore', 'was found sleeping under a picnic table at the park',
    'came from a family where someone turned out to be allergic', 'was saved from a flood in a faraway town'],
  cage: ['lived in a school classroom, and now school is out for the summer', 'came from a family who had too many pets to care for', 'was found in a box outside the pet shop with a note that said "please love me"',
    'came from a family who moved far away', 'was given up because the kids in the family grew up and went to college'],
  fish: ['lived in a classroom tank, and now school is out for the summer', 'was won at a fair, and needs a real tank instead of a tiny bag', 'came from a family who moved far away', 'came from an office that closed its fish tank'],
};
const AD_FAMILIES = ['Garcia', 'Nguyen', 'Johnson', 'Patel', 'Kim', 'Smith', 'Okafor', 'Rossi', 'Brown', 'Lopez', 'Chen', 'Miller', 'Haddad', 'Wilson', 'Silva', 'Murphy', 'Cohen', 'Yamamoto', 'Davis', 'Ali'];
const AD_ENERGY = { calm: ['😌', 'calm', 'likes naps and quiet time'], playful: ['🙂', 'playful', 'likes to play, then rest'], active: ['⚡', 'very active', 'needs lots of playing every day'] };
const AD_HOMES = { apartment: ['🏢', 'an apartment'], house: ['🏡', 'a house with a yard'], farm: ['🌾', 'a farm with lots of space'] };

// Real facts you learn by reading about each kind of animal
const AD_BREED_FACTS = {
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
const AD_CARE_FACTS = {
  dog: ['Dogs should eat about the same time each day.', 'Never give dogs chocolate, grapes or onions. They can make dogs very sick.', 'Let a new dog sniff your hand before you pet it.', 'A dog that wags its tail low and slow may be nervous, not happy.', 'A microchip is a tiny chip under the skin that helps lost pets get home.', 'Most dogs need at least one walk every day.'],
  cat: ['Cats need a clean litter box. Scoop it every day!', 'When a cat blinks slowly at you, it is saying it trusts you.', 'Cats need a scratching post to keep their claws healthy.', 'Cats should live indoors, where they are safe from cars.'],
  small: ['Small pets need a big cage with a hiding place, a water bottle and fresh bedding.', 'Always hold small pets low, over a soft place, in case they wiggle.', 'Small pets need things to chew, like wooden toys and hay.'],
  fish: ['Feed fish only a pinch of food. Too much food makes the water dirty.', 'Tap water must get water conditioner before fish can live in it.', 'Change part of the tank water every week to keep fish healthy.'],
  bird: ['Birds need time out of their cage every day, in a safe room.', 'Birds like a cover over their cage at night so they can sleep.', 'Birds need fresh water every day, and some fruits and veggies too.'],
};

// Supplies, bought at Happy Paws Pet Shop and kept at your adoption center: [icon, name, price, how many, unit, about, stock key]
const AD_SUPPLIES = {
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
const AD_STOCK_KEYS = ['food', 'catfood', 'litter', 'pellets', 'bedding', 'flakes', 'conditioner', 'seed', 'shampoo', 'treats', 'toys', 'kit', 'bed', 'brush'];
const AD_TRICKS = ['Sit', 'Shake a paw', 'Lie down', 'Roll over'];

function ensureAdoptState() {
  if (!S.adopt) S.adopt = { open: false, dogs: [], fams: [], stock: {}, kennels: 6, rep: 0, adopted: 0, earned: 0, honest: 0, book: {}, bookCare: {}, care: 0, happyTails: [], day: S.day, nextId: 1, v: 2 };
  const A = S.adopt;
  AD_STOCK_KEYS.forEach(k => { if (A.stock[k] === undefined) A.stock[k] = 0; });
  if (!A.v) {   // a center opened before cats, small pets, fish and birds came
    A.v = 2; A.kennels += 2;
    if (typeof A.bookCare === 'number') A.bookCare = { dog: A.bookCare };
    A.dogs.forEach(d => { if (d.pets === undefined) { d.pets = d.cats; if (d.knows.cats) d.knows.pets = true; } });
    A.fams.forEach(f => { if (!f.sp) { f.sp = 'dog'; f.energy = f.wants; f.other = f.cat; } });
    if (A.open) {
      A.stock.catfood += 10; A.stock.pellets += 10; A.stock.flakes += 20; A.stock.seed += 10; A.stock.litter += 3; A.stock.bedding += 3; A.stock.conditioner += 2;
      ['cat', 'small'].forEach(sp => adNewPet(sp));
      log('🐱🐹🐠🐦 Your adoption center now takes cats, small pets, fish and birds too! The town added 2 more spaces, and a cat and a small pet moved in.', 'good');
    }
  }
  if (!A.bookCare) A.bookCare = {};
  adCatchUp();
  return A;
}
const adDog = id => S.adopt.dogs.find(d => d.id === id);
const adSp = d => PET_TYPES[d.kind].base;
const adHe = d => d.boy ? 'he' : 'she';
const adHeC = d => d.boy ? 'He' : 'She';
const adHim = d => d.boy ? 'him' : 'her';
const adHis = d => d.boy ? 'his' : 'her';
const adSize = d => { const t = PET_TYPES[d.kind]; return t.tiny || t.size === 'small' ? 'small' : ['golden', 'lab', 'shepherd', 'husky'].includes(d.kind) || d.big ? 'big' : 'medium'; };
const adBreed = d => AD_KIND_NAMES[d.kind] || PET_TYPES[d.kind].name;
const adSpWord = sp => AD_SP[sp].word;

function adPickSpecies() { let r = Math.random(); for (const [k, s] of Object.entries(AD_SP)) { r -= s.odds; if (r < 0) return k; } return 'dog'; }
function adNewPet(sp = adPickSpecies()) {
  const A = S.adopt, kind = pickR(AD_SP[sp].kinds), t = PET_TYPES[kind];
  const used = A.dogs.map(d => d.name);
  const list = AD_NAMES[sp === 'dog' || sp === 'cat' ? 'pet' : sp];
  const name = pickR(list.filter(n => !used.includes(n))) || pickR(list);
  const energy = kind === 'husky' ? 'active' : ['bulldog', 'persian', 'ragdoll'].includes(kind) ? 'calm' : pickR(['calm', 'playful', 'playful', 'active']);
  const d = { id: A.nextId++, name, kind, boy: kind === 'betta' ? true : AD_BOYS.includes(name) ? true : AD_GIRLS.includes(name) ? false : Math.random() < 0.5, color: pickR(t.colors),
    age: sp === 'fish' || sp === 'small' ? 1 + Math.floor(Math.random() * 3) : 1 + Math.floor(Math.random() * 9), big: kind === 'dog' && Math.random() < 0.35,
    energy, kids: Math.random() < (sp === 'small' || sp === 'bird' ? 0.6 : 0.7), pets: sp === 'fish' ? kind !== 'betta' : Math.random() < 0.5,
    story: pickR(AD_STORIES[sp === 'fish' ? 'fish' : sp === 'small' || sp === 'bird' ? 'cage' : 'pet']), tricks: 0, happy: 55, clean: 45, full: 60, trust: sp === 'fish' ? 100 : 10, knows: {}, day: S.day };
  if (d.age === 1 && AD_SP[sp].young) d.puppy = true;
  A.dogs.push(d);
  return d;
}
const adNewDog = () => adNewPet('dog');
function adNewFamily() {
  const A = S.adopt, used = A.fams.map(f => f.name);
  const name = pickR(AD_FAMILIES.filter(n => !used.includes(n))) || pickR(AD_FAMILIES);
  // families mostly look for kinds of animals you have
  const here = [...new Set(A.dogs.map(adSp))];
  const sp = here.length && Math.random() < 0.7 ? pickR(here) : adPickSpecies();
  const home = pickR(['apartment', 'house', 'house', 'farm']);
  const energy = home === 'farm' ? pickR(['playful', 'active']) : pickR(['calm', 'playful', 'playful', 'active']);
  return { name, sp, home, kids: Math.random() < 0.6, other: Math.random() < (sp === 'fish' ? 0.4 : 0.3), energy, day: S.day };
}

// Each new day: animals get hungry, a bit dirty and lonely; families come and go; rescues bring animals when you have room
function adCatchUp() {
  const A = S.adopt;
  if (!A.open) { A.day = S.day; return; }
  const days = Math.min(7, S.day - A.day);
  for (let k = 0; k < days; k++) {
    A.dogs.forEach((d, i) => {
      const sp = adSp(d), food = AD_SP[sp].food, fish = sp === 'fish';
      if (A.stock[food] > 0 && d.full < 30 && k > 0) { A.stock[food]--; d.full = 70; }   // a helper feeds them on days you're not there
      d.full = clamp(d.full - (fish ? 30 : 40), 5);
      d.clean = clamp(d.clean - (fish ? 7 : 10));
      d.happy = clamp(d.happy - (d.full < 20 ? 20 : fish ? 5 : 10) + ((sp === 'dog' || sp === 'cat') && A.stock.bed > i ? 5 : 0));
      d.walked = false; d.petted = 0;
    });
    A.fams = A.fams.filter(f => S.day - f.day < 3);
    const maxFams = Math.min(4, 2 + Math.floor(A.rep / 8));
    while (A.fams.length < maxFams && Math.random() < 0.75) A.fams.push(adNewFamily());
    if (A.dogs.length < 2) { const d = adNewPet(); log(`🚐 The rescue van brought a new ${adSpWord(adSp(d))}, ${d.name}, to your adoption center!`); }
  }
  if (days > 0 && A.dogs.some(d => d.full < 20)) log('🍖 Animals at your adoption center are hungry! Buy their food at Happy Paws Pet Shop.', 'bad');
  A.day = S.day;
}

function openAdoptCenter() {
  const A = ensureAdoptState();
  A.open = true; A.day = S.day;
  ['dog', 'dog', 'cat', 'small'].forEach(sp => adNewPet(sp));
  A.fams = [adNewFamily(), adNewFamily()];
  Object.assign(A.stock, { food: 10, catfood: 8, pellets: 8, flakes: 20, seed: 8, shampoo: 3, litter: 3, bedding: 3, conditioner: 2, treats: 5 });
  log('🐾 You opened Forever Friends Pet Adoption Center! 2 dogs, a cat and a small pet moved in. The town gave you some food to start.', 'good');
  done();
}

// ---------- caring for the animals (and learning about them) ----------
function adCare(id, what) {
  const A = ensureAdoptState(), d = adDog(id); if (!d) return;
  const sp = adSp(d), SP = AD_SP[sp], He = adHeC(d), he = adHe(d);
  if (S.needs && S.needs.energy < 5 && what !== 'feed') return nope('You\'re too tired. Get some sleep first!');
  let msg = '', learned = '';
  if (what === 'pet') {
    if (d.petted >= 3) return nope(`${d.name} has had lots of attention! Try something else now.`);
    pass(1 / 6); d.petted = (d.petted || 0) + 1; d.trust = clamp(d.trust + 12); d.happy = clamp(d.happy + 8); fun2(4);
    msg = {
      dog: pickR([`🤚 You let ${d.name} sniff your hand, then scratched behind ${adHis(d)} ears. ${He} leaned in for more!`, `🤚 You petted ${d.name}'s soft back. ${He} wagged and wagged!`, `🤚 ${d.name} rolled over for a belly rub. So cute!`]),
      cat: pickR([`🤚 You held out a finger and ${d.name} rubbed ${adHis(d)} cheek on it. Purrrr!`, `🤚 You stroked ${d.name} from head to tail. ${He} kneaded ${adHis(d)} paws like making bread!`, `🤚 ${d.name} hopped onto your lap and curled up.`]),
      small: pickR([`🤲 You sat on the floor and scooped up ${d.name} gently with two hands. ${He} sniffed your fingers.`, `🤲 You gave ${d.name} a tiny piece of carrot from your hand. Nibble nibble!`]),
      bird: pickR([`🎵 You whistled a little song to ${d.name}. ${He} tilted ${adHis(d)} head and listened.`, `🎵 You talked softly to ${d.name}. ${He} fluffed up ${adHis(d)} feathers and chirped back!`]),
    }[sp];
    if (d.trust >= 40 && !d.knows.kids) {
      d.knows.kids = true;
      learned = {
        dog: d.kids ? `${d.name} is gentle and patient, so ${he}'d be good with kids. 👧` : `${d.name} gets nervous when things are loud and busy, so ${he}'s better in a home without little kids.`,
        cat: d.kids ? `${d.name} is gentle and loves being held, so ${he}'d be good with kids. 👧` : `${d.name} hides when it gets noisy, so ${he}'s better in a quiet home without little kids.`,
        small: d.kids ? `${d.name} sits calmly in your hands. ${He} likes being held, so ${he}'s great for kids! 👧` : `${d.name} squirms and wants to get down. ${He}'s shy, so ${he}'s better with a calm grown-up who doesn't hold ${adHim(d)} much.`,
        bird: d.kids ? `${d.name} steps right onto your finger. ${He}'s friendly, so ${he}'s great for kids! 👧` : `${d.name} stays on ${adHis(d)} perch and fluffs up when hands come close. ${He}'s shy, so ${he}'s better with a patient grown-up.`,
      }[sp];
    }
  }
  if (what === 'play') {
    pass(1 / 3); d.happy = clamp(d.happy + 18); d.trust = clamp(d.trust + 6); d.full = clamp(d.full - 5); fun2(10);
    msg = {
      dog: pickR([`🎾 You threw the ball and ${d.name} brought it back ${d.energy === 'active' ? '30 times and still wanted more!' : d.energy === 'calm' ? 'twice, then lay down for a rest.' : '10 times!'}`, `🪢 You played tug-of-war with a rope toy. ${d.name} ${d.energy === 'calm' ? 'gently tugged, then took a nap.' : 'growled a happy play growl!'}`]),
      cat: `🪶 You wiggled a feather wand. ${d.name} ${d.energy === 'active' ? 'leaped, flipped and chased it all around the room!' : d.energy === 'calm' ? 'batted it twice with a paw, then yawned.' : 'pounced on it again and again!'}`,
      small: `🎉 You set up cardboard tunnels for ${d.name}. ${He} zoomed through them and ${d.kind === 'hamster' ? 'ran on the wheel' : d.kind === 'rabbit' ? 'did a happy jump-and-twist (a "binky")!' : 'jumped in the air (that\'s called "popcorning")!'}`,
      bird: `🔔 You hung a new bell toy in ${d.name}'s cage. ${He} rang it and climbed all over it!`,
    }[sp];
    if ((sp === 'dog' || sp === 'cat') && !d.knows.energy) { d.knows.energy = true; learned = `${d.name} is ${AD_ENERGY[d.energy][1]} (${AD_ENERGY[d.energy][2]}).`; }
  }
  if (what === 'walk') {
    if (d.walked) return nope(`${d.name} already had a walk today.`);
    pass(0.5); d.walked = true; d.happy = clamp(d.happy + 15); d.trust = clamp(d.trust + 6); fun2(6); addSkill('fit', 0.5);
    msg = `🦮 You clipped on a leash and walked ${d.name} around the block. ${He} sniffed every tree!`;
    if (!d.knows.pets) { d.knows.pets = true; learned = d.pets ? `On the walk you passed a neighbor's cat. ${d.name} just wagged and sniffed. ${He} gets along with cats! 🐱` : `On the walk you passed a neighbor's cat, and ${d.name} barked and pulled to chase it. ${He} should live in a home without cats.`; }
  }
  if (what === 'meetdog') {
    if (d.knows.pets) return nope(`You already know how ${d.name} acts with dogs.`);
    pass(1 / 4); d.knows.pets = true;
    msg = `🐕 You let ${d.name} meet Pudding, the center's calm old dog, through a baby gate.`;
    learned = d.pets ? `${d.name} sniffed Pudding's nose and blinked slowly. ${He} gets along with dogs! 🐶` : `${d.name} hissed and puffed up ${adHis(d)} tail. ${He} should live in a home without dogs.`;
  }
  if (what === 'watch') {
    pass(1 / 4); d.happy = clamp(d.happy + 5); fun2(5); addSkill('sci', 0.3);
    msg = `👀 You watched ${d.name} swim around the plants and through the little castle. So relaxing!`;
    if (!d.knows.pets) { d.knows.pets = true; learned = d.pets ? `${d.name} swims peacefully next to other fish. ${He} can share a tank! 🐟` : `${d.name} flared ${adHis(d)} fins at ${adHis(d)} own reflection! Bettas fight other bettas, so ${he} needs a tank all alone.`; }
  }
  if (what === 'clean') {
    const k = SP.clean;
    if (A.stock[k] < 1) return nope(`You're out of ${AD_SUPPLIES[k][1].toLowerCase()}! Buy some at Happy Paws Pet Shop.`);
    pass(sp === 'fish' ? 0.5 : sp === 'dog' ? 0.5 : 0.25); A.stock[k]--; d.clean = 100; d.happy = clamp(d.happy + 3);
    msg = {
      dog: `🛁 You gave ${d.name} a warm bath with bubbles. ${He} shook and splashed you! Now ${he} smells great.`,
      cat: `🧹 You scooped ${d.name}'s litter box and filled it with fresh litter. Cats clean their own fur, but they need a clean litter box!`,
      small: `🧹 You cleaned ${d.name}'s cage, put in fresh bedding and filled the water bottle. ${He} dug a cozy nest right away!`,
      fish: `🫧 You scooped out some old water and added fresh water with water conditioner. ${d.name}'s tank is sparkling!`,
      bird: `🧹 You changed the paper in ${d.name}'s cage, washed the dishes and gave fresh water. ${He} took a splashy bird bath!`,
    }[sp];
  }
  if (what === 'brush') {
    if (!A.stock.brush) return nope('You need a pet brush. Buy one at Happy Paws Pet Shop.');
    pass(1 / 4); d.clean = clamp(d.clean + 20); d.happy = clamp(d.happy + 6); d.trust = clamp(d.trust + 5);
    msg = `🪮 You brushed ${d.name}'s fur until it was shiny and soft.`;
  }
  if (what === 'feed') {
    const k = SP.food;
    if (A.stock[k] < 1) return nope(`You're out of ${AD_SUPPLIES[k][1].toLowerCase()}! Buy some at Happy Paws Pet Shop.`);
    if (d.full > 85) return nope(`${d.name} is full!`);
    pass(1 / 12); A.stock[k]--; d.full = 100; d.happy = clamp(d.happy + 5);
    msg = { dog: `🍖 You filled ${d.name}'s bowl with dog food and fresh water. Crunch crunch!`, cat: `🐟 You gave ${d.name} a bowl of cat food. ${He} ate it all and licked ${adHis(d)} whiskers.`,
      small: `🥕 You gave ${d.name} pellets, fresh hay and a little piece of veggie.`, fish: `🐠 You sprinkled a tiny pinch of fish flakes. ${d.name} gobbled them up at the top of the water!`,
      bird: `🌻 You filled ${d.name}'s dish with seeds and added a slice of apple. Chirp!` }[sp];
  }
  if (what === 'trick') {
    if (d.tricks >= AD_TRICKS.length) return nope(`${d.name} already knows all the tricks!`);
    if (A.stock.treats < 3) return nope('You need 3 training treats. Buy them at Happy Paws Pet Shop.');
    pass(1 / 3); A.stock.treats -= 3; addSkill('animal', 1);
    const ok = Math.random() < 0.45 + d.trust / 200;
    if (ok) { msg = `🦴 You taught ${d.name} to "${AD_TRICKS[d.tricks]}"! Good ${d.boy ? 'boy' : 'girl'}! Families love dogs that know tricks.`; d.tricks++; d.happy = clamp(d.happy + 8); }
    else msg = `🦴 You practiced "${AD_TRICKS[d.tricks]}" with ${d.name}. Almost! Try again. (Dogs learn faster when they trust you.)`;
  }
  addSkill('animal', 0.4); A.care++;
  log(msg, 'good');
  if (learned) { log(`📝 You learned: ${learned}`, 'good'); toast('📝 You learned something new about ' + d.name + '!', 'good'); }
  done();
}
function adFeedAll() {
  const A = ensureAdoptState(), hungry = A.dogs.filter(d => d.full <= 85);
  if (!hungry.length) return nope('All the animals are full!');
  let n = 0; const out = new Set();
  hungry.forEach(d => { const k = AD_SP[adSp(d)].food; if (A.stock[k] > 0) { A.stock[k]--; d.full = 100; d.happy = clamp(d.happy + 5); n++; } else out.add(AD_SUPPLIES[k][1].toLowerCase()); });
  if (!n) return nope(`You're out of ${[...out].join(' and ')}! Buy some at Happy Paws Pet Shop.`);
  pass(0.25);
  log(`🍖 You fed ${n} animal${n > 1 ? 's' : ''} and gave everyone fresh water.${out.size ? ` You ran out of ${[...out].join(' and ')}.` : ''}`, out.size ? '' : 'good'); done();
}
function adToys() {
  const A = ensureAdoptState();
  if (A.stock.toys < 1) return nope('You don\'t have any pet toys. Buy a box at Happy Paws Pet Shop.');
  A.stock.toys--; A.dogs.forEach(d => { if (adSp(d) !== 'fish') d.happy = clamp(d.happy + 20); }); pass(1 / 6);
  log('🎾 You handed out new toys: balls, feather wands, chew sticks and bird bells. Everyone is happy!', 'good'); done();
}
function adReadAbout(id) {
  const A = ensureAdoptState(), d = adDog(id); if (!d) return;
  const sp = adSp(d), facts = AD_BREED_FACTS[d.kind], n = A.book[d.kind] || 0;
  pass(0.25); addSkill('animal', 0.8); addSkill('write', 0.2);
  if (n < facts.length) { A.book[d.kind] = n + 1; log(`📖 You read about ${adBreed(d)}s: ${facts[n]}`, 'good'); }
  else {
    const cf = AD_CARE_FACTS[sp], c = (A.bookCare[sp] || 0) % cf.length;
    A.bookCare[sp] = Math.min(cf.length, (A.bookCare[sp] || 0) + 1);
    log(`📖 You read a ${adSpWord(sp)} care book: ${cf[c]}`, 'good');
  }
  done();
}
function adRescue(sp) {
  const A = ensureAdoptState(), SP = AD_SP[sp];
  if (A.dogs.length >= A.kennels) return nope('All your spaces are full! Find homes for some animals first, or build another space.');
  if (!spend(SP.vet, `Vet checkup for a rescue ${SP.word}`)) return;
  const d = adNewPet(sp); pass(0.5);
  log(`🚐 You took in ${d.name}, a ${adBreed(d)}. The vet checked ${adHim(d)}${sp === 'dog' || sp === 'cat' ? ', gave vaccines and a microchip' : ''} (${money(SP.vet)}). ${d.name} ${d.story}.`, 'good');
  done();
}
function adBuildKennel() {
  const A = ensureAdoptState();
  if (A.kennels >= 10) return nope('Your building is full. 10 spaces is the most it can hold.');
  if (!spend(150, 'New animal space')) return;
  A.kennels++; pass(2); addSkill('build', 1);
  log(`🔨 You built a new space for animals! Now you have room for ${A.kennels}.`, 'good'); done();
}

// ---------- families: tell them about the animals ----------
// which questions a family asks about an animal
function adQuestions(f, d) {
  const sp = adSp(d), q = [];
  if (sp === 'dog' || sp === 'cat') { q.push('energy'); if (f.kids) q.push('kids'); if (f.other) q.push('pets'); }
  if (sp === 'small' || sp === 'bird') q.push('kids');
  if (sp === 'fish' && f.other) q.push('pets');
  return q;
}
function adNote(d, key) {
  const sp = adSp(d);
  if (key === 'energy') return AD_ENERGY[d.energy][1];
  if (key === 'kids') return sp === 'small' ? (d.kids ? 'likes being held' : 'shy, doesn\'t like being held') : sp === 'bird' ? (d.kids ? 'friendly, steps on your finger' : 'shy') : (d.kids ? 'good with kids' : 'not with little kids');
  return sp === 'fish' ? (d.pets ? 'can share a tank' : 'must live alone') : sp === 'cat' ? (d.pets ? 'OK with dogs' : 'doesn\'t like dogs') : (d.pets ? 'OK with cats' : 'chases cats');
}
function adTell(fi, id) {
  const A = ensureAdoptState(), f = A.fams[fi], d = adDog(id); if (!f || !d) return;
  const sp = adSp(d);
  const q = (key, text, opts) => `<div class="adq"><b>${text}</b>${d.knows[key] ? ` <span class="chip ok">📝 Your notes: ${adNote(d, key)}</span>` : ' <span class="chip warn">❔ You haven\'t found out yet</span>'}
    <div class="row">${opts.map(([v, l], i) => `<label class="adopt-opt"><input type="radio" name="adq_${key}" value="${v}" ${i === opts.length - 1 ? 'checked' : ''}> ${l}</label>`).join('')}</div></div>`;
  const idk = ['idk', '🤷 I don\'t know yet'], n = esc(d.name);
  const Q = {
    energy: () => q('energy', `"How much energy does ${n} have?"`, [['calm', '😌 Calm'], ['playful', '🙂 Playful'], ['active', '⚡ Very active'], idk]),
    kids: () => sp === 'small' ? q('kids', `"Does ${n} like being held?"`, [['yes', '🤲 Yes'], ['no', '🙅 No, ' + adHe(d) + '\'s shy'], idk])
      : sp === 'bird' ? q('kids', `"Is ${n} friendly? Will ${adHe(d)} step onto our finger?"`, [['yes', '🐦 Yes'], ['no', '🙅 No, ' + adHe(d) + '\'s shy'], idk])
      : q('kids', `"Is ${n} good with kids?"`, [['yes', '👧 Yes'], ['no', '🙅 Not with little kids'], idk]),
    pets: () => sp === 'fish' ? q('pets', `"We already have fish. Can ${n} share their tank?"`, [['yes', '🐟 Yes'], ['no', '🙅 No, ' + adHe(d) + ' must live alone'], idk])
      : sp === 'cat' ? q('pets', `"We have a dog. Does ${n} get along with dogs?"`, [['yes', '🐶 Yes'], ['no', '🙅 No'], idk])
      : q('pets', `"We have a cat. Does ${n} get along with cats?"`, [['yes', '🐱 Yes'], ['no', '🙅 No, chases cats'], idk]),
  };
  const asks = adQuestions(f, d);
  const fact = (AD_BREED_FACTS[d.kind] || []).slice(0, A.book[d.kind] || 0);
  showModal(`<h2>🗣️ Tell the ${esc(f.name)} family about ${n}</h2>
    <p>${n} is a ${d.age}-year-old ${sp === 'dog' ? adSize(d) + ' ' : ''}${adBreed(d)}. ${adHeC(d)} ${d.story}.${d.tricks ? ` ${adHeC(d)} knows ${d.tricks} trick${d.tricks > 1 ? 's' : ''}!` : ''}</p>
    ${asks.length ? '<p class="muted small">The family asks you some questions. Answer honestly! Only say what you really know.</p>' : `<p class="muted small">The family just wants to meet ${n}.</p>`}
    ${asks.map(k => Q[k]()).join('')}
    ${fact.length ? `<label class="adopt-opt"><input type="checkbox" id="adq_fact"> 📖 Share a fun fact: "${esc(pickR(fact))}"</label>` : `<p class="muted small">📖 Tip: read about ${adBreed(d)}s to share fun facts with families.</p>`}`,
    [{ label: `🗣️ Tell them`, fn: () => adTellDone(fi, id) }, { label: 'Cancel', cls: 'ghost' }]);
}
function adTellDone(fi, id) {
  const A = S.adopt, f = A.fams[fi], d = adDog(id); if (!f || !d) return;
  const sp = adSp(d), n = esc(d.name), he = adHe(d);
  const val = k => { const el = document.querySelector(`input[name="adq_${k}"]:checked`); return el ? el.value : 'idk'; };
  const truth = { energy: d.energy, kids: d.kids ? 'yes' : 'no', pets: d.pets ? 'yes' : 'no' };
  const asked = adQuestions(f, d);
  const ans = {}; asked.forEach(k => ans[k] = val(k));
  const sharedFact = !!(document.getElementById('adq_fact') || {}).checked;
  const wrong = asked.filter(k => ans[k] !== 'idk' && ans[k] !== truth[k]);
  const idk = asked.filter(k => ans[k] === 'idk');
  pass(0.5); addSkill('comm', 0.8);
  const why = [];
  if (sp === 'dog' || sp === 'cat') {
    if (!{ calm: ['calm'], playful: ['playful', 'calm'], active: ['active', 'playful'] }[f.energy].includes(d.energy)) why.push(`${d.name} is ${AD_ENERGY[d.energy][1]}, but they want a ${AD_ENERGY[f.energy][1]} ${sp}`);
    if (f.kids && !d.kids) why.push(`${d.name} isn't comfortable around little kids`);
    if (f.other && !d.pets) why.push(sp === 'cat' ? `${d.name} doesn't like dogs, and they have a dog` : `${d.name} chases cats, and they have a cat`);
    if (sp === 'dog' && f.home === 'apartment' && adSize(d) === 'big') why.push(`${d.name} is a big dog and they live in a small apartment`);
  }
  if ((sp === 'small' || sp === 'bird') && f.kids && !d.kids) why.push(`${d.name} is shy and doesn't like being held, and their kids want a pet to hold`);
  if (sp === 'fish' && f.other && !d.pets) why.push(`${d.name} is a betta and must live alone, but they want a fish for their shared tank`);
  let html;
  if (wrong.length) {
    A.rep = Math.max(0, A.rep - 2);
    const k = wrong[0];
    const real = k === 'energy' ? `is really ${AD_ENERGY[d.energy][1]}` : k === 'kids' ? (d.kids ? `is actually very friendly` : `got scared and wiggled away from their kids`)
      : sp === 'fish' ? (d.pets ? 'actually can share a tank' : 'chased their fish around the tank') : sp === 'cat' ? (d.pets ? 'actually likes dogs' : 'hissed at their dog') : (d.pets ? 'actually likes cats' : 'really does chase cats');
    html = `<h2>😟 Oops!</h2><p>At the meet-and-greet, the ${esc(f.name)} family found out that ${n} ${real}. That's not what you told them, so they decided to keep looking.</p>
      <p class="lesson">💡 Only tell people what you really know. Spend time with an animal to learn about it before you tell families.</p>`;
    A.fams.splice(fi, 1);
  } else if (idk.length) {
    html = `<h2>🤔 "Can you find out?"</h2><p>The ${esc(f.name)} family says: "Thanks for being honest! Could you find out ${idk.map(k => k === 'energy' ? `how much energy ${n} has` : k === 'kids' ? `if ${he}'s friendly with kids` : sp === 'fish' ? `if ${he} can share a tank` : `if ${he} gets along with ${sp === 'cat' ? 'dogs' : 'cats'}`).join(' and ')}? We'll wait."</p>
      <p class="lesson">💡 ${sp === 'fish' ? 'Watch a fish swim to see how it acts with others.' : sp === 'dog' ? 'Play with a dog to learn its energy, pet it a lot to see if it\'s gentle enough for kids, and walk it to see how it acts with cats.' : sp === 'cat' ? 'Play with a cat to learn its energy, pet it a lot to see if it\'s gentle, and let it meet a calm dog.' : `Spend time with ${n} (${AD_SP[sp].petBtn.replace(/^\S+\s/, "").toLowerCase()}) until ${he} trusts you, and you'll see if ${he}'s friendly.`}</p>`;
  } else if (why.length) {
    A.rep += 1; A.honest++;
    html = `<h2>🤝 Not the right match</h2><p>You told the truth: ${esc(why[0])}. The ${esc(f.name)} family says: "Thank you for being honest! We'll wait for the right pet."</p>
      <p class="lesson">💡 A good match matters more than a quick adoption. The right family will come for ${n} too!</p>`;
    if (A.honest >= 5) unlock('honest_helper');
  } else if (d.happy < 40 || d.clean < 40 || d.full < 25) {
    const need = d.full < 25 ? `${he} looks hungry` : d.clean < 40 ? (sp === 'dog' ? `${he} is muddy and smelly` : sp === 'fish' ? `${adHis(d)} tank water is cloudy` : sp === 'cat' ? `${adHis(d)} litter box is dirty` : `${adHis(d)} cage is messy`) : `${he} looks a little sad and lonely`;
    html = `<h2>💭 Almost!</h2><p>The ${esc(f.name)} family really likes ${n}, but ${need}. "We'll come back after ${he}'s had some care!"</p>
      <p class="lesson">💡 Happy, clean, well-fed animals get adopted. ${d.full < 25 ? 'Feed' : d.clean < 40 ? `Use "${AD_SP[sp].cleanBtn.replace(/^\S+\s/, "")}" for` : 'Play with'} ${n}, then try again.</p>`;
  } else {
    let fee = AD_FEES[d.kind] || 90;
    if (sp === 'dog' && d.kind !== 'dog') fee = 150;
    if (d.puppy) fee += sp === 'dog' ? 50 : sp === 'cat' ? 30 : 5;
    fee += d.tricks * 10;
    if (d.happy >= 80 && d.clean >= 80) fee += sp === 'dog' || sp === 'cat' ? 10 : 5;
    const kit = A.stock.kit > 0; if (kit) { A.stock.kit--; fee += sp === 'dog' || sp === 'cat' ? 20 : 10; }
    const tip = sharedFact ? 10 : 0;
    sideEarn(fee + tip, `Adoption fee: ${d.name}`);
    A.earned += fee + tip; A.adopted++; A.rep += 2;
    A.happyTails.unshift({ name: d.name, kind: d.kind, color: d.color, fam: f.name, day: S.day }); if (A.happyTails.length > 12) A.happyTails.pop();
    A.dogs = A.dogs.filter(x => x.id !== id); A.fams.splice(fi, 1);
    addSkill('animal', 1.5); fun2(20);
    log(`🏡 The ${f.name} family adopted ${d.name}! You earned ${money(fee + tip)}.`, 'good');
    unlock('first_adopt'); if (A.adopted >= 10) unlock('matchmaker');
    const joy = { dog: `${n} is wagging so hard ${adHis(d)} whole body wiggles!`, cat: `${n} purred the whole time in ${adHis(d)} carrier.`, small: `${n} is snuggled in a little travel box with some hay.`,
      fish: `${n} is going home in a bag of water inside a cozy box, to a big new tank.`, bird: `${n} whistled a happy song all the way to the car.` }[sp];
    html = `<h2>🏡 ${n} found a forever home!</h2>
      <canvas class="adoptpic big" data-kind="${d.kind}" data-color="${d.color}" width="240" height="120"></canvas>
      <p>The ${esc(f.name)} family is taking ${n} home to ${AD_HOMES[f.home][1]}${f.kids ? ' with their kids' : ''}. ${joy}</p>
      <p>Adoption fee: <b>${money(fee)}</b>${kit ? ' (with a take-home kit)' : ''}${tip ? ` + <b>$10</b> tip for teaching them a fun fact` : ''}.</p>
      <p class="lesson">💡 Adoption fees help pay for vet checkups${sp === 'dog' || sp === 'cat' ? ', vaccines and microchips' : ''}, and for food for the animals still waiting.</p>`;
  }
  done(false);
  showModal(html);
  adDrawPics();
}

// ---------- the screen ----------
function adStars() { const n = Math.min(5, 1 + Math.floor(S.adopt.rep / 6)); return '⭐'.repeat(n) + '☆'.repeat(5 - n); }
function adDogCard(d) {
  const A = S.adopt, kn = d.knows, sp = adSp(d), SP = AD_SP[sp];
  const notes = sp === 'dog' ? [`📏 ${adSize(d)}`] : [];
  if (sp === 'dog' || sp === 'cat') notes.push(kn.energy ? `${AD_ENERGY[d.energy][0]} ${AD_ENERGY[d.energy][1]}` : '❔ energy?');
  if (sp !== 'fish') notes.push(kn.kids ? `${d.kids ? '👧' : '🙅'} ${adNote(d, 'kids')}` : sp === 'dog' || sp === 'cat' ? '❔ kids?' : '❔ friendly?');
  if (sp === 'dog' || sp === 'cat' || sp === 'fish') notes.push(kn.pets ? `${d.pets ? (sp === 'fish' ? '🐟' : sp === 'cat' ? '🐶' : '🐱') : '🙅'} ${adNote(d, 'pets')}` : sp === 'fish' ? '❔ tank mates?' : sp === 'cat' ? '❔ dogs?' : '❔ cats?');
  const btns = [];
  if (SP.petBtn) btns.push(b(SP.petBtn, `adCare(${d.id},'pet')`));
  if (SP.playBtn) btns.push(b(SP.playBtn, `adCare(${d.id},'play')`));
  if (sp === 'dog') btns.push(b(d.walked ? '✅ Walked' : '🦮 Walk', `adCare(${d.id},'walk')`, d.walked ? 'ghost' : 'primary'));
  if (sp === 'cat' && !kn.pets) btns.push(b('🐕 Meet a calm dog', `adCare(${d.id},'meetdog')`));
  if (sp === 'fish') btns.push(b('👀 Watch them swim', `adCare(${d.id},'watch')`));
  btns.push(b(sp === 'fish' ? '🐠 Feed a pinch' : '🍖 Feed', `adCare(${d.id},'feed')`, 'ghost'), b(SP.cleanBtn, `adCare(${d.id},'clean')`, 'ghost'));
  if ((sp === 'dog' || sp === 'cat') && A.stock.brush) btns.push(b('🪮 Brush', `adCare(${d.id},'brush')`, 'ghost'));
  if (sp === 'dog' && d.tricks < AD_TRICKS.length) btns.push(b(`🦴 Teach "${AD_TRICKS[d.tricks]}"`, `adCare(${d.id},'trick')`, 'ghost'));
  btns.push(b('📖 Read about them', `adReadAbout(${d.id})`, 'ghost'));
  return `<div class="petcard">
    <canvas class="adoptpic" data-kind="${d.kind}" data-color="${d.color}" data-sad="${d.happy < 30 ? 1 : 0}" width="160" height="80" aria-label="${esc(d.name)}"></canvas>
    <div class="jt"><b>${PET_TYPES[d.kind].icon} ${esc(d.name)} ${d.boy ? '♂️' : '♀️'}</b><span class="muted small">${d.age} yr${d.age > 1 ? 's' : ''}${d.puppy ? ' · ' + SP.young : ''}</span></div>
    <div class="muted small">${adBreed(d)}${d.tricks ? ` · knows: ${AD_TRICKS.slice(0, d.tricks).join(', ')}` : ''}</div>
    <div class="muted small">${notes.join(' · ')}</div>
    ${petBar(d.full, '🍖 Food')}${petBar(d.happy, '😊 Happy')}${petBar(d.clean, sp === 'fish' ? '💧 Water' : sp === 'dog' ? '🧽 Clean' : sp === 'cat' ? '🧽 Litter' : '🧽 Cage')}${sp === 'fish' ? '' : petBar(d.trust, '🤝 Trust')}
    <div class="row">${btns.join('')}</div></div>`;
}
function adFamCard(f, i) {
  const A = S.adopt, sp = f.sp, SP = AD_SP[sp];
  const want = {
    dog: `We'd love a <b>${AD_ENERGY[f.energy][1]}</b> dog."${f.kids ? ' We have <b>kids</b> 👧👦.' : ''}${f.other ? ' We have a <b>cat</b> 🐱.' : ''}${f.home === 'apartment' ? ' Our place is small, so <b>no big dogs</b>.' : ''}`,
    cat: `We'd love a <b>${AD_ENERGY[f.energy][1]}</b> cat."${f.kids ? ' We have <b>kids</b> 👧👦.' : ''}${f.other ? ' We have a <b>dog</b> 🐶.' : ''}`,
    small: `We'd love a hamster, guinea pig or rabbit${f.kids ? ' that our <b>kids can hold</b> 👧👦' : ''}."`,
    fish: `We'd love a fish${f.other ? ' to join the <b>other fish in our tank</b> 🐟' : ' for our new tank'}."`,
    bird: `We'd love a bird that sings${f.kids ? ', and is <b>friendly with our kids</b> 👧👦' : ''}."`,
  }[sp];
  const pets = A.dogs.filter(d => adSp(d) === sp);
  return `<div class="card"><h3>${SP.icon} The ${esc(f.name)} family <span class="muted small">· wants a ${SP.word} · waiting ${S.day - f.day ? (S.day - f.day) + ' day' + (S.day - f.day > 1 ? 's' : '') : 'since today'}</span></h3>
    <p>"We live in ${AD_HOMES[f.home][0]} ${AD_HOMES[f.home][1]}. ${want}</p>
    <div class="row">${pets.map(d => b(`Show ${esc(d.name)}`, `adTell(${i},${d.id})`, 'ghost')).join('') || `<span class="muted">No ${SP.words} here right now. Take in a rescue ${SP.word}!</span>`}</div></div>`;
}
function viewAdopt() {
  const A = ensureAdoptState();
  if (!A.open) return `<div class="card"><h3>🐾 Forever Friends Pet Adoption Center</h3>
    <p>This building is empty, and lots of rescue animals need homes! The town will let you <b>run your own pet adoption center here for free</b>.</p>
    <ul><li>🐶🐱🐹🐠🐦 Dogs, cats, hamsters, guinea pigs, rabbits, fish and birds</li><li>🤚 Pet, play with, walk, feed and clean up after the animals</li><li>📝 Get to know each animal, and read real facts about them</li><li>🗣️ Tell families about the animals and help them find the right one</li><li>💵 Earn the adoption fee when a pet goes home</li><li>🛒 Buy pet supplies at Happy Paws Pet Shop</li></ul>
    <button class="btn primary" onclick="openAdoptCenter()">🐾 Open my adoption center</button></div>`;
  const st = A.stock;
  const facts = Object.entries(A.book).flatMap(([k, n]) => AD_BREED_FACTS[k].slice(0, n).map(f => `<li><b>${AD_KIND_NAMES[k] || PET_TYPES[k].name}:</b> ${f}</li>`))
    .concat(Object.entries(A.bookCare).flatMap(([sp, n]) => AD_CARE_FACTS[sp].slice(0, n).map(f => `<li><b>${AD_SP[sp].icon} ${AD_SP[sp].word[0].toUpperCase() + AD_SP[sp].word.slice(1)} care:</b> ${f}</li>`)));
  const groups = Object.keys(AD_SP).map(sp => [sp, A.dogs.filter(d => adSp(d) === sp)]).filter(([, l]) => l.length);
  return `<div class="card"><h3>🐾 Forever Friends Pet Adoption Center <span class="muted small">· you own it! ${adStars()}</span></h3>
    <p>🏡 Pets adopted: <b>${A.adopted}</b> · 💵 Earned from adoptions: <b>${money(A.earned)}</b> · 🐾 Animals here: <b>${A.dogs.length}/${A.kennels}</b> spaces</p>
    <p class="muted small">Supply closet: 🍖 ${st.food} dog meals · 🐟 ${st.catfood} cat meals · 🥕 ${st.pellets} small pet meals · 🐠 ${st.flakes} fish meals · 🌻 ${st.seed} bird meals · 🧴 ${st.shampoo} dog baths · 🪣 ${st.litter} litter · 🌾 ${st.bedding} bedding · 💧 ${st.conditioner} tank cleanings · 🦴 ${st.treats} treats · 🎾 ${st.toys} toy boxes · 🎀 ${st.kit} kits · 🛏️ ${st.bed} beds${st.brush ? ' · 🪮 brush' : ''} — <a onclick="setTab('petshop')">buy more at Happy Paws Pet Shop</a></p>
    <div class="row">${b('🍖 Feed everyone', 'adFeedAll()')}${b('🎾 Hand out toys', 'adToys()', 'ghost')}${b('🔨 Build a space ($150)', 'adBuildKennel()', 'ghost', A.kennels >= 10)}</div>
    <p class="small"><b>🚐 Take in a rescue animal</b> <span class="muted">(pays for the vet checkup)</span></p>
    <div class="row">${Object.entries(AD_SP).map(([sp, s]) => b(`${s.icon} ${s.word[0].toUpperCase() + s.word.slice(1)} (${money(s.vet)})`, `adRescue('${sp}')`, 'ghost', A.dogs.length >= A.kennels)).join('')}</div></div>
    ${groups.length ? groups.map(([sp, l]) => `<h3>${AD_SP[sp].icon} ${AD_SP[sp].words[0].toUpperCase() + AD_SP[sp].words.slice(1)}</h3><div class="grid petgrid">${l.map(adDogCard).join('')}</div>`).join('') : '<p class="muted">No animals right now. Take in a rescue animal!</p>'}
    <h3>👨‍👩‍👧 Families Looking for a Pet</h3>
    ${A.fams.length ? `<div class="grid two">${A.fams.map(adFamCard).join('')}</div>` : '<p class="muted">No families right now. More come every morning!</p>'}
    <div class="grid two">
      <div class="card"><h3>📖 My Animal Book <span class="muted small">· ${facts.length} facts learned</span></h3>${facts.length ? `<ul class="small">${facts.join('')}</ul>` : '<p class="muted">Tap "📖 Read about them" on an animal to learn real facts.</p>'}</div>
      <div class="card"><h3>📸 Happy Tails <span class="muted small">· pets that found homes</span></h3>${A.happyTails.length ? A.happyTails.map(h => `<div>${PET_TYPES[h.kind].icon} <b>${esc(h.name)}</b> went home with the ${esc(h.fam)} family <span class="muted small">(day ${h.day})</span></div>`).join('') : '<p class="muted">No adoptions yet. You can do it!</p>'}</div>
    </div>
    <p class="lesson">💡 Real adoption centers check that each animal and family are a good match, so the pet stays in its new home forever.</p>`;
}
function adDrawPics() {
  document.querySelectorAll('canvas.adoptpic').forEach(cv => {
    if (cv.dataset.done) return; cv.dataset.done = 1;
    const w = cv.width, h = cv.height, c = cv.getContext('2d'), kind = cv.dataset.kind, base = PET_TYPES[kind].base;
    cv.width = w * 2; cv.height = h * 2; c.scale(2, 2);
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#fff4e0'); g.addColorStop(0.72, '#fdebd0'); g.addColorStop(0.72, '#d7c4a5'); g.addColorStop(1, '#c4ad88');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const s = h / 90 * (base === 'fish' || base === 'bird' ? 1.3 : base === 'small' ? 1.2 : 1);
    drawPetAt(c, { kind, color: cv.dataset.color, happy: cv.dataset.sad === '1' ? 10 : 90, clean: 100, name: '' }, base === 'dog' || base === 'cat' ? w / 2 - 14 : w / 2, h * (base === 'bird' ? 0.7 : 0.82), s, true);
  });
}
const _renderAd = render;
render = function () { _renderAd(); adDrawPics(); };

// ---------- supplies for animals at Happy Paws Pet Shop ----------
function adBuy(k) {
  const A = ensureAdoptState(), [icon, name, price, n, unit] = AD_SUPPLIES[k];
  if ((k === 'brush' && A.stock.brush) || (k === 'bed' && A.stock.bed >= A.kennels)) return nope(k === 'brush' ? 'You already have a pet brush.' : 'Every space already has a bed!');
  if (!spend(price, name)) return;
  const key = AD_SUPPLIES[k][6] || k;
  A.stock[key] += n;
  log(`${icon} You bought ${name.toLowerCase()} for your adoption center. Now you have ${A.stock[key]} ${unit}.`); done();
}
function adSuppliesCard() {
  const A = ensureAdoptState();
  return `<h3>🐾 Animal Supplies for Your Adoption Center</h3>
    <p class="muted small">${A.open ? 'Food, cleaning supplies, toys and beds for the dogs, cats, small pets, fish and birds at your adoption center.' : 'Open your own pet adoption center (east of the pet shop) to use these!'}</p>
    <div class="grid shop">${Object.entries(AD_SUPPLIES).map(([k, [icon, name, price, , unit, about, key]]) => `<div class="card item"><div class="jt"><b>${icon} ${name}</b><span class="pay">${money(price)}</span></div><p class="muted small">${about}${A.open ? ` <b>You have ${A.stock[key || k]}${k === 'brush' ? '' : ' ' + unit}.</b>` : ''}</p>${A.open ? `<button class="btn primary sm" onclick="adBuy('${k}')">Buy</button>` : ''}</div>`).join('')}</div>`;
}

// ---------- the building ----------
Object.assign(PLACES, {
  adopt: { kind: 'place', far: true, shop: true, town: 'maple', name: 'Pet Adoption Center', icon: '🐾', r: [1720, 414, 190, 140], door: [1815, 414], blurb: 'Your own pet adoption center! Care for rescue dogs, cats, small pets, fish and birds, and help families adopt them.' },
});
Object.assign(ENTRANCE, {
  adopt: { facade: 'siding', wall: '#fff3e0', door: 'swing', doorCol: '#e65100', signBg: '#fb8c00', signFg: '#fff', hours: [8, 20], inside: '#fff8ee', awning: '#ffb74d', keeper: false },
});
INTERIORS.adopt = c => {
  iWall(c, '#fff3e0', { tiles: true }); iFloor(c, 'tile', ['#efe3cf']); iLights(c, 'strip', [250, 750]);
  iSign(c, 330, 22, 340, 28, '#fb8c00', '#fff', '🐾 FOREVER FRIENDS ADOPTION', 13);
  iBoard(c, 40, 70, 210, 110, '#fff', 'HAPPY TAILS ❤️', S.adopt && S.adopt.happyTails.length ? S.adopt.happyTails.slice(0, 4).map(h => `🏡 ${h.name} + ${h.fam}s`) : ['Your adopted pets', 'will go here!'], '#e65100');
  const pets = (S.adopt && S.adopt.dogs) || [];
  for (let k = 0; k < 4; k++) {
    const kx = 290 + k * 170, ky = 150, d = pets[k], base = d ? PET_TYPES[d.kind].base : 'dog';
    c.fillStyle = '#f6ead6'; c.fillRect(kx, ky, 150, 118);
    if (d && (base === 'fish' || base === 'small' || base === 'bird')) { c.fillStyle = '#a1887f'; c.fillRect(kx + 10, ky + 96, 130, 22); }   // a table for the tank or cage
    else if (S.adopt && S.adopt.stock.bed > k) { c.fillStyle = '#7e57c2'; c.beginPath(); c.ellipse(kx + 75, ky + 106, 52, 10, 0, 0, Math.PI * 2); c.fill(); }
    if (d) {
      const fy = base === 'fish' || base === 'small' || base === 'bird' ? ky + 94 : ky + 106;
      drawPetAt(c, { kind: d.kind, color: d.color, happy: d.happy, clean: d.clean, name: '' }, base === 'dog' || base === 'cat' ? kx + 62 : kx + 75, base === 'bird' ? fy - 20 : fy, base === 'fish' ? 1.4 : base === 'small' ? 1.3 : 1.1, true);
    }
    if (!d || base === 'dog' || base === 'cat') { c.strokeStyle = '#9aa3aa'; c.lineWidth = 2; for (let j = 0; j <= 150; j += 15) { c.beginPath(); c.moveTo(kx + j, ky); c.lineTo(kx + j, ky + 118); c.stroke(); } c.beginPath(); c.moveTo(kx, ky); c.lineTo(kx + 150, ky); c.stroke(); }
    if (d) iSign(c, kx + 35, ky - 26, 80, 20, '#e91e63', '#fff', d.name.toUpperCase(), 10);
  }
  iPeople(c, [[160, 330, 2, S.look || guest(70)]]);
};
PLACE_VIEWS.adopt = () => viewAdopt();
const _petshopView = PLACE_VIEWS.petshop;
PLACE_VIEWS.petshop = () => _petshopView() + adSuppliesCard();
TABS.splice(TABS.findIndex(t => t.id === 'vet') + 1, 0, { id: 'adopt', icon: '🐾', name: 'Adoption' });
ACHIEVEMENTS.push(
  { id: 'first_adopt', icon: '🏡', name: 'Forever Home', desc: 'Help a pet get adopted at your adoption center.' },
  { id: 'matchmaker', icon: '🐾', name: 'Pet Matchmaker', desc: 'Help 10 pets get adopted.' },
  { id: 'honest_helper', icon: '🤝', name: 'Honest Helper', desc: 'Tell 5 families the honest truth when a pet wasn\'t right for them.' },
);
