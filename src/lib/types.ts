export type Review = {
  id: string;
  author: string;
  rating: number;
  title: string;
  text: string;
  date: string;
};

export type Model = {
  name: string;
  priceModifier: number;
};

export type Series = {
  name: string;
  models: Model[];
};

export type Brand = {
  name: string;
  series: Series[];
};

export type ProductVariant = {
  type: 'MagSafe' | 'Non-MagSafe';
  brands: Brand[];
};

export type Product = {
  id: string;
  name: string;
  description: string;
  images: string[];
  basePrice: number;
  tags?: string[];
  reviews?: Review[];
  details?: string;
  variants?: ProductVariant[];
};

export type CartItem = {
  id: string;
  productId: string;
  name: string;
  image: string;
  variant: 'MagSafe' | 'Non-MagSafe';
  model: string;
  price: number;
  quantity: number;
};

export type Order = {
  id: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zip: string;
  };
  items: CartItem[];
  total: number;
  upiDiscount: number;
  finalTotal: number;
  status: 'Pending' | 'Packed' | 'Shipped' | 'Delivered';
  orderDate: string;
  trackingLink?: string;
};
