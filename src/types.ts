import { LucideIcon } from "lucide-react";

export interface Hotel {
  id: string;
  name: string;
  stars: number;
  address: string;
  description: string;
  price: number;
  images: string[];
  amenities: string[];
}

export interface SupportMessage {
  id: string;
  userId?: string;
  name: string;
  email: string;
  message: string;
  status: 'PENDENTE' | 'RESPONDIDO';
  createdAt: string;
}

export interface Booking {
  id: string;
  hotelId: string;
  hotelName: string;
  guestName: string;
  guestEmail: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: string;
  createdAt: string;
}
