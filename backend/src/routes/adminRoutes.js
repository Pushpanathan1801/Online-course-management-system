const express = require('express');
const router = express.Router();
const {
  getAdminStatistics,
  getAllUsers,
  updateUserStatus,
  deleteUser,
  getAdminCourses,
  updateCourseApproval,
  getAllEnrollments,
  getAllCertificates
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

// All admin routes are protected and strictly require ADMIN role
router.use(protect, authorize('ADMIN'));

router.get('/statistics', getAdminStatistics);
router.get('/users', getAllUsers);
router.put('/users/:id/status', updateUserStatus);
router.delete('/users/:id', deleteUser);
router.get('/courses', getAdminCourses);
router.put('/courses/:id/approval', updateCourseApproval);
router.get('/enrollments', getAllEnrollments);
router.get('/certificates', getAllCertificates);

module.exports = router;
