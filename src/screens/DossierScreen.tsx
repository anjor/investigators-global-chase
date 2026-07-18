import { SUPPORT_CAST } from '../data/cast';
import { VILLAINS } from '../data/villains';
import { collectKnownTraits, filterVillains } from '../engine/dossier';
import { TRAIT_KINDS } from '../engine/types';
import { useGame, useGameDispatch } from '../state/GameContext';

const TRAIT_LABELS: Record<string, string> = {
  hat: '🎩 Headwear',
  pet: '🐾 Sidekick',
  snack: '🍿 Snack',
  gadget: '🛠️ Gadget',
};

export function DossierScreen() {
  const state = useGame();
  const dispatch = useGameDispatch();
  const cOrb = SUPPORT_CAST.cOrb;
  const known = collectKnownTraits(state.cluesFound);
  const matches = filterVillains(VILLAINS, known);
  const matchIds = new Set(matches.map((v) => v.id));

  return (
    <div className="screen">
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <span className="big-emoji" title={cOrb.name}>
          {cOrb.emoji}
        </span>
        <div className="speech" style={{ flex: 1 }}>
          <p>
            <strong>{cOrb.name}:</strong>{' '}
            {Object.keys(known).length === 0
              ? '"Villain database online. I know NOTHING about the suspect yet. Bring me clues, agents."'
              : matches.length === 1
                ? `"Analysis complete: it can ONLY be ${matches[0].name}. I am very good at this."`
                : `"Cross-referencing… ${matches.length} suspects still match. Keep questioning witnesses."`}
          </p>
        </div>
      </div>

      <div>
        <h3>What witnesses told us:</h3>
        <div className="button-row" style={{ justifyContent: 'flex-start', marginTop: 8 }}>
          {TRAIT_KINDS.map((kind) => (
            <span
              key={kind}
              className="speech"
              style={{
                padding: '6px 12px',
                fontSize: '0.9rem',
                opacity: known[kind] ? 1 : 0.45,
              }}
            >
              {TRAIT_LABELS[kind]}: {known[kind] ?? '???'}
            </span>
          ))}
        </div>
      </div>

      <div className="card-grid">
        {VILLAINS.map((v) => {
          const stillMatches = matchIds.has(v.id);
          const isWarranted = state.warrantVillainId === v.id;
          return (
            <div
              key={v.id}
              className="character-card"
              style={{
                border: '3px solid var(--ink)',
                borderRadius: 16,
                background: isWarranted ? 'var(--sunny)' : 'var(--bubble)',
                opacity: stillMatches ? 1 : 0.35,
              }}
            >
              <span className="big-emoji">{v.emoji}</span>
              <span className="name">{v.name}</span>
              <span className="sub">{v.title}</span>
              <button
                style={{ minHeight: 44, fontSize: '0.9rem' }}
                disabled={!stillMatches}
                onClick={() => dispatch({ type: 'ISSUE_WARRANT', villainId: v.id })}
              >
                {isWarranted ? '📜 Warrant issued!' : 'Issue warrant'}
              </button>
            </div>
          );
        })}
      </div>

      <div className="button-row" style={{ marginTop: 'auto' }}>
        <button
          style={{ background: 'var(--suit-blue)', color: 'white' }}
          onClick={() => dispatch({ type: 'GO_TO_CITY' })}
        >
          ⬅️ Back to the case
        </button>
      </div>
    </div>
  );
}
