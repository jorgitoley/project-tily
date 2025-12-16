export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export enum LinkType {
  SHORTENER = 'SHORTENER',
  WHATSAPP = 'WHATSAPP'
}

export interface Link {
  id: string;
  userId: string;
  originalUrl: string; // The destination
  alias: string; // The short code
  type: LinkType;
  createdAt: number;
  clicks: number;
  description?: string; // AI Generated or User defined
  whatsappNumber?: string;
  whatsappMessage?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  isPro: boolean;
  createdAt: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

// Responses from services
export interface ServiceResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}