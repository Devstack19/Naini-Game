# Clean-up plan

**Nothing has been deleted or moved.** This is only a list. The repo holds 207 files from the prototype, 363 MB in total.

| # | What | Size | My suggestion | Risk |
|---|---|---|---|---|
| 1 | `game/NainiRun.apk` | 11.0 MB | Delete. It is an exact copy of `game/previous/NainiRun.apk` | None |
| 2 | `game/Nainital.apk`, `game/previous/NainiRun.apk` | 22.2 MB | Move to GitHub Releases as `prototype-v0.2` and `v0.1`, then ignore `*.apk` | `Play.ps1` needs `Nainital.apk`, so you must run `build.ps1` first on a new computer |
| 3 | Rest of `game/previous/` | 0.2 MB | Put it in the v0.1 release as a zip, then delete | Low. `game/README.md` must change too |
| 4 | `game/checks/` | 82.5 MB | Keep about 5 images as small JPGs in `docs/previews/`, delete the rest. `test.js` (2 MB) is an old bundle | Old screenshots are gone from the working tree |
| 5 | `proofs/` | 8.9 MB | Delete. They are small copies of the images above | None if you do not use them |
| 6 | `Tallital.blend`, `game/Nainital.blend`, `game/Tallital-Daylight.blend` | 88.1 MB | Git LFS | Everyone who works on them needs Git LFS |
| 7 | `Tallital.png`, `Departure.png`, `Square.png`, `game/Tallital-Daylight.png` | 31.4 MB | Keep as JPG | Slight loss of quality |
| 8 | `game/data/naini.gz`, `west.gz`, `N29E079.hgt.gz` | 82.7 MB | Git LFS. The map tools need them, and Microsoft may change its files | Same as 6 |
| 9 | `forest-Rough`, `forest-nor_gl`, `plaster-Rough`, `plaster-nor_gl` in the app assets | 3.5 MB | Keep until phase 5. If still unused, delete. No code loads them today, but they are in every APK | None |

**Privacy:** `game/checks/daylight.txt`, `game/checks/town.log` and `proofs/log.txt` show your Windows user name in file paths. Rows 4 and 5 remove them from the working tree, but they stay in git history.

## The history stays big unless we rewrite it
Deleting a file does not shrink `.git` (281 MB). The files stay in the first commit. There is only **one** commit before phase 0, so a rewrite is easiest now and gets harder with every phase. It needs a force-push, and every other copy of the repo must be cloned again.

## Questions for you
1. Which rows do you approve?
2. History: leave it as it is, or rewrite it once, now? I suggest rewriting it, after you make a full backup copy.
3. Is Git LFS fine? Your GitHub account has a storage and download limit for it, so check that first. The other choice is to attach the big files to a GitHub Release.

## Rule for new files (used from now on)
- No APK, log or raw screenshot in git. Previews are JPGs under 300 KB in `docs/previews/`.
- Before adding a file over 5 MB, ask the owner.
- Mixamo files go in `private-assets/`, which git ignores.
