import { catchAsyncError } from "../../utils/catchAsyncError.js";
import { AppError } from "../../utils/AppError.js";
import { cartModel } from "../../models/cart.model.js";
import { productModel } from "../../models/product.model.js";
import { couponModel } from "../../models/coupon.model.js";
import { HybridDatabaseService } from "../../services/HybridDatabaseService.js";

function calcTotalPrice(cart) {
  let totalPrice = 0;
  cart.cartItem.forEach((element) => {
    totalPrice += element.quantity * element.price;
  });

  cart.totalPrice = totalPrice;
}

const addProductToCart = catchAsyncError(async (req, res, next) => {
  const product = await productModel.findById(req.body.productId).select("price");
  if (!product) return next(new AppError("Product was not found", 404));
  
  req.body.price = product.price;
  let cart = await cartModel.findOne({ userId: req.user._id });

  if (!cart) {
    cart = new cartModel({
      userId: req.user._id,
      cartItem: [req.body],
    });
    calcTotalPrice(cart);
    await cart.save();
    return res.status(201).json({ message: "success", result: cart });
  }

  const existingItem = cart.cartItem.find(item => item.productId.toString() === req.body.productId);
  if (existingItem) {
    existingItem.quantity += req.body.quantity || 1;
  } else {
    cart.cartItem.push(req.body);
  }
  
  calcTotalPrice(cart);
  if (cart.discount) {
    cart.totalPriceAfterDiscount = cart.totalPrice - (cart.totalPrice * cart.discount) / 100;
  }
  
  await cart.save();
  res.status(201).json({ message: "success", result: cart });
});

const removeProductFromCart = catchAsyncError(async (req, res, next) => {
  let result = await cartModel.findOneAndUpdate(
    { userId: req.user._id },
    { $pull: { cartItem: { _id: req.params.id } } },
    { new: true }
  );
  !result && next(new AppError("Item was not found"), 404);
  calcTotalPrice(result);
  if (result.discount) {
    result.totalPriceAfterDiscount =
      result.totalPrice - (result.totalPrice * result.discount) / 100;
  }
  result && res.status(200).json({ message: "success", cart: result });
});

const updateProductQuantity = catchAsyncError(async (req, res, next) => {
  let product = await productModel.findById(req.params.id);
  if (!product) return next(new AppError("Product was not found"), 404);

  let isCartExist = await cartModel.findOne({ userId: req.user._id });

  let item = isCartExist.cartItem.find((elm) => elm.productId == req.params.id);
  if (item) {
    item.quantity = req.body.quantity;
  }
  calcTotalPrice(isCartExist);

  if (isCartExist.discount) {
    isCartExist.totalPriceAfterDiscount =
      isCartExist.totalPrice -
      (isCartExist.totalPrice * isCartExist.discount) / 100;
  }
  await isCartExist.save();

  res.status(201).json({ message: "success", cart: isCartExist });
});

const applyCoupon = catchAsyncError(async (req, res, next) => {
  const coupon = await couponModel.findOne({
    code: req.body.code,
    expires: { $gt: Date.now() },
  });
  
  if (!coupon) return next(new AppError("Invalid or expired coupon", 404));

  const cart = await cartModel.findOne({ userId: req.user._id });
  if (!cart) return next(new AppError("Cart not found", 404));

  cart.totalPriceAfterDiscount = cart.totalPrice - (cart.totalPrice * coupon.discount) / 100;
  cart.discount = coupon.discount;
  await cart.save();

  res.status(201).json({ message: "success", cart });
});

const getLoggedUserCart = catchAsyncError(async (req, res, next) => {
  const cartItems = await HybridDatabaseService.getUserCart(req.user._id);
  res.status(200).json({ message: "success", cart: cartItems });
});

export {
  addProductToCart,
  removeProductFromCart,
  updateProductQuantity,
  applyCoupon,
  getLoggedUserCart
};
