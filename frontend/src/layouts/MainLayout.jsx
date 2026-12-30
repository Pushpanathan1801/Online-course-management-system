import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box } from '@mui/material';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const MainLayout = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: '#f8fafc',
        backgroundImage: `
          radial-gradient(ellipse at 85% 10%, rgba(37, 99, 235, 0.08) 0%, transparent 50%),
          radial-gradient(ellipse at 15% 90%, rgba(59, 130, 246, 0.06) 0%, transparent 45%)
        `,
        backgroundAttachment: 'fixed'
      }}
    >
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>
      <Footer />
    </Box>
  );
};

export default MainLayout;
