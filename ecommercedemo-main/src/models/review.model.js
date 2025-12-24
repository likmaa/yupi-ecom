import { Schema, model } from "mongoose";

const reviewSchema = new Schema(
  {
    text: {
      type: String,
      trim: true,
      required: true,
    },
    productId: {
      type: Schema.ObjectId,
      ref: "product",
      required: true,
    },
    userId: {
      type: String,
      required: true,
      // References SQL Server Users.Id
    },
    rate: {
      type: Number,
      default: 5,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

// Note: userId now references SQL Server, populate handled in controller

export const reviewModel = model("review", reviewSchema);
