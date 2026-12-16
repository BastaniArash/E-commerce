import { Link } from "react-router-dom";
import { api, type Run } from "./client";
import { money, type Item } from "./model";
export type Bag = Record<string, number>;
export function BagPage({
  lines,
  bag,
  checkout,
  account,
  update,
  add,
  run,
}: {
  lines: Item[];
  bag: Bag;
  checkout: boolean;
  account: boolean;
  update: (next: Bag) => void;
  add: (item: Item) => void;
  run: Run;
}) {
  const total =
    lines.reduce((s, p) => s + Math.round(p.price * 100) * bag[p._id], 0) / 100;
  return (
    <>
      <h1>{checkout ? "Checkout" : "Shopping bag"}</h1>
      {!lines.length ? (
        <Link to="/">Your bag is empty. Browse products</Link>
      ) : (
        <>
          {lines.map((p) => (
            <div className="row panel" key={p._id}>
              <Link to={"/products/" + p._id}>{p.name}</Link>
              <div className="actions">
                <button
                  aria-label={"Decrease " + p.name}
                  onClick={() => update({ ...bag, [p._id]: bag[p._id] - 1 })}
                >
                  −
                </button>
                {bag[p._id]}
                <button
                  aria-label={"Increase " + p.name}
                  disabled={bag[p._id] >= p.quantity}
                  onClick={() => add(p)}
                >
                  +
                </button>
              </div>
              {money(p.price * bag[p._id])}
            </div>
          ))}
          <h2>Total {money(total)}</h2>
          {checkout && account ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const shippingAddress = Object.fromEntries(
                  new FormData(e.currentTarget),
                );
                void run(async () => {
                  await api.post("/orders", {
                    shippingAddress,
                    paymentMethod: "Demo invoice",
                    orderItems: lines.map((p) => ({
                      _id: p._id,
                      qty: bag[p._id],
                    })),
                  });
                  update({});
                }, "/user/orders");
              }}
            >
              <p>Use a fictional address. No charge or shipment.</p>
              <label>
                Address
                <input required name="address" defaultValue="Demo Street 1" />
              </label>
              <label>
                City
                <input required name="city" defaultValue="Amsterdam" />
              </label>
              <label>
                Postal code
                <input required name="postalCode" defaultValue="1000 AA" />
              </label>
              <button className="solid">Place demo order</button>
            </form>
          ) : (
            <Link className="solid" to={account ? "/user/checkout" : "/login"}>
              {account ? "Checkout" : "Sign in to checkout"}
            </Link>
          )}
        </>
      )}
    </>
  );
}
