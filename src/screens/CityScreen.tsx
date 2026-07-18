import { useState } from 'react';
import { SUPPORT_CAST } from '../data/cast';
import { CITY_BY_ID } from '../data/cities';
import { DEAD_END_LINES, FINAL_CITY_LINES } from '../data/clueTemplates';
import { useGame, useGameDispatch } from '../state/GameContext';
import { isFinalStop } from '../state/gameReducer';

export function CityScreen() {
  const state = useGame();
  const dispatch = useGameDispatch();
  const city = CITY_BY_ID.get(state.currentCityId!)!;
  const stop = state.caseFile!.route[state.routeIndex];
  const final = isFinalStop(state);
  const [showFact, setShowFact] = useState(false);

  const header = (
    <div
      className="screen-header"
      style={{
        background: city.palette.sky,
        border: '3px solid var(--ink)',
        borderRadius: 18,
        padding: 14,
      }}
    >
      <div className="big-emoji">{city.emoji}</div>
      <h2>
        {city.name}, {city.country}
      </h2>
      <p style={{ opacity: 0.85 }}>
        {city.continent} · Home of {city.landmark}
      </p>
      <button
        style={{ minHeight: 40, padding: '4px 12px', marginTop: 8, fontSize: '0.85rem' }}
        onClick={() => setShowFact((f) => !f)}
      >
        {showFact ? city.funFact : '💡 Fun fact?'}
      </button>
    </div>
  );

  if (state.inWrongCity) {
    const line = DEAD_END_LINES[(state.wrongHops - 1) % DEAD_END_LINES.length];
    const backCity = CITY_BY_ID.get(stop.cityId)!;
    return (
      <div className="screen">
        {header}
        <div className="speech wiggle">
          <p>
            <strong>Local citizen:</strong> "{line}"
          </p>
        </div>
        <div className="button-row">
          <button
            style={{ background: 'var(--sunny)', fontSize: '1.1rem' }}
            onClick={() => dispatch({ type: 'FLY_BACK' })}
          >
            ✈️ Fly back to {backCity.name}
          </button>
        </div>
      </div>
    );
  }

  if (final) {
    return (
      <div className="screen">
        <div className="chapter-card pop-in">Final Chapter: The Arrest!</div>
        {header}
        {city.witnesses.map((w, i) => (
          <div key={w.id} className="speech">
            <p>
              <strong>
                {w.emoji} {w.name} ({w.role}):
              </strong>{' '}
              "{FINAL_CITY_LINES[i % FINAL_CITY_LINES.length]}"
            </p>
          </div>
        ))}
        <div className="button-row">
          <button onClick={() => dispatch({ type: 'OPEN_DOSSIER' })}>
            {SUPPORT_CAST.cOrb.emoji} Dossier
          </button>
          <button
            style={{ background: 'var(--alert-red)', color: 'white', fontSize: '1.2rem' }}
            disabled={!state.warrantVillainId}
            onClick={() => dispatch({ type: 'GO_TO_ARREST' })}
          >
            🚨 Make the arrest!
          </button>
        </div>
        {!state.warrantVillainId && (
          <p style={{ textAlign: 'center', opacity: 0.75 }}>
            {SUPPORT_CAST.cOrb.emoji} {SUPPORT_CAST.cOrb.name} says: "No warrant, no arrest.
            Open the dossier and tell me WHO DID IT."
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="screen">
      <div className="chapter-card pop-in">
        Chapter {state.routeIndex + 2}: Somewhere in {city.name}
      </div>
      {header}
      <h3 style={{ textAlign: 'center' }}>Tap a witness to question them!</h3>
      <div className="card-grid">
        {city.witnesses.map((w) => {
          const revealed = state.revealedWitnessIds.includes(w.id);
          const clue = stop.clues.find((c) => c.witnessId === w.id);
          return (
            <div key={w.id} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button
                className="character-card"
                onClick={() => dispatch({ type: 'REVEAL_CLUE', witnessId: w.id })}
              >
                <span className="big-emoji">{w.emoji}</span>
                <span className="name">{w.name}</span>
                <span className="sub">{w.role}</span>
              </button>
              {revealed && clue && (
                <div className="speech pop-in">
                  <p>"{clue.text}"</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="button-row" style={{ marginTop: 'auto' }}>
        <button onClick={() => dispatch({ type: 'OPEN_DOSSIER' })}>
          {SUPPORT_CAST.cOrb.emoji} Dossier
        </button>
        <button
          style={{ background: 'var(--suit-blue)', color: 'white' }}
          onClick={() => dispatch({ type: 'GO_TO_TRAVEL' })}
        >
          ✈️ Travel
        </button>
      </div>
    </div>
  );
}
