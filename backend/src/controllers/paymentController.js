const prisma = require('../utils/prisma');

// POST /api/payments/process-mock
const processMockPayment = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { courseId, paymentMethod = 'Card', cardDetails } = req.body;

    if (!courseId) {
      return res.status(400).json({ success: false, message: 'Course ID is required.' });
    }

    const numericCourseId = parseInt(courseId);
    const course = await prisma.course.findUnique({
      where: { id: numericCourseId }
    });

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found.' });
    }

    // Check if already enrolled
    const existingEnrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: { userId, courseId: numericCourseId }
      }
    });

    if (existingEnrollment) {
      return res.status(400).json({
        success: false,
        message: 'You already own this course.'
      });
    }

    // Generate transaction ID
    const transactionId = `TXN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    // Create payment
    const payment = await prisma.payment.create({
      data: {
        userId,
        courseId: numericCourseId,
        amount: course.price,
        currency: 'USD',
        transactionId,
        paymentMethod,
        status: 'PAID'
      }
    });

    // Create enrollment
    const enrollment = await prisma.enrollment.create({
      data: {
        userId,
        courseId: numericCourseId,
        status: 'ACTIVE'
      }
    });

    // Notify user
    await prisma.notification.create({
      data: {
        userId,
        title: 'Payment Successful',
        message: `Your payment of $${course.price} for "${course.title}" was successful. Order Reference: ${transactionId}.`,
        type: 'PAYMENT',
        link: `/student/learn/${course.id}`
      }
    });

    // Clear wishlist if present
    await prisma.wishlist.deleteMany({
      where: { userId, courseId: numericCourseId }
    });

    res.json({
      success: true,
      message: 'Payment processed successfully! You are now enrolled.',
      payment,
      enrollment
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/payments/my
const getMyPayments = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const payments = await prisma.payment.findMany({
      where: { userId },
      include: {
        course: { select: { id: true, title: true, thumbnail: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json({
      success: true,
      count: payments.length,
      payments
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/payments (Admin)
const getAllPayments = async (req, res, next) => {
  try {
    const payments = await prisma.payment.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        course: { select: { id: true, title: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    const totalRevenue = payments
      .filter((p) => p.status === 'PAID')
      .reduce((sum, p) => sum + parseFloat(p.amount), 0);

    res.json({
      success: true,
      totalRevenue: totalRevenue.toFixed(2),
      count: payments.length,
      payments
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  processMockPayment,
  getMyPayments,
  getAllPayments
};
