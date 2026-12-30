import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Avatar,
  Rating,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Alert,
  CircularProgress,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton
} from '@mui/material';
import {
  ExpandMore,
  PlayCircleOutline,
  Description,
  CheckCircle,
  Schedule,
  Group,
  Star,
  Language,
  BarChart,
  School,
  Lock,
  Close,
  Edit,
  Add
} from '@mui/icons-material';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import MockCheckoutModal from '../../components/payment/MockCheckoutModal';
import { getYouTubeEmbedUrl } from '../../utils/youtube';
import { resolveLessonVideo, getAvailableLessonLanguages } from '../../utils/multilingualVideoMap';
import { getCourseImage, handleCourseImageError } from '../../utils/courseImage';

const CourseDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, isStudent, isAdmin, isInstructor } = useAuth();
  const { selectedLanguage, setSelectedLanguage, currentLangObj, supportedLanguages } = useLanguage();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [previewLesson, setPreviewLesson] = useState(null);
  const [enrollError, setEnrollError] = useState('');
  const [enrollSuccess, setEnrollSuccess] = useState('');

  const fetchCourse = async () => {
    try {
      setLoading(true);
      setError('');
      setEnrollError('');
      const res = await api.get(`/courses/${id}`);
      if (res.data.success) {
        setCourse({
          ...res.data.course,
          isEnrolled: Boolean(res.data.isEnrolled)
        });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Course not found.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const handleEnrollClick = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setEnrollError('');

    if (course.isEnrolled) {
      navigate(`/student/learn/${course.id}`);
      return;
    }

    if (course.isFree || parseFloat(course.price) === 0) {
      // Direct free enrollment
      try {
        const res = await api.post('/enrollments', { courseId: course.id });
        if (res.data.success) {
          setEnrollSuccess('Enrolled successfully! Redirecting to learning player...');
          setTimeout(() => {
            navigate(`/student/learn/${course.id}`);
          }, 1000);
        }
      } catch (err) {
        const msg = err.response?.data?.message || 'Failed to enroll';
        if (msg.toLowerCase().includes('already enrolled')) {
          setCourse((prev) => ({ ...prev, isEnrolled: true }));
          navigate(`/student/learn/${course.id}`);
        } else {
          setEnrollError(msg);
        }
      }
    } else {
      // Open checkout modal
      setCheckoutOpen(true);
    }
  };

  const handleCheckoutSuccess = (data) => {
    setEnrollSuccess('Payment received! Enrolled successfully.');
    setTimeout(() => {
      navigate(`/student/learn/${course.id}`);
    }, 1000);
  };

  if (loading) {
    return (
      <Box sx={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !course) {
    return (
      <Container maxWidth="md" sx={{ py: 10, textAlign: 'center' }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error || 'Course not found.'}
        </Alert>
        <Button component={RouterLink} to="/courses" variant="contained">
          Back to Courses
        </Button>
      </Container>
    );
  }

  // Parse learning outcomes & requirements safely
  let outcomes = [];
  try {
    outcomes = JSON.parse(course.learningOutcomes || '[]');
  } catch (e) {
    outcomes = (course.learningOutcomes || '').split('\n').filter(Boolean);
  }

  let requirements = [];
  try {
    requirements = JSON.parse(course.requirements || '[]');
  } catch (e) {
    requirements = (course.requirements || '').split('\n').filter(Boolean);
  }

  return (
    <Box sx={{ backgroundColor: 'transparent', pb: 10 }}>
      {/* Top Hero Section */}
      <Box
        sx={{
          background: 'radial-gradient(ellipse at 85% 15%, rgba(37, 99, 235, 0.12) 0%, rgba(239, 246, 255, 0.85) 45%, #ffffff 100%)',
          borderBottom: '1px solid rgba(37, 99, 235, 0.12)',
          color: '#0f172a',
          py: { xs: 5, md: 8 }
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={5} alignItems="center">
            <Grid item xs={12} md={8}>
              <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                <Chip
                  label={course.category?.name}
                  sx={{ backgroundColor: 'rgba(37, 99, 235, 0.12)', color: '#2563eb', fontWeight: 750, border: '1px solid rgba(37, 99, 235, 0.25)' }}
                />
                <Chip
                  label={course.level}
                  sx={{ backgroundColor: '#ffffff', color: '#0f172a', fontWeight: 650, border: '1px solid #e2e8f0' }}
                />
                <Chip
                  label={`Language: ${course.language || 'English'}`}
                  sx={{ backgroundColor: 'rgba(16, 185, 129, 0.12)', color: '#059669', fontWeight: 750, border: '1px solid rgba(16, 185, 129, 0.25)' }}
                />
                <Chip
                  label="🌐 Study in: தமிழ் | English | മലയാളം | हिन्दी | తెలుగు"
                  sx={{ backgroundColor: 'rgba(37, 99, 235, 0.08)', color: '#1d4ed8', fontWeight: 650, border: '1px solid rgba(37, 99, 235, 0.2)' }}
                />
              </Box>

              <Typography variant="h3" sx={{ fontWeight: 850, mb: 2, lineHeight: 1.2, color: '#0f172a', letterSpacing: '-0.5px' }}>
                {course.title}
              </Typography>

              <Typography variant="h6" sx={{ color: '#475569', fontWeight: 400, mb: 3, lineHeight: 1.6 }}>
                {course.subtitle || course.description?.slice(0, 160)}
              </Typography>

              {/* Meta row */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Rating value={course.averageRating} precision={0.5} readOnly size="small" />
                  <Typography variant="body2" sx={{ fontWeight: 750, color: '#f59e0b', ml: 0.5 }}>
                    {course.averageRating}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#64748b' }}>
                    ({course.reviewCount} ratings)
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#475569', fontSize: '0.88rem', fontWeight: 500 }}>
                  <Group sx={{ fontSize: 18, color: '#2563eb' }} />
                  {course.enrolledCount} students enrolled
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#475569', fontSize: '0.88rem', fontWeight: 500 }}>
                  <Language sx={{ fontSize: 18, color: '#2563eb' }} />
                  {course.language || 'English'}
                </Box>
              </Box>

              {/* Instructor snippet */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 1.5, backgroundColor: '#ffffff', borderRadius: 3, width: 'fit-content', border: '1px solid rgba(226, 232, 240, 0.9)', boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)' }}>
                <Avatar src={course.instructor?.avatar} alt={course.instructor?.name} sx={{ width: 44, height: 44, border: '2px solid #2563eb' }} />
                <Box>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>
                    Instructor
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 750, color: '#0f172a' }}>
                    {course.instructor?.name}
                  </Typography>
                </Box>
              </Box>
            </Grid>

            {/* Right Card / Enrollment Box on Desktop */}
            <Grid item xs={12} md={4}>
              <Card
                className="card-3d"
                sx={{
                  borderRadius: 4,
                  overflow: 'hidden',
                  backgroundColor: '#ffffff',
                  border: '1px solid rgba(37, 99, 235, 0.2)',
                  boxShadow: '0 20px 45px -10px rgba(37, 99, 235, 0.18), 0 10px 20px -5px rgba(15, 23, 42, 0.05)'
                }}
              >
                <Box sx={{ position: 'relative' }}>
                  <Box
                    component="img"
                    src={getCourseImage(course)}
                    alt={course.title}
                    onError={(e) => handleCourseImageError(e, course.title, course.category)}
                    sx={{ width: '100%', height: 210, objectFit: 'cover' }}
                  />
                  {course.modules?.[0]?.lessons?.[0]?.isFreePreview && (
                    <Button
                      variant="contained"
                      startIcon={<PlayCircleOutline />}
                      onClick={() => setPreviewLesson(course.modules[0].lessons[0])}
                      sx={{
                        position: 'absolute',
                        bottom: 12,
                        right: 12,
                        backgroundColor: 'rgba(15, 23, 42, 0.8)',
                        backdropFilter: 'blur(4px)',
                        '&:hover': { backgroundColor: '#0f172a' }
                      }}
                    >
                      Preview
                    </Button>
                  )}
                </Box>

                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a', mb: 2 }}>
                    {course.isFree || parseFloat(course.price) === 0 ? (
                      <span style={{ color: '#059669' }}>FREE</span>
                    ) : (
                      `$${parseFloat(course.price).toFixed(2)}`
                    )}
                  </Typography>

                  {enrollSuccess && (
                    <Alert severity="success" sx={{ mb: 2 }}>
                      {enrollSuccess}
                    </Alert>
                  )}

                  {enrollError && (
                    <Alert severity="warning" sx={{ mb: 2 }}>
                      {enrollError}
                    </Alert>
                  )}

                  {course.isEnrolled ? (
                    <Button
                      component={RouterLink}
                      to={`/student/learn/${course.id}`}
                      variant="contained"
                      color="success"
                      fullWidth
                      size="large"
                      sx={{ py: 1.5, fontWeight: 700, borderRadius: 2.5, mb: 1.5 }}
                    >
                      Continue Learning (Go to Player)
                    </Button>
                  ) : (
                    <Button
                      onClick={handleEnrollClick}
                      variant="contained"
                      fullWidth
                      size="large"
                      sx={{ py: 1.5, fontWeight: 700, borderRadius: 2.5, mb: 1.5 }}
                    >
                      {course.isFree ? 'Enroll for Free' : 'Enroll Now'}
                    </Button>
                  )}

                  {(isAdmin || isInstructor || user?.id === course.instructorId) && (
                    <Button
                      component={RouterLink}
                      to={`/instructor/courses/${course.id}/edit`}
                      variant="outlined"
                      fullWidth
                      size="medium"
                      startIcon={<Edit />}
                      sx={{ py: 1.2, fontWeight: 700, borderRadius: 2.5, mb: 1.5, borderColor: '#cbd5e1' }}
                    >
                      Edit Course in Studio
                    </Button>
                  )}

                  <Typography variant="caption" sx={{ color: '#64748b', display: 'block', textAlign: 'center', mb: 2 }}>
                    Full lifetime access • Certificate upon completion
                  </Typography>

                  <Divider sx={{ my: 2 }} />

                  {/* Feature highlights */}
                  <Stack spacing={1.2}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '0.88rem', color: '#475569' }}>
                      <Schedule sx={{ fontSize: 18, color: '#2563eb' }} />
                      {course.durationHours} hours on-demand learning
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '0.88rem', color: '#475569' }}>
                      <Description sx={{ fontSize: 18, color: '#2563eb' }} />
                      {course.lessonCount} video & text lessons
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '0.88rem', color: '#475569' }}>
                      <School sx={{ fontSize: 18, color: '#2563eb' }} />
                      Official Certificate of Completion
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Main Details Body */}
      <Container maxWidth="xl" sx={{ mt: 5 }}>
        <Grid container spacing={5}>
          <Grid item xs={12} md={8}>
            {/* Learning Outcomes */}
            {outcomes.length > 0 && (
              <Card
                sx={{
                  p: 3.5,
                  mb: 4,
                  borderRadius: 4,
                  backgroundColor: '#ffffff',
                  border: '1px solid rgba(37, 99, 235, 0.15)',
                  boxShadow: '0 8px 24px rgba(37, 99, 235, 0.05)'
                }}
              >
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 2.5, color: '#0f172a' }}>
                  What You'll Learn
                </Typography>
                <Grid container spacing={2}>
                  {outcomes.map((item, idx) => (
                    <Grid item xs={12} sm={6} key={idx}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                        <CheckCircle sx={{ color: '#2563eb', fontSize: 20, mt: 0.3 }} />
                        <Typography variant="body2" sx={{ color: '#334155', lineHeight: 1.6, fontWeight: 500 }}>
                          {item}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Card>
            )}

            {/* Course Curriculum */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: '#0f172a' }}>
                Course Curriculum
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontWeight: 500 }}>
                {course.modules?.length || 0} modules • {course.lessonCount || 0} lessons • {course.durationHours || 0} total hours
              </Typography>

              {course.modules?.map((mod, modIdx) => (
                <Accordion
                  key={mod.id}
                  defaultExpanded={modIdx === 0}
                  sx={{
                    mb: 2,
                    borderRadius: '16px !important',
                    border: '1px solid rgba(226, 232, 240, 0.9)',
                    boxShadow: '0 4px 14px rgba(15, 23, 42, 0.03)',
                    '&:before': { display: 'none' },
                    overflow: 'hidden',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: 'rgba(37, 99, 235, 0.3)'
                    }
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMore sx={{ color: '#2563eb' }} />} sx={{ backgroundColor: 'rgba(239, 246, 255, 0.4)', py: 1.2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', pr: 2 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0f172a' }}>
                        {mod.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#64748b', alignSelf: 'center' }}>
                        {mod.lessons?.length || 0} lessons
                      </Typography>
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails sx={{ p: 0 }}>
                    <List disablePadding>
                      {mod.lessons?.map((lsn) => (
                        <ListItem
                          key={lsn.id}
                          divider
                          sx={{
                            py: 1.5,
                            px: 3,
                            display: 'flex',
                            justifyContent: 'space-between',
                            '&:hover': { backgroundColor: '#f8fafc' }
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            {lsn.contentType === 'VIDEO' ? (
                              <PlayCircleOutline sx={{ color: '#2563eb', fontSize: 20 }} />
                            ) : (
                              <Description sx={{ color: '#0ea5e9', fontSize: 20 }} />
                            )}
                            <Typography variant="body2" sx={{ fontWeight: 500, color: '#334155' }}>
                              {lsn.title}
                            </Typography>
                          </Box>

                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            {lsn.isFreePreview ? (
                              <Button
                                size="small"
                                variant="text"
                                onClick={() => setPreviewLesson(lsn)}
                                sx={{ fontSize: '0.75rem', color: '#2563eb', fontWeight: 600 }}
                              >
                                Free Preview
                              </Button>
                            ) : (
                              !course.isEnrolled && <Lock sx={{ fontSize: 16, color: '#94a3b8' }} />
                            )}
                            <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                              {lsn.durationMinutes} min
                            </Typography>
                          </Box>
                        </ListItem>
                      ))}
                    </List>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>

            {/* Requirements */}
            {requirements.length > 0 && (
              <Card sx={{ p: 3.5, mb: 4, borderRadius: 3.5, backgroundColor: '#ffffff' }}>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, color: '#0f172a' }}>
                  Requirements
                </Typography>
                <List disablePadding>
                  {requirements.map((req, idx) => (
                    <ListItem key={idx} disablePadding sx={{ mb: 1 }}>
                      <ListItemIcon sx={{ minWidth: 28 }}>
                        <CheckCircle sx={{ fontSize: 16, color: '#64748b' }} />
                      </ListItemIcon>
                      <ListItemText primary={req} primaryTypographyProps={{ variant: 'body2', color: '#475569' }} />
                    </ListItem>
                  ))}
                </List>
              </Card>
            )}

            {/* Description */}
            <Card sx={{ p: 3.5, mb: 4, borderRadius: 3.5, backgroundColor: '#ffffff' }}>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, color: '#0f172a' }}>
                Description
              </Typography>
              <Typography variant="body1" sx={{ color: '#334155', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                {course.description}
              </Typography>
            </Card>

            {/* Instructor Bio */}
            <Card sx={{ p: 3.5, mb: 4, borderRadius: 3.5, backgroundColor: '#ffffff' }}>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 2.5, color: '#0f172a' }}>
                About the Instructor
              </Typography>
              <Box sx={{ display: 'flex', gap: 2.5, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <Avatar src={course.instructor?.avatar} alt={course.instructor?.name} sx={{ width: 80, height: 80 }} />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a' }}>
                    {course.instructor?.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#2563eb', fontWeight: 600, mb: 1 }}>
                    {course.instructor?.headline || 'Tech Specialist'}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b', lineHeight: 1.7 }}>
                    {course.instructor?.bio || 'Experienced educator passionate about practical student learning.'}
                  </Typography>
                </Box>
              </Box>
            </Card>

            {/* Student Reviews */}
            <Card sx={{ p: 3.5, borderRadius: 3.5, backgroundColor: '#ffffff' }}>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 2.5, color: '#0f172a' }}>
                Student Reviews & Feedback
              </Typography>
              {course.reviews?.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  No reviews yet for this course. Be the first to review after enrolling!
                </Typography>
              ) : (
                <Stack spacing={2.5}>
                  {course.reviews?.map((rev) => (
                    <Box key={rev.id} sx={{ pb: 2, borderBottom: '1px solid #f1f5f9' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                        <Avatar src={rev.user?.avatar} sx={{ width: 36, height: 36 }} />
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                            {rev.user?.name}
                          </Typography>
                          <Rating value={rev.rating} readOnly size="small" />
                        </Box>
                      </Box>
                      <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.6 }}>
                        {rev.comment}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              )}
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Free Preview Video Modal */}
      <Dialog
        open={Boolean(previewLesson)}
        onClose={() => setPreviewLesson(null)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3, p: 1 } }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {previewLesson?.title}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Video Language: {currentLangObj.flag} {currentLangObj.nativeName} ({currentLangObj.name})
            </Typography>
          </Box>
          <IconButton onClick={() => setPreviewLesson(null)}>
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: { xs: 1.5, sm: 2.5 } }}>
          {previewLesson?.contentType === 'VIDEO' ? (
            (() => {
              const availableLanguages = getAvailableLessonLanguages(previewLesson, course);
              const hasSelected = availableLanguages.some((l) => l.code === selectedLanguage);
              const effectiveLang = hasSelected ? selectedLanguage : (availableLanguages[0]?.code || 'en');
              const effectiveLangObj = supportedLanguages.find((l) => l.code === effectiveLang) || supportedLanguages[0];

              const activeVideoUrl = resolveLessonVideo(previewLesson, course, effectiveLang);
              const youtubeEmbedUrl = getYouTubeEmbedUrl(activeVideoUrl);

              return (
                <Box>
                  {/* Language Selection Chips for Preview - Only shown if more than 1 language is available */}
                  {availableLanguages.length > 1 && (
                    <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
                      {availableLanguages.map((lang) => {
                        const isSelected = effectiveLang === lang.code;
                        return (
                          <Chip
                            key={lang.code}
                            label={`${lang.flag} ${lang.nativeName}`}
                            size="small"
                            onClick={() => setSelectedLanguage(lang.code)}
                            sx={{
                              fontWeight: isSelected ? 800 : 500,
                              backgroundColor: isSelected ? '#2563eb' : '#f1f5f9',
                              color: isSelected ? '#ffffff' : '#334155',
                              cursor: 'pointer',
                              '&:hover': {
                                backgroundColor: isSelected ? '#1d4ed8' : '#e2e8f0'
                              }
                            }}
                          />
                        );
                      })}
                    </Stack>
                  )}

                  {youtubeEmbedUrl ? (
                    <Box
                      sx={{
                        position: 'relative',
                        width: '100%',
                        pt: '56.25%', // 16:9 Aspect Ratio
                        borderRadius: 2,
                        overflow: 'hidden',
                        backgroundColor: '#000000',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.3)'
                      }}
                    >
                      <Box
                        component="iframe"
                        key={`${activeVideoUrl}-${effectiveLang}`}
                        src={`${youtubeEmbedUrl}?autoplay=1&rel=0`}
                        title={`${previewLesson.title} - ${effectiveLangObj.name}`}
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
                  ) : (
                    <Box
                      component="video"
                      controls
                      autoPlay
                      key={`${activeVideoUrl}-${effectiveLang}`}
                      src={activeVideoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4'}
                      sx={{ width: '100%', maxHeight: 450, borderRadius: 2, backgroundColor: '#000000' }}
                    />
                  )}
                </Box>
              );
            })()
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
              <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>{previewLesson?.textContent || 'No preview content available.'}</Typography>
            </Box>
          )}
        </DialogContent>
      </Dialog>

      {/* Mock Checkout Modal */}
      <MockCheckoutModal
        open={checkoutOpen}
        course={course}
        onClose={() => setCheckoutOpen(false)}
        onSuccess={handleCheckoutSuccess}
      />
    </Box>
  );
};

export default CourseDetailsPage;
