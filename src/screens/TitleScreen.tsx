import { useState } from 'react';
import { AGENT_ART, MangoArt, BrashArt } from '../art/agents';
import { PLAYABLE_AGENTS } from '../data/cast';
import type { Difficulty } from '../engine/types';
import { useGameDispatch } from '../state/GameContext';
import { loadSave } from '../state/persistence';

export function TitleScreen() {
  const dispatch = useGameDispatch();
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const save = loadSave();

  return (
    <div className="screen" style={{ justifyContent: 'center', textAlign: 'center' }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
          <MangoArt size={84} />
          <BrashArt size={84} />
        </div>
        <h1 style={{ fontSize: '2.6rem', letterSpacing: '0.04em' }}>InvestiGators</h1>
        <h2 style={{ color: 'var(--suit-blue)' }}>The Great Globe Chase</h2>
        <p style={{ marginTop: 8, opacity: 0.8 }}>
          A villain is on the run. Snacks are at stake. This is a job for S.U.I.T.!
        </p>
        {save.casesClosed > 0 && (
          <p style={{ marginTop: 8 }}>
            🗂️ Cases closed: <strong>{save.casesClosed}</strong>
            {save.bestRank && (
              <>
                {' '}· Best rank: <strong>{save.bestRank}</strong>
              </>
            )}
          </p>
        )}
      </div>

      <div className="button-row">
        <button
          style={{ minHeight: 44, fontSize: '0.95rem' }}
          onClick={() => setDifficulty((d) => (d === 'easy' ? 'hard' : 'easy'))}
        >
          Clues: {difficulty === 'easy' ? '🟢 Easy-peasy' : '🟡 Tricky'}
        </button>
      </div>

      <h3>Choose your agent:</h3>
      <div className="card-grid">
        {PLAYABLE_AGENTS.map((agent) => {
          const Art = AGENT_ART[agent.id];
          return (
            <button
              key={agent.id}
              className="character-card"
              onClick={() =>
                dispatch({
                  type: 'START_CASE',
                  agentId: agent.id,
                  seed: Date.now() % 2 ** 31,
                  difficulty,
                })
              }
            >
              {Art ? <Art size={80} /> : <span className="big-emoji">{agent.emoji}</span>}
              <span className="name">{agent.name}</span>
              <span className="sub">{agent.tagline}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
