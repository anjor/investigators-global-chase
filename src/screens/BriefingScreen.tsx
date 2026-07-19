import { AGENT_ART } from '../art/agents';
import { Portrait, EmojiSticker } from '../components/Portrait';
import { Typewriter } from '../components/Typewriter';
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

  const briefing =
    `AGENT ${agent.name.toUpperCase()}! Terrible news! Somebody has stolen ` +
    `${item.name} ${item.emoji}! ${item.briefingJoke} Witnesses last saw the thief in ` +
    `${firstCity.name}, ${firstCity.country} ${firstCity.emoji}. Follow the trail, gather ` +
    `clues, and have C-ORB issue a warrant when you know who did it. NOW GO GO GO!`;

  return (
    <div className="screen" style={{ justifyContent: 'center' }}>
      <div className="chapter-card pop-in">Chapter 1: A Very Important Briefing</div>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <Portrait
          id="general-inspector"
          size={84}
          fallback={<EmojiSticker emoji={gi.emoji} size={72} background="#dbeafe" />}
        />
        <div className="speech tail-left" style={{ flex: 1 }}>
          <p>
            <strong>{gi.name}:</strong>{' '}
            <Typewriter text={`"${briefing}"`} speed={14} />
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <Portrait
          id={agent.id}
          size={72}
          fallback={Art ? <Art size={64} /> : <EmojiSticker emoji={agent.emoji} size={64} />}
        />
        <div className="speech tail-left" style={{ background: '#eef6ff', flex: 1 }}>
          <p>
            <strong>{agent.name}:</strong>{' '}
            <Typewriter text={agent.oneLiners[0]} speed={20} delay={1200} />
          </p>
        </div>
      </div>

      <div className="button-row">
        <button
          className="btn-green btn-big"
          onClick={() => dispatch({ type: 'BEGIN_CHASE' })}
        >
          ✈️ Fly to {firstCity.name}!
        </button>
      </div>
    </div>
  );
}
