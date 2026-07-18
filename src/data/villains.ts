import type { Villain } from '../engine/types';

/**
 * Rogues' gallery from the InvestiGators books.
 * Trait combos (hat/pet/snack/gadget) are game inventions for the dossier
 * mechanic — each combination is unique so the dossier always resolves.
 */
export const VILLAINS: Villain[] = [
  {
    id: 'crackerdile',
    name: 'Crackerdile',
    title: 'Former S.U.I.T. Agent, Current Salty Menace',
    traits: {
      hat: 'a napkin bib',
      pet: 'a box of animal crackers (his cousins)',
      snack: 'saltine crackers',
      gadget: 'a rolling pin of doom',
    },
    emoji: '🍘',
    introLine: '"You will never catch me, InvestiGators! I am one tough cookie. I mean CRACKER!"',
    arrestLine: '"No! Not the handcuffs! I am too brittle for this! I\'m CRUMBLING!"',
  },
  {
    id: 'waffledile',
    name: 'Waffledile',
    title: 'Crackerdile 2.0: Now With Syrup Grooves',
    traits: {
      hat: 'a chef\'s hat',
      pet: 'a pat of butter named Pat',
      snack: 'maple syrup',
      gadget: 'a waffle iron',
    },
    emoji: '🧇',
    introLine: '"Behold my new form! Crispy on the outside, EVIL on the inside!"',
    arrestLine: '"Curses! Beaten... like batter! This is a waffle way to go."',
  },
  {
    id: 'hookline',
    name: 'Hookline',
    title: 'Half of the Notorious Duo from Off the Hook',
    traits: {
      hat: 'a fishing hat covered in lures',
      pet: 'a worm named Wiggles',
      snack: 'gummy worms',
      gadget: 'a fishing rod',
    },
    emoji: '🎣',
    introLine: '"Well, well, well. You took the bait, InvestiGators!"',
    arrestLine: '"I thought I was off the hook. I am, in fact, ON the hook. Drat."',
  },
  {
    id: 'slinker',
    name: 'Slinker',
    title: 'The Other Half of the Duo (the Sneakier Half)',
    traits: {
      hat: 'a coiled slinky worn as a hat',
      pet: 'a mouse (uneaten — they are friends)',
      snack: 'hard-boiled eggs',
      gadget: 'a grappling tail',
    },
    emoji: '🐍',
    introLine: '"Sssssurprise! You will never ssssee me coming!"',
    arrestLine: '"This is hisss-terically unfair. I want my one phone call. I cannot hold a phone."',
  },
  {
    id: 'houdino',
    name: 'Houdino',
    title: 'Magician, Dinosaur, Menace to Audiences Everywhere',
    traits: {
      hat: 'a magician\'s top hat',
      pet: 'a rabbit (it came with the hat)',
      snack: 'carrots (stolen from the rabbit)',
      gadget: 'a magic wand',
    },
    emoji: '🦖',
    introLine: '"ABRA-CADABRA! For my next trick, I shall DISAPPEAR!"',
    arrestLine: '"...You can still see me, can\'t you. My disappearing act needs work. TA-DA. Aw."',
  },
  {
    id: 'doodledoo',
    name: 'Doctor Doodledoo',
    title: 'The Rooster Who Crows Crime',
    traits: {
      hat: 'a tiny doctor\'s head mirror',
      pet: 'a flock of extremely loyal chicks',
      snack: 'corn on the cob',
      gadget: 'an alarm-clock megaphone',
    },
    emoji: '🐓',
    introLine: '"COCK-A-DOODLE-CRIME! You are just in time to witness my greatest scheme!"',
    arrestLine: '"I should have flown the coop when I had the chance. EGG-scuse me while I sulk."',
  },
];

export const VILLAIN_BY_ID = new Map(VILLAINS.map((v) => [v.id, v]));
