import type { TraitKind } from '../engine/types';

/** Templates for trait clues. `{value}` is replaced with the villain's trait. */
export const TRAIT_CLUE_TEMPLATES: Record<TraitKind, string[]> = {
  hat: [
    'They were wearing {value}. A fashion crime AND a regular crime.',
    'I could not see their face, but I definitely saw {value} on their head. Hard to miss.',
    'Whoever it was, they wore {value}. Bold choice. Criminally bold.',
  ],
  pet: [
    'They were travelling with {value}. It gave me a very judgy look.',
    'They had {value} with them. It seemed like the real brains of the operation.',
    'I heard them talking to {value}. The conversation was surprisingly deep.',
  ],
  snack: [
    'They ordered {value}. For breakfast. I respect it, but I am also concerned.',
    'They left a trail of {value} crumbs. A detective could follow that. HINT HINT.',
    'They asked if we serve {value}, then cried a little when we said no.',
  ],
  gadget: [
    'They were carrying {value}. Tried to tell me it was "for a school project." Sure.',
    'Something in their bag beeped, and I swear it was {value}.',
    'They dropped {value}, picked it up, and yelled "you saw NOTHING!" I saw everything.',
  ],
};

/** What witnesses in the FINAL city say — the villain is here, go make the arrest. */
export const FINAL_CITY_LINES = [
  'They are still HERE! I just saw them buying souvenirs. Villains love souvenirs.',
  'You just missed them — no wait, there they are! Right over there! GO GO GO!',
  'They said, and I quote, "I will hide in this very city forever." Not the smartest villain.',
];

/** Comedic dead-end lines for when the player flies to a wrong city. */
export const DEAD_END_LINES = [
  'Nobody here has seen anything suspicious. One guy saw a suspicious sandwich, but that is a different case.',
  'No villains here. Just regular people doing regular things. It is honestly a bit boring.',
  'The trail is colder than a penguin’s lunchbox. Better fly back and check the clues again!',
];
