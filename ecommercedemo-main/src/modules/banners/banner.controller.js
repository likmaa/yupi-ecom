import {bannerModel} from "../../models/banner.model.js";
import { catchAsyncError } from "../../utils/catchAsyncError.js";
import { AppError } from "../../utils/AppError.js";
import {
  createBannerValidation,
  updateBannerValidation,
  deleteBannerValidation,
} from "./banner.validation.js";

// Add a new banner
export const addBanner = catchAsyncError(async (req, res, next) => {
  if (req.file) {
    req.body.Image = req.file.filename;
  }
  const { error } = createBannerValidation.validate(req.body);
  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }
  const banner = new bannerModel(req.body);
  await banner.save();
  res.status(201).json({ message: "Banner added successfully", banner });
});

// Get all banners
export const getBanners = catchAsyncError(async (req, res, next) => {
  try {
    const banners = await bannerModel.find();
    res.status(200).json({ message: "Success", banners });
  } catch (error) {
    next(new AppError(error.message, 400));
  }
});

export const updateBanner = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  // If a new image is uploaded, update the Image field
  if (req.file) {
    req.body.Image = req.file.filename;
  }

  const { error } = updateBannerValidation.validate(req.body);
  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }

  const updatedBanner = await bannerModel.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!updatedBanner) {
    return next(new AppError("Banner not found", 404));
  }

  res.status(200).json({ message: "Banner updated successfully", banner: updatedBanner });
});
// Update a banner
// export const updateBanner = catchAsyncError(async (req, res, next) => {
//   const { error } = updateBannerValidation.validate(req.body);
//   if (error) {
//     return next(new AppError(error.details[0].message, 400));
//   }
//   const banner = await bannerModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   if (!banner) {
//     return next(new AppError("Banner not found", 404));
//   }
//   res.status(200).json({ message: "Banner updated successfully", banner });
// });

// Delete a banner
export const deleteBanner = catchAsyncError(async (req, res, next) => {
  const { error } = deleteBannerValidation.validate({ id: req.params.id });
  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }
  const banner = await bannerModel.findByIdAndDelete(req.params.id);
  if (!banner) {
    return next(new AppError("Banner not found", 404));
  }
  res.status(200).json({ message: "Banner deleted successfully" });
});

export function setImageField(req, res, next) {
  if (req.file) {
    req.body.Image = req.file.filename;
  }
  next();
}