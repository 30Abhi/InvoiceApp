import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer, { FileFilterCallback } from "multer";
import cloudinary from '../config/cloudinary.config';

// Cloudinary storage
const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    return {
      folder: "invoiceApp",
      resource_type: "auto", // supports images, pdfs etc.
      format: file.mimetype.split("/")[1], // jpg, png, pdf
      public_id: file.originalname.split(".")[0],
    };
  },
});

// File filter (only jpg, png, pdf)
const fileFilter = (req: Express.Request, file: Express.Multer.File, cb: FileFilterCallback) => {
  const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only .jpg, .png, and .pdf files are allowed!"));
  }
};

// Initialize multer with Cloudinary storage
const upload = multer({ storage, fileFilter });
export default upload;