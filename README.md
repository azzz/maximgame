# Brat “Maxim”

A low-poly first-person rail shooter in 1990s Moscow, built with TypeScript,
Vite and three.js and shipped as a PWA. The concept is in
[docs/concept.md](docs/concept.md).

## Run

Install Node from `.tool-versions` (`mise install` does it), then:

```sh
npm ci
npm run dev       # dev server with reload on save
npm test          # type check and unit tests, the same command CI runs
npm run build     # production build into dist/
npm run preview   # serve dist/ locally
```

## Configure

| Variable | Default | Meaning |
| --- | --- | --- |
| `BASE_PATH` | `/` | Path the site serves the game from, with slashes on both ends, e.g. `/maxim/` |

## Deploy

1. Build with the path the site will use: `BASE_PATH=/maxim/ npm run build`.
2. Copy `dist/` to that path on the web server.
3. Serve it over HTTPS. Chrome offers to install the PWA only on HTTPS or
   `localhost`.

## Develop

- Put tests next to the code as `*.test.ts`. `npm test` picks them up.
- Add a UI string to `src/i18n/en.ts` first, then to `src/i18n/ru.ts`. The type
  check fails until every catalog has the key.
