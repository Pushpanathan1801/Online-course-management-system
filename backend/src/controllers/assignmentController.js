const prisma = require('../utils/prisma');
const { evaluateCourseCompletion } = require('../utils/courseCompletion');

// GET /api/assignments (Students view enrolled assignments, Instructors view assignments they created)
const getAssignments = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { courseId } = req.query;

    const where = {};
    if (courseId) {
      where.courseId = parseInt(courseId);
    }

    if (req.user.role === 'STUDENT') {
      // Find courses enrolled by student
      const enrollments = await prisma.enrollment.findMany({
        where: { userId },
        select: { courseId: true }
      });
      let courseIds = enrollments.map((e) => e.courseId);
      if (courseId) courseIds = courseIds.filter((id) => id === parseInt(courseId));
      where.courseId = { in: courseIds };
    } else if (req.user.role === 'INSTRUCTOR') {
      // Any instructor can view and correct assignments across the platform
      if (courseId) {
        where.courseId = parseInt(courseId);
      }
    }

    const assignments = await prisma.assignment.findMany({
      where,
      include: {
        course: { select: { id: true, title: true, instructorId: true } },
        submissions: {
          where: req.user.role === 'STUDENT' ? { studentId: userId } : undefined,
          include: {
            student: { select: { id: true, name: true, email: true, avatar: true } }
          },
          orderBy: { submittedAt: 'desc' }
        },
        _count: { select: { submissions: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    if (req.user.role === 'STUDENT') {
      const completionByCourse = new Map();
      for (const courseId of new Set(assignments.map((asg) => asg.courseId))) {
        completionByCourse.set(courseId, await evaluateCourseCompletion(userId, courseId));
      }
      const assignmentsWithCert = assignments.map((asg) => ({
        ...asg,
        certificate: completionByCourse.get(asg.courseId)?.certificate || null
      }));
      return res.json({
        success: true,
        count: assignmentsWithCert.length,
        assignments: assignmentsWithCert
      });
    }

    res.json({
      success: true,
      count: assignments.length,
      assignments
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/assignments (Instructor or Admin)
const createAssignment = async (req, res, next) => {
  try {
    const { courseId, title, description, dueDate, maxMarks } = req.body;

    if (!courseId || !title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Course, Title, and Description are required.'
      });
    }

    const course = await prisma.course.findUnique({ where: { id: parseInt(courseId) }, select: { instructorId: true } });
    if (!course) return res.status(404).json({ success: false, message: 'Course not found.' });
    if (req.user.role === 'INSTRUCTOR' && course.instructorId !== req.user.id) return res.status(403).json({ success: false, message: 'You do not own this course.' });

    let attachmentUrl = null;
    if (req.file) {
      attachmentUrl = `/uploads/assignments/${req.file.filename}`;
    }

    const assignment = await prisma.assignment.create({
      data: {
        courseId: parseInt(courseId),
        title: title.trim(),
        description: description.trim(),
        dueDate: dueDate ? new Date(dueDate) : null,
        maxMarks: parseInt(maxMarks) || 100,
        attachmentUrl
      }
    });

    res.status(201).json({
      success: true,
      message: 'Assignment created successfully.',
      assignment
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/assignments/:id/submit (Student)
const submitAssignment = async (req, res, next) => {
  try {
    const assignmentId = parseInt(req.params.id);
    const studentId = req.user.id;
    const { submissionText } = req.body;

    let fileUrl = null;
    if (req.file) {
      fileUrl = `/uploads/assignments/${req.file.filename}`;
    }

    if (!submissionText && !fileUrl) {
      return res.status(400).json({
        success: false,
        message: 'Please provide either text content or upload a file for your submission.'
      });
    }

    // Check if already submitted
    const assignment = await prisma.assignment.findUnique({ where: { id: assignmentId }, select: { id: true, courseId: true } });
    if (!assignment) return res.status(404).json({ success: false, message: 'Assignment not found.' });
    if (req.user.role === 'STUDENT') {
      const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: studentId, courseId: assignment.courseId } } });
      if (!enrollment) return res.status(403).json({ success: false, message: 'Enroll in this course before submitting its assignment.' });
    }

    const existingSubmission = await prisma.assignmentSubmission.findFirst({
      where: { assignmentId, studentId }
    });

    let submission;
    if (existingSubmission) {
      submission = await prisma.assignmentSubmission.update({
        where: { id: existingSubmission.id },
        data: {
          submissionText: submissionText !== undefined ? submissionText : existingSubmission.submissionText,
          fileUrl: fileUrl || existingSubmission.fileUrl,
          status: 'SUBMITTED',
          submittedAt: new Date(),
          marksAwarded: null,
          feedback: null,
          gradedAt: null
        }
      });
    } else {
      submission = await prisma.assignmentSubmission.create({
        data: {
          assignmentId,
          studentId,
          submissionText,
          fileUrl,
          status: 'SUBMITTED'
        }
      });
    }

    // Find course and student details for instructor notification
    const studentUser = await prisma.user.findUnique({
      where: { id: studentId },
      select: { id: true, name: true, email: true }
    });

    const fullAssignment = await prisma.assignment.findUnique({
      where: { id: assignmentId },
      include: { course: { select: { id: true, title: true } } }
    });

    // Notify ALL instructors on the platform with Student ID
    const instructors = await prisma.user.findMany({
      where: { role: 'INSTRUCTOR', status: 'ACTIVE' },
      select: { id: true }
    });

    if (instructors.length > 0 && fullAssignment && studentUser) {
      await prisma.notification.createMany({
        data: instructors.map((inst) => ({
          userId: inst.id,
          title: 'New Assignment Submitted for Correction',
          message: `Student ID #${studentUser.id} (${studentUser.name}) submitted an assignment for "${fullAssignment.title}" in course "${fullAssignment.course.title}". Needs correction.`,
          type: 'ASSIGNMENT',
          link: '/instructor/assignments'
        }))
      });
    }

    const courseCompletion = req.user.role === 'STUDENT'
      ? await evaluateCourseCompletion(studentId, assignment.courseId)
      : null;

    res.status(201).json({
      success: true,
      message: 'Assignment submitted successfully!',
      submission,
      courseCompletion
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/assignments/submissions/:submissionId/grade (Any Instructor or Admin)
const gradeSubmission = async (req, res, next) => {
  try {
    const submissionId = parseInt(req.params.submissionId);
    const { marksAwarded, feedback } = req.body;

    if (marksAwarded === undefined) {
      return res.status(400).json({ success: false, message: 'Marks awarded is required.' });
    }

    const submission = await prisma.assignmentSubmission.findUnique({
      where: { id: submissionId },
      include: {
        assignment: { select: { title: true, maxMarks: true, courseId: true, course: { select: { id: true, title: true, instructorId: true } } }, },
        student: { select: { id: true, name: true, email: true } }
      }
    });

    if (!submission) {
      return res.status(404).json({ success: false, message: 'Submission not found.' });
    }

    const awardedMarks = parseInt(marksAwarded);
    if (!Number.isFinite(awardedMarks) || awardedMarks < 0 || awardedMarks > submission.assignment.maxMarks) {
      return res.status(400).json({ success: false, message: `Marks must be between 0 and ${submission.assignment.maxMarks}.` });
    }

    const updated = await prisma.assignmentSubmission.update({
      where: { id: submissionId },
      data: {
        marksAwarded: awardedMarks,
        feedback: feedback || null,
        status: 'GRADED',
        gradedAt: new Date()
      }
    });

    // Notify student account that Assignment has been corrected and marks awarded
    await prisma.notification.create({
      data: {
        userId: submission.studentId,
        title: 'Assignment Corrected & Marks Awarded',
        message: `Your assignment "${submission.assignment.title}" has been corrected by instructor ${req.user.name}. You received ${awardedMarks}/${submission.assignment.maxMarks} marks.`,
        type: 'ASSIGNMENT',
        link: '/student/assignments'
      }
    });

    // Evaluate course completion to automatically unlock certificate if requirements are met
    const courseCompletion = await evaluateCourseCompletion(submission.studentId, submission.assignment.courseId);

    res.json({
      success: true,
      message: 'Submission graded and marks saved successfully.',
      submission: updated,
      courseCompletion
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAssignments,
  createAssignment,
  submitAssignment,
  gradeSubmission
};
