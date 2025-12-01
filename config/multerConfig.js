const multer = require("multer");
const path = require("path");

// Folder to store images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads/spots");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

module.exports = upload;
