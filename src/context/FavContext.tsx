import { createContext } from "react";
import type { FavoriteProduct } from "../types/product";
export interface FavoritesContextValue {
  fav: FavoriteProduct[];
  addToFav: (product: FavoriteProduct) => void;
  clearFav: () => void;
}
export const FavContext = createContext<FavoritesContextValue | null>(null);
