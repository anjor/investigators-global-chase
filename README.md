# InvestiGators: The Great Globe Chase 🐊🕵️

A Carmen Sandiego-style geography deduction game themed on the
[InvestiGators](https://investigatorsbooks.com/) books, built for two kids
(ages 8 and 4) to play together on one screen:

- The **8-year-old** reads the witness clues, works out which city the villain
  fled to, and narrows down the suspect in C-ORB's dossier.
- The **4-year-old** gets the big tap moments: questioning witnesses, launching
  the plane, and tapping the right villain in the final arrest scene.

Play as **Mango**, **Brash**, or **Cilantro**. Chase Crackerdile, Waffledile,
Hookline, Slinker, Houdino, and Doctor Doodledoo across 15 real cities.
General Inspector yells the briefings. Sven runs the travel desk.

## Running

```bash
npm install
npm run dev     # play at http://localhost:5173
npm test        # engine + game-state unit tests
npm run build   # static production build in dist/
```

Works with mouse and touch; no backend — progress (cases closed, best rank)
is saved in the browser's localStorage.

## How a case works

Briefing → fly between cities following geography clues → witnesses also leak
suspect traits (headwear, sidekick, snack, gadget) → C-ORB's dossier filters
the suspects → issue a warrant → tap the right villain in the arrest scene →
earn a rank (Rookie → Agent → Special Agent → S.U.I.T. Legend).

Cases are procedurally assembled from data in `src/data/`, so every case is a
new route, villain, and stolen absurdity. Clue difficulty is toggleable on the
title screen (Easy-peasy / Tricky).

## Note

This is a personal, non-commercial family project. InvestiGators characters
are © John Patrick Green / First Second Books; the SVG art here is original
cartoon work inspired by the style, not reproduced from the books. Please
don't publish or distribute this under the InvestiGators name.
