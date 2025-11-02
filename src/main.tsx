import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import FavProvider from "./context/FavContectProvider.tsx";
import CartProvider from "./context/CartContextProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <FavProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </FavProvider>
  </BrowserRouter>
);
