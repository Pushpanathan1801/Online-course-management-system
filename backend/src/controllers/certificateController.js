const prisma = require('../utils/prisma');
const { evaluateCourseCompletion } = require('../utils/courseCompletion');

// GET /api/certificates/my (Student's certificates)
// IMPORTANT: This ONLY reads existing certificates. It does NOT call evaluateCourseCompletion()
// to prevent auto-generating certificates when the student loads the page.
const getMyCertificates = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const enrollments = await prisma.enrollment.findMany({
      where: { userId },
      select: { courseId: true }
    });
    const completions = new Map(await Promise.all(enrollments.map(async ({ courseId }) => [
      courseId,
      await evaluateCourseCompletion(userId, courseId)
    ])));

    const storedCertificates = await prisma.certificate.findMany({
      where: { userId },
      include: {
        course: {
          include: {
            instructor: { select: { name: true, headline: true } },
            category: { select: { name: true } }
          }
        },
        user: { select: { name: true, email: true } }
      },
      orderBy: { issueDate: 'desc' }
    });
    const eligibleCertificates = await Promise.all(storedCertificates.map(async (certificate) => {
      const completion = completions.get(certificate.courseId) ||
        await evaluateCourseCompletion(userId, certificate.courseId);
      return completion?.isComplete && completion.certificate?.id === certificate.id
        ? completion.certificate
        : null;
    }));
    const certificates = eligibleCertificates.filter(Boolean);

    res.json({
      success: true,
      certificates
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/certificates/:id
const getCertificateById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const isNum = !isNaN(id);

    const where = isNum ? { id: parseInt(id) } : { certificateId: id };

    const certificate = await prisma.certificate.findUnique({
      where,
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

    if (!certificate) {
      return res.status(404).json({ success: false, message: 'Certificate not found.' });
    }

    if (req.user.role !== 'ADMIN' && certificate.userId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'You cannot access this certificate.' });
    }
    const completion = await evaluateCourseCompletion(certificate.userId, certificate.courseId);
    if (!completion?.isComplete || completion.certificate?.id !== certificate.id) {
      return res.status(404).json({ success: false, message: 'Certificate is locked until all course and assignment requirements are met.' });
    }

    res.json({
      success: true,
      certificate
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/certificates/verify/:certificateId (Public verification)
const verifyCertificate = async (req, res, next) => {
  try {
    const { certificateId } = req.params;

    const certificate = await prisma.certificate.findUnique({
      where: { certificateId: certificateId.trim() },
      include: {
        course: {
          include: {
            instructor: { select: { name: true, headline: true } },
            category: { select: { name: true } }
          }
        },
        user: { select: { name: true } }
      }
    });

    if (!certificate) {
      return res.status(404).json({
        success: false,
        verified: false,
        message: 'Invalid certificate ID. No verified record was found in the database.'
      });
    }

    const completion = await evaluateCourseCompletion(certificate.userId, certificate.courseId);
    if (!completion?.isComplete || completion.certificate?.id !== certificate.id) {
      return res.status(404).json({
        success: false,
        verified: false,
        message: 'Certificate requirements are no longer met.'
      });
    }

    res.json({
      success: true,
      verified: true,
      message: 'Certificate is authentic and valid.',
      certificate: {
        certificateId: certificate.certificateId,
        studentName: certificate.user.name,
        courseTitle: certificate.course.title,
        instructorName: certificate.course.instructor.name,
        categoryName: certificate.course.category.name,
        issueDate: certificate.issueDate,
        completionScore: certificate.completionScore
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMyCertificates,
  getCertificateById,
  verifyCertificate
};
