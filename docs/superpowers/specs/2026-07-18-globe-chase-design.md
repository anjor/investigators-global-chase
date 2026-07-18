# InvestiGators: The Great Globe Chase — Design & Implementation Plan

## Context

A modern, browser-based remake of the classic *Where in the World is Carmen Sandiego?* deduction game, re-themed around the **InvestiGators** books (Mango & Brash, S.U.I.T., silly puns, snack obsession). Built for the user's kids, ages **8 and 4**, playing **co-op on one screen**: the 8-year-old reads clues and deduces; the 4-year-old gets big tap-friendly jobs (travel, tapping witnesses, spotting the suspect at the arrest).

**IP note:** InvestiGators characters are copyrighted (John Patrick Green). This is a personal family project — we use original SVG cartoon art *inspired by* the style (two gator agents in vests) and never reproduce book illustrations. Don't publish publicly under the InvestiGators name.

## Decisions made with user

- **Platform:** Responsive web game — works with mouse *and* touch (laptop + iPad).
- **Age gap:** One co-op game, roles for each kid baked into the loop.
- **Theme:** Real-world geography chase (educational like the original) with InvestiGators-style absurd capers layered on.
- **Loop:** Full classic Carmen loop — travel → witnesses → deduce next city → suspect dossier → warrant → arrest.
- **Art:** Original SVG cartoons drawn in code (no asset pipeline).
- **Audio:** None in v1 (the 8-year-old reads aloud — fits co-op). Sound/TTS is a later add.
- **Content:** Data-driven like the original — JSON/TS databases of cities, villains, and clue banks; cases assemble procedurally for replayability.
- **Stack:** React + Vite + TypeScript. Static site, no backend, progress in `localStorage`.

## Game design

### Core loop (one case ≈ 10–15 min)

1. **Case briefing** at S.U.I.T. HQ, delivered by **General Inspector**: a villain from the books' rogues gallery (Crackerdile, Waffledile, Hookline, Slinker, Houdino, Doctor Doodledoo, …) has stolen something absurd (the World's Biggest Croissant, the Moon Rock Collection, the Golden Spatula). Player picks **Mango**, **Brash**, or **Cilantro** (cosmetic choice + different one-liners). **C-ORB** runs the dossier computer; **Sven** runs the travel desk. (Per user decision 2026-07-18: use real InvestiGators characters rather than invented ones — personal family project.)
2. **Travel:** world map with 3 destination choices per hop. Route is 4–5 cities. Tapping the plane/travel animation is a 4-year-old moment.
3. **In each city:** an SVG scene with 3 tappable witnesses (chef, zookeeper, pilot, mime…). Each gives:
   - a **geography clue** pointing at the next city ("She said she was off to see a tower made of iron — sounded rusty to me"), and/or
   - a **suspect trait clue** (hat, pet, favourite snack, gadget).
   Clues are wrapped in InvestiGators-style jokes: puns, dramatic chapter cards ("CHAPTER 2: A WURST-CASE SCENARIO"), fourth-wall asides.
4. **Dossier/warrant:** a suspect board of 8 villains; toggling discovered traits filters them. Must issue a warrant for the right villain before the final city.
5. **Wrong city** = comedic dead-end scene, hop back (costs time, never fatal).
6. **Final city — the arrest:** spot-the-suspect crowd scene. The **4-year-old's finale**: tap the character matching the warrant among decoys. Arrest cutscene with a terrible pun. Wrong warrant = villain moonwalks away, case rank drops.
7. **Case end:** rank earned (Rookie → Agent → Special Agent → S.U.I.T. Legend) based on wrong hops + warrant accuracy. Gentle — you can't harshly "lose". Progress + ranks persist in `localStorage`.

### Content (all hand-written with jokes, procedurally assembled)

- **~15 cities:** name, country, continent, landmark, colour palette for its SVG scene, 3 witness archetypes, 3+ geography clue variants each at two difficulty flavours (easy: "the city with the big iron tower"; harder: country/currency/language hints for the 8-year-old to grow into).
- **6-8 book villains:** 4 trait slots each (hat, pet, snack, gadget — game-invented flavour, unique combos so the dossier always resolves) plus in-character intro/arrest lines.
- **Stolen-item bank** + intro/outro joke templates.

### Architecture

```
src/
  data/            # cities.ts, villains.ts, items.ts, clueTemplates.ts (typed)
  engine/          # pure, unit-tested game logic
    caseGenerator.ts   # pick villain+item, build 4–5 city route, assign clues
    dossier.ts         # trait filtering / warrant validation
    scoring.ts         # rank calculation
  state/           # useReducer + Context: GameState (case, location, clues, warrant)
  screens/         # Title, Briefing, City, Travel(Map), Dossier, Arrest, CaseEnd
  art/             # SVG React components: gator agents, villains, witnesses, city scenes
  App.tsx          # screen router (simple state machine, no react-router needed)
```

- Engine is pure functions over the data — fully unit-testable with **vitest**.
- UI: big tap targets (≥48px), CSS animations for travel, `prefers-reduced-motion` respected.

## Implementation phases

**Phase 0 — Repo setup:** `git init`, scaffold Vite React-TS app, vitest, commit design doc into `docs/`. Work on a feature branch per user's git workflow.

**Phase 1 — Engine + data model:** Types for City/Villain/Case/Clue; `caseGenerator`, `dossier`, `scoring` with unit tests; seed data of 5 cities + 3 villains to prove the model.

**Phase 2 — Playable loop, placeholder art:** All screens wired with emoji/blocks as art; a full case is playable start-to-finish on desktop and touch.

**Phase 3 — Art & humour pass:** Original SVG gator agents, villains, witnesses, per-city scenes; chapter cards; full joke pass on all clue text.

**Phase 4 — Full content + polish:** Expand to ~15 cities / 8 villains; rank system + localStorage persistence; responsive/touch polish; playtest tuning (clue difficulty, case length).

Each phase ends with something runnable. Phases 3–4 content can grow incrementally after the game is playable.

## Verification

- `npm test` — engine unit tests (case generation always solvable: route valid, clues point correctly, villain uniquely identifiable from dealt trait clues).
- `npm run dev` — play a full case end-to-end in the browser: briefing → 4 cities → warrant → arrest → rank screen.
- Resize to iPad/phone width and complete the same flow with touch (DevTools device mode).
- The real test: playtest with the kids.
