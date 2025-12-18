
export enum Category {
  MEN = 'Men',
  WOMEN = 'Women',
  ACCESSORIES = 'Accessories',
  FOOTWEAR = 'Footwear',
  VINTAGE = 'Vintage'
}

export interface SellerInfo {
  name: string;
  phone: string;
  email: string;
  location: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: Category;
  imageUrl: string;
  condition: 'New' | 'Like New' | 'Good' | 'Fair';
  size: string;
  seller: SellerInfo;
  createdAt: string;
}

export type View = 'home' | 'marketplace' | 'sell' | 'product-detail';
