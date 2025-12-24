import { Schema, model } from "mongoose";
import dotenv from 'dotenv';
dotenv.config();
const brandSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      lowercase: true,
    },
    Image: {
      type: String,
    },
  },
  { timestamps: true }
);
brandSchema.post('init', function (doc) {
  doc.Image = `${process.env.UPLOADS_FOLDER}brand/${doc.Image}`
  // console.log(doc);

})
export const brandModel = model("brand", brandSchema);
