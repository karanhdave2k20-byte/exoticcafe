export interface MenuItem {
  id?: string;
  _id?: string;
  name: string;
  category: string;
  price: number;
  isVeg: boolean;
  image: string;
  desc?: string;
  isAvailable?: boolean;
  popular?: boolean;
  rating?: number;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  selectedBy?: string;
  notes?: string;
}

export interface Guest {
  id: string;
  name: string;
  avatar?: string;
  isHost?: boolean;
}

export interface TrendingSong {
  id: string;
  title: string;
  artist: string;
  movieOrAlbum: string;
  category: 'Bollywood' | 'Indie Pop' | 'Global Hit';
  tag: string;
  year: string;
  icon: string;
  vibe: string;
}

export interface RadioStation {
  id: string;
  title: string;
  genre: string;
  cover: string;
  streamUrl: string;
  desc: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp?: string;
}

export interface CricketMatch {
  id: string;
  series: string;
  format: string;
  team1: { name: string; score?: string; overs?: string; fullScore?: string };
  team2: { name: string; score?: string; overs?: string; fullScore?: string };
  status: string;
  venue?: string;
}

export type OrderStageKey = 'placed' | 'accepted' | 'preparing' | 'ready' | 'served' | 'completed';

export interface OrderItemRecord {
  itemId: string;
  name: string;
  price: number;
  qty: number;
  isVeg: boolean;
  selectedBy?: string;
}

export interface CafeOrder {
  id: string;
  tableId: number;
  customer: string;
  items: OrderItemRecord[];
  subtotal: number;
  tax: number;
  total: number;
  stage: OrderStageKey;
  createdAt: string;
  isPaid?: boolean;
  paymentMethod?: string;
}

export interface UserProfile {
  name: string;
  contact?: string;
  avatar: string;
  loyaltyPoints: number;
  coffeeStamps: number; // 0 to 5
  pureVegOnly: boolean;
  spicePreference: 'Mild' | 'Medium' | 'Extra Spicy';
  favorites: string[];
}
