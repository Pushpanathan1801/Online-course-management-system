import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  LinearProgress,
  Avatar,
  Stack,
  Chip,
  Divider,
  CircularProgress
} from '@mui/material';
import {
  AutoStories,
  CheckCircle,
  WorkspacePremium,
  TrendingUp,
  PlayArrow,
  Explore,
  Notifications,
  ArrowForward
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import StatCard from '../../components/common/StatCard';
import { DashboardStatsSkeleton } from '../../components/common/LoadingSkeleton';

const StudentDashboardPage = () => {
  const { user } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const [myCoursesRes, certsRes, asgsRes] = await Promise.all([
          api.get('/enrollments/my-courses'),
          api.get('/certificates/my'),
          api.get('/assignments')
        ]);

        if (myCoursesRes.data.success) {
          setEnrolledCourses(myCoursesRes.data.courses || []);
        }
        if (certsRes.data.success) {
          setCertificates(certsRes.data.certificates || []);
        }
        if (asgsRes.data.success) {
          setAssignments(asgsRes.data.assignments || []);
        }
      } catch (err) {
        console.error('Error fetching student dashboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <Box>
        <DashboardStatsSkeleton />
      </Box>
    );
  }

  const totalEnrolled = enrolledCourses.length;
  const completedCourses = enrolledCourses.filter((c) => c.isComplete === true).length;
  const inProgressCourses = totalEnrolled - completedCourses;
  const avgProgress = totalEnrolled > 0
    ? Math.round(enrolledCourses.reduce((sum, c) => sum + c.progressPercentage, 0) / totalEnrolled)
    : 0;

  return (
    <Box>
      {/* Welcome Banner */}
      <Card
        className="card-3d"
        sx={{
          p: { xs: 3, sm: 4.5 },
          mb: 4,
          borderRadius: 4.5,
          background: 'radial-gradient(ellipse at 85% 20%, rgba(37, 99, 235, 0.15) 0%, rgba(239, 246, 255, 0.95) 50%, #ffffff 100%)',
          border: '1px solid rgba(37, 99, 235, 0.18)',
          boxShadow: '0 15px 35px rgba(37, 99, 235, 0.08)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={8}>
            <Chip
              label="Student Learning Workspace"
              size="small"
              sx={{ backgroundColor: 'rgba(37, 99, 235, 0.12)', color: '#2563eb', fontWeight: 750, mb: 1.5, border: '1px solid rgba(37, 99, 235, 0.25)' }}
            />
            <Typography variant="h4" sx={{ fontWeight: 850, mb: 1, color: '#0f172a', letterSpacing: '-0.5px' }}>
              Welcome back, {user?.name}! 👋
            </Typography>
            <Typography variant="body1" sx={{ color: '#475569', maxWidth: 580, lineHeight: 1.6, fontWeight: 500 }}>
              You have completed {completedCourses} out of {totalEnrolled} enrolled courses. Keep your momentum going and build in-demand skills today!
            </Typography>
          </Grid>
          <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
            <Button
              component={RouterLink}
              to="/student/courses"
              variant="contained"
              size="large"
              startIcon={<Explore />}
              sx={{
                py: 1.4,
                px: 3.5,
                borderRadius: 3,
                fontWeight: 750,
                backgroundColor: '#2563eb',
                boxShadow: '0 8px 20px rgba(37, 99, 235, 0.3)',
                '&:hover': { backgroundColor: '#1d4ed8', transform: 'translateY(-2px)' }
              }}
            >
              Browse Catalog
            </Button>
          </Grid>
        </Grid>
      </Card>

      {/* KPI Stats Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Enrolled Courses"
            value={totalEnrolled}
            icon={<AutoStories sx={{ fontSize: 28 }} />}
            color="#2563eb"
            subtitle={`${inProgressCourses} currently active`}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Completed Courses"
            value={completedCourses}
            icon={<CheckCircle sx={{ fontSize: 28 }} />}
            color="#10b981"
            subtitle="100% lessons finished"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Average Progress"
            value={`${avgProgress}%`}
            icon={<TrendingUp sx={{ fontSize: 28 }} />}
            color="#0ea5e9"
            subtitle="Across all curriculum"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Certificates Earned"
            value={certificates.length}
            icon={<WorkspacePremium sx={{ fontSize: 28 }} />}
            subtitle="Officially verified"
          />
        </Grid>
      </Grid>

      {/* Corrected Assignments / Results Showcase */}
      {assignments.some((a) => a.submissions?.some((s) => s.status === 'GRADED')) && (
        <Card
          sx={{
            mb: 4,
            p: 3,
            borderRadius: 4,
            backgroundColor: '#f0fdf4',
            border: '1.5px solid #bbf7d0',
            boxShadow: '0 8px 24px rgba(22, 163, 74, 0.08)'
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <CheckCircle sx={{ color: '#16a34a', fontSize: 28 }} />
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#15803d' }}>
                Assignment Correction Results & Marks
              </Typography>
            </Box>
            <Button
              component={RouterLink}
              to="/student/assignments"
              variant="contained"
              color="success"
              size="small"
              sx={{ fontWeight: 700, borderRadius: 2 }}
            >
              View Full Assignments & Feedback
            </Button>
          </Box>
          <Typography variant="body2" color="#166534" sx={{ mb: 2 }}>
            Your instructor has corrected your coursework submissions and entered your official marks:
          </Typography>
          <Stack spacing={1.5}>
            {assignments
              .filter((a) => a.submissions?.some((s) => s.status === 'GRADED'))
              .map((asg) => {
                const sub = asg.submissions?.find((s) => s.status === 'GRADED');
                const isPassed = (sub.marksAwarded / asg.maxMarks) * 100 >= 95;
                return (
                  <Box
                    key={asg.id}
                    sx={{
                      p: 2,
                      borderRadius: 2.5,
                      backgroundColor: '#ffffff',
                      border: '1px solid #dcfce7',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 1.5
                    }}
                  >
                    <Box>
                      <Typography variant="caption" sx={{ color: '#16a34a', fontWeight: 700, textTransform: 'uppercase' }}>
                        {asg.course?.title}
                      </Typography>
                      <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#0f172a' }}>
                        {asg.title}
                      </Typography>
                      {sub.feedback && (
                        <Typography variant="caption" sx={{ color: '#475569', fontStyle: 'italic', display: 'block' }}>
                          Instructor Feedback: "{sub.feedback}"
                        </Typography>
                      )}
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Chip
                        label={`Marks: ${sub.marksAwarded} / ${asg.maxMarks}`}
                        color={isPassed ? 'success' : 'warning'}
                        sx={{ fontWeight: 800 }}
                      />
                      {asg.certificate && (
                        <Button
                          component={RouterLink}
                          to="/student/certificates"
                          variant="outlined"
                          color="success"
                          size="small"
                          startIcon={<WorkspacePremium />}
                          sx={{ borderRadius: 2, fontWeight: 700 }}
                        >
                          Certificate Ready 🏆
                        </Button>
                      )}
                    </Box>
                  </Box>
                );
              })}
          </Stack>
        </Card>
      )}

      {/* Continue Learning Section */}
      <Box sx={{ mb: 5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, color: '#0f172a' }}>
            Continue Learning
          </Typography>
          <Button
            component={RouterLink}
            to="/student/my-courses"
            endIcon={<ArrowForward />}
            sx={{ fontWeight: 600 }}
          >
            All Courses ({totalEnrolled})
          </Button>
        </Box>

        {enrolledCourses.length === 0 ? (
          <Card sx={{ p: 5, textAlign: 'center', borderRadius: 4, backgroundColor: '#ffffff' }}>
            <AutoStories sx={{ fontSize: 48, color: '#cbd5e1', mb: 1.5 }} />
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a', mb: 1 }}>
              You are not enrolled in any courses yet.
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
              Explore our curriculum to start learning today!
            </Typography>
            <Button component={RouterLink} to="/student/courses" variant="contained">
              Explore Courses
            </Button>
          </Card>
        ) : (
          <Grid container spacing={3}>
            {enrolledCourses.slice(0, 3).map((item) => (
              <Grid item xs={12} md={4} key={item.course.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: 3.5,
                    overflow: 'hidden',
                    backgroundColor: '#ffffff'
                  }}
                >
                  <Box
                    component="img"
                    src={item.course.thumbnail}
                    alt={item.course.title}
                    sx={{ width: '100%', height: 160, objectFit: 'cover' }}
                  />
                  <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                      <Typography variant="subtitle2" sx={{ color: '#2563eb', fontWeight: 700 }}>
                        {item.course.category?.name}
                      </Typography>
                      {item.course.language && (
                        <Chip
                          label={item.course.language}
                          size="small"
                          sx={{
                            height: 20,
                            fontSize: '0.65rem',
                            fontWeight: 700,
                            backgroundColor: '#eff6ff',
                            color: '#1d4ed8'
                          }}
                        />
                      )}
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a', mb: 1, lineHeight: 1.3 }}>
                      {item.course.title}
                    </Typography>

                    <Box sx={{ mt: 'auto', pt: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.8 }}>
                        <Typography variant="caption" sx={{ fontWeight: 600, color: '#475569' }}>
                          Course Progress
                        </Typography>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: '#2563eb' }}>
                          {item.progressPercentage}%
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={item.progressPercentage}
                        sx={{ height: 7, borderRadius: 3, mb: 2 }}
                      />

                      <Button
                        component={RouterLink}
                        to={`/student/learn/${item.course.id}`}
                        variant="contained"
                        fullWidth
                        startIcon={<PlayArrow />}
                        sx={{ borderRadius: 2, fontWeight: 700 }}
                      >
                        {item.progressPercentage === 100 ? 'Review Course' : 'Resume Lesson'}
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      {/* Quick Action Cards Grid */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3.5, borderRadius: 3.5, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5, color: '#0f172a' }}>
              Course Certificates
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
              View and download your accredited certificates with verifiable unique verification IDs.
            </Typography>
            <Button
              component={RouterLink}
              to="/student/certificates"
              variant="outlined"
              startIcon={<WorkspacePremium />}
            >
              View Earned Certificates ({certificates.length})
            </Button>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3.5, borderRadius: 3.5, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5, color: '#0f172a' }}>
              Quizzes & Assignments
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
              Test your subject understanding with module quizzes and submit coursework for instructor grading.
            </Typography>
            <Stack direction="row" spacing={1.5}>
              <Button component={RouterLink} to="/student/quizzes" variant="outlined">
                Take Quizzes
              </Button>
              <Button component={RouterLink} to="/student/assignments" variant="outlined">
                Assignments
              </Button>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default StudentDashboardPage;
