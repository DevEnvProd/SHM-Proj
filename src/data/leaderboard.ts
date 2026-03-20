export interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  city: string;
  character: string;
}

export const leaderboards: Record<string, LeaderboardEntry[]> = {
  'National': [
    { rank: 1, name: 'KL_King_99', score: 25400, city: 'Kuala Lumpur', character: 'Ah Boy' },
    { rank: 2, name: 'Penang_Power', score: 24200, city: 'Penang', character: 'Uncle Lim' },
    { rank: 3, name: 'Sabah_Star', score: 23100, city: 'Sabah', character: 'Maya' },
    { rank: 4, name: 'Johor_Jumper', score: 22500, city: 'Johor', character: 'Raj' },
    { rank: 5, name: 'Sarawak_Slam', score: 21800, city: 'Sarawak', character: 'Jali' }
  ],
  'Kuala Lumpur': [
    { rank: 1, name: 'KL_King_99', score: 25400, city: 'Kuala Lumpur', character: 'Ah Boy' },
    { rank: 2, name: 'Bukit_Jalil_Boi', score: 21000, city: 'Kuala Lumpur', character: 'Ah Boy' },
    { rank: 3, name: 'Alor_Ace', score: 19500, city: 'Kuala Lumpur', character: 'Ah Boy' }
  ],
  'Penang': [
    { rank: 1, name: 'Penang_Power', score: 24200, city: 'Penang', character: 'Uncle Lim' },
    { rank: 2, name: 'Laksa_Lover', score: 20500, city: 'Penang', character: 'Uncle Lim' },
    { rank: 3, name: 'Gurney_Great', score: 18200, city: 'Penang', character: 'Uncle Lim' }
  ]
};
