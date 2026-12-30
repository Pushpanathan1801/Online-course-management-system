import React, { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import {
  Box,
  Drawer,
  IconButton,
  useMediaQuery,
  useTheme,
  CircularProgress
} from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import { useAuth } from '../context/AuthContext';

const DRAWER_WIDTH = 260;

const DashboardLayout = ({ allowedRoles }) => {
  const { user, loading, isAuthenticated } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const target =
      user.role === 'ADMIN' && user.email === 'pushpanthansugan@gmail.com'
        ? '/admin/dashboard'
        : user.role === 'INSTRUCTOR'
        ? '/instructor/dashboard'
        : '/student/dashboard';
    return <Navigate to={target} replace />;
  }

  // Strict Admin route guard: Only pushpanthansugan@gmail.com with role ADMIN can access Admin routes
  if (allowedRoles?.includes('ADMIN') && (user.role !== 'ADMIN' || user.email !== 'pushpanthansugan@gmail.com')) {
    const target = user.role === 'INSTRUCTOR' ? '/instructor/dashboard' : '/student/dashboard';
    return <Navigate to={target} replace />;
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: '#f8fafc',
        backgroundImage: `
          radial-gradient(ellipse at 90% 15%, rgba(37, 99, 235, 0.08) 0%, transparent 45%),
          radial-gradient(ellipse at 10% 85%, rgba(59, 130, 246, 0.05) 0%, transparent 40%)
        `,
        backgroundAttachment: 'fixed'
      }}
    >
      <Navbar />

      <Box sx={{ display: 'flex', flexGrow: 1 }}>
        {/* Desktop Sidebar */}
        {!isMobile ? (
          <Box
            component="nav"
            sx={{
              width: DRAWER_WIDTH,
              flexShrink: 0,
              minHeight: 'calc(100vh - 72px)',
              borderRight: '1px solid rgba(226, 232, 240, 0.8)',
              backgroundColor: '#ffffff',
              boxShadow: '4px 0 24px rgba(15, 23, 42, 0.02)'
            }}
          >
            <Sidebar />
          </Box>
        ) : (
          /* Mobile Sidebar Drawer */
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            ModalProps={{ keepMounted: true }}
            sx={{
              '& .MuiDrawer-paper': {
                boxSizing: 'border-box',
                width: DRAWER_WIDTH,
                backgroundColor: '#ffffff'
              }
            }}
          >
            <Sidebar onCloseMobile={() => setMobileOpen(false)} />
          </Drawer>
        )}

        {/* Main Content Area */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: { xs: 2, sm: 3, md: 4 },
            width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
            overflowX: 'hidden'
          }}
        >
          {isMobile && (
            <Box sx={{ mb: 2 }}>
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={() => setMobileOpen(true)}
                sx={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: 2.5,
                  boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)'
                }}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          )}

          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
