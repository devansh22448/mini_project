const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const cloudinary = require("../config/cloudinary");
const { protect } = require("../middleware/authMiddleware");

router.post(
  "/image",
  protect,
  upload.single("image"),
  async (req, res, next) => {
    try {
      if (!req.file) return res.status(400).json({ message: "No file" });
      const result = await cloudinary.uploader.upload_stream(
        { resource_type: "image", folder: "askit" },
        (err, resu) => {
          // handled below via stream
        }
      );
      // cloudinary.v2 uploader stream needs manual stream; use promise wrapper
      const streamUpload = (buffer) => {
        return new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "askit" },
            (error, result) => {
              if (error) return reject(error);
              resolve(result);
            }
          );
          stream.end(buffer);
        });
      };
      const uploaded = await streamUpload(req.file.buffer);
      res.json({ url: uploaded.secure_url, raw: uploaded });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;
