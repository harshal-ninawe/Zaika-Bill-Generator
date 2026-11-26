// Initial menu categories and dishes preserved identically from the original app.
// Images are served statically from the public/ directory.

export const INITIAL_CATEGORIES = [
  'Starters',
  'FastFood',
  'Indian',
  'Beverages',
  'Desserts',
  'Sweets',
];

export const INITIAL_DISHES = {
  Starters: [
    {
      name: 'Crispy Corn',
      price: 40,
      imageUrl: '/crispycorn.jpeg',
    },
    {
      name: 'Paneer Tikka',
      price: 60,
      imageUrl: '/paneer tikka.jpeg',
    },
  ],
  FastFood: [
    {
      name: 'Pizza',
      price: 100,
      imageUrl: '/pizza.jpeg',
    },
    {
      name: 'French Fries',
      price: 50,
      imageUrl: '/french.jpeg',
    },
  ],
  Indian: [
    {
      name: 'Dosa',
      price: 80,
      imageUrl: '/dosa.jpeg',
    },
    {
      name: 'Samosa',
      price: 30,
      imageUrl: '/samosa.jpeg',
    },
  ],
  Beverages: [
    {
      name: 'Iced Tea',
      price: 30,
      imageUrl: '/iced.jpeg',
    },
    {
      name: 'Cold Coffee',
      price: 30,
      imageUrl: '/cold.jpeg',
    },
  ],
  Desserts: [
    {
      name: 'Brownie',
      price: 50,
      imageUrl: '/brown.jpeg',
    },
    {
      name: 'Gulab Jamun',
      price: 15,
      imageUrl: '/gulab-jamun.jpg',
    },
  ],
  Sweets: [
    {
      name: 'Rasmalai',
      price: 15,
      imageUrl: '/rasmalai.jpeg',
    },
    {
      name: 'Jalebi',
      price: 10,
      imageUrl: '/jalebi.jpeg',
    },
  ],
};
