const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/Product");
const Purchase = require("./models/Purchase");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://localhost/ecommerceElegant", { useNewUrlParser: true, useUnifiedTopology: true });

// GET produtos
app.get("/api/products", async (req, res) => {
  const produtos = await Product.find();
  res.json(produtos);
});

// POST novo produto
app.post("/api/products", async (req, res) => {
  // req.body: { bio, photoUrl }
  const novo = new Product(req.body);
  await novo.save();
  res.json(novo);
});

// POST nova compra
app.post("/api/purchase", async (req, res) => {
  // req.body: { nome, endereco, produto, data }
  constCompra = new Purchase(req.body);
  await constCompra.save();
  res.json(constCompra);
});

// GET histórico de compras
app.get("/api/history", async (req, res) => {
  const compras = await Purchase.find();
  res.json(compras);
});

app.listen(5000, () => console.log("Servidor rodando na porta 5000"));