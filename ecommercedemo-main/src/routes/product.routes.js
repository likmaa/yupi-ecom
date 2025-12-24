import express from "express";
import * as product from "../modules/product/product.controller.js";
import { validate } from "../middlewares//validate.js";
import {
  addProductValidation,
  deleteProductValidation,
  getSpecificProductValidation,
  updateProductValidation
} from "../modules/product/product.validation.js";
// import {
//   getFilteredProducts,
//   getSpecialProducts
// } from "../modules/product/product.controller.js";
import { verifyToken, verifyTokenMongo } from "../modules/auth/auth.controller.js";
import { uploadMultipleFiles } from "../multer/multer.js";

const productRouter = express.Router();

let arrFields = [
  { name: "images", maxCount: 10 },
];

// Middleware to handle uploaded images intelligently
function handleProductImages(req, res, next) {
  // Only process if there are new files uploaded
  if (req.files?.images && req.files.images.length > 0) {
    req.body.images = req.files.images.map(file => file.filename);
    req.body.imgCover = req.files.images[0].filename;
  }
  // If no new images but variants is a string, parse it
  if (req.body.variants && typeof req.body.variants === 'string') {
    try {
      req.body.variants = JSON.parse(req.body.variants);
    } catch (e) {
      req.body.variants = [];
    }
  }
  next();
}

// Middleware specifically for updates - merges existing and new images
function handleProductUpdateImages(req, res, next) {
  let finalImages = [];
  
  // Parse existingImages if it's a string
  if (req.body.existingImages) {
    if (typeof req.body.existingImages === 'string') {
      try {
        finalImages = JSON.parse(req.body.existingImages);
      } catch (e) {
        finalImages = [];
      }
    } else if (Array.isArray(req.body.existingImages)) {
      finalImages = req.body.existingImages;
    }
  }
  
  // Add new uploaded images
  if (req.files?.images && req.files.images.length > 0) {
    const newImages = req.files.images.map(file => file.filename);
    finalImages = [...finalImages, ...newImages];
    // Set imgCover to first image (existing or new)
    req.body.imgCover = finalImages[0];
  }
  
  // Update images array
  if (finalImages.length > 0) {
    req.body.images = finalImages;
  }
  
  // Clean up existingImages from body as it's not a model field
  delete req.body.existingImages;
  
  // Parse variants if it's a string
  if (req.body.variants && typeof req.body.variants === 'string') {
    try {
      req.body.variants = JSON.parse(req.body.variants);
    } catch (e) {
      req.body.variants = [];
    }
  }
  next();
}



productRouter
  .route("/")
  .post(
    verifyTokenMongo,
    uploadMultipleFiles(arrFields, "products"),
    handleProductImages,
    validate(addProductValidation),
    product.addProduct
  )
  .get(product.getAllProducts);
productRouter
  .route("/special")
  .get(product.getSpecialProducts);

productRouter
  .route("/filter")
  .get(product.getFilteredProducts);

productRouter
  .route("/category/:category")
  .get(product.getProductsByCategory);
productRouter
  .route("/:id")
  .put(
    verifyTokenMongo,
    uploadMultipleFiles(arrFields, "products"),
    handleProductUpdateImages,
    validate(updateProductValidation),
    product.updateProduct
  )
  .delete(
    verifyTokenMongo,
    validate(deleteProductValidation),
    product.deleteProduct
  )
  .get(validate(getSpecificProductValidation), product.getSpecificProduct);

export default productRouter;