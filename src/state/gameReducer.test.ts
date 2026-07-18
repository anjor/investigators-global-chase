import { describe, expect, it } from 'vitest';
import { computeRank } from '../engine/scoring';
import {
  gameReducer,
  initialState,
  isFinalStop,
  type GameState,
} from './gameReducer';

function playCluelessly(state: GameState): GameState {
  // Walk the true route, revealing every clue along the way.
  let s = state;
  while (!isFinalStop(s)) {
    const stop = s.caseFile!.route[s.routeIndex];
    for (const clue of stop.clues) {
      s = gameReducer(s, { type: 'REVEAL_CLUE', witnessId: clue.witnessId });
    }
    const next = s.caseFile!.route[s.routeIndex + 1];
    s = gameReducer(s, { type: 'TRAVEL_TO', cityId: next.cityId });
  }
  return s;
}

describe('gameReducer', () => {
  it('plays a flawless case through to S.U.I.T. Legend', () => {
    let s = gameReducer(initialState, { type: 'START_CASE', agentId: 'mango', seed: 7 });
    expect(s.screen).toBe('briefing');
    s = gameReducer(s, { type: 'BEGIN_CHASE' });

    s = playCluelessly(s);
    expect(isFinalStop(s)).toBe(true);
    expect(s.wrongHops).toBe(0);
    expect(s.cluesFound.length).toBeGreaterThan(0);

    // Arrest without a warrant is refused.
    expect(gameReducer(s, { type: 'GO_TO_ARREST' }).screen).toBe('city');

    s = gameReducer(s, { type: 'ISSUE_WARRANT', villainId: s.caseFile!.villainId });
    s = gameReducer(s, { type: 'GO_TO_ARREST' });
    expect(s.screen).toBe('arrest');

    s = gameReducer(s, { type: 'ARREST_TAP', villainId: s.caseFile!.villainId });
    expect(s.screen).toBe('caseEnd');
    expect(s.outcome).toBe('caught');
    expect(
      computeRank({
        wrongHops: s.wrongHops,
        warrantCorrect: true,
        arrestFirstTap: s.arrestTaps === 0,
      }),
    ).toBe('S.U.I.T. Legend');
  });

  it('counts wrong hops and lets the player fly back', () => {
    let s = gameReducer(initialState, { type: 'START_CASE', agentId: 'brash', seed: 9 });
    s = gameReducer(s, { type: 'BEGIN_CHASE' });

    const stop = s.caseFile!.route[0];
    const correctNext = s.caseFile!.route[1].cityId;
    const decoy = stop.travelChoices.find((c) => c !== correctNext)!;

    s = gameReducer(s, { type: 'TRAVEL_TO', cityId: decoy });
    expect(s.inWrongCity).toBe(true);
    expect(s.wrongHops).toBe(1);
    expect(s.currentCityId).toBe(decoy);

    s = gameReducer(s, { type: 'FLY_BACK' });
    expect(s.inWrongCity).toBe(false);
    expect(s.currentCityId).toBe(stop.cityId);
    expect(s.routeIndex).toBe(0);
  });

  it('lets the villain escape when the warrant names the wrong villain', () => {
    let s = gameReducer(initialState, { type: 'START_CASE', agentId: 'cilantro', seed: 11 });
    s = gameReducer(s, { type: 'BEGIN_CHASE' });
    s = playCluelessly(s);

    const wrongVillain = s.caseFile!.villainId === 'houdino' ? 'crackerdile' : 'houdino';
    s = gameReducer(s, { type: 'ISSUE_WARRANT', villainId: wrongVillain });
    s = gameReducer(s, { type: 'GO_TO_ARREST' });
    s = gameReducer(s, { type: 'ARREST_TAP', villainId: wrongVillain });
    expect(s.outcome).toBe('escaped');
  });
});
