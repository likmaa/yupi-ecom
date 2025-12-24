import { globalErrorHandling } from "./middlewares/GlobalErrorHandling.js";
import addressRouter from "./routes/address.routes.js";
import authRouter from "./routes/auth.routes.js";
import bannerRouter from "./routes/banner.routes.js";
import brandRouter from "./routes/brand.routes.js";
import cartRouter from "./routes/cart.routes.js";
import categoryRouter from "./routes/category.routes.js";
import couponRouter from "./routes/coupon.routes.js";
import orderRouter from "./routes/order.routes.js";
import postRouter from "./routes/post.routes.js";
import productRouter from "./routes/product.routes.js";
import reviewRouter from "./routes/review.routes.js";
import subCategoryRouter from "./routes/subcategory.routes.js";
import userRouter from "./routes/user.routes.js";
import wishListRouter from "./routes/wishlist.routes.js";
import { AppError } from "./utils/AppError.js";
import sendEmailNotice from "./modules/sendEmail/sendemail.js";
export function bootstrap(app) {
  app.use("/api/v1/categories", categoryRouter);
  app.use("/api/v1/subcategories", subCategoryRouter);
  app.use("/api/v1/brands", brandRouter);
  app.use("/api/v1/products", productRouter);
  app.use("/api/v1/users", userRouter);
  app.use("/api/v1/auth", authRouter);
  app.use("/api/v1/review", reviewRouter);
  app.use("/api/v1/wishlist", wishListRouter);
  app.use("/api/v1/address", addressRouter);
  app.use("/api/v1/coupons", couponRouter);
  app.use("/api/v1/carts", cartRouter);
  app.use("/api/v1/orders", orderRouter);
  app.use("/api/v1/banner", bannerRouter);
  app.use("/api/v1/blogs", postRouter);
  app.use("/api/v1/sendemail", sendEmailNotice);
  app.all("*", (req, res, next) => {
    next(new AppError("Endpoint was not found", 404));
  });

  app.use(globalErrorHandling);
}
