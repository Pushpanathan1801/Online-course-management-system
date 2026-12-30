import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  Avatar,
  Chip,
  Button,
  Stack,
  CircularProgress
} from '@mui/material';
import { School, AutoStories, Email, ArrowForward } from '@mui/icons-material';
import api from '../../services/api';
import { Link as RouterLink } from 'react-router-dom';

const InstructorsPage = () => {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/users?role=INSTRUCTOR')
      .then((res) => {
        if (res.data.success) {
          setInstructors(res.data.users || []);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box sx={{ py: 7, backgroundColor: 'transparent' }}>
      <Container maxWidth="xl">
        <Box
          sx={{
            textAlign: 'center',
            maxWidth: 750,
            mx: 'auto',
            mb: 6,
            p: { xs: 3, md: 4.5 },
            borderRadius: 5,
            background: 'radial-gradient(ellipse at 50% 0%, rgba(37, 99, 235, 0.12) 0%, rgba(255, 255, 255, 0.9) 70%, #ffffff 100%)',
            border: '1px solid rgba(37, 99, 235, 0.15)',
            boxShadow: '0 15px 35px rgba(37, 99, 235, 0.08)'
          }}
        >
          <Typography variant="overline" sx={{ color: '#2563eb', fontWeight: 800, letterSpacing: '1.2px', fontSize: '0.85rem' }}>
            Faculty & Experts
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 850, mb: 1.5, color: '#0f172a', letterSpacing: '-0.5px' }}>
            Meet Our Instructors
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>
            Learn directly from seasoned industry practitioners, tech leads, and university researchers.
          </Typography>
        </Box>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={4}>
            {instructors.map((inst) => (
              <Grid item xs={12} sm={6} md={4} key={inst.id}>
                <Card
                  className="card-3d"
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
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
                  <Avatar
                    src={inst.avatar}
                    alt={inst.name}
                    sx={{
                      width: 104,
                      height: 104,
                      mb: 2.5,
                      border: '3px solid #2563eb',
                      boxShadow: '0 8px 20px rgba(37, 99, 235, 0.25)'
                    }}
                  />
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#0f172a', mb: 0.5 }}>
                    {inst.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#2563eb', fontWeight: 700, mb: 2 }}>
                    {inst.headline || 'Senior Technical Instructor'}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b', mb: 3, lineHeight: 1.7, flexGrow: 1 }}>
                    {inst.bio || 'Dedicated to delivering high impact online learning experiences and software mentorship.'}
                  </Typography>

                  <Chip
                    icon={<AutoStories sx={{ fontSize: '1rem !important', color: '#2563eb !important' }} />}
                    label={`${inst._count?.coursesTaught || 2} Active Courses`}
                    sx={{
                      mb: 2.5,
                      backgroundColor: 'rgba(37, 99, 235, 0.08)',
                      color: '#2563eb',
                      fontWeight: 750,
                      border: '1px solid rgba(37, 99, 235, 0.2)'
                    }}
                  />

                  <Button
                    component={RouterLink}
                    to={`/courses?search=${encodeURIComponent(inst.name)}`}
                    variant="contained"
                    size="medium"
                    endIcon={<ArrowForward sx={{ fontSize: 16 }} />}
                    sx={{
                      borderRadius: 2.5,
                      px: 3,
                      fontWeight: 700,
                      backgroundColor: '#2563eb',
                      boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
                      '&:hover': { backgroundColor: '#1d4ed8', transform: 'translateY(-2px)' }
                    }}
                  >
                    View Courses
                  </Button>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default InstructorsPage;
