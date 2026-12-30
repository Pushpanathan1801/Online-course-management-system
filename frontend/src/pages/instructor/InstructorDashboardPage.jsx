import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  Stack,
  CircularProgress
} from '@mui/material';
import {
  AutoStories,
  Group,
  AttachMoney,
  Star,
  CheckCircle,
  AddCircleOutline,
  Assignment,
  Insights,
  ArrowForward
} from '@mui/icons-material';
import api from '../../services/api';
import StatCard from '../../components/common/StatCard';
import { DashboardStatsSkeleton } from '../../components/common/LoadingSkeleton';

const InstructorDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [recentEnrollments, setRecentEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/instructor/dashboard-stats')
      .then((res) => {
        if (res.data.success) {
          setStats(res.data.stats);
          setRecentEnrollments(res.data.recentEnrollments || []);
        }
      })
      .catch((err) => console.error('Error fetching instructor stats:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardStatsSkeleton />;

  return (
    <Box>
      {/* Header Banner */}
      <Card
        className="card-3d"
        sx={{
          p: { xs: 3, sm: 4 },
          mb: 4,
          borderRadius: 4.5,
          background: 'radial-gradient(ellipse at 85% 20%, rgba(37, 99, 235, 0.15) 0%, rgba(239, 246, 255, 0.95) 50%, #ffffff 100%)',
          border: '1px solid rgba(37, 99, 235, 0.18)',
          boxShadow: '0 15px 35px rgba(37, 99, 235, 0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2
        }}
      >
        <Box>
          <Chip
            label="Instructor Studio Workspace"
            size="small"
            sx={{ backgroundColor: 'rgba(37, 99, 235, 0.12)', color: '#2563eb', fontWeight: 750, mb: 1, border: '1px solid rgba(37, 99, 235, 0.25)' }}
          />
          <Typography variant="h4" sx={{ fontWeight: 850, color: '#0f172a', letterSpacing: '-0.5px' }}>
            Instructor Studio
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>
            Monitor course performance, author interactive modules, and track teaching impact.
          </Typography>
        </Box>

        <Button
          component={RouterLink}
          to="/instructor/courses/create"
          variant="contained"
          size="large"
          startIcon={<AddCircleOutline />}
          sx={{
            py: 1.4,
            px: 3.5,
            borderRadius: 3,
            fontWeight: 750,
            backgroundColor: '#2563eb',
            boxShadow: '0 8px 20px rgba(37, 99, 235, 0.3)',
            '&:hover': { backgroundColor: '#1d4ed8', transform: 'translateY(-2px)' }
          }}
        >
          Create New Course
        </Button>
      </Card>

      {/* KPI Stats Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard
            title="Total Courses"
            value={stats?.totalCourses || 0}
            icon={<AutoStories sx={{ fontSize: 28 }} />}
            color="#2563eb"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard
            title="Total Students"
            value={stats?.totalStudents || 0}
            icon={<Group sx={{ fontSize: 28 }} />}
            color="#0ea5e9"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard
            title="Total Revenue"
            value={`$${stats?.totalRevenue || '0.00'}`}
            icon={<AttachMoney sx={{ fontSize: 28 }} />}
            color="#10b981"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard
            title="Average Rating"
            value={stats?.averageRating || 5.0}
            icon={<Star sx={{ fontSize: 28 }} />}
            color="#f59e0b"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard
            title="Completed"
            value={stats?.completedCourses || 0}
            icon={<CheckCircle sx={{ fontSize: 28 }} />}
            color="#8b5cf6"
          />
        </Grid>
      </Grid>

      {/* Quick Action Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 3, borderRadius: 3.5, backgroundColor: '#ffffff', height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
              Manage Course Content
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Add and update curriculum modules, video lessons, and downloadable PDFs.
            </Typography>
            <Button component={RouterLink} to="/instructor/courses" variant="outlined" size="small">
              View Courses
            </Button>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ p: 3, borderRadius: 3.5, backgroundColor: '#ffffff', height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
              Grade Assignments
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Review project submissions, award scores, and provide student feedback.
            </Typography>
            <Button component={RouterLink} to="/instructor/assignments" variant="outlined" size="small">
              Open Gradebook
            </Button>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ p: 3, borderRadius: 3.5, backgroundColor: '#ffffff', height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
              Course Analytics
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Inspect student retention, completion rates, and feedback ratings.
            </Typography>
            <Button component={RouterLink} to="/instructor/analytics" variant="outlined" size="small">
              View Analytics
            </Button>
          </Card>
        </Grid>
      </Grid>

      {/* Pending Submissions Needing Correction Alert / Card */}
      {stats?.pendingAssignments > 0 && (
        <Card
          sx={{
            mb: 4,
            p: 3,
            borderRadius: 4,
            backgroundColor: '#fffbeb',
            border: '1.5px solid #fde68a',
            boxShadow: '0 8px 24px rgba(245, 158, 11, 0.08)'
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Assignment sx={{ color: '#d97706', fontSize: 28 }} />
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#92400e' }}>
                {stats.pendingAssignments} Assignment Submission{stats.pendingAssignments > 1 ? 's' : ''} Awaiting Correction
              </Typography>
            </Box>
            <Button
              component={RouterLink}
              to="/instructor/assignments"
              variant="contained"
              size="small"
              sx={{ backgroundColor: '#d97706', '&:hover': { backgroundColor: '#b45309' }, fontWeight: 700, borderRadius: 2 }}
            >
              Open Correction Desk
            </Button>
          </Box>
          <Typography variant="body2" color="#78350f" sx={{ mb: 2 }}>
            Students have submitted assignments. Any registered instructor can review and evaluate these submissions.
          </Typography>

          {recentEnrollments && (
            <Stack spacing={1}>
              {stats?.pendingAssignments && (
                <Typography variant="caption" sx={{ fontWeight: 700, color: '#92400e' }}>
                  Click "Open Correction Desk" above or navigate to Course Assignments to award marks and automatically certify students!
                </Typography>
              )}
            </Stack>
          )}
        </Card>
      )}

      {/* Recent Enrollments Table */}
      <Card sx={{ p: 3.5, borderRadius: 4, backgroundColor: '#ffffff' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>
            Recent Student Enrollments
          </Typography>
          <Button component={RouterLink} to="/instructor/students" endIcon={<ArrowForward />} sx={{ fontWeight: 600 }}>
            All Students
          </Button>
        </Box>

        {recentEnrollments.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ py: 3, textAlign: 'center' }}>
            No recent enrollments recorded yet.
          </Typography>
        ) : (
          <TableContainer>
            <Table>
              <TableHead sx={{ backgroundColor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Student</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Course</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Enrolled Date</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {recentEnrollments.map((enr) => (
                  <TableRow key={enr.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar src={enr.user?.avatar} sx={{ width: 34, height: 34 }} />
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 700 }}>
                            {enr.user?.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {enr.user?.email}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>{enr.course?.title}</TableCell>
                    <TableCell>{new Date(enr.enrolledAt).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Chip
                        label={enr.status}
                        size="small"
                        color={enr.status === 'COMPLETED' ? 'success' : 'primary'}
                        sx={{ fontWeight: 700 }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>
    </Box>
  );
};

export default InstructorDashboardPage;
