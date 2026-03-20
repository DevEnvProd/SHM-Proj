export interface Court {
  id: string;
  name: string;
  city: string;
  image: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  highScore: number;
  description: string;
}

export const courts: Court[] = [
  {
    id: 'bukit-jalil',
    name: 'Bukit Jalil Outdoor',
    city: 'Kuala Lumpur',
    image: 'https://picsum.photos/seed/bukitjalil/800/600',
    difficulty: 'Medium',
    highScore: 12500,
    description: 'Where KL streetball legends are made. High energy, urban vibes.'
  },
  {
    id: 'jalan-alor',
    name: 'Jalan Alor Street',
    city: 'Kuala Lumpur',
    image: 'https://picsum.photos/seed/jalanalor/800/600',
    difficulty: 'Hard',
    highScore: 15200,
    description: 'Tight space, neon lights, and the smell of street food.'
  },
  {
    id: 'esplanade',
    name: 'Esplanade Seaside',
    city: 'Penang',
    image: 'https://picsum.photos/seed/esplanade/800/600',
    difficulty: 'Hard',
    highScore: 10800,
    description: 'Wind factor makes shooting tricky. Beautiful sea breeze.'
  },
  {
    id: 'komtar-alley',
    name: 'Komtar Back Alley',
    city: 'Penang',
    image: 'https://picsum.photos/seed/komtar/800/600',
    difficulty: 'Medium',
    highScore: 11500,
    description: 'Gritty, urban, and authentic Penang streetball.'
  },
  {
    id: 'laman-mahkota',
    name: 'Laman Mahkota',
    city: 'Johor',
    image: 'https://picsum.photos/seed/johor/800/600',
    difficulty: 'Easy',
    highScore: 9500,
    description: 'Open court with a royal backdrop. Great for beginners.'
  },
  {
    id: 'tanjung-aru',
    name: 'Tanjung Aru Beach',
    city: 'Sabah',
    image: 'https://picsum.photos/seed/sabah/800/600',
    difficulty: 'Medium',
    highScore: 13000,
    description: 'Sunset hoops by the beach. Watch out for the sand!'
  },
  {
    id: 'kuching-waterfront',
    name: 'Kuching Waterfront',
    city: 'Sarawak',
    image: 'https://picsum.photos/seed/sarawak/800/600',
    difficulty: 'Medium',
    highScore: 11200,
    description: 'Riverside action with a view of the Astana.'
  }
];
