export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  preferences: string;
  totalVisits: number;
  totalSpent: number;
  lastVisit?: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  service: string;
  date: string;
  time: string;
  duration: number;
  price: number;
  status: 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  minStock: number;
  price: number;
  supplier?: string;
  lastRestocked?: string;
  createdAt: string;
}

export interface Sale {
  id: string;
  customerId?: string;
  customerName: string;
  items: SaleItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: string;
  date: string;
  createdAt: string;
}

export interface SaleItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  type: 'service' | 'product';
}

export interface User {
  id: string;
  email: string;
  salonName: string;
  subscriptionPlan: 'basic' | 'premium' | 'enterprise';
  createdAt: string;
}