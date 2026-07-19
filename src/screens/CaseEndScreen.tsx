import { useEffect } from 'react';
import { AGENT_ART } from '../art/agents';
import { Portrait, EmojiSticker } from '../components/Portrait';
import { Typewriter } from '../components/Typewriter';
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
  const Art = AGENT_ART[agent.id];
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

      <div className="big-emoji bob">{caught ? '🚔' : '💨'}</div>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, textAlign: 'left' }}>
        <Portrait
          id={villain.id}
          size={84}
          fallback={<EmojiSticker emoji={villain.emoji} size={72} background="#fde8e8" />}
        />
        <div className="speech tail-left" style={{ flex: 1 }}>
          {caught ? (
            <>
              <p>
                <strong>{villain.name}:</strong> <Typewriter text={villain.arrestLine} />
              </p>
              <p style={{ marginTop: 8 }}>
                {item.emoji} <strong>{item.name}</strong> has been recovered! The world is
                safe. And snackful.
              </p>
            </>
          ) : (
            <p>
              You arrested the wrong villain — and <strong>{villain.name}</strong>{' '}
              moonwalked away with {item.name} {item.emoji}!
            </p>
          )}
        </div>
      </div>

      {!caught && (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, textAlign: 'left' }}>
          <Portrait
            id={agent.id}
            size={72}
            fallback={Art ? <Art size={64} /> : <EmojiSticker emoji={agent.emoji} size={64} />}
          />
          <div className="speech tail-left" style={{ background: '#eef6ff', flex: 1 }}>
            <p>
              <strong>{agent.name}:</strong>{' '}
              <Typewriter text={'"We will get them next time. Right after a snack."'} delay={600} />
            </p>
          </div>
        </div>
      )}

      <div>
        <h2 style={{ fontSize: '1.8rem' }}>
          {RANK_EMOJI[rank]} Rank earned: {rank}
        </h2>
        <p style={{ opacity: 0.75, marginTop: 4 }}>
          Wrong flights: {state.wrongHops} · Arrest attempts: {state.arrestTaps + 1}
        </p>
      </div>

      <div className="button-row">
        <button className="btn-green btn-big" onClick={() => dispatch({ type: 'NEW_CASE' })}>
          🕵️ Take a new case!
        </button>
      </div>
    </div>
  );
}
