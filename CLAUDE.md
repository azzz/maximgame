# maxxim

«Брат «Максим»»: a low-poly first-person rail shooter in a randomly generated
1990s Moscow. The player fires a Maxim gun from the boot of a hatchback at the
cars chasing it. See [docs/concept.md](docs/concept.md).

## Repository

- The repository is `git@github.com:azzz/maximgame.git`.
- Use the GitHub CLI `gh` for issues, pull requests and CI runs. Start a branch
  for an issue with `gh issue develop <number> --name <branch> --checkout`.
- Run every check with `npm test` (MX-007). Commands are in
  [README.md](README.md).

## Documentation

| What | Where |
| --- | --- |
| Documentation index | [docs/README.md](docs/README.md) |
| Decision log, ID prefix `MX-` | [docs/decisions.md](docs/decisions.md) |
| Deferred work | [TODO.md](TODO.md) |
| Reference: the prototype artifact, <https://claude.ai/artifact/N4piL87XCWGEMZycHGSdS7> | Evidence of the intended gameplay, balance and look. Not of the target code structure (MX-003) |

## Development pipeline

Every change goes through these steps in order. Step 3 is not optional: run it
even when you expect nothing to write (MX-002).

1. Read [docs/README.md](docs/README.md), the document that owns the topic and
   the decisions it cites.
2. Make the change.
3. Run `/yt-write-project-docs` before every commit. Put the documentation
   edits it produces into the same commit as the code. When it finds nothing
   to write, say so in the reply in one line and name the reason.
4. Commit.
5. Before ending the session, run `/yt-write-project-docs` once more for
   decisions taken in discussion and work left unfinished.
