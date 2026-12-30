import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  CircularProgress,
  Chip,
  Alert,
  LinearProgress,
  Stack,
  Divider
} from '@mui/material';
import {
  WorkspacePremium,
  Visibility,
  Verified,
  Close,
  Explore,
  CheckCircle,
  RadioButtonUnchecked,
  Assignment,
  Quiz,
  PlayArrow,
  Warning,
  Refresh
} from '@mui/icons-material';
import api from '../../services/api';
import CertificateView from '../../components/certificate/CertificateView';

// Single step row helper
const StepRow = ({ done, label, sublabel }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 0.6 }}>
    {done
      ? <CheckCircle sx={{ color: '#16a34a', fontSize: 20, flexShrink: 0 }} />
      : <RadioButtonUnchecked sx={{ color: '#94a3b8', fontSize: 20, flexShrink: 0 }} />}
    <Box>
      <Typography variant="body2" sx={{ fontWeight: done ? 700 : 500, color: done ? '#15803d' : '#475569' }}>
        {label}
      </Typography>
      {sublabel && (
        <Typography variant="caption" sx={{ color: done ? '#16a34a' : '#94a3b8' }}>
          {sublabel}
        </Typography>
      )}
    </Box>
  </Box>
);

const StudentCertificatesPage = () => {
  const [certificates, setCertificates] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        const [certsRes, coursesRes] = await Promise.all([
          api.get('/certificates/my'),
          api.get('/enrollments/my-courses')
        ]);
        if (certsRes.data.success) setCertificates(certsRes.data.certificates || []);
        if (coursesRes.data.success) setEnrolledCourses(coursesRes.data.courses || []);
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // Courses that have NO certificate yet → show "pending steps" card
  const certCourseIds = new Set(certificates.map((c) => c.courseId));
  const pendingCourses = enrolledCourses.filter(
    (item) => !certCourseIds.has(item.course.id)
  );

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
          My Certificates
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Official accredited certificates are awarded only after completing all four required steps.
        </Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {/* ── Pending Steps Section ── */}
          {pendingCourses.length > 0 && (
            <Box sx={{ mb: 5 }}>
              <Alert
                severity="warning"
                icon={<Warning />}
                sx={{ mb: 3, borderRadius: 3, fontWeight: 600 }}
              >
                <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
                  ⏳ Retry / Complete Pending Steps to Unlock Your Certificate
                </Typography>
                <Typography variant="body2">
                  You have {pendingCourses.length} course{pendingCourses.length > 1 ? 's' : ''} in progress.
                  Complete all 4 steps below to earn your certificate automatically.
                </Typography>
              </Alert>

              <Grid container spacing={3}>
                {pendingCourses.map((item) => {
                  const bd = item.breakdown || {};
                  const lessonsScore = bd.lessonsScore ?? 0;
                  const mcqScore = bd.mcqScore ?? 0;
                  const submittedScore = bd.assignmentSubmittedScore ?? 0;
                  const gradedScore = bd.assignmentGradedScore ?? 0;

                  const lessonsComplete = item.allLessonsComplete === true;
                  const mcqComplete = mcqScore >= 10;
                  const submittedComplete = submittedScore >= 10;
                  const gradedComplete = gradedScore >= 10;
                  const failedAssignment = (item.assignments || []).some(
                    (assignment) => assignment.graded && !assignment.passed
                  );

                  return (
                    <Grid item xs={12} md={6} key={item.course.id}>
                      <Card
                        sx={{
                          p: 3,
                          borderRadius: 3.5,
                          border: '1.5px solid #fde68a',
                          backgroundColor: '#fffbeb',
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column'
                        }}
                      >
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                          <Typography variant="caption" sx={{ color: '#d97706', fontWeight: 700, textTransform: 'uppercase' }}>
                            {item.course.category?.name}
                          </Typography>
                          <Chip
                            icon={<Warning sx={{ fontSize: 14 }} />}
                            label="Certificate Locked"
                            color="warning"
                            size="small"
                            sx={{ fontWeight: 700 }}
                          />
                        </Box>

                        <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a', mb: 2, lineHeight: 1.3 }}>
                          {item.course.title}
                        </Typography>

                        {/* Progress bar */}
                        <Box sx={{ mb: 2 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                            <Typography variant="caption" sx={{ fontWeight: 600, color: '#64748b' }}>
                              Overall Progress
                            </Typography>
                            <Typography variant="caption" sx={{ fontWeight: 800, color: '#d97706' }}>
                              {item.progressPercentage}% / 100%
                            </Typography>
                          </Box>
                          <LinearProgress
                            variant="determinate"
                            value={item.progressPercentage}
                            sx={{
                              height: 8,
                              borderRadius: 4,
                              backgroundColor: '#fde68a',
                              '& .MuiLinearProgress-bar': { backgroundColor: '#f59e0b' }
                            }}
                          />
                        </Box>

                        <Divider sx={{ mb: 1.5 }} />

                        {/* Step checklist */}
                        <Typography variant="caption" sx={{ fontWeight: 800, color: '#78350f', mb: 1, display: 'block', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                          Required Steps to Unlock Certificate:
                        </Typography>

                        <StepRow
                          done={lessonsComplete}
                          label={`Course Videos (${lessonsScore}% / 70%)`}
                          sublabel={lessonsComplete ? 'All lessons completed ✓' : 'Watch and mark all lessons as complete'}
                        />
                        <StepRow
                          done={mcqComplete}
                          label={`MCQ / Quiz (${mcqScore}% / 10%)`}
                          sublabel={mcqComplete ? 'Passed with ≥70% score ✓' : 'Take and pass the MCQ with at least 70%'}
                        />
                        <StepRow
                          done={submittedComplete}
                          label={`Assignment Submitted (${submittedScore}% / 10%)`}
                          sublabel={submittedComplete ? 'Assignment submitted ✓' : 'Submit your assignment answer'}
                        />
                        <StepRow
                          done={gradedComplete && item.assignmentScorePassed}
                          label="Instructor-reviewed assignment score (at least 95/100)"
                          sublabel={failedAssignment
                            ? 'Assignment not passed. Please retry the assignment.'
                            : gradedComplete && item.assignmentScorePassed
                              ? 'Instructor score meets the certificate requirement ✓'
                              : 'Waiting for instructor to review and award at least 95/100'}
                        />

                        {failedAssignment ? (
                          <Button
                            component={RouterLink}
                            to={`/student/assignments?courseId=${item.course.id}`}
                            variant="contained"
                            color="error"
                            startIcon={<Assignment />}
                            fullWidth
                            sx={{ mt: 'auto', pt: 1, borderRadius: 2, fontWeight: 700 }}
                          >
                            Retry Assignment
                          </Button>
                        ) : <Stack direction="row" spacing={1.5} sx={{ mt: 'auto', pt: 2.5 }}>
                          <Button
                            component={RouterLink}
                            to={`/student/learn/${item.course.id}`}
                            variant="contained"
                            color="warning"
                            startIcon={<PlayArrow />}
                            fullWidth
                            sx={{ borderRadius: 2, fontWeight: 700 }}
                          >
                            Continue Course
                          </Button>
                          {!mcqComplete && (
                            <Button
                              component={RouterLink}
                              to="/student/quizzes"
                              variant="outlined"
                              startIcon={<Refresh />}
                              sx={{ borderRadius: 2, fontWeight: 700, borderColor: '#d97706', color: '#d97706' }}
                            >
                              MCQ
                            </Button>
                          )}
                          {!submittedComplete && (
                            <Button
                              component={RouterLink}
                              to="/student/assignments"
                              variant="outlined"
                              startIcon={<Assignment />}
                              sx={{ borderRadius: 2, fontWeight: 700, borderColor: '#d97706', color: '#d97706' }}
                            >
                              Submit
                            </Button>
                          )}
                        </Stack>}
                      </Card>
                    </Grid>
                  );
                })}
              </Grid>
            </Box>
          )}

          {/* ── Earned Certificates ── */}
          {certificates.length === 0 && pendingCourses.length === 0 ? (
            <Card sx={{ p: 6, textAlign: 'center', borderRadius: 4, backgroundColor: '#ffffff' }}>
              <WorkspacePremium sx={{ fontSize: 60, color: '#cbd5e1', mb: 2 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a', mb: 1 }}>
                No certificates earned yet.
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Enroll in a course and complete all 4 required steps to automatically unlock your official certificate.
              </Typography>
              <Button component={RouterLink} to="/student/courses" variant="contained" startIcon={<Explore />}>
                Browse Courses
              </Button>
            </Card>
          ) : certificates.length === 0 ? null : (
            <>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 2.5, color: '#0f172a' }}>
                🏆 Earned Certificates ({certificates.length})
              </Typography>
              <Grid container spacing={3.5}>
                {certificates.map((cert) => (
                  <Grid item xs={12} md={6} key={cert.id}>
                    <Card
                      sx={{
                        p: 3.5,
                        borderRadius: 4,
                        backgroundColor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column'
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Box
                          sx={{
                            width: 48, height: 48, borderRadius: 2.5,
                            backgroundColor: '#fef3c7', color: '#d97706',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                          }}
                        >
                          <WorkspacePremium sx={{ fontSize: 28 }} />
                        </Box>
                        <Chip
                          icon={<Verified sx={{ fontSize: 16 }} />}
                          label="Verified"
                          color="success"
                          size="small"
                          sx={{ fontWeight: 700 }}
                        />
                      </Box>

                      <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a', mb: 1 }}>
                        {cert.course?.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mb: 0.5 }}>
                        Instructor: {cert.course?.instructor?.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mb: 2 }}>
                        Issued on: {new Date(cert.issueDate).toLocaleDateString()}
                      </Typography>

                      <Box sx={{ p: 1.5, mb: 3, borderRadius: 2, backgroundColor: '#f8fafc', border: '1px solid #f1f5f9' }}>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                          Certificate ID:
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: '#2563eb', fontFamily: 'monospace' }}>
                          {cert.certificateId}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', gap: 1.5, mt: 'auto' }}>
                        <Button
                          variant="contained"
                          startIcon={<Visibility />}
                          onClick={() => setSelectedCert(cert)}
                          fullWidth
                          sx={{ borderRadius: 2, fontWeight: 700 }}
                        >
                          View &amp; Print
                        </Button>
                        <Button
                          component={RouterLink}
                          to={`/verify-certificate?id=${cert.certificateId}`}
                          variant="outlined"
                          sx={{ borderRadius: 2 }}
                        >
                          Verify
                        </Button>
                      </Box>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </>
          )}
        </>
      )}

      {/* Certificate Preview Modal */}
      <Dialog
        open={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            p: 1,
            backgroundColor: '#f8fafc',
            '@media print': {
              p: '0 !important',
              m: '0 !important',
              boxShadow: 'none !important',
              borderRadius: '0 !important',
              backgroundColor: 'transparent !important',
              width: '297mm !important',
              height: '210mm !important',
              maxWidth: '297mm !important',
              maxHeight: '210mm !important'
            }
          }
        }}
      >
        <DialogTitle
          className="no-print"
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            '@media print': { display: 'none !important' }
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Official Certificate Preview
          </Typography>
          <IconButton onClick={() => setSelectedCert(null)}>
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent
          sx={{
            '@media print': {
              p: '0 !important',
              m: '0 !important',
              overflow: 'hidden !important',
              width: '297mm !important',
              height: '210mm !important',
              maxHeight: '210mm !important'
            }
          }}
        >
          <CertificateView certificate={selectedCert} />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default StudentCertificatesPage;
