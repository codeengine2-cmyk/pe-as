export interface Product {
  id: string;
  name: string;
  brand: string;
  price: string;
  originalPrice?: string;
  image: string;
  hoverImage?: string;
  images?: string[];
  tag?: 'NOVO' | 'MAIS VENDIDO' | 'PROMOÇÃO';
  category: string;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}
