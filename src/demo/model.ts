import type { ProductReview } from "../types/product";
export const categories = ["Phones", "Audio", "Computers"].map((name) => ({
  _id: name.toLowerCase(),
  name,
}));
export interface Account {
  id: string;
  _id: string;
  username: string;
  email: string;
  isAdmin: boolean;
}
export interface Item {
  _id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  quantity: number;
  countInStock: number;
  image: string;
  description: string;
  updatedAt: string;
  reviews: ProductReview[];
  rating: number;
  numReviews: number;
}
export interface Order {
  _id: string;
  user: Account;
  createdAt: string;
  orderItems: (Pick<Item, "_id" | "name" | "price" | "image"> & {
    qty: number;
  })[];
  shippingAddress: { city: string; address: string; postalCode: string };
  paymentMethod: string;
  itemsPrice: number;
  totalPrice: number;
  taxPrice: number;
  shippingPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  paidAt?: string;
  deliveredAt?: string;
}
export const money = (n: number) =>
  new Intl.NumberFormat("en-NL", { style: "currency", currency: "EUR" }).format(
    n,
  );
export const key = "relay.database.v1";
export function seed() {
  const products: Item[] = (
    [
      ["Apple iPhone 16", "phone2.webp", 799, "Ultramarine · 128 GB"],
      ["Xiaomi Redmi Note", "phone1.webp", 249, "Ocean blue · 128 GB"],
      [
        "Lenovo IdeaPad",
        "lenovo-Celeron N4500.jpeg",
        349,
        "Celeron N4500 · 15 inch",
        "computers",
      ],
      [
        "MZ-023 Headphones",
        "headphone-MZ-023.jpg",
        39,
        "Rose · Wireless",
        "audio",
      ],
      ["Apple iPhone XR", "phone4.webp", 219, "Coral · 64 GB"],
      ["Poco M6", "mobile-Poco M6 4G.jpeg", 199, "Black · 256 GB"],
      ["Apple iPhone 12", "productsHome7.jpeg", 379, "Black · 128 GB"],
      [
        "Lenovo Legion 9",
        "laptop-Legion 9 18IAX10-Core Ultra 9 275HX-64GB DDR5 5200MHz.jpeg",
        3299,
        "Core Ultra 9 · 64 GB RAM",
        "computers",
      ],
    ] as const
  ).map(([name, file, price, description, category = "phones"], i) => ({
    _id: String(i + 1),
    name,
    brand: name.split(" ")[0],
    image: "/" + file,
    price,
    description,
    category,
    quantity: 12,
    countInStock: 12,
    reviews: [],
    rating: 0,
    numReviews: 0,
    updatedAt: "2026-01-01",
  }));
  const users: Account[] = ["customer", "admin"].map((role) => ({
    id: "demo-" + role,
    _id: "demo-" + role,
    email: role + "@example.test",
    username: role === "customer" ? "Sam" : "Alex",
    isAdmin: role === "admin",
  }));
  return {
    products,
    users,
    orders: [] as Order[],
    credentials: {} as Record<string, string>,
  };
}
