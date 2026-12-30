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
  Radio,
  FormControlLabel,
  RadioGroup,
  IconButton,
  Alert,
  CircularProgress,
  Stack,
  Divider
} from '@mui/material';
import {
  AddCircleOutline,
  Quiz,
  DeleteOutline,
  Add,
  CheckCircleOutline
} from '@mui/icons-material';
import api from '../../services/api';

const InstructorQuizzesPage = () => {
  const [courses, setCourses] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [createOpen, setCreateOpen] = useState(false);
  const [toast, setToast] = useState('');

  // Quiz Builder state
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [passingScore, setPassingScore] = useState(70);
  const [timeLimit, setTimeLimit] = useState(15);
  const [questions, setQuestions] = useState([
    {
      questionText: '',
      marks: 1,
      explanation: '',
      options: [
        { optionText: '', isCorrect: true },
        { optionText: '', isCorrect: false }
      ]
    }
  ]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const coursesRes = await api.get('/courses');
      if (coursesRes.data.success) {
        const cList = coursesRes.data.courses || [];
        setCourses(cList);
        if (cList.length > 0) setSelectedCourseId(cList[0].id);

        const allQ = [];
        for (const c of cList) {
          try {
            const qRes = await api.get(`/quizzes/course/${c.id}`);
            if (qRes.data.success) {
              qRes.data.quizzes.forEach((q) => allQ.push({ ...q, courseTitle: c.title }));
            }
          } catch (e) {}
        }
        setQuizzes(allQ);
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

  const handleAddQuestion = () => {
    setQuestions([
      ...questions,
      {
        questionText: '',
        marks: 1,
        explanation: '',
        options: [
          { optionText: '', isCorrect: true },
          { optionText: '', isCorrect: false }
        ]
      }
    ]);
  };

  const handleRemoveQuestion = (idx) => {
    setQuestions(questions.filter((_, i) => i !== idx));
  };

  const handleQuestionTextChange = (idx, text) => {
    const updated = [...questions];
    updated[idx].questionText = text;
    setQuestions(updated);
  };

  const handleOptionTextChange = (qIdx, optIdx, text) => {
    const updated = [...questions];
    updated[qIdx].options[optIdx].optionText = text;
    setQuestions(updated);
  };

  const handleSetCorrectOption = (qIdx, optIdx) => {
    const updated = [...questions];
    updated[qIdx].options = updated[qIdx].options.map((opt, i) => ({
      ...opt,
      isCorrect: i === optIdx
    }));
    setQuestions(updated);
  };

  const handleAddOption = (qIdx) => {
    const updated = [...questions];
    updated[qIdx].options.push({ optionText: '', isCorrect: false });
    setQuestions(updated);
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/quizzes', {
        courseId: parseInt(selectedCourseId),
        title,
        description,
        passingScore: parseInt(passingScore),
        timeLimitMinutes: parseInt(timeLimit),
        questions
      });

      if (res.data.success) {
        setToast('Quiz created successfully!');
        setCreateOpen(false);
        setTitle('');
        setDescription('');
        fetchData();
      }
    } catch (err) {
      console.error('Create quiz error', err);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
            Course Quizzes & Assessments
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Author and manage multiple-choice evaluations for your students.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddCircleOutline />}
          onClick={() => setCreateOpen(true)}
          sx={{ py: 1.2, px: 3, borderRadius: 2.5, fontWeight: 700 }}
        >
          Create Quiz
        </Button>
      </Box>

      {toast && <Alert severity="success" sx={{ mb: 3 }} onClose={() => setToast('')}>{toast}</Alert>}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : quizzes.length === 0 ? (
        <Card sx={{ p: 6, textAlign: 'center', borderRadius: 4, backgroundColor: '#ffffff' }}>
          <Quiz sx={{ fontSize: 60, color: '#cbd5e1', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
            No quizzes authored yet
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Create automated assessments to test student mastery.
          </Typography>
          <Button variant="contained" onClick={() => setCreateOpen(true)}>
            Create Quiz
          </Button>
        </Card>
      ) : (
        <Grid container spacing={3.5}>
          {quizzes.map((q) => (
            <Grid item xs={12} md={6} key={q.id}>
              <Card sx={{ p: 3.5, borderRadius: 3.5, backgroundColor: '#ffffff', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Typography variant="caption" sx={{ color: '#2563eb', fontWeight: 700, textTransform: 'uppercase' }}>
                  {q.courseTitle}
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a', mb: 1 }}>
                  {q.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2, flexGrow: 1 }}>
                  {q.description || 'Assessment covering fundamental course concepts.'}
                </Typography>

                <Box sx={{ display: 'flex', gap: 2, color: '#64748b', fontSize: '0.85rem', pt: 2, borderTop: '1px solid #f1f5f9' }}>
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>
                    {q._count?.questions || 0} Questions
                  </Typography>
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>
                    Passing: {q.passingScore}%
                  </Typography>
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>
                    {q._count?.attempts || 0} Student Attempts
                  </Typography>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Dynamic Quiz Builder Dialog */}
      <Dialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4, p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>Create New Course Quiz</DialogTitle>
        <Box component="form" onSubmit={handleCreateSubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, maxHeight: '75vh', overflowY: 'auto' }}>
            <FormControl fullWidth required>
              <InputLabel>Course</InputLabel>
              <Select
                value={selectedCourseId}
                label="Course"
                onChange={(e) => setSelectedCourseId(e.target.value)}
              >
                {courses.map((c) => (
                  <MenuItem key={c.id} value={c.id}>
                    {c.title}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              label="Quiz Title"
              required
              fullWidth
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Modern JavaScript & React Fundamentals Quiz"
            />

            <TextField
              label="Description"
              fullWidth
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  label="Passing Score (%)"
                  type="number"
                  fullWidth
                  value={passingScore}
                  onChange={(e) => setPassingScore(e.target.value)}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label="Time Limit (Minutes)"
                  type="number"
                  fullWidth
                  value={timeLimit}
                  onChange={(e) => setTimeLimit(e.target.value)}
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: 1 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                Questions ({questions.length})
              </Typography>
              <Button startIcon={<Add />} onClick={handleAddQuestion} size="small" variant="outlined">
                Add Question
              </Button>
            </Box>

            {/* Questions List */}
            <Stack spacing={3}>
              {questions.map((q, qIdx) => (
                <Box
                  key={qIdx}
                  sx={{
                    p: 2.5,
                    borderRadius: 3,
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0'
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      Question #{qIdx + 1}
                    </Typography>
                    {questions.length > 1 && (
                      <IconButton size="small" color="error" onClick={() => handleRemoveQuestion(qIdx)}>
                        <DeleteOutline fontSize="small" />
                      </IconButton>
                    )}
                  </Box>

                  <TextField
                    label="Question Text"
                    required
                    fullWidth
                    size="small"
                    value={q.questionText}
                    onChange={(e) => handleQuestionTextChange(qIdx, e.target.value)}
                    sx={{ mb: 2 }}
                  />

                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#475569', display: 'block', mb: 1 }}>
                    Options (Select radio button for the correct answer):
                  </Typography>

                  <Stack spacing={1} sx={{ mb: 2 }}>
                    {q.options.map((opt, optIdx) => (
                      <Box key={optIdx} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Radio
                          checked={opt.isCorrect}
                          onChange={() => handleSetCorrectOption(qIdx, optIdx)}
                          size="small"
                        />
                        <TextField
                          placeholder={`Option ${optIdx + 1}`}
                          required
                          fullWidth
                          size="small"
                          value={opt.optionText}
                          onChange={(e) => handleOptionTextChange(qIdx, optIdx, e.target.value)}
                        />
                      </Box>
                    ))}
                  </Stack>

                  <Button size="small" startIcon={<Add />} onClick={() => handleAddOption(qIdx)}>
                    Add Option Choice
                  </Button>
                </Box>
              ))}
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setCreateOpen(false)} sx={{ color: '#64748b' }}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" sx={{ px: 3, borderRadius: 2, fontWeight: 700 }}>
              Publish Quiz
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
};

export default InstructorQuizzesPage;
