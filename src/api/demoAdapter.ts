import { AxiosError, type AxiosAdapter } from "axios";
import { categories, key, seed, type Item, type Order } from "../demo/model";
async function digest(id: string, password: string) {
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(id + password),
  );
  return Array.from(new Uint8Array(bytes)).join("-");
}
function image(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
export const demoAdapter: AxiosAdapter = async (config) => {
  const url = new URL(config.url ?? "/", "https://demo.invalid");
  const path = url.pathname.replace(/\/$/, "");
  const [, resource, id, action] = path.split("/");
  const method = config.method ?? "get";
  const get = method === "get",
    post = method === "post",
    put = method === "put";
  const raw = config.data;
  const body =
    raw instanceof FormData
      ? Object.fromEntries(raw)
      : typeof raw === "string"
        ? JSON.parse(raw)
        : (raw ?? {});
  const response = (data: unknown, status = 200) => ({
    data,
    status,
    statusText: String(status),
    headers: {},
    config,
  });
  function fail(status: number, message: string): never {
    throw new AxiosError(
      message,
      undefined,
      config,
      undefined,
      response({ message }, status),
    );
  }
  const saved = localStorage.getItem(key);
  const db: ReturnType<typeof seed> = saved ? JSON.parse(saved) : seed();
  const { users, products, orders, credentials } = db;
  const user = users.find(
    (u) => u.id === localStorage.getItem("relay.account"),
  );
  const now = new Date().toISOString();
  function save(data: unknown) {
    if (localStorage.getItem(key) !== saved)
      fail(409, "Data changed. Refresh and try again.");
    try {
      localStorage.setItem(key, JSON.stringify(db));
    } catch {
      fail(507, "Storage full. Try a smaller image.");
    }
    return response(data);
  }
  function text(value: unknown) {
    if (typeof value !== "string" || !value.trim())
      fail(400, "Complete all required fields.");
    return value.trim();
  }
  function email(except?: string) {
    const value = text(body.email).toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(value))
      fail(400, "Enter a valid email address.");
    if (users.some((u) => u.id !== except && u.email === value))
      fail(409, "Email already in use.");
    return value;
  }
  async function password(uid: string) {
    if (text(body.password).length < 6)
      fail(400, "Use at least six characters.");
    credentials[uid] = await digest(uid, body.password);
  }
  if (post && path === "/users/auth") {
    const account = users.find(
      (u) => u.email === text(body.email).toLowerCase(),
    );
    if (
      !account ||
      !(credentials[account.id]
        ? (await digest(account.id, body.password)) === credentials[account.id]
        : body.password === "demo123")
    )
      fail(401, "Incorrect email or password.");
    return response(account);
  }
  if (post && path === "/users/logout") return response({});
  if (post && path === "/users") {
    const uid = crypto.randomUUID();
    const account = {
      id: uid,
      _id: uid,
      username: text(body.username),
      email: email(),
      isAdmin: false,
    };
    if (
      body.passwordRepeat !== undefined &&
      body.password !== body.passwordRepeat
    )
      fail(400, "Passwords must match.");
    await password(uid);
    users.push(account);
    return save(account);
  }
  if (get && path === "/category/categories") return response(categories);
  if (get && resource === "category")
    return response(
      categories.find((c) => c._id === id) ?? fail(404, "Unknown category."),
    );
  if (get && path === "/products/allproducts") return response(products);
  if (get && path === "/products") {
    const size = Math.max(
      1,
      Math.floor(Number(url.searchParams.get("size")) || 6),
    );
    const page = Math.max(
      1,
      Math.floor(Number(url.searchParams.get("page")) || 1),
    );
    return response({
      products: products.slice((page - 1) * size, page * size),
      total: Math.ceil(products.length / size),
    });
  }
  const product = products.find((p) => p._id === id);
  if (get && resource === "products" && !action)
    return response(product ?? fail(404, "Product unavailable."));
  if (!user) fail(401, "Please sign in.");
  if (path === "/users/profile" && get) return response(user);
  if (resource === "users" && put && (id === "profile" || user.isAdmin)) {
    const target = id === "profile" ? user : users.find((u) => u.id === id);
    if (!target) fail(404, "Unknown user.");
    if (body.email !== undefined) target.email = email(target.id);
    if (body.username !== undefined) target.username = text(body.username);
    if (body.password) await password(target.id);
    if (user.isAdmin && target !== user && typeof body.isAdmin === "boolean")
      target.isAdmin = body.isAdmin;
    return save(target);
  }
  if (post && resource === "products" && action === "reviews") {
    if (!product) fail(404, "Unknown product.");
    const rating = Number(body.rating);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5)
      fail(400, "Choose a rating from 1 to 5.");
    product.reviews.push({
      _id: crypto.randomUUID(),
      name: user.username,
      updatedAt: now,
      comment: text(body.comment),
      rating,
    });
    product.numReviews = product.reviews.length;
    product.rating =
      product.reviews.reduce((sum, r) => sum + r.rating, 0) /
      product.numReviews;
    return save(product);
  }
  if (post && path === "/orders") {
    const shipping = body.shippingAddress;
    const shippingAddress = {
      city: text(shipping?.city),
      address: text(shipping?.address),
      postalCode: text(shipping?.postalCode),
    };
    if (!Array.isArray(body.orderItems) || !body.orderItems.length)
      fail(400, "Your bag is empty.");
    const orderItems: Order["orderItems"] = body.orderItems.map(
      (line: { _id: string; qty: number }) => {
        const p = products.find((p) => p._id === line?._id);
        if (
          !p ||
          !Number.isSafeInteger(line.qty) ||
          line.qty < 1 ||
          line.qty > p.quantity
        )
          fail(409, "Check your bag against current stock.");
        p.quantity -= line.qty;
        p.countInStock = p.quantity;
        return {
          _id: p._id,
          name: p.name,
          image: p.image,
          price: p.price,
          qty: line.qty,
        };
      },
    );
    const totalPrice =
      orderItems.reduce(
        (sum, l) => sum + Math.round(l.price * 100) * l.qty,
        0,
      ) / 100;
    const order = {
      _id: crypto.randomUUID(),
      user: { ...user },
      createdAt: now,
      orderItems,
      shippingAddress,
      paymentMethod: text(body.paymentMethod),
      itemsPrice: totalPrice,
      totalPrice,
      taxPrice: 0,
      shippingPrice: 0,
      isPaid: false,
      isDelivered: false,
    };
    orders.unshift(order);
    return save(order);
  }
  if (get && path === "/orders/mine")
    return response(orders.filter((o) => o.user.id === user.id));
  const order = orders.find((o) => o._id === id);
  if (
    resource === "orders" &&
    get &&
    order &&
    (user.isAdmin || order.user.id === user.id)
  )
    return response(order);
  if (!user.isAdmin) fail(403, "Administrator access required.");
  if (get && path === "/users") return response(users);
  if (
    resource === "users" &&
    (method === "delete" || (method === "patch" && id === "role"))
  ) {
    const target = users.find(
      (u) => u.id === (method === "delete" ? id : action),
    );
    if (!target || target === user) fail(400, "Choose a different account.");
    if (method === "delete") {
      users.splice(users.indexOf(target), 1);
      delete credentials[target.id];
    } else target.isAdmin = body.isAdmin === true;
    return save(target);
  }
  if (get && path === "/orders") return response(orders);
  if (
    get &&
    (path === "/orders/total-sales" || path === "/orders/total-sales-by-date")
  ) {
    const daily = new Map<string, number>();
    for (const o of orders)
      if (o.paidAt) {
        const day = o.paidAt.slice(0, 10);
        daily.set(day, (daily.get(day) ?? 0) + Math.round(o.totalPrice * 100));
      }
    return response(
      id === "total-sales"
        ? { totalSales: [...daily.values()].reduce((a, b) => a + b, 0) / 100 }
        : Array.from(daily, ([_id, cents]) => ({
            _id,
            totalSales: cents / 100,
          })),
    );
  }
  if (put && resource === "orders" && order) {
    if (action === "pay") {
      order.isPaid = true;
      order.paidAt ??= now;
    } else if (action === "deliver") {
      if (!order.isPaid) fail(409, "Record payment first.");
      order.isDelivered = true;
      order.deliveredAt ??= now;
    } else fail(404, "Unknown operation.");
    return save(order);
  }
  if (method === "delete" && resource === "products" && product) {
    products.splice(products.indexOf(product), 1);
    return save(product);
  }
  async function upload(file: File) {
    if (
      !(file instanceof File) ||
      !/^image\/(png|jpeg|webp)$/.test(file.type) ||
      file.size > 300000
    )
      fail(400, "Use a PNG, JPEG or WebP under 300 KB.");
    return image(file);
  }
  if (post && path === "/upload")
    return response({ image: await upload(body.image) });
  if (
    (post && path === "/products") ||
    (put && resource === "products" && product)
  ) {
    const fields = { ...product, ...body };
    const quantity = Number(fields.quantity),
      price = Number(fields.price);
    if (
      !Number.isSafeInteger(quantity) ||
      quantity < 0 ||
      quantity > 10000 ||
      !Number.isFinite(price) ||
      price < 0.01 ||
      price > 100000
    )
      fail(400, "Check price and stock.");
    if (!categories.some((c) => c._id === fields.category))
      fail(400, "Choose a category.");
    const name = text(fields.name);
    const source =
      fields.image instanceof File
        ? await upload(fields.image)
        : text(fields.image);
    if (!/^\/(?!\/)|^data:image\/(png|jpeg|webp);base64,/.test(source))
      fail(400, "Use a local image.");
    const item: Item = {
      _id: crypto.randomUUID(),
      reviews: [],
      rating: 0,
      numReviews: 0,
      ...product,
      name,
      brand: name.split(" ")[0],
      description: text(fields.description),
      category: fields.category,
      image: source,
      quantity,
      countInStock: quantity,
      price: Math.round(price * 100) / 100,
      updatedAt: now,
    };
    if (product) Object.assign(product, item);
    else products.push(item);
    return save(item);
  }
  return fail(404, "Resource not found.");
};
