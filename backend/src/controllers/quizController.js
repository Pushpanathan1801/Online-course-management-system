const prisma = require('../utils/prisma');
const { evaluateCourseCompletion } = require('../utils/courseCompletion');

// GET /api/quizzes/course/:courseId
const getCourseQuizzes = async (req, res, next) => {
  try {
    const courseId = parseInt(req.params.courseId);

    const course = await prisma.course.findUnique({ where: { id: courseId }, select: { instructorId: true } });
    if (!course) return res.status(404).json({ success: false, message: 'Course not found.' });
    if (req.user.role === 'STUDENT') {
      const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: req.user.id, courseId } } });
      if (!enrollment) return res.status(403).json({ success: false, message: 'Enroll in this course to view its quizzes.' });
    }
    if (req.user.role === 'INSTRUCTOR' && course.instructorId !== req.user.id) return res.status(403).json({ success: false, message: 'You do not own this course.' });

    const quizzes = await prisma.quiz.findMany({
      where: { courseId },
      include: {
        _count: { select: { questions: true, attempts: true } }
      }
    });

    res.json({
      success: true,
      quizzes
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/quizzes/:id
const getQuizById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const userId = req.user.id;
    const isInstructorOrAdmin = req.user.role === 'INSTRUCTOR' || req.user.role === 'ADMIN';

    const quiz = await prisma.quiz.findUnique({
      where: { id },
      include: {
        course: { select: { id: true, title: true, instructorId: true } },
        questions: {
          include: {
            options: {
              select: {
                id: true,
                optionText: true,
                // Only reveal isCorrect if the user is an admin or the course instructor
                isCorrect: isInstructorOrAdmin
              }
            }
          }
        },
        attempts: {
          where: { userId },
          orderBy: { createdAt: 'desc' },
          take: 5
        }
      }
    });

    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found.' });
    }

    res.json({
      success: true,
      quiz
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/quizzes (Instructor or Admin)
const createQuiz = async (req, res, next) => {
  try {
    const { courseId, moduleId, title, description, passingScore = 70, timeLimitMinutes = 15, questions } = req.body;

    if (!courseId || !title || !questions || !Array.isArray(questions)) {
      return res.status(400).json({
        success: false,
        message: 'Course ID, Quiz Title, and questions array are required.'
      });
    }

    const course = await prisma.course.findUnique({ where: { id: parseInt(courseId) }, select: { instructorId: true } });
    if (!course) return res.status(404).json({ success: false, message: 'Course not found.' });
    if (req.user.role === 'INSTRUCTOR' && course.instructorId !== req.user.id) return res.status(403).json({ success: false, message: 'You do not own this course.' });
    if (questions.some((q) => !q.questionText?.trim() || !Array.isArray(q.options) || q.options.length < 2 || q.options.filter((o) => o.isCorrect).length !== 1)) {
      return res.status(400).json({ success: false, message: 'Each question needs text, at least two options, and exactly one correct answer.' });
    }

    const quiz = await prisma.quiz.create({
      data: {
        title: title.trim(),
        description: description || null,
        passingScore: parseInt(passingScore) || 70,
        timeLimitMinutes: parseInt(timeLimitMinutes) || 15,
        courseId: parseInt(courseId),
        moduleId: moduleId ? parseInt(moduleId) : null,
        questions: {
          create: questions.map((q) => ({
            questionText: q.questionText,
            marks: parseInt(q.marks) || 1,
            explanation: q.explanation || null,
            options: {
              create: (q.options || []).map((opt) => ({
                optionText: opt.optionText,
                isCorrect: !!opt.isCorrect
              }))
            }
          }))
        }
      },
      include: {
        questions: {
          include: { options: true }
        }
      }
    });

    res.status(201).json({
      success: true,
      message: 'Quiz created successfully.',
      quiz
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/quizzes/:id/submit
const submitQuiz = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const userId = req.user.id;
    const { answers } = req.body; // e.g. { questionId: selectedOptionId }

    if (!answers || typeof answers !== 'object') {
      return res.status(400).json({
        success: false,
        message: 'Answers must be provided as a key-value object.'
      });
    }

    const quiz = await prisma.quiz.findUnique({
      where: { id },
      include: {
        course: true,
        questions: {
          include: {
            options: true
          }
        }
      }
    });

    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found.' });
    }

    let earnedScore = 0;
    let totalMarks = 0;
    let correctCount = 0;
    let wrongCount = 0;

    const questionResults = quiz.questions.map((q) => {
      totalMarks += q.marks;
      const selectedOptionId = answers[q.id];
      const correctOption = q.options.find((o) => o.isCorrect);
      const isCorrect = selectedOptionId && correctOption && selectedOptionId === correctOption.id;

      if (isCorrect) {
        earnedScore += q.marks;
        correctCount++;
      } else {
        wrongCount++;
      }

      return {
        questionId: q.id,
        questionText: q.questionText,
        marks: q.marks,
        explanation: q.explanation,
        selectedOptionId,
        correctOptionId: correctOption ? correctOption.id : null,
        isCorrect
      };
    });

    const percentage = totalMarks > 0 ? parseFloat(((earnedScore / totalMarks) * 100).toFixed(2)) : 0;
    const isPassed = percentage >= 70;

    const attempt = await prisma.quizAttempt.create({
      data: {
        userId,
        quizId: id,
        score: earnedScore,
        totalMarks,
        percentage,
        isPassed,
        answers: JSON.stringify(answers)
      }
    });

    // Send notification
    await prisma.notification.create({
      data: {
        userId,
        title: isPassed ? 'Quiz Passed!' : 'Quiz Attempt Submitted',
        message: `You scored ${percentage}% (${earnedScore}/${totalMarks}) on "${quiz.title}". Status: ${isPassed ? 'PASSED' : 'NEEDS IMPROVEMENT'}.`,
        type: 'QUIZ',
        link: `/student/quizzes`
      }
    });

    const courseCompletion = req.user.role === 'STUDENT'
      ? await evaluateCourseCompletion(userId, quiz.courseId)
      : null;

    res.json({
      success: true,
      message: isPassed ? 'Congratulations, you passed the quiz!' : 'Quiz completed. Keep practicing to improve your score!',
      result: {
        attemptId: attempt.id,
        score: earnedScore,
        totalMarks,
        percentage,
        isPassed,
        courseCompletion,
        passingScore: quiz.passingScore,
        totalQuestions: quiz.questions.length,
        correctAnswers: correctCount,
        wrongAnswers: wrongCount,
        questionResults
      }
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/quizzes/attempts/my
const getMyAttempts = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const attempts = await prisma.quizAttempt.findMany({
      where: { userId },
      include: {
        quiz: {
          include: {
            course: { select: { id: true, title: true } }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json({
      success: true,
      attempts
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCourseQuizzes,
  getQuizById,
  createQuiz,
  submitQuiz,
  getMyAttempts
};
