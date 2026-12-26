# Nainital

Offline, single-player, third-person open-world game for Android, set in the real town of Nainital. Three.js inside an Android WebView.

## Start of every session
1. Read `docs/PROGRESS.md`.
2. Read the current phase in `docs/MASTER_PROMPT.md` (sections 0 and 6). That file is the full brief.
3. Read `docs/phases/phase-N.md` if it exists.

## Rules that are easy to forget
- Use simple, clear English in chat, code, comments, commits and docs.
- One phase at a time. Stop at the end of a phase, show the result and wait for "go ahead".
- Work on a branch called `phase-N-name`. Do not push, merge, force-push or rewrite history unless the owner says so.
- Ask before deleting the owner's files, changing the engine, adding a dependency over 200 KB, or changing the package id `in.lakerun`.
- Never claim an fps that was not measured on a real phone.
- Do not commit Mixamo files or the release key. Log every asset in `docs/ASSET_LICENSES.md`.
- Missions, dialogue, prices and spawn points go in JSON, not in code.

## Commands (run inside `game/`)
| Command | What it does |
|---|---|
| `npm ci` | Install the JavaScript tools |
| `npm run dev` | Play in a desktop browser with live reload. Add `-- --lan` to open it on a phone |
| `npm run build` | Write `app/src/main/assets/run.js`. Do this before each commit that changes `src/` |
| `npm test` | All automatic checks |
| `.\build.ps1` | Windows: build and sign `Nainital.apk` |
| `.\Play.ps1` | Windows: install the APK on the emulator and start it |

## Where things are
- `game/src/main.js`: almost all game code until phase 1A splits it. `terrain.js`, `lake.js` and `debug.js` are separate.
- `game/src/*.json`: real map data, made by `game/tools/*.py` from `game/data`.
- `game/app/src/main/assets/`: everything that ships in the app. `index.html` holds the UI.
- `game/app/src/main/java/in/lakerun/`: `Main.java` is the WebView. `AssetPath.java` decides which files it may serve.
- `game/tests/`: test runner. `game/tools/check.cjs` patches the source text of `main.js`, so changing its renderer line or `station()` call breaks it. Phase 1A replaces it.

## Facts
- Units are metres. +x is east, -z is north. The lake surface is y ≈ 0.
- The simulation runs at a fixed 60 steps per second, separate from drawing.
- Asset names: letters, digits, `_`, `-` and `.`. Folders are fine. No name may start with a dot.
- Debug panel: pause menu, or F3 on a keyboard. Its draw calls include shadows and reflections.
