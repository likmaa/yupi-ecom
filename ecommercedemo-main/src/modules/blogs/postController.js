import Post from '../../models/post.js';
import { catchAsyncError } from '../../utils/catchAsyncError.js';
import { AppError } from '../../utils/AppError.js';

// Create a new post
const createPost = catchAsyncError(async (req, res, next) => {
  // If file upload is used
  if (req.file && req.file.filename) {
    req.body.Image = req.file.filename;
  }
  // If base64, handleBase64Image middleware already set req.body.Image

  const { title, content, author, isPublish } = req.body;
  const post = new Post({ title, content, author, isPublish, Image: req.body.Image });
  await post.save();
  res.status(201).json({ message: 'success', post });
});

// Get all posts
const getPosts = catchAsyncError(async (req, res, next) => {
  const posts = await Post.find();
  res.status(200).json({ message: 'success', posts });
});

// Get a single post by ID
const getPostById = catchAsyncError(async (req, res, next) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    return next(new AppError('Post not found', 404));
  }
  res.status(200).json({ message: 'success', post });
});

// Update a post by ID
const updatePost = catchAsyncError(async (req, res, next) => {
  if (req.file && req.file.filename) {
    req.body.Image = req.file.filename;
  }
  const { id } = req.params;
  const updateData = { ...req.body };
  const post = await Post.findByIdAndUpdate(id, updateData, { new: true });
  if (!post) {
    return next(new AppError('Post not found', 404));
  }
  res.status(200).json({ message: 'success', post });
});

// Delete a post by ID
const deletePost = catchAsyncError(async (req, res, next) => {
  const post = await Post.findByIdAndDelete(req.params.id);
  if (!post) {
    return next(new AppError('Post not found', 404));
  }
  res.status(200).json({ message: 'Post deleted successfully' });
});

export { createPost, getPosts, getPostById, updatePost, deletePost };