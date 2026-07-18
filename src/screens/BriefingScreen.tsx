import { AGENT_ART } from '../art/agents';
import { AGENT_BY_ID, SUPPORT_CAST } from '../data/cast';
import { CITY_BY_ID } from '../data/cities';
import { ITEM_BY_ID } from '../data/items';
import { useGame, useGameDispatch } from '../state/GameContext';

export function BriefingScreen() {
  const state = useGame();
  const dispatch = useGameDispatch();
  const item = ITEM_BY_ID.get(state.caseFile!.itemId)!;
  const firstCity = CITY_BY_ID.get(state.caseFile!.route[0].cityId)!;
  const agent = AGENT_BY_ID.get(state.agentId!)!;
  const Art = AGENT_ART[agent.id];
  const gi = SUPPORT_CAST.generalInspector;

  return (
    <div className="screen" style={{ justifyContent: 'center' }}>
      <div className="chapter-card pop-in">Chapter 1: A Very Important Briefing</div>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <span className="big-emoji" title={gi.name}>
          {gi.emoji}
        </span>
        <div className="speech" style={{ flex: 1 }}>
          <p>
            <strong>{gi.name}:</strong> "AGENT {agent.name.toUpperCase()}! Terrible news!
            Somebody has stolen <strong>{item.name}</strong> {item.emoji}!
          </p>
          <p style={{ marginTop: 8 }}>{item.briefingJoke}</p>
          <p style={{ marginTop: 8 }}>
            Witnesses last saw the thief in <strong>{firstCity.name}, {firstCity.country}</strong>{' '}
            {firstCity.emoji}. Follow the trail, gather clues, and have {SUPPORT_CAST.cOrb.name}{' '}
            {SUPPORT_CAST.cOrb.emoji} issue a warrant when you know who did it. NOW GO GO GO!"
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        {Art && <Art size={64} />}
        <div className="speech" style={{ background: '#eef6ff', flex: 1 }}>
          <p>
            <strong>{agent.name}:</strong> {agent.oneLiners[0]}
          </p>
        </div>
      </div>

      <div className="button-row">
        <button
          style={{ background: 'var(--gator-green)', color: 'white', fontSize: '1.2rem' }}
          onClick={() => dispatch({ type: 'BEGIN_CHASE' })}
        >
          ✈️ Fly to {firstCity.name}!
        </button>
      </div>
    </div>
  );
}
