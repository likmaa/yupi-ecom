import { Schema, model } from "mongoose";
import dotenv from 'dotenv';
dotenv.config();

const bannerSliderSchema = new Schema({
  Image: {
    type: String,
    required: true,
  },
  title1: {
    type: String,
    required: true,
  },
  title2: {
    type: String,
    required: true,
  },
  subTitle1: {
    type: String,
    required: true,
  },
  btn: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  topBanner: {
    type: Boolean,
    default: false,
  },
  promotionalBanner: {
    type: Boolean,
    default: false,
  },
  order: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Add image URL transformation
bannerSliderSchema.post("init", function (doc) {
  if (doc.Image) {
    doc.Image = `${process.env.UPLOADS_FOLDER}banner/${doc.Image}`;
  }
});

export const bannerModel = model("banner", bannerSliderSchema);