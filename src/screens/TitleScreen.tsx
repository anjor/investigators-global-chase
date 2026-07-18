import { PLAYABLE_AGENTS } from '../data/cast';
import { useGameDispatch } from '../state/GameContext';

export function TitleScreen() {
  const dispatch = useGameDispatch();

  return (
    <div className="screen" style={{ justifyContent: 'center', textAlign: 'center' }}>
      <div>
        <div className="big-emoji">🐊🕵️🐊</div>
        <h1 style={{ fontSize: '2.6rem', letterSpacing: '0.04em' }}>InvestiGators</h1>
        <h2 style={{ color: 'var(--suit-blue)' }}>The Great Globe Chase</h2>
        <p style={{ marginTop: 8, opacity: 0.8 }}>
          A villain is on the run. Snacks are at stake. This is a job for S.U.I.T.!
        </p>
      </div>

      <h3>Choose your agent:</h3>
      <div className="card-grid">
        {PLAYABLE_AGENTS.map((agent) => (
          <button
            key={agent.id}
            className="character-card"
            onClick={() =>
              dispatch({ type: 'START_CASE', agentId: agent.id, seed: Date.now() % 2 ** 31 })
            }
          >
            <span className="big-emoji">{agent.emoji}</span>
            <span className="name">{agent.name}</span>
            <span className="sub">{agent.tagline}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
