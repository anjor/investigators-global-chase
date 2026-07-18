export type TraitKind = 'hat' | 'pet' | 'snack' | 'gadget';

export const TRAIT_KINDS: TraitKind[] = ['hat', 'pet', 'snack', 'gadget'];

export interface Witness {
  id: string;
  role: string;
  name: string;
  emoji: string;
}

export interface City {
  id: string;
  name: string;
  country: string;
  continent: string;
  landmark: string;
  emoji: string;
  palette: { sky: string; ground: string; accent: string };
  witnesses: [Witness, Witness, Witness];
  /** Clues that point TO this city, spoken by a witness in the previous city. */
  geoClues: { easy: string[]; hard: string[] };
  funFact: string;
}

export interface Villain {
  id: string;
  name: string;
  title: string;
  traits: Record<TraitKind, string>;
  emoji: string;
  introLine: string;
  arrestLine: string;
}

export interface StolenItem {
  id: string;
  name: string;
  emoji: string;
  briefingJoke: string;
}

export interface TraitClue {
  kind: 'trait';
  witnessId: string;
  text: string;
  trait: { kind: TraitKind; value: string };
}

export interface GeoClue {
  kind: 'geo';
  witnessId: string;
  text: string;
  pointsToCityId: string;
}

export type Clue = TraitClue | GeoClue;

export interface CityStop {
  cityId: string;
  /** One clue per witness. Empty for the final (arrest) city. */
  clues: Clue[];
  /** City ids offered on the map; includes the correct next city. Empty for the final city. */
  travelChoices: string[];
}

export interface CaseFile {
  id: string;
  villainId: string;
  itemId: string;
  route: CityStop[];
}

export type Difficulty = 'easy' | 'hard';

export interface CaseConfig {
  routeLength: number;
  difficulty: Difficulty;
}

export type Rank = 'Rookie' | 'Agent' | 'Special Agent' | 'S.U.I.T. Legend';

export interface CaseResult {
  wrongHops: number;
  warrantCorrect: boolean;
  arrestFirstTap: boolean;
}
