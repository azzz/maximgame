# maxxim design — working draft

- **Status:** Draft. Records what the project owner agreed in design
  discussions. "Agreed" means accepted by the project owner, not signed off.
- **Last updated:** 2026-12-27.

Each item is labelled:

- **Agreed** — the project owner accepted it.
- **Proposed** — put forward; the project owner has not answered yet.
- **Deferred** — the project owner postponed it on purpose.
- **Superseded** — replaced or rejected; the row names what replaced it and why.

## Documentation and process

| ID | Item | Label |
| --- | --- | --- |
| MX-001 | Project documentation lives in `docs/`: `docs/README.md` is the index, `docs/decisions.md` the decision log. Deferred work goes to `TODO.md` in the repository root. | Agreed, 2026-12-27 by Yuriy Tsemashko |
| MX-002 | The agent runs `yt-write-project-docs` before every commit and at the end of every session, including when it expects nothing to write. A rule in `CLAUDE.md` enforces it. Claude Code Stop hooks and a git pre-commit hook were offered and not chosen. | Agreed, 2026-12-27 by Yuriy Tsemashko |
| MX-003 | The prototype artifact «Брат «Максим»» (<https://claude.ai/artifact/N4piL87XCWGEMZycHGSdS7>) is the concept of the project. [concept.md](concept.md) describes it. The project takes the gameplay from it, not its code structure. | Agreed, 2026-12-27 by Yuriy Tsemashko |

## Engine and stack

| ID | Item | Label |
| --- | --- | --- |
| MX-004 | Port the prototype to TypeScript, Vite and a current three.js release, split into modules, and deploy the build as static files to the owner's site. Rust with Bevy and Godot were weighed: the game ships only to the browser, both give a larger download and weaker mobile performance there, and each means rewriting all the procedural geometry. Bevy also breaks its API every few months, so agents write against stale versions. | Agreed, 2026-12-27 by Yuriy Tsemashko |
| MX-005 | The game ships as a PWA from the owner's site. On Android the player installs it from Chrome. A Google Play build (TWA or Capacitor) is deferred, see [TODO.md](../TODO.md). | Agreed, 2026-12-27 by Yuriy Tsemashko |
| MX-007 | Tasks run as npm scripts. `npm test` is the one command CI runs, and new checks go into it. `just` was weighed and dropped: it adds a tool the npm stack already covers. | Agreed, 2026-12-27 by Yuriy Tsemashko, who left the choice to the agent |


## Localization

| ID | Item | Label |
| --- | --- | --- |
| MX-006 | The game ships in English and Russian from the first build. The English catalog defines the keys, and the compiler rejects another catalog that misses one. The game takes the player's saved choice, then the first supported browser language, then English. | Agreed, 2026-12-27 by Yuriy Tsemashko |
