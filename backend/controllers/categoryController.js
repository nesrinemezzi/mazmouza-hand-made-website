import categoryModel from "../models/categoryModel.js";

// CREATE
export const createCategory = async (req, res) => {
  try {
    const { name, slug, description } = req.body;

    const existing = await categoryModel.findOne({ slug });
    if (existing) {
      return res.json({ success: false, message: "Category already exists" });
    }

    const category = await categoryModel.create({
      name,
      slug,
      description,
    });

    res.json({ success: true, category });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// READ ALL
export const getCategories = async (req, res) => {
  try {
    const categories = await categoryModel.find().sort({ createdAt: -1 });

    res.json({ success: true, categories });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// READ ONE
export const getCategory = async (req, res) => {
  try {
    const category = await categoryModel.findById(req.params.id);

    if (!category) {
      return res.json({ success: false, message: "Category not found" });
    }

    res.json({ success: true, category });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// UPDATE
export const updateCategory = async (req, res) => {
  try {
    const { name, slug, description, isActive } = req.body;

    const category = await categoryModel.findByIdAndUpdate(
      req.params.id,
      { name, slug, description, isActive },
      { new: true },
    );

    res.json({ success: true, category });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// DELETE
export const deleteCategory = async (req, res) => {
  try {
    await categoryModel.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "Category deleted" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
