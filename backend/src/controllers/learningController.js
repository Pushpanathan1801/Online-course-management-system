const prisma = require('../utils/prisma');
const { evaluateCourseCompletion } = require('../utils/courseCompletion');

// GET /api/learning/:courseId
const getCourseCurriculum = async (req, res, next) => {
  try {
    const courseId = parseInt(req.params.courseId);
    const userId = req.user.id;

    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        instructor: { select: { id: true, name: true, avatar: true, headline: true } },
        category: true,
        modules: {
          orderBy: { orderIndex: 'asc' },
          include: {
            lessons: {
              orderBy: { orderIndex: 'asc' }
            }
          }
        },
        quizzes: {
          select: {
            id: true,
            title: true,
            description: true,
            passingScore: true,
            timeLimitMinutes: true,
            _count: { select: { questions: true } }
          }
        },
        assignments: {
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            title: true,
            description: true,
            dueDate: true,
            maxMarks: true,
            attachmentUrl: true
          }
        }
      }
    });

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found.' });
    }

    // Check authorization: Enrolled student, or course instructor, or admin
    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId
        }
      }
    });

    const isPrivileged = req.user.role === 'ADMIN' || course.instructorId === userId;
    if (!enrollment && !isPrivileged) {
      return res.status(403).json({
        success: false,
        message: 'You must be enrolled in this course to access the learning curriculum.'
      });
    }

    // Fetch user's completed lessons
    const userProgress = await prisma.lessonProgress.findMany({
      where: {
        userId,
        courseId
      }
    });

    const completedLessonMap = new Map();
    userProgress.forEach((p) => {
      completedLessonMap.set(p.lessonId, p.isCompleted);
    });

    let totalLessonsCount = 0;
    let completedLessonsCount = 0;

    const modulesWithStatus = course.modules.map((m) => {
      const lessons = m.lessons.map((l) => {
        totalLessonsCount++;
        const isDone = completedLessonMap.get(l.id) || false;
        if (isDone) completedLessonsCount++;
        return {
          ...l,
          isCompleted: isDone
        };
      });
      return {
        ...m,
        lessons
      };
    });

    const completion = req.user.role === 'STUDENT'
      ? await evaluateCourseCompletion(userId, courseId)
      : null;

    res.json({
      success: true,
      course: {
        id: course.id,
        title: course.title,
        slug: course.slug,
        subtitle: course.subtitle,
        language: course.language || 'English',
        instructor: course.instructor,
        category: course.category,
        totalLessons: totalLessonsCount,
        completedLessons: completedLessonsCount,
        progressPercentage: completion?.progressPercentage ?? 0,
        completion,
        modules: modulesWithStatus,
        quizzes: course.quizzes,
        assignments: course.assignments,
        certificate: completion?.certificate || null
      }
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/learning/:courseId/progress
const toggleLessonProgress = async (req, res, next) => {
  try {
    const courseId = parseInt(req.params.courseId);
    const { lessonId, isCompleted = true } = req.body;
    const userId = req.user.id;

    if (!lessonId) {
      return res.status(400).json({ success: false, message: 'Lesson ID is required.' });
    }

    const numericLessonId = parseInt(lessonId);
    const lesson = await prisma.lesson.findFirst({ where: { id: numericLessonId, module: { courseId } }, select: { id: true } });
    if (!lesson) return res.status(404).json({ success: false, message: 'Lesson not found in this course.' });
    if (req.user.role === 'STUDENT') {
      const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId, courseId } } });
      if (!enrollment) return res.status(403).json({ success: false, message: 'Enroll in this course to update lesson progress.' });
    }

    // Upsert lesson progress
    const progress = await prisma.lessonProgress.upsert({
      where: {
        userId_lessonId: {
          userId,
          lessonId: numericLessonId
        }
      },
      update: {
        isCompleted,
        completedAt: isCompleted ? new Date() : null
      },
      create: {
        userId,
        lessonId: numericLessonId,
        courseId,
        isCompleted,
        completedAt: isCompleted ? new Date() : null
      }
    });

    // Recompute total progress
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        modules: {
          include: {
            lessons: { select: { id: true } }
          }
        }
      }
    });

    const totalLessons = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);
    const completion = req.user.role === 'STUDENT'
      ? await evaluateCourseCompletion(userId, courseId)
      : null;
    const completedCount = completion?.completedLessons ?? await prisma.lessonProgress.count({ where: { userId, courseId, isCompleted: true } });
    const progressPercentage = completion?.progressPercentage ?? (totalLessons > 0 ? Math.round(completedCount / totalLessons * 100) : 0);

    res.json({
      success: true,
      message: isCompleted ? 'Lesson marked as complete!' : 'Lesson marked as incomplete.',
      progress,
      totalLessons,
      completedLessons: completedCount,
      progressPercentage,
      completion,
      certificate: completion?.certificateGenerated ? completion.certificate : null
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCourseCurriculum,
  toggleLessonProgress
};
