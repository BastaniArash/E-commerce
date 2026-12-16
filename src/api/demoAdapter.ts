import type { AxiosAdapter } from "axios";
import { AxiosError } from "axios";
import { productData } from "../components/productData";
import type { Product, Category } from "../types/product";

export const demoMode = import.meta.env.VITE_APP_DEMO === "true" || !import.meta.env.VITE_APP_BASE_URL;
const categories: Category[] = [{ _id: "phones", name: "Phones" }, { _id: "computers", name: "Computers" }, { _id: "accessories", name: "Accessories" }];
let products: Product[] = productData.map((p, i) => ({
  _id: String(p.id), name: p.productName, image: p.sourceImage, price: p.price,
  brand: p.productName.split(" ")[0], description: p.description ?? "", category: categories[i < 2 ? 0 : i < 4 ? 1 : 2]._id,
  date: p.updatedAt, updatedAt: p.updatedAt, quantity: p.stock, countInStock: p.stock, rating: p.rating, numReviews: 0,
}));
const users = [
  { _id: "demo-customer", id: "demo-customer", username: "Demo Customer", email: "customer@example.test", isAdmin: false },
  { _id: "demo-admin", id: "demo-admin", username: "Demo Admin", email: "admin@example.test", isAdmin: true },
];
export const demoAdapter: AxiosAdapter = async config => {
  const url = new URL(config.url ?? "/", "https://demo.invalid/");
  const path = url.pathname.replace(/\/$/, "");
  const method = config.method?.toLowerCase() ?? "get";
  const body = typeof config.data === "string" ? JSON.parse(config.data) : config.data ?? {};
  const user = users.find(u => u.id === localStorage.getItem("id"));
  const respond = (data: unknown, status = 200) => ({ data, status, statusText: String(status), headers: {}, config });
  const fail = (status: number, message: string): never => { throw new AxiosError(message, undefined, config, undefined, respond({ message }, status)); };
  await new Promise(resolve => setTimeout(resolve, 180));
  if (config.signal?.aborted) throw new AxiosError("Cancelled", "ERR_CANCELED", config);
  if (path === "/users/auth" && method === "post") {
    const account = users.find(u => u.email === body.email);
    if (!account || body.password !== "demo123") return fail(401, "Use a demo account");
    return respond(account);
  }
  if (path === "/users/logout") return respond({});
  if (path === "/users/profile") return user ? respond(user) : fail(401, "Sign in first");
  if (path === "/category/categories") return respond(categories);
  if (path.startsWith("/category/")) return respond(categories.find(c => c._id === path.split("/")[2]) ?? categories[2]);
  if (path === "/products/allproducts") return respond(products);
  if (path === "/products" && method === "get") {
    const size = Math.max(1, Number(url.searchParams.get("size")) || 6);
    const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
    return respond({ products: products.slice((page - 1) * size, page * size), total: Math.ceil(products.length / size) });
  }
  if (path.startsWith("/products/") && method === "get") {
    const product = products.find(p => p._id === path.split("/")[2]);
    return product ? respond({ ...product, reviews: [] }) : fail(404, "Product not found");
  }
  if (path === "/orders/mine") return user ? respond([]) : fail(401, "Sign in first");
  if (user?.isAdmin) {
    if (path === "/users" && method === "get") return respond(users);
    if (path === "/orders") return respond([]);
    if (path === "/orders/total-sales") return respond({ totalSales: 0 });
    if (path === "/orders/total-sales-by-date") return respond([]);
    if (path.startsWith("/products/") && method === "delete") {
      products = products.filter(p => p._id !== path.split("/")[2]);
      return respond({});
    }
  }
  return fail(400, "This operation is not available in the read-only portfolio demo");
};
