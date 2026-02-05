import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  updateComplaintStatus,
  addComment,
} from "../controllers/complaintController.js";

const router = express.Router();

router.post("/", protect, createComplaint);
router.get("/my", protect, getMyComplaints);
router.get("/", protect, getAllComplaints);
router.put("/:id", protect, updateComplaintStatus);
router.post("/:id/comment", protect, addComment);

export default router;
