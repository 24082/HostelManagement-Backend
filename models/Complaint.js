import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    user: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: true 
    },

    title: { 
      type: String, 
      required: true, 
      trim: true 
    },

    description: { 
      type: String, 
      required: true, 
      trim: true 
    },

    // 🔥 Dynamic category reference
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ComplainCategory",
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved"],
      default: "Pending",
    },

    imageUrl: { type: String },

    comments: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        text: String,
        date: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Complaint", complaintSchema);
