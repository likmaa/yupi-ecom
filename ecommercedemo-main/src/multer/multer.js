import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import { AppError } from "../utils/AppError.js";
import path from "path";
import fs from "fs";
const createMulterUploader = (folderName) => {
  if (!folderName) {
    throw new Error("folderName is required for multer uploader");
  }
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      // Sanitize folder name to prevent path traversal
      const sanitizedFolder = folderName.replace(/[^a-zA-Z0-9_-]/g, '');
      const uploadPath = path.resolve("uploads", sanitizedFolder);
      
      // Ensure the path is within uploads directory
      if (!uploadPath.startsWith(path.resolve("uploads"))) {
        return cb(new AppError("Invalid upload path", 400));
      }
      
      // Create directory if it doesn't exist
      if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
      }
      
      cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
      // Sanitize filename to prevent path traversal
      const sanitizedName = path.basename(file.originalname).replace(/[^a-zA-Z0-9._-]/g, '');
      cb(null, uuidv4() + "-" + sanitizedName);
    },
  });

  function fileFilter(req, file, cb) {
    if (file.mimetype.startsWith("image/")) {
      // To accept the file pass `true`, like so:
      cb(null, true);
    } else {
      // To reject this file pass `false`, like so:
      cb(new AppError("Not supporting this mimetype", 401), false);
    }
  }

  const upload = multer({ storage, fileFilter });

  return upload;
};

//For Single upload
export const uploadSingleFile = (fieldName, folderName) => {
  return createMulterUploader(folderName).single(fieldName);
};

//Fir Multiple fields upload
export const uploadMultipleFiles = (arrayOfFields, folderName) => {
  return createMulterUploader(folderName).fields(arrayOfFields);
};


// Helper to save base64 image
function saveBase64Image(base64String, folder = "banner") {
  // Extract extension and data
  const matches = base64String.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
  if (!matches) return null;
  const ext = matches[1];
  const data = matches[2];
  const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}.${ext}`;
  const uploadPath = path.join("uploads", folder, filename);

  // Ensure directory exists
  fs.mkdirSync(path.dirname(uploadPath), { recursive: true });

  // Write file
  fs.writeFileSync(uploadPath, Buffer.from(data, "base64"));
  return filename;
}

// Middleware to handle base64 image in req.body.Image
export function handleBase64Image(req, res, next, folder) {
  if (req.body && req.body.Image && req.body.Image.startsWith("data:image/")) {
    const filename = saveBase64Image(req.body.Image, folder);
    if (filename) {
      req.body.Image = filename;
    } else {
      return next(new AppError("Invalid base64 image format", 400));
    }
  }
  next();
}