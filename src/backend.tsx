import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import { clearAuthSession, setAuthSession } from "./context/authSession";
import api from "./api/axios";
import AccountProviders from "./context/AccountProviders";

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
    <BrowserRouter>
      <AccountProviders />
    </BrowserRouter>,
  );
}
document.documentElement.lang = "fa";
document.documentElement.dir = "rtl";
void bootstrap();
