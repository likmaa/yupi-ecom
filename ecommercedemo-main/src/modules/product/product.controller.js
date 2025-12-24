import slugify from "slugify";
import { catchAsyncError } from "../../utils/catchAsyncError.js";
import { AppError } from "../../utils/AppError.js";
import { deleteOne } from "../../handlers/factor.js";
import { productModel } from "../../models/product.model.js";
import { ApiFeatures } from "../../utils/ApiFeatures.js";
import { sendResponse } from "../../handlers/response.js";
import { 
  addProductValidation
} from "./product.validation.js";
const addProduct = catchAsyncError(async (req, res, next) => {
  // Validate request body
  const { error } = addProductValidation.validate(req.body);
  if (error) {
    return res.status(400).json({
      message: "Validation Error",
      details: error.details.map((err) => ({
        field: err.path.join('.'),
        message: err.message
      }))
    });
  }

  const addProduct = new productModel(req.body);
  await addProduct.save();
  sendResponse(res, 201, "Product added successfully", { product: addProduct });
});

const getAllProducts = catchAsyncError(async (req, res, next) => {
  let apiFeature = new ApiFeatures(productModel.find(), req.query)
    .pagination()
    .fields()
    .filteration()
    .search()
    .sort();
  const PAGE_NUMBER = apiFeature.queryString.page * 1 || 1;
  const getAllProducts = await apiFeature.mongooseQuery;

  res
    .status(201)
    .json({ page: PAGE_NUMBER, message: "success", getAllProducts });
});
const getSpecificProduct = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  const getSpecificProduct = await productModel.findById(id);
  
  if (!getSpecificProduct) {
    return next(new AppError("Product not found", 404));
  }
  
  res.status(200).json({ message: "success", getSpecificProduct });
});
const getFilteredProducts = catchAsyncError(async (req, res, next) => {
  const { category, brand, minPrice, maxPrice } = req.query;

  let filter = {};
  if (category) filter.category = new RegExp(category, 'i');
  if (brand) filter.brand = new RegExp(brand, 'i');
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  const products = await productModel.find(filter);
  sendResponse(res, 200, "Filtered products fetched successfully", { products, count: products.length });
});

const getProductsByCategory = catchAsyncError(async (req, res, next) => {
  const { category } = req.params;
  
  if (!category) {
    return next(new AppError("Category parameter is required", 400));
  }

  const products = await productModel.find({ 
    category: new RegExp(category, 'i') 
  });
  
  sendResponse(res, 200, `Products in ${category} category`, { 
    products, 
    count: products.length,
    category 
  });
});
const getSpecialProducts = catchAsyncError(async (req, res, next) => {
  const { new: isNew, sale } = req.query;

  let filter = {};
  if (isNew !== undefined) filter.new = isNew === "true";
  if (sale !== undefined) filter.sale = sale === "true";

  // Only fetch products where at least one of these is true
  if (Object.keys(filter).length === 0) {
    return next(new AppError("Please provide new or sale in query", 400));
  }

  const products = await productModel.find(filter);
  sendResponse(res, 200, "Special products fetched successfully", { products });
});
const updateProduct = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  if ('id' in req.body) {
    delete req.body.id;
  }

  // Get existing product to preserve images if no new ones uploaded
  const existingProduct = await productModel.findById(id);
  if (!existingProduct) {
    return next(new AppError("Product was not found", 404));
  }

  // Only update fields that are provided
  const updateData = {};
  Object.keys(req.body).forEach(key => {
    if (req.body[key] !== undefined && req.body[key] !== null && req.body[key] !== '') {
      updateData[key] = req.body[key];
    }
  });

  const updatedProduct = await productModel.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  sendResponse(res, 200, "Product updated successfully", { product: updatedProduct });
});


const deleteProduct = deleteOne(productModel, "Product");
export {
  addProduct,
  getAllProducts,
  getSpecificProduct,
  updateProduct,
  deleteProduct,
  getFilteredProducts,
  getSpecialProducts,
  getProductsByCategory
};
