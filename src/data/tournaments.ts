export interface Tournament {
  id: string;
  name: string;
  month: string;
  city: string;
  prizePool: string;
  status: 'Upcoming' | 'Live' | 'Completed';
  image: string;
}

export const tournaments: Tournament[] = [
  {
    id: 'kl-slam',
    name: 'KL Slam',
    month: 'April',
    city: 'Kuala Lumpur',
    prizePool: 'RM 10,000 + Platinum Jersey',
    status: 'Upcoming',
    image: 'https://picsum.photos/seed/klslam/800/400'
  },
  {
    id: 'penang-throwdown',
    name: 'Penang Throwdown',
    month: 'June',
    city: 'Penang',
    prizePool: 'RM 8,000 + Local Merch',
    status: 'Upcoming',
    image: 'https://picsum.photos/seed/penangthrowdown/800/400'
  },
  {
    id: 'johor-street-classic',
    name: 'Johor Street Classic',
    month: 'August',
    city: 'Johor',
    prizePool: 'RM 12,000 + Southern Trophy',
    status: 'Upcoming',
    image: 'https://picsum.photos/seed/johorclassic/800/400'
  },
  {
    id: 'borneo-battle',
    name: 'Borneo Battle',
    month: 'October',
    city: 'Sabah/Sarawak',
    prizePool: 'RM 15,000 + Island Gear',
    status: 'Upcoming',
    image: 'https://picsum.photos/seed/borneobattle/800/400'
  },
  {
    id: 'malaysia-championship',
    name: 'Malaysia Streetball Championship',
    month: 'December',
    city: 'National',
    prizePool: 'RM 50,000 + Ultimate Legend Status',
    status: 'Upcoming',
    image: 'https://picsum.photos/seed/malaysiachampionship/800/400'
  }
];
