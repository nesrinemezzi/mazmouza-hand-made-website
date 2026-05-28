import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
  {
    shippingFee: {
      type: Number,
      default: 8,
    },

    discountCode: {
      type: String,
      default: "MAZMOUZA10",
    },

    discountPercent: {
      type: Number,
      default: 10,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const settingsModel =
  mongoose.models.Settings || mongoose.model("Settings", settingsSchema);

export default settingsModel;
