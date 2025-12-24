import mongoose, { model } from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  Image: {
    type: String,
  },
  isPublish: {
    type: Boolean,
    default: false,
  },
}, { timestamps: { createdAt: 'date', updatedAt: 'updatedAt' } });

postSchema.post('init', function (doc) {
  if (doc.Image) {
    doc.Image = `${process.env.UPLOADS_FOLDER}post/${doc.Image}`;
  }
});
const Post = model("Post", postSchema);
export default Post;