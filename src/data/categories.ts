export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'snacks',
    name: 'Late-Night Snacks',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'bottles',
    name: 'Bottles',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'room',
    name: 'Room Essentials',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'bags',
    name: 'Backpacks',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
];
