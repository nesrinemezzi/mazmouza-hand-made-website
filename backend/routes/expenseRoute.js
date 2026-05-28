import express from "express";

import {
  createExpense,
  getExpenses,
  getSingleExpense,
  updateExpense,
  deleteExpense,
} from "../controllers/expenseController.js";

const router = express.Router();

router.post("/", createExpense);
router.get("/", getExpenses);
router.get("/:id", getSingleExpense);
router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);

export default router;
