import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  CircularProgress,
  Grid
} from '@mui/material';
import {
  Search,
  ReceiptLong,
  CheckCircle,
  HourglassEmpty,
  CancelOutlined,
  School
} from '@mui/icons-material';
import api from '../../services/api';
import StatCard from '../../components/common/StatCard';

const AdminEnrollmentsPage = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const fetchEnrollments = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/enrollments');
      if (res.data.success) {
        setEnrollments(res.data.enrollments || []);
      }
    } catch (err) {
      console.error('Failed to fetch enrollments:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const totalEnrollments = enrollments.length;
  const activeCount = enrollments.filter((e) => e.status === 'ACTIVE').length;
  const completedCount = enrollments.filter((e) => e.status === 'COMPLETED').length;

  const filteredEnrollments = enrollments.filter((e) => {
    const matchesSearch =
      !search ||
      (e.user?.name && e.user.name.toLowerCase().includes(search.toLowerCase())) ||
      (e.user?.email && e.user.email.toLowerCase().includes(search.toLowerCase())) ||
      (e.course?.title && e.course.title.toLowerCase().includes(search.toLowerCase()));

    const matchesStatus = !statusFilter || e.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
          Student Enrollments & Admissions
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Monitor student admissions, course access credentials, and completion records.
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <StatCard
            title="Total Enrollments"
            value={totalEnrollments}
            icon={<ReceiptLong sx={{ fontSize: 24 }} />}
            color="#2563eb"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard
            title="Active Learning"
            value={activeCount}
            icon={<HourglassEmpty sx={{ fontSize: 24 }} />}
            color="#0ea5e9"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard
            title="Graduated / Completed"
            value={completedCount}
            icon={<CheckCircle sx={{ fontSize: 24 }} />}
            color="#10b981"
          />
        </Grid>
      </Grid>

      {/* Search and Filters */}
      <Card sx={{ p: 2.5, mb: 3.5, borderRadius: 3.5, backgroundColor: '#ffffff' }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6} md={8}>
            <TextField
              size="small"
              fullWidth
              placeholder="Search by student name, email, or course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: '#94a3b8' }} />
                  </InputAdornment>
                )
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <FormControl size="small" fullWidth>
              <InputLabel>Status Filter</InputLabel>
              <Select
                value={statusFilter}
                label="Status Filter"
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <MenuItem value="">All Statuses</MenuItem>
                <MenuItem value="ACTIVE">Active</MenuItem>
                <MenuItem value="COMPLETED">Completed</MenuItem>
                <MenuItem value="CANCELLED">Cancelled</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Card>

      {/* Enrollments Table */}
      <Card sx={{ borderRadius: 4, overflow: 'hidden', backgroundColor: '#ffffff' }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: '#f8fafc' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>ID</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Student</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Course Enrolled</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Enrollment Date</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : filteredEnrollments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                    <School sx={{ fontSize: 48, color: '#cbd5e1', mb: 1 }} />
                    <Typography variant="body1" color="text.secondary">
                      No enrollments found matching your criteria.
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                filteredEnrollments.map((e) => (
                  <TableRow key={e.id} hover>
                    <TableCell sx={{ fontWeight: 600, color: '#64748b' }}>
                      #{e.id}
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(e.user?.name || 'User')}`}
                          sx={{ width: 36, height: 36 }}
                        />
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0f172a' }}>
                            {e.user?.name || 'Anonymous Student'}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {e.user?.email}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e293b' }}>
                        {e.course?.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#2563eb', fontWeight: 600 }}>
                        {parseFloat(e.course?.price || 0) === 0 ? 'FREE' : `$${parseFloat(e.course?.price).toFixed(2)}`}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: '#475569' }}>
                        {new Date(e.enrolledAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={e.status}
                        size="small"
                        color={
                          e.status === 'COMPLETED'
                            ? 'success'
                            : e.status === 'ACTIVE'
                            ? 'primary'
                            : 'error'
                        }
                        sx={{ fontWeight: 700 }}
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};

export default AdminEnrollmentsPage;
