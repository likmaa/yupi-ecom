import express from "express";
import * as brand from "../modules/brand/brand.controller.js";
import { validate } from "../middlewares/validate.js";
import {
  addBrandValidation,
  deleteBrandValidation,
  updateBrandValidation,
} from "../modules/brand/brand.validation.js";
import { verifyToken, verifyTokenMongo } from "../modules/auth/auth.controller.js";
import { uploadSingleFile, handleBase64Image } from "../multer/multer.js";

const brandRouter = express.Router();

brandRouter
  .route("/")
  .post(
    verifyTokenMongo,
    // allowedTo("admin"),
    uploadSingleFile("Image", "brand"),
    (req, res, next) => handleBase64Image(req, res, next, "brand"),
    validate(addBrandValidation),
    brand.addBrand
  )
  .get(brand.getAllBrands);

brandRouter
  .route("/:id")
  .put(
    verifyTokenMongo,
    // allowedTo("admin"),
    uploadSingleFile("Image", "brand"),
    (req, res, next) => handleBase64Image(req, res, next, "brand"),
    validate(updateBrandValidation),
    brand.updateBrand
  )
  .delete(
    verifyTokenMongo,
    // allowedTo("admin"),
    validate(deleteBrandValidation),
    brand.deleteBrand
  );

export default brandRouter;