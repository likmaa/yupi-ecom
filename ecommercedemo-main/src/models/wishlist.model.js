import { Schema, model } from "mongoose";

const wishlistSchema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      // References SQL Server Users.Id
    },
    products: [{
      type: Schema.Types.ObjectId,
      ref: "product"
    }]
  },
  { timestamps: true }
);

export const wishlistModel = model("wishlist", wishlistSchema);