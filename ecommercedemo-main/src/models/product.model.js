import { Schema, model } from "mongoose";
import dotenv from 'dotenv';
dotenv.config();

const productSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minLength: [3, "Too Short product Name"],
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      required: false,
    },
    brand: {
      type: String,
      required: false,
    },
    category: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    new: {
      type: Boolean,
      default: false,
    },
    sale: {
      type: Boolean,
      default: false,
    },
    discount: {
      type: Number,
      default: 0,
      min: 0,
    },
    imgCover: {
      type: String,
    },
    variants: [
      {
        // id: { type: String, required: false },
        sku: { type: String, required: false },
        size: { type: String, required: false },
        color: { type: String, required: false },
        image_id: { type: Number, required: true },
        __typename: { type: String, default: "VariantType" },
      },
    ],
    images: [String],
    __typename: {
      type: String,
      default: "Product",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

productSchema.post('init', function (doc) {
  if (doc.imgCover && !doc.imgCover.startsWith('http')) {
    doc.imgCover = `${process.env.UPLOADS_FOLDER}products/${doc.imgCover}`;
  }
  if (doc.images && doc.images.length > 0) {
    doc.images = doc.images.map((img) => {
      if (typeof img === 'string' && !img.startsWith('http')) {
        return `${process.env.UPLOADS_FOLDER}products/${img}`;
      }
      return img;
    });
  }
});



export const productModel = model("product", productSchema);

