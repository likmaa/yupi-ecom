import express from "express";
import * as auth from "../modules/auth/auth.controller.js";

const authRouter = express.Router();

// authRouter.post("/signup", auth.signUp);
authRouter.post("/signin", auth.signInMongo);
authRouter.post("/loginWithYupi", auth.loginWithYupi);
authRouter.post('/validateSession', auth.validateToken);
export default authRouter;
