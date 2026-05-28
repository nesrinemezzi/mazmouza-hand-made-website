import settingsModel from "../models/settingsModel.js";

// GET SETTINGS
export const getSettings = async (req, res) => {
  try {
    let settings = await settingsModel.findOne();

    if (!settings) {
      settings = await settingsModel.create({});
    }

    res.json({
      success: true,
      settings,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE SETTINGS
export const updateSettings = async (req, res) => {
  try {
    let settings = await settingsModel.findOne();

    if (!settings) {
      settings = await settingsModel.create({});
    }

    settings.shippingFee = req.body.shippingFee;
    settings.discountCode = req.body.discountCode;
    settings.discountPercent = req.body.discountPercent;

    await settings.save();

    res.json({
      success: true,
      settings,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};
