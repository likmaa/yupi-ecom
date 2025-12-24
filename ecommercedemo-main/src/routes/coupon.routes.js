import express from "express";
import * as coupon from "../modules/coupon/coupon.controller.js";
import { validate } from "../middlewares/validate.js";
import {
  createCouponValidation,
  deleteCouponValidation,
  getSpecificCouponValidation,
  updateCouponValidation,
} from "../modules/coupon/coupon.validation.js";
import { verifyTokenMongo} from "../modules/auth/auth.controller.js";

const couponRouter = express.Router();

couponRouter
  .route("/")
  .post(
    verifyTokenMongo,
    // allowedTo("user", "admin"),
    validate(createCouponValidation),
    coupon.createCoupon
  )
  .get(coupon.getAllCoupons);

couponRouter
  .route("/:id")
  .put(
    verifyTokenMongo,
    // allowedTo("admin", "user"),
    validate(updateCouponValidation),
    coupon.updateCoupon
  )
  .delete(
    verifyTokenMongo,
    // allowedTo("user", "admin"),
    validate(deleteCouponValidation),
    coupon.deleteCoupon
  )
  .get(validate(getSpecificCouponValidation), coupon.getSpecificCoupon);

export default couponRouter;
