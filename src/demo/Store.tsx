import { lazy, Suspense, useEffect, useState } from "react";

import {
  Link,
  Routes,
  Route,
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";
import { FiHeart, FiShoppingBag, FiUser, FiLayers } from "react-icons/fi";
import { api, reset, message, snapshot, type Data, type Run } from "./client";
import { key, type Account, type Item } from "./model";
import { Catalog, Detail } from "./Catalog";
import { Identity, Orders } from "./Account";
import "./store.css";
import { BagPage, type Bag } from "./BagPage";
const Admin = lazy(() => import("./Admin"));
function read<T>(name: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(name) ?? "null") ?? fallback;
  } catch {
    return fallback;
  }
}
export default function Store() {
  const [data, setData] = useState<Data>();
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [bag, setBag] = useState<Bag>(() => read("relay.bag", {}));
  const [saved, setSaved] = useState<string[]>(() => read("relay.saved", []));
  const { pathname } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    snapshot()
      .then(setData)
      .catch((e) => setError(message(e)));
    function sync(e: StorageEvent) {
      if (
        [key, "relay.account", "relay.bag", "relay.saved", null].includes(e.key)
      )
        location.reload();
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector("main")?.focus();
    setNotice("");
    setError("");
  }, [pathname]);
  useEffect(() => {
    if (notice) {
      const timer = setTimeout(() => setNotice(""), 2400);
      return () => clearTimeout(timer);
    }
  }, [notice]);
  const run: Run = async (work, to) => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await work();
      const refreshed = await snapshot();
      if (data?.account && !refreshed.account) {
        setBag({});
        setSaved([]);
      }
      setData(refreshed);
      if (to) navigate(to);
      setNotice("Changes saved");
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
    }
  };
  function update(next: Bag) {
    localStorage.setItem("relay.bag", JSON.stringify(next));
    setBag(next);
  }
  function add(p: Item) {
    const qty = (bag[p._id] ?? 0) + 1;
    if (qty > p.quantity) {
      setNotice("Stock limit reached");
      return;
    }
    update({ ...bag, [p._id]: qty });
    setNotice(p.name + " added to bag");
  }
  function toggle(id: string) {
    const next = saved.includes(id)
      ? saved.filter((x) => x !== id)
      : [...saved, id];
    localStorage.setItem("relay.saved", JSON.stringify(next));
    setSaved(next);
  }
  if (!data)
    return error ? (
      <div role="alert">
        {error}
        <button onClick={reset}>Reset demo</button>
      </div>
    ) : (
      <p role="status">Loading store…</p>
    );
  const { products, account, orders } = data;
  const lines = products.filter((p) => bag[p._id] > 0);
  const product = products.find((p) => p._id === pathname.split("/")[2]);
  const catalog = { saved, toggle, add };
  const next = lines.length ? "/user/basket" : "/";
  const checkout = pathname === "/user/checkout";
  const missing = (
    <>
      <h1>Page unavailable</h1>
      <Link to="/">Return to store</Link>
    </>
  );
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <Link className="logo" to="/">
          <FiLayers />
          Relay
        </Link>
        <nav>
          {account?.isAdmin && <Link to="/admin/dashboard">Admin</Link>}
          <Link to="/user/favorites" aria-label="Saved items">
            <FiHeart />
            {saved.length || null}
          </Link>
          <Link to={account ? "/user/profile" : "/login"}>
            <FiUser />
            {account ? "Profile" : "Sign in"}
          </Link>
          <Link className="solid" to="/user/basket">
            <FiShoppingBag />
            Bag ({lines.reduce((s, p) => s + bag[p._id], 0)})
          </Link>
        </nav>
      </header>
      <aside className="portfolio-banner" aria-label="Portfolio demo">
        <span><strong>Portfolio Demo</strong> · Simulated store, no real payments</span>
        <button type="button" disabled={busy} onClick={() => {
          if (account?.isAdmin) { navigate("/admin/dashboard"); return; }
          void run(async () => {
            const { data: admin } = await api.post<Account>("/users/auth", { email: "admin@example.test", password: "demo123" });
            localStorage.setItem("relay.account", admin.id);
            localStorage.removeItem("relay.bag");
            localStorage.removeItem("relay.saved");
            setBag({});
            setSaved([]);
          }, "/admin/dashboard");
        }}>Explore admin demo</button>
      </aside>
      {error && (
        <div className="toast" role="alert">
          {error} <button onClick={() => setError("")}>Dismiss</button>
        </div>
      )}
      {notice && !error && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}
      <main id="main" tabIndex={-1} inert={busy}>
        <Suspense fallback={<p role="status">Loading…</p>}>
          <Routes>
            {["/", "/home", "/products"].map((path) => (
              <Route
                key={path}
                path={path}
                element={<Catalog home items={products} {...catalog} />}
              />
            ))}
            <Route
              path="/products/:id"
              element={
                product ? (
                  <Detail
                    item={product}
                    signed={!!account}
                    add={add}
                    run={run}
                  />
                ) : (
                  missing
                )
              }
            />
            <Route
              path="/user/favorites"
              element={
                <Catalog
                  home={false}
                  items={products.filter((p) => saved.includes(p._id))}
                  {...catalog}
                />
              }
            />
            {["/login", "/register", "/user/profile"].map((path) => (
              <Route
                key={path}
                path={path}
                element={
                  <Identity
                    key={path + (account?.id ?? "")}
                    account={account}
                    register={path === "/register"}
                    next={next}
                    run={run}
                  />
                }
              />
            ))}
            <Route
              path="/user/orders"
              element={
                account ? (
                  <Orders
                    orders={orders.filter((o) => o.user.id === account.id)}
                    run={run}
                    admin={false}
                  />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
            <Route
              path="/admin/*"
              element={
                account?.isAdmin ? (
                  <Admin data={data} run={run} />
                ) : (
                  <Navigate replace to="/login" />
                )
              }
            />
            {["/user/basket", "/user/checkout"].map((path) => (
              <Route
                key={path}
                path={path}
                element={
                  <BagPage
                    lines={lines}
                    bag={bag}
                    checkout={checkout}
                    account={!!account}
                    update={update}
                    add={add}
                    run={run}
                  />
                }
              />
            ))}
            <Route path="*" element={missing} />
          </Routes>
        </Suspense>
      </main>
      <footer>
        <span>Built by Arash Bastani · Front-End Developer</span>{" "}
        <a href="https://github.com/BastaniArash/E-commerce" target="_blank" rel="noopener noreferrer">View source on GitHub</a>{" "}
        <span>Portfolio demo · Data stays in this browser · No real purchases</span>{" "}
        <button onClick={reset}>Reset demo</button>
      </footer>
    </>
  );
}
