import type { City } from '../engine/types';

export const CITIES: City[] = [
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    continent: 'Europe',
    landmark: 'the Eiffel Tower',
    emoji: '🗼',
    palette: { sky: '#aee1f9', ground: '#e8d5b7', accent: '#5b7db1' },
    witnesses: [
      { id: 'paris-chef', role: 'Pastry Chef', name: 'Chef Flaky LeCroissant', emoji: '👨‍🍳' },
      { id: 'paris-mime', role: 'Mime', name: 'Marcel the Extremely Loud Mime', emoji: '🎭' },
      { id: 'paris-artist', role: 'Street Artist', name: 'Pablo Pigeon-Paint', emoji: '🎨' },
    ],
    geoClues: {
      easy: [
        'They said they were off to see a giant tower made of iron. Sounds rusty to me.',
        'They kept practising saying "bonjour" and eating long crunchy bread like a sword.',
        'They wanted to visit the city of croissants. Honestly? Same.',
      ],
      hard: [
        'They asked me how much a snack costs in euros in the country shaped like a hexagon.',
        'They mumbled something about the Louvre. I thought they said "the loo," which was awkward.',
        'They were headed to the capital of France. The capital letter of France is F, but that is not what they meant.',
      ],
    },
    funFact: 'The Eiffel Tower grows about 15 cm taller in summer because heat makes the iron expand. It is basically doing a stretch.',
  },
  {
    id: 'cairo',
    name: 'Cairo',
    country: 'Egypt',
    continent: 'Africa',
    landmark: 'the Pyramids of Giza',
    emoji: '🐪',
    palette: { sky: '#ffd9a0', ground: '#e6c288', accent: '#c98a3d' },
    witnesses: [
      { id: 'cairo-guide', role: 'Camel Guide', name: 'Kamila Humpston', emoji: '🐪' },
      { id: 'cairo-arch', role: 'Archaeologist', name: 'Dr. Digsalot', emoji: '🧑‍🔬' },
      { id: 'cairo-vendor', role: 'Falafel Vendor', name: 'Fast Falafel Farouk', emoji: '🧆' },
    ],
    geoClues: {
      easy: [
        'They wanted to see giant pointy triangles in the desert. I said "pyramids?" They said "shhh!"',
        'They asked which way to the Sphinx. I said its nose is missing, and they looked VERY suspicious.',
        'They rode off on a camel yelling "to the desert!" The camel seemed unimpressed.',
      ],
      hard: [
        'They were headed to a city on the Nile, the longest river in the world. Or second longest, if you ask the Amazon. Do not ask the Amazon.',
        'They said they were visiting the capital of Egypt to "borrow" a mummy. Borrow. Sure.',
        'They kept asking about pharaohs. I told them pharaoh enough.',
      ],
    },
    funFact: 'The Great Pyramid was the tallest building on Earth for about 3,800 years. Talk about holding a record.',
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    continent: 'Asia',
    landmark: 'Mount Fuji (on a clear day)',
    emoji: '🗾',
    palette: { sky: '#f9c5d5', ground: '#b8d8be', accent: '#e63946' },
    witnesses: [
      { id: 'tokyo-sushi', role: 'Sushi Chef', name: 'Chef Wasabi Whoa', emoji: '🍣' },
      { id: 'tokyo-train', role: 'Train Conductor', name: 'Ms. Zoomi Trainsford', emoji: '🚄' },
      { id: 'tokyo-robot', role: 'Robot Shop Owner', name: 'Beep-Boop Bob', emoji: '🤖' },
    ],
    geoClues: {
      easy: [
        'They boarded a super-fast bullet train. Not an actual bullet. That would be silly.',
        'They said they were going where the cherry blossoms bloom and the robots say hello.',
        'They wanted sushi from the biggest city in the world. Big city, tiny fish, huge appetite.',
      ],
      hard: [
        'They were headed to the capital of Japan, the Land of the Rising Sun. The sun rises everywhere, but sure, it does look great there.',
        'They asked me how many yen a giant robot costs. Too many yen. That is how many.',
        'They practised bowing politely and saying "arigatou." Their bow needed work.',
      ],
    },
    funFact: 'Tokyo has the busiest pedestrian crossing in the world — up to 3,000 people cross Shibuya Crossing at once. Nobody bumps. It is beautiful.',
  },
  {
    id: 'rio',
    name: 'Rio de Janeiro',
    country: 'Brazil',
    continent: 'South America',
    landmark: 'Christ the Redeemer statue',
    emoji: '🏖️',
    palette: { sky: '#8ecae6', ground: '#f4d35e', accent: '#2a9d8f' },
    witnesses: [
      { id: 'rio-surfer', role: 'Surfer', name: 'Gnarly Nadia', emoji: '🏄' },
      { id: 'rio-dancer', role: 'Samba Dancer', name: 'Sergio Spin-a-lot', emoji: '💃' },
      { id: 'rio-keeper', role: 'Football Keeper', name: 'Golden Gloves Gabriela', emoji: '⚽' },
    ],
    geoClues: {
      easy: [
        'They wanted to see the giant statue on a mountain with its arms wide open. Biggest hug in the world, probably.',
        'They were headed to a huge beach party called Carnival. They packed seventeen maracas.',
        'They asked which beach was Copacabana. Then they sang it. For an hour.',
      ],
      hard: [
        'They flew to the biggest country in South America, where everyone speaks Portuguese. Not Spanish! They learned that the hard way.',
        'They said something about Sugarloaf Mountain. It is not made of sugar. They were devastated.',
        'They wanted to watch football where they call it futebol and everyone is amazing at it.',
      ],
    },
    funFact: 'The Christ the Redeemer statue is struck by lightning several times a year. It once lost a thumb to a storm. Ouch.',
  },
  {
    id: 'sydney',
    name: 'Sydney',
    country: 'Australia',
    continent: 'Oceania',
    landmark: 'the Sydney Opera House',
    emoji: '🦘',
    palette: { sky: '#90e0ef', ground: '#ffb703', accent: '#0077b6' },
    witnesses: [
      { id: 'sydney-ranger', role: 'Koala Ranger', name: 'Ranger Sheila Snoozegum', emoji: '🐨' },
      { id: 'sydney-diver', role: 'Scuba Diver', name: 'Bubbles McGee', emoji: '🤿' },
      { id: 'sydney-singer', role: 'Opera Singer', name: 'Luciano Loudly', emoji: '🎤' },
    ],
    geoClues: {
      easy: [
        'They sailed off to a building that looks like giant white seashells. Or sails. Or a very fancy sliced orange.',
        'They wanted to hop over to the land of kangaroos. Hop. Get it? They did not laugh either.',
        'They asked if koalas give hugs. Only if you are a eucalyptus tree, mate.',
      ],
      hard: [
        'They were headed down under, to the biggest city in Australia. Fun fact: it is NOT the capital. That is Canberra. Everyone gets that wrong.',
        'They wanted to snorkel near the Great Barrier Reef, the biggest living thing on Earth. It is coral, and it is ENORMOUS.',
        'They kept saying "g\'day" to everyone. Their accent was terrible.',
      ],
    },
    funFact: 'The Sydney Opera House roof has over one million tiles, and it took 14 years to build. The architect never saw it finished — rude, honestly.',
  },
];

export const CITY_BY_ID = new Map(CITIES.map((c) => [c.id, c]));
