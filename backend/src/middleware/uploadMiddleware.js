const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadsBaseDir = path.join(__dirname, '../../uploads');

// Ensure base directories exist
const subDirs = ['thumbnails', 'avatars', 'assignments', 'resources'];
subDirs.forEach((sub) => {
  const dir = path.join(uploadsBaseDir, sub);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = 'resources';
    if (file.fieldname === 'thumbnail') folder = 'thumbnails';
    else if (file.fieldname === 'avatar') folder = 'avatars';
    else if (file.fieldname === 'assignment' || file.fieldname === 'submission') folder = 'assignments';

    cb(null, path.join(uploadsBaseDir, folder));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const cleanOriginalName = file.originalname.replace(/[^a-zA-Z0-9.]/g, '_');
    cb(null, `${file.fieldname}-${uniqueSuffix}-${cleanOriginalName}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedImageTypes = /jpeg|jpg|png|webp|gif/;
  const allowedDocTypes = /pdf|doc|docx|zip|txt/;
  const ext = path.extname(file.originalname).toLowerCase().replace('.', '');

  if (file.fieldname === 'thumbnail' || file.fieldname === 'avatar') {
    if (allowedImageTypes.test(ext) && file.mimetype.startsWith('image/')) {
      return cb(null, true);
    }
    return cb(new Error('Only image files (JPG, PNG, WEBP) are allowed for thumbnails and avatars.'));
  }

  // Documents and resources
  if (allowedDocTypes.test(ext) || allowedImageTypes.test(ext)) {
    return cb(null, true);
  }

  cb(new Error('Unsupported file format. Please upload PDF, DOC, ZIP, or Image files.'));
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 20 * 1024 * 1024 // 20 MB max file size
  }
});

module.exports = upload;
