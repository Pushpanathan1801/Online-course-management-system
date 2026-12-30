const express = require('express');
const router = express.Router();
const { getCourseCurriculum, toggleLessonProgress } = require('../controllers/learningController');
const { protect } = require('../middleware/authMiddleware');

router.get('/:courseId', protect, getCourseCurriculum);
router.post('/:courseId/progress', protect, toggleLessonProgress);

module.exports = router;
