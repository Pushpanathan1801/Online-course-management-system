import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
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
  Chip,
  TextField,
  InputAdornment,
  Button,
  CircularProgress,
  Grid
} from '@mui/material';
import {
  Search,
  EmojiEvents,
  WorkspacePremium,
  CheckCircle,
  Visibility,
  School
} from '@mui/icons-material';
import api from '../../services/api';
import StatCard from '../../components/common/StatCard';

const AdminCertificatesPage = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchCertificates = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/certificates');
      if (res.data.success) {
        setCertificates(res.data.certificates || []);
      }
    } catch (err) {
      console.error('Failed to fetch certificates:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCertificates();
  }, []);

  const totalCertificates = certificates.length;
  const uniqueStudents = new Set(certificates.map((c) => c.userId || c.user?.id)).size;

  const filteredCertificates = certificates.filter((c) => {
    const query = search.toLowerCase();
    return (
      !search ||
      (c.certificateId && c.certificateId.toLowerCase().includes(query)) ||
      (c.user?.name && c.user.name.toLowerCase().includes(query)) ||
      (c.user?.email && c.user.email.toLowerCase().includes(query)) ||
      (c.course?.title && c.course.title.toLowerCase().includes(query))
    );
  });

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
          Issued Certificates of Completion
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Audit graduation credentials, inspect student completion records, and verify authenticity.
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6}>
          <StatCard
            title="Total Certificates Issued"
            value={totalCertificates}
            icon={<WorkspacePremium sx={{ fontSize: 24 }} />}
            color="#f59e0b"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <StatCard
            title="Graduated Students"
            value={uniqueStudents}
            icon={<School sx={{ fontSize: 24 }} />}
            color="#2563eb"
          />
        </Grid>
      </Grid>

      {/* Search Bar */}
      <Card sx={{ p: 2.5, mb: 3.5, borderRadius: 3.5, backgroundColor: '#ffffff' }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={8}>
            <TextField
              size="small"
              fullWidth
              placeholder="Search by certificate ID (e.g. CERT-2026-...), student name, or course..."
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
          <Grid item xs={12} sm={4} sx={{ textAlign: { sm: 'right' } }}>
            <Typography variant="body2" color="text.secondary">
              Showing <strong>{filteredCertificates.length}</strong> of <strong>{certificates.length}</strong> certificates
            </Typography>
          </Grid>
        </Grid>
      </Card>

      {/* Certificates Table */}
      <Card sx={{ borderRadius: 4, overflow: 'hidden', backgroundColor: '#ffffff' }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: '#f8fafc' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Certificate Serial ID</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Recipient Student</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Graduated Course</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Grade / Score</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Issue Date</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>Public Verification</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : filteredCertificates.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                    <EmojiEvents sx={{ fontSize: 48, color: '#cbd5e1', mb: 1 }} />
                    <Typography variant="body1" color="text.secondary">
                      No certificates found matching your search.
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                filteredCertificates.map((cert) => (
                  <TableRow key={cert.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <WorkspacePremium sx={{ color: '#f59e0b', fontSize: 20 }} />
                        <Typography
                          variant="body2"
                          sx={{
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            color: '#0f172a'
                          }}
                        >
                          {cert.certificateId}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        {cert.user?.name || 'Student'}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {cert.user?.email}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ maxWidth: 220 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e293b' }} noWrap>
                        {cert.course?.title || 'Course'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={<CheckCircle sx={{ fontSize: '14px !important' }} />}
                        label={`${parseFloat(cert.completionScore || 100).toFixed(0)}%`}
                        size="small"
                        color="success"
                        sx={{ fontWeight: 700 }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: '#64748b' }}>
                        {new Date(cert.issueDate).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        component={RouterLink}
                        to={`/verify-certificate?id=${cert.certificateId}`}
                        target="_blank"
                        size="small"
                        variant="outlined"
                        startIcon={<Visibility />}
                        sx={{ borderRadius: 2, fontSize: '0.75rem' }}
                      >
                        Verify
                      </Button>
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

export default AdminCertificatesPage;
