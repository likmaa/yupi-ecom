import { catchAsyncError } from "../../utils/catchAsyncError.js";
// import { AppError } from "../../utils/AppError.js";
import { sql } from "../../../Database/dbConnection.js";
const getAllUsersSql = catchAsyncError(async (req, res, next) => {
const page = parseInt(req.query.page) || 1;
  const limit = 100;
  const offset = (page - 1) * limit;
  try {
    const totalResult = await sql.query("SELECT COUNT(*) AS count FROM tblreg");
const totalItems = parseInt(totalResult.recordset[0].count);
    const totalPages = Math.ceil(totalItems / limit);

   const request = new sql.Request();
request.input("limit", sql.Int, limit);
request.input("offset", sql.Int, offset);

const dataResult = await request.query(`
  SELECT * FROM tblreg 
  ORDER BY SerialNo 
  OFFSET @offset ROWS 
  FETCH NEXT @limit ROWS ONLY
`);
    // res.json({
    //   page,
    //   totalPages,
    //   totalItems,
    //   data: dataResult.rows,
    // });
    console.log(dataResult);
    res.status(201).json({ page, totalPages, totalItems, message: "success", data: dataResult.recordset });
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ error: "Internal server error" });
  }

  
});

export { getAllUsersSql };