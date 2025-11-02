import { useState, useEffect, type ReactNode } from "react";
import { CartContext } from "./cartContext";
import toast from "react-hot-toast";

interface CartProviderProps {
  children: ReactNode;
}

type CartItem = {
  _id: string;
  name: string;
  price: number;
  image: string;
  orderedQuantity: number;
};

const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("cartContext");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Error loading cart from localStorage:", error);
      return [];
    }
  });

  const [checkoutInfo, setCheckoutInfo] = useState(null);

  const addToCart = (product) => {
    const exists = cart.find((item) => item._id === product._id);
    if (exists) {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item._id === product._id
            ? { ...item, orderedQuantity: item.orderedQuantity + 1 }
            : item
        )
      );
      toast.success("به سبد خرید اضافه شد");
    } else {
      setCart((prevCart) => [...prevCart, { ...product, orderedQuantity: 1 }]);
    }
  };

  const updateCart = (id: string, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item._id === id ? { ...item, orderedQuantity: quantity } : item
      )
    );
  };

  const increaseQuantity = (id: string) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item._id === id
          ? { ...item, orderedQuantity: item.orderedQuantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id: string) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item._id === id && item.orderedQuantity > 1
          ? { ...item, orderedQuantity: item.orderedQuantity - 1 }
          : item
      )
    );
  };

  const removeFromCart = (id: string | number) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  const clearCart = () => setCart([]);

  useEffect(() => {
    localStorage.setItem("cartContext", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem("checkout", JSON.stringify(checkoutInfo));
  }, [checkoutInfo]);
  return (
    <CartContext.Provider
      value={{
        cart,
        checkoutInfo,
        setCheckoutInfo,
        addToCart,
        updateCart,
        removeFromCart,
        clearCart,
        increaseQuantity,
        decreaseQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
