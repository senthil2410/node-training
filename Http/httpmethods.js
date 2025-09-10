import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.resolve(process.cwd(), "../.env") });

let users = [
  { id: 1, username: "senthil", password: "senthil9788", role: "admin" },
  { id: 2, username: "kumar", password: "kumar123", role: "user" },
  { id: 3, username: "thangaraj", password: "thangaraj123", role: "user" },
  { id: 4, username: "divya", password: "divya123", role: "admin" },
  { id: 5, username: "aathira", password: "aathira123", role: "user" },
];

let products = [
  { id: 1, name: "Shoee", price: "999" },
  { id: 2, name: "T-shirt", price: "450" },
  { id: 3, name: "Bag", price: "678" },
];

const PORT = process.env.PORT;

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use((req, res, next) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("Referrer-Policy", "no-referrer");
  next();
});

const auth = (req, res, next) => {
  const { token } = req.cookies;
  if (token === "token@123") {
    next();
  }

  return res.status(403).send({ error: "Unauthorized" });
};
const isAdmin = (req, res, next) => {
  const { role } = req.cookies;
  if (role !== "admin") {
    return res.status(403).json({ error: "Access denied. Admins only." });
  }
  next();
};

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    (user) => user.username === username && user.password === password
  );

  if (!user) {
    return res.status(401).json({ error: "Invalid Credientails" });
  }

  res.cookie("token", "token@123", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 60 * 60 * 1000,
  });

  res.cookie("role", user.role, {
    httpOnly: true,
    maxAge: 60 * 60 * 1000,
  });

  res.status(201).send("Login Sucessful");
});

app.get("/admin/users", auth, isAdmin, (_req, res) => {
  res.status(200).json(users);
});

app.get("/product", auth, (_req, res) => {
  res.status(200).json(products);
});

app.post("/product", auth, isAdmin, (req, res) => {
  const id = parseInt(req.body.id);
  const { name, price } = req.body;
  if (!id || !name || !price) {
    return res.status(400).json({ error: "All fields required" });
  }
  const newProduct = { id, name, price };
  products.push(newProduct);
  res.status(201).send("Post created sucessfully");
});

app.put("/product/:id", auth, isAdmin, (req, res) => {
  const id = req.params.id;
  const { name, price } = req.body;
  if (!id || !name || !price) {
    return res.status(400).json({ error: "All fields required" });
  }
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  const oldProduct = products[index];
  const updateProduct = { ...oldProduct, name, price };
  products[index] = updateProduct;

  res.status(200).json("Product is updated sucessfully");
});
app.patch("/product/:id", auth, isAdmin, (req, res) => {
  const id = req.params.id;
  const { name, price } = req.body;

  if (!id) {
    return res.status(400).json({ error: "Product ID is required" });
  }

  const index = products.findIndex((p) => p.id == id);
  console.log(products);

  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  const oldProduct = products[index];

  const updatedProduct = {
    ...oldProduct,
    ...(name && { name }),
    ...(price && { price }),
  };

  products[index] = updatedProduct;

  res
    .status(200)
    .json({ message: "Product updated successfully", product: updatedProduct });
});

app.delete("/product/:id", auth, isAdmin, (req, res) => {
  const id = req.params.id;
  const product = products.find((product) => product.id === id);

  if (!product) {
    return res.status(404).json({ error: "product not found" });
  }

  products = products.filter((product) => product.id !== id);
  res.status(200).json({ message: "deleted", deleted: product });
});

app.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.clearCookie("role");
  res.status(200).json({ message: "Logged out " });
});

app.use((_req, res) => {
  res.status(404).json({ error: "Route not Found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(PORT, () => {
  console.log("Server is running on port number ", PORT);
});
