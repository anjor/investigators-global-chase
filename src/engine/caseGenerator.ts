import { TRAIT_CLUE_TEMPLATES } from '../data/clueTemplates';
import { pick, shuffle, type Rng } from './rng';
import {
  TRAIT_KINDS,
  type CaseConfig,
  type CaseFile,
  type City,
  type CityStop,
  type Clue,
  type StolenItem,
  type TraitKind,
  type Villain,
} from './types';

export interface GenerateCaseOptions {
  rng: Rng;
  config: CaseConfig;
  cities: City[];
  villains: Villain[];
  items: StolenItem[];
}

export function generateCase(opts: GenerateCaseOptions): CaseFile {
  const { rng, config, cities, villains, items } = opts;
  const routeLength = Math.min(config.routeLength, cities.length);

  const villain = pick(rng, villains);
  const item = pick(rng, items);
  const routeCities = shuffle(rng, cities).slice(0, routeLength);

  // Spread all four trait kinds across the clue-bearing stops (all but the last).
  const clueStops = routeLength - 1;
  const traitKindsShuffled = shuffle(rng, TRAIT_KINDS);
  const traitsPerStop: TraitKind[][] = Array.from({ length: clueStops }, () => []);
  traitKindsShuffled.forEach((kind, i) => {
    traitsPerStop[i % clueStops].push(kind);
  });

  const route: CityStop[] = routeCities.map((city, i) => {
    const isFinal = i === routeLength - 1;
    if (isFinal) {
      return { cityId: city.id, clues: [], travelChoices: [] };
    }

    const nextCity = routeCities[i + 1];
    const witnesses = shuffle(rng, city.witnesses);
    const clues: Clue[] = [];

    // Trait clues for this stop's assigned kinds.
    traitsPerStop[i].forEach((kind, t) => {
      const template = pick(rng, TRAIT_CLUE_TEMPLATES[kind]);
      clues.push({
        kind: 'trait',
        witnessId: witnesses[t].id,
        text: template.replace('{value}', villain.traits[kind]),
        trait: { kind, value: villain.traits[kind] },
      });
    });

    // Remaining witnesses point the way to the next city.
    const geoPool = shuffle(rng, nextCity.geoClues[config.difficulty]);
    for (let w = clues.length; w < witnesses.length; w++) {
      clues.push({
        kind: 'geo',
        witnessId: witnesses[w].id,
        text: geoPool[(w - traitsPerStop[i].length) % geoPool.length],
        pointsToCityId: nextCity.id,
      });
    }

    // Travel choices: the correct next city plus two decoys.
    const decoys = shuffle(
      rng,
      cities.filter((c) => c.id !== city.id && c.id !== nextCity.id),
    ).slice(0, 2);
    const travelChoices = shuffle(rng, [nextCity.id, ...decoys.map((d) => d.id)]);

    return { cityId: city.id, clues, travelChoices };
  });

  return {
    id: `case-${villain.id}-${item.id}-${routeCities.map((c) => c.id).join('-')}`,
    villainId: villain.id,
    itemId: item.id,
    route,
  };
}
