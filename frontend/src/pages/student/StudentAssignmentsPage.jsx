import React, { useState, useEffect } from 'react';
import { useSearchParams, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  CircularProgress,
  Stack,
  Divider,
  IconButton
} from '@mui/material';
import {
  Assignment,
  UploadFile,
  CheckCircle,
  Schedule,
  Grade,
  Attachment,
  WorkspacePremium,
  Visibility,
  Close
} from '@mui/icons-material';
import api from '../../services/api';
import CertificateView from '../../components/certificate/CertificateView';

const StudentAssignmentsPage = () => {
  const [searchParams] = useSearchParams();
  const courseId = searchParams.get('courseId');
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [submissionText, setSubmissionText] = useState('');
  const [submissionFile, setSubmissionFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchAssignments = async () => {
    try {
      setLoading(true);
      const res = await api.get('/assignments', { params: courseId ? { courseId } : {} });
      if (res.data.success) {
        setAssignments(res.data.assignments || []);
      }
    } catch (err) {
      console.error('Failed to load assignments', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, [courseId]);

  const handleOpenSubmit = (assignment) => {
    setSelectedAssignment(assignment);
    const existing = assignment.submissions?.[0];
    setSubmissionText(existing?.submissionText || '');
    setSubmissionFile(null);
    setSubmitModalOpen(true);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!submissionText.trim() && !submissionFile) {
      setError('Please provide text notes or attach a file.');
      return;
    }

    try {
      setSubmitting(true);
      setError('');

      const formData = new FormData();
      formData.append('submissionText', submissionText);
      if (submissionFile) {
        formData.append('submission', submissionFile);
      }

      const res = await api.post(`/assignments/${selectedAssignment.id}/submit`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (res.data.success) {
        setMessage('Assignment submitted successfully!');
        setSubmitModalOpen(false);
        fetchAssignments();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit assignment.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
          {courseId ? 'Course Assignments' : 'My Assignments'}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Submit your assignment and earn at least 95% of its marks after instructor grading to unlock your certificate.
        </Typography>
      </Box>

      {message && <Alert severity="success" sx={{ mb: 3 }} onClose={() => setMessage('')}>{message}</Alert>}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : assignments.length === 0 ? (
        <Card sx={{ p: 6, textAlign: 'center', borderRadius: 4, backgroundColor: '#ffffff' }}>
          <Assignment sx={{ fontSize: 54, color: '#cbd5e1', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            No active assignments in your enrolled courses.
          </Typography>
        </Card>
      ) : (
        <Grid container spacing={3.5}>
          {assignments.map((asg) => {
            const submission = asg.submissions?.[0];
            const isGraded = submission?.status === 'GRADED';
            const isPassed = isGraded && Number(submission.marksAwarded) / asg.maxMarks >= 0.95;
            const isSubmitted = submission?.status === 'SUBMITTED' || isGraded;

            return (
              <Grid item xs={12} md={6} key={asg.id}>
                <Card sx={{ p: 3.5, borderRadius: 3.5, backgroundColor: '#ffffff', height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                    <Typography variant="caption" sx={{ color: '#2563eb', fontWeight: 700, textTransform: 'uppercase' }}>
                      {asg.course?.title}
                    </Typography>
                    <Chip
                      label={isPassed ? 'Passed' : isGraded ? 'Below pass mark' : isSubmitted ? 'Awaiting grade' : 'Pending'}
                      color={isPassed ? 'success' : isGraded ? 'error' : isSubmitted ? 'info' : 'warning'}
                      size="small"
                      sx={{ fontWeight: 700 }}
                    />
                  </Box>

                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a', mb: 1 }}>
                    {asg.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b', mb: 2, flexGrow: 1, lineHeight: 1.6 }}>
                    {asg.description}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, color: '#64748b', fontSize: '0.85rem' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Schedule sx={{ fontSize: 16, color: '#2563eb' }} />
                      Max Marks: {asg.maxMarks}
                    </Box>
                  </Box>

                  {/* Submission & Grade Box */}
                  {submission && (
                    <Box sx={{ p: 2, mb: 2, borderRadius: 2.5, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                      {isGraded ? (
                        <Box>
                          <Typography variant="subtitle2" sx={{ color: isPassed ? '#059669' : '#b91c1c', fontWeight: 800, mb: 0.5 }}>
                            Grade Awarded: {submission.marksAwarded} / {asg.maxMarks} {isPassed ? '• (Passed 🎉)' : '• (Certificate requires 95/100)'}
                          </Typography>
                          {!isPassed && (
                            <Alert severity="error" sx={{ mt: 1 }}>
                              Assignment not passed. Please retry the assignment.
                            </Alert>
                          )}
                          {submission.feedback && (
                            <Typography variant="body2" sx={{ color: '#475569', fontStyle: 'italic', mb: 0.5 }}>
                              Instructor Feedback: "{submission.feedback}"
                            </Typography>
                          )}
                        </Box>
                      ) : (
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                          Submitted on {new Date(submission.submittedAt).toLocaleDateString()} • Pending instructor evaluation
                        </Typography>
                      )}

                      {submission.submissionText && (
                        <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mt: 0.5, fontStyle: 'italic' }}>
                          Notes: {submission.submissionText}
                        </Typography>
                      )}

                      {submission.fileUrl && (
                        <Box sx={{ mt: 1 }}>
                          <Button
                            size="small"
                            variant="text"
                            startIcon={<Attachment sx={{ fontSize: 15 }} />}
                            component="a"
                            href={submission.fileUrl.startsWith('http') ? submission.fileUrl : `http://localhost:5000${submission.fileUrl}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{ p: 0, fontSize: '0.75rem', textTransform: 'none', color: '#2563eb', fontWeight: 600 }}
                          >
                            My Submitted Attachment
                          </Button>
                        </Box>
                      )}
                    </Box>
                  )}

                  {/* Certificate Banner if earned */}
                  {asg.certificate && (
                    <Box
                      sx={{
                        p: 2,
                        mb: 2,
                        borderRadius: 2.5,
                        backgroundColor: '#f0fdf4',
                        border: '1px solid #bbf7d0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: 1.5
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <WorkspacePremium sx={{ color: '#16a34a', fontSize: 32 }} />
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#15803d' }}>
                            Course Completed! Certificate Earned 🏆
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#166534', fontFamily: 'monospace', fontWeight: 700 }}>
                            {asg.certificate.certificateId}
                          </Typography>
                        </Box>
                      </Box>
                      <Button
                        variant="contained"
                        color="success"
                        size="small"
                        startIcon={<Visibility />}
                        onClick={() => setSelectedCertificate(asg.certificate)}
                        sx={{ borderRadius: 2, fontWeight: 700 }}
                      >
                        View Certificate
                      </Button>
                    </Box>
                  )}

                  {/* Action Buttons */}
                  {asg.certificate ? (
                    <Box sx={{ display: 'flex', gap: 1.5, mt: 'auto' }}>
                      <Button
                        variant="contained"
                        color="success"
                        startIcon={<WorkspacePremium />}
                        onClick={() => setSelectedCertificate(asg.certificate)}
                        sx={{ borderRadius: 2.5, fontWeight: 700, flexGrow: 1 }}
                      >
                        View Certificate
                      </Button>
                    </Box>
                  ) : isGraded && isPassed ? (
                    <Box sx={{ display: 'flex', gap: 1.5, mt: 'auto' }}>
                      <Button
                        component={RouterLink}
                        to={`/student/learn/${asg.courseId}`}
                        variant="contained"
                        color="primary"
                        startIcon={<CheckCircle />}
                        sx={{ borderRadius: 2.5, fontWeight: 700, flexGrow: 1 }}
                      >
                        Go to Curriculum
                      </Button>
                    </Box>
                  ) : (
                    <Button
                      variant={isSubmitted ? 'outlined' : 'contained'}
                      startIcon={<UploadFile />}
                      onClick={() => handleOpenSubmit(asg)}
                      sx={{ borderRadius: 2.5, fontWeight: 700, mt: 'auto' }}
                    >
                      {isGraded && !isPassed ? 'Retry Assignment' : isSubmitted ? 'Update Submission' : 'Submit Assignment'}
                    </Button>
                  )}
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}

      {/* Submit Assignment Modal */}
      <Dialog
        open={submitModalOpen}
        onClose={() => setSubmitModalOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4, p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>
          Submit Assignment: {selectedAssignment?.title}
        </DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Provide your project solution notes, repository links, or attach your work archive below.
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              label="Solution Notes / Repository URL"
              multiline
              rows={4}
              fullWidth
              value={submissionText}
              onChange={(e) => setSubmissionText(e.target.value)}
              placeholder="Paste your GitHub repository link, project summary, or answers here..."
            />

            <Box>
              <Typography variant="caption" sx={{ fontWeight: 700, color: '#334155', display: 'block', mb: 1 }}>
                Attach Project File / Document (Optional):
              </Typography>
              <Button
                variant="outlined"
                component="label"
                startIcon={<Attachment />}
                sx={{ borderRadius: 2 }}
              >
                Choose File
                <input
                  type="file"
                  hidden
                  onChange={(e) => setSubmissionFile(e.target.files[0])}
                />
              </Button>
              {submissionFile && (
                <Typography variant="caption" sx={{ ml: 1.5, color: '#2563eb', fontWeight: 600 }}>
                  Selected: {submissionFile.name}
                </Typography>
              )}
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setSubmitModalOpen(false)} sx={{ color: '#64748b' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={submitting}
            sx={{ px: 3, borderRadius: 2, fontWeight: 700 }}
          >
            {submitting ? <CircularProgress size={22} color="inherit" /> : 'Confirm & Submit'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Certificate Preview Modal */}
      <Dialog
        open={Boolean(selectedCertificate)}
        onClose={() => setSelectedCertificate(null)}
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
          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            Official Certificate of Completion
          </Typography>
          <IconButton onClick={() => setSelectedCertificate(null)}>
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
          <CertificateView certificate={selectedCertificate} />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default StudentAssignmentsPage;
