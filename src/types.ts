
export type Role = 'user' | 'admin';

export interface Barber {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  imageUrl: string;
  available: boolean;
}

export interface Branch {
  id: string;
  name: string;
  location: string;
  description: string;
  imageUrl: string;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number; // in minutes
  category: 'adult' | 'child' | 'groom';
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  barberId: string;
  serviceId: string;
  date: string; // ISO string
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  totalPrice: number;
}
