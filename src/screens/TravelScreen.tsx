import { useState } from 'react';
import { SUPPORT_CAST } from '../data/cast';
import { CITY_BY_ID } from '../data/cities';
import { useGame, useGameDispatch } from '../state/GameContext';

export function TravelScreen() {
  const state = useGame();
  const dispatch = useGameDispatch();
  const stop = state.caseFile!.route[state.routeIndex];
  const sven = SUPPORT_CAST.sven;
  const [flyingTo, setFlyingTo] = useState<string | null>(null);

  const choices = stop.travelChoices.map((id) => CITY_BY_ID.get(id)!);

  function fly(cityId: string) {
    if (flyingTo) return;
    setFlyingTo(cityId);
    // Let the little plane do its animation before the scene changes.
    setTimeout(() => dispatch({ type: 'TRAVEL_TO', cityId }), 1100);
  }

  return (
    <div className="screen">
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <span className="big-emoji" title={sven.name}>
          {sven.emoji}
        </span>
        <div className="speech" style={{ flex: 1 }}>
          <p>
            <strong>{sven.name} (S.U.I.T. travel desk):</strong>{' '}
            {flyingTo
              ? '"Safe travels! I sewed emergency parachutes into your V.E.S.T.s. You are welcome."'
              : '"Where to, agents? Choose wisely — jet fuel does not grow on trees. I checked."'}
          </p>
        </div>
      </div>

      {flyingTo ? (
        <div style={{ textAlign: 'center', overflow: 'hidden', padding: '40px 0' }}>
          <span className="big-emoji fly" style={{ display: 'inline-block' }}>
            ✈️
          </span>
          <p style={{ marginTop: 12 }}>
            Flying to <strong>{CITY_BY_ID.get(flyingTo)!.name}</strong>…
          </p>
        </div>
      ) : (
        <>
          <h3 style={{ textAlign: 'center' }}>Pick the next stop — where do the clues point?</h3>
          <div className="card-grid">
            {choices.map((c) => (
              <button key={c.id} className="character-card" onClick={() => fly(c.id)}>
                <span className="big-emoji">{c.emoji}</span>
                <span className="name">{c.name}</span>
                <span className="sub">{c.country}</span>
              </button>
            ))}
          </div>
          <div className="button-row" style={{ marginTop: 'auto' }}>
            <button onClick={() => dispatch({ type: 'GO_TO_CITY' })}>
              ⬅️ Stay and question witnesses
            </button>
          </div>
        </>
      )}
    </div>
  );
}
