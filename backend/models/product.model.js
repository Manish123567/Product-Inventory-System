import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    description: String,
    quantity: {
      type: Number,
      required: true,
      min: 0
    },
    categories: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Category" }
    ]
  },
  { timestamps: true }
);

// Indexes for performance
productSchema.index({ name: 1 });
productSchema.index({ categories: 1 });

export default mongoose.model("Product", productSchema);
