const prisma = require('./prisma');
const { isAssignmentScorePassing, isCertificateEligible } = require('./certificateEligibility');

async function evaluateCourseCompletion(userId, courseId) {
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    select: {
      id: true,
      slug: true,
      title: true,
      modules: { select: { lessons: { select: { id: true } } } },
      quizzes: {
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take: 1,
        select: {
          id: true,
          title: true,
          attempts: {
            where: { userId },
            orderBy: [{ percentage: 'desc' }, { createdAt: 'desc' }],
            take: 1,
            select: { percentage: true, isPassed: true }
          }
        }
      },
      assignments: {
        select: {
          id: true,
          title: true,
          maxMarks: true,
          submissions: {
            where: { studentId: userId },
            orderBy: { submittedAt: 'desc' },
            take: 1,
            select: { status: true, marksAwarded: true }
          }
        }
      }
    }
  });

  if (!course) return null;

  // ── Lessons (70%) ─────────────────────────────────────────────────────────
  const lessonIds = course.modules.flatMap((module) => module.lessons.map((lesson) => lesson.id));
  const completedLessonIds = lessonIds.length
    ? await prisma.lessonProgress.findMany({
        where: { userId, courseId, lessonId: { in: lessonIds }, isCompleted: true },
        select: { lessonId: true }
      }).then((rows) => new Set(rows.map((row) => row.lessonId)))
    : new Set();

  const allLessonsComplete = lessonIds.length === 0 || completedLessonIds.size >= lessonIds.length;
  // Lessons contribute up to 70% proportionally while in progress
  const lessonsScore = lessonIds.length > 0
    ? Math.round((completedLessonIds.size / lessonIds.length) * 70)
    : 70; // No lessons in course → treat as complete

  // ── MCQ / Quiz (10%) ──────────────────────────────────────────────────────
  const finalQuiz = course.quizzes[0] || null;
  const finalQuizAttempt = finalQuiz?.attempts[0] || null;
  const finalQuizPassed = Boolean(finalQuizAttempt && Number(finalQuizAttempt.percentage) >= 70);
  const quizRequired = Boolean(finalQuiz);
  const quizConditionMet = quizRequired && finalQuizPassed;
  // MCQ contributes 10% only when passed (or not required)
  const mcqScore = quizRequired ? (finalQuizPassed ? 10 : 0) : 10;

  // ── Assignment (10% submitted + 10% graded by instructor) ─────────────────
  const assignmentStatuses = course.assignments.map((assignment) => {
    const submission = assignment.submissions[0] || null;
    const passed = Boolean(
      submission?.status === 'GRADED' &&
      submission.marksAwarded !== null &&
      isAssignmentScorePassing(submission.marksAwarded, assignment.maxMarks)
    );
    return {
      id: assignment.id,
      title: assignment.title,
      submitted: Boolean(submission),
      graded: submission?.status === 'GRADED',
      passed,
      marksAwarded: submission?.marksAwarded ?? null,
      maxMarks: assignment.maxMarks
    };
  });

  const hasAssignments = assignmentStatuses.length > 0;
  // At least one assignment submitted by the student
  const anyAssignmentSubmitted = hasAssignments && assignmentStatuses.some((a) => a.submitted);
  const anyAssignmentGraded = hasAssignments && assignmentStatuses.some((a) => a.graded);
  const assignmentScorePassed = hasAssignments && assignmentStatuses.some((a) => a.passed);

  // Assignment-submitted contributes 10%
  const assignmentSubmittedScore = anyAssignmentSubmitted ? 10 : 0;
  // Assignment-graded (instructor marks) contributes final 10%
  const assignmentGradedScore = anyAssignmentGraded ? 10 : 0;

  // ── Total weighted progress (capped at 100) ───────────────────────────────
  const progressPercentage = Math.min(
    100,
    lessonsScore + mcqScore + assignmentSubmittedScore + assignmentGradedScore
  );

  // ── Completion: ALL four conditions must be fully met ─────────────────────
  const isComplete = isCertificateEligible({
    allLessonsComplete,
    quizPassed: quizConditionMet,
    assignmentSubmitted: anyAssignmentSubmitted,
    assignmentReviewed: anyAssignmentGraded,
    assignmentScorePassed
  });

  // ── Certificate: ONLY generate when all conditions are truly met ──────────
  let certificate = null;
  let certificateGenerated = false;

  const existingCertificate = await prisma.certificate.findUnique({
    where: { userId_courseId: { userId, courseId } },
    include: {
      course: {
        include: {
          instructor: { select: { name: true, headline: true } },
          category: { select: { name: true } }
        }
      },
      user: { select: { name: true, email: true } }
    }
  });

  if (isComplete) {
    // Mark enrollment completed
    await prisma.enrollment.updateMany({
      where: { userId, courseId },
      data: { status: 'COMPLETED', completedAt: new Date() }
    });

    certificate = existingCertificate;

    if (!certificate) {
      const cleanSlug = (course.slug || 'COURSE')
        .replace(/[^A-Za-z0-9]/g, '')
        .toUpperCase()
        .slice(0, 4) || 'EDUP';
      const randomHex = Math.random().toString(36).substring(2, 8).toUpperCase();
      certificate = await prisma.certificate.create({
        data: {
          certificateId: `CERT-${new Date().getFullYear()}-${cleanSlug}-${randomHex}`,
          userId,
          courseId,
          completionScore: 100,
          issueDate: new Date()
        },
        include: {
          course: {
            include: {
              instructor: { select: { name: true, headline: true } },
              category: { select: { name: true } }
            }
          },
          user: { select: { name: true, email: true } }
        }
      });
      certificateGenerated = true;
      await prisma.notification.create({
        data: {
          userId,
          title: 'Certificate Awarded! 🎓',
          message: `Congratulations! You completed all requirements for "${course.title}" — course content, MCQ, and your assignment has been marked by the instructor. Your official certificate is now ready to view and download.`,
          type: 'CERTIFICATE',
          link: '/student/certificates'
        }
      });
    }
  } else if (!existingCertificate) {
    // Not complete and no existing certificate — keep enrollment ACTIVE
    // Only reset status if it isn't already COMPLETED (don't downgrade a legitimately completed enrollment)
    await prisma.enrollment.updateMany({
      where: { userId, courseId, status: { not: 'COMPLETED' } },
      data: { status: 'ACTIVE', completedAt: null }
    });
  } else {
    // Preserve historical records, but do not expose them while current
    // eligibility requirements are unmet.
    certificate = isComplete ? existingCertificate : null;
  }

  return {
    isComplete,
    progressPercentage,
    breakdown: {
      lessonsScore,
      mcqScore,
      assignmentSubmittedScore,
      assignmentGradedScore
    },
    // Legacy fields for compatibility
    totalRequirements: 4,
    completedRequirements: [
      allLessonsComplete,
      quizConditionMet,
      anyAssignmentSubmitted,
      anyAssignmentGraded && assignmentScorePassed
    ].filter(Boolean).length,
    allLessonsComplete,
    completedLessons: completedLessonIds.size,
    totalLessons: lessonIds.length,
    finalQuiz: finalQuiz
      ? {
          id: finalQuiz.id,
          title: finalQuiz.title,
          score: finalQuizAttempt ? Number(finalQuizAttempt.percentage) : null,
          passed: finalQuizPassed,
          required: quizRequired
        }
      : null,
    assignments: assignmentStatuses,
    assignmentScorePassed,
    certificate,
    certificateGenerated
  };
}

module.exports = { evaluateCourseCompletion };
