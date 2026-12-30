const prisma = require('../utils/prisma');

const SUPPORTED_VIDEO_LANGUAGE_CODES = ['ta', 'en', 'hi'];

// GET /api/courses
const getAllCourses = async (req, res, next) => {
  try {
    const {
      search,
      category,
      level,
      price,
      rating,
      sort,
      instructorId,
      status,
      language,
      page = 1,
      limit = 12
    } = req.query;

    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 12;
    const skip = (pageNum - 1) * limitNum;

    // Filter construction
    const where = {};

    const andClauses = [];

    // By default for public users, only show PUBLISHED and APPROVED
    if (!req.user || (req.user.role !== 'ADMIN' && req.user.role !== 'INSTRUCTOR')) {
      where.status = 'PUBLISHED';
      where.approvalStatus = 'APPROVED';
    } else if (status) {
      where.status = status;
    }

    if (instructorId) {
      where.instructorId = parseInt(instructorId);
    }

    if (language && language !== 'all') {
      const normalizedLang = language.toLowerCase();
      let matchedLang = 'English';
      if (normalizedLang === 'tamil' || normalizedLang === 'ta') {
        matchedLang = 'Tamil';
      } else if (normalizedLang === 'hindi' || normalizedLang === 'hi') {
        matchedLang = 'Hindi';
      } else if (normalizedLang === 'english' || normalizedLang === 'en') {
        matchedLang = 'English';
      } else {
        matchedLang = language;
      }

      andClauses.push({
        language: { equals: matchedLang }
      });
    }

    if (category) {
      if (!isNaN(category)) {
        where.categoryId = parseInt(category);
      } else {
        where.category = { slug: category };
      }
    }

    if (level) {
      where.level = level.toUpperCase();
    }

    if (price === 'free') {
      where.isFree = true;
    } else if (price === 'paid') {
      where.isFree = false;
    }

    if (search) {
      andClauses.push({
        OR: [
          { title: { contains: search } },
          { subtitle: { contains: search } },
          { description: { contains: search } },
          { instructor: { name: { contains: search } } }
        ]
      });
    }

    if (andClauses.length > 0) {
      where.AND = andClauses;
    }

    // Sort order
    let orderBy = { createdAt: 'desc' };
    if (sort === 'oldest') orderBy = { createdAt: 'asc' };
    else if (sort === 'price-low') orderBy = { price: 'asc' };
    else if (sort === 'price-high') orderBy = { price: 'desc' };
    else if (sort === 'title') orderBy = { title: 'asc' };

    const [totalCourses, courses] = await Promise.all([
      prisma.course.count({ where }),
      prisma.course.findMany({
        where,
        skip,
        take: limitNum,
        orderBy,
        include: {
          category: { select: { id: true, name: true, slug: true } },
          instructor: { select: { id: true, name: true, avatar: true, headline: true } },
          _count: {
            select: {
              enrollments: true,
              reviews: true,
              modules: true
            }
          },
          reviews: {
            select: { rating: true }
          },
          modules: {
            select: {
              lessons: { select: { id: true, durationMinutes: true } }
            }
          }
        }
      })
    ]);

    // Format courses with computed average ratings and total lessons
    const formattedCourses = courses.map((course) => {
      const totalRatings = course.reviews.length;
      const avgRating = totalRatings > 0
        ? (course.reviews.reduce((sum, r) => sum + r.rating, 0) / totalRatings).toFixed(1)
        : '5.0';

      const totalLessons = course.modules.reduce(
        (sum, m) => sum + (m.lessons?.length || 0),
        0
      );

      const { reviews, modules, ...rest } = course;
      return {
        ...rest,
        averageRating: parseFloat(avgRating),
        reviewCount: totalRatings,
        lessonCount: totalLessons,
        enrolledCount: course._count.enrollments
      };
    });

    // Optional rating filter applied in memory if specified
    let resultCourses = formattedCourses;
    if (rating) {
      const minRating = parseFloat(rating);
      resultCourses = resultCourses.filter(c => c.averageRating >= minRating);
    }

    res.json({
      success: true,
      total: totalCourses,
      totalPages: Math.ceil(totalCourses / limitNum),
      currentPage: pageNum,
      courses: resultCourses
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/courses/:identifier (id or slug)
const getCourseById = async (req, res, next) => {
  try {
    const { identifier } = req.params;
    const isNum = !isNaN(identifier);

    const where = isNum ? { id: parseInt(identifier) } : { slug: identifier };

    const course = await prisma.course.findUnique({
      where,
      include: {
        category: true,
        instructor: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
            headline: true,
            bio: true
          }
        },
        modules: {
          orderBy: { orderIndex: 'asc' },
          include: {
            lessons: {
              orderBy: { orderIndex: 'asc' },
              select: {
                id: true,
                title: true,
                description: true,
                contentType: true,
                durationMinutes: true,
                isFreePreview: true,
                orderIndex: true,
                contentUrl: true,
                // textContent is kept for free preview or enrolled users
                textContent: true
              }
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
          select: {
            id: true,
            title: true,
            description: true,
            dueDate: true,
            maxMarks: true
          }
        },
        reviews: {
          include: {
            user: { select: { id: true, name: true, avatar: true } }
          },
          orderBy: { createdAt: 'desc' },
          take: 10
        },
        _count: {
          select: {
            enrollments: true,
            reviews: true
          }
        }
      }
    });

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found.' });
    }

    // Check if authenticated user is enrolled or has it in wishlist
    let isEnrolled = false;
    let isWishlisted = false;
    let enrollmentDetails = null;

    if (req.user) {
      const enrollment = await prisma.enrollment.findUnique({
        where: {
          userId_courseId: {
            userId: req.user.id,
            courseId: course.id
          }
        }
      });

      if (enrollment) {
        isEnrolled = true;
        enrollmentDetails = enrollment;
      }

      const wishlist = await prisma.wishlist.findUnique({
        where: {
          userId_courseId: {
            userId: req.user.id,
            courseId: course.id
          }
        }
      });
      if (wishlist) isWishlisted = true;
    }

    // Compute average rating
    const totalReviews = course.reviews.length;
    const avgRating = totalReviews > 0
      ? (course.reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
      : '5.0';

    const totalLessons = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);

    // Hide protected lesson URLs if not enrolled and not free preview
    const sanitizedModules = course.modules.map(mod => ({
      ...mod,
      lessons: mod.lessons.map(lsn => {
        if (!isEnrolled && !lsn.isFreePreview && req.user?.role !== 'ADMIN' && req.user?.id !== course.instructorId) {
          return {
            ...lsn,
            contentUrl: null,
            textContent: null
          };
        }
        return lsn;
      })
    }));

    res.json({
      success: true,
      course: {
        ...course,
        modules: sanitizedModules,
        averageRating: parseFloat(avgRating),
        reviewCount: course._count.reviews,
        enrolledCount: course._count.enrollments,
        lessonCount: totalLessons,
        isEnrolled,
        isWishlisted,
        enrollmentDetails
      }
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/courses (Instructor or Admin)
const createCourse = async (req, res, next) => {
  try {
    const {
      title,
      subtitle,
      description,
      categoryId,
      level,
      price,
      isFree,
      durationHours,
      language,
      learningOutcomes,
      requirements,
      modules
    } = req.body;

    if (!title || !description || !categoryId) {
      return res.status(400).json({
        success: false,
        message: 'Course Title, Description, and Category are required.'
      });
    }

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now();
    let thumbnail = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80';

    if (req.file) {
      thumbnail = `/uploads/thumbnails/${req.file.filename}`;
    } else if (req.body.thumbnail) {
      thumbnail = req.body.thumbnail;
    }

    const instructorId = req.user.role === 'ADMIN' && req.body.instructorId
      ? parseInt(req.body.instructorId)
      : req.user.id;

    // Parse learning outcomes & requirements safely
    let parsedOutcomes = learningOutcomes;
    if (typeof learningOutcomes === 'string' && !learningOutcomes.startsWith('[')) {
      parsedOutcomes = JSON.stringify(learningOutcomes.split('\n').filter(Boolean));
    } else if (Array.isArray(learningOutcomes)) {
      parsedOutcomes = JSON.stringify(learningOutcomes);
    }

    let parsedReqs = requirements;
    if (typeof requirements === 'string' && !requirements.startsWith('[')) {
      parsedReqs = JSON.stringify(requirements.split('\n').filter(Boolean));
    } else if (Array.isArray(requirements)) {
      parsedReqs = JSON.stringify(requirements);
    }

    const validCourseLanguages = ['Tamil', 'English', 'Hindi'];
    const chosenLanguage = validCourseLanguages.find(l => l.toLowerCase() === (language || '').toLowerCase()) || 'English';

    const course = await prisma.course.create({
      data: {
        title: title.trim(),
        slug,
        subtitle: subtitle || null,
        description,
        thumbnail,
        price: isFree === 'true' || isFree === true ? 0 : parseFloat(price || 0),
        isFree: isFree === 'true' || isFree === true,
        level: level || 'BEGINNER',
        durationHours: parseFloat(durationHours || 0),
        language: chosenLanguage,
        status: 'PUBLISHED',
        approvalStatus: req.user.role === 'ADMIN' ? 'APPROVED' : 'APPROVED',
        learningOutcomes: parsedOutcomes,
        requirements: parsedReqs,
        categoryId: parseInt(categoryId),
        instructorId
      }
    });

    // If modules were passed as JSON string or object
    if (modules) {
      let modulesList = [];
      try {
        modulesList = typeof modules === 'string' ? JSON.parse(modules) : modules;
      } catch (e) {}

      if (Array.isArray(modulesList)) {
        for (let mIdx = 0; mIdx < modulesList.length; mIdx++) {
          const m = modulesList[mIdx];
          const createdModule = await prisma.module.create({
            data: {
              title: m.title,
              description: m.description || '',
              orderIndex: mIdx,
              courseId: course.id
            }
          });

          if (m.lessons && Array.isArray(m.lessons)) {
            for (let lIdx = 0; lIdx < m.lessons.length; lIdx++) {
              const l = m.lessons[lIdx];
              await prisma.lesson.create({
                data: {
                  title: l.title,
                  description: l.description || '',
                  contentType: l.contentType || 'VIDEO',
                  contentUrl: l.contentUrl || '',
                  textContent: l.textContent || '',
                  durationMinutes: parseInt(l.durationMinutes) || 10,
                  isFreePreview: !!l.isFreePreview,
                  orderIndex: lIdx,
                  moduleId: createdModule.id
                }
              });
            }
          }
        }
      }
    }

    res.status(201).json({
      success: true,
      message: 'Course created successfully.',
      course
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/courses/:id (Instructor or Admin)
const updateCourse = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const course = await prisma.course.findUnique({ where: { id } });

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found.' });
    }

    if (req.user.role !== 'ADMIN' && course.instructorId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'You do not have permission to edit this course.' });
    }

    const {
      title,
      subtitle,
      description,
      categoryId,
      level,
      price,
      isFree,
      durationHours,
      language,
      learningOutcomes,
      requirements,
      status,
      approvalStatus
    } = req.body;

    let thumbnail = course.thumbnail;
    if (req.file) {
      thumbnail = `/uploads/thumbnails/${req.file.filename}`;
    } else if (req.body.thumbnail) {
      thumbnail = req.body.thumbnail;
    }

    const validCourseLanguages = ['Tamil', 'English', 'Hindi'];
    let updatedLanguage = course.language;
    if (language) {
      const matched = validCourseLanguages.find(l => l.toLowerCase() === language.trim().toLowerCase());
      if (matched) {
        updatedLanguage = matched;
      }
    }

    const updateData = {
      title: title ? title.trim() : course.title,
      subtitle: subtitle !== undefined ? subtitle : course.subtitle,
      description: description !== undefined ? description : course.description,
      thumbnail,
      categoryId: categoryId ? parseInt(categoryId) : course.categoryId,
      level: level || course.level,
      language: updatedLanguage,
      status: status || course.status
    };

    if (req.user.role === 'ADMIN' && approvalStatus) {
      updateData.approvalStatus = approvalStatus;
    }

    if (isFree !== undefined) {
      const freeBool = isFree === 'true' || isFree === true;
      updateData.isFree = freeBool;
      updateData.price = freeBool ? 0 : parseFloat(price || course.price);
    } else if (price !== undefined) {
      updateData.price = parseFloat(price);
    }

    if (durationHours !== undefined) {
      updateData.durationHours = parseFloat(durationHours);
    }

    if (learningOutcomes !== undefined) {
      updateData.learningOutcomes = typeof learningOutcomes === 'object'
        ? JSON.stringify(learningOutcomes)
        : learningOutcomes;
    }

    if (requirements !== undefined) {
      updateData.requirements = typeof requirements === 'object'
        ? JSON.stringify(requirements)
        : requirements;
    }

    const updated = await prisma.course.update({
      where: { id },
      data: updateData
    });

    res.json({
      success: true,
      message: 'Course updated successfully.',
      course: updated
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/courses/:id
const deleteCourse = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const course = await prisma.course.findUnique({ where: { id } });

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found.' });
    }

    if (req.user.role !== 'ADMIN' && course.instructorId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'You do not have permission to delete this course.' });
    }

    await prisma.course.delete({ where: { id } });

    res.json({
      success: true,
      message: 'Course deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/courses/:id/modules
const addModule = async (req, res, next) => {
  try {
    const courseId = parseInt(req.params.id);
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ success: false, message: 'Module title is required.' });
    }

    const lastModule = await prisma.module.findFirst({
      where: { courseId },
      orderBy: { orderIndex: 'desc' }
    });

    const newModule = await prisma.module.create({
      data: {
        title: title.trim(),
        description: description || null,
        orderIndex: lastModule ? lastModule.orderIndex + 1 : 0,
        courseId
      }
    });

    res.status(201).json({
      success: true,
      message: 'Module added successfully.',
      module: newModule
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/courses/modules/:moduleId/lessons
const addLesson = async (req, res, next) => {
  try {
    const moduleId = parseInt(req.params.moduleId);
    const {
      title,
      description,
      contentType,
      contentUrl,
      videoUrl,
      videoLanguage,
      textContent,
      durationMinutes,
      isFreePreview
    } = req.body;

    if (!title) {
      return res.status(400).json({ success: false, message: 'Lesson title is required.' });
    }

    const moduleItem = await prisma.module.findUnique({
      where: { id: moduleId },
      include: { course: true }
    });

    if (!moduleItem) {
      return res.status(404).json({ success: false, message: 'Module not found.' });
    }

    if (req.user.role !== 'ADMIN' && moduleItem.course.instructorId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'You do not have permission to add lessons to this course.' });
    }

    let fileUrl = contentUrl !== undefined ? contentUrl : videoUrl;
    if (req.file) { fileUrl = `/uploads/resources/${req.file.filename}`; }
    if ((contentType || 'VIDEO') === 'VIDEO') {
      if (!SUPPORTED_VIDEO_LANGUAGE_CODES.includes(videoLanguage)) return res.status(400).json({ success: false, message: 'Choose Tamil, English, or Hindi for this video.' });
      const selectedVideoUrl = req.file ? fileUrl : (videoUrl || contentUrl);
      if (typeof selectedVideoUrl !== 'string' || !selectedVideoUrl.trim()) return res.status(400).json({ success: false, message: 'A video URL or video file is required.' });
      fileUrl = JSON.stringify({ [videoLanguage]: selectedVideoUrl.trim() });
    }

    const lastLesson = await prisma.lesson.findFirst({
      where: { moduleId },
      orderBy: { orderIndex: 'desc' }
    });

    const lesson = await prisma.lesson.create({
      data: {
        title: title.trim(),
        description: description || null,
        contentType: contentType || 'VIDEO',
        contentUrl: fileUrl || null,
        textContent: textContent || '',
        durationMinutes: parseInt(durationMinutes) || 10,
        isFreePreview: isFreePreview === 'true' || isFreePreview === true,
        orderIndex: lastLesson ? lastLesson.orderIndex + 1 : 0,
        moduleId
      }
    });

    res.status(201).json({
      success: true,
      message: 'Lesson added successfully.',
      lesson
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/courses/lessons/:lessonId
const updateLesson = async (req, res, next) => {
  try {
    const lessonId = parseInt(req.params.lessonId);
    const {
      title,
      description,
      contentType,
      contentUrl,
      videoUrl,
      videoLanguage,
      textContent,
      durationMinutes,
      isFreePreview,
      orderIndex
    } = req.body;

    const existingLesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { module: { include: { course: true } } }
    });

    if (!existingLesson) {
      return res.status(404).json({ success: false, message: 'Lesson not found.' });
    }

    if (req.user.role !== 'ADMIN' && existingLesson.module.course.instructorId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'You do not have permission to update this lesson.' });
    }

    let fileUrl = contentUrl !== undefined ? contentUrl : (videoUrl !== undefined ? videoUrl : existingLesson.contentUrl);
    if (req.file) { fileUrl = `/uploads/resources/${req.file.filename}`; }
    const nextContentType = contentType || existingLesson.contentType;
    if (nextContentType === 'VIDEO') {
      if (!SUPPORTED_VIDEO_LANGUAGE_CODES.includes(videoLanguage)) return res.status(400).json({ success: false, message: 'Choose Tamil, English, or Hindi for this video.' });
      const selectedVideoUrl = req.file ? fileUrl : (videoUrl || contentUrl);
      if (typeof selectedVideoUrl !== 'string' || !selectedVideoUrl.trim()) return res.status(400).json({ success: false, message: 'A video URL or video file is required.' });
      fileUrl = JSON.stringify({ [videoLanguage]: selectedVideoUrl.trim() });
    }

    const updated = await prisma.lesson.update({
      where: { id: lessonId },
      data: {
        title: title !== undefined ? title.trim() : existingLesson.title,
        description: description !== undefined ? description : existingLesson.description,
        contentType: contentType || existingLesson.contentType,
        contentUrl: fileUrl,
        textContent: textContent !== undefined ? textContent : existingLesson.textContent,
        durationMinutes: durationMinutes !== undefined ? (parseInt(durationMinutes) || 10) : existingLesson.durationMinutes,
        isFreePreview: isFreePreview !== undefined ? (isFreePreview === 'true' || isFreePreview === true) : existingLesson.isFreePreview,
        orderIndex: orderIndex !== undefined ? parseInt(orderIndex) : existingLesson.orderIndex
      }
    });

    res.json({
      success: true,
      message: 'Lesson updated successfully.',
      lesson: updated
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/courses/lessons/:lessonId
const deleteLesson = async (req, res, next) => {
  try {
    const lessonId = parseInt(req.params.lessonId);
    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { module: { include: { course: true } } }
    });

    if (!lesson) {
      return res.status(404).json({ success: false, message: 'Lesson not found.' });
    }

    if (req.user.role !== 'ADMIN' && lesson.module.course.instructorId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'You do not have permission to delete this lesson.' });
    }

    await prisma.lesson.delete({ where: { id: lessonId } });
    res.json({ success: true, message: 'Lesson removed successfully.' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  addModule,
  addLesson,
  updateLesson,
  deleteLesson
};
