import mongoose from "mongoose";

const productSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product Name is required!"],
    },
    quantity: {
      type: Number,
      required: [
        true,
        "Please provide the quantity for the product if more than 0",
      ],
      default: 0,
    },
    price: {
      type: Number,
      required: true,
      default: 0.0,
    },
    image: {
      type: String,
      required: false,
    },
  },
  { timestamps: true }
);

export const product = mongoose.model("Product", productSchema);
