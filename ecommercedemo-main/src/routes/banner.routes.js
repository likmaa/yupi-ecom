import express from "express";
import * as banner from "../modules/banners/banner.controller.js";
import { validate } from "../middlewares/validate.js";
import {
  createBannerValidation,
  updateBannerValidation,
  deleteBannerValidation,
} from "../modules/banners/banner.validation.js";
import { verifyTokenMongo } from "../modules/auth/auth.controller.js";
import { uploadSingleFile, handleBase64Image } from "../multer/multer.js";

const bannerRouter = express.Router();

bannerRouter
  .route("/")
  .post(
    verifyTokenMongo,
    // allowedTo("admin"),
    uploadSingleFile("Image", "banner"),
    (req, res, next) => handleBase64Image(req, res, next, "banner"),
    banner.setImageField,
    validate(createBannerValidation),
    banner.addBanner
  )
  .get(banner.getBanners);

bannerRouter
  .route("/:id")
  .put(
    verifyTokenMongo,
    // allowedTo("admin"),
    uploadSingleFile("Image", "banner"),
    (req, res, next) => handleBase64Image(req, res, next, "banner"),
    banner.setImageField,
    validate(updateBannerValidation),
    banner.updateBanner
  )
  .delete(
    verifyTokenMongo,
    // allowedTo("admin"),
    validate(deleteBannerValidation),
    banner.deleteBanner
  );

export default bannerRouter;