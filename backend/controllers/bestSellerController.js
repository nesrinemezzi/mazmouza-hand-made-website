import bestSellerModel from "../models/bestSellerModel.js";

export const getBestSellers = async (req, res) => {
  try {
    const bestSeller = await bestSellerModel.findOne().populate("products");

    res.json({
      success: true,
      bestSeller,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export const updateBestSellers = async (req, res) => {
  try {
    const { products } = req.body;

    let bestSeller = await bestSellerModel.findOne();

    if (!bestSeller) {
      bestSeller = await bestSellerModel.create({
        products,
      });
    } else {
      bestSeller.products = products;

      await bestSeller.save();
    }

    res.json({
      success: true,
      bestSeller,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};
