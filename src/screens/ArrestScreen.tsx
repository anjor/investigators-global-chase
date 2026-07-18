import { useMemo, useState } from 'react';
import { SUPPORT_CAST } from '../data/cast';
import { VILLAINS, VILLAIN_BY_ID } from '../data/villains';
import { makeRng, shuffle } from '../engine/rng';
import { useGame, useGameDispatch } from '../state/GameContext';

export function ArrestScreen() {
  const state = useGame();
  const dispatch = useGameDispatch();
  const warranted = VILLAIN_BY_ID.get(state.warrantVillainId!)!;
  const [wrongTapId, setWrongTapId] = useState<string | null>(null);

  const crowd = useMemo(() => {
    const rng = makeRng(state.seed + 999);
    const ids = new Set([state.caseFile!.villainId, warranted.id]);
    for (const v of shuffle(rng, VILLAINS)) {
      if (ids.size >= 4) break;
      ids.add(v.id);
    }
    return shuffle(rng, [...ids].map((id) => VILLAIN_BY_ID.get(id)!));
  }, [state.seed, state.caseFile, warranted.id]);

  function tap(villainId: string) {
    if (villainId !== state.warrantVillainId) {
      setWrongTapId(villainId);
      setTimeout(() => setWrongTapId(null), 500);
    }
    dispatch({ type: 'ARREST_TAP', villainId });
  }

  return (
    <div className="screen">
      <div className="chapter-card pop-in">🚨 Suspects spotted! 🚨</div>
      <div className="speech">
        <p>
          <strong>A voice from the crowd:</strong> {VILLAIN_BY_ID.get(state.caseFile!.villainId)!.introLine}
        </p>
      </div>
      <div className="speech">
        <p>
          <strong>{SUPPORT_CAST.cOrb.emoji} {SUPPORT_CAST.cOrb.name}:</strong> "The warrant
          is for <strong>{warranted.name}</strong> — the one with{' '}
          <strong>{warranted.traits.hat}</strong> and <strong>{warranted.traits.pet}</strong>.
          TAP THEM. Gently. With handcuffs."
        </p>
      </div>

      <div className="card-grid">
        {crowd.map((v) => (
          <button
            key={v.id}
            className={`character-card${wrongTapId === v.id ? ' wiggle' : ''}`}
            onClick={() => tap(v.id)}
          >
            <span className="big-emoji">{v.emoji}</span>
            <span className="sub">A suspicious character wearing {v.traits.hat}</span>
          </button>
        ))}
      </div>

      {state.arrestTaps > 0 && (
        <p style={{ textAlign: 'center', opacity: 0.8 }}>
          {SUPPORT_CAST.cOrb.emoji} "Not that one! Check the warrant again!"
        </p>
      )}
    </div>
  );
}
