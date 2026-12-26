# Decisions

Newest last. Each one is small and easy to reverse unless it says otherwise.

| Date | Decision | Why |
|---|---|---|
| 2026-12-26 | `npm` commands live in `game/package.json` | The packages and build files are already there |
| 2026-12-26 | The path and MIME rules are in their own file, `AssetPath.java` | It has no Android code, so `npm test` can check it without an SDK |
| 2026-12-26 | No folder or file name may start with a dot | One simple rule that refuses `..` and hidden files |
| 2026-12-26 | The dev server is a small script of our own | No new dependency, it reloads for assets too, and it uses the same file-name rule as the phone |
| 2026-12-26 | Draw calls now include shadows and reflections | Three.js left out shadows and reset the count during the reflection. The old log showed 584 at Tallital where the full average is about 1,150 |
| 2026-12-26 | The debug panel stays in the app and is off by default | It is needed on real phones. Decide in phase 8 if the release keeps it |
| 2026-12-26 | The committed `Nainital.apk` was not replaced | It is signed with the owner's key, which is not in the repo |
