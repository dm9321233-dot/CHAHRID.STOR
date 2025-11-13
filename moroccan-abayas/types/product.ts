export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  colors: string[];
  sizes: string[];
  image: string;
  images: string[];
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}
