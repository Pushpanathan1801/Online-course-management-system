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
  School,
  Group,
  AttachMoney,
  WorkspacePremium,
  AutoStories,
  ReceiptLong,
  PersonAdd,
  ArrowForward
} from '@mui/icons-material';
import api from '../../services/api';
import StatCard from '../../components/common/StatCard';
import { DashboardStatsSkeleton } from '../../components/common/LoadingSkeleton';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [recentEnrollments, setRecentEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/statistics')
      .then((res) => {
        if (res.data.success) {
          setStats(res.data.stats);
          setRecentUsers(res.data.recentUsers || []);
          setRecentEnrollments(res.data.recentEnrollments || []);
        }
      })
      .catch((err) => console.error('Error fetching admin statistics:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardStatsSkeleton />;

  return (
    <Box>
      <Card
        className="card-3d"
        sx={{
          p: { xs: 3, sm: 4 },
          mb: 4,
          borderRadius: 4.5,
          background: 'radial-gradient(ellipse at 85% 20%, rgba(37, 99, 235, 0.15) 0%, rgba(239, 246, 255, 0.95) 50%, #ffffff 100%)',
          border: '1px solid rgba(37, 99, 235, 0.18)',
          boxShadow: '0 15px 35px rgba(37, 99, 235, 0.08)'
        }}
      >
        <Chip
          label="Administrator Command Center"
          size="small"
          sx={{ backgroundColor: 'rgba(239, 68, 68, 0.12)', color: '#dc2626', fontWeight: 750, mb: 1, border: '1px solid rgba(239, 68, 68, 0.25)' }}
        />
        <Typography variant="h4" sx={{ fontWeight: 850, color: '#0f172a', letterSpacing: '-0.5px' }}>
          Platform Administration Console
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>
          System health metrics, user directory, course moderation, and financial performance.
        </Typography>
      </Card>

      {/* 6 Comprehensive Admin KPIs */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={2}>
          <StatCard
            title="Total Students"
            value={stats?.totalStudents || 0}
            icon={<Group sx={{ fontSize: 24 }} />}
            color="#2563eb"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <StatCard
            title="Instructors"
            value={stats?.totalInstructors || 0}
            icon={<School sx={{ fontSize: 24 }} />}
            color="#0ea5e9"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <StatCard
            title="Total Courses"
            value={stats?.totalCourses || 0}
            icon={<AutoStories sx={{ fontSize: 24 }} />}
            color="#6366f1"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <StatCard
            title="Enrollments"
            value={stats?.totalEnrollments || 0}
            icon={<ReceiptLong sx={{ fontSize: 24 }} />}
            color="#10b981"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <StatCard
            title="Platform Revenue"
            value={`$${stats?.totalRevenue || '0.00'}`}
            icon={<AttachMoney sx={{ fontSize: 24 }} />}
            color="#059669"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <StatCard
            title="Certificates"
            value={stats?.totalCertificates || 0}
            icon={<WorkspacePremium sx={{ fontSize: 24 }} />}
            color="#f59e0b"
          />
        </Grid>
      </Grid>

      {/* Quick Navigation Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <Card sx={{ p: 3, borderRadius: 3.5, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
              Manage Users
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Inspect student and instructor accounts, update active status, or approve new instructors.
            </Typography>
            <Button component={RouterLink} to="/admin/users" variant="outlined" size="small">
              View All Users
            </Button>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card sx={{ p: 3, borderRadius: 3.5, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
              Course Moderation
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Review instructor submissions, approve courses, and manage categories.
            </Typography>
            <Button component={RouterLink} to="/admin/courses" variant="outlined" size="small">
              Review Courses
            </Button>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card sx={{ p: 3, borderRadius: 3.5, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
              Payment Transactions
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Audit receipts, transaction IDs, payment methods, and financial records.
            </Typography>
            <Button component={RouterLink} to="/admin/payments" variant="outlined" size="small">
              Open Payments Ledger
            </Button>
          </Card>
        </Grid>
      </Grid>

      {/* Recent Users & Recent Enrollments split tables */}
      <Grid container spacing={4}>
        {/* Recent Registrations */}
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3.5, borderRadius: 4, backgroundColor: '#ffffff', height: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                Recent User Registrations
              </Typography>
              <Button component={RouterLink} to="/admin/users" size="small" endIcon={<ArrowForward />}>
                All Users
              </Button>
            </Box>

            <TableContainer>
              <Table size="small">
                <TableHead sx={{ backgroundColor: '#f8fafc' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>Name & Email</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Role</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentUsers.map((u) => (
                    <TableRow key={u.id} hover>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                          {u.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {u.email}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={u.role}
                          size="small"
                          sx={{
                            fontWeight: 700,
                            backgroundColor:
                              u.role === 'ADMIN' ? '#fee2e2' : u.role === 'INSTRUCTOR' ? '#e0e7ff' : '#dcfce7',
                            color:
                              u.role === 'ADMIN' ? '#b91c1c' : u.role === 'INSTRUCTOR' ? '#4338ca' : '#15803d'
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={u.status}
                          size="small"
                          color={u.status === 'ACTIVE' ? 'success' : 'warning'}
                          sx={{ fontWeight: 700 }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Grid>

        {/* Recent Enrollments */}
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3.5, borderRadius: 4, backgroundColor: '#ffffff', height: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                Recent Course Enrollments
              </Typography>
              <Button component={RouterLink} to="/admin/enrollments" size="small" endIcon={<ArrowForward />}>
                All Records
              </Button>
            </Box>

            <TableContainer>
              <Table size="small">
                <TableHead sx={{ backgroundColor: '#f8fafc' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>Student</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Course</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentEnrollments.map((e) => (
                    <TableRow key={e.id} hover>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                          {e.user?.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {e.user?.email}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#2563eb' }}>
                        {e.course?.title}
                      </TableCell>
                      <TableCell>{new Date(e.enrolledAt).toLocaleDateString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboardPage;
