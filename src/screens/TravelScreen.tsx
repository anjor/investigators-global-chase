import { useState } from 'react';
import { EmojiSticker } from '../components/Portrait';
import { Typewriter } from '../components/Typewriter';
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
    // Let the little plane cross the sky before the scene changes.
    setTimeout(() => dispatch({ type: 'TRAVEL_TO', cityId }), 1300);
  }

  return (
    <div className="screen">
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <EmojiSticker emoji={sven.emoji} size={64} background="#ede9fe" />
        <div className="speech tail-left" style={{ flex: 1 }}>
          <p>
            <strong>{sven.name} (S.U.I.T. travel desk):</strong>{' '}
            <Typewriter
              text={
                flyingTo
                  ? '"Safe travels! I sewed emergency parachutes into your V.E.S.T.s. You are welcome."'
                  : '"Where to, agents? Choose wisely — jet fuel does not grow on trees. I checked."'
              }
            />
          </p>
        </div>
      </div>

      {flyingTo ? (
        <div className="fly-scene">
          <span className="cloud" style={{ top: 24 }}>☁️</span>
          <span className="cloud" style={{ top: 90, animationDelay: '-3s' }}>☁️</span>
          <span className="cloud" style={{ top: 140, animationDelay: '-1.5s', fontSize: '1.4rem' }}>☁️</span>
          <span className="fly-plane">✈️</span>
          <p
            className="display"
            style={{ position: 'absolute', bottom: 10, width: '100%', textAlign: 'center', fontSize: '1.2rem' }}
          >
            Flying to {CITY_BY_ID.get(flyingTo)!.name}…
          </p>
        </div>
      ) : (
        <>
          <h3 className="display" style={{ textAlign: 'center', fontSize: '1.15rem' }}>
            Pick the next stop — where do the clues point?
          </h3>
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
