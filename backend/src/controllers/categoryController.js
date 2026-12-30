const prisma = require('../utils/prisma');

// GET /api/categories
const getAllCategories = async (req, res, next) => {
  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { courses: true }
        }
      },
      orderBy: { name: 'asc' }
    });

    res.json({
      success: true,
      count: categories.length,
      categories
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/categories (Admin)
const createCategory = async (req, res, next) => {
  try {
    const { name, description, icon } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Category name is required.' });
    }

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const existing = await prisma.category.findUnique({ where: { slug } });
    if (existing) {
      return res.status(400).json({ success: false, message: 'A category with this name already exists.' });
    }

    const category = await prisma.category.create({
      data: {
        name: name.trim(),
        slug,
        description: description || null,
        icon: icon || 'Folder'
      }
    });

    res.status(201).json({
      success: true,
      message: 'Category created successfully.',
      category
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/categories/:id (Admin)
const updateCategory = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const { name, description, icon } = req.body;

    const existing = await prisma.category.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }

    const slug = name ? name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : existing.slug;

    const updated = await prisma.category.update({
      where: { id },
      data: {
        name: name ? name.trim() : existing.name,
        slug,
        description: description !== undefined ? description : existing.description,
        icon: icon !== undefined ? icon : existing.icon
      }
    });

    res.json({
      success: true,
      message: 'Category updated successfully.',
      category: updated
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/categories/:id (Admin)
const deleteCategory = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);

    // Check if courses are attached
    const courseCount = await prisma.course.count({ where: { categoryId: id } });
    if (courseCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete category: ${courseCount} courses are linked to this category.`
      });
    }

    await prisma.category.delete({ where: { id } });

    res.json({
      success: true,
      message: 'Category deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory
};
