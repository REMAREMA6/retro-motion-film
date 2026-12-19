// EDIT ME. Every word, colour and stand-in in the film.
// Words marked "letters" are placed letter by letter: keep the same number of letters, or re-space them in src/tracks.js.
'use strict';
const CONTENT = {
  // scene 2 (letters)
  everyLeft: 'EVERY', everyRight: 'MORNING',
  // scene 3: block letters, drawn shapes in src/lettering.js
  readTheMail: 'READ THE MAIL',
  // scene 4 (letters)
  sortLeft: 'SORT', sortRight: 'ITOUT',
  // scene 5 and 6, typed text
  prompt: 'Using code mode', code: 'sort(mail); read(mail); repeat: ',
  // signs and titles in block lettering (see src/lettering.js for the shapes)
  signA: 'ROUTINES', signB: 'SCRIPTS', titleB: 'REPEATABLE', fast: ['TWICE', 'AS', 'FAST'], stat: ['30%', 'FEWER', 'TOKENS', 'ON COMPLEX TASKS'],
  clock: '07:00', shop: 'A - Z', stone: 'RIP',

  // STAND-INS for brand material. Replace with your own.
  logo: 'Prop Bot',                       // final lockup text: replaces the source product name
  bigWord: { left: ['P', 'R', 'P'], right: ['B', 'T'] },  // 3D letters in the meadow; the sun and the ball sit in the gaps

  character: {
    eyeRoundness: 1,                       // 1 = round stand-in eyes, the source uses a different, branded eye shape
    hero: [[0, '#2b2a2f'], [.06, '#2b2a2f'], [.17, '#26252a'], [.29, '#201f23'], [.405, '#1a191c'], [.52, '#141316'], [.64, '#100f12'], [.75, '#0c0b0e'], [1, '#09090b']],
    cloud: ['#1a79f3', '#154ade', '#1124ae'], drop: ['#f87f2b', '#df610f', '#a43a05'], flower: ['#0fc49b', '#098a70', '#096452'], heart: ['#dd1437', '#b6062c', '#760830']
  },

  // one set of ramps, dark to light, used by every scene (measured)
  ink: '#0b0b0c', white: '#fcfcfd',
  purple: ['#0e072d', '#190d37', '#2c164c', '#381a7e', '#5b2db5', '#8a43f4', '#b7b2ed', '#d8d5f6'],
  haze: ['#362d5e', '#584885', '#7b70ad', '#8f85dc', '#b9b4f1'],
  orange: ['#571c06', '#ba3f07', '#eb5c05', '#fe994c', '#febd78', '#ffe6c9'],
  blue: ['#070720', '#0d1c85', '#1517c8', '#1785f4', '#54bcf4', '#a6dafd'],
  green: ['#041620', '#072d32', '#0c4848', '#0d6b5f', '#0d917c', '#0ecea5', '#2cd8b1', '#a5eede']
};
const { purple: PU, haze: HZ, orange: OR, blue: BL, green: GR, ink: INK, white: WH } = CONTENT;
