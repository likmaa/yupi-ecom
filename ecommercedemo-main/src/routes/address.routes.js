import express from "express";
import { validate } from "../middlewares/validate.js";

import { allowedTo, verifyToken} from "../modules/auth/auth.controller.js";
import * as address from "../modules/address/address.controller.js";
import {
  addAddressValidation,
  deleteAddressValidation,
} from "../modules/address/address.validation.js";

const addressRouter = express.Router();

addressRouter
  .route("/")
  .patch(
    // verifyToken,
    verifyToken,
    // allowedTo("user"),
    validate(addAddressValidation),
    address.addAddress
  )
  .delete(
    // verifyToken,
    verifyToken,
    // allowedTo("user"),
    validate(deleteAddressValidation),
    address.removeAddress
  )
  .get(verifyToken, allowedTo("user"), address.getAllAddresses);

export default addressRouter;
