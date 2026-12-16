import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import FavProvider from "./context/FavContectProvider.tsx";
import { useAccountKey, clearAuthSession, setAuthSession } from "./context/authSession";
import api from "./api/axios";
import CartProvider from "./context/CartContextProvider.tsx";

function AccountProviders() {
  const account = useAccountKey();
  return <FavProvider key={account}><CartProvider><App /></CartProvider></FavProvider>;
}

async function bootstrap() {
  if (localStorage.getItem("id")) {
    try {
      const { data } = await api.get("/users/profile", { timeout: 10000 });
      const id = data?._id ?? data?.id;
      if (typeof id !== "string" || !id || id !== localStorage.getItem("id")) {
        clearAuthSession();
      } else {
        setAuthSession(id, data.isAdmin === true || data.isAdmin === "true");
      }
    } catch {
      clearAuthSession();
    }
  } else {
    clearAuthSession();
  }
  createRoot(document.getElementById("root")!).render(
    <BrowserRouter><AccountProviders /></BrowserRouter>
  );
}
void bootstrap();
