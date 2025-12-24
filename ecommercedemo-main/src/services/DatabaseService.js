import { sql } from '../../Database/dbConnection.js';
import { AppError } from '../utils/AppError.js';

export class DatabaseService {
  // SQL User Operations
  static async findUserById(userId) {
    try {
      const request = new sql.Request();
      const result = await request
        .input('userId', sql.Int, userId)
        .query('SELECT * FROM Users WHERE Id = @userId');
      return result.recordset[0];
    } catch (error) {
      throw new AppError('Database error', 500);
    }
  }

  static async findUserByEmail(email) {
    try {
      const request = new sql.Request();
      const result = await request
        .input('email', sql.VarChar, email)
        .query('SELECT * FROM Users WHERE Email = @email');
      return result.recordset[0];
    } catch (error) {
      throw new AppError('Database error', 500);
    }
  }

  static async createUser(userData) {
    try {
      const request = new sql.Request();
      const result = await request
        .input('name', sql.VarChar, userData.name)
        .input('username', sql.VarChar, userData.username)
        .input('email', sql.VarChar, userData.email)
        .input('password', sql.VarChar, userData.password)
        .query(`
          INSERT INTO Users (Name, Username, Email, Password, IsActive, Verified, Blocked, CreatedAt)
          OUTPUT INSERTED.Id
          VALUES (@name, @username, @email, @password, 1, 1, 0, GETDATE())
        `);
      return result.recordset[0];
    } catch (error) {
      throw new AppError('Database error', 500);
    }
  }

  static async updateUser(userId, updateData) {
    try {
      const request = new sql.Request();
      let query = 'UPDATE Users SET ';
      const updates = [];
      
      if (updateData.name) {
        request.input('name', sql.VarChar, updateData.name);
        updates.push('Name = @name');
      }
      if (updateData.username) {
        request.input('username', sql.VarChar, updateData.username);
        updates.push('Username = @username');
      }
      if (updateData.password) {
        request.input('password', sql.VarChar, updateData.password);
        updates.push('Password = @password');
      }
      
      query += updates.join(', ') + ' WHERE Id = @userId';
      request.input('userId', sql.Int, userId);
      
      await request.query(query);
      return await this.findUserById(userId);
    } catch (error) {
      throw new AppError('Database error', 500);
    }
  }

  // Convert SQL user to format expected by MongoDB operations
  static formatUserForMongo(sqlUser) {
    if (!sqlUser) return null;
    return {
      _id: sqlUser.Id.toString(),
      name: sqlUser.Name,
      username: sqlUser.Username,
      email: sqlUser.Email,
      isActive: sqlUser.IsActive,
      verified: sqlUser.Verified,
      blocked: sqlUser.Blocked,
      createdAt: sqlUser.CreatedAt
    };
  }
}