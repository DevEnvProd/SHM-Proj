export interface ShopItem {
  id: string;
  name: string;
  category: 'Shoes' | 'Jersey' | 'Headband' | 'Special';
  price: number;
  image: string;
  brand?: string;
  description: string;
}

export const shopItems: ShopItem[] = [
  {
    id: 'platinum-jersey',
    name: 'Platinum Casino Limited Edition Jersey',
    category: 'Jersey',
    price: 5000,
    image: 'https://picsum.photos/seed/platinumjersey/400/400',
    brand: 'Platinum Casino',
    description: 'Exclusive collaboration with the Southern high rollers.'
  },
  {
    id: 'kl-street-kicks',
    name: 'KL Street Kicks',
    category: 'Shoes',
    price: 1500,
    image: 'https://picsum.photos/seed/klkicks/400/400',
    brand: 'MY-Urban',
    description: 'Lightweight, durable, and perfect for the asphalt.'
  },
  {
    id: 'penang-heritage-headband',
    name: 'Penang Heritage Headband',
    category: 'Headband',
    price: 300,
    image: 'https://picsum.photos/seed/penanghead/400/400',
    brand: 'Island Gear',
    description: 'Keep the sweat out and the style in.'
  },
  {
    id: 'sabah-sunset-jersey',
    name: 'Sabah Sunset Jersey',
    category: 'Jersey',
    price: 1200,
    image: 'https://picsum.photos/seed/sabahjersey/400/400',
    brand: 'Borneo Sports',
    description: 'The colors of the Kota Kinabalu sunset.'
  },
  {
    id: 'sarawak-warrior-shoes',
    name: 'Sarawak Warrior Shoes',
    category: 'Shoes',
    price: 2200,
    image: 'https://picsum.photos/seed/sarawakkicks/400/400',
    brand: 'Cat City',
    description: 'Unleash your inner warrior on the court.'
  },
  {
    id: 'roti-canai-powerup',
    name: 'Roti Canai Power-up',
    category: 'Special',
    price: 500,
    image: 'https://picsum.photos/seed/roticanai/400/400',
    brand: 'Street Food MY',
    description: 'Temporary 2x points boost for 30 seconds.'
  }
];
