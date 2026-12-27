# Game concept — working draft

- **Status:** Draft. Not an approved specification.
- **Last updated:** 2026-12-27.
- **Decisions behind it:** [MX-003](decisions.md#documentation-and-process),
  [MX-004, MX-005](decisions.md#engine-and-stack).
- **Sources:** the prototype artifact «Брат «Максим»»,
  <https://claude.ai/artifact/N4piL87XCWGEMZycHGSdS7>, version
  `1798368685-60b2`, read 2026-12-27 by an agent, not checked by hand. Numbers
  below come from its `CFG` object.

What the game is and how it plays. Other documents link here instead of
repeating it.

## The pitch

«Брат «Максим»» is a low-poly first-person rail shooter. The player is a
machine gunner sitting in the open boot of a white hatchback, behind a Maxim
gun on a Sokolov mount. The car drives on its own through a randomly
generated 1990s Moscow, and the player shoots back at the cars chasing it.

There is no steering and no level select. The player aims, fires, keeps the
gun cool and lasts as long as possible.

## Core loop

1. One in-game day lasts 180 seconds. The clock runs from evening through
   night to dawn, and the sky, fog, windows and street lamps follow it.
2. Enemies come in five waves within the day. Each wave adds cars and new
   enemy types.
3. At the end of the day a boss arrives and the clock stops until it dies.
4. Killing the boss starts the next day. Enemies get tougher every day.
5. The run ends when the player's health reaches zero. The game shows the
   score, the record and run statistics, and offers another run.

## The gun

| Mechanic | Prototype value |
| --- | --- |
| Belt | 250 rounds. Reload takes 1.7 s |
| Heat per shot | 0.0085 of the scale |
| Cooling without water | 0.0375 per second |
| Overheat | At full heat the gun jams. It fires again below 0.55 |
| Water | Pouring takes 1.5 s, drops heat to the floor, blocks firing meanwhile |
| Grenades | 10 per run. A thrown grenade flies about 1 s to the densest group of visible cars and wrecks everything within 9 m |
| Zoom | Right mouse button or the «Прицел» button |

The first shot or hit breaks the rear window glass of the hatchback. A bullet
also breaks enemy headlights and windscreens.

## Enemies

| Type | Hits to kill | Points | Behaviour |
| --- | --- | --- | --- |
| Car | 14 | 100 | Bursts of 3, keeps 12–24 m back |
| Fast car | 7 | 150 | Bursts of 2, closes to 10–14 m, weaves hard |
| Armoured car | 38 | 300 | Bursts of 5. Bullets barely scratch it, a grenade kills it |
| Rocket car | 16 | 250 | A gunner in the roof hatch aims, then fires a slow rocket. The player can shoot the rocket down |
| Bicycle bandit | 4 | 500 | Rare Easter egg after 20 s of a day. Dies with a Wilhelm scream |
| Boss | 300 | 3000 | Armoured truck. Bursts, then rockets below 70 % health, then rams below 40 %. The glowing radiator takes double damage. 12 hits stop a ram |

Each new day adds 30 % health, 20 % damage and 10 % fire rate to enemies, and
one more car per wave, capped at 8. Enemies behind a corner do not shoot.

## Pickups and score

- Gift crates hang from balloons behind the car. The player shoots a crate to
  take it.
- A first-aid kit restores 25 health. It appears when health is below 75.
- Bonuses: double damage for 12 s, berserk for 9 s (no heat, no reload,
  faster fire), and 3 grenades.
- Kills within 4 s of each other build a combo up to ×5.
- The record and the settings stay in the browser's `localStorage`.

## The city

The route alternates a main street, a turn, a side passage and a turn back,
so it never crosses itself. Side passages are an alley, a yard behind an
archway, a double yard, or a row of garages. Main streets are either a street
or a wide avenue with trolleybus wires and billboards.

Buildings are five-storey «хрущёвки», panel blocks, Stalin-era houses,
pre-revolution houses and towers. Shop signs read «ПРОДУКТЫ», «ОБМЕН
ВАЛЮТЫ», «ВИДЕОПРОКАТ» and the like. A Stalin high-rise stands on the horizon.

The street reacts to fire: bullets leave marks, break windows and street
lamps, knock over boxes, barrels and bins, and scare pigeons. Grenades leave
scorch marks and blow out nearby windows.

## Controls

| Input | Action |
| --- | --- |
| Mouse, or drag on a touch screen | Aim |
| Left button, Space, or the «Огонь» button | Fire |
| Right button | Zoom |
| G | Grenade |
| W | Pour water |
| R | New belt |
| C | Outside camera |
| M | Music |
| F | Fullscreen |
| Esc | Pause with settings: sound, music, sensitivity, quality |

The game runs on desktop and on phones in both orientations.

## Sound

The soundtrack is «Кассета» (`kasseta.mp3`). The player can load their own
track; the browser keeps it in IndexedDB and sends it nowhere. Sound effects
are CC0 recordings listed in the prototype's comments, with synthesised
fallbacks while they load.

## The prototype

One `index.html` with inline CSS and JS, three.js r128 from a CDN, and the
audio files next to it. All geometry is built in code from boxes, cylinders
and extrusions merged into a few meshes with per-face colours. There are no
textures besides canvas-drawn ones. The project ports it to TypeScript, Vite
and a current three.js release (MX-004).

## Open questions

1. Do the prototype's audio files and their licences carry over as they are?
2. Which prototype numbers are final balance and which were placeholders?
