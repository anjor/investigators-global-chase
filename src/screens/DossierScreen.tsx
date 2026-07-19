import { Portrait, EmojiSticker } from '../components/Portrait';
import { Typewriter } from '../components/Typewriter';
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

  const cOrbLine =
    Object.keys(known).length === 0
      ? '"Villain database online. I know NOTHING about the suspect yet. Bring me clues, agents."'
      : matches.length === 1
        ? `"Analysis complete: it can ONLY be ${matches[0].name}. I am very good at this."`
        : `"Cross-referencing… ${matches.length} suspects still match. Keep questioning witnesses."`;

  return (
    <div className="screen">
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <Portrait
          id="c-orb"
          size={72}
          fallback={<EmojiSticker emoji={cOrb.emoji} size={64} background="#e0e7ff" />}
        />
        <div className="speech tail-left" style={{ flex: 1 }}>
          <p>
            <strong>{cOrb.name}:</strong> <Typewriter text={cOrbLine} />
          </p>
        </div>
      </div>

      <div>
        <h3 className="display" style={{ fontSize: '1.1rem' }}>What witnesses told us:</h3>
        <div className="button-row" style={{ justifyContent: 'flex-start', marginTop: 8 }}>
          {TRAIT_KINDS.map((kind) => (
            <span key={kind} className={`trait-chip${known[kind] ? '' : ' unknown'}`}>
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
              className="wanted"
              style={{
                background: isWarranted ? 'var(--sunny)' : undefined,
                opacity: stillMatches ? 1 : 0.35,
              }}
            >
              <span className="wanted-label">★ WANTED ★</span>
              <Portrait
                id={v.id}
                size={90}
                fallback={<EmojiSticker emoji={v.emoji} size={72} background="#fff" />}
              />
              <span className="name" style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
                {v.name}
              </span>
              <span className="sub" style={{ fontSize: '0.85rem', opacity: 0.8 }}>{v.title}</span>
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
        <button className="btn-blue" onClick={() => dispatch({ type: 'GO_TO_CITY' })}>
          ⬅️ Back to the case
        </button>
      </div>
    </div>
  );
}
