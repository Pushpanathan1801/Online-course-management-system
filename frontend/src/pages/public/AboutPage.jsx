import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Stack,
  Button
} from '@mui/material';
import {
  School,
  Verified,
  TrendingUp,
  Public,
  EmojiObjects,
  ArrowForward
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';

const AboutPage = () => {
  const pillars = [
    {
      title: 'Our Mission',
      description: 'To democratize access to high caliber software engineering, artificial intelligence, and cloud education globally through practical project-first learning.',
      icon: <TrendingUp sx={{ fontSize: 32, color: '#2563eb' }} />,
      color: '#2563eb'
    },
    {
      title: 'Our Vision',
      description: 'To build the premier digital academy where every student crafts production-ready portfolio software systems and earns verified credentials.',
      icon: <EmojiObjects sx={{ fontSize: 32, color: '#0ea5e9' }} />,
      color: '#0ea5e9'
    },
    {
      title: 'Global Community',
      description: 'Connecting thousands of ambitious students, verified tech educators, and premier hiring partners across the globe in one unified ecosystem.',
      icon: <Public sx={{ fontSize: 32, color: '#10b981' }} />,
      color: '#10b981'
    }
  ];

  return (
    <Box sx={{ py: 8, backgroundColor: 'transparent' }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box
          sx={{
            textAlign: 'center',
            maxWidth: 800,
            mx: 'auto',
            mb: 8,
            p: { xs: 4, md: 5 },
            borderRadius: 5,
            background: 'radial-gradient(ellipse at 50% 0%, rgba(37, 99, 235, 0.12) 0%, rgba(255, 255, 255, 0.9) 70%, #ffffff 100%)',
            border: '1px solid rgba(37, 99, 235, 0.15)',
            boxShadow: '0 15px 35px rgba(37, 99, 235, 0.08)'
          }}
        >
          <Typography variant="overline" sx={{ color: '#2563eb', fontWeight: 800, letterSpacing: '1.2px', fontSize: '0.85rem' }}>
            About EduPortal
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 850, mb: 2, color: '#0f172a', letterSpacing: '-0.5px' }}>
            Architecting the Future of Digital Education
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem', lineHeight: 1.8, fontWeight: 500 }}>
            EduPortal is an advanced Online Course Management System built to bridge the gap between academic theory and real-world software engineering mastery.
          </Typography>
        </Box>

        {/* Pillars Grid */}
        <Grid container spacing={4} sx={{ mb: 8 }}>
          {pillars.map((p, idx) => (
            <Grid item xs={12} md={4} key={idx}>
              <Card
                className="card-3d"
                sx={{
                  height: '100%',
                  p: 4,
                  borderRadius: 4.5,
                  backgroundColor: '#ffffff',
                  border: '1px solid rgba(226, 232, 240, 0.9)',
                  boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.06)',
                  transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  '&:hover': {
                    transform: 'translateY(-8px) scale(1.02)',
                    borderColor: 'rgba(37, 99, 235, 0.3)',
                    boxShadow: '0 24px 40px -10px rgba(37, 99, 235, 0.18)'
                  }
                }}
              >
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: 3.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: `linear-gradient(135deg, ${p.color}20 0%, ${p.color}08 100%)`,
                    border: `1px solid ${p.color}35`,
                    mb: 3,
                    boxShadow: `0 6px 16px ${p.color}20`
                  }}
                >
                  {p.icon}
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5, color: '#0f172a' }}>
                  {p.title}
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b', lineHeight: 1.8, fontSize: '0.95rem' }}>
                  {p.description}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Visual Showcase Section */}
        <Card
          className="card-3d"
          sx={{
            p: { xs: 4, md: 6 },
            borderRadius: 5,
            backgroundColor: '#ffffff',
            border: '1px solid rgba(37, 99, 235, 0.18)',
            boxShadow: '0 20px 45px -10px rgba(37, 99, 235, 0.12)'
          }}
        >
          <Grid container spacing={5} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="overline" sx={{ color: '#2563eb', fontWeight: 800, letterSpacing: '1px' }}>
                Engineering Excellence
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 850, mb: 2, color: '#0f172a', letterSpacing: '-0.5px' }}>
                Built for Measurable Mastery
              </Typography>
              <Typography variant="body1" sx={{ color: '#64748b', mb: 3.5, lineHeight: 1.8, fontSize: '1.05rem' }}>
                Unlike traditional static platforms, EduPortal incorporates interactive video and text modules, real-time quizzes with instant analytics, instructor-graded assignment workflows, and tamper-evident certificate issuance.
              </Typography>
              <Button
                component={RouterLink}
                to="/courses"
                variant="contained"
                size="large"
                endIcon={<ArrowForward />}
                sx={{
                  borderRadius: 3,
                  px: 4,
                  py: 1.5,
                  fontWeight: 750,
                  backgroundColor: '#2563eb',
                  boxShadow: '0 8px 20px rgba(37, 99, 235, 0.3)',
                  '&:hover': { backgroundColor: '#1d4ed8', transform: 'translateY(-2px)' }
                }}
              >
                Browse Our Curriculums
              </Button>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80"
                alt="Collaborative learning"
                sx={{
                  width: '100%',
                  borderRadius: 4,
                  border: '1px solid rgba(37, 99, 235, 0.15)',
                  boxShadow: '0 20px 35px -5px rgba(37, 99, 235, 0.18)'
                }}
              />
            </Grid>
          </Grid>
        </Card>
      </Container>
    </Box>
  );
};

export default AboutPage;
