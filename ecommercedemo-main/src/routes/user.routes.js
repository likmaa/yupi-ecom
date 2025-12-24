import express from "express";
import * as User from "../modules/user/user.controller.js";
import { getAllUsersSql } from "../modules/user/userlist.controller.js";
import { validate } from "../middlewares/validate.js";
import {
  addUserValidation,
  changeUserPasswordValidation,
  deleteUserValidation,
  updateUserValidation,  
} from "../modules/user/user.validation.js";

const userRouter = express.Router();

userRouter
  .route("/")
  .post(validate(addUserValidation), User.addUser)
  .get(User.getAllUsers);

userRouter.get("/getalluser", getAllUsersSql);
userRouter
  .route("/:id")
  .get(User.getUserById)
  .put(validate(updateUserValidation), User.updateUser)
  .delete(validate(deleteUserValidation), User.deleteUser)
  .patch(validate(changeUserPasswordValidation), User.changeUserPassword);

export default userRouter;
