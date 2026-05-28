import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

import TableContainer from "../components/tables/TableContainer";
import FormModal from "../components/forms/FormModal";
import backendUrl from "../config/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [currentImageName, setCurrentImageName] = useState("");
  const [fileInputKey, setFileInputKey] = useState(Date.now());

  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [available, setAvailable] = useState(true);
  const [productType, setProductType] = useState("simple");
  const [sizes, setSizes] = useState([
    {
      label: "",
      price: "",
    },
  ]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product`);

      if (response.data.success) {
        setProducts(response.data.products);
      }
    } catch (error) {
      console.log(error);
    }
  };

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

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    if (!image) {
      alert("Please select an image");

      return;
    }

    try {
      const formData = new FormData();

      formData.append("name", name);

      formData.append("image", image);

      formData.append("category", category);

      formData.append("type", productType);

      formData.append("description", description);

      formData.append("available", available);

      if (productType === "multi_size") {
        formData.append("sizes", JSON.stringify(sizes));
      } else {
        formData.append("price", price);
      }

      const response = await axios.post(`${backendUrl}/api/product`, formData);

      if (response.data.success) {
        fetchProducts();

        setOpenModal(false);
        setImage(null);
        setCurrentImageName("");
        setFileInputKey(Date.now());
        console.log("product created");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const [openModal, setOpenModal] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [deleteModal, setDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  const renderPrice = (product) => {
    if (product.type === "multi_size") {
      return (
        <div className="flex flex-col text-sm">
          {product.sizes.map((size, index) => (
            <span key={`${size.label}-${index}`}>
              {size.label}: {Number(size.price).toFixed(3)} DT
            </span>
          ))}
        </div>
      );
    }

    if (product.type === "custom_size") {
      return (
        <span className="text-sm">{Number(product.price).toFixed(3)} DT</span>
      );
    }

    return (
      <span className="text-sm">{Number(product.price).toFixed(3)} DT</span>
    );
  };

  const [isEditing, setIsEditing] = useState(false);

  const handleUpdateProduct = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", name);

      formData.append("category", category);

      formData.append("type", productType);

      formData.append("description", description);

      formData.append("available", available);

      if (image) {
        formData.append("image", image);
      }

      if (productType === "multi_size") {
        formData.append("sizes", JSON.stringify(sizes));
      } else {
        formData.append("price", price);
      }

      const response = await axios.put(
        `${backendUrl}/api/product/${selectedProduct._id}`,
        formData,
      );

      if (response.data.success) {
        fetchProducts();

        setOpenModal(false);

        setSelectedProduct(null);
        setImage(null);
        setCurrentImageName("");
        setFileInputKey(Date.now());

        console.log("product updated");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();

    fetchCategories();
  }, []);

  const [categoryFilter, setCategoryFilter] = useState("all");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      categoryFilter === "all"
        ? true
        : product.category?._id === categoryFilter;

    const availabilityMatch =
      availabilityFilter === "all"
        ? true
        : availabilityFilter === "available"
          ? product.available
          : !product.available;

    return categoryMatch && availabilityMatch;
  });
  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Products</h1>
          </div>

          <button
            className="btn btn-info"
            onClick={() => {
              setIsEditing(false);

              setName("");
              setImage(null);
              setCurrentImageName("");
              setCategory("");
              setPrice("");
              setDescription("");
              setAvailable(true);
              setProductType("simple");

              setSizes([
                {
                  label: "",
                  price: "",
                },
              ]);

              setOpenModal(true);
            }}
          >
            + Add Product
          </button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-3">
            <select
              className="select select-bordered"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">All Categories</option>

              {categories.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                </option>
              ))}
            </select>

            <select
              className="select select-bordered"
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
            >
              <option value="all">All Products</option>

              <option value="available">In stock</option>

              <option value="unavailable">Out of stock</option>
            </select>
          </div>

          <div>{filteredProducts.length} Products</div>
        </div>
        <TableContainer>
          <thead>
            <tr>
              <th>Image</th>

              <th>Name</th>

              <th>Category</th>

              <th>Type</th>

              <th>Price / Sizes</th>

              <th>Available</th>

              <th>Created At</th>

              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product._id}>
                <td>
                  <img
                    src={`${backendUrl}/uploads/${product.image}`}
                    alt={product.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                </td>

                <td className="font-medium max-w-[200px] truncate">
                  {product.name}
                </td>

                <td>
                  <div className="max-w-xs">{product.category?.name}</div>
                </td>

                <td>
                  <div className="max-w-xs">{product.type}</div>
                </td>

                <td>{renderPrice(product)}</td>

                <td>
                  <input
                    type="checkbox"
                    className="toggle toggle-success toggle-sm"
                    checked={product.available}
                    onChange={async (e) => {
                      const newValue = e.target.checked;

                      setProducts((prevProducts) =>
                        prevProducts.map((item) =>
                          item._id === product._id
                            ? { ...item, available: newValue }
                            : item,
                        ),
                      );

                      try {
                        await axios.put(
                          `${backendUrl}/api/product/${product._id}/availability`,
                          {
                            available: newValue,
                          },
                        );
                      } catch (error) {
                        console.log(error);

                        setProducts((prevProducts) =>
                          prevProducts.map((item) =>
                            item._id === product._id
                              ? { ...item, available: !newValue }
                              : item,
                          ),
                        );
                      }
                    }}
                  />
                </td>

                <td>{new Date(product.createdAt).toLocaleDateString()}</td>

                <td>
                  <div className="flex gap-2">
                    <button
                      className="btn btn-outline btn-info btn-sm"
                      onClick={() => {
                        setIsEditing(true);

                        setSelectedProduct(product);

                        setName(product.name);

                        setCategory(product.category?._id || "");

                        setProductType(product.type);

                        setDescription(product.description);

                        setAvailable(product.available);

                        if (product.type === "multi_size") {
                          setSizes(product.sizes);
                          setPrice("");
                        } else {
                          setPrice(product.price || "");

                          setSizes([
                            {
                              label: "",
                              price: "",
                            },
                          ]);
                        }

                        setOpenModal(true);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-outline btn-secondary btn-sm "
                      onClick={() => {
                        setProductToDelete(product);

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
      </div>
      <FormModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        title={isEditing ? "Edit Product" : "Add Product"}
      >
        <form
          className="space-y-6"
          onSubmit={isEditing ? handleUpdateProduct : handleCreateProduct}
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Product Name</label>

              <input
                type="text"
                className="input input-bordered w-full "
                placeholder="Enter product name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="label">Product Image</label>

              <input
                key={fileInputKey}
                type="file"
                className="file-input file-input-bordered w-full"
                onChange={(e) => setImage(e.target.files[0])}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Category</label>

              <select
                className="select select-bordered w-full"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Product Type</label>

              <select
                className="select select-bordered w-full"
                value={productType}
                onChange={(e) => setProductType(e.target.value)}
              >
                <option>simple</option>

                <option>multi_size</option>

                <option>custom_size</option>
              </select>
            </div>
          </div>
          {productType === "multi_size" ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="label">Sizes & Prices</label>

                <button
                  type="button"
                  className="btn btn-sm btn-outline btn-info"
                  onClick={() =>
                    setSizes([
                      ...sizes,
                      {
                        label: "",
                        price: "",
                      },
                    ])
                  }
                >
                  + Add Size
                </button>
              </div>

              {sizes.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[1fr_1fr_auto] gap-4"
                >
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    placeholder="Size"
                    value={item.label}
                    onChange={(e) => {
                      const updatedSizes = [...sizes];

                      updatedSizes[index].label = e.target.value;

                      setSizes(updatedSizes);
                    }}
                  />

                  <input
                    type="number"
                    className="input input-bordered w-full"
                    placeholder="Price"
                    value={item.price}
                    onChange={(e) => {
                      const updatedSizes = [...sizes];

                      updatedSizes[index].price = e.target.value;

                      setSizes(updatedSizes);
                    }}
                  />

                  <button
                    disabled={sizes.length === 1}
                    type="button"
                    className="btn btn-outline btn-error"
                    onClick={() => {
                      const updatedSizes = sizes.filter((_, i) => i !== index);

                      setSizes(updatedSizes);
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div>
              <label className="label">Price</label>

              <input
                type="number"
                className="input input-bordered w-full"
                placeholder="Enter product price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
          )}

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
              checked={available}
              onChange={(e) => setAvailable(e.target.checked)}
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
              {isEditing ? "Update Product" : "Save Product"}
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
            Are you sure you want to delete this product?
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
                    `${backendUrl}/api/product/${productToDelete._id}`,
                  );

                  if (response.data.success) {
                    fetchProducts();

                    setDeleteModal(false);

                    setProductToDelete(null);

                    console.log("product deleted");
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
    </>
  );
}

export default Products;
