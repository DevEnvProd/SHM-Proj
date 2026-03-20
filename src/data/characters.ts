export interface Character {
  id: string;
  name: string;
  title: string;
  origin: string;
  image: string;
  stats: {
    shooting: number;
    speed: number;
    dribbling: number;
    power: number;
  };
  specialMove: string;
  description: string;
}

export const characters: Character[] = [
  {
    id: 'ah-boy',
    name: 'Ah Boy',
    title: 'KL Streetball Legend',
    origin: 'Kuala Lumpur',
    image: 'https://picsum.photos/seed/ahboy/400/600',
    stats: { shooting: 85, speed: 75, dribbling: 80, power: 70 },
    specialMove: 'Nasi Lemak Dunk',
    description: 'The fastest hands in Bukit Jalil. He grew up on the courts of KL.'
  },
  {
    id: 'uncle-lim',
    name: 'Uncle Lim',
    title: 'Penang Old School',
    origin: 'Penang',
    image: 'https://picsum.photos/seed/unclelim/400/600',
    stats: { shooting: 95, speed: 40, dribbling: 60, power: 85 },
    specialMove: 'Char Kway Teow Fadeaway',
    description: 'He might be slow, but he never misses a shot. Respect your elders.'
  },
  {
    id: 'maya',
    name: 'Maya',
    title: 'Sabah Sharp Shooter',
    origin: 'Sabah',
    image: 'https://picsum.photos/seed/maya/400/600',
    stats: { shooting: 90, speed: 85, dribbling: 70, power: 60 },
    specialMove: 'Tanjung Aru Breeze',
    description: 'A long-range specialist from the shores of Kota Kinabalu.'
  },
  {
    id: 'raj',
    name: 'Raj',
    title: 'Johor Dribble Master',
    origin: 'Johor',
    image: 'https://picsum.photos/seed/raj/400/600',
    stats: { shooting: 70, speed: 90, dribbling: 95, power: 65 },
    specialMove: 'Southern Cross Crossover',
    description: 'His handles are so slick, opponents often end up on the floor.'
  },
  {
    id: 'jali',
    name: 'Jali',
    title: 'Sarawak 3-Point Specialist',
    origin: 'Sarawak',
    image: 'https://picsum.photos/seed/jali/400/600',
    stats: { shooting: 88, speed: 80, dribbling: 75, power: 70 },
    specialMove: 'Cat City Splash',
    description: 'From the Kuching waterfront to the national stage.'
  },
  {
    id: 'the-ghost',
    name: 'The Ghost',
    title: 'Mystery Player',
    origin: 'Unknown',
    image: 'https://picsum.photos/seed/ghost/400/600',
    stats: { shooting: 99, speed: 99, dribbling: 99, power: 99 },
    specialMove: 'Shadow Step',
    description: 'Nobody knows where he came from, but everyone knows his game.'
  }
];
