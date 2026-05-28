import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

import TableContainer from "../components/tables/TableContainer";
import FormModal from "../components/forms/FormModal";
import backendUrl from "../config/api";

function Expenses() {
  const [expenses, setExpenses] = useState([]);

  const [openModal, setOpenModal] = useState(false);

  const [itemName, setItemName] = useState("");
  const [montant, setMontant] = useState("");
  const [category, setCategory] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState(null);

  const [deleteModal, setDeleteModal] = useState(false);
  const [expenseToDelete, setExpenseToDelete] = useState(null);

  const [categoryFilter, setCategoryFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const fetchExpenses = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/expense`);

      if (response.data.success) {
        setExpenses(response.data.expenses);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmitExpense = async (e) => {
    e.preventDefault();

    try {
      let response;

      if (isEditing) {
        response = await axios.put(
          `${backendUrl}/api/expense/${selectedExpense._id}`,
          {
            itemName,
            montant,
            category,
          },
        );
      } else {
        response = await axios.post(`${backendUrl}/api/expense/`, {
          itemName,
          montant,
          category,
        });
      }

      if (response.data.success) {
        fetchExpenses();

        setOpenModal(false);

        setIsEditing(false);

        setSelectedExpense(null);

        setItemName("");

        setMontant("");

        setCategory("");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Expenses</h1>
        </div>

        <button
          className="btn btn-info"
          onClick={() => {
            setIsEditing(false);

            setSelectedExpense(null);
            setOpenModal(true);
            setItemName("");
            setMontant("");
            setCategory("");
          }}
        >
          + Add Expense
        </button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <select
            className="select select-bordered"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All Categories</option>

            <option value="Raw Material">Raw Material</option>

            <option value="Packaging">Packaging</option>

            <option value="Gifts">Gifts</option>

            <option value="Other">Other</option>
          </select>

          <input
            type="month"
            className="input input-bordered"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />
        </div>

        <div>
          {
            expenses.filter((expense) => {
              const categoryMatch =
                !categoryFilter || expense.category === categoryFilter;

              let dateMatch = true;

              if (dateFilter) {
                const expenseDate = new Date(expense.createdAt);

                const formattedDate =
                  expenseDate.getFullYear() +
                  "-" +
                  String(expenseDate.getMonth() + 1).padStart(2, "0");

                dateMatch = formattedDate === dateFilter;
              }

              return categoryMatch && dateMatch;
            }).length
          }{" "}
          Expenses
        </div>
      </div>
      <TableContainer>
        <thead>
          <tr>
            <th>Item Name</th>

            <th>Montant</th>

            <th>Category</th>

            <th>Date</th>

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {expenses
            .filter((expense) => {
              const categoryMatch =
                !categoryFilter || expense.category === categoryFilter;

              let dateMatch = true;

              if (dateFilter) {
                const expenseDate = new Date(expense.createdAt);

                const formattedDate =
                  expenseDate.getFullYear() +
                  "-" +
                  String(expenseDate.getMonth() + 1).padStart(2, "0");

                dateMatch = formattedDate === dateFilter;
              }

              return categoryMatch && dateMatch;
            })
            .map((expense) => (
              <tr key={expense._id}>
                <td className="font-medium">{expense.itemName}</td>

                <td>{Number(expense.montant).toFixed(3)} DT</td>

                <td>
                  <div className="max-w-xs">{expense.category}</div>
                </td>

                <td>{new Date(expense.createdAt).toLocaleDateString()}</td>

                <td>
                  <div className="flex gap-2">
                    <button
                      className="btn btn-outline btn-info btn-sm"
                      onClick={() => {
                        setIsEditing(true);

                        setSelectedExpense(expense);

                        setItemName(expense.itemName);
                        setMontant(expense.montant);
                        setCategory(expense.category);

                        setOpenModal(true);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-outline btn-secondary btn-sm"
                      onClick={() => {
                        setExpenseToDelete(expense);

                        setDeleteModal(true);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </TableContainer>
      <FormModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        title={isEditing ? "Edit Expense" : "Add Expense"}
      >
        <form className="space-y-6" onSubmit={handleSubmitExpense}>
          <div>
            <label className="label">Item Name</label>

            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Enter item name"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
            />
          </div>

          <div>
            <label className="label">Montant</label>

            <input
              type="number"
              className="input input-bordered w-full"
              placeholder="Enter montant"
              value={montant}
              onChange={(e) => setMontant(e.target.value)}
            />
          </div>

          <div>
            <label className="label">Category</label>

            <select
              className="select select-bordered w-full"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select category</option>

              <option value="Raw Material">Raw Material</option>

              <option value="Packaging">Packaging</option>

              <option value="Gifts">Gifts</option>

              <option value="Other">Other</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              className="btn"
              onClick={() => setOpenModal(false)}
            >
              Cancel
            </button>

            <button type="submit" className="btn btn-info">
              {isEditing ? "Update Expense" : "Save Expense"}
            </button>
          </div>
        </form>
      </FormModal>
      <FormModal
        isOpen={deleteModal}
        onClose={() => setDeleteModal(false)}
        title="Delete Expense"
      >
        <div className="space-y-6">
          <p className="text-base">
            Are you sure you want to delete this expense?
          </p>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="btn"
              onClick={() => setDeleteModal(false)}
            >
              Cancel
            </button>

            <button
              type="button"
              className="btn btn-error"
              onClick={async () => {
                try {
                  const response = await axios.delete(
                    `${backendUrl}/api/expense/${expenseToDelete._id}`,
                  );

                  if (response.data.success) {
                    fetchExpenses();

                    setDeleteModal(false);

                    setExpenseToDelete(null);
                  }
                } catch (error) {
                  console.log(error);
                }
              }}
            >
              Delete
            </button>
          </div>
        </div>
      </FormModal>
    </div>
  );
}

export default Expenses;
