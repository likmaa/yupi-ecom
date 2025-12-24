import express from "express";
import { validate } from "../middlewares/validate.js";
import {
  addToWishListValidation,
  deleteFromWishListValidation,
} from "../modules/wishlist/wishlist.validation.js";
import { allowedTo, verifyToken} from "../modules/auth/auth.controller.js";
import * as wishlist from "../modules/wishlist/wishlist.controller.js";

const wishListRouter = express.Router();

wishListRouter
  .route("/")
  .patch(
    verifyToken,
    // allowedTo("user"),
    validate(addToWishListValidation),
    wishlist.addToWishList
  )
  .delete(
    verifyToken,
    // allowedTo("user"),
    validate(deleteFromWishListValidation),
    wishlist.removeFromWishList
  )
  .get(verifyToken, wishlist.getAllUserWishList);

export default wishListRouter;
