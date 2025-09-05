import express from "express";
import mongoose from "mongoose";
import Product from "./models/product.model.js";
import productRoute from "./routes/product.route.js"

const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

mongoose
  .connect("mongodb://127.0.0.1:27017/FccCRUDDB")
  .then(() => console.log("Connected to MongoDB!"));

app.listen(3000, () => {
  console.log("Server is Running on Port 3000");
});

app.get("/", (req, res) => {
  res.send("Hello Node Home");
});

 // routes
app.use("/api/products", productRoute)

