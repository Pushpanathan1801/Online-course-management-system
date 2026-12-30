const prisma = require('../utils/prisma');

// GET /api/instructor/dashboard-stats
const getDashboardStats = async (req, res, next) => {
  try {
    const instructorId = req.user.id;

    // Fetch instructor courses
    const courses = await prisma.course.findMany({
      where: { instructorId },
      include: {
        enrollments: true,
        reviews: true,
        payments: true,
        modules: {
          include: { lessons: { select: { id: true } } }
        }
      }
    });

    const totalCourses = courses.length;
    const courseIds = courses.map((c) => c.id);

    // Total unique enrolled students
    const enrollments = await prisma.enrollment.findMany({
      where: { courseId: { in: courseIds } },
      include: {
        user: { select: { id: true, name: true, email: true, avatar: true } },
        course: { select: { id: true, title: true } }
      }
    });

    const uniqueStudentIds = new Set(enrollments.map((e) => e.userId));
    const totalStudents = uniqueStudentIds.size;

    // Total revenue from instructor courses
    const payments = await prisma.payment.findMany({
      where: {
        courseId: { in: courseIds },
        status: 'PAID'
      }
    });
    const totalRevenue = payments.reduce((sum, p) => sum + parseFloat(p.amount), 0);

    // Completed courses count
    const completedEnrollments = enrollments.filter((e) => e.status === 'COMPLETED').length;

    // Average rating
    let allRatings = [];
    courses.forEach((c) => {
      c.reviews.forEach((r) => allRatings.push(r.rating));
    });
    const avgRating = allRatings.length > 0
      ? (allRatings.reduce((sum, r) => sum + r, 0) / allRatings.length).toFixed(1)
      : '5.0';

    // Per course analytics breakdown
    const courseAnalytics = courses.map((c) => {
      const cEnrollments = c.enrollments.length;
      const cCompleted = c.enrollments.filter((e) => e.status === 'COMPLETED').length;
      const cRatings = c.reviews.map((r) => r.rating);
      const cAvg = cRatings.length > 0
        ? (cRatings.reduce((a, b) => a + b, 0) / cRatings.length).toFixed(1)
        : '5.0';
      const cRevenue = c.payments
        .filter((p) => p.status === 'PAID')
        .reduce((sum, p) => sum + parseFloat(p.amount), 0);

      return {
        id: c.id,
        title: c.title,
        status: c.status,
        enrolledCount: cEnrollments,
        completedCount: cCompleted,
        completionRate: cEnrollments > 0 ? Math.round((cCompleted / cEnrollments) * 100) : 0,
        averageRating: parseFloat(cAvg),
        revenue: cRevenue.toFixed(2)
      };
    });

    // Pending assignment submissions needing correction across the platform
    const pendingSubmissionsCount = await prisma.assignmentSubmission.count({
      where: { status: 'SUBMITTED' }
    });

    const recentSubmissions = await prisma.assignmentSubmission.findMany({
      where: { status: 'SUBMITTED' },
      take: 5,
      orderBy: { submittedAt: 'desc' },
      include: {
        student: { select: { id: true, name: true, email: true, avatar: true } },
        assignment: { select: { id: true, title: true, maxMarks: true, course: { select: { id: true, title: true } } } }
      }
    });

    res.json({
      success: true,
      stats: {
        totalCourses,
        totalStudents,
        totalRevenue: totalRevenue.toFixed(2),
        completedCourses: completedEnrollments,
        averageRating: parseFloat(avgRating),
        pendingAssignments: pendingSubmissionsCount
      },
      recentSubmissions,
      courseAnalytics,
      recentEnrollments: enrollments.slice(0, 10)
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/instructor/students
const getInstructorStudents = async (req, res, next) => {
  try {
    const instructorId = req.user.id;

    const courses = await prisma.course.findMany({
      where: { instructorId },
      select: { id: true, title: true }
    });

    const courseIds = courses.map((c) => c.id);

    const enrollments = await prisma.enrollment.findMany({
      where: { courseId: { in: courseIds } },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            avatar: true,
            createdAt: true
          }
        },
        course: { select: { id: true, title: true } }
      },
      orderBy: { enrolledAt: 'desc' }
    });

    res.json({
      success: true,
      count: enrollments.length,
      enrollments
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getInstructorStudents
};
