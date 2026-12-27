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
