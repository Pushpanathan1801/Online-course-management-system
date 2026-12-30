import React, { useState, useEffect } from 'react';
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
  DialogActions,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  Alert,
  CircularProgress,
  Stack
} from '@mui/material';
import { AddCircleOutline, Grade, Assignment, Attachment, WorkspacePremium, CheckCircle } from '@mui/icons-material';
import api from '../../services/api';

const InstructorAssignmentsPage = () => {
  const [assignments, setAssignments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Create Assignment Modal
  const [createOpen, setCreateOpen] = useState(false);
  const [createForm, setCreateForm] = useState({
    courseId: '',
    title: '',
    description: '',
    dueDate: '',
    maxMarks: 100
  });

  // Grade Modal
  const [gradeOpen, setGradeOpen] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [marksAwarded, setMarksAwarded] = useState(90);
  const [feedback, setFeedback] = useState('');
  const [toast, setToast] = useState('');

  const fetchData = async () => {
    try {
      setLoading(true);
      const [asgRes, coursesRes] = await Promise.all([
        api.get('/assignments'),
        api.get('/courses')
      ]);

      if (asgRes.data.success) {
        setAssignments(asgRes.data.assignments || []);
      }
      if (coursesRes.data.success) {
        setCourses(coursesRes.data.courses || []);
        if (coursesRes.data.courses?.length > 0) {
          setCreateForm((prev) => ({ ...prev, courseId: coursesRes.data.courses[0].id }));
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/assignments', createForm);
      if (res.data.success) {
        setToast('Assignment published successfully!');
        setCreateOpen(false);
        setCreateForm({ courseId: courses[0]?.id || '', title: '', description: '', dueDate: '', maxMarks: 100 });
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleGradeSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put(`/assignments/submissions/${selectedSubmission.id}/grade`, {
        marksAwarded: parseInt(marksAwarded),
        feedback
      });

      if (res.data.success) {
        const isComplete = res.data.courseCompletion?.isComplete;
        const certAwarded = res.data.courseCompletion?.certificateGenerated;
        let successMsg = 'Grade and feedback submitted successfully!';
        if (certAwarded) {
          successMsg = 'Grade submitted! 🎉 Student completed all requirements and their official Certificate has been awarded!';
        } else if (isComplete) {
          successMsg = 'Grade submitted! Student has met all requirements for this course!';
        }
        setToast(successMsg);
        setGradeOpen(false);
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
            Course Assignments & Gradebook
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Publish course projects and evaluate student submissions.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddCircleOutline />}
          onClick={() => setCreateOpen(true)}
          sx={{ py: 1.2, px: 3, borderRadius: 2.5, fontWeight: 700 }}
        >
          Create Assignment
        </Button>
      </Box>

      {toast && <Alert severity="success" sx={{ mb: 3 }} onClose={() => setToast('')}>{toast}</Alert>}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : assignments.length === 0 ? (
        <Card sx={{ p: 6, textAlign: 'center', borderRadius: 4, backgroundColor: '#ffffff' }}>
          <Assignment sx={{ fontSize: 60, color: '#cbd5e1', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
            No assignments created yet
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Click "Create Assignment" to assign practical coursework to your students.
          </Typography>
          <Button variant="contained" onClick={() => setCreateOpen(true)}>
            Create Assignment
          </Button>
        </Card>
      ) : (
        <Stack spacing={4}>
          {assignments.map((asg) => (
            <Card key={asg.id} sx={{ p: 3.5, borderRadius: 4, backgroundColor: '#ffffff' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                <Box>
                  <Typography variant="caption" sx={{ color: '#2563eb', fontWeight: 700, textTransform: 'uppercase' }}>
                    {asg.course?.title}
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#0f172a' }}>
                    {asg.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {asg.description}
                  </Typography>
                </Box>
                <Chip label={`Max Marks: ${asg.maxMarks}`} sx={{ fontWeight: 700 }} />
              </Box>

              <Typography variant="subtitle2" sx={{ fontWeight: 800, mt: 3, mb: 1.5, color: '#334155' }}>
                Student Submissions ({asg.submissions?.length || 0})
              </Typography>

              {asg.submissions?.length === 0 ? (
                <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                  No submissions submitted yet by students.
                </Typography>
              ) : (
                <TableContainer sx={{ border: '1px solid #f1f5f9', borderRadius: 2.5 }}>
                  <Table size="small">
                    <TableHead sx={{ backgroundColor: '#f8fafc' }}>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 700 }}>Student</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Submission Notes</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Marks</TableCell>
                        <TableCell sx={{ fontWeight: 700, textAlign: 'right' }}>Action</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {asg.submissions?.map((sub) => (
                        <TableRow key={sub.id} hover>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                              <Avatar src={sub.student?.avatar} sx={{ width: 32, height: 32 }} />
                              <Box>
                                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                  {sub.student?.name}
                                </Typography>
                                <Chip
                                  label={`Student ID: #${sub.student?.id || sub.studentId}`}
                                  size="small"
                                  color="primary"
                                  variant="outlined"
                                  sx={{ height: 20, fontSize: '0.68rem', fontWeight: 750, mt: 0.3 }}
                                />
                              </Box>
                            </Box>
                          </TableCell>
                          <TableCell sx={{ maxWidth: 280 }}>
                            {sub.submissionText && (
                              <Typography variant="body2" sx={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                                {sub.submissionText}
                              </Typography>
                            )}
                            {sub.fileUrl && (
                              <Button
                                size="small"
                                variant="text"
                                startIcon={<Attachment sx={{ fontSize: 15 }} />}
                                component="a"
                                href={sub.fileUrl.startsWith('http') ? sub.fileUrl : `http://localhost:5000${sub.fileUrl}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                sx={{ p: 0, fontSize: '0.75rem', textTransform: 'none', color: '#2563eb', fontWeight: 600 }}
                              >
                                View / Download File
                              </Button>
                            )}
                            {!sub.submissionText && !sub.fileUrl && (
                              <Typography variant="caption" color="text.secondary">No content</Typography>
                            )}
                          </TableCell>
                          <TableCell>{new Date(sub.submittedAt).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <Chip
                              label={sub.status}
                              size="small"
                              color={sub.status === 'GRADED' ? 'success' : 'warning'}
                              sx={{ fontWeight: 700 }}
                            />
                          </TableCell>
                          <TableCell sx={{ fontWeight: 700 }}>
                            {sub.status === 'GRADED' ? `${sub.marksAwarded}/${asg.maxMarks}` : 'Pending'}
                          </TableCell>
                          <TableCell sx={{ textAlign: 'right' }}>
                            <Button
                              size="small"
                              variant="outlined"
                              startIcon={<Grade />}
                              onClick={() => {
                                setSelectedSubmission(sub);
                                setMarksAwarded(sub.marksAwarded || 90);
                                setFeedback(sub.feedback || '');
                                setGradeOpen(true);
                              }}
                              sx={{ borderRadius: 2 }}
                            >
                              Grade
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Card>
          ))}
        </Stack>
      )}

      {/* Create Assignment Dialog */}
      <Dialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4, p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>Create New Course Assignment</DialogTitle>
        <Box component="form" onSubmit={handleCreateSubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <FormControl fullWidth required>
              <InputLabel>Target Course</InputLabel>
              <Select
                value={createForm.courseId}
                label="Target Course"
                onChange={(e) => setCreateForm({ ...createForm, courseId: e.target.value })}
              >
                {courses.map((c) => (
                  <MenuItem key={c.id} value={c.id}>
                    {c.title}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              label="Assignment Title"
              required
              fullWidth
              value={createForm.title}
              onChange={(e) => setCreateForm({ ...createForm, title: e.target.value })}
              placeholder="e.g. Build a Full Stack REST API with Authentication"
            />

            <TextField
              label="Assignment Description / Instructions"
              required
              multiline
              rows={4}
              fullWidth
              value={createForm.description}
              onChange={(e) => setCreateForm({ ...createForm, description: e.target.value })}
              placeholder="Detailed guidelines, required dependencies, and submission criteria..."
            />

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  label="Maximum Marks"
                  type="number"
                  required
                  fullWidth
                  value={createForm.maxMarks}
                  onChange={(e) => setCreateForm({ ...createForm, maxMarks: e.target.value })}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label="Due Date"
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  value={createForm.dueDate}
                  onChange={(e) => setCreateForm({ ...createForm, dueDate: e.target.value })}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setCreateOpen(false)} sx={{ color: '#64748b' }}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" sx={{ px: 3, borderRadius: 2, fontWeight: 700 }}>
              Publish Assignment
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      {/* Grade Submission Dialog */}
      <Dialog
        open={gradeOpen}
        onClose={() => setGradeOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4, p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>
          Grade Student Submission
        </DialogTitle>
        <Box component="form" onSubmit={handleGradeSubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Box sx={{ p: 2, borderRadius: 2.5, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#0f172a' }}>
                  Student: {selectedSubmission?.student?.name} {selectedSubmission?.student?.email ? `(${selectedSubmission.student.email})` : ''}
                </Typography>
                <Chip
                  label={`Student ID: #${selectedSubmission?.student?.id || selectedSubmission?.studentId}`}
                  color="primary"
                  size="small"
                  sx={{ fontWeight: 800 }}
                />
              </Box>
              {selectedSubmission?.submissionText && (
                <Typography variant="body2" sx={{ mt: 1, color: '#475569', whiteSpace: 'pre-wrap' }}>
                  "{selectedSubmission.submissionText}"
                </Typography>
              )}
              {selectedSubmission?.fileUrl && (
                <Box sx={{ mt: 1.5 }}>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Attachment />}
                    component="a"
                    href={selectedSubmission.fileUrl.startsWith('http') ? selectedSubmission.fileUrl : `http://localhost:5000${selectedSubmission.fileUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700 }}
                  >
                    Open / Download Submitted File Attachment
                  </Button>
                </Box>
              )}
              {!selectedSubmission?.submissionText && !selectedSubmission?.fileUrl && (
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                  No notes or files attached with this submission.
                </Typography>
              )}
            </Box>

            <TextField
              label="Marks Awarded"
              type="number"
              required
              fullWidth
              value={marksAwarded}
              onChange={(e) => setMarksAwarded(e.target.value)}
            />

            <TextField
              label="Instructor Feedback"
              multiline
              rows={3}
              fullWidth
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="e.g. Excellent modular architecture and clean code structure!"
            />
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setGradeOpen(false)} sx={{ color: '#64748b' }}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" sx={{ px: 3, borderRadius: 2, fontWeight: 700 }}>
              Submit Grade
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
};

export default InstructorAssignmentsPage;
