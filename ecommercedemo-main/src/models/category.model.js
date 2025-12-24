import { Schema, model } from "mongoose";
import dotenv from 'dotenv';
dotenv.config();
const categorySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      minLength: [4, "Too Short"],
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
categorySchema.post('init',function(doc){
  doc.Image = `${process.env.UPLOADS_FOLDER}category/${doc.Image}`
  console.log(doc);

})
export const categoryModel = model("category", categorySchema);
