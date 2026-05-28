import mongoose from "mongoose";

const bestSellerSchema = new mongoose.Schema({
  products: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
    },
  ],
});

const bestSellerModel =
  mongoose.models.BestSeller || mongoose.model("BestSeller", bestSellerSchema);

export default bestSellerModel;
