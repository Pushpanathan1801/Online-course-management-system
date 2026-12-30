const express = require('express');
const router = express.Router();
const { addCourseReview, getCourseReviews } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

router.get('/course/:courseId', getCourseReviews);
router.post('/', protect, addCourseReview);

module.exports = router;
