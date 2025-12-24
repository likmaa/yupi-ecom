import { catchAsyncError } from "../../utils/catchAsyncError.js";
import { AppError } from "../../utils/AppError.js";
import { deleteOne } from "../../handlers/factor.js";
import { ApiFeatures } from "../../utils/ApiFeatures.js";
import { reviewModel } from "../../models/review.model.js";
import { HybridDatabaseService } from "../../services/HybridDatabaseService.js";

const addReview = catchAsyncError(async (req, res, next) => {
  req.body.userId = req.user._id;
  let isReviewed = await reviewModel.findOne({
    userId: req.user._id,
    productId: req.body.productId,
  });
  if (isReviewed) return next(new AppError("You created a review before", 409));
  
  const addReview = await HybridDatabaseService.createReview(req.body);
  res.status(201).json({ message: "success", addReview });
});

const getAllReviews = catchAsyncError(async (req, res, next) => {
  let apiFeature = new ApiFeatures(reviewModel.find(), req.query)
    .pagination()
    .fields()
    .filteration()
    .search()
    .sort();
  const PAGE_NUMBER = apiFeature.queryString.page * 1 || 1;
  const getAllReviews = await apiFeature.mongooseQuery;
  res
    .status(201)
    .json({ page: PAGE_NUMBER, message: "success", getAllReviews });
});

const getSpecificReview = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  let result = await reviewModel.findById(id);

  !result && next(new AppError("Reveiw was not found", 404));
  result && res.status(200).json({ message: "success", result });
});

const updateReview = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  
  const updateReview = await HybridDatabaseService.updateReview(id, req.user._id, req.body);

  updateReview && res.status(201).json({ message: "success", updateReview });

  !updateReview &&
    next(
      new AppError(
        "Review was not found or you're not authorized to review this project",
        404
      )
    );
});

const deleteReview = deleteOne(reviewModel, "Review");
export {
  addReview,
  getAllReviews,
  getSpecificReview,
  updateReview,
  deleteReview,
};
