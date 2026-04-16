export type Dimension = 'EI' | 'SN' | 'TF' | 'JP';

export interface Answer {
  text: string;
  value: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
}

export interface Question {
  id: number;
  text: string;
  dimension: Dimension;
  answers: [Answer, Answer];
}

export const questions: Question[] = [
  // E vs I (Extraversion vs Introversion)
  {
    id: 1,
    text: 'At a party, you tend to...',
    dimension: 'EI',
    answers: [
      { text: 'Introduce yourself to many new people and enjoy the social energy', value: 'E' },
      { text: 'Stay with a few close friends or find a quiet corner to recharge', value: 'I' },
    ],
  },
  {
    id: 2,
    text: 'When you have free time, you prefer to...',
    dimension: 'EI',
    answers: [
      { text: 'Go out and meet people or try new social activities', value: 'E' },
      { text: 'Stay home and enjoy hobbies or recharge alone', value: 'I' },
    ],
  },
  {
    id: 3,
    text: 'After a long week of work, you recover best by...',
    dimension: 'EI',
    answers: [
      { text: 'Going out with friends or attending social events', value: 'E' },
      { text: 'Spending quiet time alone reading, gaming, or relaxing', value: 'I' },
    ],
  },
  {
    id: 4,
    text: 'When tackling a problem, you prefer to...',
    dimension: 'EI',
    answers: [
      { text: 'Talk it through with others to gain clarity', value: 'E' },
      { text: 'Think it through alone before discussing', value: 'I' },
    ],
  },
  {
    id: 5,
    text: 'In group settings, you usually...',
    dimension: 'EI',
    answers: [
      { text: 'Speak up frequently and enjoy the group discussion', value: 'E' },
      { text: 'Listen carefully and share thoughts selectively', value: 'I' },
    ],
  },

  // S vs N (Sensing vs Intuition)
  {
    id: 6,
    text: 'When making a decision, you rely more on...',
    dimension: 'SN',
    answers: [
      { text: 'Concrete facts and past experiences you can verify', value: 'S' },
      { text: 'Gut feelings, patterns, and possibilities you sense', value: 'N' },
    ],
  },
  {
    id: 7,
    text: 'You are more drawn to...',
    dimension: 'SN',
    answers: [
      { text: 'Practical, hands-on work with clear, tangible results', value: 'S' },
      { text: 'Abstract ideas, theories, and imagining future possibilities', value: 'N' },
    ],
  },
  {
    id: 8,
    text: 'When reading a book, you tend to...',
    dimension: 'SN',
    answers: [
      { text: 'Focus on what is literally happening in the story', value: 'S' },
      { text: 'Look for deeper meanings, symbolism, and themes', value: 'N' },
    ],
  },
  {
    id: 9,
    text: 'You find it more satisfying to...',
    dimension: 'SN',
    answers: [
      { text: 'Improve an existing system step by step', value: 'S' },
      { text: 'Come up with a completely new approach or innovation', value: 'N' },
    ],
  },
  {
    id: 10,
    text: 'When someone explains directions, you prefer them to...',
    dimension: 'SN',
    answers: [
      { text: 'Give you specific, step-by-step instructions', value: 'S' },
      { text: 'Give you a general map or concept and let you figure it out', value: 'N' },
    ],
  },

  // T vs F (Thinking vs Feeling)
  {
    id: 11,
    text: 'When a friend comes to you with a problem, you typically...',
    dimension: 'TF',
    answers: [
      { text: 'Offer logical analysis and practical solutions', value: 'T' },
      { text: 'Listen empathetically and focus on their emotional needs', value: 'F' },
    ],
  },
  {
    id: 12,
    text: 'When making an important decision, you prioritize...',
    dimension: 'TF',
    answers: [
      { text: 'Logic and objective criteria, even if it is difficult', value: 'T' },
      { text: 'People\'s feelings and maintaining harmony in relationships', value: 'F' },
    ],
  },
  {
    id: 13,
    text: 'In a debate, you are more persuaded by...',
    dimension: 'TF',
    answers: [
      { text: 'A well-reasoned argument backed by evidence', value: 'T' },
      { text: 'A passionate appeal that resonates with your values', value: 'F' },
    ],
  },
  {
    id: 14,
    text: 'At work, you value more highly...',
    dimension: 'TF',
    answers: [
      { text: 'Competence and achieving results efficiently', value: 'T' },
      { text: 'A positive team culture and strong relationships', value: 'F' },
    ],
  },
  {
    id: 15,
    text: 'When giving feedback to someone, you...',
    dimension: 'TF',
    answers: [
      { text: 'Focus on what needs to improve, regardless of feelings', value: 'T' },
      { text: 'Consider their feelings carefully and soften any criticism', value: 'F' },
    ],
  },

  // J vs P (Judging vs Perceiving)
  {
    id: 16,
    text: 'When planning a trip, you prefer to...',
    dimension: 'JP',
    answers: [
      { text: 'Have a detailed itinerary with bookings made in advance', value: 'J' },
      { text: 'Keep things flexible and decide as you go', value: 'P' },
    ],
  },
  {
    id: 17,
    text: 'Your workspace or living space tends to be...',
    dimension: 'JP',
    answers: [
      { text: 'Organized and tidy — everything has its place', value: 'J' },
      { text: 'Comfortable and creative, even if a bit cluttered', value: 'P' },
    ],
  },
  {
    id: 18,
    text: 'When starting a project, you usually...',
    dimension: 'JP',
    answers: [
      { text: 'Create a clear plan and timeline before beginning', value: 'J' },
      { text: 'Dive right in and figure it out as you go', value: 'P' },
    ],
  },
  {
    id: 19,
    text: 'Deadlines feel to you like...',
    dimension: 'JP',
    answers: [
      { text: 'Important boundaries that help you stay on track', value: 'J' },
      { text: 'Stressful constraints that limit your creativity', value: 'P' },
    ],
  },
  {
    id: 20,
    text: 'You prefer to...',
    dimension: 'JP',
    answers: [
      { text: 'Make decisions promptly and stick with them', value: 'J' },
      { text: 'Keep options open and gather more information first', value: 'P' },
    ],
  },
];
