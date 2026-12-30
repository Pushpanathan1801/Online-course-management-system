const express = require('express');
const router = express.Router();
const {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  addModule,
  addLesson,
  updateLesson,
  deleteLesson
} = require('../controllers/courseController');
const { protect, authorize, optionalAuth } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', optionalAuth, getAllCourses);
router.get('/:identifier', optionalAuth, getCourseById);

// Protected routes
router.post('/', protect, authorize('INSTRUCTOR', 'ADMIN'), upload.single('thumbnail'), createCourse);
router.put('/:id', protect, authorize('INSTRUCTOR', 'ADMIN'), upload.single('thumbnail'), updateCourse);
router.delete('/:id', protect, authorize('INSTRUCTOR', 'ADMIN'), deleteCourse);

// Module & lesson management
router.post('/:id/modules', protect, authorize('INSTRUCTOR', 'ADMIN'), addModule);
router.post('/modules/:moduleId/lessons', protect, authorize('INSTRUCTOR', 'ADMIN'), upload.single('resource'), addLesson);
router.put('/lessons/:lessonId', protect, authorize('INSTRUCTOR', 'ADMIN'), upload.single('resource'), updateLesson);
router.delete('/lessons/:lessonId', protect, authorize('INSTRUCTOR', 'ADMIN'), deleteLesson);

module.exports = router;
