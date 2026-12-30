import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  FormControlLabel,
  Switch,
  Divider,
  Alert,
  CircularProgress,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Tooltip
} from '@mui/material';
import {
  Save,
  ArrowBack,
  Add,
  Edit,
  DeleteOutline,
  ExpandMore,
  PlayCircleOutline,
  YouTube,
  Description,
  PictureAsPdf,
  Visibility,
  Close,
  CheckCircle,
  VideoLibrary
} from '@mui/icons-material';
import api from '../../services/api';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { getYouTubeVideoId, getYouTubeEmbedUrl, isValidYouTubeUrl } from '../../utils/youtube';
import { parseLessonVideoUrls } from '../../utils/multilingualVideoMap';

const VIDEO_LANGUAGES = [
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' }
];

const getCourseVideoLanguageCode = (language) => {
  const normalized = (language || '').toLowerCase();
  if (normalized.startsWith('ta')) return 'ta';
  if (normalized.startsWith('hi')) return 'hi';
  if (normalized.startsWith('en')) return 'en';
  return '';
};

const getLessonVideoEntries = (lesson, courseLanguage) => {
  if (!lesson?.contentUrl) return [];
  let videoMap;
  try {
    videoMap = lesson.contentUrl.trim().startsWith('{') ? JSON.parse(lesson.contentUrl) : { [getCourseVideoLanguageCode(courseLanguage)]: lesson.contentUrl.trim() };
  } catch (error) { return []; }
  return VIDEO_LANGUAGES.filter(({ code }) => typeof videoMap[code] === 'string' && videoMap[code].trim()).map((language) => ({ ...language, url: videoMap[language.code].trim() }));
};

const CourseEditorPage = () => {
  const { id } = useParams(); // If present, edit mode
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    description: '',
    categoryId: '',
    level: 'BEGINNER',
    price: 0,
    isFree: false,
    durationHours: 10,
    language: 'English',
    thumbnail: '',
    learningOutcomes: '',
    requirements: ''
  });

  const [modules, setModules] = useState([]);
  const [assessments, setAssessments] = useState({ quizzes: [], assignments: [] });
  const [quizDraft, setQuizDraft] = useState({ title: '', description: '', questionText: '', options: ['', '', '', ''], correct: 0 });
  const [assignmentDraft, setAssignmentDraft] = useState({ title: '', description: '', dueDate: '', maxMarks: 100 });
  const [assessmentLoading, setAssessmentLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Module Modal State
  const [moduleModalOpen, setModuleModalOpen] = useState(false);
  const [moduleTitle, setModuleTitle] = useState('');
  const [moduleDesc, setModuleDesc] = useState('');
  const [moduleLoading, setModuleLoading] = useState(false);

  // Lesson Modal State (Add / Edit)
  const [lessonModalOpen, setLessonModalOpen] = useState(false);
  const [editingLessonId, setEditingLessonId] = useState(null);
  const [targetModuleId, setTargetModuleId] = useState(null);
  const [lessonForm, setLessonForm] = useState({
    title: '',
    contentType: 'VIDEO',
    videoLanguage: '',
    videoUrl: '',
    durationMinutes: 10,
    isFreePreview: false,
    textContent: ''
  });
  const [lessonError, setLessonError] = useState('');
  const [lessonLoading, setLessonLoading] = useState(false);
  const [videoLanguageFilter, setVideoLanguageFilter] = useState('all');

  // Computed preview video
  const activePreviewUrl = lessonForm.videoUrl || '';
  const activeVideoId = getYouTubeVideoId(activePreviewUrl);
  const activeEmbedUrl = getYouTubeEmbedUrl(activePreviewUrl);

  // Lesson Delete & Preview States
  const [deleteLessonId, setDeleteLessonId] = useState(null);
  const [previewLesson, setPreviewLesson] = useState(null);

  const fetchCourseData = async () => {
    if (!id) return;
    try {
      const res = await api.get(`/courses/${id}`);
      if (res.data.success) {
        const c = res.data.course;
        let outcomes = c.learningOutcomes || '';
        try {
          const parsed = JSON.parse(outcomes);
          if (Array.isArray(parsed)) outcomes = parsed.join('\n');
        } catch (e) {}

        let reqs = c.requirements || '';
        try {
          const parsed = JSON.parse(reqs);
          if (Array.isArray(parsed)) reqs = parsed.join('\n');
        } catch (e) {}

        setFormData({
          title: c.title || '',
          subtitle: c.subtitle || '',
          description: c.description || '',
          categoryId: c.categoryId || '',
          level: c.level || 'BEGINNER',
          price: parseFloat(c.price || 0),
          isFree: !!c.isFree,
          durationHours: parseFloat(c.durationHours || 10),
          language: c.language || 'English',
          thumbnail: c.thumbnail || '',
          learningOutcomes: outcomes,
          requirements: reqs
        });

        setModules(c.modules || []);
        setAssessments({ quizzes: c.quizzes || [], assignments: c.assignments || [] });
      }
    } catch (err) {
      setError('Failed to load course details.');
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    // Fetch categories
    api.get('/categories')
      .then((res) => {
        if (res.data.success) {
          setCategories(res.data.categories || []);
          if (!isEdit && res.data.categories?.length > 0) {
            setFormData((prev) => ({ ...prev, categoryId: res.data.categories[0].id }));
          }
        }
      })
      .catch((err) => console.error(err));

    // If edit mode, fetch existing course details
    if (isEdit) {
      fetchCourseData();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (isEdit) {
        const res = await api.put(`/courses/${id}`, formData);
        if (res.data.success) {
          setSuccess('Course updated successfully!');
          fetchCourseData();
        }
      } else {
        const res = await api.post('/courses', formData);
        if (res.data.success) {
          setSuccess('Course created successfully! Redirecting to curriculum editor...');
          const newId = res.data.course.id;
          setTimeout(() => navigate(`/instructor/courses/${newId}/edit`), 1000);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save course.');
    } finally {
      setLoading(false);
    }
  };

  // ==================== Module Handlers ====================
  const handleOpenAddModule = () => {
    setModuleTitle('');
    setModuleDesc('');
    setModuleModalOpen(true);
  };

  const handleCreateModule = async (e) => {
    e.preventDefault();
    if (!moduleTitle.trim()) return;

    setModuleLoading(true);
    try {
      const res = await api.post(`/courses/${id}/modules`, {
        title: moduleTitle.trim(),
        description: moduleDesc.trim() || null
      });

      if (res.data.success) {
        setSuccess('Module added successfully!');
        setModuleModalOpen(false);
        fetchCourseData();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create module.');
    } finally {
      setModuleLoading(false);
    }
  };

  // ==================== Lesson Handlers ====================
  const handleOpenAddLesson = (moduleId) => {
    setTargetModuleId(moduleId);
    setEditingLessonId(null);
    setLessonForm({ title: '', contentType: 'VIDEO', videoLanguage: '', videoUrl: '', durationMinutes: 10, isFreePreview: false, textContent: '' });
    setLessonError('');
    setLessonModalOpen(true);
  };

  const handleOpenEditLesson = (moduleId, lesson) => {
    setTargetModuleId(moduleId);
    setEditingLessonId(lesson.id);
    const parsedVideos = parseLessonVideoUrls(lesson.contentUrl);
    const existingLanguage = getLessonVideoEntries(lesson, formData.language).find(Boolean);
    const videoLanguage = existingLanguage?.code || getCourseVideoLanguageCode(formData.language) || '';
    setLessonForm({ title: lesson.title || '', contentType: lesson.contentType || 'VIDEO', videoLanguage, videoUrl: existingLanguage?.url || parsedVideos[videoLanguage] || '', durationMinutes: lesson.durationMinutes || 10, isFreePreview: Boolean(lesson.isFreePreview), textContent: lesson.textContent || '' });
    setLessonError('');
    setLessonModalOpen(true);
  };

  const handleSaveLesson = async (e) => {
    e.preventDefault();
    setLessonError('');
    if (!lessonForm.title.trim()) { setLessonError('Lesson title is required.'); return; }
    if (lessonForm.contentType === 'VIDEO') {
      if (!VIDEO_LANGUAGES.some(({ code }) => code === lessonForm.videoLanguage)) { setLessonError('Choose Tamil, English, or Hindi for this video.'); return; }
      if (!lessonForm.videoUrl.trim()) { setLessonError('A video URL is required.'); return; }
      if (!isValidYouTubeUrl(lessonForm.videoUrl)) { setLessonError('Enter a valid YouTube video URL.'); return; }
    }
    setLessonLoading(true);
    try {
      const payload = {
        title: lessonForm.title.trim(), contentType: lessonForm.contentType, videoLanguage: lessonForm.videoLanguage,
        contentUrl: lessonForm.contentType === 'VIDEO' ? lessonForm.videoUrl.trim() : null,
        durationMinutes: parseInt(lessonForm.durationMinutes) || 10, isFreePreview: lessonForm.isFreePreview, textContent: lessonForm.textContent || ''
      };
      if (editingLessonId) {
        const res = await api.put(`/courses/lessons/${editingLessonId}`, payload);
        if (res.data.success) { setSuccess('Lesson updated successfully!'); setLessonModalOpen(false); fetchCourseData(); }
      } else {
        const res = await api.post(`/courses/modules/${targetModuleId}/lessons`, payload);
        if (res.data.success) { setSuccess('Lesson added successfully!'); setLessonModalOpen(false); fetchCourseData(); }
      }
    } catch (err) {
      setLessonError(err.response?.data?.message || 'Failed to save lesson.');
    } finally { setLessonLoading(false); }
  };

  const handleDeleteLesson = async () => {
    if (!deleteLessonId) return;
    try {
      const res = await api.delete(`/courses/lessons/${deleteLessonId}`);
      if (res.data.success) {
        setSuccess('Lesson removed successfully.');
        setDeleteLessonId(null);
        fetchCourseData();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete lesson.');
      setDeleteLessonId(null);
    }
  };

  const handleCreateCourseQuiz = async (e) => {
    e.preventDefault();
    setAssessmentLoading(true);
    try {
      await api.post('/quizzes', {
        courseId: Number(id), title: quizDraft.title, description: quizDraft.description,
        questions: [{ questionText: quizDraft.questionText, options: quizDraft.options.map((optionText, index) => ({ optionText, isCorrect: index === Number(quizDraft.correct) })) }]
      });
      setQuizDraft({ title: '', description: '', questionText: '', options: ['', '', '', ''], correct: 0 });
      setSuccess('Quiz added to this course.');
      fetchCourseData();
    } catch (err) { setError(err.response?.data?.message || 'Could not create quiz.'); }
    finally { setAssessmentLoading(false); }
  };

  const handleCreateCourseAssignment = async (e) => {
    e.preventDefault();
    setAssessmentLoading(true);
    try {
      await api.post('/assignments', { ...assignmentDraft, courseId: Number(id), dueDate: assignmentDraft.dueDate || null });
      setAssignmentDraft({ title: '', description: '', dueDate: '', maxMarks: 100 });
      setSuccess('Assignment added to this course.');
      fetchCourseData();
    } catch (err) { setError(err.response?.data?.message || 'Could not create assignment.'); }
    finally { setAssessmentLoading(false); }
  };

  if (fetching) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box maxWidth="lg" sx={{ pb: 8 }}>
      <Button
        component={RouterLink}
        to="/instructor/courses"
        startIcon={<ArrowBack />}
        sx={{ mb: 2, color: '#64748b' }}
      >
        Back to Courses
      </Button>

      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
            {isEdit ? 'Edit Course Curriculum' : 'Author New Course'}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Configure course metadata, pricing, learning outcomes, and video lessons.
          </Typography>
        </Box>
        {isEdit && (
          <Button
            component={RouterLink}
            to={`/courses/${id}`}
            target="_blank"
            variant="outlined"
            startIcon={<Visibility />}
            sx={{ borderRadius: 2 }}
          >
            View Public Page
          </Button>
        )}
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      {/* Main Course Details Card */}
      <Card sx={{ p: { xs: 3, sm: 5 }, borderRadius: 4, backgroundColor: '#ffffff', mb: 4, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Typography variant="h5" sx={{ fontWeight: 800, color: '#0f172a', mb: 3 }}>
          Course Details & Metadata
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <TextField
            label="Course Title"
            name="title"
            required
            fullWidth
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Modern Full Stack Development with React & Node"
          />

          <TextField
            label="Course Subtitle"
            name="subtitle"
            fullWidth
            value={formData.subtitle}
            onChange={handleChange}
            placeholder="A compelling, one-line summary of what learners achieve"
          />

          <Grid container spacing={3}>
            <Grid item xs={12} sm={3}>
              <FormControl fullWidth required>
                <InputLabel>Category</InputLabel>
                <Select
                  name="categoryId"
                  value={formData.categoryId}
                  label="Category"
                  onChange={handleChange}
                >
                  {categories.map((cat) => (
                    <MenuItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={3}>
              <FormControl fullWidth>
                <InputLabel>Difficulty Level</InputLabel>
                <Select
                  name="level"
                  value={formData.level}
                  label="Difficulty Level"
                  onChange={handleChange}
                >
                  <MenuItem value="BEGINNER">Beginner</MenuItem>
                  <MenuItem value="INTERMEDIATE">Intermediate</MenuItem>
                  <MenuItem value="ADVANCED">Advanced</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={3}>
              <FormControl fullWidth>
                <InputLabel>Course Language</InputLabel>
                <Select
                  name="language"
                  value={formData.language}
                  label="Course Language"
                  onChange={handleChange}
                >
                  <MenuItem value="Tamil">🇮🇳 Tamil (தமிழ்)</MenuItem>
                  <MenuItem value="English">🇬🇧 English</MenuItem>
                  <MenuItem value="Hindi">🇮🇳 Hindi (हिन्दी)</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={3}>
              <TextField
                label="Duration (Hours)"
                name="durationHours"
                type="number"
                fullWidth
                value={formData.durationHours}
                onChange={handleChange}
              />
            </Grid>
          </Grid>

          {/* Pricing Row */}
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} sm={6}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.isFree}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        isFree: e.target.checked,
                        price: e.target.checked ? 0 : formData.price
                      })
                    }
                  />
                }
                label="Free Course (Zero cost enrollment)"
              />
            </Grid>
            {!formData.isFree && (
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Price (USD)"
                  name="price"
                  type="number"
                  fullWidth
                  value={formData.price}
                  onChange={handleChange}
                />
              </Grid>
            )}
          </Grid>

          <TextField
            label="Course Thumbnail URL"
            name="thumbnail"
            fullWidth
            value={formData.thumbnail}
            onChange={handleChange}
            placeholder="https://images.unsplash.com/photo-... or leave blank for default"
          />

          <TextField
            label="Full Course Description"
            name="description"
            required
            multiline
            rows={4}
            fullWidth
            value={formData.description}
            onChange={handleChange}
          />

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                label="Learning Outcomes (1 per line)"
                name="learningOutcomes"
                multiline
                rows={4}
                fullWidth
                value={formData.learningOutcomes}
                onChange={handleChange}
                placeholder="Build production-ready React apps&#10;Design secure REST APIs&#10;Manage MySQL databases with Prisma"
                helperText="Enter each learning outcome on a separate line"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Course Requirements (1 per line)"
                name="requirements"
                multiline
                rows={4}
                fullWidth
                value={formData.requirements}
                onChange={handleChange}
                placeholder="Basic understanding of programming fundamentals&#10;A computer with internet access"
                helperText="Enter each requirement on a separate line"
              />
            </Grid>
          </Grid>

          <Divider sx={{ my: 1 }} />

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
            <Button component={RouterLink} to="/instructor/courses" sx={{ color: '#64748b' }}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              startIcon={<Save />}
              sx={{ px: 4, py: 1.2, borderRadius: 2.5, fontWeight: 700 }}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : isEdit ? (
                'Save Changes'
              ) : (
                'Publish Course & Add Lessons'
              )}
            </Button>
          </Box>
        </Box>
      </Card>

      {/* Curriculum Management Section (Modules & Lessons) */}
      {isEdit && (
        <Card sx={{ p: { xs: 3, sm: 5 }, borderRadius: 4, backgroundColor: '#ffffff', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#0f172a' }}>
                Course Curriculum & YouTube Lessons
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Add modules and lessons. Each video is saved under the language you select.
              </Typography>
              <FormControl size="small" sx={{ mt: 1.5, minWidth: 210 }}>
                <InputLabel id="video-language-filter-label">View videos</InputLabel>
                <Select labelId="video-language-filter-label" value={videoLanguageFilter} label="View videos" onChange={(event) => setVideoLanguageFilter(event.target.value)}>
                  <MenuItem value="all">All Languages</MenuItem>
                  {VIDEO_LANGUAGES.map(({ code, name }) => <MenuItem key={code} value={code}>{name}</MenuItem>)}
                </Select>
              </FormControl>
            </Box>

            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleOpenAddModule}
              sx={{ borderRadius: 2.5, fontWeight: 700 }}
            >
              Add Module
            </Button>
          </Box>

          {modules.length === 0 ? (
            <Box sx={{ p: 4, textAlign: 'center', border: '2px dashed #cbd5e1', borderRadius: 3, backgroundColor: '#f8fafc' }}>
              <VideoLibrary sx={{ fontSize: 48, color: '#94a3b8', mb: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#334155', mb: 0.5 }}>
                No modules yet
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Click "Add Module" to begin creating modules and attaching YouTube video lessons.
              </Typography>
              <Button variant="contained" startIcon={<Add />} onClick={handleOpenAddModule}>
                Add Module
              </Button>
            </Box>
          ) : (
            <Stack spacing={2.5}>
              {modules.map((mod, modIdx) => (
                <Accordion
                  key={mod.id}
                  defaultExpanded
                  sx={{
                    borderRadius: '12px !important',
                    border: '1px solid #e2e8f0',
                    '&:before': { display: 'none' },
                    overflow: 'hidden'
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMore />} sx={{ backgroundColor: '#f8fafc', py: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', pr: 2 }}>
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0f172a' }}>
                          Module {modIdx + 1}: {mod.title}
                        </Typography>
                        {mod.description && (
                          <Typography variant="caption" sx={{ color: '#64748b' }}>
                            {mod.description}
                          </Typography>
                        )}
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Chip
                          label={`${mod.lessons?.length || 0} lessons`}
                          size="small"
                          sx={{ backgroundColor: '#e2e8f0', fontWeight: 600 }}
                        />
                        <Button
                          size="small"
                          variant="outlined"
                          startIcon={<Add />}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenAddLesson(mod.id);
                          }}
                          sx={{ borderRadius: 2 }}
                        >
                          Add Lesson
                        </Button>
                      </Box>
                    </Box>
                  </AccordionSummary>

                  <AccordionDetails sx={{ p: 0 }}>
                    {mod.lessons && mod.lessons.length > 0 ? (
                      <List disablePadding>
                        {mod.lessons.filter((lesson) => {
                          if (lesson.contentType !== 'VIDEO') return true;
                          const entries = getLessonVideoEntries(lesson, formData.language);
                          return entries.length > 0 && (videoLanguageFilter === 'all' || entries.some(({ code }) => code === videoLanguageFilter));
                        }).map((lsn) => {
                          const videoEntries = getLessonVideoEntries(lsn, formData.language);
                          const visibleVideoEntries = videoLanguageFilter === 'all' ? videoEntries : videoEntries.filter(({ code }) => code === videoLanguageFilter);
                          const isYouTube = visibleVideoEntries.some(({ url }) => isValidYouTubeUrl(url));
                          const videoId = visibleVideoEntries.length && isValidYouTubeUrl(visibleVideoEntries[0].url) ? getYouTubeVideoId(visibleVideoEntries[0].url) : null;

                          return (
                            <ListItem
                              key={lsn.id}
                              divider
                              sx={{
                                py: 1.5,
                                px: 3,
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                '&:hover': { backgroundColor: '#f8fafc' }
                              }}
                            >
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                {lsn.contentType === 'VIDEO' ? (
                                  <YouTube sx={{ color: '#ef4444', fontSize: 24 }} />
                                ) : lsn.contentType === 'PDF' ? (
                                  <PictureAsPdf sx={{ color: '#ef4444', fontSize: 22 }} />
                                ) : (
                                  <Description sx={{ color: '#0ea5e9', fontSize: 22 }} />
                                )}

                                <Box>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Typography variant="body1" sx={{ fontWeight: 600, color: '#1e293b' }}>
                                      {lsn.title}
                                    </Typography>
                                    {lsn.isFreePreview && (
                                      <Chip
                                        label="Free Preview"
                                        size="small"
                                        color="success"
                                        sx={{ height: 20, fontSize: '0.7rem', fontWeight: 700 }}
                                      />
                                    )}
                                    <Chip
                                      label={lsn.contentType}
                                      size="small"
                                      variant="outlined"
                                      sx={{ height: 20, fontSize: '0.68rem', fontWeight: 600 }}
                                    />
                                    {visibleVideoEntries.map(({ code, name, flag }) => <Chip key={code} label={`${flag} ${name}`} size="small" color="primary" variant="outlined" sx={{ height: 20, fontSize: '0.68rem' }} />)}
                                  </Box>

                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 0.3 }}>
                                    <Typography variant="caption" sx={{ color: '#64748b' }}>
                                      Duration: {lsn.durationMinutes} min
                                    </Typography>
                                    {isYouTube && (
                                      <Typography variant="caption" sx={{ color: '#2563eb', fontWeight: 600 }}>
                                        YouTube Video ID: {videoId}
                                      </Typography>
                                    )}
                                  </Box>
                                </Box>
                              </Box>

                              {/* Lesson Action Buttons */}
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Tooltip title="Preview Lesson">
                                  <IconButton
                                    size="small"
                                    color="primary"
                                    onClick={() => setPreviewLesson(lsn)}
                                  >
                                    <Visibility fontSize="small" />
                                  </IconButton>
                                </Tooltip>

                                <Tooltip title="Edit Lesson">
                                  <IconButton
                                    size="small"
                                    color="info"
                                    onClick={() => handleOpenEditLesson(mod.id, lsn)}
                                  >
                                    <Edit fontSize="small" />
                                  </IconButton>
                                </Tooltip>

                                <Tooltip title="Delete Lesson">
                                  <IconButton
                                    size="small"
                                    color="error"
                                    onClick={() => setDeleteLessonId(lsn.id)}
                                  >
                                    <DeleteOutline fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              </Box>
                            </ListItem>
                          );
                        })}
                      </List>
                    ) : (
                      <Box sx={{ p: 3, textAlign: 'center' }}>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                          No lessons inside this module yet.
                        </Typography>
                        <Button
                          size="small"
                          variant="outlined"
                          startIcon={<Add />}
                          onClick={() => handleOpenAddLesson(mod.id)}
                        >
                          Add First Lesson
                        </Button>
                      </Box>
                    )}
                  </AccordionDetails>
                </Accordion>
              ))}
            </Stack>
          )}
        </Card>
      )}

      {isEdit && (
        <Card sx={{ p: { xs: 3, sm: 5 }, mt: 4, borderRadius: 4, backgroundColor: '#fff' }}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>Course Quizzes & Assignments</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>Create learning assessments for {formData.title || 'this course'}. The most recently added quiz is the final quiz students must pass with at least 70%.</Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined" sx={{ p: 2.5, height: '100%' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Add a quiz</Typography>
                <Box component="form" onSubmit={handleCreateCourseQuiz} sx={{ display: 'grid', gap: 1.5 }}>
                  <TextField label="Quiz title" required value={quizDraft.title} onChange={(e) => setQuizDraft({ ...quizDraft, title: e.target.value })} />
                  <TextField label="Description" value={quizDraft.description} onChange={(e) => setQuizDraft({ ...quizDraft, description: e.target.value })} />
                  <TextField label="First question" required value={quizDraft.questionText} onChange={(e) => setQuizDraft({ ...quizDraft, questionText: e.target.value })} />
                  {quizDraft.options.map((option, index) => <TextField key={index} label={`Option ${index + 1}${Number(quizDraft.correct) === index ? ' (correct)' : ''}`} required value={option} onChange={(e) => setQuizDraft({ ...quizDraft, options: quizDraft.options.map((value, i) => i === index ? e.target.value : value) })} />)}
                  <FormControl fullWidth><InputLabel>Correct answer</InputLabel><Select label="Correct answer" value={quizDraft.correct} onChange={(e) => setQuizDraft({ ...quizDraft, correct: e.target.value })}>{quizDraft.options.map((_, index) => <MenuItem key={index} value={index}>Option {index + 1}</MenuItem>)}</Select></FormControl>
                  <Button type="submit" variant="contained" disabled={assessmentLoading}>Add Quiz</Button>
                </Box>
                <Divider sx={{ my: 2 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Quizzes ({assessments.quizzes.length})</Typography>
                {assessments.quizzes.map((quiz) => <Typography key={quiz.id} variant="body2" sx={{ py: .5 }}>{quiz.title}</Typography>)}
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card variant="outlined" sx={{ p: 2.5, height: '100%' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Add an assignment</Typography>
                <Box component="form" onSubmit={handleCreateCourseAssignment} sx={{ display: 'grid', gap: 1.5 }}>
                  <TextField label="Assignment title" required value={assignmentDraft.title} onChange={(e) => setAssignmentDraft({ ...assignmentDraft, title: e.target.value })} />
                  <TextField label="Instructions" required multiline minRows={3} value={assignmentDraft.description} onChange={(e) => setAssignmentDraft({ ...assignmentDraft, description: e.target.value })} />
                  <TextField label="Due date" type="datetime-local" InputLabelProps={{ shrink: true }} value={assignmentDraft.dueDate} onChange={(e) => setAssignmentDraft({ ...assignmentDraft, dueDate: e.target.value })} />
                  <TextField label="Maximum marks" type="number" inputProps={{ min: 1 }} value={assignmentDraft.maxMarks} onChange={(e) => setAssignmentDraft({ ...assignmentDraft, maxMarks: e.target.value })} />
                  <Button type="submit" variant="contained" disabled={assessmentLoading}>Add Assignment</Button>
                </Box>
                <Divider sx={{ my: 2 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Assignments ({assessments.assignments.length})</Typography>
                {assessments.assignments.map((assignment) => <Typography key={assignment.id} variant="body2" sx={{ py: .5 }}>{assignment.title}</Typography>)}
              </Card>
            </Grid>
          </Grid>
        </Card>
      )}

      {/* Add Module Modal */}
      <Dialog
        open={moduleModalOpen}
        onClose={() => setModuleModalOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3.5, p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>Add New Module</DialogTitle>
        <Box component="form" onSubmit={handleCreateModule}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              label="Module Title"
              required
              fullWidth
              value={moduleTitle}
              onChange={(e) => setModuleTitle(e.target.value)}
              placeholder="e.g. Module 2: Component Architecture & State"
            />
            <TextField
              label="Module Description (Optional)"
              multiline
              rows={3}
              fullWidth
              value={moduleDesc}
              onChange={(e) => setModuleDesc(e.target.value)}
              placeholder="Summary of topics covered in this module"
            />
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setModuleModalOpen(false)} sx={{ color: '#64748b' }}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={moduleLoading}
              sx={{ px: 3, borderRadius: 2, fontWeight: 700 }}
            >
              {moduleLoading ? 'Saving...' : 'Create Module'}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      {/* Add / Edit Lesson Modal */}
      <Dialog
        open={lessonModalOpen}
        onClose={() => setLessonModalOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3.5, p: 1 } }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            {editingLessonId ? 'Edit Lesson' : 'Add New Course Lesson'}
          </Typography>
          <IconButton onClick={() => setLessonModalOpen(false)}>
            <Close />
          </IconButton>
        </DialogTitle>

        <Box component="form" onSubmit={handleSaveLesson}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            {lessonError && (
              <Alert severity="error" sx={{ mb: 1 }}>
                {lessonError}
              </Alert>
            )}

            <TextField
              label="Lesson Title"
              required
              fullWidth
              value={lessonForm.title}
              onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })}
              placeholder="e.g. Understanding React Hooks & Lifecycle"
            />

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>Content Type</InputLabel>
                  <Select
                    value={lessonForm.contentType}
                    label="Content Type"
                    onChange={(e) => setLessonForm({ ...lessonForm, contentType: e.target.value })}
                  >
                    <MenuItem value="VIDEO">Video Lesson (YouTube)</MenuItem>
                    <MenuItem value="TEXT">Text & Article Notes</MenuItem>
                    <MenuItem value="PDF">PDF Resource Document</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  label="Duration (Minutes)"
                  type="number"
                  fullWidth
                  value={lessonForm.durationMinutes}
                  onChange={(e) => setLessonForm({ ...lessonForm, durationMinutes: e.target.value })}
                  inputProps={{ min: 1, max: 600 }}
                />
              </Grid>
            </Grid>

            {/* Video URL and required language (only for video lessons) */}
            {lessonForm.contentType === 'VIDEO' && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <FormControl fullWidth required>
                  <InputLabel id="upload-video-language-label">Video Language</InputLabel>
                  <Select labelId="upload-video-language-label" value={lessonForm.videoLanguage} label="Video Language" onChange={(event) => setLessonForm({ ...lessonForm, videoLanguage: event.target.value })}>
                    {VIDEO_LANGUAGES.map(({ code, name, nativeName, flag }) => <MenuItem key={code} value={code}>{flag} {name}{nativeName !== name ? ` (${nativeName})` : ''}</MenuItem>)}
                  </Select>
                </FormControl>
                <TextField
                  label={`${VIDEO_LANGUAGES.find(({ code }) => code === lessonForm.videoLanguage)?.name || 'Video'} YouTube URL`}
                  required fullWidth value={lessonForm.videoUrl}
                  onChange={(event) => setLessonForm({ ...lessonForm, videoUrl: event.target.value })}
                  placeholder="https://www.youtube.com/watch?v=..."
                  helperText="This video will be saved only under the selected language."
                  error={Boolean(lessonForm.videoUrl && !isValidYouTubeUrl(lessonForm.videoUrl))}
                />

                {/* Real-time YouTube URL Feedback & Live Preview */}
                {activePreviewUrl && (
                  <Box sx={{ mt: 0.5 }}>
                    {activeVideoId ? (
                      <Box>
                        <Alert severity="success" icon={<CheckCircle fontSize="inherit" />} sx={{ mb: 1.5 }}>
                          Valid YouTube Video Detected! Video ID: <strong>{activeVideoId}</strong>
                        </Alert>

                        <Typography variant="caption" sx={{ fontWeight: 700, color: '#475569', display: 'block', mb: 0.5 }}>
                          Live Video Embed Preview:
                        </Typography>
                        <Box
                          sx={{
                            position: 'relative',
                            width: '100%',
                            pt: '56.25%', // 16:9 Aspect Ratio
                            borderRadius: 2,
                            overflow: 'hidden',
                            backgroundColor: '#000000',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                          }}
                        >
                          <Box
                            component="iframe"
                            src={activeEmbedUrl}
                            title="YouTube Preview"
                            sx={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              width: '100%',
                              height: '100%',
                              border: 0
                            }}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                          />
                        </Box>
                      </Box>
                    ) : (
                      <Alert severity="warning">
                        Please enter a valid YouTube URL (e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ or https://youtu.be/dQw4w9WgXcQ)
                      </Alert>
                    )}
                  </Box>
                )}
              </Box>
            )}

            {/* Free Preview Option */}
            <FormControlLabel
              control={
                <Switch
                  checked={lessonForm.isFreePreview}
                  onChange={(e) => setLessonForm({ ...lessonForm, isFreePreview: e.target.checked })}
                  color="primary"
                />
              }
              label={
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Enable Free Preview
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Allows prospective students to watch this video lesson on the course details page without enrolling.
                  </Typography>
                </Box>
              }
            />

            {/* Lesson Notes & Text Content */}
            <TextField
              label="Lesson Notes & Text Content (Optional)"
              multiline
              rows={3}
              fullWidth
              value={lessonForm.textContent}
              onChange={(e) => setLessonForm({ ...lessonForm, textContent: e.target.value })}
              placeholder="Add key takeaways, code snippets, or reference links for this lesson."
            />
          </DialogContent>

          <DialogActions sx={{ p: 2.5 }}>
            <Button onClick={() => setLessonModalOpen(false)} sx={{ color: '#64748b' }}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={lessonLoading}
              sx={{ px: 3, borderRadius: 2, fontWeight: 700 }}
            >
              {lessonLoading ? (
                <CircularProgress size={22} color="inherit" />
              ) : editingLessonId ? (
                'Save Lesson Changes'
              ) : (
                'Add Lesson'
              )}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      {/* Delete Lesson Confirmation */}
      <ConfirmDialog
        open={Boolean(deleteLessonId)}
        title="Delete Lesson?"
        message="Are you sure you want to remove this lesson from the curriculum? This action cannot be undone."
        confirmText="Delete Lesson"
        confirmColor="error"
        onConfirm={handleDeleteLesson}
        onCancel={() => setDeleteLessonId(null)}
      />

      {/* Preview Lesson Modal */}
      <Dialog
        open={Boolean(previewLesson)}
        onClose={() => setPreviewLesson(null)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3.5, p: 1 } }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {previewLesson?.title}
          </Typography>
          <IconButton onClick={() => setPreviewLesson(null)}>
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 2 }}>
          {previewLesson?.contentType === 'VIDEO' ? (
            <Stack spacing={2}>
              {getLessonVideoEntries(previewLesson, formData.language).filter(({ code }) => videoLanguageFilter === 'all' || code === videoLanguageFilter).map(({ code, name, flag, url }) => {
                const youtubeEmbedUrl = getYouTubeEmbedUrl(url);
                return (
                  <Box key={code}>
                    <Chip label={`${flag} ${name}`} size="small" color="primary" sx={{ mb: 1 }} />
                    {youtubeEmbedUrl ? (
                      <Box sx={{ position: 'relative', width: '100%', pt: '56.25%', borderRadius: 2, overflow: 'hidden', backgroundColor: '#000000' }}>
                        <Box component="iframe" src={`${youtubeEmbedUrl}?rel=0`} title={`${previewLesson.title} - ${name}`} sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
                      </Box>
                    ) : <Box component="video" controls src={url} sx={{ width: '100%', maxHeight: 450, borderRadius: 2, backgroundColor: '#000000' }} />}
                  </Box>
                );
              })}
            </Stack>
          ) : previewLesson?.contentType === 'PDF' ? (
            <Box sx={{ p: 4, textAlign: 'center', backgroundColor: '#eff6ff', borderRadius: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                PDF Resource: {previewLesson.title}
              </Typography>
              <Button
                variant="contained"
                href={previewLesson.contentUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open PDF Document
              </Button>
            </Box>
          ) : (
            <Box sx={{ p: 2, backgroundColor: '#f8fafc', borderRadius: 2 }}>
              <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
                {previewLesson?.textContent || 'No preview content available.'}
              </Typography>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default CourseEditorPage;
