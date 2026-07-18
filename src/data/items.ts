import type { StolenItem } from '../engine/types';

export const STOLEN_ITEMS: StolenItem[] = [
  {
    id: 'croissant',
    name: "the World's Biggest Croissant",
    emoji: '🥐',
    briefingJoke: 'It took 40 bakers a whole week to bake it, and one villain a whole minute to swipe it. That is what we call a BUTTER emergency.',
  },
  {
    id: 'spatula',
    name: 'the Golden Spatula of Justice',
    emoji: '🥄',
    briefingJoke: 'Without it, the S.U.I.T. cafeteria cannot flip pancakes. Agents are eating them UNFLIPPED. Like animals.',
  },
  {
    id: 'moonrock',
    name: 'the Museum Moon Rock Collection',
    emoji: '🌑',
    briefingJoke: 'Those rocks travelled 384,000 kilometres to get here. The villain carried them out in a tote bag.',
  },
  {
    id: 'trophy',
    name: 'the World Cup of Hot Chocolate',
    emoji: '🏆',
    briefingJoke: 'It is a trophy. Filled with hot chocolate. It is the greatest object ever made and it MUST be recovered.',
  },
];

export const ITEM_BY_ID = new Map(STOLEN_ITEMS.map((i) => [i.id, i]));
