import express from "express";
import * as category from "../modules/category/category.controller.js";
import subCategoryRouter from "./subcategory.routes.js";
import {
  addCategoryValidation,
  deleteCategoryValidation,
  updateCategoryValidation,
} from "../modules/category/category.validation.js";
import { validate } from "../middlewares/validate.js";
import { uploadSingleFile, handleBase64Image } from "../multer/multer.js";
import { verifyTokenMongo } from "../modules/auth/auth.controller.js";
const categoryRouter = express.Router();

categoryRouter.use("/:categoryId/subcategories", subCategoryRouter);

categoryRouter
  .route("/")
  .post(
    verifyTokenMongo,
    // allowedTo("admin"),
    uploadSingleFile("Image", "category"),
    (req, res, next) => handleBase64Image(req, res, next, "category"),
    validate(addCategoryValidation),
    category.addCategory
  )
  .get(category.getAllCategories);

categoryRouter
  .route("/:id")
  .put(
    verifyTokenMongo,
    // allowedTo("admin"),
    uploadSingleFile("Image", "category"),
    (req, res, next) => handleBase64Image(req, res, next, "category"),
    // uploadSingleFile("category"),
    validate(updateCategoryValidation),
    category.updateCategory
  )
  .delete(
    verifyTokenMongo,
    // allowedTo("admin"),
    validate(deleteCategoryValidation),
    category.deleteCategory
  );

export default categoryRouter;
