# Phase 0: safety, repo and baseline

Branch: `phase-0-safety-baseline`. Starting point: tag `prototype-v0.2` (commit `c46b541`).

## Tasks
| Task | Files | State |
|---|---|---|
| Tag the prototype | git tag | Done, local only |
| Project docs | `CLAUDE.md`, `docs/` | Done |
| `npm run dev`, `build`, `test` | `game/package.json`, `game/tools/dev.mjs`, `game/tests/run.cjs` | Done |
| Subfolders and MIME types | `AssetPath.java`, `Main.java`, `build.ps1` | Done |
| Debug panel | `game/src/debug.js`, `main.js`, `index.html` | Done |
| Clean-up plan | `docs/CLEANUP_PLAN.md` | Waiting for the owner |
| Real-phone baseline | `docs/PHONE_TEST.md` | Waiting for the owner |

## Risks
- `build.ps1` was changed by one option (`-sourcepath`), so that it finds the new Java file. It must be run once on the Windows PC.
- The WebView on an old phone may behave differently from desktop Chromium.

## Checks
- [x] `npm test` passes: the old simulation checks, the debug numbers, and the asset path rules
- [x] The old bundle could be rebuilt byte for byte from the source, before any change
- [x] The old and new game were opened side by side in desktop Chromium: same start position, same view, no errors
- [x] HD and Lite both start. Pause menu, map travel, walking and the debug panel work
- [x] The dev page reloads after a source change and after an asset change
- [x] The APK builds on Linux with the same steps as `build.ps1` and Android 37.0. A test file in a subfolder was packed. It was not run on a phone or emulator
- [ ] The Gradle build (`gradlew :app:assembleDebug`). Not tested: the Maven server refused the downloads with "too many requests"
- [ ] `build.ps1` and `Play.ps1` run on Windows
- [ ] The game runs on a real phone, and the numbers are written down

## Screenshots
[Before](../previews/phase-0-before.jpg) · [After](../previews/phase-0-after.jpg) · [Debug panel](../previews/phase-0-debug-panel.jpg) · [Pause menu](../previews/phase-0-pause-menu.jpg)
