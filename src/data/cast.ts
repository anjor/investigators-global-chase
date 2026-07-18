/** The heroes and S.U.I.T. staff from the InvestiGators books. */

export interface PlayableAgent {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  /** Flavour lines sprinkled through the case, in the agent's voice. */
  oneLiners: string[];
}

export const PLAYABLE_AGENTS: PlayableAgent[] = [
  {
    id: 'mango',
    name: 'Mango',
    emoji: '🐊',
    tagline: 'Goofball. Big heart. Bigger appetite.',
    oneLiners: [
      'Is there a snack break in this mission? Asking for me.',
      'V.E.S.T., do not fail me now!',
      'I have a hunch! It might also be hunger. Hard to tell.',
    ],
  },
  {
    id: 'brash',
    name: 'Brash',
    emoji: '🕶️',
    tagline: 'Serious. Professional. Secretly loves puns.',
    oneLiners: [
      'Stay focused. The mission comes first. The snack comes second.',
      'I have a plan. I always have a plan.',
      'That pun was terrible. ...Write it down for later.',
    ],
  },
  {
    id: 'cilantro',
    name: 'Cilantro',
    emoji: '🦎',
    tagline: 'Chameleon field agent. You literally cannot see her coming.',
    oneLiners: [
      'Blending in is my specialty. Watch. ...You cannot watch, that is the point.',
      'Field agent Cilantro, reporting for duty!',
      'Nobody suspects the potted plant. I AM the potted plant.',
    ],
  },
];

export const SUPPORT_CAST = {
  generalInspector: {
    name: 'General Inspector',
    emoji: '🫡',
    role: 'Runs the S.U.I.T. briefing room. Extremely loud. Cares a lot.',
  },
  cOrb: {
    name: 'C-ORB',
    emoji: '🔮',
    role: 'S.U.I.T.\'s floating computer orb. Runs the villain dossier. A little smug about it.',
  },
  sven: {
    name: 'Sven',
    emoji: '🧵',
    role: 'Runs the S.U.I.T. travel desk. Will sew you a disguise whether you ask or not.',
  },
} as const;

export const AGENT_BY_ID = new Map(PLAYABLE_AGENTS.map((a) => [a.id, a]));
