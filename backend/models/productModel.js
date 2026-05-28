import mongoose from "mongoose";

const sizeSchema = new mongoose.Schema({
  label: String,
  price: Number,
});

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    type: {
      type: String,
      enum: ["multi_size", "custom_size", "simple"],
      required: true,
    },
    sizes: [sizeSchema],
    price: {
      type: Number,
    },
    description: {
      type: String,
      default: "",
    },

    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);
const productModel =
  mongoose.models.Product || mongoose.model("Product", productSchema);

export default productModel;
