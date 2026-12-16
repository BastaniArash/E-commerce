import { useState } from "react";
import { api, type Data, type Run } from "./client";
import { categories, money, type Item } from "./model";
import { Orders } from "./Account";
export default function Admin({ data, run }: { data: Data; run: Run }) {
  const [edit, setEdit] = useState<Item | null>();
  return (
    <>
      <h1>Store management</h1>
      <p>
        {data.orders.length} orders ·{" "}
        {money(
          data.orders.reduce((s, o) => s + (o.isPaid ? o.totalPrice : 0), 0),
        )}{" "}
        paid · {data.users.length} accounts
      </p>
      <Orders orders={data.orders} admin run={run} />
      <h2>Inventory</h2>
      <button onClick={() => setEdit(null)}>New product</button>
      {edit !== undefined && (
        <form
          key={edit?._id ?? "new"}
          onSubmit={(e) => {
            e.preventDefault();
            const form = new FormData(e.currentTarget);
            if (!(form.get("image") as File).size) form.delete("image");
            void run(async () => {
              if (edit) await api.put("/products/" + edit._id, form);
              else await api.post("/products", form);
              setEdit(undefined);
            });
          }}
        >
          <label>
            Product name
            <input name="name" required defaultValue={edit?.name} />
          </label>
          <label>
            Description
            <input
              name="description"
              required
              defaultValue={edit?.description}
            />
          </label>
          <label>
            Category
            <select name="category" defaultValue={edit?.category}>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Price (€)
            <input
              name="price"
              type="number"
              step=".01"
              min=".01"
              required
              defaultValue={edit?.price}
            />
          </label>
          <label>
            Stock
            <input
              name="quantity"
              type="number"
              min="0"
              required
              defaultValue={edit?.quantity}
            />
          </label>
          <label>
            Image (up to 300 KB)
            <input
              type="file"
              name="image"
              required={!edit}
              accept="image/png,image/jpeg,image/webp"
            />
          </label>
          <button>Save product</button>
          <button type="button" onClick={() => setEdit(undefined)}>
            Cancel
          </button>
        </form>
      )}
      {data.products.map((p) => (
        <div key={p._id} className="row panel">
          {p.name} · {p.quantity} in stock
          <div className="actions">
            <button onClick={() => setEdit(p)}>Edit</button>
            <button
              onClick={() => {
                if (confirm("Delete " + p.name + "?"))
                  void run(async () => {
                    await api.delete("/products/" + p._id);
                    setEdit(undefined);
                  });
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
      <h2>Accounts</h2>
      {data.users.map((u) => (
        <div className="row panel" key={u.id}>
          {u.username} · {u.email}
          {u.id !== data.account?.id && (
            <div className="actions">
              <button
                onClick={() =>
                  run(() =>
                    api.patch("/users/role/" + u.id, { isAdmin: !u.isAdmin }),
                  )
                }
              >
                {u.isAdmin ? "Make customer" : "Make admin"}
              </button>
              <button
                onClick={() => {
                  if (confirm("Remove account?"))
                    void run(() => api.delete("/users/" + u.id));
                }}
              >
                Remove
              </button>
            </div>
          )}
        </div>
      ))}
    </>
  );
}
