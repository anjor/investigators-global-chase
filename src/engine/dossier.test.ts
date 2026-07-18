import { describe, expect, it } from 'vitest';
import { CITIES } from '../data/cities';
import { VILLAINS } from '../data/villains';
import { STOLEN_ITEMS } from '../data/items';
import { generateCase } from './caseGenerator';
import { collectKnownTraits, filterVillains } from './dossier';
import { makeRng } from './rng';

describe('villain data', () => {
  it('every villain has a unique trait combination', () => {
    const combos = VILLAINS.map((v) =>
      [v.traits.hat, v.traits.pet, v.traits.snack, v.traits.gadget].join('|'),
    );
    expect(new Set(combos).size).toBe(VILLAINS.length);
  });
});

describe('filterVillains', () => {
  it('returns all villains when nothing is known', () => {
    expect(filterVillains(VILLAINS, {})).toEqual(VILLAINS);
  });

  it('narrows by a single trait', () => {
    const target = VILLAINS[0];
    const matches = filterVillains(VILLAINS, { hat: target.traits.hat });
    expect(matches).toContain(target);
    for (const m of matches) {
      expect(m.traits.hat).toBe(target.traits.hat);
    }
  });

  it('the full clue set from any generated case identifies exactly the case villain', () => {
    for (let seed = 1; seed <= 50; seed++) {
      const c = generateCase({
        rng: makeRng(seed),
        config: { routeLength: 5, difficulty: 'easy' },
        cities: CITIES,
        villains: VILLAINS,
        items: STOLEN_ITEMS,
      });
      const allClues = c.route.flatMap((s) => s.clues);
      const known = collectKnownTraits(allClues);
      const matches = filterVillains(VILLAINS, known);
      expect(matches.map((v) => v.id)).toEqual([c.villainId]);
    }
  });
});
