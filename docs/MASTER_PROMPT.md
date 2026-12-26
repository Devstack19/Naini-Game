# NAINITAL: master build prompt for Claude Code

You are the lead developer of **Nainital**, an offline, single-player, third-person open-world game for Android, set in the real town of Nainital, Uttarakhand. The repo already contains a working prototype. Your job is to grow it, phase by phase, into a finished small open-world game with a story, money, vehicles, jobs, police, living streets, weather and much better visuals.

**Use simple, clear English everywhere: chat, code, comments, commits and docs.** This file lives at `docs/MASTER_PROMPT.md`.

---

## 0. How to work (read first, applies always)

1. **One phase at a time.** Do the phases in section 6 in order. At the end of each phase, stop, show me the result (screenshots, test output, what changed, how I can play it) and wait for me to say "go ahead".
2. **Never break the playable game.** After every commit the game must start, and `npm test` must pass.
3. **Plan, then code.** At the start of a phase, read the relevant code, write `docs/phases/phase-N.md` (tasks, files touched, risks, acceptance checks), show me a short summary, then build.
4. **Small commits** on a branch `phase-N-name`. Do not push, merge to the default branch, force-push or rewrite git history unless I say so.
5. **Ask before:** deleting files I made, changing the engine, adding a dependency over 200 KB minified, buying or downloading paid assets, or changing the package id.
6. **Be honest.** If something was not tested on a real phone, say so. Never claim an fps you did not measure. If a target cannot be met, tell me and offer the two best options.
7. **Data over code.** Missions, dialogue, prices, vehicles, shops and spawn points live in JSON files, not inside logic.
8. **Memory across sessions.** Keep `docs/PROGRESS.md` current (done, in progress, next, known bugs). Start every new session by reading `CLAUDE.md`, `docs/PROGRESS.md` and the current phase in this file.
9. If a decision is small and reversible, choose the sensible option, note it in `docs/DECISIONS.md`, and continue.

---

## 1. What exists today (verified by reading and running the repo)

**Stack:** Three.js 0.160.1 bundled with esbuild into `game/app/src/main/assets/run.js`, shown in a hardware-accelerated offline Android WebView (`game/app/src/main/java/in/lakerun/Main.java`). Package id `in.lakerun`, version 0.2, minSdk 29, targetSdk 37. No internet permission.

**Works already**
- Playable bounds: x from -2600 to 1630, z from -2770 to 1240 (metres). +x is east, -z is north. Lake surface is y ≈ 0.
- Real lake outline, elevation grid (161 × 161 samples, 30 m apart), 124 road/path sections, 111 named places, 3,504 building meshes from 3,586 footprints.
- Walk, run, jump, swim, shoot, reload, enter/exit car and bike, crash damage with real mesh deformation, 15-joint ragdoll, health.
- Minimap, full map with pan/zoom, waypoint, fast travel, touch sticks, keyboard, HD/Lite graphics.
- Custom water shader with reflections, shadows, textured roads, modelled Tallital bus stand (`stand.glb`), Mallital Flats, Boat House Club, Capitol Cinema and Naina Devi temple court.
- `node tools/check.cjs` runs headless simulation checks and passes.

**Measured numbers (headless probe)**
| Item | Value |
|---|---|
| Total mesh objects in the scene | about 2,060 |
| Total triangles | about 856,000 |
| Instanced static batches | 569 |
| One car | 88 separate meshes |
| One bike | 22 separate meshes |
| One pedestrian / the hero | 27 / 51 separate meshes |
| Roads and paths | 57.4 km total; 51.7 km form one connected network |
| Drivable roads (half-width 2 m or more) | 43.1 km; only 36.8 km connect to each other, the rest are islands to join or close off |
| Highest ground in bounds | about 620 m above the lake, near Naini Peak |
| Simulation cost | under 0.1 ms per step on a server CPU, so rendering is the bottleneck |

**Known gaps and traps. Handle these; do not rediscover them.**
1. `game/src/main.js` is one 1,172-line file with many shared globals.
2. `tools/check.cjs` tests by string-replacing source text (for example the `WebGLRenderer(...)` call and `\nstation()`). It will break during refactoring, so replace it with a proper harness in the same phase.
3. Each vehicle and human is dozens of draw calls. This must be fixed **before** adding more traffic or people.
4. Only 3 traffic cars and 13 pedestrians exist, and they move on the lake-ring curve, not on the road network.
5. Terrain bug: `elevationAt()` uses `max(.6, h*.93)`. This flattens everything lower than the lake. About 36% of elevation samples are affected (the data goes down to -579 m), so the Haldwani and Bhowali side valleys are flat. Fix it so the land drops away outside the lake basin, while the lake, shore and town stay in place.
6. Slope has no effect on vehicle speed. In a hill-station game it must.
7. No save game, missions, money, NPC dialogue, interiors, day/night, weather or real audio (only synthesised tones).
8. `Main.java` serves assets only from paths matching `/[a-zA-Z0-9_.-]+`, so **subfolders fail**. MIME types are missing for `.glb`, `.wasm`, `.json`, `.ogg`, `.mp3` and `.ktx2`. Extend this safely (reject `..`), and add `application/wasm` before using any WASM decoder.
9. `build.ps1` and `Play.ps1` are Windows-only with fixed SDK paths. JavaScript bundling itself works on any OS.
10. The repo tracks APKs, large `.blend` files, screenshots, logs and a `previous/` copy. New large binaries need a policy.
11. Signs in the scene use real business and brand names, and `source/signs` has a Tata graphic and a bus-corporation graphic. Fine for a private prototype, not for release. See section 7.
12. Map labels can mislead. "Gate 1 (Mallital)" and "Gate 2 (Tallital)" sit 88 m and 42 m above the lake beside the university campus; they are not on Thandi Sadak. The Zoo and Tiffin Top have no drivable road nearby in the data. Use the anchors in section 3.
13. Git history is about 280 MB, and there is no licence file at the repo root.
14. The README says physical phones have never been tested.

---

## 2. The game we are making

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

## 3. Story missions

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

---

## 4. Technical direction

**Engine decision:** stay on **Three.js + WebView** for now. Everything is text-based, testable headless, and the town already works. Keep all game content in engine-neutral data (JSON, GLB, PNG/KTX2) so that a move to Unity, Unreal or Godot stays possible.

**Engine gate at the end of phase 3:** test on a real mid-range phone. If, after optimisation, the busiest Mallital scene is below 30 fps on Lite, stop and give me a written comparison of porting options with effort. Do not port on your own.

**Target structure**
```
game/src/
  core/      loop, events, input, save, rng, assets, settings
  world/     terrain, water, roads, roadGraph, buildings, vegetation, landmarks, sky, weather
  entities/  player, npc, vehicle, boat, ragdoll
  systems/   physics, combat, traffic, crowd, police, economy, jobs, missions, dialogue, audio, camera
  ui/        hud, map, phone, shop, menus, subtitles
  data/      missions/*.json, dialogue/*.json, vehicles.json, shops.json, economy.json, anchors.json
  main.js    wiring only
game/tests/  headless simulation, mission validator, screenshots
game/tools/  existing Python/Node tools plus Blender export scripts
docs/        PROGRESS, DECISIONS, GAME_DESIGN, ASSET_LICENSES, phases/
```

Rules: plain JavaScript ES modules with JSDoc types, fixed 60 Hz simulation separate from rendering, seeded random for tests, no `localStorage` calls outside `core/save.js`, no DOM access outside `ui/`, dispose GPU resources on unload.

**Performance budgets (real mid-range phone; these are targets, not current values)**
| | HD | Lite |
|---|---|---|
| Frame rate | 30+ fps | 30+ fps, aim for 45 |
| Draw calls | ≤ 250 | ≤ 150 |
| Visible triangles | ≤ 600k | ≤ 300k |
| Active pedestrians / traffic | 24 / 12 | 12 / 6 |
| App size | ≤ 150 MB | same |
| Cold start to playable | ≤ 12 s | same |

Techniques: one merged mesh per rigid vehicle body plus wheels, one skinned mesh per human, instancing, LODs, impostor trees, 256 m world chunks, distance and frustum culling, texture atlases, Meshopt-compressed GLB, KTX2 textures if measured to help, pooled objects, no per-frame allocations. Mesh deformation on crashes must keep working after merging.

**Physics:** keep the custom fixed-step physics and spatial grid. Improve the car with a bicycle-style tyre model, engine force, gravity along slopes, handbrake, surface grip and wet roads. Bring in a physics library only if this clearly fails, and ask me first.

**Save format:** versioned JSON with migrations, 3 slots plus autosave, written after missions, purchases and every 60 s. Keep a backup copy and recover from a corrupt save.

**Mission format (extend as needed)**
```json
{
  "id": "m02_pehli_sawari",
  "act": 1,
  "title": "mission.m02.title",
  "requires": ["m01_wapsi"],
  "start": { "anchor": "tallital_stand", "radius": 4 },
  "objectives": [
    { "type": "enterVehicle", "tag": "taxi", "text": "obj.enter_taxi" },
    { "type": "pickup", "npc": "tourist_01", "anchor": "tallital_stand" },
    { "type": "drive", "anchor": "lakeside_hotel_road", "comfortMin": 40, "checkpoint": true }
  ],
  "failIf": ["playerDown", "vehicleDestroyed", "comfortBelowMin"],
  "reward": { "money": 1200, "rep": 40 }
}
```

**Mission validator (required):** for every mission, check that anchors exist, are in bounds, dry where needed, not inside buildings and reachable by foot or road graph; that dialogue ids exist; and that each mission can be completed by a scripted headless bot.

---

## 5. Art and Blender pipeline

**Style:** stylised-realistic. Correct proportions, PBR materials, natural colour, soft haze. Consistency matters more than detail.

**Workflow:** Blender 5.3 on my Windows PC with an RTX 5070 laptop GPU. If the Blender MCP connection is available, use it live. Otherwise write Python scripts and run `blender --background`. Every asset must be reproducible or have its source `.blend` kept.

**Export rules:** metres, +Y up GLB, applied transforms, origin at ground centre, named nodes, LOD0/1/2, one material atlas where possible. Validate each GLB, and render a turntable preview to `docs/previews/`.

**Asset list, in order**
1. **Humanoid base** with one shared skeleton (Mixamo-compatible bone names): hero Arjun, Meera placeholder, 4 body variants with swappable tops, trousers, hair, shawl, cap and sweater. LOD0 ≤ 12k triangles for heroes, ≤ 5k for the crowd.
2. **Animations:** idle ×3, walk, run, sprint, start/stop, turn, jump, land, swim, tread, enter/exit car, ride scooter, drive, row, aim, shoot, reload, punch combo, block, hit, fall, get up, talk ×3, phone, sit, drink chai, take photo. Blend them with a proper state machine and use foot placement on slopes. The ragdoll must blend from and back to animation.
3. **Vehicles, original designs with no real logos:** scooter, motorcycle, hatchback taxi, hill jeep, SUV, pickup, hill bus, ambulance, police jeep. Separate wheels, steering, lights, glass, simple interior. LOD0 ≤ 15k triangles.
4. **Boats:** rowing boat, pedal boat, small sail boat, police launch.
5. **Kumaoni building kit:** stone base, plaster walls, sloped tin roofs, wooden balconies, shopfronts, shutters, water tanks, wires, stairs, retaining walls. Replace today's flat-roof city-block look: use the real footprints, but give small and mid-size buildings pitched roofs, varied floors and hill foundations.
6. **Landmark polish:** Tallital stand, Mall Road, Boat House, Flats, Naina Devi temple, Capitol area, St. Francis church, Bada Bazar, Snow View with ropeway, zoo gate, Raj Bhavan, Thandi Sadak, Tiffin Top, Naini Peak.
7. **Nature:** deodar, pine, oak, rhododendron, ferns, rocks, grass patches near the camera, impostors far away.
8. **Interiors (small, loaded on entry):** chai shop, Harish da's garage, Arjun's room, hotel lobby, Shikhar office.

**Rendering upgrades:** colour-managed output with ACES or AgX tone mapping, environment light from the existing sky HDR, better sun and shadow framing, contact shadows, height fog in the valley, better lake (depth colour, shore foam, wakes, night light reflections), emissive windows and street lamps, wet roads.

---

## 6. Phases

### Phase 0: Safety, repo and baseline
- Tag the current state as `prototype-v0.2`. Create `CLAUDE.md`, `docs/PROGRESS.md`, `docs/DECISIONS.md`, `docs/ASSET_LICENSES.md` and `docs/GAME_DESIGN.md` from this prompt.
- Add `npm run dev` (desktop browser, live reload), `npm run build`, `npm test`. Keep the PowerShell scripts working.
- Fix asset subfolders and MIME types in `Main.java`.
- Propose a clean-up plan for APKs, logs, `previous/` and large binaries, using Git LFS or GitHub Releases. Show me the list first. Delete nothing until I agree.
- Add an on-screen debug panel: fps, draw calls, triangles, memory, position.
- Guide me step by step to install and test on my real phone, and record the numbers.
- **Accept when:** the game plays the same as before, tests pass, and real-phone baseline numbers are written down (or clearly marked as pending on me).

### Phase 1A: Clean foundation
- Split `main.js` into the structure above with **no gameplay change**. Move one system at a time with a test pass after each.
- Replace the string-patching test harness with importable modules and dependency injection.
- Merge vehicle and human meshes. Keep deformation and ragdoll.
- Add the save system, settings, event bus, seeded RNG and language files.
- **Accept when:** all old checks still pass, a car is ≤ 6 draw calls and a pedestrian ≤ 3, and save/load works. Stop and show me.

### Phase 1B: World foundation
- Upgrade Three.js from 0.160 to a current release in its own commit, with before/after screenshots from fixed cameras. Roll back if visuals or speed regress.
- Fix valley terrain and add world chunks.
- Build the road graph from `city.json`: join or close the disconnected roads, add A* routes, and show the route on the map instead of a straight line.
- **Accept when:** a route from Tallital to Bada Bazar follows roads (about 1.9 km), the Haldwani road visibly descends, and the lakefront has not moved.

### Phase 2: Vertical slice (the most important phase)
- Mission engine, dialogue and subtitles, objective HUD, markers, checkpoints, results card, phone UI.
- Money, chai shop, repair, taxi job, delivery job.
- Boat driving. Slope-aware vehicle physics.
- Complete missions 1 to 4 with placeholder art where needed.
- Mission validator and headless bot.
- **Accept when:** a new player can start fresh, finish missions 1 to 4, buy something, close the app and continue. This must be **fun** before we go on. Give me a 10-question playtest form.

### Phase 3: Characters, animation and engine gate
- New humanoid, animation state machine, clothing variants, Arjun, Meera, Harish da, Bahadur chacha, Negi and Vikram.
- Enter/exit vehicle animation, better camera (collision, shoulder swap, smoothing), aim assist for touch.
- Run the engine gate from section 4 and report.
- **Accept when:** no primitive-shape humans remain, there is no obvious foot sliding, and budgets are met on a real phone.

### Phase 4: Living town
- Traffic on the road graph: lanes, give way, hairpins, horns, parking, buses, one-way and pedestrian-time rules on Mall Road.
- Pedestrians with simple routines: tourists, shopkeepers, students, porters. Reactions to horns, rain, crashes and danger.
- Police and wanted system, melee, better gunplay, safe zones.
- Random street events.
- **Accept when:** a 30-minute automated soak test runs without crashes, permanent traffic jams or memory growth.

### Phase 5: Make it beautiful
- Building kit, landmark polish, vegetation, lake, lighting, day/night cycle, fog, rain, winter snow option.
- District by district: Tallital → Mall Road → Mallital and Bada Bazar → Thandi Sadak → Snow View → Ayarpatta and Tiffin Top → Zoo and Haldwani road → Naini Peak.
- After each district give me before/after screenshots from the same cameras.
- **Accept when:** each district is recognisable from three fixed cameras, and budgets still hold.

### Phase 6: Full story and side content
- Missions 5 to 15, both endings, epilogue. All side content, vehicle and home ownership, reputation, collectibles, interiors.
- Balance the economy with a simulation script.
- **Accept when:** the bot completes all 15 missions, and I can finish the story by hand without a blocker.

### Phase 7: Sound and polish
- Engine sounds by RPM, horns, footsteps by surface, lake, birds, rain, temple bells at a distance, market, UI. Original or properly licensed music.
- Hindi translation, optional voice lines, tutorials, haptics, colour-blind-safe markers, subtitle size, control layout editor, left-handed mode.
- **Accept when:** a first-time player needs no help from me for the first 15 minutes.

### Phase 8: Release
- Signed Android App Bundle, new icon, splash, store text and screenshots, privacy policy, content-rating answers, crash-safe error screen. Never commit the release key.
- Check the current Google Play rules at that time, not from memory.
- Test on at least 3 real phones (low, middle, high) with a 20-minute heat test.
- Replace every real brand and check `ASSET_LICENSES.md` line by line.
- **Accept when:** a closed test build installs and runs, and the bug list has no crash or lost-save bugs.

**Not now (ideas list only):** multiplayer, more towns (Bhimtal, Bhowali, Mukteshwar), PC version, photo-realistic faces.

---

## 7. Licences and legal safety

- Keep the on-map credit to OpenStreetMap contributors (ODbL), and the Microsoft footprints licence file. Derived map data stays under ODbL.
- Use only original, CC0 or clearly licensed assets. Log each one in `docs/ASSET_LICENSES.md`: name, source URL, author, licence, date, file path.
- Mixamo content may be used inside a game but its raw character and animation files must not be redistributed. **This repo should be treated as public, so do not commit Mixamo files.** Keep them in a git-ignored `private-assets/` folder and tell me.
- Do not copy models, music, UI, names or logos from GTA or any other game.
- Photos from Google Maps, news sites and tourism pages are visual reference only. Never use them as textures.
- Before release, change real shops, hotels, clubs, cinema, banks, schools, bus corporation and vehicle brands to fictional names. Geographic names and public places may stay.
- Keep the "not for real-world navigation" note.

---

## 8. Definition of done for any feature

- [ ] Works with touch and keyboard
- [ ] Works in HD and Lite
- [ ] Saves and loads correctly
- [ ] Has a headless test or a validator rule
- [ ] No console errors
- [ ] Performance compared with the last phase
- [ ] Screenshot saved to `docs/previews/`
- [ ] `PROGRESS.md` updated

---

## 9. Start now

Begin with **Phase 0 only**. First read `README.md`, `game/README.md`, `game/src/*.js`, `game/tools/*`, `Main.java` and the build files. Run the existing checks. Then tell me, in under 25 lines:

1. what you found, and anything in section 1 that is wrong or has changed,
2. your Phase 0 task list,
3. any question that truly blocks you (3 at most).

Then create the branch and start.
