import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  CircularProgress,
  Stack,
  Alert
} from '@mui/material';
import {
  AddCircleOutline,
  Edit,
  DeleteOutline,
  Add,
  AutoStories,
  Group,
  Star,
  Visibility
} from '@mui/icons-material';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';

const InstructorCoursesPage = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [addModuleOpen, setAddModuleOpen] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [moduleTitle, setModuleTitle] = useState('');
  const [moduleDesc, setModuleDesc] = useState('');
  const [addLessonOpen, setAddLessonOpen] = useState(false);
  const [selectedModuleId, setSelectedModuleId] = useState(null);
  const [lessonForm, setLessonForm] = useState({
    title: '',
    contentType: 'VIDEO',
    contentUrl: '',
    durationMinutes: 15,
    textContent: '',
    isFreePreview: false
  });
  const [feedback, setFeedback] = useState('');

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get('/courses', {
        params: {
          instructorId: user?.id,
          limit: 100
        }
      });
      if (res.data.success) {
        setCourses(res.data.courses || []);
      }
    } catch (err) {
      console.error('Failed to load courses', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchCourses();
    }
  }, [user?.id]);

  const handleDeleteCourse = async () => {
    if (!deleteId) return;
    try {
      await api.delete(`/courses/${deleteId}`);
      setCourses((prev) => prev.filter((c) => c.id !== deleteId));
      setDeleteId(null);
      setFeedback('Course deleted successfully.');
    } catch (err) {
      console.error('Delete course error', err);
    }
  };

  const handleAddModuleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/courses/${selectedCourseId}/modules`, {
        title: moduleTitle,
        description: moduleDesc
      });
      setAddModuleOpen(false);
      setModuleTitle('');
      setModuleDesc('');
      setFeedback('Module added successfully!');
      fetchCourses();
    } catch (err) {
      console.error('Add module error', err);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
            My Authored Courses
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your courses, curriculums, modules, and lessons.
          </Typography>
        </Box>

        <Button
          component={RouterLink}
          to="/instructor/courses/create"
          variant="contained"
          startIcon={<AddCircleOutline />}
          sx={{ py: 1.2, px: 3, borderRadius: 2.5, fontWeight: 700 }}
        >
          Create Course
        </Button>
      </Box>

      {feedback && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setFeedback('')}>
          {feedback}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : courses.length === 0 ? (
        <Card sx={{ p: 6, textAlign: 'center', borderRadius: 4, backgroundColor: '#ffffff' }}>
          <AutoStories sx={{ fontSize: 60, color: '#cbd5e1', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
            No courses found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Click "Create Course" to author your first curriculum!
          </Typography>
          <Button component={RouterLink} to="/instructor/courses/create" variant="contained">
            Create Course
          </Button>
        </Card>
      ) : (
        <Grid container spacing={3.5}>
          {courses.map((course) => (
            <Grid item xs={12} md={6} lg={4} key={course.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3.5, overflow: 'hidden' }}>
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="180"
                    image={course.thumbnail}
                    alt={course.title}
                  />
                  <Chip
                    label={course.status}
                    size="small"
                    color={course.status === 'PUBLISHED' ? 'success' : 'default'}
                    sx={{ position: 'absolute', top: 12, left: 12, fontWeight: 700 }}
                  />
                </Box>

                <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Typography variant="caption" sx={{ color: '#2563eb', fontWeight: 700, textTransform: 'uppercase' }}>
                    {course.category?.name} • {course.level}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a', mb: 1 }}>
                    {course.title}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 'auto', pt: 2, borderTop: '1px solid #f1f5f9' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#64748b', fontSize: '0.85rem' }}>
                      <Group sx={{ fontSize: 18 }} />
                      {course.enrolledCount || 0} students
                    </Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#0f172a' }}>
                      {course.isFree || parseFloat(course.price) === 0 ? 'FREE' : `$${parseFloat(course.price).toFixed(2)}`}
                    </Typography>
                  </Box>
                </CardContent>

                <Box sx={{ p: 2, pt: 0, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Button
                    component={RouterLink}
                    to={`/courses/${course.slug || course.id}`}
                    size="small"
                    variant="outlined"
                    startIcon={<Visibility />}
                    sx={{ borderRadius: 2 }}
                  >
                    View
                  </Button>
                  <Button
                    component={RouterLink}
                    to={`/instructor/courses/edit/${course.id}`}
                    size="small"
                    variant="contained"
                    startIcon={<Edit />}
                    sx={{ borderRadius: 2 }}
                  >
                    Edit
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<Add />}
                    onClick={() => {
                      setSelectedCourseId(course.id);
                      setAddModuleOpen(true);
                    }}
                    sx={{ borderRadius: 2 }}
                  >
                    + Module
                  </Button>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => setDeleteId(course.id)}
                    sx={{ ml: 'auto' }}
                  >
                    <DeleteOutline />
                  </IconButton>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Course?"
        message="Are you sure you want to permanently delete this course and all associated modules, lessons, and assignments?"
        confirmText="Delete Course"
        confirmColor="error"
        onConfirm={handleDeleteCourse}
        onCancel={() => setDeleteId(null)}
      />

      {/* Add Module Modal */}
      <Dialog
        open={addModuleOpen}
        onClose={() => setAddModuleOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4, p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>Add New Module</DialogTitle>
        <Box component="form" onSubmit={handleAddModuleSubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              label="Module Title"
              required
              fullWidth
              value={moduleTitle}
              onChange={(e) => setModuleTitle(e.target.value)}
              placeholder="e.g. Module 4: State Management in Redux"
            />
            <TextField
              label="Module Description (Optional)"
              multiline
              rows={3}
              fullWidth
              value={moduleDesc}
              onChange={(e) => setModuleDesc(e.target.value)}
            />
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setAddModuleOpen(false)} sx={{ color: '#64748b' }}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" sx={{ px: 3, borderRadius: 2, fontWeight: 700 }}>
              Create Module
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
};

export default InstructorCoursesPage;
