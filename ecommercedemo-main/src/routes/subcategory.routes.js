import express from "express";
import * as subCategory from "../modules/subcategory/subcategory.controller.js";
import { validate } from "../middlewares/validate.js";
import {
  addSubCategoryValidation,
  deleteSubCategoryValidation,
  updateSubCategoryValidation,
} from "../modules/subcategory/subcategory.validation.js";
import { allowedTo, verifyTokenMongo} from "../modules/auth/auth.controller.js";

const subCategoryRouter = express.Router({ mergeParams: true });

subCategoryRouter
  .route("/")
  .post(
    verifyTokenMongo,
    // allowedTo("admin"),
    validate(addSubCategoryValidation),
    subCategory.addSubCategory
  )
  .get(subCategory.getAllSubCategories);

subCategoryRouter
  .route("/:id")
  .put(
    verifyTokenMongo,
    // allowedTo("admin"),
    validate(updateSubCategoryValidation),
    subCategory.updateSubCategory
  )
  .delete(
    verifyTokenMongo,
    // allowedTo("admin"),
    validate(deleteSubCategoryValidation),
    subCategory.deleteSubCategory
  );

export default subCategoryRouter;
