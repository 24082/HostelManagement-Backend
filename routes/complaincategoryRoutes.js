import express from "express";
import {
  createCategory,
  getCategories,
  deleteCategory,
} from "../controllers/complaincategory.controller.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Student can only view
router.get("/", getCategories);

// Admin can add or delete
router.post("/", protect, createCategory);
router.delete("/:id", protect, deleteCategory);

export default router;
