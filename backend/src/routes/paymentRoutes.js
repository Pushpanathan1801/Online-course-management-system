const express = require('express');
const router = express.Router();
const {
  processMockPayment,
  getMyPayments,
  getAllPayments
} = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/process-mock', protect, processMockPayment);
router.get('/my', protect, getMyPayments);
router.get('/', protect, authorize('ADMIN'), getAllPayments);

module.exports = router;
