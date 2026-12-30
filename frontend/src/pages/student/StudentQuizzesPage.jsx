import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  CircularProgress,
  Stack,
  Divider
} from '@mui/material';
import {
  Quiz,
  Schedule,
  CheckCircle,
  PlayArrow,
  Cancel
} from '@mui/icons-material';
import api from '../../services/api';

const StudentQuizzesPage = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [myCoursesRes, attemptsRes] = await Promise.all([
          api.get('/enrollments/my-courses'),
          api.get('/quizzes/my-attempts')
        ]);

        if (attemptsRes.data.success) {
          setAttempts(attemptsRes.data.attempts || []);
        }

        // Collect all quizzes from enrolled courses
        if (myCoursesRes.data.success) {
          const coursesList = myCoursesRes.data.courses || [];
          const allQuizzes = [];

          for (const item of coursesList) {
            try {
              const qRes = await api.get(`/quizzes/course/${item.course.id}`);
              if (qRes.data.success && qRes.data.quizzes) {
                qRes.data.quizzes.forEach((q) => {
                  allQuizzes.push({ ...q, courseTitle: item.course.title });
                });
              }
            } catch (e) {}
          }
          setQuizzes(allQuizzes);
        }
      } catch (err) {
        console.error('Failed to load quizzes', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
          Course Quizzes
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Evaluate your understanding with course assessments and test your knowledge.
        </Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : quizzes.length === 0 ? (
        <Card sx={{ p: 6, textAlign: 'center', borderRadius: 4, backgroundColor: '#ffffff' }}>
          <Quiz sx={{ fontSize: 54, color: '#cbd5e1', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            No quizzes available in your enrolled courses yet.
          </Typography>
        </Card>
      ) : (
        <Grid container spacing={3.5}>
          {quizzes.map((quiz) => {
            const userAttempt = attempts.find((a) => a.quizId === quiz.id);

            return (
              <Grid item xs={12} md={6} key={quiz.id}>
                <Card sx={{ p: 3.5, borderRadius: 3.5, backgroundColor: '#ffffff', height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                    <Typography variant="caption" sx={{ color: '#2563eb', fontWeight: 700, textTransform: 'uppercase' }}>
                      {quiz.courseTitle}
                    </Typography>
                    {userAttempt && (
                      <Chip
                        icon={userAttempt.isPassed ? <CheckCircle sx={{ fontSize: 16 }} /> : <Cancel sx={{ fontSize: 16 }} />}
                        label={userAttempt.isPassed ? `Passed (${userAttempt.percentage}%)` : `Retake (${userAttempt.percentage}%)`}
                        color={userAttempt.isPassed ? 'success' : 'warning'}
                        size="small"
                        sx={{ fontWeight: 700 }}
                      />
                    )}
                  </Box>

                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a', mb: 1 }}>
                    {quiz.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b', mb: 2, flexGrow: 1 }}>
                    {quiz.description || 'Test your comprehension of core module concepts and principles.'}
                  </Typography>

                  <Stack direction="row" spacing={3} sx={{ mb: 2.5, color: '#64748b', fontSize: '0.85rem' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Schedule sx={{ fontSize: 18, color: '#2563eb' }} />
                      {quiz.timeLimitMinutes} min limit
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Quiz sx={{ fontSize: 18, color: '#2563eb' }} />
                      {quiz._count?.questions || 5} Questions
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      Passing: {quiz.passingScore}%
                    </Box>
                  </Stack>

                  <Button
                    component={RouterLink}
                    to={`/student/quiz/${quiz.id}`}
                    variant="contained"
                    startIcon={<PlayArrow />}
                    sx={{ borderRadius: 2.5, fontWeight: 700, mt: 'auto' }}
                  >
                    {userAttempt ? 'Retake Quiz' : 'Start Quiz'}
                  </Button>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Box>
  );
};

export default StudentQuizzesPage;
