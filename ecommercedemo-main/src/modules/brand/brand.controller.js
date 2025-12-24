import slugify from "slugify";
import { catchAsyncError } from "../../utils/catchAsyncError.js";
import { AppError } from "../../utils/AppError.js";
import { brandModel } from "../../models/brand.model.js";
import { deleteOne } from "../../handlers/factor.js";
import { ApiFeatures } from "../../utils/ApiFeatures.js";
import { addBrandValidation } from "./brand.validation.js";

const addBrand = catchAsyncError(async (req, res, next) => {
  if (req.file && req.file.filename) {
    req.body.Image = req.file.filename;
  }
  const { error } = addBrandValidation.validate(req.body);
  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }
  req.body.slug = slugify(req.body.name);
  const addBrand = new brandModel(req.body);
  await addBrand.save();

  res.status(201).json({ message: "success", addBrand });
});

const getAllBrands = catchAsyncError(async (req, res, next) => {
  let apiFeature = new ApiFeatures(brandModel.find(), req.query)
    .pagination()
    .fields()
    .filteration()
    .search()
    .sort();
  const PAGE_NUMBER = apiFeature.queryString.page * 1 || 1;
  const getAllBrands = await apiFeature.mongooseQuery;

  res.status(201).json({ page: PAGE_NUMBER, message: "success", getAllBrands });
});

const updateBrand = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  if (req.file && req.file.filename) {
    req.body.Image = req.file.filename;
  }
  req.body.slug = slugify(req.body.name);
  const updateBrand = await brandModel.findByIdAndUpdate(id, req.body, {
    new: true,
  });

  updateBrand && res.status(201).json({ message: "success", updateBrand });

  !updateBrand && next(new AppError("Brand was not found", 404));
});

const deleteBrand = deleteOne(brandModel, "brand");
export { addBrand, getAllBrands, updateBrand, deleteBrand };
