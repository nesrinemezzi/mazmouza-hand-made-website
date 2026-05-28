import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: true,
      trim: true,
    },

    montant: {
      type: Number,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const expenseModel =
  mongoose.models.Expense || mongoose.model("Expense", expenseSchema);

export default expenseModel;
