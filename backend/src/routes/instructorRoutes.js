const express = require('express');
const router = express.Router();
const { getDashboardStats, getInstructorStudents } = require('../controllers/instructorController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/dashboard-stats', protect, authorize('INSTRUCTOR', 'ADMIN'), getDashboardStats);
router.get('/students', protect, authorize('INSTRUCTOR', 'ADMIN'), getInstructorStudents);

module.exports = router;
