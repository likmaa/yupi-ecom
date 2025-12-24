import express from "express";
import {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
} from "../modules/blogs/postController.js";
import { uploadSingleFile, handleBase64Image } from "../multer/multer.js";
import { verifyToken } from "../modules/auth/auth.controller.js";

const postRouter = express.Router();

postRouter
  .route("/")
  .post(
    verifyToken,
    uploadSingleFile("Image", "post"),
    (req, res, next) => handleBase64Image(req, res, next, "post"),
    createPost
  )
  .get(getPosts);

postRouter
  .route("/:id")
  .get(getPostById)
  .put(
    verifyToken,
    uploadSingleFile("Image", "post"),
    (req, res, next) => handleBase64Image(req, res, next, "post"),
    updatePost
  )
  .delete(verifyToken, deletePost);

export default postRouter;