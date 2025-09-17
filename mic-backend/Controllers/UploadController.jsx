import Upload from "../models/Upload.js";

// 📌 Save a new upload
export const createUpload = async (req, res) => {
  try {
    const newUpload = new Upload({
      subject: req.body.subject,
      description: req.body.description,
      year: req.body.year,
      branch: req.body.branch,
      section: req.body.section,
      fileName: req.file.originalname,
      filePath: req.file.path,
    });

    await newUpload.save();
    res.json({ success: true, message: "File uploaded successfully", data: newUpload });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// 📌 Fetch uploads (with filters for students)
export const getUploads = async (req, res) => {
  try {
    const { branch, year, section } = req.query;
    const filters = {};
    if (branch) filters.branch = branch;
    if (year) filters.year = year;
    if (section) filters.section = section;

    const uploads = await Upload.find(filters).sort({ uploadedAt: -1 });
    res.json(uploads);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
