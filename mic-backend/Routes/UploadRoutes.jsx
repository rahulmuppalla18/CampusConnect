import express from "express";
import multer from "multer";
import { createUpload, getUploads } from "../controllers/uploadController.js";

const router = express.Router();

// File upload setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Admin: Upload file
router.post("/", upload.single("file"), createUpload);

// Student: Fetch files
router.get("/", getUploads);

export default router;
