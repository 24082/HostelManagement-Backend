import ComplainCategory from "../models/Complaincategory.js";

// ✅ Add new category (Admin only)
export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) return res.status(400).json({ message: "Name is required" });

    const exists = await ComplainCategory.findOne({ name });
    if (exists)
      return res.status(400).json({ message: "Category already exists" });

    const category = await ComplainCategory.create({ name, description });
    res.status(201).json(category);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get all categories (for student dropdown)
export const getCategories = async (req, res) => {
  try {
    const categories = await ComplainCategory.find().sort({ createdAt: -1 });
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Delete a category (Admin only)
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await ComplainCategory.findByIdAndDelete(id);
    res.json({ message: "Category deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
