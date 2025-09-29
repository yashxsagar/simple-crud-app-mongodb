import express from "express";
import mongoose from "mongoose";
import { product } from "./models/product.model.js";
import { configDotenv } from "dotenv";
import { productRouter } from "./routes/product.route.js";

const app = express();
const Product = product;

configDotenv();

// Middleware configurations
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.send("Healthy!");
});

// Routes
app.use("/api/v1/products", productRouter);

//Ideal way is to 1st connect to the db and then start the express server
mongoose
  .connect(process.env.mongodb_uri)
  .then(() => {
    console.log("Connected to Local MongoDB");
    app.listen(3000, (err) => {
      console.log("Express Server running on PORT 3000");
    });
  })
  .catch((err) => {
    console.log(`Error connecting to MongoDb ${err}`);
  });
