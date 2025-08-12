export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  images?: string[];
  stock?: number;
  rating?: number;
  reviews?: number;
  features?: string[];
  specifications?: Record<string, string>;
  tags?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CartItem extends Product {
  quantity: number;
}
