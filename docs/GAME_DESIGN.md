# Nainital: game design

This is the living design. It starts as a copy of sections 2 and 3 of [MASTER_PROMPT.md](MASTER_PROMPT.md).
When the design changes, change it here and write the reason in [DECISIONS.md](DECISIONS.md).

## The game

**One line:** GTA-style freedom, but with a pahadi heart: come home to Nainital, earn a living on its roads and lake, and stop the people who are digging the hills hollow.

**Scale target:** one dense, believable town, not a huge empty map. About 2 to 3 hours of story and 4 to 6 hours of side content. Think of a polished mobile open-world game with stylised-realistic graphics. Do **not** chase GTA V realism on a phone.

**Pillars**
1. *Nainital itself is the star.* Lake, Mall Road, fog, pine and oak slopes, tin roofs, chai, temple bells.
2. *Earn and rise.* From ₹500 and a borrowed scooter to your own taxi, boat and house.
3. *Hill driving is a skill.* Slopes, hairpins, narrow roads, fog, rain.
4. *Consequences.* The town reacts: police, reputation, prices, dialogue.

**Cast (all fictional)**
- **Arjun Bisht**, 24, the player. Returns from Haldwani when his father's taxi business collapses.
- **Meera Joshi**, 25, local reporter and photographer. Main ally. Playable in missions 5 and 13. *I may supply my own Blender female character for her: build against a standard humanoid skeleton so her model can be swapped in.*
- **Harish da**, mechanic near Tallital. Garage, repairs, humour.
- **Bahadur chacha**, old boatman who knows every secret of the lake.
- **Inspector Negi**, honest but under pressure.
- **Vikram Saxena**, owner of **Shikhar Infra**, a fictional builder cutting hillsides illegally. Main villain.

**Tone:** warm, funny, tense when needed. All menus, objectives and dialogue ship in English first, with a few natural Hindi and Kumaoni words ("da", "chacha", "chai"). Keep every string in language files from day one so Hindi can be added in phase 7. Subtitles on by default.

---

## Story missions

Coordinates are `(x, z)` in metres. They were checked against the current collision and road data: standing points are dry and unblocked, and driving points sit on the connected road network. Re-validate them in phase 2, and again after the phase 1 terrain fix.

| # | Mission | Place and anchors | Gameplay | New system it introduces | Reward |
|---|---|---|---|---|---|
| **Act 1: Homecoming** | | | | | |
| 1 | Wapsi (The Return) | Tallital (-71,-43) → Mall Road (-155,-687) | Get off the bus, meet Harish da, ride his scooter 0.75 km to Mall Road | Objectives, dialogue, checkpoints | ₹500 |
| 2 | Pehli Sawari (First Fare) | Tallital → lakeside hotel (-597,-1172), 1.4 km | First taxi fare; a comfort meter punishes crashes and harsh braking | Taxi job, money | ₹1,200 |
| 3 | Naav Wala (The Boatman) | Dock (-752,-1228) → open water (-460,-690) | Row out with Bahadur chacha and recover a drifting boat before the rain | Boats | ₹1,500 |
| 4 | Bada Bazar Express | Bada Bazar (-1041,-1390) | Three timed deliveries through narrow lanes | Delivery job, phone UI | ₹2,000 |
| **Act 2: Suspicion** | | | | | |
| 5 | Tasveer (The Photograph) | Drive to (-287,-1651), walk to Snow View (-200,-1703) | As Meera, photograph illegal digging without being seen | Camera, stealth vision cones | ₹3,000 |
| 6 | Peecha (The Tail) | Sukha Tal road (-1859,-1338) → west road (-2458,-215), 2.5 km | Tail a Shikhar truck: not too close, not too far | Tailing AI | ₹4,000 |
| 7 | Thandi Sadak ki Raat (Night on the Cold Road) | Lakeside path (-960,-984) → (-355,-234) | Night walk, ambush, foot chase | Night, melee | ₹5,000 |
| 8 | Flats ki Shaam (Evening at the Flats) | The Flats (-939,-1229) | Protect Harish da's stall at the fair, brawl, then escape the police | Crowds, wanted level | ₹6,000 |
| **Act 3: Cracks** | | | | | |
| 9 | Barsaat (The Rains) | Mall Road (-155,-687) | Storm and road cracks: rescue three people, divert traffic | Storm, scripted road damage | ₹8,000 |
| 10 | Brake Fail | Snowview Road (-287,-1651) → hospital road (-1044,-1394), 3.4 km, 270 m drop | Bring an injured site worker down the hill with failing brakes | Slope physics, ambulance handling | ₹8,000 |
| 11 | File Number 47 | Fictional Shikhar office, Mallital (-903,-1369) | Enter the office, find the file, leave quietly | Interiors, keys and alarms | ₹10,000 |
| 12 | Haldwani Road | Tallital (-70,-41) → highway exit (-513,1225), 1.8 km | High-speed downhill chase to stop the evidence leaving town | Chase AI, fixed valley terrain | ₹15,000 |
| **Act 4: Naini** | | | | | |
| 13 | Tiffin Top | Trail start (-906,-417) → Tiffin Top (-1303,-371), 4 km of path; add a mid-way checkpoint | As Meera, trek in fog and bring a frightened witness down | Companion AI, stamina | ₹15,000 |
| 14 | Jheel ke Beech (Middle of the Lake) | Lake, night (-460,-690) | Boat chase and a standoff on the water | Boat combat | ₹20,000 |
| 15 | Naini Peak | Trail start (-1949,-2113) → peak (-2201,-2657), about 390 m climb | Final climb and confrontation, two endings: publish the evidence, or take the money | Choice, ending, free-roam epilogue | ₹50,000, or ₹2,00,000 and lost reputation |

Every mission has: a start marker, intro lines, 2 to 5 objectives, at least one checkpoint, clear fail reasons, instant retry, a results card (time, damage, money) and replay from the phone.

**Side content**
- Taxi, food/parcel delivery, boat rides for tourists, tow jobs for Harish da.
- 6 bike hill-climbs, 4 car time trials, 3 boat races.
- 20 photo spots, 40 collectible old postcards, 5 treks (including Naini Peak and Land's End).
- 12 random street events: lost child, stuck bus, brake failure, pickpocket, landslide stones on the road, and similar.

**Progression:** reputation levels 1 to 10 unlock vehicles, jobs, special district events and discounts. Do not lock the map behind the story.

**Starting economy (put in `data/economy.json`, then balance by simulation)**
| Item | Price |
|---|---|
| Chai (small heal) / meal (full heal) | ₹20 / ₹150 |
| Repair | ₹10 per 1% damage |
| Used scooter / motorcycle | ₹12,000 / ₹35,000 |
| Hatchback taxi / hill jeep | ₹90,000 / ₹2,20,000 |
| Own boat | ₹60,000 |
| Rented room / lake-view house | ₹15,000 / ₹3,00,000 |
| Hospital / police fine | 5% of cash, max ₹2,000 / ₹500 per star |

**Garage upgrades** (three levels each): brakes, engine, tyres, suspension, body strength. Start at 15%, 25% and 40% of the vehicle's price. Paint and roof carriers are cosmetic.

**World map layers:** jobs, missions, shops, garage, homes, collectibles, police, discovered viewpoints. Fast travel only between discovered taxi stands, for a small fare, and never during a mission or a chase.

A normal taxi or delivery job should pay ₹300 to ₹900 for 2 to 4 minutes of play. No real-money purchases.

**Police:** 0 to 3 stars. Crimes must be witnessed. Escape by breaking line of sight, changing vehicle or waiting. Being caught means a fine and a respawn, never lost story progress.

**Respect rules (hard):**
- Weapons auto-holster and cannot be used within the temple, schools, hospital and other places of worship. No missions with violence there.
- No child characters as targets of any damage. No gore. Pedestrian hits stay cartoon-light with no blood in the release build.
- No real person, business, party, religion or community as a villain or joke.
