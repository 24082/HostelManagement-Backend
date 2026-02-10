import Complaint from "../models/Complaint.js";
import ComplainCategory from "../models/Complaincategory.js";

// ✅ Create complaint
export const createComplaint = async (req, res) => {
  const { title, description, category, imageUrl } = req.body;

  try {
    // 1️⃣ Validate category ID
    const categoryExists = await ComplainCategory.findById(category);
    if (!categoryExists) {
      return res.status(400).json({ message: "Invalid category selected" });
    }

    // 2️⃣ Create new complaint
    const complaint = await Complaint.create({
      user: req.user._id,
      title,
      description,
      category, // ObjectId reference to ComplainCategory
      imageUrl,
    });

    // 3️⃣ Populate fields for frontend
    const populatedComplaint = await complaint.populate([
      { path: "user", select: "name email" },
      { path: "category", select: "name" },
    ]);

    res.status(201).json(populatedComplaint);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get logged-in user's complaints
export const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ user: req.user._id })
      .populate("category", "name")
      .sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get all complaints (Admin only)
export const getAllComplaints = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const complaints = await Complaint.find()
      .populate("user", "name email")
      .populate("category", "name")
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Update complaint status (Admin only)
export const updateComplaintStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const complaint = await Complaint.findById(id);
    if (!complaint) return res.status(404).json({ message: "Not found" });

    complaint.status = status || complaint.status;
    await complaint.save();

    const updated = await complaint.populate("category", "name");
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Add comment (User or Admin)
export const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    const complaint = await Complaint.findById(id);
    if (!complaint) return res.status(404).json({ message: "Not found" });

    complaint.comments.push({ user: req.user._id, text });
    await complaint.save();

    const updated = await complaint.populate([
      { path: "user", select: "name" },
      { path: "category", select: "name" },
      { path: "comments.user", select: "name" },
    ]);

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
