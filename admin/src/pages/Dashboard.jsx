import React from "react";
import { FaEdit } from "react-icons/fa";
import { useState, useEffect } from "react";
import axios from "axios";

import backendUrl from "../config/api";
import FormModal from "../components/forms/FormModal";

function Dashboard() {
  const [shippingFee, setShippingFee] = useState("");
  const [discountCode, setDiscountCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");

  const [bestSellers, setBestSellers] = useState([]);

  const [products, setProducts] = useState([]);

  const [bestSellerInputs, setBestSellerInputs] = useState(["", "", "", ""]);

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

  const fetchBestSeller = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/bestSeller`);

      if (response.data.success) {
        setBestSellers(response.data.bestSeller.products);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchSettings = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/settings`);

      if (response.data.success) {
        setShippingFee(response.data.settings.shippingFee);
        setDiscountCode(response.data.settings.discountCode);
        setDiscountPercent(response.data.settings.discountPercent);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchSettings();
    fetchBestSeller();
    fetchProducts();
  }, []);

  const [openModal, setOpenModal] = useState(false);

  const [modalTitle, setModalTitle] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [editingField, setEditingField] = useState("");

  const handleOpenModal = (field) => {
    setEditingField(field);

    if (field === "shippingFee") {
      setModalTitle("Edit Shipping Fee");
      setInputValue(shippingFee);
    }

    if (field === "discountCode") {
      setModalTitle("Edit Discount Code");
      setInputValue(discountCode);
    }

    if (field === "discountPercent") {
      setModalTitle("Edit Discount Percent");
      setInputValue(discountPercent);
    }
    if (field === "bestSeller") {
      setModalTitle("Edit Best Sellers");

      setBestSellerInputs([
        bestSellers[0]?._id || "",
        bestSellers[1]?._id || "",
        bestSellers[2]?._id || "",
        bestSellers[3]?._id || "",
      ]);
    }

    setOpenModal(true);
  };

  const handleSave = async () => {
    try {
      if (
        editingField === "shippingFee" ||
        editingField === "discountCode" ||
        editingField === "discountPercent"
      ) {
        let updatedShippingFee = shippingFee;
        let updatedDiscountCode = discountCode;
        let updatedDiscountPercent = discountPercent;

        if (editingField === "shippingFee") {
          updatedShippingFee = inputValue;
        }

        if (editingField === "discountCode") {
          updatedDiscountCode = inputValue;
        }

        if (editingField === "discountPercent") {
          updatedDiscountPercent = inputValue;
        }

        const response = await axios.put(`${backendUrl}/api/settings`, {
          shippingFee: updatedShippingFee,
          discountCode: updatedDiscountCode,
          discountPercent: updatedDiscountPercent,
        });

        if (response.data.success) {
          setShippingFee(response.data.settings.shippingFee);

          setDiscountCode(response.data.settings.discountCode);

          setDiscountPercent(response.data.settings.discountPercent);
        }
      }

      if (editingField === "bestSeller") {
        await axios.put(`${backendUrl}/api/bestSeller`, {
          products: bestSellerInputs,
        });

        await fetchBestSeller();
      }
      setOpenModal(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-base-100 shadow-md border">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <h2 className="card-title text-lg">Shipping Fees</h2>

              <button
                className="btn btn-sm btn-outline btn-info"
                onClick={() => handleOpenModal("shippingFee")}
              >
                <FaEdit />
              </button>
            </div>

            <p className="text-2xl font-bold mt-4">
              {Number(shippingFee).toFixed(3)} DT
            </p>
          </div>
        </div>

        <div className="card bg-base-100 shadow-md border">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <h2 className="card-title text-lg">Discount Code</h2>

              <button
                className="btn btn-sm btn-outline btn-info"
                onClick={() => handleOpenModal("discountCode")}
              >
                <FaEdit />
              </button>
            </div>

            <p className="text-2xl font-bold mt-4">{discountCode}</p>
          </div>
        </div>

        <div className="card bg-base-100 shadow-md border">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <h2 className="card-title text-lg">Discount Percent</h2>

              <button
                className="btn btn-sm btn-outline btn-info"
                onClick={() => handleOpenModal("discountPercent")}
              >
                <FaEdit />
              </button>
            </div>

            <p className="text-2xl font-bold mt-4">{discountPercent}%</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card bg-base-100 shadow-md border">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <h2 className="card-title text-lg">Best Sellers</h2>

              <button
                className="btn btn-sm btn-outline btn-info"
                onClick={() => handleOpenModal("bestSeller")}
              >
                <FaEdit />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
              {bestSellers.map((product, index) => (
                <div
                  key={product._id}
                  className="flex flex-col items-center text-center"
                >
                  <img
                    src={`${backendUrl}/uploads/${product.image}`}
                    alt={product.name}
                    className="w-24 h-24 object-cover rounded-lg border"
                  />

                  <p className="mt-2 text-sm font-medium truncate w-24">
                    {index + 1}. {product.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <FormModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        title={modalTitle}
      >
        <div className="space-y-6">
          <div>
            {editingField === "bestSeller" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[0, 1, 2, 3].map((index) => (
                  <div key={index}>
                    <label className="label">Best Seller {index + 1}</label>

                    <select
                      className="select select-bordered w-full"
                      value={bestSellerInputs[index] || ""}
                      onChange={(e) => {
                        const updated = [...bestSellerInputs];

                        updated[index] = e.target.value;

                        setBestSellerInputs(updated);
                      }}
                    >
                      <option value="">Select Product</option>

                      {products.map((product) => (
                        <option key={product._id} value={product._id}>
                          {product.name}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="btn"
              onClick={() => setOpenModal(false)}
            >
              Cancel
            </button>

            <button type="button" className="btn btn-info" onClick={handleSave}>
              Save
            </button>
          </div>
        </div>
      </FormModal>
    </div>
  );
}

export default Dashboard;
