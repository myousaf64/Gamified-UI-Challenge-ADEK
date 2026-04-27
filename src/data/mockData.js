export const avatars = [
  { id: 'falcon', emoji: '🦅', label: 'Falcon' },
  { id: 'astronaut', emoji: '🧑‍🚀', label: 'Astronaut' },
  { id: 'innovator', emoji: '🧪', label: 'Innovator' },
  { id: 'explorer', emoji: '🌍', label: 'Explorer' }
];

export const modules = [
  {
    id: 'g4-sci-solar',
    grade: 4,
    subject: 'Science',
    title: 'The Solar System',
    description: 'Travel planet by planet and discover how gravity keeps our system in motion.',
    difficulty: 'Starter',
    duration: '20 min',
    featured: true,
    localeHint: 'Desert night sky mission',
    steps: [
      'The Sun is a star and the center of our solar system.',
      'Planets orbit the Sun at different speeds and distances.',
      'Inner planets are rocky, outer planets are mostly gas and ice.',
      'Gravity pulls objects together and keeps planets in orbit.'
    ],
    challenge: {
      xpReward: 80,
      questions: [
        {
          id: 'q1',
          prompt: 'Which object is at the center of our solar system?',
          options: ['The Moon', 'The Sun', 'Earth', 'Mars'],
          answer: 1,
          insight: 'Correct. The Sun sits at the center and gives light and heat to planets.'
        },
        {
          id: 'q2',
          prompt: 'Which pair contains only rocky inner planets?',
          options: ['Jupiter and Saturn', 'Earth and Mars', 'Neptune and Uranus', 'Saturn and Venus'],
          answer: 1,
          insight: 'Yes. Earth and Mars are both inner rocky planets.'
        },
        {
          id: 'q3',
          prompt: 'What force keeps planets moving around the Sun?',
          options: ['Magnetism', 'Wind', 'Gravity', 'Electricity'],
          answer: 2,
          insight: 'Great job. Gravity keeps planets in orbit.'
        }
      ]
    },
    rewardLabel: 'Solar Scout Badge'
  },
  {
    id: 'g4-math-fractions',
    grade: 4,
    subject: 'Math',
    title: 'Fractions Adventure',
    description: 'Master halves, thirds, and quarters with visual puzzles and quick wins.',
    difficulty: 'Starter',
    duration: '18 min',
    featured: false,
    localeHint: 'Souk sharing challenge',
    steps: ['placeholder'],
    challenge: { xpReward: 60, questions: [] },
    rewardLabel: 'Fraction Finder',
    placeholder: true
  },
  {
    id: 'g8-math-algebra',
    grade: 8,
    subject: 'Math',
    title: 'Algebra Launchpad',
    description: 'Solve expressions and equations using patterns and logic.',
    difficulty: 'Intermediate',
    duration: '25 min',
    featured: false,
    localeHint: 'Future city formulas',
    steps: ['placeholder'],
    challenge: { xpReward: 75, questions: [] },
    rewardLabel: 'Equation Expert',
    placeholder: true
  },
  {
    id: 'g8-sci-ecosystems',
    grade: 8,
    subject: 'Science',
    title: 'Ecosystems and Balance',
    description: 'Learn food webs, habitats, and energy flow through immersive scenarios.',
    difficulty: 'Intermediate',
    duration: '22 min',
    featured: false,
    localeHint: 'Mangrove mission',
    steps: ['placeholder'],
    challenge: { xpReward: 75, questions: [] },
    rewardLabel: 'Eco Guardian',
    placeholder: true
  }
];

export const motivationalLines = [
  'Small steps. Big brain power.',
  'You are building your future one challenge at a time.',
  'Level up your curiosity every day.',
  'Keep your streak alive. Your quest is waiting.'
];
