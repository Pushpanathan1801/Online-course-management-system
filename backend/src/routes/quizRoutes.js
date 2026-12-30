const express = require('express');
const router = express.Router();
const {
  getCourseQuizzes,
  getQuizById,
  createQuiz,
  submitQuiz,
  getMyAttempts
} = require('../controllers/quizController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/my-attempts', protect, getMyAttempts);
router.get('/course/:courseId', protect, getCourseQuizzes);
router.get('/:id', protect, getQuizById);
router.post('/:id/submit', protect, submitQuiz);
router.post('/', protect, authorize('INSTRUCTOR', 'ADMIN'), createQuiz);

module.exports = router;
