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
  Tabs,
  Tab,
  TextField,
  InputAdornment,
  CircularProgress,
  Chip
} from '@mui/material';
import {
  Search,
  PlayArrow,
  CheckCircle,
  AutoStories,
  Explore,
  WorkspacePremium
} from '@mui/icons-material';
import api from '../../services/api';

const MyCoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tabValue, setTabValue] = useState(0); // 0: All, 1: In Progress, 2: Completed
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/enrollments/my-courses')
      .then((res) => {
        if (res.data.success) {
          setCourses(res.data.courses || []);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filteredCourses = courses.filter((item) => {
    // Tab filter
    if (tabValue === 1 && item.progressPercentage === 100) return false;
    if (tabValue === 2 && item.progressPercentage < 100) return false;

    // Search filter
    if (search.trim()) {
      return item.course.title.toLowerCase().includes(search.toLowerCase());
    }
    return true;
  });

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
            My Enrolled Courses
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your ongoing learning, track progress, and resume lessons.
          </Typography>
        </Box>
        <Button
          component={RouterLink}
          to="/student/courses"
          variant="contained"
          startIcon={<Explore />}
          sx={{ borderRadius: 2.5, fontWeight: 700 }}
        >
          Browse More Courses
        </Button>
      </Box>

      {/* Filter Tabs and Search Bar */}
      <Card sx={{ p: 2, mb: 4, borderRadius: 3.5, backgroundColor: '#ffffff' }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={7}>
            <Tabs
              value={tabValue}
              onChange={(e, val) => setTabValue(val)}
              textColor="primary"
              indicatorColor="primary"
            >
              <Tab label={`All (${courses.length})`} sx={{ fontWeight: 700 }} />
              <Tab
                label={`In Progress (${courses.filter((c) => c.progressPercentage < 100).length})`}
                sx={{ fontWeight: 700 }}
              />
              <Tab
                label={`Completed (${courses.filter((c) => c.progressPercentage === 100).length})`}
                sx={{ fontWeight: 700 }}
              />
            </Tabs>
          </Grid>
          <Grid item xs={12} md={5}>
            <TextField
              size="small"
              fullWidth
              placeholder="Search your courses..."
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
        </Grid>
      </Card>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : filteredCourses.length === 0 ? (
        <Card sx={{ p: 6, textAlign: 'center', borderRadius: 4, backgroundColor: '#ffffff' }}>
          <AutoStories sx={{ fontSize: 56, color: '#cbd5e1', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a', mb: 1 }}>
            No courses found matching this criteria.
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Explore our extensive catalog and enroll in your next career skill.
          </Typography>
          <Button component={RouterLink} to="/student/courses" variant="contained">
            Explore Courses
          </Button>
        </Card>
      ) : (
        <Grid container spacing={3.5}>
          {filteredCourses.map((item) => (
            <Grid item xs={12} sm={6} lg={4} key={item.course.id}>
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
                <Box sx={{ position: 'relative' }}>
                  <Box
                    component="img"
                    src={item.course.thumbnail}
                    alt={item.course.title}
                    sx={{ width: '100%', height: 180, objectFit: 'cover' }}
                  />
                  {item.progressPercentage === 100 && (
                    <Chip
                      icon={<CheckCircle sx={{ fontSize: 16 }} />}
                      label="Completed"
                      color="success"
                      size="small"
                      sx={{ position: 'absolute', top: 12, right: 12, fontWeight: 700 }}
                    />
                  )}
                </Box>

                <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                    <Typography variant="caption" sx={{ color: '#2563eb', fontWeight: 700, textTransform: 'uppercase' }}>
                      {item.course.category?.name}
                    </Typography>
                    {item.course.language && (
                      <Chip
                        label={item.course.language}
                        size="small"
                        variant="outlined"
                        sx={{ height: 20, fontSize: '0.68rem', fontWeight: 700 }}
                      />
                    )}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a', mb: 1, lineHeight: 1.3 }}>
                    {item.course.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Instructor: {item.course.instructor?.name}
                  </Typography>

                  <Box sx={{ mt: 'auto' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.8 }}>
                      <Typography variant="caption" sx={{ fontWeight: 600, color: '#64748b' }}>
                        {item.completedLessons} of {item.totalLessons} lessons completed
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: '#2563eb' }}>
                        {item.progressPercentage}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={item.progressPercentage}
                      sx={{ height: 8, borderRadius: 4, mb: 1.5 }}
                    />
                    {/* 70/10/10/10 breakdown mini-row */}
                    {item.breakdown && (
                      <Box sx={{ display: 'flex', gap: 0.5, mb: 2, flexWrap: 'wrap' }}>
                        {[
                          { label: 'Videos', score: item.breakdown.lessonsScore, max: 70 },
                          { label: 'MCQ', score: item.breakdown.mcqScore, max: 10 },
                          { label: 'Submitted', score: item.breakdown.assignmentSubmittedScore, max: 10 },
                          { label: 'Graded', score: item.breakdown.assignmentGradedScore, max: 10 }
                        ].map((s) => (
                          <Chip
                            key={s.label}
                            label={`${s.label}: ${s.score}/${s.max}%`}
                            size="small"
                            sx={{
                              height: 20,
                              fontSize: '0.62rem',
                              fontWeight: 700,
                              backgroundColor: s.score >= s.max ? '#dcfce7' : '#f1f5f9',
                              color: s.score >= s.max ? '#15803d' : '#64748b'
                            }}
                          />
                        ))}
                      </Box>
                    )}

                    {item.progressPercentage === 100 || item.certificate ? (
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button
                          component={RouterLink}
                          to={`/student/learn/${item.course.id}`}
                          variant="outlined"
                          fullWidth
                          startIcon={<PlayArrow />}
                          sx={{ borderRadius: 2, fontWeight: 700 }}
                        >
                          Review
                        </Button>
                        <Button
                          component={RouterLink}
                          to="/student/certificates"
                          variant="contained"
                          color="warning"
                          fullWidth
                          startIcon={<WorkspacePremium />}
                          sx={{ borderRadius: 2, fontWeight: 700 }}
                        >
                          Certificate
                        </Button>
                      </Box>
                    ) : (
                      <Button
                        component={RouterLink}
                        to={`/student/learn/${item.course.id}`}
                        variant="contained"
                        fullWidth
                        startIcon={<PlayArrow />}
                        sx={{ borderRadius: 2, fontWeight: 700 }}
                      >
                        Continue Course
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default MyCoursesPage;
