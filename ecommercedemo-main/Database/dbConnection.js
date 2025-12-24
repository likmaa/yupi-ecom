import mongoose from "mongoose";
import sql from "mssql";
import dotenv from 'dotenv';
dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.DATABASE_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    // process.exit(1);
  }
};

const sqlConfig = {
  user: process.env.SQL_DATABASE_USER,
  password: process.env.SQL_DATABASE_PASSWORD,
  database: process.env.SQL_DATABASE_NAME,
  server: process.env.SQL_DATABASE_HOST,
  port: parseInt(process.env.SQL_DATABASE_PORT) || 1433,
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  },
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};
console.log("SQL Server Config:", {
  ...sqlConfig,
  password: sqlConfig.password ? '***' : undefined
});
export async function connectSqlServer() {
  try {
    if (!sqlConfig.password) {
      console.error('SQL Server password not configured in environment variables');
      return;
    }
    await sql.connect(sqlConfig);
    console.log('Connected to SQL Server');
  } catch (err) {
    console.error('SQL Server connection error:', err);
  }
}
export { sql, connectDB };