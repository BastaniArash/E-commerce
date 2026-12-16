import { Link } from "react-router-dom";

import { api, clearAuthSession, type Run } from "./client";
import { money, type Account, type Order } from "./model";
export function Identity({
  account,
  register,
  run,
  next,
}: {
  account?: Account;
  register: boolean;
  run: Run;
  next: string;
}) {
  async function login(fields: Record<string, FormDataEntryValue>) {
    const { data } = await api.post<Account>(
      register ? "/users" : "/users/auth",
      fields,
    );
    localStorage.setItem("relay.account", data.id);
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fields = Object.fromEntries(new FormData(e.currentTarget));
        void run(
          () => (account ? api.put("/users/profile", fields) : login(fields)),
          account ? "/user/profile" : next,
        );
      }}
    >
      <h1>
        {account ? "My profile" : register ? "Create account" : "Sign in"}
      </h1>
      <p>Browser demo only. Use fictional details and a throwaway password.</p>
      {!account && !register && (
        <>
          {["customer", "admin"].map((role) => (
            <button
              type="button"
              key={role}
              onClick={() =>
                run(
                  () =>
                    login({
                      email: role + "@example.test",
                      password: "demo123",
                    }),
                  role === "admin" ? "/admin/dashboard" : next,
                )
              }
            >
              Try as {role}
            </button>
          ))}
        </>
      )}
      {(account || register) && (
        <label>
          Name
          <input name="username" required defaultValue={account?.username} />
        </label>
      )}
      <label>
        Email
        <input
          name="email"
          type="email"
          required
          defaultValue={account?.email}
        />
      </label>
      <label>
        {account ? "New password (optional)" : "Password"}
        <input
          name="password"
          type="password"
          required={!account}
          minLength={6}
          autoComplete={
            account || register ? "new-password" : "current-password"
          }
        />
      </label>
      <button className="solid">
        {account ? "Save profile" : register ? "Register" : "Sign in"}
      </button>
      {account ? (
        <>
          <Link to="/user/orders">My orders</Link>
          <button
            type="button"
            onClick={() =>
              run(async () => {
                await api.post("/users/logout");
                clearAuthSession();
              }, "/")
            }
          >
            Sign out
          </button>
        </>
      ) : (
        <Link to={register ? "/login" : "/register"}>
          {register ? "Sign in" : "Create account"}
        </Link>
      )}
    </form>
  );
}
export function Orders({
  orders,
  admin,
  run,
}: {
  orders: Order[];
  admin: boolean;
  run: Run;
}) {
  return (
    <>
      <h2>{admin ? "All orders" : "My orders"}</h2>
      {!orders.length && <p>No orders yet.</p>}
      {orders.map((o) => (
        <section className="panel" key={o._id}>
          <h3>
            Order {o._id.slice(0, 8)} · {money(o.totalPrice)}
          </h3>
          <p>
            {o.user.username} ·{" "}
            {new Date(o.createdAt).toLocaleDateString("en-NL")} ·{" "}
            {o.isDelivered
              ? "Delivered"
              : o.isPaid
                ? "Paid"
                : "Awaiting payment"}
          </p>
          {o.orderItems.map((l, i) => (
            <div key={i}>
              {l.qty} × {l.name} · {money(l.price * l.qty)}
            </div>
          ))}
          <p>
            {o.shippingAddress.address}, {o.shippingAddress.postalCode}{" "}
            {o.shippingAddress.city}
          </p>
          {admin && !o.isDelivered && (
            <button
              onClick={() =>
                run(() =>
                  api.put(
                    "/orders/" + o._id + (o.isPaid ? "/deliver" : "/pay"),
                  ),
                )
              }
            >
              {o.isPaid ? "Mark delivered" : "Mark paid"}
            </button>
          )}
        </section>
      ))}
    </>
  );
}
