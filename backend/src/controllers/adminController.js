const prisma = require('../utils/prisma');

// GET /api/admin/statistics
const getAdminStatistics = async (req, res, next) => {
  try {
    const [
      totalStudents,
      totalInstructors,
      totalCourses,
      totalEnrollments,
      totalCertificates,
      payments,
      recentUsers,
      recentEnrollments
    ] = await Promise.all([
      prisma.user.count({ where: { role: 'STUDENT' } }),
      prisma.user.count({ where: { role: 'INSTRUCTOR' } }),
      prisma.course.count(),
      prisma.enrollment.count(),
      prisma.certificate.count(),
      prisma.payment.findMany({ where: { status: 'PAID' }, select: { amount: true } }),
      prisma.user.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: { id: true, name: true, email: true, role: true, status: true, createdAt: true }
      }),
      prisma.enrollment.findMany({
        take: 5,
        orderBy: { enrolledAt: 'desc' },
        include: {
          user: { select: { id: true, name: true, email: true } },
          course: { select: { id: true, title: true } }
        }
      })
    ]);

    const totalRevenue = payments.reduce((sum, p) => sum + parseFloat(p.amount), 0);

    res.json({
      success: true,
      stats: {
        totalStudents,
        totalInstructors,
        totalCourses,
        totalEnrollments,
        totalCertificates,
        totalRevenue: totalRevenue.toFixed(2)
      },
      recentUsers,
      recentEnrollments
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/users
const getAllUsers = async (req, res, next) => {
  try {
    const { role, search, status } = req.query;

    const where = {};
    if (role) where.role = role.toUpperCase();
    if (status) where.status = status.toUpperCase();
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { email: { contains: search } },
        { phone: { contains: search } }
      ];
    }

    const users = await prisma.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        status: true,
        avatar: true,
        headline: true,
        createdAt: true,
        _count: {
          select: {
            enrollments: true,
            coursesTaught: true,
            certificates: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json({
      success: true,
      count: users.length,
      users
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/users/:id/status
const updateUserStatus = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const { status, role } = req.body;

    const existing = await prisma.user.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    if (role === 'ADMIN' && existing.email !== 'pushpanthansugan@gmail.com') {
      return res.status(403).json({ success: false, message: 'Only the single designated account can have the Administrator role.' });
    }

    if (existing.email === 'pushpanthansugan@gmail.com' && role && role !== 'ADMIN') {
      return res.status(403).json({ success: false, message: 'The primary Administrator account cannot be demoted.' });
    }

    const updated = await prisma.user.update({
      where: { id },
      data: {
        status: status || existing.status,
        role: role || existing.role
      },
      select: { id: true, name: true, email: true, role: true, status: true }
    });

    res.json({
      success: true,
      message: `User status updated to ${updated.status}.`,
      user: updated
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/users/:id
const deleteUser = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);

    if (id === req.user.id) {
      return res.status(400).json({ success: false, message: 'You cannot delete your own admin account.' });
    }

    await prisma.user.delete({ where: { id } });

    res.json({
      success: true,
      message: 'User deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/courses
const getAdminCourses = async (req, res, next) => {
  try {
    const courses = await prisma.course.findMany({
      include: {
        category: true,
        instructor: { select: { id: true, name: true, email: true } },
        _count: { select: { enrollments: true, modules: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json({
      success: true,
      count: courses.length,
      courses
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/courses/:id/approval
const updateCourseApproval = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const { approvalStatus, status } = req.body;

    const course = await prisma.course.update({
      where: { id },
      data: {
        approvalStatus: approvalStatus || undefined,
        status: status || undefined
      }
    });

    res.json({
      success: true,
      message: `Course status updated to ${course.approvalStatus}.`,
      course
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/enrollments
const getAllEnrollments = async (req, res, next) => {
  try {
    const enrollments = await prisma.enrollment.findMany({
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
        course: { select: { id: true, title: true, price: true } }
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

// GET /api/admin/certificates
const getAllCertificates = async (req, res, next) => {
  try {
    const certificates = await prisma.certificate.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        course: { select: { id: true, title: true } }
      },
      orderBy: { issueDate: 'desc' }
    });

    res.json({
      success: true,
      count: certificates.length,
      certificates
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminStatistics,
  getAllUsers,
  updateUserStatus,
  deleteUser,
  getAdminCourses,
  updateCourseApproval,
  getAllEnrollments,
  getAllCertificates
};
