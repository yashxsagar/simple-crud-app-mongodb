import { product } from "../models/product.model.js";
import validateProductUpdatePayload from "../util.js";

const Product = product;

export const addProduct = async (req, res) => {
  try {
    const requiredFields = ["name", "quantity", "price"];
    const optionalFields = ["image"];
    const allValidFields = [...requiredFields, ...optionalFields];

    //    check if any of the required fields is missing
    const missingFields = requiredFields.filter((field) => {
      return !(field in req.body);
    });
    console.log(`Missing Fields: ${missingFields}`);

    const invalidFields = Object.keys(req.body).filter((field) => {
      return !allValidFields.includes(field);
    });

    console.log(`Invalid Fields: ${invalidFields}`);

    if (missingFields.length > 0) {
      return res.status(400).json({
        error: "Mandatory Field Missing!",
        missingFields: missingFields,
      });
    }

    if (invalidFields.length > 0) {
      return res.status(400).json({
        error: "Invalid Field(s) supplied!",
        invalidFields,
      });
    }

    const productPayload = {
      name: req.body.name,
      quantity: req.body.quantity,
      price: req.body.price,
      image: (req.body.image && req.body.image) || undefined,
    };
    const product = await Product.create(productPayload);
    res.status(201).json(product);
  } catch (err) {
    res
      .status(500)
      .send({ message: `Error Updating Mongodb Database! - ${err.message}` });
  }
};

export const getProducts = async (req, res) => {
  if (req.body !== undefined) {
    res.status(400).json({ message: "No body required here!" });
  }
  const sortParam = req.query.sort;
  let sortObj = {};
  try {
    if (sortParam) {
      if (sortParam.startsWith("-")) {
        console.log(sortParam);
        if (["name", "quantity", "price"].includes(sortParam.substring(1))) {
          sortObj[sortParam.substring(1)] = -1;
        } else {
          return res
            .status(400)
            .send({ error: "Invalid Sort Criteria", criteria: sortParam });
        }
      } else {
        if (["name", "quantity", "price"].includes(sortParam)) {
          console.log(sortParam);
          sortObj[sortParam] = 1;
        } else {
          return res
            .status(400)
            .send({ error: "Invalid Sort Criteria", criteria: sortParam });
        }
      }
    }
    const products = await Product.find().sort(sortObj);
    res.status(200).json({ products: products });
  } catch (err) {
    res.status(500).json({
      message: `Error retreiving records from products collection: ${err.message}`,
    });
  }
};

export const getProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const product = Product.findById(id);
    if (!product) {
      res.status(404).json({ message: `Invalid product id: ${id} suplied` });
    }
  } catch (err) {
    return res.status(500).json({
      message: `Unable to fetch product with the supplied ${id} from the db: ${err.message}`,
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const updateObj = req.body;

    if (!validateProductUpdatePayload(updateObj)) {
      return res
        .status(400)
        .json({ message: "Invalid Update Product Payload Supplied!" });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      updateObj
    );
    if (!updatedProduct) {
      return res.status(404).json({
        message: `Invalid Product Id ${productId} - Product not found!`,
      });
    }
    res.status(202).json(updatedProduct);
  } catch (error) {
    res.status(500).json({
      message: `Error in updating product in the db: ${error.message}`,
    });
  }
};

export const deleteProduct = async (req, res) => {
  if (req.body != undefined) {
    return res.status(400).json({ message: "Request body needs to be empty" });
  }
  try {
    const { id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);
    console.log(`Deleted Product: ${deletedProduct}`);
    if (!deletedProduct) {
      return res
        .status(404)
        .send({ message: "Invalid Product Id supplied - Product not found!" });
    }
    return res.status(200).json({ message: "Product deleted susccessfully!" });
  } catch (error) {
    res
      .status(500)
      .send(`Unable to delete the product rom DB! - ${error.message}`);
  }
};
