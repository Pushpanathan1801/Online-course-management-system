import React, { useState } from 'react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Avatar,
  Menu,
  MenuItem,
  Badge,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Divider,
  Chip,
  Tooltip
} from '@mui/material';
import {
  Menu as MenuIcon,
  School,
  Notifications,
  Dashboard,
  Person,
  ExitToApp,
  Explore,
  Group,
  Info,
  ContactMail,
  VerifiedUser,
  AutoStories,
  CheckCircleOutline,
  Language,
  Add
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { useLanguage } from '../../context/LanguageContext';

const Navbar = () => {
  const { user, isAuthenticated, logout, isAdmin, isInstructor, isStudent } = useAuth();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotification();
  const { selectedLanguage, setSelectedLanguage, currentLangObj, supportedLanguages, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  // Menus state
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [anchorElNotif, setAnchorElNotif] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  const handleOpenNotifMenu = (event) => setAnchorElNotif(event.currentTarget);
  const handleCloseNotifMenu = () => setAnchorElNotif(null);

  const handleLogout = () => {
    handleCloseUserMenu();
    logout();
    navigate('/login');
  };

  const getDashboardPath = () => {
    if (isAdmin) return '/admin/dashboard';
    if (isInstructor) return '/instructor/dashboard';
    return '/student/dashboard';
  };

  const navLinks = [
    { label: t('home', 'Home'), path: '/' },
    { label: t('courses', 'Courses'), path: '/courses' },
    { label: t('instructors', 'Instructors'), path: '/instructors' },
    { label: t('verifyCertificate', 'Verify Certificate'), path: '/verify-certificate' },
    { label: t('about', 'About'), path: '/about' },
    { label: t('contact', 'Contact'), path: '/contact' }
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: 'rgba(255, 255, 255, 0.94)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
        boxShadow: '0 4px 25px -4px rgba(37, 99, 235, 0.08), 0 2px 8px -2px rgba(15, 23, 42, 0.04)',
        color: '#0f172a',
        zIndex: 1100
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 72 } }}>
          {/* Mobile menu button */}
          <Box sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }}>
            <IconButton onClick={() => setMobileOpen(true)} color="inherit">
              <MenuIcon />
            </IconButton>
          </Box>

          {/* Brand Logo */}
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              color: 'inherit',
              mr: 4
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: 2.5,
                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                mr: 1.5,
                boxShadow: '0 4px 10px rgba(37, 99, 235, 0.25)'
              }}
            >
              <School sx={{ fontSize: 26 }} />
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: '1.05rem', md: '1.25rem' },
                  letterSpacing: '-0.5px',
                  lineHeight: 1.1,
                  color: '#0f172a'
                }}
              >
                EduPortal
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  color: '#2563eb',
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase'
                }}
              >
                Course System
              </Typography>
            </Box>
          </Box>

          {/* Desktop Nav Links */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Button
                  key={link.label}
                  component={RouterLink}
                  to={link.path}
                  sx={{
                    color: isActive ? '#2563eb' : '#475569',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '0.92rem',
                    px: 1.5,
                    py: 1,
                    borderRadius: 2,
                    backgroundColor: isActive ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
                    '&:hover': {
                      backgroundColor: 'rgba(37, 99, 235, 0.05)',
                      color: '#2563eb'
                    }
                  }}
                >
                  {link.label}
                </Button>
              );
            })}
          </Box>

          {/* Right Action Icons / Auth Controls */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 1.5 } }}>
            {isAuthenticated ? (
              <>
                {/* Dashboard Quick Link Button */}
                <Button
                  component={RouterLink}
                  to={getDashboardPath()}
                  variant="outlined"
                  size="small"
                  startIcon={<Dashboard />}
                  sx={{
                    display: { xs: 'none', sm: 'inline-flex' },
                    borderColor: '#cbd5e1',
                    color: '#334155',
                    fontWeight: 600,
                    borderRadius: 2,
                    '&:hover': {
                      borderColor: '#2563eb',
                      backgroundColor: 'rgba(37, 99, 235, 0.04)',
                      color: '#2563eb'
                    }
                  }}
                >
                  {isAdmin ? 'Admin Console' : isInstructor ? 'Instructor Studio' : 'My Dashboard'}
                </Button>

                {(isAdmin || isInstructor) && (
                  <Button
                    component={RouterLink}
                    to="/instructor/courses/new"
                    variant="contained"
                    size="small"
                    startIcon={<Add />}
                    sx={{
                      display: { xs: 'none', sm: 'inline-flex' },
                      backgroundColor: '#2563eb',
                      fontWeight: 700,
                      borderRadius: 2,
                      px: 1.8,
                      '&:hover': { backgroundColor: '#1d4ed8' }
                    }}
                  >
                    + Create Course
                  </Button>
                )}

                {/* Notifications Bell */}
                <Tooltip title="Notifications">
                  <IconButton
                    onClick={handleOpenNotifMenu}
                    sx={{
                      backgroundColor: '#f1f5f9',
                      '&:hover': { backgroundColor: '#e2e8f0' }
                    }}
                  >
                    <Badge badgeContent={unreadCount} color="error">
                      <Notifications sx={{ color: '#475569', fontSize: 22 }} />
                    </Badge>
                  </IconButton>
                </Tooltip>

                {/* Notifications Popover */}
                <Menu
                  anchorEl={anchorElNotif}
                  open={Boolean(anchorElNotif)}
                  onClose={handleCloseNotifMenu}
                  PaperProps={{
                    sx: {
                      width: 340,
                      maxHeight: 450,
                      borderRadius: 3,
                      boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
                      mt: 1.5,
                      p: 1
                    }
                  }}
                  transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                  anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      Notifications {unreadCount > 0 && `(${unreadCount} new)`}
                    </Typography>
                    {unreadCount > 0 && (
                      <Button size="small" onClick={markAllAsRead} sx={{ fontSize: '0.75rem', p: 0.5 }}>
                        Mark all read
                      </Button>
                    )}
                  </Box>
                  <Divider sx={{ my: 0.5 }} />
                  {notifications.length === 0 ? (
                    <Box sx={{ p: 3, textAlign: 'center' }}>
                      <CheckCircleOutline sx={{ fontSize: 36, color: '#94a3b8', mb: 1 }} />
                      <Typography variant="body2" color="text.secondary">
                        No notifications yet!
                      </Typography>
                    </Box>
                  ) : (
                    notifications.map((n) => (
                      <MenuItem
                        key={n.id}
                        onClick={() => {
                          markAsRead(n.id);
                          if (n.link) navigate(n.link);
                          handleCloseNotifMenu();
                        }}
                        sx={{
                          py: 1,
                          px: 1.5,
                          borderRadius: 2,
                          mb: 0.5,
                          backgroundColor: n.isRead ? 'transparent' : 'rgba(37, 99, 235, 0.06)',
                          whiteSpace: 'normal'
                        }}
                      >
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: n.isRead ? 500 : 700, color: '#0f172a' }}>
                            {n.title}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mt: 0.2 }}>
                            {n.message}
                          </Typography>
                        </Box>
                      </MenuItem>
                    ))
                  )}
                </Menu>

                {/* User Avatar Menu Button */}
                <Box
                  onClick={handleOpenUserMenu}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    cursor: 'pointer',
                    p: 0.5,
                    borderRadius: 3,
                    '&:hover': { backgroundColor: '#f1f5f9' }
                  }}
                >
                  <Avatar
                    src={user?.avatar}
                    alt={user?.name}
                    sx={{ width: 38, height: 38, border: '2px solid #2563eb' }}
                  />
                  <Box sx={{ display: { xs: 'none', lg: 'block' }, textAlign: 'left' }}>
                    <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.2, color: '#0f172a' }}>
                      {user?.name?.split(' ')[0]}
                    </Typography>
                    <Chip
                      label={user?.role}
                      size="small"
                      sx={{
                        height: 18,
                        fontSize: '0.62rem',
                        fontWeight: 700,
                        backgroundColor:
                          user?.role === 'ADMIN'
                            ? '#fee2e2'
                            : user?.role === 'INSTRUCTOR'
                            ? '#e0e7ff'
                            : '#dcfce7',
                        color:
                          user?.role === 'ADMIN'
                            ? '#b91c1c'
                            : user?.role === 'INSTRUCTOR'
                            ? '#4338ca'
                            : '#15803d'
                      }}
                    />
                  </Box>
                </Box>

                {/* User Menu Dropdown */}
                <Menu
                  anchorEl={anchorElUser}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                  PaperProps={{
                    sx: {
                      width: 230,
                      borderRadius: 3,
                      boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
                      mt: 1.5,
                      p: 1
                    }
                  }}
                  transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                  anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                >
                  <Box sx={{ px: 1.5, py: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      {user?.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#64748b', display: 'block', wordBreak: 'break-all' }}>
                      {user?.email}
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 0.5 }} />

                  <MenuItem
                    component={RouterLink}
                    to={getDashboardPath()}
                    onClick={handleCloseUserMenu}
                    sx={{ borderRadius: 1.5 }}
                  >
                    <ListItemIcon>
                      <Dashboard fontSize="small" sx={{ color: '#2563eb' }} />
                    </ListItemIcon>
                    <ListItemText primary="Dashboard" />
                  </MenuItem>

                  {isStudent && (
                    <MenuItem
                      component={RouterLink}
                      to="/student/my-courses"
                      onClick={handleCloseUserMenu}
                      sx={{ borderRadius: 1.5 }}
                    >
                      <ListItemIcon>
                        <AutoStories fontSize="small" sx={{ color: '#0ea5e9' }} />
                      </ListItemIcon>
                      <ListItemText primary="My Courses" />
                    </MenuItem>
                  )}

                  <MenuItem
                    component={RouterLink}
                    to={isStudent ? '/student/profile' : isInstructor ? '/instructor/profile' : '/admin/profile'}
                    onClick={handleCloseUserMenu}
                    sx={{ borderRadius: 1.5 }}
                  >
                    <ListItemIcon>
                      <Person fontSize="small" sx={{ color: '#64748b' }} />
                    </ListItemIcon>
                    <ListItemText primary="Profile Settings" />
                  </MenuItem>

                  <Divider sx={{ my: 0.5 }} />

                  <MenuItem onClick={handleLogout} sx={{ borderRadius: 1.5, color: '#ef4444' }}>
                    <ListItemIcon>
                      <ExitToApp fontSize="small" sx={{ color: '#ef4444' }} />
                    </ListItemIcon>
                    <ListItemText primary="Sign Out" />
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <>
                <Button
                  component={RouterLink}
                  to="/login"
                  variant="text"
                  sx={{
                    color: '#334155',
                    fontWeight: 600,
                    px: 2
                  }}
                >
                  Sign In
                </Button>
                <Button
                  component={RouterLink}
                  to="/register"
                  variant="contained"
                  sx={{
                    fontWeight: 600,
                    px: 2.5,
                    boxShadow: '0 4px 14px rgba(37, 99, 235, 0.25)'
                  }}
                >
                  Register
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{ sx: { width: 280, p: 2 } }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: 2,
              background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              mr: 1.5
            }}
          >
            <School sx={{ fontSize: 22 }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            EduPortal
          </Typography>
        </Box>
        <Divider sx={{ mb: 2 }} />

        <List>
          {navLinks.map((link) => (
            <ListItem key={link.label} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={RouterLink}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                sx={{
                  borderRadius: 2,
                  backgroundColor: location.pathname === link.path ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
                  color: location.pathname === link.path ? '#2563eb' : '#334155',
                  fontWeight: location.pathname === link.path ? 700 : 500
                }}
              >
                <ListItemText primary={link.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ my: 2 }} />

        {isAuthenticated ? (
          <Box>
            <Button
              component={RouterLink}
              to={getDashboardPath()}
              variant="contained"
              fullWidth
              onClick={() => setMobileOpen(false)}
              startIcon={<Dashboard />}
              sx={{ mb: 1.5 }}
            >
              Go to Dashboard
            </Button>
            <Button
              variant="outlined"
              color="error"
              fullWidth
              onClick={() => {
                setMobileOpen(false);
                logout();
              }}
              startIcon={<ExitToApp />}
            >
              Sign Out
            </Button>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Button
              component={RouterLink}
              to="/login"
              variant="outlined"
              fullWidth
              onClick={() => setMobileOpen(false)}
            >
              Sign In
            </Button>
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              fullWidth
              onClick={() => setMobileOpen(false)}
            >
              Get Started
            </Button>
          </Box>
        )}
      </Drawer>
    </AppBar>
  );
};

export default Navbar;
