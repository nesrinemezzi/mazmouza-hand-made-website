import productModel from "../models/productModel.js";
import fs from "fs";

// CREATE
export const createProduct = async (req, res) => {
  try {
    const image = req.file.filename;

    const productData = {
      ...req.body,
      image,
    };
    if (req.body.sizes) {
      productData.sizes = JSON.parse(req.body.sizes);
    }

    const product = await productModel.create(productData);

    res.json({ success: true, product });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// READ ALL
export const getProducts = async (req, res) => {
  try {
    const products = await productModel
      .find()
      .populate("category")
      .sort({ createdAt: -1 });

    res.json({ success: true, products });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// READ ONE
export const getProduct = async (req, res) => {
  try {
    const product = await productModel
      .findById(req.params.id)
      .populate("category");

    res.json({ success: true, product });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// UPDATE
export const updateProduct = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);

    if (!product) {
      return res.json({
        success: false,
        message: "Product not found",
      });
    }

    const updatedData = {
      ...req.body,
    };
    if (req.body.sizes) {
      updatedData.sizes = JSON.parse(req.body.sizes);
    }

    if (req.file) {
      fs.unlink(`uploads/${product.image}`, (err) => {
        if (err) {
          console.log(err);
        }
      });

      updatedData.image = req.file.filename;
    }

    const updatedProduct = await productModel.findByIdAndUpdate(
      req.params.id,
      updatedData,
      {
        new: true,
        runValidators: true,
      },
    );

    res.json({
      success: true,
      product: updatedProduct,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE
export const deleteProduct = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);

    if (!product) {
      return res.json({
        success: false,
        message: "Product not found",
      });
    }

    fs.unlink(`uploads/${product.image}`, (err) => {
      if (err) {
        console.log(err);
      }
    });

    await productModel.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Product deleted",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE AVAILABILITY
export const updateProductAvailability = async (req, res) => {
  try {
    const { available } = req.body;

    const updatedProduct = await productModel.findByIdAndUpdate(
      req.params.id,
      {
        available,
      },
      {
        new: true,
      },
    );

    res.json({
      success: true,
      product: updatedProduct,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};
