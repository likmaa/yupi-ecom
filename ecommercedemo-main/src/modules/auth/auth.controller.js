import { sql } from "../../../Database/dbConnection.js";
import { AppError } from "../../utils/AppError.js";
import { catchAsyncError } from "../../utils/catchAsyncError.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from 'dotenv';
import { sendResponse } from "../../handlers/response.js";
import { HybridDatabaseService } from "../../services/HybridDatabaseService.js";
import { userModel } from "../../models/user.model.js";
dotenv.config();

// const signUp = catchAsyncError(async (req, res, next) => {
//   let isUserExist = await userModel.findOne({ email: req.body.email });
//   if (isUserExist) {
//     return next(new AppError("Email already exist!", 409));
//   }
//   const user = new userModel(req.body);
//   await user.save();

//   return sendResponse(res, 201, "User registered successfully");
// });

// Admin login only
const signIn = catchAsyncError(async (req, res, next) => {
  const { username, password } = req.body;
  const user = await HybridDatabaseService.authenticateUser(username, password);
  if (!user) {
    return next(new AppError("Invalid username or password", 401));
  }
  let token = jwt.sign(
    { email: user.Email, name: user.Name, id: user.SerialNo },
    process.env.JWT_SECRET, { expiresIn: "3h" }
  );
  const userResponse = {
    username: user.Name,
    email: user.Email,
    token: token,
  };
  return sendResponse(res, 200, "Login successful", { user: userResponse });
});

const signInMongo = catchAsyncError(async (req, res, next) => {
  const { username, password } = req.body;

  // MOCK AUTHENTICATION (Bypass DB)
  if (username === "admin" && password === "password123") {
    const token = jwt.sign(
      { email: "admin@yupi.com", name: "Admin User", id: "mock_id_123", role: "admin" },
      process.env.JWT_SECRET, { expiresIn: "12h" }
    );
    return sendResponse(res, 200, "Login successful (Mock)", {
      user: { username: "Admin User", email: "admin@yupi.com", token, role: "admin" }
    });
  }

  const user = await userModel.findOne({ $or: [{ username }, { email: username }] });
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return next(new AppError("Invalid username/email or password", 401));
  }
  const token = jwt.sign(
    { email: user.email, name: user.name, id: user._id },
    process.env.JWT_SECRET, { expiresIn: "3h" }
  );
  const userResponse = {
    username: user.name,
    email: user.email,
    token
  };
  return sendResponse(res, 200, "Login successful", { user: userResponse });
});

const loginWithYupi = catchAsyncError(async (req, res, next) => {
  const { username, password } = req.body;
  console.log("LOGIN ATTEMPT (Storefront):", { username, password });
  if (!username || !password) {
    return next(new AppError("Username and password are required", 400));
  }

  // MOCK AUTHENTICATION (Bypass DB)
  if (username === "admin" && password === "password123") {
    const token = jwt.sign(
      { email: "admin@yupi.com", name: "Admin User", id: "mock_id_123", SerialNo: "mock_id_123" },
      process.env.JWT_SECRET, { expiresIn: "12h" }
    );
    const userResponse = {
      token,
      Name: "Admin User",
      Email: "admin@yupi.com",
      SerialNo: "mock_id_123",
      Currency: "USD"
    };
    return res.status(200).json({ message: "Login successful (Mock)", user: userResponse });
  }

  const user = await HybridDatabaseService.authenticateUser(username, password);
  if (!user) {
    return next(new AppError("Invalid username or password", 401));
  }

  let token = jwt.sign(
    { email: user.Email, name: user.Name, id: user.SerialNo },
    process.env.JWT_SECRET, { expiresIn: "12h" }
  );

  const userResponse = {
    token,
    ...user,
  };

  res.status(200).json({ message: "Login successful", user: userResponse });
});

const verifyTokenMongo = catchAsyncError(async (req, res, next) => {
  const authHeader = req.headers["authorization"] ?? req.headers["Authorization"];
  const token = authHeader?.toLowerCase().startsWith('bearer ')
    ? authHeader.split(' ')[1]
    : authHeader;

  if (!token) {
    return next(new AppError("No token provided", 401));
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await userModel.findById(decoded.id);

  if (!user) {
    return next(new AppError("User not found", 404));
  }

  req.user = user;
  next();
});

const verifyToken = catchAsyncError(async (req, res, next) => {
  const authHeader = req.headers["authorization"] ?? req.headers["Authorization"];
  const token = authHeader?.toLowerCase().startsWith('bearer ')
    ? authHeader.split(' ')[1]
    : authHeader;

  if (!token) {
    return next(new AppError("No token provided", 401));
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await HybridDatabaseService.findUserById(decoded.id);

  if (!user) {
    return next(new AppError("User not found", 404));
  }

  req.user = HybridDatabaseService.formatUserForMongo(user);
  next();
});

const validateToken = (req, res) => {
  const { email } = req.body;

  if (!email) {
    return sendResponse(res, 401, "All Parameters are required!");
  }

  const authHeader = req.headers["authorization"] ?? req.headers["Authorization"];
  const token = authHeader?.toLowerCase().startsWith('bearer ')
    ? authHeader.split(' ')[1]
    : authHeader;

  if (!token) {
    return sendResponse(res, 401, "Please provide Token in request header!");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    return sendResponse(res, 200, "Token is valid", { userId: req.userId });
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return sendResponse(res, 401, `Token has expired at ${err.expiredAt}`);
    } else if (err.name === "JsonWebTokenError") {
      return sendResponse(res, 401, "Invalid Token!");
    } else {
      console.error(err);
      return sendResponse(res, 500, "An error occurred while validating the token");
    }
  }
};

const protectedRoutes = catchAsyncError(async (req, res, next) => {
  const { token } = req.headers;
  if (!token) return next(new AppError("Token was not provided!", 401));

  let decoded = jwt.verify(token, process.env.JWT_SECRET);
  let user = await HybridDatabaseService.findUserById(decoded.id);

  if (!user) return next(new AppError("Invalid user", 404));

  req.user = HybridDatabaseService.formatUserForMongo(user);
  next();
});

const allowedTo = (...roles) => {
  return catchAsyncError(async (req, res, next) => {
    // For now, allow admin role - extend based on SQL user roles
    if (roles.includes('admin')) {
      next();
    } else {
      return next(new AppError("Access denied", 403));
    }
  });
};

export { signIn, signInMongo, verifyToken, verifyTokenMongo, validateToken, allowedTo, loginWithYupi, protectedRoutes };
