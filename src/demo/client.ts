import axios from "axios";
import { demoAdapter } from "../api/demoAdapter";
import { key, type Account, type Item, type Order } from "./model";
export function clearAuthSession() {
  for (const key of ["relay.account", "relay.bag", "relay.saved"])
    localStorage.removeItem(key);
}
export function reset() {
  if (confirm("Reset all local demo data?")) {
    clearAuthSession();
    localStorage.removeItem(key);
    location.assign("/");
  }
}
export const api = axios.create({ adapter: demoAdapter });
export async function snapshot() {
  const products = (await api.get<Item[]>("/products/allproducts")).data;
  let account: Account | undefined;
  if (localStorage.getItem("relay.account")) {
    try {
      account = (await api.get<Account>("/users/profile")).data;
    } catch (error) {
      if (!axios.isAxiosError(error) || error.response?.status !== 401)
        throw error;
      clearAuthSession();
    }
  }
  const orders = account
    ? (await api.get<Order[]>(account.isAdmin ? "/orders" : "/orders/mine"))
        .data
    : [];
  const users = account?.isAdmin
    ? (await api.get<Account[]>("/users")).data
    : [];
  return { products, account, orders, users };
}
export type Data = Awaited<ReturnType<typeof snapshot>>;
export type Run = (
  work: () => Promise<unknown>,
  destination?: string,
) => Promise<void>;
export function message(error: unknown) {
  return axios.isAxiosError(error)
    ? (error.response?.data?.message ?? error.message)
    : "Unable to save or read demo data. Check browser storage.";
}
