import type { Clue, TraitKind, Villain } from './types';

export type KnownTraits = Partial<Record<TraitKind, string>>;

export function collectKnownTraits(clues: Clue[]): KnownTraits {
  const known: KnownTraits = {};
  for (const clue of clues) {
    if (clue.kind === 'trait') {
      known[clue.trait.kind] = clue.trait.value;
    }
  }
  return known;
}

export function filterVillains(villains: Villain[], known: KnownTraits): Villain[] {
  return villains.filter((v) =>
    (Object.entries(known) as [TraitKind, string][]).every(
      ([kind, value]) => v.traits[kind] === value,
    ),
  );
}
