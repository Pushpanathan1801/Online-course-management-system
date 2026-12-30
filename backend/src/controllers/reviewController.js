const prisma = require('../utils/prisma');

// POST /api/reviews
const addCourseReview = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { courseId, rating, comment } = req.body;

    if (!courseId || !rating) {
      return res.status(400).json({ success: false, message: 'Course ID and rating (1-5) are required.' });
    }

    const numericCourseId = parseInt(courseId);
    const numericRating = Math.min(5, Math.max(1, parseInt(rating)));

    // Verify enrollment
    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: { userId, courseId: numericCourseId }
      }
    });

    if (!enrollment && req.user.role === 'STUDENT') {
      return res.status(403).json({
        success: false,
        message: 'Only enrolled students can leave reviews for this course.'
      });
    }

    const review = await prisma.courseReview.upsert({
      where: {
        userId_courseId: { userId, courseId: numericCourseId }
      },
      update: {
        rating: numericRating,
        comment: comment || null
      },
      create: {
        userId,
        courseId: numericCourseId,
        rating: numericRating,
        comment: comment || null
      }
    });

    res.json({
      success: true,
      message: 'Thank you for submitting your course review!',
      review
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/reviews/course/:courseId
const getCourseReviews = async (req, res, next) => {
  try {
    const courseId = parseInt(req.params.courseId);

    const reviews = await prisma.courseReview.findMany({
      where: { courseId },
      include: {
        user: { select: { id: true, name: true, avatar: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json({
      success: true,
      count: reviews.length,
      reviews
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addCourseReview,
  getCourseReviews
};
