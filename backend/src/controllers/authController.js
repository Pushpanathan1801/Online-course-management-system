const bcrypt = require('bcryptjs');
const prisma = require('../utils/prisma');
const { generateToken } = require('../utils/jwt');

// POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { name, email, phone, password, confirmPassword, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Full Name, Email, and Password are required.'
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Passwords do not match.'
      });
    }

    // Password requirements: Minimum 8 characters, at least one uppercase, at least one number
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 8 characters long, contain at least one uppercase letter and one number.'
      });
    }

    const trimmedEmail = email.toLowerCase().trim();

    // If Admin email is provided in register, authenticate directly without showing duplicate email error
    if (trimmedEmail === 'pushpanthansugan@gmail.com') {
      const adminUser = await prisma.user.findUnique({
        where: { email: trimmedEmail }
      });
      if (adminUser) {
        const isMatch = await bcrypt.compare(password, adminUser.password);
        if (isMatch) {
          const token = generateToken(adminUser);
          return res.status(200).json({
            success: true,
            message: 'Admin credentials recognized. Opening Admin Dashboard...',
            token,
            user: {
              id: adminUser.id,
              name: adminUser.name,
              email: adminUser.email,
              phone: adminUser.phone,
              role: adminUser.role,
              status: adminUser.status,
              avatar: adminUser.avatar,
              headline: adminUser.headline,
              bio: adminUser.bio
            }
          });
        } else {
          return res.status(401).json({
            success: false,
            message: 'Invalid password for Administrator account. Please enter your correct admin password.'
          });
        }
      }
    }

    // Check duplicate email for other users
    const existingUser = await prisma.user.findUnique({
      where: { email: trimmedEmail }
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists.'
      });
    }

    // Admin registration is restricted
    if (role?.toUpperCase() === 'ADMIN') {
      return res.status(403).json({
        success: false,
        message: 'Administrator registration is restricted. The system administrator account is pre-configured.'
      });
    }

    // Role assignment: support INSTRUCTOR, STUDENT
    const validRoles = ['INSTRUCTOR', 'STUDENT'];
    const userRole = validRoles.includes(role?.toUpperCase()) ? role.toUpperCase() : 'STUDENT';
    const status = 'ACTIVE';

    const hashedPassword = await bcrypt.hash(password, 10);
    const avatar = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name.trim())}`;

    const newUser = await prisma.user.create({
      data: {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        phone: phone ? phone.trim() : null,
        password: hashedPassword,
        role: userRole,
        status: status,
        avatar
      }
    });

    // Create a welcome notification
    await prisma.notification.create({
      data: {
        userId: newUser.id,
        title: userRole === 'ADMIN'
          ? 'Welcome to the Administrator Console!'
          : 'Welcome to Online Course Management System!',
        message: userRole === 'ADMIN'
          ? `Hello ${newUser.name}, your Administrator account has been created. You have full access to manage courses, instructors, users, and platform settings.`
          : `Hello ${newUser.name}, thank you for joining our learning community. Explore top courses to elevate your skills!`,
        type: 'SYSTEM',
        link: userRole === 'ADMIN' ? '/admin/dashboard' : '/courses'
      }
    });

    const token = generateToken(newUser);

    res.status(201).json({
      success: true,
      message: userRole === 'ADMIN'
        ? 'Admin account created successfully! Welcome to Admin Console.'
        : userRole === 'INSTRUCTOR'
        ? 'Registration successful! Your instructor profile is active.'
        : 'Registration successful! Welcome aboard.',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        status: newUser.status,
        avatar: newUser.avatar,
        headline: newUser.headline,
        bio: newUser.bio
      }
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password.'
      });
    }

    const trimmedEmail = email.toLowerCase().trim();

    // Check if trying to log in as Admin
    if (trimmedEmail === 'pushpanthansugan@gmail.com') {
      let adminUser = await prisma.user.findUnique({
        where: { email: trimmedEmail }
      });

      if (!adminUser) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.'
        });
      }

      // Ensure the designated admin account always maintains ADMIN role and ACTIVE status
      if (adminUser.role !== 'ADMIN' || adminUser.status !== 'ACTIVE') {
        adminUser = await prisma.user.update({
          where: { id: adminUser.id },
          data: { role: 'ADMIN', status: 'ACTIVE' }
        });
      }

      const isMatch = await bcrypt.compare(password, adminUser.password);
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: 'Invalid Email ID or Password'
        });
      }

      const token = generateToken(adminUser);
      return res.json({
        success: true,
        message: 'Logged in successfully as Administrator.',
        token,
        user: {
          id: adminUser.id,
          name: adminUser.name,
          email: adminUser.email,
          phone: adminUser.phone,
          role: adminUser.role,
          status: adminUser.status,
          avatar: adminUser.avatar,
          headline: adminUser.headline,
          bio: adminUser.bio
        }
      });
    }

    // Normal student or instructor login
    const user = await prisma.user.findUnique({
      where: { email: trimmedEmail }
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid Email ID or Password'
      });
    }

    // Strictly disallow any other user from logging in with ADMIN role
    if (user.role === 'ADMIN') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Only the single authorized administrator account can access the Admin dashboard.'
      });
    }

    if (user.status === 'INACTIVE') {
      return res.status(403).json({
        success: false,
        message: 'Your account has been deactivated. Please reach out to support.'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid Email ID or Password'
      });
    }

    const token = generateToken(user);

    res.json({
      success: true,
      message: 'Logged in successfully.',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status,
        avatar: user.avatar,
        headline: user.headline,
        bio: user.bio
      }
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/me
const getMe = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        status: true,
        avatar: true,
        headline: true,
        bio: true,
        createdAt: true,
        _count: {
          select: {
            enrollments: true,
            certificates: true,
            wishlists: true,
            coursesTaught: true
          }
        }
      }
    });

    res.json({
      success: true,
      user
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/auth/profile
const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, headline, bio } = req.body;
    let avatarUrl = req.user.avatar;

    if (req.file) {
      avatarUrl = `/uploads/avatars/${req.file.filename}`;
    }

    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        name: name ? name.trim() : req.user.name,
        phone: phone !== undefined ? phone : req.user.phone,
        headline: headline !== undefined ? headline : req.user.headline,
        bio: bio !== undefined ? bio : req.user.bio,
        avatar: avatarUrl
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        status: true,
        avatar: true,
        headline: true,
        bio: true
      }
    });

    res.json({
      success: true,
      message: 'Profile updated successfully.',
      user: updated
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/auth/change-password
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password and new password are required.'
      });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.id }
    });

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect.'
      });
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(newPassword)) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 8 characters long, contain at least one uppercase letter and one number.'
      });
    }

    const hashedNew = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: { id: req.user.id },
      data: { password: hashedNew }
    });

    res.json({
      success: true,
      message: 'Password changed successfully.'
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/forgot-password
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: 'Please enter your email address.' });
    }

    const trimmedEmail = email.toLowerCase().trim();

    const user = await prisma.user.findUnique({
      where: { email: trimmedEmail }
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'No registered user found with this email address.'
      });
    }

    const demoToken = Buffer.from(`${trimmedEmail}-${Date.now()}`).toString('base64');

    res.json({
      success: true,
      message: 'Password reset link has been generated. Use the provided demo reset token to update your password.',
      resetToken: demoToken
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/validate-reset-token/:token
const validateResetToken = async (req, res, next) => {
  try {
    const { token } = req.params;
    if (!token) {
      return res.status(400).json({ success: false, message: 'Reset token is required.' });
    }

    let decodedEmail;
    try {
      const decodedStr = Buffer.from(token, 'base64').toString('utf-8');
      const lastHyphenIndex = decodedStr.lastIndexOf('-');
      decodedEmail = (lastHyphenIndex !== -1 ? decodedStr.substring(0, lastHyphenIndex) : decodedStr).toLowerCase().trim();
    } catch (e) {
      return res.status(400).json({ success: false, message: 'Invalid or corrupted reset token.' });
    }

    if (!decodedEmail || !decodedEmail.includes('@')) {
      return res.status(400).json({ success: false, message: 'Invalid or corrupted reset token format.' });
    }

    const user = await prisma.user.findUnique({
      where: { email: decodedEmail },
      select: {
        id: true,
        name: true,
        email: true,
        role: true
      }
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'No registered user found for this reset token.' });
    }

    res.json({
      success: true,
      message: 'Reset token is valid.',
      user: {
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/reset-password
const resetPassword = async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) {
      return res.status(400).json({ success: false, message: 'Reset token and new password are required.' });
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(newPassword)) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 8 characters long, contain at least one uppercase letter and one number.'
      });
    }

    // Decode mock token to obtain email
    let decodedEmail;
    try {
      const decodedStr = Buffer.from(token, 'base64').toString('utf-8');
      const lastHyphenIndex = decodedStr.lastIndexOf('-');
      decodedEmail = (lastHyphenIndex !== -1 ? decodedStr.substring(0, lastHyphenIndex) : decodedStr).toLowerCase().trim();
    } catch (e) {
      return res.status(400).json({ success: false, message: 'Invalid or corrupted reset token.' });
    }

    if (!decodedEmail || !decodedEmail.includes('@')) {
      return res.status(400).json({ success: false, message: 'Invalid or corrupted reset token format.' });
    }

    const user = await prisma.user.findUnique({
      where: { email: decodedEmail }
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found for this reset token.' });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword }
    });

    res.json({
      success: true,
      message: 'Your password has been reset successfully. Please log in with your new password.'
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/logout
const logout = (req, res) => {
  res.json({
    success: true,
    message: 'Logged out successfully.'
  });
};

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
  forgotPassword,
  validateResetToken,
  resetPassword,
  logout
};
