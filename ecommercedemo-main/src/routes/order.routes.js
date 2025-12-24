import express from "express";
// import { validate } from "../../middlewares/validate.js";

import { verifyToken} from "../modules/auth/auth.controller.js";
import * as order from "../modules/order/order.controller.js";
const orderRouter = express.Router();



orderRouter
  .route("/:id")
  .post(
    verifyToken,
    // allowedTo("user"),
    order.createCashOrder
  )
orderRouter
  .route("/")
  .get(
    verifyToken,
    // allowedTo("user"),
    order.getSpecificOrder
  )

orderRouter.post('/checkOut/:id', verifyToken,
  //  allowedTo("user"),
    order.createCheckOutSession)

orderRouter.get('/all', order.getAllOrders)
export default orderRouter;
