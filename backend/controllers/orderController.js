import orderModel from "../models/orderModel.js";
import productModel from "../models/productModel.js";

// CREATE ORDER
export const createOrder = async (req, res) => {
  try {
    const {
      customer,
      cartItems,
      shippingFee = 0,
      discountApplied = false,
      orderNotes = "",
    } = req.body;

    let orderItems = [];
    let totalAmount = 0;

    for (const key in cartItems) {
      const item = cartItems[key];

      const [productId, extra] = key.split("-");

      const product = await productModel.findById(productId);

      if (!product) continue;

      let unitPrice = product.price || 0;

      if (product.type === "multi_size") {
        const selectedSize = product.sizes.find((size) => size.label === extra);

        unitPrice = selectedSize?.price || 0;
      }

      const subtotal = unitPrice * item.qty;

      totalAmount += subtotal;

      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.image,
        quantity: item.qty,
        size: item.size || "",
        dimensions: item.dimensions || null,
        unitPrice,
        subtotal,
      });
    }

    totalAmount += shippingFee;

    const order = await orderModel.create({
      customer,
      items: orderItems,
      totalAmount,
      shippingFee,
      discountApplied,
      orderNotes,
    });

    res.json({
      success: true,
      order,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL ORDERS
export const getOrders = async (req, res) => {
  try {
    const orders = await orderModel.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE ORDER
export const getOrder = async (req, res) => {
  try {
    const order = await orderModel.findById(req.params.id);

    if (!order) {
      return res.json({
        success: false,
        message: "Order not found",
      });
    }

    res.json({
      success: true,
      order,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE ORDER STATUS
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await orderModel.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!order) {
      return res.json({
        success: false,
        message: "Order not found",
      });
    }

    res.json({
      success: true,
      order,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE ORDER
export const deleteOrder = async (req, res) => {
  try {
    const order = await orderModel.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.json({
        success: false,
        message: "Order not found",
      });
    }

    res.json({
      success: true,
      message: "Order deleted",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// ADMIN PANNEL CREATE ORDER
export const adminCreateOrder = async (req, res) => {
  try {
    const {
      customer,
      items,
      totalAmount,
      shippingFee = 0,
      discountApplied = false,
      orderNotes = "",
      status = "pending",
    } = req.body;

    const order = await orderModel.create({
      customer,
      items,
      totalAmount,
      shippingFee,
      discountApplied,
      orderNotes,
      status,
    });

    res.json({
      success: true,
      order,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};
