import express from "express";
import * as review from "../modules/review/review.controller.js";
import { validate } from "../middlewares/validate.js";

import { verifyToken} from "../modules/auth/auth.controller.js";
import {
  addReviewValidation,
  deleteReviewValidation,
  getSpecificReviewValidation,
  updateReviewValidation,
} from "../modules/review/review.validation.js";

const reviewRouter = express.Router();

reviewRouter
  .route("/")
  .post(
    verifyToken,
    validate(addReviewValidation),
    review.addReview
  )
  .get(review.getAllReviews);

reviewRouter
  .route("/:id")
  .put(
    verifyToken,
    validate(updateReviewValidation),
    review.updateReview
  )
  .get(validate(getSpecificReviewValidation), review.getSpecificReview)
  .delete(
    verifyToken,
    validate(deleteReviewValidation),
    review.deleteReview
  );

export default reviewRouter;
