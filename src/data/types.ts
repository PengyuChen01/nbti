export interface PersonalityType {
  type: string;
  title: string;
  description: string;
  traits: string[];
  strengths: string[];
  weaknesses: string[];
  famousPeople: string[];
  color: string;
  emoji: string;
}

export const personalityTypes: Record<string, PersonalityType> = {
  INTJ: {
    type: 'INTJ',
    title: 'The Architect',
    description:
      'INTJs are strategic and independent thinkers who see the big picture. They combine a rich inner world with powerful analytical abilities, crafting long-term plans to turn their vision into reality.',
    traits: ['Strategic', 'Independent', 'Decisive', 'Analytical', 'Visionary'],
    strengths: [
      'Excellent at long-term planning',
      'High self-confidence and determination',
      'Innovative and creative problem-solver',
      'Open-minded to new ideas supported by logic',
      'Committed to personal improvement',
    ],
    weaknesses: [
      'Can be overly critical of others',
      'May seem arrogant or cold',
      'Struggles with emotional expression',
      'Dislikes highly structured environments',
    ],
    famousPeople: ['Elon Musk', 'Stephen Hawking', 'Friedrich Nietzsche', 'Mark Zuckerberg'],
    color: 'from-indigo-600 to-purple-700',
    emoji: '🏛️',
  },
  INTP: {
    type: 'INTP',
    title: 'The Thinker',
    description:
      'INTPs are innovative and logical thinkers who love exploring abstract ideas. They have a natural gift for detecting patterns and developing original theories, valuing knowledge above all else.',
    traits: ['Logical', 'Curious', 'Objective', 'Reserved', 'Creative'],
    strengths: [
      'Exceptional analytical skills',
      'Open-minded and objective',
      'Honest and straightforward',
      'Creative and imaginative',
      'Enthusiastic about ideas',
    ],
    weaknesses: [
      'Can be disconnected from reality',
      'Condescending at times',
      'Struggles with rules and guidelines',
      'Difficulty expressing emotions',
    ],
    famousPeople: ['Albert Einstein', 'Charles Darwin', 'Bill Gates', 'Socrates'],
    color: 'from-blue-600 to-indigo-700',
    emoji: '🔬',
  },
  ENTJ: {
    type: 'ENTJ',
    title: 'The Commander',
    description:
      'ENTJs are bold, imaginative leaders who always find a way — or make one. They thrive in roles where they can implement long-range plans and motivate others to achieve ambitious goals.',
    traits: ['Strategic', 'Efficient', 'Confident', 'Decisive', 'Inspiring'],
    strengths: [
      'Natural born leader',
      'Highly strategic and forward-thinking',
      'Charismatic and confident',
      'Strong-willed and determined',
      'High energy and drive',
    ],
    weaknesses: [
      'Impatient and dominant',
      'Can be arrogant',
      'Ruthless when necessary',
      'Intolerant of inefficiency',
    ],
    famousPeople: ['Steve Jobs', 'Margaret Thatcher', 'Napoleon Bonaparte', 'Gordon Ramsay'],
    color: 'from-red-600 to-orange-600',
    emoji: '⚡',
  },
  ENTP: {
    type: 'ENTP',
    title: 'The Debater',
    description:
      'ENTPs are quick-witted and energetic, thriving on intellectual challenges and debate. They love exploring complex problems from multiple angles and enjoy challenging the status quo.',
    traits: ['Innovative', 'Strategic', 'Enterprising', 'Outspoken', 'Resourceful'],
    strengths: [
      'Quick and creative thinker',
      'Great at brainstorming',
      'Charismatic and confident',
      'Excellent at reading people',
      'Energetic and enthusiastic',
    ],
    weaknesses: [
      'Argumentative for the sake of it',
      'Difficulty focusing',
      'Intolerant of boredom',
      'Can be insensitive',
    ],
    famousPeople: ['Leonardo da Vinci', 'Mark Twain', 'Celine Dion', 'Sacha Baron Cohen'],
    color: 'from-orange-500 to-yellow-500',
    emoji: '💡',
  },
  INFJ: {
    type: 'INFJ',
    title: 'The Advocate',
    description:
      'INFJs are quiet visionaries with a strong sense of purpose. They are deeply idealistic and principled, driven by a desire to help others and make the world a better place.',
    traits: ['Insightful', 'Principled', 'Passionate', 'Altruistic', 'Creative'],
    strengths: [
      'Creative and visionary',
      'Compassionate and empathetic',
      'Excellent at reading others',
      'Deeply committed to their values',
      'Inspiring and motivating',
    ],
    weaknesses: [
      'Prone to burnout',
      'Overly sensitive to criticism',
      'Perfectionist tendencies',
      'Difficulty with conflict',
    ],
    famousPeople: ['Martin Luther King Jr.', 'Nelson Mandela', 'Mother Teresa', 'Alanis Morissette'],
    color: 'from-teal-600 to-emerald-600',
    emoji: '🌿',
  },
  INFP: {
    type: 'INFP',
    title: 'The Mediator',
    description:
      'INFPs are imaginative idealists guided by their values and a desire for inner harmony. They are empathetic, open-minded dreamers who want to help others fulfill their potential.',
    traits: ['Empathetic', 'Imaginative', 'Open-minded', 'Passionate', 'Idealistic'],
    strengths: [
      'Deeply caring and empathetic',
      'Highly creative',
      'Open-minded and flexible',
      'Dedicated and hardworking',
      'Strong sense of personal values',
    ],
    weaknesses: [
      'Overly idealistic',
      'Takes things personally',
      'Difficulty with practical matters',
      'Can be emotionally volatile',
    ],
    famousPeople: ['William Shakespeare', 'J.R.R. Tolkien', 'Princess Diana', 'Keanu Reeves'],
    color: 'from-pink-500 to-rose-500',
    emoji: '🌸',
  },
  ENFJ: {
    type: 'ENFJ',
    title: 'The Protagonist',
    description:
      'ENFJs are charismatic and inspiring leaders who light up any room. Natural born teachers and organizers, they see the potential in everyone around them and feel driven to make a difference.',
    traits: ['Charismatic', 'Empathetic', 'Natural leader', 'Reliable', 'Inspiring'],
    strengths: [
      'Excellent communicator',
      'Charismatic and warm',
      'Natural leader and organizer',
      'Highly empathetic',
      'Loyal and committed',
    ],
    weaknesses: [
      'Overly idealistic',
      'Too selfless at times',
      'Struggle with making tough decisions',
      'Highly sensitive to criticism',
    ],
    famousPeople: ['Barack Obama', 'Oprah Winfrey', 'Martin Luther King Jr.', 'Jennifer Lawrence'],
    color: 'from-amber-500 to-orange-500',
    emoji: '🌟',
  },
  ENFP: {
    type: 'ENFP',
    title: 'The Campaigner',
    description:
      'ENFPs are enthusiastic, creative, and sociable free spirits who can always find reason to smile. They are curious and energetic, delighting in connecting ideas and people.',
    traits: ['Enthusiastic', 'Creative', 'Sociable', 'Optimistic', 'Curious'],
    strengths: [
      'Highly curious and creative',
      'Excellent people skills',
      'Energetic and enthusiastic',
      'Can find common ground with anyone',
      'Deeply empathetic',
    ],
    weaknesses: [
      'Poor practical skills',
      'Can get stressed easily',
      'Highly emotional at times',
      'Overthinks',
    ],
    famousPeople: ['Robin Williams', 'Will Smith', 'Quentin Tarantino', 'Sandra Bullock'],
    color: 'from-yellow-400 to-green-500',
    emoji: '🎉',
  },
  ISTJ: {
    type: 'ISTJ',
    title: 'The Logistician',
    description:
      'ISTJs are responsible organizers who enjoy keeping everything in order. They are practical, fact-oriented, and deeply committed to fulfilling their duties and obligations reliably.',
    traits: ['Responsible', 'Organized', 'Reliable', 'Thorough', 'Loyal'],
    strengths: [
      'Extremely responsible and reliable',
      'Excellent organizational skills',
      'Calm and practical',
      'Strong commitment to duty',
      'Honest and direct',
    ],
    weaknesses: [
      'Stubborn and inflexible',
      'Resistant to change',
      'Judgmental',
      'Difficulty expressing feelings',
    ],
    famousPeople: ['George Washington', 'Queen Elizabeth II', 'Warren Buffett', 'Natalie Portman'],
    color: 'from-slate-600 to-gray-700',
    emoji: '📋',
  },
  ISFJ: {
    type: 'ISFJ',
    title: 'The Defender',
    description:
      'ISFJs are warm and caring protectors who are dedicated to fulfilling their commitments. They pay attention to others\' needs and remember details about those important to them.',
    traits: ['Supportive', 'Reliable', 'Patient', 'Observant', 'Hardworking'],
    strengths: [
      'Supportive and warm',
      'Reliable and patient',
      'Imaginative and observant',
      'Enthusiastic and energetic',
      'Excellent memory for details',
    ],
    weaknesses: [
      'Too selfless',
      'Takes criticism personally',
      'Reluctant to change',
      'Difficulty saying no',
    ],
    famousPeople: ['Mother Teresa', 'Kate Middleton', 'Queen Elizabeth II', 'Beyoncé'],
    color: 'from-green-500 to-teal-600',
    emoji: '🛡️',
  },
  ESTJ: {
    type: 'ESTJ',
    title: 'The Executive',
    description:
      'ESTJs are excellent organizers and administrators who represent tradition and order. They are natural leaders who create and enforce standards, managing people and resources to achieve goals.',
    traits: ['Organized', 'Loyal', 'Hardworking', 'Direct', 'Honest'],
    strengths: [
      'Dedicated and strong-willed',
      'Excellent at creating order',
      'Honest and direct',
      'Patient and reliable',
      'Good at enforcing standards',
    ],
    weaknesses: [
      'Inflexible and stubborn',
      'Uncomfortable with unconventional ideas',
      'Judgmental',
      'Too focused on social status',
    ],
    famousPeople: ['Sonia Sotomayor', 'Judge Judy', 'Frank Sinatra', 'James Monroe'],
    color: 'from-blue-700 to-blue-900',
    emoji: '🏢',
  },
  ESFJ: {
    type: 'ESFJ',
    title: 'The Consul',
    description:
      'ESFJs are attentive and people-focused individuals who enjoy creating order and harmony. They are popular and caring, always eager to help others and ensure everyone feels included.',
    traits: ['Caring', 'Social', 'Organized', 'Loyal', 'Supportive'],
    strengths: [
      'Strong practical skills',
      'Loyal and hardworking',
      'Excellent people skills',
      'Warm and caring',
      'Good at connecting with others',
    ],
    weaknesses: [
      'Too selfless',
      'Too needy for appreciation',
      'Inflexible in values',
      'Sensitive to criticism',
    ],
    famousPeople: ['Taylor Swift', 'Jennifer Lopez', 'Bill Clinton', 'Hugh Jackman'],
    color: 'from-rose-400 to-pink-600',
    emoji: '💝',
  },
  ISTP: {
    type: 'ISTP',
    title: 'The Virtuoso',
    description:
      'ISTPs are observant artisans with an understanding of mechanics and a love for hands-on work. They enjoy taking risks and finding out how things work through direct experience.',
    traits: ['Bold', 'Practical', 'Direct', 'Rational', 'Calm'],
    strengths: [
      'Optimistic and creative',
      'Practical and realistic',
      'Spontaneous and rational',
      'Excellent in a crisis',
      'Relaxed and calm',
    ],
    weaknesses: [
      'Stubborn',
      'Insensitive',
      'Private and reserved',
      'Gets bored easily',
    ],
    famousPeople: ['Clint Eastwood', 'Bruce Lee', 'Scarlett Johansson', 'Michael Jordan'],
    color: 'from-zinc-600 to-slate-700',
    emoji: '🔧',
  },
  ISFP: {
    type: 'ISFP',
    title: 'The Adventurer',
    description:
      'ISFPs are flexible, charming artists who live in the moment. They are sensitive and artistic, always exploring new ways to push boundaries and connect with the world around them.',
    traits: ['Flexible', 'Charming', 'Sensitive', 'Curious', 'Artistic'],
    strengths: [
      'Charming and sensitive to others',
      'Imaginative and artistic',
      'Passionate and enthusiastic',
      'Curious and easygoing',
      'Flexible and open-minded',
    ],
    weaknesses: [
      'Fiercely independent',
      'Difficult to predict',
      'Easily stressed',
      'Overly competitive',
    ],
    famousPeople: ['Frida Kahlo', 'Michael Jackson', 'Lana Del Rey', 'David Bowie'],
    color: 'from-fuchsia-500 to-purple-600',
    emoji: '🎨',
  },
  ESTP: {
    type: 'ESTP',
    title: 'The Entrepreneur',
    description:
      'ESTPs are bold and pragmatic risk-takers who thrive on solving tough problems. They are energetic, action-oriented, and love living on the edge, often inspiring others with their boldness.',
    traits: ['Bold', 'Rational', 'Direct', 'Perceptive', 'Energetic'],
    strengths: [
      'Bold and energetic',
      'Excellent people skills',
      'Rational and practical',
      'Original and creative',
      'Perceptive',
    ],
    weaknesses: [
      'Insensitive',
      'Impatient',
      'Risk-prone',
      'Defiant',
    ],
    famousPeople: ['Donald Trump', 'Madonna', 'Ernest Hemingway', 'Eddie Murphy'],
    color: 'from-red-500 to-rose-600',
    emoji: '🚀',
  },
  ESFP: {
    type: 'ESFP',
    title: 'The Entertainer',
    description:
      'ESFPs are spontaneous, energetic entertainers who love life and people. They are enthusiastic, fun-loving, and always ready to experience something new, bringing joy wherever they go.',
    traits: ['Bold', 'Original', 'Practical', 'Observant', 'Energetic'],
    strengths: [
      'Bold and original',
      'Excellent people skills',
      'Observant and practical',
      'Excellent showmanship',
      'Great sense of aesthetics',
    ],
    weaknesses: [
      'Sensitive',
      'Poor long-term planners',
      'Easily bored',
      'Unfocused',
    ],
    famousPeople: ['Marilyn Monroe', 'Elvis Presley', 'Jamie Oliver', 'Miley Cyrus'],
    color: 'from-yellow-400 to-amber-500',
    emoji: '🎭',
  },
};
