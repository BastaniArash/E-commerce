import { createContext, type Dispatch, type SetStateAction } from "react";
export interface CartItem { _id: string; name: string; price: number; image: string; orderedQuantity: number }
export interface CheckoutInfo { address: string; city: string; country: string; postcode: string; paymentMethod: string }
export interface CartContextValue {
  cart: CartItem[];
  checkoutInfo: CheckoutInfo | null;
  setCheckoutInfo: Dispatch<SetStateAction<CheckoutInfo | null>>;
  addToCart: (product: Omit<CartItem, "orderedQuantity">) => void;
  updateCart: (id: string, quantity: number) => void;
  removeFromCart: (id: string | number) => void;
  clearCart: () => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
}
export const CartContext = createContext<CartContextValue | null>(null);
