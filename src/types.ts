export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'beverages' | 'pizzas-pastas' | 'burgers-momos' | 'appetizers' | 'desserts';
  rating: number;
  reviewsCount: number;
  image: string;
  isVeg: boolean;
  isNonVeg: boolean;
  isSpicy?: boolean;
  isPopular?: boolean;
  customizationOptions?: {
    sizes?: { name: string; priceAdjustment: number }[];
    addons?: { name: string; price: number }[];
  };
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
  tag?: string;
}

export interface TableConfig {
  id: string;
  name: string;
  capacity: number;
  type: 'indoor-booth' | 'window-seat' | 'outdoor-deck' | 'private-cabin';
  isVip?: boolean;
  x: number; // Percentages for visual layout map
  y: number;
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  timeSlot: string;
  guestsCount: number;
  seatingArea: 'cozy-lounge' | 'sunlit-balcony' | 'private-cabin' | 'chefs-table';
  tableId: string;
  tableName: string;
  notes?: string;
  createdAt: string;
  status: 'confirmed' | 'cancelled';
}

export interface CartItem {
  id: string; // Unique id for cart instance (combines item ID and customizations)
  menuItem: MenuItem;
  quantity: number;
  selectedSize?: string;
  selectedAddons: { name: string; price: number }[];
  specialInstructions?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  date: string;
  status: 'pending' | 'received' | 'preparing' | 'ready' | 'completed';
  subtotal: number;
  gst: number;
  total: number;
  customerDetails: {
    name: string;
    phone: string;
    notes?: string;
  };
  prepTimeRemaining: number; // in minutes
}
