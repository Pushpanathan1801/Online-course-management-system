import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Chip
} from '@mui/material';
import {
  TrendingUp,
  Group,
  AttachMoney,
  Star,
  CheckCircle,
  Insights
} from '@mui/icons-material';
import api from '../../services/api';
import StatCard from '../../components/common/StatCard';

const InstructorAnalyticsPage = () => {
  const [analytics, setAnalytics] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/instructor/dashboard-stats')
      .then((res) => {
        if (res.data.success) {
          setStats(res.data.stats);
          setAnalytics(res.data.courseAnalytics || []);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
          Course Performance & Analytics
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Track student engagement, completion retention, and gross course earnings.
        </Typography>
      </Box>

      {/* Aggregate KPI cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Students"
            value={stats?.totalStudents || 0}
            icon={<Group sx={{ fontSize: 28 }} />}
            color="#2563eb"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Gross Revenue"
            value={`$${stats?.totalRevenue || '0.00'}`}
            icon={<AttachMoney sx={{ fontSize: 28 }} />}
            color="#10b981"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Overall Rating"
            value={stats?.averageRating || 5.0}
            icon={<Star sx={{ fontSize: 28 }} />}
            color="#f59e0b"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Completed Enrollments"
            value={stats?.completedCourses || 0}
            icon={<CheckCircle sx={{ fontSize: 28 }} />}
            color="#8b5cf6"
          />
        </Grid>
      </Grid>

      {/* Detailed Course-by-Course Analytics Table */}
      <Card sx={{ borderRadius: 4, backgroundColor: '#ffffff', p: 3.5 }}>
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 2.5, color: '#0f172a' }}>
          Per-Course Breakdown
        </Typography>

        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: '#f8fafc' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Course Title</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Students</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Completed</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Completion Rate</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Rating</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Revenue</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {analytics.map((c) => (
                <TableRow key={c.id} hover>
                  <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>
                    {c.title}
                  </TableCell>
                  <TableCell>{c.enrolledCount}</TableCell>
                  <TableCell>{c.completedCount}</TableCell>
                  <TableCell sx={{ minWidth: 160 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <LinearProgress
                        variant="determinate"
                        value={c.completionRate}
                        sx={{ flexGrow: 1, height: 7, borderRadius: 3 }}
                      />
                      <Typography variant="caption" sx={{ fontWeight: 700 }}>
                        {c.completionRate}%
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Star sx={{ color: '#f59e0b', fontSize: 18 }} />
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {c.averageRating}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#059669' }}>
                    ${c.revenue}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};

export default InstructorAnalyticsPage;
