import Complaint from "../models/Complaint.js";

// Create complaint
export const createComplaint = async (req, res) => {
  const { title, description, category, imageUrl } = req.body;
  try {
    const complaint = await Complaint.create({
      user: req.user._id,
      title,
      description,
      category,
      imageUrl,
    });
    res.status(201).json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get logged-in user complaints
export const getMyComplaints = async (req, res) => {
  const complaints = await Complaint.find({ user: req.user._id });
  res.json(complaints);
};

// Get all complaints (Admin)
export const getAllComplaints = async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  const complaints = await Complaint.find().populate("user", "name email");
  res.json(complaints);
};

// Update complaint status (Admin)
export const updateComplaintStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const complaint = await Complaint.findById(id);
  if (!complaint) return res.status(404).json({ message: "Not found" });
  complaint.status = status || complaint.status;
  await complaint.save();
  res.json(complaint);
};

// Add comment
export const addComment = async (req, res) => {
  const { id } = req.params;
  const { text } = req.body;
  const complaint = await Complaint.findById(id);
  if (!complaint) return res.status(404).json({ message: "Not found" });

  complaint.comments.push({ user: req.user._id, text });
  await complaint.save();
  res.json(complaint);
};
