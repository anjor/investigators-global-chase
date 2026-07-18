import { describe, expect, it } from 'vitest';
import { CITIES } from '../data/cities';
import { VILLAINS } from '../data/villains';
import { STOLEN_ITEMS } from '../data/items';
import { generateCase } from './caseGenerator';
import { makeRng } from './rng';
import { TRAIT_KINDS, type CaseFile } from './types';

function gen(seed: number, routeLength = 5): CaseFile {
  return generateCase({
    rng: makeRng(seed),
    config: { routeLength, difficulty: 'easy' },
    cities: CITIES,
    villains: VILLAINS,
    items: STOLEN_ITEMS,
  });
}

const SEEDS = Array.from({ length: 50 }, (_, i) => i + 1);

describe('generateCase', () => {
  it('is deterministic for a given seed', () => {
    expect(gen(42)).toEqual(gen(42));
  });

  it('picks a real villain and item', () => {
    for (const seed of SEEDS) {
      const c = gen(seed);
      expect(VILLAINS.some((v) => v.id === c.villainId)).toBe(true);
      expect(STOLEN_ITEMS.some((i) => i.id === c.itemId)).toBe(true);
    }
  });

  it('builds a route of distinct cities at the requested length', () => {
    for (const seed of SEEDS) {
      for (const len of [4, 5]) {
        const c = gen(seed, len);
        expect(c.route).toHaveLength(len);
        const ids = c.route.map((s) => s.cityId);
        expect(new Set(ids).size).toBe(len);
        for (const id of ids) {
          expect(CITIES.some((city) => city.id === id)).toBe(true);
        }
      }
    }
  });

  it('gives every non-final stop 3 clues (one per witness) and at least one geo clue to the next city', () => {
    for (const seed of SEEDS) {
      const c = gen(seed);
      c.route.slice(0, -1).forEach((stop, i) => {
        expect(stop.clues).toHaveLength(3);
        const witnessIds = stop.clues.map((cl) => cl.witnessId);
        expect(new Set(witnessIds).size).toBe(3);
        const nextCityId = c.route[i + 1].cityId;
        const geoClues = stop.clues.filter((cl) => cl.kind === 'geo');
        expect(geoClues.length).toBeGreaterThan(0);
        for (const g of geoClues) {
          expect(g.pointsToCityId).toBe(nextCityId);
        }
      });
    }
  });

  it('leaves the final stop with no clues and no travel choices', () => {
    for (const seed of SEEDS) {
      const c = gen(seed);
      const last = c.route[c.route.length - 1];
      expect(last.clues).toHaveLength(0);
      expect(last.travelChoices).toHaveLength(0);
    }
  });

  it('reveals all four trait kinds across the route, matching the case villain', () => {
    for (const seed of SEEDS) {
      for (const len of [4, 5]) {
        const c = gen(seed, len);
        const villain = VILLAINS.find((v) => v.id === c.villainId)!;
        const traitClues = c.route.flatMap((s) =>
          s.clues.filter((cl) => cl.kind === 'trait'),
        );
        const kinds = new Set(traitClues.map((cl) => cl.trait.kind));
        expect(kinds).toEqual(new Set(TRAIT_KINDS));
        for (const cl of traitClues) {
          expect(cl.trait.value).toBe(villain.traits[cl.trait.kind]);
        }
      }
    }
  });

  it('offers 3 travel choices per non-final stop, including the correct next city, never the current one', () => {
    for (const seed of SEEDS) {
      const c = gen(seed);
      c.route.slice(0, -1).forEach((stop, i) => {
        expect(stop.travelChoices).toHaveLength(3);
        expect(new Set(stop.travelChoices).size).toBe(3);
        expect(stop.travelChoices).toContain(c.route[i + 1].cityId);
        expect(stop.travelChoices).not.toContain(stop.cityId);
      });
    }
  });

  it('substitutes trait values into clue text', () => {
    for (const seed of SEEDS) {
      const c = gen(seed);
      for (const stop of c.route) {
        for (const cl of stop.clues) {
          expect(cl.text).not.toContain('{value}');
          if (cl.kind === 'trait') {
            expect(cl.text).toContain(cl.trait.value);
          }
        }
      }
    }
  });
});
