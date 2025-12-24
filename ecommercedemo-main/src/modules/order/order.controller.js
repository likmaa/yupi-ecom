import { catchAsyncError } from "../../utils/catchAsyncError.js";
import { AppError } from "../../utils/AppError.js";
import { cartModel } from "../../models/cart.model.js";
import { productModel } from "../../models/product.model.js";
import { orderModel } from "../../models/order.model.js";
import { HybridDatabaseService } from "../../services/HybridDatabaseService.js";

import Stripe from "stripe";
import { userModel } from "../../models/user.model.js";
const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

const createCashOrder = catchAsyncError(async (req, res, next) => {
  let cart = await HybridDatabaseService.getUserCart(req.user._id);
  if (!cart) return next(new AppError("Cart was not found", 404));

  let totalOrderPrice = cart.totalPriceAfterDiscount
    ? cart.totalPriceAfterDiscount
    : cart.totalPrice;

  const order = await HybridDatabaseService.createOrder({
    userId: req.user._id,
    cartItem: cart.cartItem,
    totalOrderPrice,
    shippingAddress: req.body.shippingAddress,
  });

  if (order) {
    let options = cart.cartItem.map((item) => ({
      updateOne: {
        filter: { _id: item.productId },
        update: { $inc: { quantity: -item.quantity, sold: item.quantity } },
      },
    }));

    await productModel.bulkWrite(options);
    await HybridDatabaseService.deleteUserCart(req.user._id);

    return res.status(201).json({ message: "success", order });
  } else {
    next(new AppError("Error in cart ID", 404));
  }
});

const getSpecificOrder = catchAsyncError(async (req, res, next) => {
  let orders = await HybridDatabaseService.getUserOrders(req.user._id);
  res.status(200).json({ message: "success", order: orders[0] || null });
});

const getAllOrders = catchAsyncError(async (req, res, next) => {
  let orders = await orderModel.find({}).populate("cartItem.productId");
  res.status(200).json({ message: "success", orders });
});

const createCheckOutSession = catchAsyncError(async (req, res, next) => {
  let cart = await cartModel.findById(req.params.id);
  if (!cart) return next(new AppError("Cart was not found", 404))

  let totalOrderPrice = cart.totalPriceAfterDiscount
    ? cart.totalPriceAfterDiscount
    : cart.totalPrice;

  let sessions = await stripe.checkout.sessions.create({
    line_items: [
      {
        price_data: {
          currency: "INR",
          unit_amount: totalOrderPrice * 100,
          product_data: {
            name: req.user.name,
          },
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: "http://localhost:4000/success",
    cancel_url: "http://localhost:4000/cancel",
    customer_email: req.user.email,
    client_reference_id: req.params.id,
    metadata: req.body.shippingAddress,
  });

  res.json({ message: "success", sessions });
});

const createOnlineOrder = catchAsyncError(async (request, response) => {
  const sig = request.headers["stripe-signature"].toString();

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      request.body,
      sig,
      "whsec_fcatGuOKvXYUQoz5NWSwH9vaqdWXIWsI"
    );
  } catch (err) {
    return response.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  if (event.type == "checkout.session.completed") {
    await card(event.data.object, response, (err) => {
      if (err) return response.status(500).json({ error: err.message });
    });
  } else {
    console.log(`Unhandled event type ${event.type}`);
  }
});

//https://ecommerce-backend-codv.onrender.com/api/v1/orders/checkOut/6536c48750fab46f309bb950


async function card(e, res, next) {
  try {
    let cart = await cartModel.findById(e.client_reference_id);
    if (!cart) return next(new AppError("Cart was not found", 404));

    let user = await userModel.findOne({ email: e.customer_email });
    if (!user) return next(new AppError("User not found", 404));
    const order = new orderModel({
      userId: user._id,
      cartItem: cart.cartItem,
      totalOrderPrice: e.amount_total / 100,
      shippingAddress: e.metadata.shippingAddress,
      paymentMethod: "card",
      isPaid: true,
      paidAt: Date.now()
    });

    await order.save();
    if (order) {
      let options = cart.cartItem.map((item) => ({
        updateOne: {
          filter: { _id: item.productId },
          update: { $inc: { quantity: -item.quantity, sold: item.quantity } },
        },
      }));

      await productModel.bulkWrite(options);

      await cartModel.findOneAndDelete({ userId: user._id });

      return res.status(201).json({ message: "success", order });
    } else {
      return next(new AppError("Error creating order", 500));
    }
  } catch (error) {
    return next(new AppError("Error processing payment", 500));
  }
}

export {
  createCashOrder,
  getSpecificOrder,
  getAllOrders,
  createCheckOutSession,
  createOnlineOrder,
};
