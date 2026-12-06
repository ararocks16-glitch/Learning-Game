# The Big Game of Life

A browser life-simulation game for kids. Plain HTML/CSS/JS, no build tools needed to play: open `index.html`.

- `js/data.js`: jobs (392: the first 132, 256 more, then 4 camp jobs; only add new jobs at the END so saved games keep their job), skills, sports, items, homes, goals
- `js/game.js`: game rules
- `js/map.js`: the town (drawing, roads, travel)
- `js/world.js`: the big world around the town (terrain tiles, highways, camera, minimap)
- `js/trips.js`: things to do at the far places (beach, mountain, lake, camp, village, wildlife park)
- `js/people.js`: drawn characters and the character creator
- `js/money.js`: the 21 side-money ideas, weather, stocks, books
- `js/home.js`: what homes include, furniture, supplies, snacks, paintings on walls
- `js/room.js`: the realistic drawing of the inside of your home
- `js/door.js`: your front door (you open it to go inside)
- `js/entrance.js`: doors, signs and opening hours for every building
- `js/interior.js`: the detailed inside of every building
- `js/pets.js`: pets (pet shop, vet, caring for pets, pets in your room)
- `js/towns.js`: the 4 other towns (Seaside Bay, Pinecrest, Snowpeak, Riverside Village)
- `js/calendar.js`: dates, seasons, birthdays and aging, holidays, town events and fireworks, voting for mayor, news, weather forecast
- `js/life.js`: thirst and drinks, getting sick, chores and messes, trash day and recycling, real groceries that spoil, recipes, haircuts, emergencies, volunteering
- `js/social.js`: friends, family, neighbors, boss and coworkers, the phone and its apps
- `js/work2.js`: job shifts, vacation and sick days, credit score, yearly taxes, budget planner, electric bill
- `js/cars.js`: driver's license, gas station, car care, rush hour, traffic lights, hair salon, airport and trips
- `js/build.js`: buying land and building your own house
- `js/toys.js`: toys (buy at the Mall, play at home, kites and balls outside)
- `js/capybara.js`: Capybara Hot Springs, a real board game (you, friends on the same screen, and robot players)
- `js/everyday.js`: stores at far places (camp store, beach shack...), going to bed anywhere, saying nice things, holiday trees
- `js/home2.js`: things breaking at home, the real garden, decorating, roommates, moving day, wild animals, safety
- `js/people2.js`: brothers and sisters, Grandma, pen pals, promotions, hiring workers, first-day training, graduation and student loans, retirement
- `js/town2.js`: bank statement and checks, savings jars, mailbox, yard sale, sales and coupons, library card, sit-down restaurant, checkups and glasses, movies, post office and online shopping, bus schedules, recycling center
- `js/home3.js`: chore chart and allowance, door locks and doorbell camera, saving water, bunk bed, snow day fun, lost and found
- `js/hobbies.js`: pet tricks, pet shows, animal shelter and fostering, bird feeder and nature journal, music lessons and recitals, art fair, sports teams, swimming, cook-off, game night, photography
- `js/town3.js`: fire and police station tours, museum, farmers' market, marching in the parade, road work, storm warnings, teen jobs, job references, sales tax, charity, time zones and jet lag, language classes
- `js/money2.js`: 38 more ways to make money (gigs, crafts, bees and chickens, videos and games, flipping, cards, CDs, contests, lost pets)
- `js/interact.js`: walking around your home; Grab / Put in (fridge, snack cabinet, stove, microwave), Play, toilet Use + Flush, sink and shower Use + Turn off; search bars in shops; tip jars
- `js/holidays2.js`: $5 of game money each day you play; holiday events you join or miss (Christmas presents, Thanksgiving give-out, Easter egg hunt, New Year's party, birthday party...), the big town Christmas tree
- `js/life4.js`: height chart, getting dressed and work uniforms, wisdom tooth, family photo wall, baking with Grandma, sleepovers, pets growing up, aquarium care, science experiments, learning to ride a bike, life-skill lessons, real homework, book club, model kits, gardening club, lunch breaks, carpooling, counting change
- `js/town4.js`: horse riding, farm seasons, aquarium, bowling, roller rink, ice cream truck, car show, hospital visits, mini golf, water park, family camping, stargazing, more countries and passports, beach tides, nature walks
- `js/money3.js`: 32 more ways to get money (neighbor jobs, stands, party jobs, newspaper, movie extra, scrap metal, rare coins, savings challenge, dog treats, jam, plants, bouquets); the Brush Teeth button
- `js/money4.js`: 20 more ways to get money
- `js/reading.js`: real books you pick up and read page by page, the daily newspaper, fliers in the mail (jobs, events, sales), the quick-action buttons at the top (brush teeth, wash hands, toilet, shower, clean, eat, read, sleep)
- `js/ui.js`: screens
- `js/wallet.js` (loads after ui.js): bank account (pay is deposited) + cash wallet, ATMs, "Where did my money go?", saving with a backup copy
- `js/adopt.js`: your own Pet Adoption Center: dogs, cats, small pets (hamsters, guinea pigs, rabbits), fish and birds (care for them, learn about them, tell families honestly, earn adoption fees) + animal supplies sold at Happy Paws Pet Shop. The animals are saved as `S.adopt.dogs` so old saves keep working
- `js/games.js` (loads last): the 🎲 Games room with the Puppy Pals (our own cartoon dogs, not characters from a TV show): Simon Says, Sweet Treat Trail (color board game), Poison the Candy, Make the Teacher Mad, Hide and Seek, Tag

## What the game must never have (the owner's rules)

- No dating, boyfriends/girlfriends, weddings or getting married. Valentine's Day is only about friendship cards with friends and family.
- No having babies.
- Nothing pretend that isn't real, like dragons (the Bearded Dragon lizard is OK because it's a real animal).
- Everything should be like the real world and kind; players can only say nice things.

## Where the game is played

1. **Vercel website** (the owner connected Vercel to the GitHub repo `ararocks16-glitch/Learning-Game`).
   Vercel serves the plain files as-is: `index.html` at the top of the repo, no build step.
   Every push to the `main` branch updates the website automatically (about a minute).
   Pushes to other branches only make "preview" links; they do not change the real website.
2. **claude.ai Artifact** (below), and 3. the one-file download.

The owner is not a programmer. Explain things simply, and tell them when they need to do something themselves.

## The Artifact copy (only the owner plays it)

- The game is played in the owner's claude.ai Artifacts (pinned in their sidebar). That is the only place it's played.
- It must stay **private**: only the owner can play it. Never share it, never change who can open it, and never post it anywhere else.
  (Only the owner can share it, from the page's Share menu, if they ever choose to.)
- Keep the same artifact URL forever, so the owner always plays the newest version there.

## Always republish the playable web page after changes

The game is published as a web page so the user can always play the newest version:
https://claude.ai/artifact/Faqvr9mFAk22ZSvkjTXGEs

After ANY change to the game:
1. Run `python3 tools/build-artifact.py` (writes `dist/play.html`).
2. Republish with the Artifact tool to the URL above: `file_path` = `dist/play.html`, `url` = the URL above,
   and `files` = `{"css/style.css": "css/style.css", "js/data.js": "js/data.js", "js/game.js": "js/game.js", "js/people.js": "js/people.js", "js/map.js": "js/map.js", "js/world.js": "js/world.js", "js/money.js": "js/money.js", "js/home.js": "js/home.js", "js/room.js": "js/room.js", "js/door.js": "js/door.js", "js/entrance.js": "js/entrance.js", "js/interior.js": "js/interior.js", "js/trips.js": "js/trips.js", "js/towns.js": "js/towns.js", "js/pets.js": "js/pets.js", "js/calendar.js": "js/calendar.js", "js/life.js": "js/life.js", "js/social.js": "js/social.js", "js/work2.js": "js/work2.js", "js/cars.js": "js/cars.js", "js/build.js": "js/build.js", "js/toys.js": "js/toys.js", "js/capybara.js": "js/capybara.js", "js/everyday.js": "js/everyday.js", "js/home2.js": "js/home2.js", "js/people2.js": "js/people2.js", "js/town2.js": "js/town2.js", "js/home3.js": "js/home3.js", "js/hobbies.js": "js/hobbies.js", "js/town3.js": "js/town3.js", "js/money2.js": "js/money2.js", "js/interact.js": "js/interact.js", "js/holidays2.js": "js/holidays2.js", "js/life4.js": "js/life4.js", "js/town4.js": "js/town4.js", "js/money3.js": "js/money3.js", "js/money4.js": "js/money4.js", "js/reading.js": "js/reading.js", "js/ui.js": "js/ui.js", "js/wallet.js": "js/wallet.js", "js/adopt.js": "js/adopt.js", "js/games.js": "js/games.js"}`.
   (Read the artifact first if this session hasn't, as the tool requires.)
3. Commit, then push to BOTH the session branch and `main` (`git push origin HEAD:main`).
   Pushing to `main` is what updates the Vercel website. Check that the push said it worked.

To give the owner a file to download (one file, works offline): run `python3 tools/build-download.py` and send `dist/The-Big-Game-of-Life.html`.

## The second game: Pet Adoption Center (its own game)

A separate game in the `pet-adoption/` folder: you run your own pet adoption center (dogs, cats, small pets, fish, birds),
learn about the animals, tell families honestly, earn adoption fees and spend them in the Pet Shop.
It does NOT share anything with The Big Game of Life (its own save in the browser, its own files).

- `pet-adoption/index.html`, `style.css`, `game.js` (all the rules)
- `pet-adoption/art.js`: the animal drawings, copied once from the Big Game (`js/pets.js`, `js/room.js`, `js/map.js`). If those drawings change, copy them again.
- Website: `/pet-adoption/` on the Vercel site (push to `main`, same as the Big Game).
- Artifact (private, pinned in the owner's sidebar): https://claude.ai/artifact/RWXvHq4eHTRKt4f2TagxjA
  After changes, republish the 4 files with `publish_files` to that artifact (`as` = `index.html`, `style.css`, `art.js`, `game.js`). Same privacy rules as the Big Game artifact.
- One-file download: `python3 tools/build-pets.py` writes `dist/Pet-Adoption-Center.html`.
