export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  category: 'viande' | 'accompagnement' | 'sauce';
  image: string;
  popular?: boolean;
  outOfStock?: boolean;
}

export interface Pack {
  id: string;
  name: string;
  subtitle: string;
  tag: string;
  tagColor: 'red' | 'orange' | 'green' | 'yellow';
  items: string[];
  originalPrice?: number;
  price: number;
  discount?: number;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface DeliveryZone {
  id: string;
  name: string;
  price: number;
}

export interface EventFormData {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  date: string;
  location: string;
  guestCount: string;
  meats: string;
  message: string;
}

export interface PreorderFormData {
  name: string;
  phone: string;
  product: string;
  quantity: number;
  date: string;
  time: string;
  message: string;
}

export interface Testimonial {
  id: string;
  author: string;
  rating: number;
  text: string;
}
