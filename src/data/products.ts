export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'p1',
    categoryId: 'stationery',
    name: 'Spiral Notebook Set',
    price: 180,
    quantity: 'Pack of 2',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'p2',
    categoryId: 'stationery',
    name: 'Colour Pencils',
    price: 120,
    quantity: '12 pencils',
    image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'p3',
    categoryId: 'stationery',
    name: 'Black Click Pen',
    price: 30,
    quantity: '1 pen',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'p4',
    categoryId: 'snacks',
    name: 'Salted Potato Crisps',
    price: 40,
    quantity: '90 g',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'p5',
    categoryId: 'snacks',
    name: 'Choco Chunk Cookies',
    price: 85,
    quantity: '150 g',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'p6',
    categoryId: 'snacks',
    name: 'Movie Night Popcorn',
    price: 60,
    quantity: '100 g',
    image: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'p7',
    categoryId: 'study-gear',
    name: 'Focus Wireless Headphones',
    price: 1499,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'p8',
    categoryId: 'study-gear',
    name: 'Wireless Mouse',
    price: 549,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'p9',
    categoryId: 'bottles',
    name: 'Matte Steel Bottle',
    price: 499,
    quantity: '500 ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'p10',
    categoryId: 'bottles',
    name: 'Wood Finish Flask',
    price: 650,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'p11',
    categoryId: 'room',
    name: 'Study Desk Lamp',
    price: 799,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'p12',
    categoryId: 'room',
    name: 'Soft Hostel Pillow',
    price: 350,
    quantity: '1 piece',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'p13',
    categoryId: 'room',
    name: 'Wall Clock',
    price: 420,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'p14',
    categoryId: 'bags',
    name: 'Everyday Laptop Backpack',
    price: 1299,
    quantity: '20 L',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
  {
    id: 'p15',
    categoryId: 'bags',
    name: 'Classic Leather Backpack',
    price: 1899,
    quantity: '15 L',
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&h=400&fit=crop&q=80&fm=jpg',
  },
];
