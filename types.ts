
export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  description: string;
  category: string;
  image: string;
  gallery: string[];
  rating: number;
  reviews: number;
  specs: {
    dimensions: string;
    material: string;
    features: string[];
  };
  colors: string[];
  sizes: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}
