const express = require('express');
const router = express.Router();
const {
  getMyCertificates,
  getCertificateById,
  verifyCertificate
} = require('../controllers/certificateController');
const { protect } = require('../middleware/authMiddleware');

router.get('/verify/:certificateId', verifyCertificate);
router.get('/my', protect, getMyCertificates);
router.get('/:id', protect, getCertificateById);

module.exports = router;
