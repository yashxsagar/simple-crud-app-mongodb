import express from "express";
import {
  getProducts,
  addProduct,
  getProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

const app = express();
const router = app.router;

router.get("/", getProducts);

// Add a product
router.post("/", addProduct);

// api to view all objects/products in products table/collection

// Api to get a single product -->

router.get("/:id", getProduct);

// Update a given product by it's id

router.patch("/:id", updateProduct);

// app.get("/users", (req, res) => {
//     res.send(
//         `<html><h1 style="color:salmon; font-family:sans-serif">Welcome Yash!</h1></html>`
//     );
// });

// api to delete a product by it's supplied id

router.delete("/:id", deleteProduct);

export const productRouter = router;
