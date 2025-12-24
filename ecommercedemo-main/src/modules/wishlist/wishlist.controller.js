import { catchAsyncError } from "../../utils/catchAsyncError.js";
import { AppError } from "../../utils/AppError.js";
import { wishlistModel } from "../../models/wishlist.model.js";
import { HybridDatabaseService } from "../../services/HybridDatabaseService.js";

const addToWishList = catchAsyncError(async (req, res, next) => {
  const { productId } = req.body;

  let wishlist = await HybridDatabaseService.getUserWishlist(req.user._id);
  
  if (!wishlist) {
    wishlist = await HybridDatabaseService.createOrUpdateWishlist(req.user._id, { products: [productId] });
  } else {
    if (!wishlist.products.includes(productId)) {
      wishlist.products.push(productId);
      wishlist = await HybridDatabaseService.createOrUpdateWishlist(req.user._id, { products: wishlist.products });
    }
  }
  
  res.status(201).json({ message: "success", wishlist: wishlist.products });
});

const removeFromWishList = catchAsyncError(async (req, res, next) => {
  const { productId } = req.body;

  let wishlist = await HybridDatabaseService.getUserWishlist(req.user._id);
  
  if (!wishlist) {
    return next(new AppError("Wishlist not found", 404));
  }

  const updatedProducts = wishlist.products.filter(id => id.toString() !== productId);
  wishlist = await HybridDatabaseService.createOrUpdateWishlist(req.user._id, { products: updatedProducts });

  res.status(200).json({ message: "success", wishlist: wishlist.products });
});

const getAllUserWishList = catchAsyncError(async (req, res, next) => {
  const wishlist = await HybridDatabaseService.getUserWishlist(req.user._id);
  
  if (!wishlist) {
    return res.status(200).json({ message: "success", wishlist: [] });
  }

  res.status(200).json({ message: "success", wishlist: wishlist.products });
});

export { addToWishList, removeFromWishList, getAllUserWishList };
