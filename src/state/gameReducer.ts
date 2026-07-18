import { CITIES } from '../data/cities';
import { STOLEN_ITEMS } from '../data/items';
import { VILLAINS } from '../data/villains';
import { generateCase } from '../engine/caseGenerator';
import { makeRng } from '../engine/rng';
import type { CaseFile, Clue, Difficulty } from '../engine/types';

export type Screen =
  | 'title'
  | 'briefing'
  | 'city'
  | 'travel'
  | 'dossier'
  | 'arrest'
  | 'caseEnd';

export type Outcome = 'caught' | 'escaped' | null;

export interface GameState {
  screen: Screen;
  agentId: string | null;
  seed: number;
  difficulty: Difficulty;
  caseFile: CaseFile | null;
  /** Index of the furthest stop reached on the true route. */
  routeIndex: number;
  /** Where the player actually is (a decoy city when off-track). */
  currentCityId: string | null;
  inWrongCity: boolean;
  revealedWitnessIds: string[];
  cluesFound: Clue[];
  wrongHops: number;
  warrantVillainId: string | null;
  arrestTaps: number;
  outcome: Outcome;
}

export type GameAction =
  | { type: 'START_CASE'; agentId: string; seed: number; difficulty?: Difficulty }
  | { type: 'BEGIN_CHASE' }
  | { type: 'REVEAL_CLUE'; witnessId: string }
  | { type: 'GO_TO_TRAVEL' }
  | { type: 'GO_TO_CITY' }
  | { type: 'TRAVEL_TO'; cityId: string }
  | { type: 'FLY_BACK' }
  | { type: 'OPEN_DOSSIER' }
  | { type: 'ISSUE_WARRANT'; villainId: string }
  | { type: 'GO_TO_ARREST' }
  | { type: 'ARREST_TAP'; villainId: string }
  | { type: 'NEW_CASE' };

export const ROUTE_LENGTH = Math.min(5, CITIES.length - 1);

export const initialState: GameState = {
  screen: 'title',
  agentId: null,
  seed: 0,
  difficulty: 'easy',
  caseFile: null,
  routeIndex: 0,
  currentCityId: null,
  inWrongCity: false,
  revealedWitnessIds: [],
  cluesFound: [],
  wrongHops: 0,
  warrantVillainId: null,
  arrestTaps: 0,
  outcome: null,
};

export function currentStop(state: GameState) {
  return state.caseFile!.route[state.routeIndex];
}

export function isFinalStop(state: GameState): boolean {
  return state.caseFile !== null && state.routeIndex === state.caseFile.route.length - 1;
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_CASE': {
      const difficulty = action.difficulty ?? 'easy';
      const caseFile = generateCase({
        rng: makeRng(action.seed),
        config: { routeLength: ROUTE_LENGTH, difficulty },
        cities: CITIES,
        villains: VILLAINS,
        items: STOLEN_ITEMS,
      });
      return {
        ...initialState,
        screen: 'briefing',
        agentId: action.agentId,
        seed: action.seed,
        difficulty,
        caseFile,
        currentCityId: caseFile.route[0].cityId,
      };
    }

    case 'BEGIN_CHASE':
      return { ...state, screen: 'city' };

    case 'REVEAL_CLUE': {
      if (state.revealedWitnessIds.includes(action.witnessId)) return state;
      const clue = currentStop(state).clues.find(
        (c) => c.witnessId === action.witnessId,
      );
      return {
        ...state,
        revealedWitnessIds: [...state.revealedWitnessIds, action.witnessId],
        cluesFound: clue ? [...state.cluesFound, clue] : state.cluesFound,
      };
    }

    case 'GO_TO_TRAVEL':
      return { ...state, screen: 'travel' };

    case 'GO_TO_CITY':
      return { ...state, screen: 'city' };

    case 'TRAVEL_TO': {
      const nextOnRoute = state.caseFile!.route[state.routeIndex + 1];
      if (nextOnRoute && action.cityId === nextOnRoute.cityId) {
        return {
          ...state,
          screen: 'city',
          routeIndex: state.routeIndex + 1,
          currentCityId: action.cityId,
          inWrongCity: false,
        };
      }
      return {
        ...state,
        screen: 'city',
        currentCityId: action.cityId,
        inWrongCity: true,
        wrongHops: state.wrongHops + 1,
      };
    }

    case 'FLY_BACK':
      return {
        ...state,
        screen: 'city',
        currentCityId: currentStop(state).cityId,
        inWrongCity: false,
      };

    case 'OPEN_DOSSIER':
      return { ...state, screen: 'dossier' };

    case 'ISSUE_WARRANT':
      return { ...state, warrantVillainId: action.villainId };

    case 'GO_TO_ARREST':
      return state.warrantVillainId ? { ...state, screen: 'arrest' } : state;

    case 'ARREST_TAP': {
      if (action.villainId !== state.warrantVillainId) {
        return { ...state, arrestTaps: state.arrestTaps + 1 };
      }
      const caught = state.warrantVillainId === state.caseFile!.villainId;
      return { ...state, screen: 'caseEnd', outcome: caught ? 'caught' : 'escaped' };
    }

    case 'NEW_CASE':
      return { ...initialState };

    default:
      return state;
  }
}
