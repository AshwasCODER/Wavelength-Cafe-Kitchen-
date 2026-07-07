import { MenuItem, Review, TableConfig } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // BEVERAGES
  {
    id: 'b1',
    name: 'Hazelnut Frappe',
    description: 'Rich, creamy double espresso blended with ice, premium whole milk, and organic hazelnut syrup, topped with fresh whipped cream and chocolate dust.',
    price: 180,
    category: 'beverages',
    rating: 4.8,
    reviewsCount: 324,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80',
    isVeg: true,
    isNonVeg: false,
    isPopular: true,
    customizationOptions: {
      sizes: [
        { name: 'Regular (300ml)', priceAdjustment: 0 },
        { name: 'Grande (450ml)', priceAdjustment: 40 }
      ],
      addons: [
        { name: 'Extra Espresso Shot', price: 30 },
        { name: 'Whipped Cream', price: 20 },
        { name: 'Caramel Drizzle', price: 15 }
      ]
    }
  },
  {
    id: 'b2',
    name: 'Signature Pour-Over Coffee',
    description: 'Premium single-origin beans sourced from the hills of Northeast India, hand-brewed using the V60 method to extract subtle, clean, floral notes.',
    price: 140,
    category: 'beverages',
    rating: 4.9,
    reviewsCount: 188,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    isVeg: true,
    isNonVeg: false,
    customizationOptions: {
      sizes: [
        { name: 'Standard Cup', priceAdjustment: 0 }
      ],
      addons: [
        { name: 'Add Sweetener', price: 0 }
      ]
    }
  },
  {
    id: 'b3',
    name: 'Vietnamese Iced Coffee',
    description: 'Traditional slow-drip dark roast coffee over a thick, rich layer of sweet condensed milk and crushed ice. Intense and rewarding.',
    price: 160,
    category: 'beverages',
    rating: 4.7,
    reviewsCount: 112,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
    isVeg: true,
    isNonVeg: false,
    isPopular: true
  },
  {
    id: 'b4',
    name: 'Virgin Mint Mojito',
    description: 'Crushed organic fresh mint leaves, lime wedges, and simple cane syrup muddled together, topped with sparkling water and crushed ice.',
    price: 130,
    category: 'beverages',
    rating: 4.6,
    reviewsCount: 94,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
    isVeg: true,
    isNonVeg: false
  },

  // PIZZAS & PASTAS
  {
    id: 'p1',
    name: 'White Sauce Alfredo Pasta',
    description: 'Imported Penne pasta tossed in our signature garlic-parmesan butter cream sauce, loaded with fresh broccoli, colored bell peppers, and mushrooms.',
    price: 260,
    category: 'pizzas-pastas',
    rating: 4.8,
    reviewsCount: 412,
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80',
    isVeg: true,
    isNonVeg: false,
    isPopular: true,
    customizationOptions: {
      sizes: [
        { name: 'Standard Portion', priceAdjustment: 0 },
        { name: 'Family Platter', priceAdjustment: 180 }
      ],
      addons: [
        { name: 'Add Grilled Chicken', price: 60 },
        { name: 'Extra Cheese', price: 40 },
        { name: 'Add Mushrooms', price: 30 }
      ]
    }
  },
  {
    id: 'p2',
    name: 'Chicken Tikka Pizza (10")',
    description: 'Freshly rolled hand-stretched sourdough crust, zesty marinara sauce, tandoori-spiced chicken chunks, red onions, capsicum, coriander, and fresh mozzarella cheese.',
    price: 340,
    category: 'pizzas-pastas',
    rating: 4.7,
    reviewsCount: 298,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    isVeg: false,
    isNonVeg: true,
    isSpicy: true,
    isPopular: true,
    customizationOptions: {
      sizes: [
        { name: 'Medium 10"', priceAdjustment: 0 },
        { name: 'Large 12"', priceAdjustment: 120 }
      ],
      addons: [
        { name: 'Extra Cheese Overload', price: 50 },
        { name: 'Add Jalapenos', price: 20 },
        { name: 'Stuffed Crust', price: 80 }
      ]
    }
  },
  {
    id: 'p3',
    name: 'Farmhouse Veggie Pizza (10")',
    description: 'Stone-baked thin crust pizza loaded with a colorful mix of garden bell peppers, sweet corn kernels, tender sliced mushrooms, black olives, and fresh basil leaves.',
    price: 290,
    category: 'pizzas-pastas',
    rating: 4.6,
    reviewsCount: 215,
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600&q=80',
    isVeg: true,
    isNonVeg: false
  },

  // BURGERS & MOMOS
  {
    id: 'm1',
    name: 'Gourmet Crispy Chicken Burger',
    description: 'Double juicy chicken breast patties fried in cornflake crust, served on a toasted artisanal brioche bun with sliced cheddar, house-pickled cucumbers, and a special spicy dynamic sauce.',
    price: 210,
    category: 'burgers-momos',
    rating: 4.8,
    reviewsCount: 560,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    isVeg: false,
    isNonVeg: true,
    isPopular: true,
    customizationOptions: {
      sizes: [
        { name: 'Standard Single Patty', priceAdjustment: 0 },
        { name: 'Double Patty Tower', priceAdjustment: 70 }
      ],
      addons: [
        { name: 'Extra Slice of Cheese', price: 15 },
        { name: 'Crispy Fried Egg', price: 20 },
        { name: 'Add Sautéed Onions', price: 10 }
      ]
    }
  },
  {
    id: 'm2',
    name: 'Pan-Fried Chicken Momos (6 Pcs)',
    description: 'Delicate handmade thin dough wrappers packed with juicy scallion-ginger chicken mince, shallow fried to golden perfection on one side for an amazing crispy crunch, served with high-heat Sichuan chutney.',
    price: 150,
    category: 'burgers-momos',
    rating: 4.7,
    reviewsCount: 388,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    isVeg: false,
    isNonVeg: true,
    isSpicy: true,
    isPopular: true
  },
  {
    id: 'm3',
    name: 'Steamed Himalayan Veg Momos (6 Pcs)',
    description: 'Finely minced carrots, cabbage, local greens, paneer, and spring onion seasoned with black pepper, wrapped in thin dough, steamed, served with rich garlic sesame sauce.',
    price: 120,
    category: 'burgers-momos',
    rating: 4.5,
    reviewsCount: 165,
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80',
    isVeg: true,
    isNonVeg: false
  },

  // APPETIZERS
  {
    id: 'a1',
    name: 'Cheesy Garlic Bread Baguette',
    description: 'Crisp, oven-toasted French baguette slices rubbed with roasted garlic butter, parsley, loaded with a thick, satisfying layer of melted mozzarella cheese.',
    price: 130,
    category: 'appetizers',
    rating: 4.6,
    reviewsCount: 202,
    image: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=600&q=80',
    isVeg: true,
    isNonVeg: false,
    isPopular: true
  },
  {
    id: 'a2',
    name: 'Crispy Chili Baby Corn',
    description: 'Tender sweet baby corn spears battered in secret spices, deep-fried, and tossed with bell peppers, green chilies, and spring onions in our homemade spicy soy glaze.',
    price: 190,
    category: 'appetizers',
    rating: 4.5,
    reviewsCount: 147,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    isVeg: true,
    isNonVeg: false,
    isSpicy: true
  },
  {
    id: 'a3',
    name: 'Drums of Heaven (5 Pcs)',
    description: 'Juicy, seasoned chicken lollipops coated in thin crispy batter, fried, and glazed in a beautiful sweet, sour, and fiery Schezwan glaze with toasted sesame.',
    price: 240,
    category: 'appetizers',
    rating: 4.7,
    reviewsCount: 220,
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80',
    isVeg: false,
    isNonVeg: true,
    isSpicy: true
  },

  // DESSERTS
  {
    id: 'd1',
    name: 'Sizzling Chocolate Brownie',
    description: 'Decadent, rich dark chocolate fudge brownie baked with walnut chunks, served on a burning hot cast-iron skillet, topped with a scoop of gourmet vanilla bean ice cream and smothered in boiling hot liquid fudge right at your table.',
    price: 190,
    category: 'desserts',
    rating: 4.9,
    reviewsCount: 480,
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=600&q=80',
    isVeg: true,
    isNonVeg: false,
    isPopular: true
  },
  {
    id: 'd2',
    name: 'Classic Belgian Nutella Waffles',
    description: 'Light, crispy-edged warm Belgian waffles, freshly baked, loaded with a thick layer of Nutella, sprinkled with almond flakes, and dusted with powdered sugar, served with fresh whipped cream.',
    price: 170,
    category: 'desserts',
    rating: 4.8,
    reviewsCount: 154,
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=600&q=80',
    isVeg: true,
    isNonVeg: false
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Swapnil Pandey',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '2026-06-25',
    text: 'Wavelength Cafe has become my absolute favorite spot in Six Mile! The Hazelnut Frappe is incredibly rich and definitely the best in Guwahati. I always pair it with their Pan-Fried Chicken Momos which are beautifully crisp. The indoor aesthetic is highly cozy with warm lights and friendly staff. Highly recommend!',
    tag: 'Loved Hazelnut Frappe'
  },
  {
    id: 'r2',
    author: 'Priya Bezbarua',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '2026-06-18',
    text: 'The White Sauce Alfredo Pasta is pure perfection—so creamy and full of veggies! The space has beautiful light during the day, perfect for remote working or casual dates. The staff even adjusted my coffee to be less sweet just like I requested. Beautiful hospitality and brilliant vibe!',
    tag: 'Amazing Pasta'
  },
  {
    id: 'r3',
    author: 'Arnab Das',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    rating: 4,
    date: '2026-05-30',
    text: 'Great food, especially the Crispy Chicken Burger! The portion size is generous and everything feels incredibly fresh. Booking a table is definitely recommended on weekends as it gets packed. The sizzling brownie was the highlight of our family dinner.',
    tag: 'Great Burgers'
  },
  {
    id: 'r4',
    author: 'Rimjim Sharma',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '2026-05-14',
    text: 'Wavelength Cafe has a great vibe and amazing music selections. It really matches the premium name. I connected my laptop and worked for 3 hours while drinking their Northeast Single Origin Pour-Over coffee which is absolutely fantastic. Truly a top-tier cafe in Guwahati.',
    tag: 'Exceptional Ambiance'
  }
];

export const TIME_SLOTS = [
  '11:30 AM',
  '12:30 PM',
  '01:30 PM',
  '02:30 PM',
  '03:30 PM',
  '04:30 PM',
  '05:30 PM',
  '06:30 PM',
  '07:30 PM',
  '08:30 PM',
  '09:30 PM',
  '10:00 PM'
];

export const TABLES: TableConfig[] = [
  // Cozy Lounge Area
  { id: 't1', name: 'Booth 1 (Cosy Lounge)', capacity: 4, type: 'indoor-booth', x: 20, y: 30 },
  { id: 't2', name: 'Booth 2 (Cosy Lounge)', capacity: 4, type: 'indoor-booth', x: 40, y: 30 },
  { id: 't3', name: 'Couples Cozy (Lounge)', capacity: 2, type: 'indoor-booth', x: 60, y: 25 },
  
  // Sun-lit Balcony
  { id: 't4', name: 'Balcony Corner', capacity: 2, type: 'window-seat', x: 15, y: 70 },
  { id: 't5', name: 'Balcony View Deck', capacity: 4, type: 'window-seat', x: 35, y: 70 },
  { id: 't6', name: 'Window High Top', capacity: 2, type: 'window-seat', x: 55, y: 70 },
  
  // Outdoor Deck
  { id: 't7', name: 'Outdoor Garden 1', capacity: 4, type: 'outdoor-deck', x: 80, y: 40 },
  { id: 't8', name: 'Outdoor Garden 2', capacity: 6, type: 'outdoor-deck', x: 80, y: 65 },
  
  // Private Cabin (VIP)
  { id: 't9', name: 'VIP Waves Cabin', capacity: 6, type: 'private-cabin', isVip: true, x: 25, y: 12 },
  { id: 't10', name: 'Imperial Dining Cabin', capacity: 8, type: 'private-cabin', isVip: true, x: 75, y: 12 }
];
