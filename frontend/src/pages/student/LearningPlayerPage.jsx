import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Button,
  LinearProgress,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Checkbox,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Stack
} from '@mui/material';
import {
  ExpandMore,
  PlayCircleOutline,
  Description,
  PictureAsPdf,
  CheckCircle,
  NavigateNext,
  NavigateBefore,
  WorkspacePremium,
  ArrowBack,
  Download,
  Language
} from '@mui/icons-material';
import confetti from 'canvas-confetti';
import api from '../../services/api';
import { getYouTubeEmbedUrl } from '../../utils/youtube';
import { useLanguage } from '../../context/LanguageContext';
import { resolveLessonVideo, getAvailableLessonLanguages } from '../../utils/multilingualVideoMap';

const LearningPlayerPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const { selectedLanguage, setSelectedLanguage, currentLangObj, supportedLanguages, t } = useLanguage();

  const [courseData, setCourseData] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);
  const [completionModal, setCompletionModal] = useState(false);

  // Fetch curriculum
  const fetchCurriculum = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/learning/${courseId}`);
      if (res.data.success) {
        setCourseData(res.data.course);

        // Set default active lesson to first incomplete lesson, or very first lesson
        const allLessons = [];
        res.data.course.modules.forEach((m) => {
          m.lessons.forEach((l) => allLessons.push(l));
        });

        const nextIncomplete = allLessons.find((l) => !l.isCompleted);
        setCurrentLesson(nextIncomplete || allLessons[0] || null);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load course curriculum.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurriculum();
  }, [courseId]);

  // Handle Mark as Complete / Incomplete
  const handleToggleComplete = async (lessonToToggle) => {
    if (!lessonToToggle) return;
    const targetStatus = !lessonToToggle.isCompleted;

    try {
      setUpdating(true);
      const res = await api.post(`/learning/${courseId}/progress`, {
        lessonId: lessonToToggle.id,
        isCompleted: targetStatus
      });

      if (res.data.success) {
        // Update local state
        setCourseData((prev) => {
          if (!prev) return prev;
          const updatedModules = prev.modules.map((mod) => ({
            ...mod,
            lessons: mod.lessons.map((lsn) =>
              lsn.id === lessonToToggle.id ? { ...lsn, isCompleted: targetStatus } : lsn
            )
          }));
          return {
            ...prev,
            modules: updatedModules,
            completedLessons: res.data.completedLessons,
            progressPercentage: res.data.progressPercentage,
            completion: res.data.completion
          };
        });

        // Update current lesson complete state if it's the active lesson
        if (currentLesson && currentLesson.id === lessonToToggle.id) {
          setCurrentLesson((prev) => ({ ...prev, isCompleted: targetStatus }));
        }

        // Celebrate only when every certificate requirement is satisfied.
        if (res.data.completion?.isComplete && targetStatus) {
          confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 }
          });
          setCompletionModal(true);
        }
      }
    } catch (err) {
      console.error('Failed to update progress', err);
    } finally {
      setUpdating(false);
    }
  };

  // Lesson navigation
  const allLessonsList = [];
  courseData?.modules?.forEach((m) => {
    m.lessons?.forEach((l) => allLessonsList.push(l));
  });

  const currentIndex = allLessonsList.findIndex((l) => l.id === currentLesson?.id);
  const prevLesson = currentIndex > 0 ? allLessonsList[currentIndex - 1] : null;
  const nextLesson = currentIndex < allLessonsList.length - 1 ? allLessonsList[currentIndex + 1] : null;


  if (loading) {
    return (
      <Box sx={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !courseData) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Alert severity="error" sx={{ mb: 2 }}>{error || 'Unable to access course.'}</Alert>
        <Button component={RouterLink} to="/student/my-courses" variant="contained">
          Back to My Courses
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      {/* Top Learning Bar */}
      <Box
        className="card-3d"
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2.5,
          p: 2.5,
          backgroundColor: '#ffffff',
          borderRadius: 4,
          border: '1px solid rgba(37, 99, 235, 0.18)',
          boxShadow: '0 10px 25px rgba(37, 99, 235, 0.06)',
          flexWrap: 'wrap',
          gap: 2
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Button
            component={RouterLink}
            to="/student/my-courses"
            startIcon={<ArrowBack />}
            size="small"
            sx={{ color: '#64748b' }}
          >
            My Courses
          </Button>
          <Divider orientation="vertical" flexItem />
          <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#0f172a' }}>
            {courseData.title}
          </Typography>
        </Box>

        {/* Progress Bar & Counter */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, minWidth: 260 }}>
          <Box sx={{ flexGrow: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 600, color: '#64748b' }}>
                Videos 70% · MCQ 10% · Assignment 10%+10%
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 800, color: '#2563eb' }}>
                {courseData.progressPercentage}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={courseData.progressPercentage}
              sx={{ height: 8, borderRadius: 4 }}
            />
            {courseData.completion?.breakdown && (
              <Box sx={{ display: 'flex', gap: 0.5, mt: 0.8, flexWrap: 'wrap' }}>
                {[
                  { label: '🎬 Videos', score: courseData.completion.breakdown.lessonsScore, max: 70 },
                  { label: '📝 MCQ', score: courseData.completion.breakdown.mcqScore, max: 10 },
                  { label: '📤 Submitted', score: courseData.completion.breakdown.assignmentSubmittedScore, max: 10 },
                  { label: '✅ Graded', score: courseData.completion.breakdown.assignmentGradedScore, max: 10 }
                ].map((s) => (
                  <Chip
                    key={s.label}
                    label={`${s.label} ${s.score}/${s.max}%`}
                    size="small"
                    sx={{
                      height: 19,
                      fontSize: '0.6rem',
                      fontWeight: 700,
                      backgroundColor: s.score >= s.max ? '#dcfce7' : '#f1f5f9',
                      color: s.score >= s.max ? '#15803d' : '#64748b'
                    }}
                  />
                ))}
              </Box>
            )}
          </Box>

          {courseData.completion?.certificate && (
            <Button
              component={RouterLink}
              to="/student/certificates"
              variant="contained"
              color="warning"
              size="small"
              startIcon={<WorkspacePremium />}
              sx={{ flexShrink: 0, fontWeight: 700 }}
            >
              Certificate
            </Button>
          )}
        </Box>
      </Box>

      {/* Main Split Interface */}
      <Grid container spacing={3}>
        {/* LEFT SIDE: Course Modules & Lessons Navigation */}
        <Grid item xs={12} md={4} lg={3.5}>
          <Card
            sx={{
              borderRadius: 3.5,
              border: '1px solid #e2e8f0',
              backgroundColor: '#ffffff',
              maxHeight: 'calc(100vh - 200px)',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <Box sx={{ p: 2, borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#0f172a' }}>
                {t('curriculum', 'Course Curriculum')}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {courseData.modules.length} {t('modulesCount', 'Modules')} • {courseData.totalLessons} {t('lessonsCount', 'Lessons')}
              </Typography>
            </Box>

            <Box sx={{ overflowY: 'auto', flexGrow: 1 }}>
              {courseData.modules.map((mod, mIdx) => (
                <Accordion
                  key={mod.id}
                  defaultExpanded
                  disableGutters
                  elevation={0}
                  sx={{
                    borderBottom: '1px solid #f1f5f9',
                    '&:before': { display: 'none' }
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMore />} sx={{ backgroundColor: '#f8fafc', py: 0.5 }}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b' }}>
                      {mod.title}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ p: 0 }}>
                    <List disablePadding>
                      {mod.lessons.map((lsn) => {
                        const isSelected = currentLesson?.id === lsn.id;
                        return (
                          <ListItem key={lsn.id} disablePadding divider>
                            <ListItemButton
                              onClick={() => setCurrentLesson(lsn)}
                              selected={isSelected}
                              sx={{
                                py: 1.2,
                                px: 2,
                                backgroundColor: isSelected ? 'rgba(37, 99, 235, 0.08) !important' : 'transparent',
                                borderLeft: isSelected ? '4px solid #2563eb' : '4px solid transparent'
                              }}
                            >
                              <ListItemIcon sx={{ minWidth: 32 }}>
                                <Checkbox
                                  edge="start"
                                  checked={lsn.isCompleted}
                                  onChange={(e) => {
                                    e.stopPropagation();
                                    handleToggleComplete(lsn);
                                  }}
                                  size="small"
                                  sx={{ color: '#94a3b8', '&.Mui-checked': { color: '#10b981' } }}
                                />
                              </ListItemIcon>
                              <ListItemText
                                primary={lsn.title}
                                secondary={`${lsn.durationMinutes} min`}
                                primaryTypographyProps={{
                                  variant: 'body2',
                                  fontWeight: isSelected ? 700 : 500,
                                  color: isSelected ? '#2563eb' : '#334155'
                                }}
                                secondaryTypographyProps={{ variant: 'caption' }}
                              />
                              {lsn.contentType === 'VIDEO' ? (
                                <PlayCircleOutline sx={{ fontSize: 18, color: '#94a3b8' }} />
                              ) : (
                                <Description sx={{ fontSize: 18, color: '#94a3b8' }} />
                              )}
                            </ListItemButton>
                          </ListItem>
                        );
                      })}
                    </List>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </Card>
        </Grid>

        {/* RIGHT SIDE: Lesson Content & Interactive Viewer */}
        <Grid item xs={12} md={8} lg={8.5}>
          {currentLesson ? (
            <Card sx={{ borderRadius: 3.5, border: '1px solid #e2e8f0', backgroundColor: '#ffffff', overflow: 'hidden' }}>
              {/* Media Header / Player */}
              {currentLesson.contentType === 'VIDEO' && (
                (() => {
                  const availableLanguages = getAvailableLessonLanguages(currentLesson, courseData);
                  const isEffectiveLangAvailable = availableLanguages.some((l) => l.code === selectedLanguage);
                  const effectiveLang = isEffectiveLangAvailable ? selectedLanguage : (availableLanguages[0]?.code || 'en');
                  const activeVideoUrl = resolveLessonVideo(currentLesson, courseData, effectiveLang);
                  const youtubeEmbedUrl = getYouTubeEmbedUrl(activeVideoUrl);
                  const effectiveLangObj = availableLanguages.find((l) => l.code === effectiveLang) || currentLangObj;

                  return (
                    <Box sx={{ position: 'relative' }}>
                      {/* Video Language Selector Header */}
                      <Box
                        sx={{
                          p: 1.2,
                          px: 2,
                          backgroundColor: '#0f172a',
                          color: '#ffffff',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: 1,
                          borderBottom: '1px solid #1e293b'
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <PlayCircleOutline sx={{ color: '#60a5fa', fontSize: 20 }} />
                          <Typography variant="body2" sx={{ fontWeight: 700, color: '#f8fafc' }}>
                            Video: <span style={{ color: '#60a5fa' }}>{effectiveLangObj.flag} {effectiveLangObj.nativeName} ({effectiveLangObj.name})</span>
                          </Typography>
                        </Box>

                        {availableLanguages.length > 1 && (
                          <Stack direction="row" spacing={0.8} alignItems="center">
                            <Typography variant="caption" sx={{ color: '#94a3b8', mr: 0.5 }}>
                              Available Languages:
                            </Typography>
                            {availableLanguages.map((lang) => {
                              const isSelected = effectiveLang === lang.code;
                              return (
                                <Chip
                                  key={lang.code}
                                  label={`${lang.flag} ${lang.nativeName}`}
                                  size="small"
                                  onClick={() => setSelectedLanguage(lang.code)}
                                  sx={{
                                    height: 24,
                                    fontSize: '0.72rem',
                                    fontWeight: isSelected ? 800 : 500,
                                    backgroundColor: isSelected ? '#2563eb' : 'rgba(255, 255, 255, 0.12)',
                                    color: '#ffffff',
                                    cursor: 'pointer',
                                    border: isSelected ? '1px solid #60a5fa' : 'none',
                                    '&:hover': {
                                      backgroundColor: isSelected ? '#1d4ed8' : 'rgba(255, 255, 255, 0.25)'
                                    }
                                  }}
                                />
                              );
                            })}
                          </Stack>
                        )}
                      </Box>

                      {youtubeEmbedUrl ? (
                        <Box
                          sx={{
                            position: 'relative',
                            width: '100%',
                            pt: '56.25%', // 16:9 Aspect Ratio
                            backgroundColor: '#000000',
                            overflow: 'hidden'
                          }}
                        >
                          <Box
                            component="iframe"
                            key={`${activeVideoUrl}-${effectiveLang}-${currentLesson.id}`}
                            src={`${youtubeEmbedUrl}?rel=0&autoplay=1`}
                            title={`${currentLesson.title} - ${effectiveLangObj.name}`}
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
                        <Box sx={{ backgroundColor: '#000000', width: '100%', maxHeight: 480, display: 'flex', justifyContent: 'center' }}>
                          <Box
                            component="video"
                            controls
                            key={`${activeVideoUrl}-${effectiveLang}-${currentLesson.id}`}
                            src={activeVideoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4'}
                            sx={{ width: '100%', maxHeight: 480, objectFit: 'contain' }}
                          />
                        </Box>
                      )}
                    </Box>
                  );
                })()
              )}

              {currentLesson.contentType === 'PDF' && (
                <Box sx={{ p: 4, backgroundColor: '#eff6ff', borderBottom: '1px solid #e2e8f0', textAlign: 'center' }}>
                  <PictureAsPdf sx={{ fontSize: 60, color: '#ef4444', mb: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    PDF Learning Resource: {currentLesson.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Click below to open or download this curriculum reference document.
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<Download />}
                    href={currentLesson.contentUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'}
                    target="_blank"
                    sx={{ borderRadius: 2 }}
                  >
                    Open / Download PDF Document
                  </Button>
                </Box>
              )}

              {/* Lesson Body Content */}
              <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2, flexWrap: 'wrap', gap: 2 }}>
                  <Box>
                    <Chip
                      label={currentLesson.contentType}
                      size="small"
                      sx={{ backgroundColor: '#eff6ff', color: '#2563eb', fontWeight: 700, mb: 1 }}
                    />
                    <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
                      {currentLesson.title}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#64748b' }}>
                      Estimated Duration: {currentLesson.durationMinutes} minutes
                    </Typography>
                  </Box>

                  {/* Mark as Complete Button */}
                  <Button
                    variant={currentLesson.isCompleted ? 'outlined' : 'contained'}
                    color={currentLesson.isCompleted ? 'success' : 'primary'}
                    startIcon={<CheckCircle />}
                    onClick={() => handleToggleComplete(currentLesson)}
                    disabled={updating}
                    sx={{ borderRadius: 2.5, fontWeight: 700 }}
                  >
                    {currentLesson.isCompleted ? t('completed', 'Completed ✓') : t('markComplete', 'Mark as Complete')}
                  </Button>
                </Box>

                <Divider sx={{ my: 2.5 }} />

                {/* Lesson Description & Text */}
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, color: '#0f172a' }}>
                  {t('notesOverview', 'Lesson Notes & Overview')}
                </Typography>
                <Typography variant="body1" sx={{ color: '#334155', lineHeight: 1.8, whiteSpace: 'pre-line', mb: 3 }}>
                  {currentLesson.textContent || currentLesson.description || 'Welcome to this lesson. Review the video or document above and follow along.'}
                </Typography>


                <Divider sx={{ my: 3 }} />

                {/* Navigation: Previous / Next Buttons */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Button
                    variant="outlined"
                    startIcon={<NavigateBefore />}
                    disabled={!prevLesson}
                    onClick={() => setCurrentLesson(prevLesson)}
                    sx={{ borderRadius: 2 }}
                  >
                    {t('prevLesson', 'Previous Lesson')}
                  </Button>

                  <Button
                    variant="contained"
                    endIcon={<NavigateNext />}
                    disabled={!nextLesson}
                    onClick={() => setCurrentLesson(nextLesson)}
                    sx={{ borderRadius: 2 }}
                  >
                    {t('nextLesson', 'Next Lesson')}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ) : (
            <Card sx={{ p: 6, textAlign: 'center', borderRadius: 4 }}>
              <Typography variant="h6">Select a lesson from the left menu to begin learning.</Typography>
            </Card>
          )}
        </Grid>
      </Grid>

      <Card sx={{ mt: 3, p: { xs: 2.5, sm: 3.5 }, borderRadius: 3.5, border: '1px solid #e2e8f0' }}>
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>{t('courseAssessments', 'Course assessments')}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>Complete all course videos, pass the final quiz with at least 70%, submit an assignment, and earn at least 95/100 after instructor review to unlock your certificate.</Typography>
        {courseData.completion && (
          <Box sx={{ p: 2, mb: 2.5, borderRadius: 2.5, bgcolor: courseData.completion.isComplete ? '#f0fdf4' : '#f8fafc', border: '1px solid #e2e8f0' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{courseData.completion.isComplete ? '🎓 Course Complete — Certificate Ready!' : 'Completion Requirements'}</Typography>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: courseData.completion.isComplete ? '#15803d' : '#2563eb' }}>{courseData.completion.progressPercentage}% / 100%</Typography>
            </Box>
            {courseData.completion.breakdown && (
              <Box sx={{ mt: 1 }}>
                {[
                  { label: '🎬 Course Videos', score: courseData.completion.breakdown.lessonsScore, max: 70, done: courseData.completion.breakdown.lessonsScore >= 70 },
                  { label: '📝 MCQ / Quiz', score: courseData.completion.breakdown.mcqScore, max: 10, done: courseData.completion.breakdown.mcqScore >= 10 },
                  { label: '📤 Assignment Submitted', score: courseData.completion.breakdown.assignmentSubmittedScore, max: 10, done: courseData.completion.breakdown.assignmentSubmittedScore >= 10 },
                  { label: '✅ Assignment score ≥95/100', score: courseData.completion.assignmentScorePassed ? 10 : 0, max: 10, done: courseData.completion.assignmentScorePassed === true }
                ].map((s) => (
                  <Typography key={s.label} variant="body2" sx={{ color: s.done ? '#15803d' : '#64748b', fontWeight: s.done ? 700 : 400 }}>
                    {s.done ? '✓' : '○'} {s.label}: {s.score}/{s.max}%{s.done ? ' — Done' : ' — Pending'}
                  </Typography>
                ))}
              </Box>
            )}
          </Box>
        )}
        <Grid container spacing={2}>
          {(courseData.quizzes || []).map((quiz) => (
            <Grid item xs={12} md={6} key={`quiz-${quiz.id}`}>
              <Card variant="outlined" sx={{ p: 2, height: '100%' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{quiz.title}{courseData.completion?.finalQuiz?.id === quiz.id ? ' · Final quiz' : ''}</Typography>
                {courseData.completion?.finalQuiz?.id === quiz.id && <Chip size="small" label={courseData.completion.finalQuiz.passed ? `Passed ${courseData.completion.finalQuiz.score}%` : '70% required'} color={courseData.completion.finalQuiz.passed ? 'success' : 'warning'} sx={{ mb: 1 }} />}
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>{quiz.description || `${quiz._count?.questions || 0} questions · ${quiz.timeLimitMinutes} minutes`}</Typography>
                <Button component={RouterLink} to={`/student/quiz/${quiz.id}`} variant="contained" size="small">{t('startQuiz', 'Start quiz')}</Button>
              </Card>
            </Grid>
          ))}
          {(courseData.assignments || []).map((assignment) => (
            <Grid item xs={12} md={6} key={`assignment-${assignment.id}`}>
              <Card variant="outlined" sx={{ p: 2, height: '100%' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{assignment.title}</Typography>
                {(() => { const requirement = courseData.completion?.assignments?.find((item) => item.id === assignment.id); return <Chip size="small" sx={{ mb: 1 }} color={requirement?.passed ? 'success' : requirement?.graded ? 'error' : 'default'} label={requirement?.passed ? `Passed (${requirement.marksAwarded}/${requirement.maxMarks})` : requirement?.graded ? `Below 95/100 (${requirement.marksAwarded}/${requirement.maxMarks})` : requirement?.submitted ? 'Submitted · awaiting grade' : 'Not submitted'} />; })()}
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>{assignment.description}</Typography>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Chip size="small" label={`${assignment.maxMarks} marks`} />
                  {assignment.dueDate && <Typography variant="caption" color="text.secondary">Due {new Date(assignment.dueDate).toLocaleDateString()}</Typography>}
                  <Button component={RouterLink} to={`/student/assignments?courseId=${courseId}`} size="small" sx={{ ml: 'auto !important' }}>{t('viewAssignments', 'View / submit')}</Button>
                </Stack>
              </Card>
            </Grid>
          ))}
          {!courseData.quizzes?.length && !courseData.assignments?.length && <Grid item xs={12}><Typography variant="body2" color="text.secondary">No quizzes or assignments have been added to this course yet.</Typography></Grid>}
        </Grid>
      </Card>

      {/* 100% Course Completion Modal */}
      <Dialog
        open={completionModal}
        onClose={() => setCompletionModal(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4, p: 2, textAlign: 'center' } }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          <WorkspacePremium sx={{ fontSize: 72, color: '#f59e0b', mb: 1 }} />
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
            {t('congratulations', 'Congratulations! 🎉')}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ color: '#334155', lineHeight: 1.6, mb: 2 }}>
            {t('certEarnedDesc', `You completed every lesson, passed the final quiz, submitted an assignment, and earned at least 95/100 after instructor review in ${courseData.title}!`)}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Your official Certificate of Completion is now available in your student profile.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 2 }}>
          <Button
            component={RouterLink}
            to="/student/certificates"
            variant="contained"
            size="large"
            sx={{ px: 4, borderRadius: 2.5, fontWeight: 700 }}
          >
            {t('viewCert', 'View My Certificate')}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default LearningPlayerPage;
