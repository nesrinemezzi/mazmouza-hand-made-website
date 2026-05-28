import expenseModel from "../models/ExpenseModel.js";

// CREATE EXPENSE
export const createExpense = async (req, res) => {
  try {
    const { itemName, montant, category } = req.body;

    const newExpense = new expenseModel({
      itemName,
      montant,
      category,
    });

    await newExpense.save();

    res.status(201).json({
      success: true,
      message: "Expense created successfully",
      expense: newExpense,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error creating expense",
    });
  }
};

// GET ALL EXPENSES
export const getExpenses = async (req, res) => {
  try {
    const expenses = await expenseModel.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      expenses,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error fetching expenses",
    });
  }
};

// GET SINGLE EXPENSE
export const getSingleExpense = async (req, res) => {
  try {
    const expense = await expenseModel.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    res.status(200).json({
      success: true,
      expense,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error fetching expense",
    });
  }
};

// UPDATE EXPENSE
export const updateExpense = async (req, res) => {
  try {
    const { itemName, montant, category } = req.body;

    const updatedExpense = await expenseModel.findByIdAndUpdate(
      req.params.id,
      {
        itemName,
        montant,
        category,
      },
      { new: true },
    );

    if (!updatedExpense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Expense updated successfully",
      expense: updatedExpense,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error updating expense",
    });
  }
};

// DELETE EXPENSE
export const deleteExpense = async (req, res) => {
  try {
    const deletedExpense = await expenseModel.findByIdAndDelete(req.params.id);

    if (!deletedExpense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Expense deleted successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error deleting expense",
    });
  }
};
