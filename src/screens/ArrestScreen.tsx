import { useMemo, useState } from 'react';
import { Portrait, EmojiSticker } from '../components/Portrait';
import { Typewriter } from '../components/Typewriter';
import { SUPPORT_CAST } from '../data/cast';
import { VILLAINS, VILLAIN_BY_ID } from '../data/villains';
import { makeRng, shuffle } from '../engine/rng';
import { useGame, useGameDispatch } from '../state/GameContext';

export function ArrestScreen() {
  const state = useGame();
  const dispatch = useGameDispatch();
  const warranted = VILLAIN_BY_ID.get(state.warrantVillainId!)!;
  const culprit = VILLAIN_BY_ID.get(state.caseFile!.villainId)!;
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
          <strong>A voice from the crowd:</strong> <Typewriter text={culprit.introLine} />
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <Portrait
          id="c-orb"
          size={64}
          fallback={<EmojiSticker emoji={SUPPORT_CAST.cOrb.emoji} size={56} background="#e0e7ff" />}
        />
        <div className="speech tail-left" style={{ flex: 1 }}>
          <p>
            <strong>{SUPPORT_CAST.cOrb.name}:</strong>{' '}
            <Typewriter
              text={`"The warrant is for ${warranted.name} — the one with ${warranted.traits.hat} and ${warranted.traits.pet}. TAP THEM. Gently. With handcuffs."`}
              delay={800}
            />
          </p>
        </div>
      </div>

      <div className="card-grid">
        {crowd.map((v) => (
          <button
            key={v.id}
            className={`character-card${wrongTapId === v.id ? ' wiggle' : ''}`}
            onClick={() => tap(v.id)}
          >
            <Portrait
              id={v.id}
              size={96}
              fallback={<EmojiSticker emoji={v.emoji} size={80} background="#fde8e8" />}
            />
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
