import { sql } from '../../Database/dbConnection.js';
import { AppError } from '../utils/AppError.js';
import { cartModel } from '../models/cart.model.js';
import { wishlistModel } from '../models/wishlist.model.js';
import { orderModel } from '../models/order.model.js';
import { reviewModel } from '../models/review.model.js';

export class HybridDatabaseService {
  // SQL Server User Operations
  static async findUserById(userId) {
    try {
      const request = new sql.Request();
      const result = await request
        .input('userId', sql.Int, userId)
        .query('SELECT * FROM tblreg WHERE SerialNo = @userId');
      return result.recordset[0];
    } catch (error) {
      throw new AppError('User database error', 500);
    }
  }

  static async findUserByUsername(username) {
    try {
      const request = new sql.Request();
      const result = await request
        .input('username', sql.VarChar, username)
        .query('SELECT * FROM tblreg WHERE Username = @username');
      return result.recordset[0];
    } catch (error) {
      throw new AppError('User database error', 500);
    }
  }

  static async authenticateUser(username, password) {
    try {
      const request = new sql.Request();
      const result = await request
        .input('username', sql.VarChar, username)
        .input('password', sql.VarChar, password)
        .query('SELECT * FROM tblreg WHERE Username = @username AND Password = @password');
      return result.recordset[0];
    } catch (error) {
      throw new AppError('Authentication database error', 500);
    }
  }

  // Convert SQL user to format expected by MongoDB operations
  static formatUserForMongo(sqlUser) {
    if (!sqlUser) return null;
    return {
      _id: sqlUser.SerialNo.toString(),
      name: sqlUser.Name,
      username: sqlUser.Username,
      email: sqlUser.Email,
      createdAt: sqlUser.CreatedAt || new Date()
    };
  }

  // MongoDB Cart Operations
  static async getUserCart(userId) {
    try {
      return await cartModel.findOne({ userId }).populate('cartItem.productId');
    } catch (error) {
      throw new AppError('Cart database error', 500);
    }
  }

  static async createOrUpdateCart(userId, cartData) {
    try {
      return await cartModel.findOneAndUpdate(
        { userId },
        cartData,
        { new: true, upsert: true }
      );
    } catch (error) {
      throw new AppError('Cart database error', 500);
    }
  }

  static async deleteUserCart(userId) {
    try {
      return await cartModel.findOneAndDelete({ userId });
    } catch (error) {
      throw new AppError('Cart database error', 500);
    }
  }

  // MongoDB Wishlist Operations
  static async getUserWishlist(userId) {
    try {
      return await wishlistModel.findOne({ userId }).populate('products');
    } catch (error) {
      throw new AppError('Wishlist database error', 500);
    }
  }

  static async createOrUpdateWishlist(userId, wishlistData) {
    try {
      return await wishlistModel.findOneAndUpdate(
        { userId },
        wishlistData,
        { new: true, upsert: true }
      );
    } catch (error) {
      throw new AppError('Wishlist database error', 500);
    }
  }

  // MongoDB Order Operations
  static async getUserOrders(userId) {
    try {
      return await orderModel.find({ userId }).populate('cartItem.productId').sort({ createdAt: -1 });
    } catch (error) {
      throw new AppError('Order database error', 500);
    }
  }

  static async createOrder(orderData) {
    try {
      const order = new orderModel(orderData);
      return await order.save();
    } catch (error) {
      throw new AppError('Order creation error', 500);
    }
  }

  static async getOrderById(orderId, userId = null) {
    try {
      const query = userId ? { _id: orderId, userId } : { _id: orderId };
      return await orderModel.findOne(query).populate('cartItem.productId');
    } catch (error) {
      throw new AppError('Order database error', 500);
    }
  }

  static async updateOrderStatus(orderId, status, userId = null) {
    try {
      const query = userId ? { _id: orderId, userId } : { _id: orderId };
      return await orderModel.findOneAndUpdate(
        query,
        { orderStatus: status },
        { new: true }
      );
    } catch (error) {
      throw new AppError('Order update error', 500);
    }
  }

  // MongoDB Review Operations
  static async getUserReviews(userId) {
    try {
      return await reviewModel.find({ userId }).populate('productId');
    } catch (error) {
      throw new AppError('Review database error', 500);
    }
  }

  static async getProductReviews(productId) {
    try {
      return await reviewModel.find({ productId, status: 'approved' });
    } catch (error) {
      throw new AppError('Review database error', 500);
    }
  }

  static async createReview(reviewData) {
    try {
      const review = new reviewModel(reviewData);
      return await review.save();
    } catch (error) {
      throw new AppError('Review creation error', 500);
    }
  }

  static async updateReview(reviewId, userId, updateData) {
    try {
      return await reviewModel.findOneAndUpdate(
        { _id: reviewId, userId },
        updateData,
        { new: true }
      );
    } catch (error) {
      throw new AppError('Review update error', 500);
    }
  }

  static async deleteReview(reviewId, userId) {
    try {
      return await reviewModel.findOneAndDelete({ _id: reviewId, userId });
    } catch (error) {
      throw new AppError('Review deletion error', 500);
    }
  }

  // Utility Methods
  static async cleanupUserData(userId) {
    try {
      await Promise.all([
        cartModel.deleteMany({ userId }),
        wishlistModel.deleteMany({ userId }),
        reviewModel.deleteMany({ userId })
      ]);
    } catch (error) {
      throw new AppError('Cleanup error', 500);
    }
  }
}