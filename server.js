const express = require("express");
const path = require("path");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.static(path.join(__dirname, "public")));

// Load products from JSON file
const products = JSON.parse(fs.readFileSync(path.join(__dirname, "products.json")));

// Simple API to get products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Home route -> serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Mini ecommerce running on http://localhost:${PORT}`);
});
