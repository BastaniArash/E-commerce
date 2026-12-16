import axios from "axios";
import { expect, test } from "@playwright/test";
import { demoAdapter } from "../src/api/demoAdapter";
const api = axios.create({ adapter: demoAdapter });
test.beforeEach(() => {
  const state = new Map<string, string>();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (k: string) => state.get(k) ?? null,
      setItem: (k: string, v: string) => state.set(k, v),
    },
  });
});
const signIn = (role: string) =>
  localStorage.setItem("relay.account", "demo-" + role);
const checkout = {
  orderItems: [{ _id: "1", qty: 2, price: 0 }],
  shippingAddress: { city: "Leiden", address: "Demo 1", postalCode: "1234 AB" },
  paymentMethod: "Invoice",
};
test("rejects unauthorized writes and self-promotion", async () => {
  await expect(api.delete("/products/1")).rejects.toMatchObject({
    status: 401,
  });
  signIn("customer");
  await api.put("/users/profile", { isAdmin: true });
  await expect(api.delete("/products/1")).rejects.toMatchObject({
    status: 403,
  });
  await expect(api.get("/orders")).rejects.toMatchObject({ status: 403 });
});
test("invalid lines roll back stock changes", async () => {
  signIn("customer");
  await expect(
    api.post("/orders", {
      ...checkout,
      orderItems: [...checkout.orderItems, { _id: "1", qty: 11 }],
    }),
  ).rejects.toMatchObject({ status: 409 });
  expect((await api.get("/products/1")).data.quantity).toBe(12);
  expect((await api.get("/orders/mine")).data).toEqual([]);
});
test("prices come from inventory and only paid sales count", async () => {
  signIn("customer");
  const { data } = await api.post("/orders", checkout);
  expect(data.totalPrice).toBe(1598);
  signIn("admin");
  const path = "/orders/" + data._id;
  await expect(api.put(path + "/deliver")).rejects.toMatchObject({
    status: 409,
  });
  expect((await api.get("/orders/total-sales")).data.totalSales).toBe(0);
  await api.put(path + "/pay");
  await api.put(path + "/pay");
  expect((await api.get("/orders/total-sales-by-date")).data).toMatchObject([
    { totalSales: 1598 },
  ]);
});
