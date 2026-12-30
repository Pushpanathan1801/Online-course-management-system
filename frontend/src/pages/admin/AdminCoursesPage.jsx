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
  Avatar,
  Chip,
  Button,
  IconButton,
  CircularProgress,
  Tooltip,
  Alert
} from '@mui/material';
import {
  CheckCircle,
  Cancel,
  DeleteOutline,
  Visibility,
  AutoStories
} from '@mui/icons-material';
import api from '../../services/api';
import ConfirmDialog from '../../components/common/ConfirmDialog';

const AdminCoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteCourseId, setDeleteCourseId] = useState(null);
  const [feedback, setFeedback] = useState('');

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/courses');
      if (res.data.success) {
        setCourses(res.data.courses || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleApproval = async (courseId, nextApproval) => {
    try {
      const res = await api.put(`/admin/courses/${courseId}/approval`, {
        approvalStatus: nextApproval,
        status: nextApproval === 'APPROVED' ? 'PUBLISHED' : 'DRAFT'
      });
      if (res.data.success) {
        setCourses((prev) =>
          prev.map((c) => (c.id === courseId ? { ...c, approvalStatus: nextApproval } : c))
        );
        setFeedback(`Course approval status updated to ${nextApproval}.`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (!deleteCourseId) return;
    try {
      await api.delete(`/courses/${deleteCourseId}`);
      setCourses((prev) => prev.filter((c) => c.id !== deleteCourseId));
      setDeleteCourseId(null);
      setFeedback('Course deleted successfully.');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
          Course Catalog Governance
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Review instructor course submissions, approve public listings, and maintain quality standards.
        </Typography>
      </Box>

      {feedback && <Alert severity="success" sx={{ mb: 3 }} onClose={() => setFeedback('')}>{feedback}</Alert>}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Card sx={{ borderRadius: 4, backgroundColor: '#ffffff', overflow: 'hidden' }}>
          <TableContainer>
            <Table>
              <TableHead sx={{ backgroundColor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Course</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Instructor</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Category & Level</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Price</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Approval Status</TableCell>
                  <TableCell sx={{ fontWeight: 700, textAlign: 'right' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {courses.map((c) => (
                  <TableRow key={c.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar
                          variant="rounded"
                          src={c.thumbnail}
                          sx={{ width: 48, height: 36, borderRadius: 1.5 }}
                        />
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0f172a' }}>
                            {c.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {c._count?.enrollments || 0} enrolled students
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>{c.instructor?.name}</TableCell>
                    <TableCell>
                      <Typography variant="body2">{c.category?.name}</Typography>
                      <Typography variant="caption" color="text.secondary">{c.level}</Typography>
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>
                      {c.isFree || parseFloat(c.price) === 0 ? 'FREE' : `$${parseFloat(c.price).toFixed(2)}`}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={c.approvalStatus}
                        size="small"
                        color={c.approvalStatus === 'APPROVED' ? 'success' : c.approvalStatus === 'PENDING' ? 'warning' : 'error'}
                        sx={{ fontWeight: 700 }}
                      />
                    </TableCell>
                    <TableCell sx={{ textAlign: 'right' }}>
                      <Tooltip title="Preview Course">
                        <IconButton
                          component={RouterLink}
                          to={`/courses/${c.slug || c.id}`}
                          size="small"
                          sx={{ color: '#64748b' }}
                        >
                          <Visibility fontSize="small" />
                        </IconButton>
                      </Tooltip>

                      {c.approvalStatus !== 'APPROVED' ? (
                        <Tooltip title="Approve Course">
                          <IconButton
                            size="small"
                            color="success"
                            onClick={() => handleApproval(c.id, 'APPROVED')}
                          >
                            <CheckCircle fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      ) : (
                        <Tooltip title="Reject Course">
                          <IconButton
                            size="small"
                            color="warning"
                            onClick={() => handleApproval(c.id, 'REJECTED')}
                          >
                            <Cancel fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}

                      <Tooltip title="Delete Course">
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => setDeleteCourseId(c.id)}
                        >
                          <DeleteOutline fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={Boolean(deleteCourseId)}
        title="Permanently Delete Course?"
        message="Are you sure? Deleting this course removes it for all enrolled students as well."
        confirmText="Delete"
        confirmColor="error"
        onConfirm={handleDelete}
        onCancel={() => setDeleteCourseId(null)}
      />
    </Box>
  );
};

export default AdminCoursesPage;
