import express from "express";
import { validate } from "../middlewares/validate.js";

import { allowedTo, verifyToken} from "../modules/auth/auth.controller.js";
import { addProductToCartValidation, removeProductFromCart } from "../modules/cart/cart.validation.js";
import * as cart from "../modules/cart/cart.controller.js";
const cartRouter = express.Router();

cartRouter
  .route("/")
  .post(
    verifyToken,
    // allowedTo("user"),
    cart.addProductToCart
  ).get(
    verifyToken,
    // allowedTo("user"),
    cart.getLoggedUserCart
  )
cartRouter
  .route("/apply-coupon")
  .post(
    verifyToken,
    // allowedTo("user"),
    cart.applyCoupon
  )

cartRouter
  .route("/:id")
  .delete(
    verifyToken,
    // allowedTo("user"),
    cart.removeProductFromCart
  )
  .put(
    verifyToken,
    // allowedTo("user"),
    cart.updateProductQuantity
  );

export default cartRouter;
