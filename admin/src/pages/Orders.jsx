import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

import TableContainer from "../components/tables/TableContainer";
import FormModal from "../components/forms/FormModal";
import backendUrl from "../config/api";
import Product from "../../../frontend/src/components/Product/Product";

function Orders() {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const [selectedOrder, setSelectedOrder] = useState(null);

  const [editModalOpen, setEditModalOpen] = useState(false);

  const [editStatus, setEditStatus] = useState("pending");

  const [orders, setorders] = useState([]);

  const handleDeleteOrder = async () => {
    try {
      const response = await axios.delete(
        `${backendUrl}/api/order/${selectedOrder._id}`,
      );

      if (response.data.success) {
        fetchOrders();

        setDeleteModalOpen(false);

        setSelectedOrder(null);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdateStatus = async () => {
    try {
      const response = await axios.put(
        `${backendUrl}/api/order/${selectedOrder._id}`,
        {
          status: editStatus,
        },
      );

      if (response.data.success) {
        fetchOrders();

        setEditModalOpen(false);

        setSelectedOrder(null);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/order`);

      if (response.data.success) {
        setorders(response.data.orders);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "pending":
        return "badge-warning";

      case "confirmed":
        return "badge-info";

      case "processing":
        return "badge-secondary";

      case "shipped":
        return "badge-accent";

      case "delivered":
        return "badge-success";

      case "cancelled":
        return "badge-error";

      default:
        return "badge-ghost";
    }
  };

  const [openModal, setOpenModal] = useState(false);
  const [productList, setProductList] = useState([]);
  const [productCategory, setProductCategory] = useState(null);

  const [selectedProductId, setSelectedProductId] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product`);

      if (response.data.success) {
        const availableProducts = response.data.products.filter(
          (product) => product.available === true,
        );

        setProductList(availableProducts);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const [orderItems, setOrderItems] = useState([
    {
      productId: "",
      product: null,
      size: "",
      dimensions: "",
      quantity: 1,
    },
  ]);

  const totalAmount = orderItems.reduce((total, item) => {
    if (!item.product) return total;

    let price = item.product.price || 0;

    if (item.product.type === "multi_size" && item.size) {
      const selectedSize = item.product.sizes?.find(
        (size) => size.label === item.size,
      );

      price = selectedSize?.price || 0;
    }

    return total + price * Number(item.quantity || 1);
  }, 0);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  const [discountApplied, setDiscountApplied] = useState(false);
  const [shippingFee, setShippingFee] = useState(8);
  const [status, setStatus] = useState("pending");
  const [orderNotes, setOrderNotes] = useState("");

  const handleCreateOrder = async (e) => {
    e.preventDefault();

    try {
      const formattedItems = orderItems.map((item) => {
        let unitPrice = item.product.price || 0;

        if (item.product.type === "multi_size") {
          const selectedSize = item.product.sizes?.find(
            (size) => size.label === item.size,
          );

          unitPrice = selectedSize?.price || 0;
        }

        return {
          product: item.product._id,

          name: item.product.name,

          image: item.product.image,

          quantity: Number(item.quantity),

          size: item.size || "",

          dimensions:
            item.product.type === "custom_size"
              ? {
                  width: Number(item.dimensions.split("x")[0]) || 0,
                  height: Number(item.dimensions.split("x")[1]) || 0,
                }
              : null,

          unitPrice,

          subtotal: unitPrice * Number(item.quantity),
        };
      });

      const orderData = {
        customer: {
          firstName,
          lastName,
          phone,
          city,
        },

        items: formattedItems,

        totalAmount: totalAmount,

        shippingFee: Number(shippingFee),

        discountApplied,

        orderNotes,

        status,
      };

      const response = await axios.post(
        `${backendUrl}/api/order/admin`,
        orderData,
      );

      if (response.data.success) {
        fetchOrders();

        setOpenModal(false);

        console.log("Order created");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const [statusFilter, setStatusFilter] = useState("");
  const [monthFilter, setMonthFilter] = useState("");

  useEffect(() => {
    fetchOrders();
    fetchProducts();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Orders</h1>
        </div>

        <button className="btn btn-info" onClick={() => setOpenModal(true)}>
          + Add Orders
        </button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <select
            className="select select-bordered"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>

            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>

          <input
            type="month"
            className="input input-bordered"
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
          />
        </div>

        <div>
          {
            orders.filter((order) => {
              const statusMatch =
                !statusFilter ||
                order.status?.toLowerCase() === statusFilter.toLowerCase();

              let monthMatch = true;

              if (monthFilter) {
                const orderDate = new Date(order.createdAt);

                const formattedMonth =
                  orderDate.getFullYear() +
                  "-" +
                  String(orderDate.getMonth() + 1).padStart(2, "0");

                monthMatch = formattedMonth === monthFilter;
              }

              return statusMatch && monthMatch;
            }).length
          }{" "}
          Orders
        </div>
      </div>
      <TableContainer>
        <thead>
          <tr>
            <th>Customer</th>

            <th>Phone</th>

            <th>Items</th>

            <th>Total</th>

            <th>Status</th>

            <th>Date</th>

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {orders
            .filter((order) => {
              const statusMatch = statusFilter
                ? order.status === statusFilter
                : true;

              const orderMonth = new Date(order.createdAt)
                .toISOString()
                .slice(0, 7);

              const monthMatch = monthFilter
                ? orderMonth === monthFilter
                : true;

              return statusMatch && monthMatch;
            })
            .map((order) => (
              <tr key={order._id}>
                <td className="font-medium">
                  {order.customer.firstName} {order.customer.lastName}
                </td>

                <td>{order.customer.phone}</td>

                <td>
                  <div className="flex flex-col text-sm">
                    {order.items.map((item, index) => (
                      <span key={index}>
                        {item.name} × {item.quantity}
                      </span>
                    ))}
                  </div>
                </td>

                <td className="font-medium">
                  {Number(order.totalAmount).toFixed(3)} DT
                </td>

                <td>
                  <div className={`badge ${getStatusClass(order.status)}`}>
                    {order.status}
                  </div>
                </td>

                <td>{new Date(order.createdAt).toLocaleDateString()}</td>

                <td>
                  <div className="flex gap-2">
                    <button
                      className="btn btn-outline btn-info btn-sm"
                      onClick={() => {
                        setSelectedOrder(order);

                        setEditStatus(order.status);

                        setEditModalOpen(true);
                      }}
                    >
                      View
                    </button>

                    <button
                      className="btn btn-outline btn-secondary btn-sm"
                      onClick={() => {
                        setSelectedOrder(order);

                        setDeleteModalOpen(true);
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
        title="Add order"
      >
        <form className="space-y-6" onSubmit={handleCreateOrder}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Customer first name</label>

              <input
                type="text"
                className="input input-bordered w-full "
                placeholder="Enter customer first name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
            <div>
              <label className="label">Customer last name</label>

              <input
                type="text"
                className="input input-bordered w-full "
                placeholder="Enter customer last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Customer phone number</label>

              <input
                type="text"
                className="input input-bordered w-full "
                placeholder="Enter customer phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div>
              <label className="label">Customer city</label>

              <input
                type="text"
                className="input input-bordered w-full "
                placeholder="Enter customer city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="label">Items</label>

              <button
                type="button"
                className="btn btn-sm btn-outline btn-info"
                onClick={() =>
                  setOrderItems([
                    ...orderItems,
                    {
                      productId: "",
                      product: null,
                      size: "",
                      dimensions: "",
                      quantity: 1,
                    },
                  ])
                }
              >
                + Add Item
              </button>
            </div>

            {orderItems.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-[1fr_1fr_150px_auto] gap-4 items-end"
              >
                <div>
                  <select
                    className="select select-bordered w-full"
                    value={item.productId}
                    onChange={(e) => {
                      const selectedProduct = productList.find(
                        (product) => product._id === e.target.value,
                      );

                      const updatedItems = [...orderItems];

                      updatedItems[index].productId = e.target.value;

                      updatedItems[index].product = selectedProduct;

                      updatedItems[index].size = "";

                      updatedItems[index].dimensions = "";
                      updatedItems[index].quantity = 1;

                      setOrderItems(updatedItems);
                    }}
                  >
                    <option>Select Product</option>

                    {productList.map((product) => (
                      <option key={product._id} value={product._id}>
                        {product.name}
                      </option>
                    ))}
                  </select>
                </div>

                {item.product?.type === "multi_size" && (
                  <div>
                    <input
                      type="text"
                      className="input input-bordered w-full "
                      placeholder="Enter size"
                      value={item.size || ""}
                      onChange={(e) => {
                        const updatedItems = [...orderItems];

                        updatedItems[index].size = e.target.value.toUpperCase();

                        setOrderItems(updatedItems);
                      }}
                    />
                  </div>
                )}

                {item.product?.type === "custom_size" && (
                  <div>
                    <input
                      type="text"
                      className="input input-bordered w-full"
                      placeholder="Enter dimensions"
                      value={item.dimensions || ""}
                      onChange={(e) => {
                        const updatedItems = [...orderItems];

                        updatedItems[index].dimensions = e.target.value;

                        setOrderItems(updatedItems);
                      }}
                    />
                  </div>
                )}

                <div>
                  <input
                    type="number"
                    min="1"
                    className="input input-bordered w-full"
                    placeholder="Quantity"
                    value={item.quantity}
                    onChange={(e) => {
                      const updatedItems = [...orderItems];

                      updatedItems[index].quantity = Number(e.target.value);

                      setOrderItems(updatedItems);
                    }}
                  />
                </div>

                <button
                  type="button"
                  disabled={orderItems.length === 1}
                  className="btn btn-outline btn-error"
                  onClick={() => {
                    const updatedItems = orderItems.filter(
                      (_, i) => i !== index,
                    );

                    setOrderItems(updatedItems);
                  }}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Discount Applied</label>

              <select
                className="select select-bordered w-full"
                value={discountApplied.toString()}
                onChange={(e) => setDiscountApplied(e.target.value === "true")}
              >
                <option value="false">No</option>

                <option value="true">Yes</option>
              </select>
            </div>

            <div>
              <label className="label">Delivery Fees</label>

              <input
                type="number"
                className="input input-bordered w-full"
                value={shippingFee}
                onChange={(e) => setShippingFee(Number(e.target.value))}
                placeholder="Enter delivery fees"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Total</label>

              <input
                type="text"
                className="input input-bordered w-full"
                value={`${Number(totalAmount).toFixed(3)} DT`}
                readOnly
              />
            </div>
            <div>
              <label className="label">Status</label>

              <select
                className="select select-bordered w-full"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="pending">Pending</option>

                <option value="confirmed">Confirmed</option>

                <option value="processing">Processing</option>

                <option value="shipped">Shipped</option>

                <option value="delivered">Delivered</option>

                <option value="cancelled">Cancelled</option>
              </select>
            </div>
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
              Save Order
            </button>
          </div>
        </form>
      </FormModal>
      <FormModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Order Details"
      >
        {selectedOrder && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="font-bold text-lg">Customer Information</h2>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-semibold">First Name:</span>{" "}
                  {selectedOrder.customer.firstName}
                </div>

                <div>
                  <span className="font-semibold">Last Name:</span>{" "}
                  {selectedOrder.customer.lastName}
                </div>

                <div>
                  <span className="font-semibold">Phone:</span>{" "}
                  {selectedOrder.customer.phone}
                </div>

                <div>
                  <span className="font-semibold">City:</span>{" "}
                  {selectedOrder.customer.city}
                </div>

                <div>
                  <span className="font-semibold">Address:</span>{" "}
                  {selectedOrder.customer?.address}
                </div>

                <div>
                  <span className="font-semibold">Postal code:</span>{" "}
                  {selectedOrder.customer?.postalCode}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="font-bold text-lg">Order Items</h2>

              {selectedOrder.items.map((item, index) => (
                <div
                  key={index}
                  className="border rounded-xl p-4 flex justify-between items-center"
                >
                  <div className="space-y-1">
                    <p className="font-semibold">{item.name}</p>

                    <p className="text-sm">Quantity: {item.quantity}</p>

                    {item.size && <p className="text-sm">Size: {item.size}</p>}

                    {item.dimensions && (
                      <p className="text-sm">
                        Dimensions: {item.dimensions.width} ×{" "}
                        {item.dimensions.height}
                      </p>
                    )}
                  </div>

                  <div className="font-semibold">
                    {Number(item.subtotal).toFixed(3)} DT
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Shipping Fee</label>

                <input
                  type="text"
                  className="input input-bordered w-full"
                  value={`${selectedOrder.shippingFee} DT`}
                  readOnly
                />
              </div>

              <div>
                <label className="label">Total</label>

                <input
                  type="text"
                  className="input input-bordered w-full"
                  value={`${Number(selectedOrder.totalAmount).toFixed(3)} DT`}
                  readOnly
                />
              </div>
            </div>

            <div>
              <label className="label">Order Notes</label>

              <textarea
                className="textarea textarea-bordered w-full"
                value={selectedOrder.orderNotes || "No notes"}
                readOnly
              />
            </div>

            <div>
              <label className="label">Update Status</label>

              <select
                className="select select-bordered w-full"
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value)}
              >
                <option value="pending">Pending</option>

                <option value="confirmed">Confirmed</option>

                <option value="processing">Processing</option>

                <option value="shipped">Shipped</option>

                <option value="delivered">Delivered</option>

                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            {/* ACTIONS */}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                className="btn"
                onClick={() => setEditModalOpen(false)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="btn btn-info"
                onClick={handleUpdateStatus}
              >
                Save Changes
              </button>
            </div>
          </div>
        )}
      </FormModal>
      <FormModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Order"
      >
        <div className="space-y-6">
          <p>Are you sure you want to delete this order ?</p>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="btn"
              onClick={() => setDeleteModalOpen(false)}
            >
              Cancel
            </button>

            <button
              type="button"
              className="btn btn-error"
              onClick={handleDeleteOrder}
            >
              Delete
            </button>
          </div>
        </div>
      </FormModal>
    </div>
  );
}

export default Orders;
