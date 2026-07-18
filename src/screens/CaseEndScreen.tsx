import { useEffect } from 'react';
import { AGENT_BY_ID } from '../data/cast';
import { ITEM_BY_ID } from '../data/items';
import { VILLAIN_BY_ID } from '../data/villains';
import { computeRank } from '../engine/scoring';
import { useGame, useGameDispatch } from '../state/GameContext';
import { recordCase } from '../state/persistence';

const RANK_EMOJI: Record<string, string> = {
  'S.U.I.T. Legend': '🏆',
  'Special Agent': '🥇',
  Agent: '🥈',
  Rookie: '🎈',
};

export function CaseEndScreen() {
  const state = useGame();
  const dispatch = useGameDispatch();
  const villain = VILLAIN_BY_ID.get(state.caseFile!.villainId)!;
  const item = ITEM_BY_ID.get(state.caseFile!.itemId)!;
  const agent = AGENT_BY_ID.get(state.agentId!)!;
  const caught = state.outcome === 'caught';

  const rank = computeRank({
    wrongHops: state.wrongHops,
    warrantCorrect: caught,
    arrestFirstTap: state.arrestTaps === 0,
  });

  useEffect(() => {
    // recordCase dedupes by seed, so StrictMode double-runs are harmless.
    recordCase({
      seed: state.seed,
      villainId: villain.id,
      rank,
      caught,
      date: new Date().toISOString(),
    });
  }, [state.seed, villain.id, rank, caught]);

  return (
    <div className="screen" style={{ justifyContent: 'center', textAlign: 'center' }}>
      <div className="chapter-card pop-in">
        {caught ? 'Case closed!' : 'The one that got away…'}
      </div>

      <div className="big-emoji">{caught ? '🚔' : '💨'}</div>

      <div className="speech" style={{ textAlign: 'left' }}>
        {caught ? (
          <>
            <p>
              <strong>{villain.emoji} {villain.name}:</strong> {villain.arrestLine}
            </p>
            <p style={{ marginTop: 8 }}>
              {item.emoji} <strong>{item.name}</strong> has been recovered! The world is safe.
              And snackful.
            </p>
          </>
        ) : (
          <>
            <p>
              You arrested the wrong villain — and <strong>{villain.name}</strong>{' '}
              {villain.emoji} moonwalked away with {item.name} {item.emoji}!
            </p>
            <p style={{ marginTop: 8 }}>
              <strong>{agent.name}:</strong> "We will get them next time. Right after a snack."
            </p>
          </>
        )}
      </div>

      <div>
        <h2>
          {RANK_EMOJI[rank]} Rank earned: {rank}
        </h2>
        <p style={{ opacity: 0.75, marginTop: 4 }}>
          Wrong flights: {state.wrongHops} · Arrest attempts: {state.arrestTaps + 1}
        </p>
      </div>

      <div className="button-row">
        <button
          style={{ background: 'var(--gator-green)', color: 'white', fontSize: '1.2rem' }}
          onClick={() => dispatch({ type: 'NEW_CASE' })}
        >
          🕵️ Take a new case!
        </button>
      </div>
    </div>
  );
}
