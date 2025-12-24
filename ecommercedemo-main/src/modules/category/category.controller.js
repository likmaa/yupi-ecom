import slugify from "slugify";
import { categoryModel } from "../../models/category.model.js";
import { catchAsyncError } from "../../utils/catchAsyncError.js";
import { AppError } from "../../utils/AppError.js";
import { deleteOne } from "../../handlers/factor.js";
import { ApiFeatures } from "../../utils/ApiFeatures.js";
import {
  addCategoryValidation,
  deleteCategoryValidation,
  updateCategoryValidation,
} from "../../modules/category/category.validation.js";
const addCategory = catchAsyncError(async (req, res, next) => {
  // console.log(req.file);
  // req.body.Image = req.file.filename;
  if (req.file && req.file.filename) {
    req.body.Image = req.file.filename;
  }
  // If base64, handleBase64Image middleware already set req.body.Image

  const { error } = addCategoryValidation.validate(req.body);
  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }
  req.body.slug = slugify(req.body.name);
  const addcategory = new categoryModel(req.body);
  await addcategory.save();

  res.status(201).json({ message: "success", addcategory });
});

const getAllCategories = catchAsyncError(async (req, res, next) => {
  let apiFeature = new ApiFeatures(categoryModel.find(), req.query)
  // .pagination()
  // .fields()
  // .filteration()
  // .search()
  // .sort();
  // const PAGE_NUMBER = apiFeature.queryString.page * 1 || 1;
  let getAllCategories = await apiFeature.mongooseQuery;

  // Add full image URL for each category
  getAllCategories = getAllCategories.map((element) => {
    if (element.Image) {
      element = element.toObject();
      // element.Image = `http://localhost:4000/uploads/category/${element.Image}`;
      element.Image;
    }
    return element;
  });

  res
    .status(200)
    .json({ message: "success", getAllCategories });
});

const updateCategory = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  // const { name } = req.body;
  if (req.file && req.file.filename) {
    req.body.Image = req.file.filename;
  }
  req.body.slug = slugify(req.body.name);
  const updateCategory = await categoryModel.findByIdAndUpdate(id, req.body, {
    new: true,
  });

  updateCategory &&
    res.status(201).json({ message: "success", updateCategory });

  !updateCategory && next(new AppError("category was not found", 404));
});

const deleteCategory = deleteOne(categoryModel, "category");
export { addCategory, getAllCategories, updateCategory, deleteCategory };
