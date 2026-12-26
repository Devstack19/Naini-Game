# Progress

**Now:** Phase 0 is built and waits for the owner: the real-phone test, the clean-up answers and "go ahead" for phase 1A.

## Done
- **Phase 0:** tag `prototype-v0.2`, project docs, `npm run dev / build / test`, asset subfolders and MIME types, debug panel, clean-up list, phone test guide. Details: [phase-0.md](phases/phase-0.md).

## Waiting for the owner
- Run the [phone test](PHONE_TEST.md) and send the numbers.
- Answer the questions in the [clean-up plan](CLEANUP_PLAN.md).

## Next
- Phase 1A: split `main.js`, replace the test harness, merge meshes, save system, settings, event bus, seeded RNG, language files.

## Known bugs and gaps
- Land lower than the lake is flat (`elevationAt` in `terrain.js`). Phase 1B.
- Slope does not change vehicle speed. Phase 2.
- 16 separate groups of drivable roads; only the largest (36.8 km) is one network. Phase 1B.
- One car is 88 meshes, one bike 22, one pedestrian 27, the hero 51. Phase 1A.
- Real shop, club, cinema, school and vehicle names are visible. Phase 8, or earlier when a district is rebuilt.
- Pedestrian hits show red particles. The release build must not. Phase 4.
- No real phone has been tested yet.

## Measured numbers
Draw calls and triangles per frame, 960×432, standing still, desktop Chromium with a software renderer. They count the main view, shadows and reflections. Fps from this setup means nothing, so it is not listed.

| Place | HD draw calls avg / max | HD triangles | Lite draw calls avg | Lite triangles |
|---|---|---|---|---|
| Tallital (-71, -43) | 1009 / 1274 | 599k | 322 | 345k |
| Mall Road (-155, -687) | 595 / 783 | 504k | 260 | 331k |
| Bada Bazar (-1041, -1390) | 581 / 750 | 488k | 353 | 338k |
| Snow View road (-287, -1651) | 648 / 761 | 417k | 348 | 287k |
| Target | ≤ 250 | ≤ 600k | ≤ 150 | ≤ 300k |

At the game's start position in HD, Tallital reached 1159 average and 1533 at most. The numbers change with the traffic and people in view.

**Real phone:** pending. Results go in [PHONE_TEST.md](PHONE_TEST.md).
