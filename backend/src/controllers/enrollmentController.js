const prisma = require('../utils/prisma');
const { evaluateCourseCompletion } = require('../utils/courseCompletion');

// POST /api/enrollments
const enrollCourse = async (req, res, next) => {
  try {
    const { courseId, paymentMethod = 'Card', transactionId } = req.body;
    const userId = req.user.id;

    if (!courseId) {
      return res.status(400).json({ success: false, message: 'Course ID is required.' });
    }

    const numericCourseId = parseInt(courseId);

    const course = await prisma.course.findUnique({
      where: { id: numericCourseId },
      include: { instructor: true }
    });

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found.' });
    }

    // Check duplicate enrollment
    const existingEnrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId: numericCourseId
        }
      }
    });

    if (existingEnrollment) {
      return res.status(400).json({
        success: false,
        message: 'You are already enrolled in this course.'
      });
    }

    // Create payment record if course has a price or create free enrollment
    const txnId = transactionId || `TXN-DEMO-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const payment = await prisma.payment.create({
      data: {
        userId,
        courseId: numericCourseId,
        amount: course.price,
        currency: 'USD',
        transactionId: txnId,
        paymentMethod: course.isFree ? 'Free Enrollment' : paymentMethod,
        status: 'PAID'
      }
    });

    // Create enrollment record
    const enrollment = await prisma.enrollment.create({
      data: {
        userId,
        courseId: numericCourseId,
        status: 'ACTIVE'
      }
    });

    // Send notification to student
    await prisma.notification.create({
      data: {
        userId,
        title: 'Course Enrollment Confirmed!',
        message: `You have successfully enrolled in "${course.title}". Start learning right away!`,
        type: 'ENROLLMENT',
        link: `/student/learn/${course.id}`
      }
    });

    // Remove from wishlist if it was wishlisted
    await prisma.wishlist.deleteMany({
      where: {
        userId,
        courseId: numericCourseId
      }
    });

    res.status(201).json({
      success: true,
      message: `Enrolled successfully in ${course.title}!`,
      enrollment,
      payment
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/enrollments/my-courses
// Uses evaluateCourseCompletion() to compute the 70/10/10/10 weighted progress.
// NOTE: evaluateCourseCompletion() will only generate a certificate when ALL conditions
// are truly met (isComplete === true). Loading this page mid-progress will NOT generate certs.
const getMyCourses = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const enrollments = await prisma.enrollment.findMany({
      where: { userId },
      orderBy: { enrolledAt: 'desc' },
      include: {
        course: {
          include: {
            category: true,
            instructor: { select: { id: true, name: true, avatar: true } },
            modules: {
              include: {
                lessons: { select: { id: true } }
              }
            }
          }
        }
      }
    });

    // Compute weighted progress (70/10/10/10) for each enrollment
    const coursesWithProgress = await Promise.all(
      enrollments.map(async (enr) => {
        const totalLessons = enr.course.modules.reduce(
          (sum, mod) => sum + mod.lessons.length,
          0
        );

        const completedCount = await prisma.lessonProgress.count({
          where: {
            userId,
            courseId: enr.courseId,
            isCompleted: true
          }
        });

        // evaluateCourseCompletion uses the new 70/10/10/10 model.
        // Certificate is only generated inside it when truly isComplete === true.
        const completion = await evaluateCourseCompletion(userId, enr.courseId);
        const progressPercent = completion
          ? completion.progressPercentage
          : (totalLessons > 0 ? Math.round((completedCount / totalLessons) * 70) : 0);

        return {
          enrollmentId: enr.id,
          enrolledAt: enr.enrolledAt,
          status: completion?.isComplete ? 'COMPLETED' : enr.status,
          completedAt: completion?.isComplete ? (enr.completedAt || new Date()) : enr.completedAt,
          totalLessons,
          completedLessons: completedCount,
          progressPercentage: progressPercent,
          breakdown: completion?.breakdown || null,
          assignments: completion?.assignments || [],
          assignmentScorePassed: completion?.assignmentScorePassed || false,
          allLessonsComplete: completion?.allLessonsComplete || false,
          finalQuiz: completion?.finalQuiz || null,
          certificate: completion?.certificate || null,
          isComplete: completion?.isComplete || false,
          course: {
            id: enr.course.id,
            title: enr.course.title,
            slug: enr.course.slug,
            subtitle: enr.course.subtitle,
            thumbnail: enr.course.thumbnail,
            level: enr.course.level,
            durationHours: enr.course.durationHours,
            category: enr.course.category,
            instructor: enr.course.instructor
          }
        };
      })
    );

    res.json({
      success: true,
      count: coursesWithProgress.length,
      courses: coursesWithProgress
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  enrollCourse,
  getMyCourses
};
