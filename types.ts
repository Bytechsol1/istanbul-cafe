export enum MenuCategory {
  APPETIZERS = 'Appetizers (Mezes)',
  SOUPS_SALADS = 'Soups & Salads',
  KEBABS = 'Kebabs'
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  category: MenuCategory;
  imageSeed: number; // For consistent picsum images
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}