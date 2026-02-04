import { MenuCategory, MenuItem, Review } from './types';

export const BUSINESS_INFO = {
  name: "Istanbul Cafe",
  phone: "(907) 646-9168",
  address: "640 W 36th Ave, Anchorage, AK 99503",
  website: "http://istanbulcafe1057888.localsearch.com",
  cuisine: "Mediterranean",
  priceRange: "$$",
  neighborhoods: "Midtown, Springer"
};

export const MENU_ITEMS: MenuItem[] = [
  // Appetizers
  {
    id: '1',
    name: 'Tabouli',
    price: 5.00,
    category: MenuCategory.APPETIZERS,
    description: 'A refreshing parsley salad with fresh mint, bulgur wheat, diced tomatoes, and cucumber, all tossed in a zesty lemon and olive oil dressing.',
    imageSeed: 101
  },
  {
    id: '2',
    name: 'Humus',
    price: 5.00,
    category: MenuCategory.APPETIZERS,
    description: 'Our signature silky blend of chickpeas, premium tahini, fresh garlic, and lemon juice, finished with a drizzle of extra virgin olive oil and served with warm pita.',
    imageSeed: 102
  },
  {
    id: '3',
    name: 'Eggplant Puree (Babaganoush)',
    price: 6.50,
    category: MenuCategory.APPETIZERS,
    description: 'Fire-roasted eggplant mashed with tahini, garlic, and spices to create a rich, smoky, and creamy dip.',
    imageSeed: 103
  },
  // Soups & Salads
  {
    id: '4',
    name: 'Red Lentil Soup',
    price: 4.00,
    category: MenuCategory.SOUPS_SALADS,
    description: 'A comforting, velvety soup made with red lentils, onions, carrots, and a blend of traditional Turkish spices.',
    imageSeed: 201
  },
  {
    id: '4b',
    name: 'Chicken Vegetable Soup',
    price: 4.00,
    category: MenuCategory.SOUPS_SALADS,
    description: 'A wholesome broth brimming with tender chunks of chicken breast and fresh seasonal vegetables.',
    imageSeed: 204
  },
  {
    id: '5',
    name: 'Shepherd Salad',
    price: 8.00,
    category: MenuCategory.SOUPS_SALADS,
    description: 'A crisp and colorful mix of chopped tomatoes, cucumbers, green peppers, onions, and parsley, dressed in our house vinaigrette.',
    imageSeed: 202
  },
  {
    id: '6',
    name: 'Olive Salad',
    price: 8.00,
    category: MenuCategory.SOUPS_SALADS,
    description: 'A vibrant Mediterranean medley of green and black olives, marinated with herbs, spices, and olive oil.',
    imageSeed: 203
  },
  // Kebabs
  {
    id: '7',
    name: 'Doner (Gyro) Kebab',
    price: 14.00,
    category: MenuCategory.KEBABS,
    description: 'Succulent layers of marinated lamb and beef, slow-roasted on a vertical rotisserie and thinly sliced for maximum flavor.',
    imageSeed: 301
  },
  {
    id: '8',
    name: 'Chicken Kebab',
    price: 13.00,
    category: MenuCategory.KEBABS,
    description: 'Juicy cubes of marinated chicken breast, skewered and char-grilled to smoky perfection.',
    imageSeed: 302
  },
  {
    id: '9',
    name: 'Beyti Kebab',
    price: 14.00,
    category: MenuCategory.KEBABS,
    description: 'Spiced ground lamb grilled on a skewer, wrapped in soft lavash bread, sliced, and topped with a rich tomato sauce and yogurt.',
    imageSeed: 303
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Sarah J.',
    rating: 5,
    text: 'Absolutely authentic! The Doner Kebab took me right back to Istanbul. The meat was tender and seasoned perfectly. Highly recommended!',
    date: '2023-10-15'
  },
  {
    id: 'r2',
    author: 'Mike T.',
    rating: 4,
    text: 'Great spot for lunch. The Humus and Shepherd Salad were very fresh. Service was friendly, though a bit busy during the rush.',
    date: '2023-11-02'
  },
  {
    id: 'r3',
    author: 'Jessica L.',
    rating: 3,
    text: 'Decent Mediterranean food. The Chicken Kebab was good but the rice was a little dry. Nice atmosphere inside.',
    date: '2023-12-10'
  },
  {
    id: 'r4',
    author: 'David B.',
    rating: 2,
    text: 'Not the worst, but I expected more flavor based on the reviews. The lentil soup was lukewarm and the bread was stale.',
    date: '2024-01-05'
  },
  {
    id: 'r5',
    author: 'Alex R.',
    rating: 1,
    text: 'Disappointing experience. We waited over an hour for our food and the order was wrong. Needs better management.',
    date: '2024-01-20'
  }
];