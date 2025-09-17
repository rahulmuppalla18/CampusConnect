import mongoose from "mongoose";

const uploadSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  description: { type: String },
  year: { type: String, required: true },
  branch: { type: String, required: true },
  section: { type: String, required: true },
  fileName: { type: String },
  filePath: { type: String },
  uploadedAt: { type: Date, default: Date.now },
});

export default mongoose.model("Upload", uploadSchema);
