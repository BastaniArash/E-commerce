export interface Category {
  _id: string;
  name: string;
  id?: string;
}

export interface Product {
  _id: string;
  name: string;
  image: string;
  price: number | string;
  brand: string;
  description: string;
  category?: string | Category;
  date: string;
  isFavorited?: boolean;
  rating?: number;
  quantity?: number;
  countInStock?: number;
  numReviews?: number;
  updatedAt?: string;
}

export type FavoriteProduct = Pick<Product, "_id" | "name" | "image" | "price"> & Partial<Pick<Product, "brand" | "description" | "category">>;

export interface ProductPageResponse {
  products: Product[];
  total: number;
}

export interface ProductReview { _id: string; name: string; updatedAt: string; comment: string; rating: number }
