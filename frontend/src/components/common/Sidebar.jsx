import React from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  Chip,
  Avatar
} from '@mui/material';
import {
  Dashboard,
  AutoStories,
  Explore,
  BookmarkBorder,
  Assignment,
  Quiz,
  EmojiEvents,
  Person,
  ExitToApp,
  AddCircleOutline,
  Group,
  Insights,
  School,
  Category,
  ReceiptLong,
  Payment,
  Settings,
  SupervisedUserCircle
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const Sidebar = ({ onCloseMobile }) => {
  const { user, logout, isAdmin, isInstructor, isStudent } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Student Links
  const studentNav = [
    { label: 'Dashboard', path: '/student/dashboard', icon: <Dashboard /> },
    { label: 'Browse Courses', path: '/student/courses', icon: <Explore /> },
    { label: 'My Courses', path: '/student/my-courses', icon: <AutoStories /> },
    { label: 'Wishlist', path: '/student/wishlist', icon: <BookmarkBorder /> },
    { label: 'Certificates', path: '/student/certificates', icon: <EmojiEvents /> },
    { label: 'Profile', path: '/student/profile', icon: <Person /> }
  ];

  // Instructor Links
  const instructorNav = [
    { label: 'Dashboard', path: '/instructor/dashboard', icon: <Dashboard /> },
    { label: 'My Courses', path: '/instructor/courses', icon: <AutoStories /> },
    { label: 'Create Course', path: '/instructor/courses/create', icon: <AddCircleOutline /> },
    { label: 'Students', path: '/instructor/students', icon: <Group /> },
    { label: 'Course Analytics', path: '/instructor/analytics', icon: <Insights /> },
    { label: 'Profile', path: '/instructor/profile', icon: <Person /> }
  ];

  // Admin Links
  const adminNav = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: <Dashboard /> },
    { label: 'Users', path: '/admin/users', icon: <Group /> },
    { label: 'Courses', path: '/admin/courses', icon: <AutoStories /> },
    { label: 'Categories', path: '/admin/categories', icon: <Category /> },
    { label: 'Enrollments', path: '/admin/enrollments', icon: <ReceiptLong /> },
    { label: 'Payments', path: '/admin/payments', icon: <Payment /> },
    { label: 'Certificates', path: '/admin/certificates', icon: <EmojiEvents /> },
    { label: 'General Settings', path: '/admin/settings', icon: <Settings /> },
    { label: 'Profile Settings', path: '/admin/profile', icon: <Person /> }
  ];

  const currentNav = isAdmin ? adminNav : isInstructor ? instructorNav : studentNav;
  const roleTitle = isAdmin ? 'Admin Console' : isInstructor ? 'Instructor Studio' : 'Student Portal';

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#ffffff',
        p: 2.5
      }}
    >
      {/* User profile card in sidebar */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          p: 1.8,
          mb: 2.5,
          borderRadius: 3,
          backgroundColor: '#f8fafc',
          border: '1px solid rgba(226, 232, 240, 0.9)',
          boxShadow: '0 4px 12px rgba(37, 99, 235, 0.04)'
        }}
      >
        <Avatar
          src={user?.avatar}
          alt={user?.name}
          sx={{ width: 44, height: 44, border: '2px solid #2563eb', boxShadow: '0 4px 10px rgba(37, 99, 235, 0.2)' }}
        />
        <Box sx={{ overflow: 'hidden' }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#0f172a', noWrap: true }}>
            {user?.name}
          </Typography>
          <Chip
            label={roleTitle}
            size="small"
            sx={{
              height: 20,
              fontSize: '0.68rem',
              fontWeight: 750,
              backgroundColor: isAdmin ? 'rgba(239, 68, 68, 0.12)' : isInstructor ? 'rgba(37, 99, 235, 0.12)' : 'rgba(16, 185, 129, 0.12)',
              color: isAdmin ? '#dc2626' : isInstructor ? '#2563eb' : '#059669'
            }}
          />
        </Box>
      </Box>

      <Typography
        variant="caption"
        sx={{
          px: 1.5,
          mb: 1.2,
          fontWeight: 750,
          color: '#94a3b8',
          letterSpacing: '0.6px',
          textTransform: 'uppercase',
          fontSize: '0.72rem'
        }}
      >
        Navigation
      </Typography>

      {/* Nav List */}
      <List disablePadding sx={{ flexGrow: 1 }}>
        {currentNav.map((item) => {
          const isDashboard = item.path.endsWith('/dashboard');
          const isExact = location.pathname === item.path;
          const hasExactMatchInNav = currentNav.some((other) => other.path === location.pathname);
          const isChild = !isDashboard && !hasExactMatchInNav && location.pathname.startsWith(item.path + '/');
          const isStudentLearning = item.path === '/student/my-courses' && location.pathname.startsWith('/student/learn');
          const isStudentQuizAttempt = item.path === '/student/quizzes' && location.pathname.startsWith('/student/quiz');
          const isActive = isExact || isChild || isStudentLearning || isStudentQuizAttempt;
          return (
            <ListItem key={item.label} disablePadding sx={{ mb: 0.8 }}>
              <ListItemButton
                component={RouterLink}
                to={item.path}
                onClick={() => onCloseMobile && onCloseMobile()}
                sx={{
                  borderRadius: 2.5,
                  py: 1.1,
                  px: 1.8,
                  backgroundColor: isActive ? '#2563eb' : 'transparent',
                  color: isActive ? '#ffffff' : '#475569',
                  boxShadow: isActive ? '0 6px 16px rgba(37, 99, 235, 0.3)' : 'none',
                  transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  '&:hover': {
                    backgroundColor: isActive ? '#1d4ed8' : 'rgba(37, 99, 235, 0.06)',
                    color: isActive ? '#ffffff' : '#2563eb',
                    transform: 'translateX(4px)'
                  }
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 36,
                    color: isActive ? '#ffffff' : '#64748b'
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: '0.92rem',
                    fontWeight: isActive ? 750 : 550
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ my: 2, borderColor: 'rgba(226, 232, 240, 0.8)' }} />

      {/* Sign Out Button */}
      <ListItem disablePadding>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: 2.5,
            py: 1.1,
            px: 1.8,
            color: '#ef4444',
            transition: 'all 0.2s ease',
            '&:hover': {
              backgroundColor: 'rgba(239, 68, 68, 0.08)',
              transform: 'translateX(4px)'
            }
          }}
        >
          <ListItemIcon sx={{ minWidth: 36, color: '#ef4444' }}>
            <ExitToApp />
          </ListItemIcon>
          <ListItemText
            primary="Sign Out"
            primaryTypographyProps={{ fontSize: '0.92rem', fontWeight: 650 }}
          />
        </ListItemButton>
      </ListItem>
    </Box>
  );
};

export default Sidebar;
