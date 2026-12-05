// ===================== YOUR OWN DOG ADOPTION CENTER =====================
// You run "Forever Friends Dog Adoption Center". Rescue dogs live in kennels. You pet them, play, walk, bathe and feed them,
// and get to know each dog. Families come in looking for a dog: you tell them honestly about the dogs, and when a dog is a
// good match, the family adopts it and pays the adoption fee. Buy dog supplies (food, shampoo, treats, toys, beds) at
// Happy Paws Pet Shop to take care of the dogs. Loads after wallet.js.

const AD_NAMES = ['Max', 'Luna', 'Bella', 'Charlie', 'Coco', 'Biscuit', 'Peanut', 'Pepper', 'Ziggy', 'Mochi', 'Rocky', 'Daisy', 'Nugget', 'Sunny', 'Pickles', 'Oreo', 'Waffles', 'Pumpkin', 'Shadow', 'Noodle',
  'Buddy', 'Rosie', 'Teddy', 'Maple', 'Scout', 'Hazel', 'Bear', 'Lucy', 'Milo', 'Ginger', 'Duke', 'Penny', 'Toby', 'Willow', 'Ollie', 'Cookie', 'Bingo', 'Lady', 'Jasper', 'Honey'];
const AD_GIRLS = ['Luna', 'Bella', 'Daisy', 'Rosie', 'Maple', 'Hazel', 'Lucy', 'Ginger', 'Penny', 'Willow', 'Lady', 'Honey'];
const AD_BOYS = ['Max', 'Charlie', 'Rocky', 'Buddy', 'Teddy', 'Bear', 'Milo', 'Duke', 'Toby', 'Jasper', 'Ollie', 'Bingo'];
const AD_STORIES = ['was found wandering near the farm, with no collar', 'came from a family who moved to a home that doesn\'t allow dogs', 'came on the rescue van from a crowded shelter in another town',
  'was brought in by a kind neighbor who found them in the rain', 'lived with an older lady who can\'t take care of a dog anymore', 'was found sleeping under a picnic table at the park',
  'came from a family with a new baby allergy... to dogs', 'was saved from a flood in a faraway town'];
const AD_FAMILIES = ['Garcia', 'Nguyen', 'Johnson', 'Patel', 'Kim', 'Smith', 'Okafor', 'Rossi', 'Brown', 'Lopez', 'Chen', 'Miller', 'Haddad', 'Wilson', 'Silva', 'Murphy', 'Cohen', 'Yamamoto', 'Davis', 'Ali'];
const AD_ENERGY = { calm: ['😌', 'calm', 'likes naps and slow walks'], playful: ['🙂', 'playful', 'likes to play, then rest'], active: ['⚡', 'very active', 'needs lots of running every day'] };
const AD_HOMES = { apartment: ['🏢', 'an apartment'], house: ['🏡', 'a house with a yard'], farm: ['🌾', 'a farm with lots of space'] };
const AD_DOGS = ['dog', 'dog', 'dog', 'lab', 'golden', 'beagle', 'shepherd', 'poodle', 'bulldog', 'dachshund', 'husky', 'chihuahua', 'corgi'];

// Real facts you learn by reading about each breed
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
};
const AD_CARE_FACTS = ['Dogs should eat about the same time each day.', 'Dogs need fresh water all the time.', 'Never give dogs chocolate, grapes or onions. They can make dogs very sick.',
  'Let a new dog sniff your hand before you pet it.', 'A dog that wags its tail low and slow may be nervous, not happy.', 'Dogs need a checkup at the vet every year, and vaccines to stay healthy.',
  'A microchip is a tiny chip under the skin that helps lost dogs get home.', 'Most dogs need at least one walk every day, and active dogs need more.'];

// Dog supplies, bought at Happy Paws Pet Shop and kept at your adoption center
const AD_SUPPLIES = {
  food:    ['🍖', 'Dog Food Bag', 18, 20, 'meals', '20 meals. Each dog eats 1 meal a day.'],
  bigfood: ['🍖', 'Giant Dog Food Bag', 45, 60, 'meals', '60 meals. Bigger bags cost less per meal!', 'food'],
  shampoo: ['🧴', 'Dog Shampoo', 9, 8, 'baths', '8 baths. Clean dogs get adopted faster.'],
  treats:  ['🦴', 'Training Treats', 8, 15, 'treats', '15 treats for teaching tricks.'],
  toys:    ['🎾', 'Box of Chew Toys', 14, 5, 'toy boxes', 'Give a box to the dogs to make them all happier.'],
  kit:     ['🎀', 'Adoption Kit (collar, leash & name tag)', 12, 1, 'kits', 'Each adopted dog goes home with one. Families pay $20 more!'],
  bed:     ['🛏️', 'Comfy Dog Bed', 30, 1, 'beds', 'One bed per kennel. Dogs with beds stay happier.'],
  brush:   ['🪮', 'Dog Brush', 10, 1, 'brush', 'Lets you brush the dogs. You only need one.'],
};
const AD_TRICKS = ['Sit', 'Shake a paw', 'Lie down', 'Roll over'];

function ensureAdoptState() {
  if (!S.adopt) S.adopt = { open: false, dogs: [], fams: [], stock: { food: 0, shampoo: 0, treats: 0, toys: 0, kit: 0, bed: 0, brush: 0 }, kennels: 4, rep: 0, adopted: 0, earned: 0, honest: 0, book: {}, care: 0, happyTails: [], day: S.day, nextId: 1 };
  adCatchUp();
  return S.adopt;
}
const adDog = id => S.adopt.dogs.find(d => d.id === id);
const adHe = d => d.boy ? 'he' : 'she';
const adHim = d => d.boy ? 'him' : 'her';
const adHis = d => d.boy ? 'his' : 'her';
const adSize = d => { const t = PET_TYPES[d.kind]; return t.tiny || t.size === 'small' ? 'small' : ['golden', 'lab', 'shepherd', 'husky'].includes(d.kind) || d.big ? 'big' : 'medium'; };
const adBreed = d => PET_TYPES[d.kind].name;

function adNewDog() {
  const A = S.adopt, kind = pickR(AD_DOGS), t = PET_TYPES[kind];
  const used = A.dogs.map(d => d.name);
  const name = pickR(AD_NAMES.filter(n => !used.includes(n)));
  const energy = kind === 'husky' ? 'active' : kind === 'bulldog' ? 'calm' : pickR(['calm', 'playful', 'playful', 'active']);
  const d = { id: A.nextId++, name, kind, boy: AD_BOYS.includes(name) ? true : AD_GIRLS.includes(name) ? false : Math.random() < 0.5, color: pickR(t.colors), age: 1 + Math.floor(Math.random() * 9), big: kind === 'dog' && Math.random() < 0.35,
    energy, kids: Math.random() < 0.7, cats: Math.random() < 0.5, story: pickR(AD_STORIES), tricks: 0, happy: 55, clean: 45, full: 60, trust: 10, knows: {}, day: S.day };
  if (d.age === 1) d.puppy = true;
  A.dogs.push(d);
  return d;
}
function adNewFamily() {
  const A = S.adopt, used = A.fams.map(f => f.name);
  const name = pickR(AD_FAMILIES.filter(n => !used.includes(n)));
  const home = pickR(['apartment', 'house', 'house', 'farm']);
  return { name, home, kids: Math.random() < 0.6, cat: Math.random() < 0.3, wants: home === 'farm' ? pickR(['playful', 'active']) : pickR(['calm', 'playful', 'playful', 'active']), day: S.day };
}

// Each new day: dogs get hungry, a bit dirty and lonely; families come and go; rescues bring dogs when you have room
function adCatchUp() {
  const A = S.adopt;
  if (!A.open) { A.day = S.day; return; }
  const days = Math.min(7, S.day - A.day);
  for (let k = 0; k < days; k++) {
    A.dogs.forEach(d => {
      if (A.stock.food > 0 && d.full < 30 && k > 0) { A.stock.food--; d.full = 70; }   // a helper feeds them on days you're not there
      d.full = clamp(d.full - 40, 5);
      d.clean = clamp(d.clean - 10);
      d.happy = clamp(d.happy - (d.full < 20 ? 20 : 10) + (A.stock.bed > A.dogs.indexOf(d) ? 5 : 0));
      d.walked = false; d.petted = 0;
    });
    A.fams = A.fams.filter(f => S.day - f.day < 3);
    const maxFams = Math.min(4, 2 + Math.floor(A.rep / 8));
    while (A.fams.length < maxFams && Math.random() < 0.75) A.fams.push(adNewFamily());
    if (A.dogs.length < 2) { const d = adNewDog(); log(`🚐 The rescue van brought a new dog, ${d.name}, to your adoption center!`); }
  }
  if (days > 0 && A.dogs.some(d => d.full < 20)) log('🍖 The dogs at your adoption center are hungry! Buy dog food at Happy Paws Pet Shop.', 'bad');
  A.day = S.day;
}

function openAdoptCenter() {
  const A = ensureAdoptState();
  A.open = true; A.day = S.day;
  for (let k = 0; k < 3; k++) adNewDog();
  A.fams = [adNewFamily(), adNewFamily()];
  A.stock.food += 10; A.stock.shampoo += 3; A.stock.treats += 5;
  log('🐶 You opened Forever Friends Dog Adoption Center! 3 rescue dogs moved in. The town gave you 10 meals of dog food to start.', 'good');
  done();
}

// ---------- caring for the dogs (and learning about them) ----------
function adCare(id, what) {
  const A = ensureAdoptState(), d = adDog(id); if (!d) return;
  if (S.needs && S.needs.energy < 5 && what !== 'feed') return nope('You\'re too tired. Get some sleep first!');
  let msg = '', learned = '';
  if (what === 'pet') {
    if (d.petted >= 3) return nope(`${d.name} loved the pets! Try playing or a walk now.`);
    pass(1 / 6); d.petted = (d.petted || 0) + 1; d.trust = clamp(d.trust + 12); d.happy = clamp(d.happy + 8); fun2(4);
    msg = pickR([`🤚 You let ${d.name} sniff your hand, then scratched behind ${adHis(d)} ears. ${adHe(d) === 'he' ? 'He' : 'She'} leaned in for more!`, `🤚 You petted ${d.name}'s soft back. ${adHis(d) === 'his' ? 'His' : 'Her'} tail went wag-wag-wag!`, `🤚 ${d.name} rolled over for a belly rub. So cute!`]);
    if (d.trust >= 40 && !d.knows.kids) { d.knows.kids = true; learned = d.kids ? `You learned: ${d.name} is gentle and patient, so ${adHe(d)}'d be good with kids. 👧` : `You learned: ${d.name} gets nervous when things are loud and busy, so ${adHe(d)}'s better in a home without little kids.`; }
  }
  if (what === 'play') {
    pass(1 / 3); d.happy = clamp(d.happy + 18); d.trust = clamp(d.trust + 6); d.full = clamp(d.full - 5); fun2(10); addSkill('fit', 0.3);
    msg = pickR([`🎾 You threw the ball and ${d.name} brought it back ${d.energy === 'active' ? '30 times and still wanted more!' : d.energy === 'calm' ? 'twice, then lay down for a rest.' : '10 times!'}`, `🪢 You played tug-of-war with a rope toy. ${d.name} ${d.energy === 'calm' ? 'gently tugged, then took a nap.' : 'growled a happy play growl!'}`]);
    if (!d.knows.energy) { d.knows.energy = true; learned = `You learned: ${d.name} is ${AD_ENERGY[d.energy][1]} (${AD_ENERGY[d.energy][2]}).`; }
  }
  if (what === 'walk') {
    if (d.walked) return nope(`${d.name} already had a walk today.`);
    pass(0.5); d.walked = true; d.happy = clamp(d.happy + 15); d.trust = clamp(d.trust + 6); fun2(6); addSkill('fit', 0.5);
    msg = `🦮 You clipped on a leash and walked ${d.name} around the block. ${adHe(d) === 'he' ? 'He' : 'She'} sniffed every tree!`;
    if (!d.knows.cats) { d.knows.cats = true; learned = d.cats ? `On the walk you passed a neighbor's cat. ${d.name} just wagged and sniffed. You learned: ${adHe(d)} gets along with cats! 🐱` : `On the walk you passed a neighbor's cat, and ${d.name} barked and pulled to chase it. You learned: ${adHe(d)} should live in a home without cats.`; }
  }
  if (what === 'bath') {
    if (A.stock.shampoo < 1) return nope('You\'re out of dog shampoo! Buy some at Happy Paws Pet Shop.');
    pass(0.5); A.stock.shampoo--; d.clean = 100; d.happy = clamp(d.happy + 3);
    msg = `🛁 You gave ${d.name} a warm bath with bubbles. ${adHe(d) === 'he' ? 'He' : 'She'} shook and splashed you! Now ${adHe(d)} smells great.`;
  }
  if (what === 'brush') {
    if (!A.stock.brush) return nope('You need a dog brush. Buy one at Happy Paws Pet Shop.');
    pass(1 / 4); d.clean = clamp(d.clean + 20); d.happy = clamp(d.happy + 6); d.trust = clamp(d.trust + 5);
    msg = `🪮 You brushed ${d.name}'s fur until it was shiny and soft.`;
  }
  if (what === 'feed') {
    if (A.stock.food < 1) return nope('You\'re out of dog food! Buy some at Happy Paws Pet Shop.');
    if (d.full > 85) return nope(`${d.name} is full!`);
    pass(1 / 12); A.stock.food--; d.full = 100; d.happy = clamp(d.happy + 5);
    msg = `🍖 You filled ${d.name}'s bowl with food and fresh water. Crunch crunch!`;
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
  if (learned) { log(`📝 ${learned}`, 'good'); toast('📝 You learned something new about ' + d.name + '!', 'good'); }
  done();
}
function adFeedAll() {
  const A = ensureAdoptState(), hungry = A.dogs.filter(d => d.full <= 85);
  if (!hungry.length) return nope('All the dogs are full!');
  if (A.stock.food < 1) return nope('You\'re out of dog food! Buy some at Happy Paws Pet Shop.');
  const n = Math.min(hungry.length, A.stock.food);
  hungry.slice(0, n).forEach(d => { d.full = 100; d.happy = clamp(d.happy + 5); });
  A.stock.food -= n; pass(0.25);
  log(`🍖 You fed ${n} dog${n > 1 ? 's' : ''} and gave everyone fresh water. ${A.stock.food} meals left.`, 'good'); done();
}
function adToys() {
  const A = ensureAdoptState();
  if (A.stock.toys < 1) return nope('You don\'t have any chew toys. Buy a box at Happy Paws Pet Shop.');
  A.stock.toys--; A.dogs.forEach(d => d.happy = clamp(d.happy + 20)); pass(1 / 6);
  log('🎾 You handed out new chew toys. Squeak! Squeak! Every dog is wagging.', 'good'); done();
}
function adReadAbout(id) {
  const A = ensureAdoptState(), d = adDog(id); if (!d) return;
  const facts = AD_BREED_FACTS[d.kind], n = A.book[d.kind] || 0;
  pass(0.25); addSkill('animal', 0.8); addSkill('write', 0.2);
  if (n < facts.length) { A.book[d.kind] = n + 1; log(`📖 You read about ${adBreed(d)}s: ${facts[n]}`, 'good'); }
  else { const c = A.care % AD_CARE_FACTS.length; A.bookCare = Math.max(A.bookCare || 0, c + 1); A.care++; log(`📖 You read a dog care book: ${AD_CARE_FACTS[c]}`, 'good'); }
  done();
}
function adRescue() {
  const A = ensureAdoptState();
  if (A.dogs.length >= A.kennels) return nope('All your kennels are full! Find homes for some dogs first, or build another kennel.');
  if (!spend(25, 'Vet checkup for a rescue dog')) return;
  const d = adNewDog(); pass(0.5);
  log(`🚐 You took in ${d.name}, a ${adBreed(d)}. The vet checked ${adHim(d)}, gave vaccines and a microchip ($25). ${d.name} ${d.story}.`, 'good');
  done();
}
function adBuildKennel() {
  const A = ensureAdoptState();
  if (A.kennels >= 8) return nope('Your building is full. 8 kennels is the most it can hold.');
  if (!spend(150, 'New kennel')) return;
  A.kennels++; pass(2); addSkill('build', 1);
  log(`🔨 You built a new kennel! Now you have room for ${A.kennels} dogs.`, 'good'); done();
}

// ---------- families: tell them about the dogs ----------
function adTell(fi, id) {
  const A = ensureAdoptState(), f = A.fams[fi], d = adDog(id); if (!f || !d) return;
  const q = (key, text, opts) => `<div class="adq"><b>${text}</b>${d.knows[key] ? ` <span class="chip ok">📝 Your notes: ${key === 'energy' ? AD_ENERGY[d.energy][1] : key === 'kids' ? (d.kids ? 'good with kids' : 'not with little kids') : (d.cats ? 'OK with cats' : 'chases cats')}</span>` : ' <span class="chip warn">❔ You haven\'t found out yet</span>'}
    <div class="row">${opts.map(([v, l], i) => `<label class="adopt-opt"><input type="radio" name="adq_${key}" value="${v}" ${i === opts.length - 1 ? 'checked' : ''}> ${l}</label>`).join('')}</div></div>`;
  const fact = (AD_BREED_FACTS[d.kind] || []).slice(0, A.book[d.kind] || 0);
  showModal(`<h2>🗣️ Tell the ${esc(f.name)} family about ${esc(d.name)}</h2>
    <p>${esc(d.name)} is a ${d.age}-year-old ${adSize(d)} ${adBreed(d)}. ${adHe(d) === 'he' ? 'He' : 'She'} ${d.story}.${d.tricks ? ` ${adHe(d) === 'he' ? 'He' : 'She'} knows ${d.tricks} trick${d.tricks > 1 ? 's' : ''}!` : ''}</p>
    <p class="muted small">The family asks you some questions. Answer honestly! Only say what you really know.</p>
    ${q('energy', `"How much energy does ${esc(d.name)} have?"`, [['calm', '😌 Calm'], ['playful', '🙂 Playful'], ['active', '⚡ Very active'], ['idk', '🤷 I don\'t know yet']])}
    ${f.kids ? q('kids', `"Is ${esc(d.name)} good with kids?"`, [['yes', '👧 Yes'], ['no', '🙅 Not with little kids'], ['idk', '🤷 I don\'t know yet']]) : ''}
    ${f.cat ? q('cats', `"We have a cat. Does ${esc(d.name)} get along with cats?"`, [['yes', '🐱 Yes'], ['no', '🙅 No, chases cats'], ['idk', '🤷 I don\'t know yet']]) : ''}
    ${fact.length ? `<label class="adopt-opt"><input type="checkbox" id="adq_fact"> 📖 Share a fun fact: "${esc(pickR(fact))}"</label>` : `<p class="muted small">📖 Tip: read about ${adBreed(d)}s to share fun facts with families.</p>`}`,
    [{ label: `🗣️ Tell them`, fn: () => adTellDone(fi, id) }, { label: 'Cancel', cls: 'ghost' }]);
}
function adTellDone(fi, id) {
  const A = S.adopt, f = A.fams[fi], d = adDog(id); if (!f || !d) return;
  const val = n => { const el = document.querySelector(`input[name="adq_${n}"]:checked`); return el ? el.value : 'idk'; };
  const truth = { energy: d.energy, kids: d.kids ? 'yes' : 'no', cats: d.cats ? 'yes' : 'no' };
  const asked = ['energy'].concat(f.kids ? ['kids'] : [], f.cat ? ['cats'] : []);
  const ans = {}; asked.forEach(k => ans[k] = val(k));
  const sharedFact = !!(document.getElementById('adq_fact') || {}).checked;
  const wrong = asked.filter(k => ans[k] !== 'idk' && ans[k] !== truth[k]);
  const idk = asked.filter(k => ans[k] === 'idk');
  pass(0.5); addSkill('comm', 0.8);
  const okEnergy = { calm: ['calm'], playful: ['playful', 'calm'], active: ['active', 'playful'] }[f.wants].includes(d.energy);
  const why = [];
  if (!okEnergy) why.push(`${d.name} is ${AD_ENERGY[d.energy][1]}, but they want a ${AD_ENERGY[f.wants][1]} dog`);
  if (f.kids && !d.kids) why.push(`${d.name} isn't comfortable around little kids`);
  if (f.cat && !d.cats) why.push(`${d.name} chases cats`);
  if (f.home === 'apartment' && adSize(d) === 'big') why.push(`${d.name} is a big dog and they live in a small apartment`);
  let html;
  if (wrong.length) {
    A.rep = Math.max(0, A.rep - 2);
    const k = wrong[0], real = k === 'energy' ? `is really ${AD_ENERGY[d.energy][1]}` : k === 'kids' ? (d.kids ? 'is actually great with kids' : 'got scared when their kids ran around') : (d.cats ? 'actually likes cats' : 'really does chase cats');
    html = `<h2>😟 Oops!</h2><p>At the meet-and-greet, the ${esc(f.name)} family found out that ${esc(d.name)} ${real}. That's not what you told them, so they decided to keep looking.</p>
      <p class="lesson">💡 Only tell people what you really know. Spend time with a dog (play, walk, pet) to learn about it before you tell families.</p>`;
    A.fams.splice(fi, 1);
  } else if (idk.length) {
    html = `<h2>🤔 "Can you find out?"</h2><p>The ${esc(f.name)} family says: "Thanks for being honest! Could you find out ${idk.map(k => k === 'energy' ? `how much energy ${esc(d.name)} has` : k === 'kids' ? `if ${adHe(d)}'s good with kids` : `if ${adHe(d)} likes cats`).join(' and ')}? We'll wait."</p>
      <p class="lesson">💡 Play with a dog to learn its energy, pet it a lot to see if it's gentle enough for kids, and walk it to see how it acts with cats.</p>`;
  } else if (why.length) {
    A.rep += 1; A.honest++;
    html = `<h2>🤝 Not the right match</h2><p>You told the truth: ${esc(why[0])}. The ${esc(f.name)} family says: "Thank you for being honest! We'll wait for the right dog."</p>
      <p class="lesson">💡 A good match matters more than a quick adoption. The right family will come for ${esc(d.name)} too!</p>`;
    if (A.honest >= 5) unlock('honest_helper');
  } else if (d.happy < 40 || d.clean < 40 || d.full < 25) {
    const need = d.full < 25 ? `${adHe(d)} looks hungry` : d.clean < 40 ? `${adHe(d)} is muddy and smelly` : `${adHe(d)} looks a little sad and lonely`;
    html = `<h2>💭 Almost!</h2><p>The ${esc(f.name)} family really likes ${esc(d.name)}, but ${need}. "We'll come back after ${adHe(d)}'s had some care!"</p>
      <p class="lesson">💡 Happy, clean, well-fed dogs get adopted. ${d.full < 25 ? 'Feed' : d.clean < 40 ? 'Give a bath to' : 'Play with and pet'} ${esc(d.name)}, then try again.</p>`;
  } else {
    let fee = d.kind === 'dog' ? 90 : 150;
    if (d.puppy) fee += 50;
    fee += d.tricks * 10;
    if (d.happy >= 80 && d.clean >= 80) fee += 10;
    const kit = A.stock.kit > 0; if (kit) { A.stock.kit--; fee += 20; }
    const tip = sharedFact ? 10 : 0;
    sideEarn(fee + tip, `Adoption fee: ${d.name}`);
    A.earned += fee + tip; A.adopted++; A.rep += 2;
    A.happyTails.unshift({ name: d.name, kind: d.kind, color: d.color, fam: f.name, day: S.day }); if (A.happyTails.length > 12) A.happyTails.pop();
    A.dogs = A.dogs.filter(x => x.id !== id); A.fams.splice(fi, 1);
    addSkill('animal', 1.5); fun2(20);
    log(`🏡 The ${f.name} family adopted ${d.name}! You earned ${money(fee + tip)}.`, 'good');
    unlock('first_adopt'); if (A.adopted >= 10) unlock('matchmaker');
    html = `<h2>🏡 ${esc(d.name)} found a forever home!</h2>
      <canvas class="adoptpic big" data-kind="${d.kind}" data-color="${d.color}" width="240" height="120"></canvas>
      <p>The ${esc(f.name)} family is taking ${esc(d.name)} home to ${AD_HOMES[f.home][1]}${f.kids ? ' with their kids' : ''}${f.cat ? ' (and their cat!)' : ''}. ${esc(d.name)} is wagging so hard ${adHis(d)} whole body wiggles!</p>
      <p>Adoption fee: <b>${money(fee)}</b>${kit ? ' (with collar, leash & name tag)' : ''}${tip ? ` + <b>$10</b> tip for teaching them a fun fact` : ''}.</p>
      <p class="lesson">💡 Adoption fees help pay for the dog's vet checkup, vaccines and microchip, and for food for the dogs still waiting.</p>`;
  }
  done(false);
  showModal(html);
  adDrawPics();
}

// ---------- the screen ----------
function adStars() { const n = Math.min(5, 1 + Math.floor(S.adopt.rep / 6)); return '⭐'.repeat(n) + '☆'.repeat(5 - n); }
function adDogCard(d) {
  const A = S.adopt, kn = d.knows;
  const notes = [`📏 ${adSize(d)}`, kn.energy ? `${AD_ENERGY[d.energy][0]} ${AD_ENERGY[d.energy][1]}` : '❔ energy?', kn.kids ? (d.kids ? '👧 good with kids' : '🙅 no little kids') : '❔ kids?', kn.cats ? (d.cats ? '🐱 OK with cats' : '🙅 chases cats') : '❔ cats?'];
  return `<div class="petcard">
    <canvas class="adoptpic" data-kind="${d.kind}" data-color="${d.color}" data-sad="${d.happy < 30 ? 1 : 0}" width="160" height="80" aria-label="${esc(d.name)}"></canvas>
    <div class="jt"><b>${PET_TYPES[d.kind].icon} ${esc(d.name)} ${d.boy ? '♂️' : '♀️'}</b><span class="muted small">${d.age} yr${d.age > 1 ? 's' : ''}${d.puppy ? ' · puppy' : ''}</span></div>
    <div class="muted small">${adBreed(d)}${d.tricks ? ` · knows: ${AD_TRICKS.slice(0, d.tricks).join(', ')}` : ''}</div>
    <div class="muted small">${notes.join(' · ')}</div>
    ${petBar(d.full, '🍖 Food')}${petBar(d.happy, '😊 Happy')}${petBar(d.clean, '🧽 Clean')}${petBar(d.trust, '🤝 Trust')}
    <div class="row">
      ${b('🤚 Pet', `adCare(${d.id},'pet')`)}${b('🎾 Play', `adCare(${d.id},'play')`)}${b(d.walked ? '✅ Walked' : '🦮 Walk', `adCare(${d.id},'walk')`, d.walked ? 'ghost' : 'primary')}
      ${b('🍖 Feed', `adCare(${d.id},'feed')`, 'ghost')}${b('🛁 Bath', `adCare(${d.id},'bath')`, 'ghost')}${A.stock.brush ? b('🪮 Brush', `adCare(${d.id},'brush')`, 'ghost') : ''}
      ${d.tricks < AD_TRICKS.length ? b(`🦴 Teach "${AD_TRICKS[d.tricks]}"`, `adCare(${d.id},'trick')`, 'ghost') : ''}${b('📖 Read about the breed', `adReadAbout(${d.id})`, 'ghost')}
    </div></div>`;
}
function adFamCard(f, i) {
  const A = S.adopt;
  return `<div class="card"><h3>👨‍👩‍👧 The ${esc(f.name)} family <span class="muted small">· waiting ${S.day - f.day ? (S.day - f.day) + ' day' + (S.day - f.day > 1 ? 's' : '') : 'since today'}</span></h3>
    <p>"We live in ${AD_HOMES[f.home][0]} ${AD_HOMES[f.home][1]}. We'd love a <b>${AD_ENERGY[f.wants][1]}</b> dog."
    ${f.kids ? ' We have <b>kids</b> 👧👦.' : ''}${f.cat ? ' We have a <b>cat</b> 🐱.' : ''}${f.home === 'apartment' ? ' Our place is small, so <b>no big dogs</b>.' : ''}</p>
    <div class="row">${A.dogs.map(d => b(`Show ${esc(d.name)}`, `adTell(${i},${d.id})`, 'ghost')).join('') || '<span class="muted">No dogs to show yet.</span>'}</div></div>`;
}
function viewAdopt() {
  const A = ensureAdoptState();
  if (!A.open) return `<div class="card"><h3>🐶 Forever Friends Dog Adoption Center</h3>
    <p>This building is empty, and lots of rescue dogs need homes! The town will let you <b>run your own dog adoption center here for free</b>.</p>
    <ul><li>🤚 Pet, play with, walk, feed and bathe the dogs</li><li>📝 Get to know each dog, and read about dog breeds</li><li>🗣️ Tell families about the dogs and help them find the right one</li><li>💵 Earn the adoption fee when a dog goes home</li><li>🛒 Buy dog supplies at Happy Paws Pet Shop</li></ul>
    <button class="btn primary" onclick="openAdoptCenter()">🐶 Open my adoption center</button></div>`;
  const st = A.stock;
  const facts = Object.entries(A.book).flatMap(([k, n]) => AD_BREED_FACTS[k].slice(0, n).map(f => `<li><b>${PET_TYPES[k].name}:</b> ${f}</li>`)).concat(AD_CARE_FACTS.slice(0, A.bookCare || 0).map(f => `<li><b>Dog care:</b> ${f}</li>`));
  return `<div class="card"><h3>🐶 Forever Friends Dog Adoption Center <span class="muted small">· you own it! ${adStars()}</span></h3>
    <p>🏡 Dogs adopted: <b>${A.adopted}</b> · 💵 Earned from adoptions: <b>${money(A.earned)}</b> · 🐕 Dogs here: <b>${A.dogs.length}/${A.kennels}</b> kennels</p>
    <p class="muted small">Supply closet: 🍖 ${st.food} meals · 🧴 ${st.shampoo} baths · 🦴 ${st.treats} treats · 🎾 ${st.toys} toy boxes · 🎀 ${st.kit} adoption kits · 🛏️ ${st.bed} beds${st.brush ? ' · 🪮 brush' : ''} — <a onclick="setTab('petshop')">buy more at Happy Paws Pet Shop</a></p>
    <div class="row">${b('🍖 Feed everyone', 'adFeedAll()')}${b('🎾 Hand out chew toys', 'adToys()', 'ghost')}${b('🚐 Take in a rescue dog ($25 vet checkup)', 'adRescue()', 'ghost')}${b('🔨 Build a kennel ($150)', 'adBuildKennel()', 'ghost', A.kennels >= 8)}</div></div>
    <h3>🐕 The Dogs</h3>
    ${A.dogs.length ? `<div class="grid petgrid">${A.dogs.map(adDogCard).join('')}</div>` : '<p class="muted">No dogs right now. Take in a rescue dog!</p>'}
    <h3>👨‍👩‍👧 Families Looking for a Dog</h3>
    ${A.fams.length ? `<div class="grid two">${A.fams.map(adFamCard).join('')}</div>` : '<p class="muted">No families right now. More come every morning!</p>'}
    <div class="grid two">
      <div class="card"><h3>📖 My Dog Book <span class="muted small">· ${facts.length} facts learned</span></h3>${facts.length ? `<ul class="small">${facts.join('')}</ul>` : '<p class="muted">Tap "📖 Read about the breed" on a dog to learn real facts.</p>'}</div>
      <div class="card"><h3>📸 Happy Tails <span class="muted small">· dogs that found homes</span></h3>${A.happyTails.length ? A.happyTails.map(h => `<div>${PET_TYPES[h.kind].icon} <b>${esc(h.name)}</b> went home with the ${esc(h.fam)} family <span class="muted small">(day ${h.day})</span></div>`).join('') : '<p class="muted">No adoptions yet. You can do it!</p>'}</div>
    </div>
    <p class="lesson">💡 Real adoption centers check that each dog and family are a good match, so the dog stays in its new home forever.</p>`;
}
function adDrawPics() {
  document.querySelectorAll('canvas.adoptpic').forEach(cv => {
    const w = cv.width, h = cv.height, c = cv.getContext('2d');
    if (cv.dataset.done) return; cv.dataset.done = 1;
    cv.width = w * 2; cv.height = h * 2; c.scale(2, 2);
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#fff4e0'); g.addColorStop(0.72, '#fdebd0'); g.addColorStop(0.72, '#d7c4a5'); g.addColorStop(1, '#c4ad88');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    drawPetAt(c, { kind: cv.dataset.kind, color: cv.dataset.color, happy: cv.dataset.sad === '1' ? 10 : 90, clean: 100, name: '' }, w / 2 - 14, h * 0.82, h / 90, true);
  });
}
const _renderAd = render;
render = function () { _renderAd(); adDrawPics(); };

// ---------- supplies for animals at Happy Paws Pet Shop ----------
function adBuy(k) {
  const A = ensureAdoptState(), [icon, name, price, n, unit] = AD_SUPPLIES[k];
  if ((k === 'brush' && A.stock.brush) || (k === 'bed' && A.stock.bed >= A.kennels)) return nope(k === 'brush' ? 'You already have a dog brush.' : 'Every kennel already has a bed!');
  if (!spend(price, name)) return;
  const key = AD_SUPPLIES[k][6] || k;
  A.stock[key] += n;
  log(`${icon} You bought ${name.toLowerCase()} for your adoption center. Now you have ${A.stock[key]} ${unit}.`); done();
}
function adSuppliesCard() {
  const A = ensureAdoptState();
  return `<h3>🐶 Dog Supplies for Your Adoption Center</h3>
    <p class="muted small">${A.open ? `In your supply closet: 🍖 ${A.stock.food} meals · 🧴 ${A.stock.shampoo} baths · 🦴 ${A.stock.treats} treats · 🎾 ${A.stock.toys} toy boxes · 🎀 ${A.stock.kit} kits · 🛏️ ${A.stock.bed}/${A.kennels} beds` : 'Open your own dog adoption center (east of the pet shop) to use these!'}</p>
    <div class="grid shop">${Object.entries(AD_SUPPLIES).map(([k, [icon, name, price, , , about]]) => `<div class="card item"><div class="jt"><b>${icon} ${name}</b><span class="pay">${money(price)}</span></div><p class="muted small">${about}</p>${A.open ? `<button class="btn primary sm" onclick="adBuy('${k}')">Buy</button>` : ''}</div>`).join('')}</div>`;
}

// ---------- the building ----------
Object.assign(PLACES, {
  adopt: { kind: 'place', far: true, shop: true, town: 'maple', name: 'Dog Adoption Center', icon: '🐶', r: [1720, 414, 190, 140], door: [1815, 414], blurb: 'Your own dog adoption center! Care for rescue dogs and help families adopt them.' },
});
Object.assign(ENTRANCE, {
  adopt: { facade: 'siding', wall: '#fff3e0', door: 'swing', doorCol: '#e65100', signBg: '#fb8c00', signFg: '#fff', hours: [8, 20], inside: '#fff8ee', awning: '#ffb74d', keeper: false },
});
INTERIORS.adopt = c => {
  iWall(c, '#fff3e0', { tiles: true }); iFloor(c, 'tile', ['#efe3cf']); iLights(c, 'strip', [250, 750]);
  iSign(c, 330, 22, 340, 28, '#fb8c00', '#fff', '🐶 FOREVER FRIENDS ADOPTION', 13);
  iBoard(c, 40, 70, 210, 110, '#fff', 'HAPPY TAILS ❤️', S.adopt && S.adopt.happyTails.length ? S.adopt.happyTails.slice(0, 4).map(h => `🏡 ${h.name} + ${h.fam}s`) : ['Your adopted dogs', 'will go here!'], '#e65100');
  const dogs = (S.adopt && S.adopt.dogs) || [];
  for (let k = 0; k < 4; k++) {
    const kx = 290 + k * 170, ky = 150;
    c.fillStyle = '#f6ead6'; c.fillRect(kx, ky, 150, 118);
    if (S.adopt && S.adopt.stock.bed > k) { c.fillStyle = '#7e57c2'; c.beginPath(); c.ellipse(kx + 75, ky + 106, 52, 10, 0, 0, Math.PI * 2); c.fill(); }
    const d = dogs[k]; if (d) drawPetAt(c, { kind: d.kind, color: d.color, happy: d.happy, clean: d.clean, name: '' }, kx + 62, ky + 106, 1.1, true);
    c.strokeStyle = '#9aa3aa'; c.lineWidth = 2; for (let j = 0; j <= 150; j += 15) { c.beginPath(); c.moveTo(kx + j, ky); c.lineTo(kx + j, ky + 118); c.stroke(); }
    c.beginPath(); c.moveTo(kx, ky); c.lineTo(kx + 150, ky); c.stroke();
    if (d) iSign(c, kx + 35, ky - 26, 80, 20, '#e91e63', '#fff', d.name.toUpperCase(), 10);
  }
  iPeople(c, [[160, 330, 2, S.look || guest(70)]]);
};
PLACE_VIEWS.adopt = () => viewAdopt();
const _petshopView = PLACE_VIEWS.petshop;
PLACE_VIEWS.petshop = () => _petshopView() + adSuppliesCard();
TABS.splice(TABS.findIndex(t => t.id === 'vet') + 1, 0, { id: 'adopt', icon: '🐶', name: 'Adoption' });
ACHIEVEMENTS.push(
  { id: 'first_adopt', icon: '🏡', name: 'Forever Home', desc: 'Help a dog get adopted at your adoption center.' },
  { id: 'matchmaker', icon: '🐶', name: 'Dog Matchmaker', desc: 'Help 10 dogs get adopted.' },
  { id: 'honest_helper', icon: '🤝', name: 'Honest Helper', desc: 'Tell 5 families the honest truth when a dog wasn\'t right for them.' },
);
