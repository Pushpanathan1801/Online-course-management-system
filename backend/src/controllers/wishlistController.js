const prisma = require('../utils/prisma');

// GET /api/wishlist
const getWishlist = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const wishlistItems = await prisma.wishlist.findMany({
      where: { userId },
      include: {
        course: {
          include: {
            category: true,
            instructor: { select: { name: true, avatar: true } },
            reviews: { select: { rating: true } },
            _count: { select: { enrollments: true, modules: true } }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    const courses = wishlistItems.map((item) => {
      const totalRatings = item.course.reviews.length;
      const avgRating = totalRatings > 0
        ? (item.course.reviews.reduce((sum, r) => sum + r.rating, 0) / totalRatings).toFixed(1)
        : '5.0';

      return {
        wishlistId: item.id,
        addedAt: item.createdAt,
        ...item.course,
        averageRating: parseFloat(avgRating)
      };
    });

    res.json({
      success: true,
      count: courses.length,
      wishlist: courses
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/wishlist/:courseId
const addToWishlist = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const courseId = parseInt(req.params.courseId);

    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found.' });
    }

    const existing = await prisma.wishlist.findUnique({
      where: {
        userId_courseId: { userId, courseId }
      }
    });

    if (existing) {
      return res.status(400).json({ success: false, message: 'Course is already in your wishlist.' });
    }

    const item = await prisma.wishlist.create({
      data: { userId, courseId }
    });

    res.status(201).json({
      success: true,
      message: 'Added to wishlist.',
      item
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/wishlist/:courseId
const removeFromWishlist = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const courseId = parseInt(req.params.courseId);

    await prisma.wishlist.deleteMany({
      where: { userId, courseId }
    });

    res.json({
      success: true,
      message: 'Removed from wishlist.'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getWishlist,
  addToWishlist,
  removeFromWishlist
};
