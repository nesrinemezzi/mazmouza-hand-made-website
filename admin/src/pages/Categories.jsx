import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

import TableContainer from "../components/tables/TableContainer";
import FormModal from "../components/forms/FormModal";
import backendUrl from "../config/api";

function Categories() {
  const [categories, setCategories] = useState([]);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/category`);

      if (response.data.success) {
        setCategories(response.data.categories);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);

  const handleSubmitCategory = async (e) => {
    e.preventDefault();

    try {
      let response;

      if (isEditing) {
        response = await axios.put(
          `${backendUrl}/api/category/${selectedCategory._id}`,
          {
            name,
            slug,
            description,
            isActive,
          },
        );
      } else {
        response = await axios.post(`${backendUrl}/api/category`, {
          name,
          slug,
          description,
          isActive,
        });
      }

      if (response.data.success) {
        fetchCategories();

        setOpenModal(false);

        setIsEditing(false);

        setSelectedCategory(null);

        setName("");
        setSlug("");
        setDescription("");
        setIsActive(true);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const [openModal, setOpenModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);

  const [isEditing, setIsEditing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Categories</h1>
        </div>

        <button
          className="btn btn-info"
          onClick={() => {
            setIsEditing(false);

            setSelectedCategory(null);

            setName("");
            setSlug("");
            setDescription("");
            setIsActive(true);

            setOpenModal(true);
          }}
        >
          {" "}
          + Add Category
        </button>
      </div>

      <TableContainer>
        <thead>
          <tr>
            <th>Category</th>

            <th>Slug</th>

            <th>Description</th>

            <th>Active</th>

            <th>Created At</th>

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {categories.map((category) => (
            <tr key={category._id}>
              <td className="font-medium">{category.name}</td>

              <td>
                <div className="max-w-xs">{category.slug}</div>
              </td>

              <td className="max-w-xs truncate">{category.description}</td>

              <td>
                <input
                  type="checkbox"
                  className="toggle toggle-success toggle-sm"
                  checked={category.isActive}
                  onChange={async (e) => {
                    try {
                      const response = await axios.put(
                        `${backendUrl}/api/category/${category._id}`,
                        {
                          ...category,
                          isActive: e.target.checked,
                        },
                      );

                      if (response.data.success) {
                        fetchCategories();
                      }
                    } catch (error) {
                      console.log(error);
                    }
                  }}
                />
              </td>

              <td>{new Date(category.createdAt).toLocaleDateString()}</td>

              <td>
                <div className="flex gap-2">
                  <button
                    className="btn btn-outline btn-info btn-sm"
                    onClick={() => {
                      setIsEditing(true);

                      setSelectedCategory(category);

                      setName(category.name);

                      setSlug(category.slug);

                      setDescription(category.description);

                      setIsActive(category.isActive);

                      setOpenModal(true);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-outline btn-secondary btn-sm "
                    onClick={() => {
                      setCategoryToDelete(category);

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
        title={isEditing ? "Edit Category" : "Add Category"}
      >
        <form className="space-y-6" onSubmit={handleSubmitCategory}>
          <div>
            <label className="label">Catgory name</label>

            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Enter category name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="label">Catgory slug</label>

            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Enter category slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
            />
          </div>
          <div>
            <label className="label">Description</label>

            <textarea
              className="textarea textarea-bordered w-full h-28"
              placeholder="Enter product description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-medium">Available</span>

            <input
              type="checkbox"
              className="toggle toggle-success"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
            />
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
              {isEditing ? "Update Category" : "Save Category"}
            </button>
          </div>
        </form>
      </FormModal>
      <FormModal
        isOpen={deleteModal}
        onClose={() => setDeleteModal(false)}
        title="Delete Product"
      >
        <div className="space-y-6 ">
          <p className="text-base">
            Are you sure you want to delete this category?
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
                    `${backendUrl}/api/category/${categoryToDelete._id}`,
                  );

                  if (response.data.success) {
                    fetchCategories();

                    setDeleteModal(false);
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

export default Categories;
