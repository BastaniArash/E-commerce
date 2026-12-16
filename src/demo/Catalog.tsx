import { Link, useSearchParams } from "react-router-dom";
import { FiHeart, FiPlus, FiArrowUpRight, FiSearch } from "react-icons/fi";
import { categories, money, type Item } from "./model";
import { api, type Run } from "./client";
export function Catalog({
  items,
  saved,
  toggle,
  add,
  home,
}: {
  items: Item[];
  saved: string[];
  toggle: (id: string) => void;
  add: (item: Item) => void;
  home: boolean;
}) {
  const [params, set] = useSearchParams();
  const q = params.get("q") ?? "",
    category = params.get("category") ?? "",
    sort = params.get("sort") ?? "";
  function change(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    set(next, { replace: true });
  }
  const list = items.filter(
    (p) =>
      (!category || p.category === category) &&
      p.name.toLowerCase().includes(q.trim().toLowerCase()),
  );
  if (sort)
    list.sort((a, b) => (a.price - b.price) * (sort === "low" ? 1 : -1));
  const hero = items.find((p) => p._id === "1" && p.image === "/phone2.webp");
  return (
    <>
      {home && hero && (
        <section className="hero">
          <div>
            <small>FEATURED DROP &nbsp; / &nbsp; 01</small>
            <h1>{hero.name}</h1>
            <p>
              {hero.description} &nbsp;·&nbsp; {money(hero.price)}
            </p>
            <Link className="solid" to="/products/1">
              Explore phone <FiArrowUpRight />
            </Link>
          </div>
          <img fetchPriority="high" src={hero.image} alt="" />
        </section>
      )}
      <div className="row">
        <h2>
          {home ? "Shop tech" : "Saved items"} <sup>{list.length}</sup>
        </h2>
        <label className="search">
          <FiSearch />
          <input
            type="search"
            aria-label="Search products"
            placeholder="Search products"
            value={q}
            onChange={(e) => change("q", e.target.value)}
          />
        </label>
      </div>
      <div className="row filters">
        <div className="actions">
          {[{ _id: "", name: "All" }, ...categories].map((c) => (
            <button
              key={c._id}
              aria-pressed={category === c._id}
              onClick={() => change("category", c._id)}
            >
              {c.name}
            </button>
          ))}
        </div>
        <select
          aria-label="Sort products"
          value={sort}
          onChange={(e) => change("sort", e.target.value)}
        >
          <option value="">Featured</option>
          <option value="low">Price ↑</option>
          <option value="high">Price ↓</option>
        </select>
      </div>
      <div className="grid">
        {list.map((p) => (
          <article key={p._id}>
            <Link to={"/products/" + p._id}>
              <div className="photo">
                <img loading="lazy" src={p.image} alt="" />
              </div>
              <h3>{p.name}</h3>
            </Link>
            <p>{p.description}</p>
            <div className="row">
              <strong>{money(p.price)}</strong>
              <button
                className="round"
                disabled={!p.quantity}
                aria-label={"Add " + p.name + " to bag"}
                onClick={() => add(p)}
              >
                {p.quantity ? <FiPlus /> : "Sold out"}
              </button>
            </div>
            <button
              className="heart"
              aria-label={"Save " + p.name}
              aria-pressed={saved.includes(p._id)}
              onClick={() => toggle(p._id)}
            >
              <FiHeart />
            </button>
          </article>
        ))}
      </div>
      {!list.length && (
        <p>
          No products here yet. <Link to="/">Browse all products</Link>
        </p>
      )}
    </>
  );
}
export function Detail({
  item: p,
  add,
  run,
  signed,
}: {
  item: Item;
  add: (item: Item) => void;
  run: Run;
  signed: boolean;
}) {
  return (
    <>
      <Link to="/">← All products</Link>
      <section className="split">
        <div className="photo">
          <img src={p.image} alt={p.name} />
        </div>
        <div>
          <h1>{p.name}</h1>
          <p>{p.description}</p>
          <h2>{money(p.price)}</h2>
          <button
            className="solid"
            disabled={!p.quantity}
            onClick={() => add(p)}
          >
            {p.quantity ? "Add to bag" : "Out of stock"}
          </button>
          <p>{p.quantity} available · Free shipping</p>
        </div>
      </section>
      <h2>Reviews ({p.numReviews})</h2>
      {p.reviews.map((r) => (
        <p key={r._id}>
          <b>
            {r.name} · {r.rating}/5
          </b>{" "}
          {r.comment}
        </p>
      ))}
      {signed ? (
        <form
          key={p.numReviews}
          onSubmit={(e) => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(e.currentTarget));
            void run(() => api.post("/products/" + p._id + "/reviews", data));
          }}
        >
          <label>
            Rating
            <select name="rating">
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label>
            Review
            <input required name="comment" maxLength={500} />
          </label>
          <button>Post review</button>
        </form>
      ) : (
        <Link to="/login">Sign in to review</Link>
      )}
    </>
  );
}
