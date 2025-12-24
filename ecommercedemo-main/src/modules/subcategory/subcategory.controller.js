import slugify from "slugify";
import { catchAsyncError } from "../../utils/catchAsyncError.js";
import { AppError } from "../../utils/AppError.js";
import { subCategoryModel } from "../../models/subcategory.model.js";
import { deleteOne } from "../../handlers/factor.js";
import { ApiFeatures } from "../../utils/ApiFeatures.js";

// Add a new subcategory
const addSubCategory = catchAsyncError(async (req, res, next) => {
  req.body.slug = slugify(req.body.name);
  const addSubcategory = new subCategoryModel(req.body);
  await addSubcategory.save();

  res.status(201).json({ message: "success", addSubcategory });
});

// Get all subcategories, optionally filtered by category
const getAllSubCategories = catchAsyncError(async (req, res, next) => {
  let filterObj = {};
  if (req.params.categoryId) {
    filterObj = { category: req.params.categoryId };
  }

  const apiFeature = new ApiFeatures(
    subCategoryModel.find(filterObj),
    req.query
  ).filteration();

  const getAllSubCategories = await apiFeature.mongooseQuery;

  res.status(200).json({ message: "success", getAllSubCategories });
});

// Update a subcategory by ID
const updateSubCategory = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  if (req.body.name) {
    req.body.slug = slugify(req.body.name);
  }
  const updateSubCategory = await subCategoryModel.findByIdAndUpdate(
    id,
    req.body,
    { new: true }
  );

  if (!updateSubCategory) {
    return next(new AppError("subcategory was not found", 404));
  }

  res.status(200).json({ message: "success", updateSubCategory });
});

// Delete a subcategory by ID
const deleteSubCategory = deleteOne(subCategoryModel, "subcategory");

export {
  addSubCategory,
  getAllSubCategories,
  updateSubCategory,
  deleteSubCategory,
};