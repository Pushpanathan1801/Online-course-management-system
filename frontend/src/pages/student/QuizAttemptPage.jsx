import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Divider,
  Alert,
  LinearProgress,
  CircularProgress,
  Stack,
  Chip,
  Paper,
  Grid
} from '@mui/material';
import {
  CheckCircle,
  Cancel,
  ArrowBack,
  HelpOutline,
  EmojiEvents,
  Language
} from '@mui/icons-material';
import api from '../../services/api';
import confetti from 'canvas-confetti';
import { useLanguage } from '../../context/LanguageContext';

const QuizAttemptPage = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { selectedLanguage, setSelectedLanguage, currentLangObj, supportedLanguages, t } = useLanguage();

  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({}); // { questionId: optionId }
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/quizzes/${quizId}`)
      .then((res) => {
        if (res.data.success) {
          setQuiz(res.data.quiz);
        }
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Failed to load quiz questions.');
      })
      .finally(() => setLoading(false));
  }, [quizId]);

  const handleSelectOption = (questionId, optionId) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId
    }));
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      setError('');

      const res = await api.post(`/quizzes/${quizId}/submit`, { answers });
      if (res.data.success) {
        setResult(res.data.result);
        if (res.data.result.isPassed) {
          confetti({ particleCount: 100, spread: 70 });
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error submitting quiz.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !quiz) {
    return (
      <Container maxWidth="md" sx={{ py: 6, textAlign: 'center' }}>
        <Alert severity="error" sx={{ mb: 3 }}>{error || 'Quiz not found.'}</Alert>
        <Button component={RouterLink} to="/student/quizzes" variant="contained">
          Back to Quizzes
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1.5 }}>
        <Button
          component={RouterLink}
          to={quiz ? `/student/learn/${quiz.course.id}` : '/student/quizzes'}
          startIcon={<ArrowBack />}
          sx={{ color: '#64748b' }}
        >
          Back to Course
        </Button>

        {/* Quick Language Toggle */}
        <Stack direction="row" spacing={0.8} alignItems="center">
          <Language sx={{ color: '#2563eb', fontSize: 20 }} />
          {supportedLanguages.map((lang) => (
            <Chip
              key={lang.code}
              label={`${lang.flag} ${lang.nativeName}`}
              size="small"
              onClick={() => setSelectedLanguage(lang.code)}
              color={selectedLanguage === lang.code ? 'primary' : 'default'}
              variant={selectedLanguage === lang.code ? 'filled' : 'outlined'}
              clickable
              sx={{ fontWeight: selectedLanguage === lang.code ? 800 : 500 }}
            />
          ))}
        </Stack>
      </Box>

      {/* Helpful Assessment Guideline Banner in Selected Language */}
      <Alert
        severity="info"
        sx={{
          mb: 3,
          borderRadius: 2.5,
          fontWeight: 600,
          backgroundColor: '#eff6ff',
          borderColor: '#bfdbfe',
          '& .MuiAlert-message': { width: '100%' }
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e40af' }}>
            {selectedLanguage === 'ta' && '🎯 தேர்ச்சி பெற குறைந்தது 70% மதிப்பெண் பெறவும். இந்த வினாடி வினாவை முடித்து உங்களது அதிகாரப்பூர்வ சான்றிதழைப் பெறுங்கள்!'}
            {selectedLanguage === 'ml' && '🎯 കോഴ്‌സ് പൂർത്തിയാക്കി സർട്ടിഫിക്കറ്റ് നേടാൻ കുറഞ്ഞത് 70% മാർക്ക് ആവശ്യമാണ്. ശ്രദ്ധയോടെ ഉത്തരങ്ങൾ നൽകുക!'}
            {selectedLanguage === 'hi' && '🎯 कोर्स पूरा करके प्रमाणपत्र प्राप्त करने के लिए कम से कम 70% अंक आवश्यक हैं। ध्यानपूर्वक उत्तर दें!'}
            {selectedLanguage === 'en' && '🎯 Score at least 70% to pass this assessment and complete your course certification!'}
          </Typography>
          <Chip
            size="small"
            label={`${quiz.passingScore || 70}% Passing Criteria`}
            color="primary"
            sx={{ fontWeight: 800 }}
          />
        </Box>
      </Alert>

      {/* QUIZ RESULT REPORT */}
      {result ? (
        <Card sx={{ p: { xs: 3, sm: 5 }, borderRadius: 4, backgroundColor: '#ffffff', border: '1px solid #e2e8f0' }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box
              sx={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                backgroundColor: result.isPassed ? '#dcfce7' : '#fee2e2',
                color: result.isPassed ? '#15803d' : '#b91c1c',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 2
              }}
            >
              {result.isPassed ? <EmojiEvents sx={{ fontSize: 36 }} /> : <Cancel sx={{ fontSize: 36 }} />}
            </Box>

            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a', mb: 1 }}>
              {result.isPassed ? 'Congratulations! You Passed!' : 'Quiz Completed - Needs Practice'}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Review your assessment breakdown and question explanations below.
            </Typography>
          </Box>

          {/* Results Summary Box */}
          <Paper elevation={0} sx={{ p: 3, mb: 4, borderRadius: 3, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
            <Grid container spacing={3} textAlign="center">
              <Grid item xs={6} sm={2.4}>
                <Typography variant="caption" color="text.secondary">Total Questions</Typography>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>{result.totalQuestions}</Typography>
              </Grid>
              <Grid item xs={6} sm={2.4}>
                <Typography variant="caption" color="text.secondary">Correct Answers</Typography>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#10b981' }}>{result.correctAnswers}</Typography>
              </Grid>
              <Grid item xs={6} sm={2.4}>
                <Typography variant="caption" color="text.secondary">Wrong Answers</Typography>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#ef4444' }}>{result.wrongAnswers}</Typography>
              </Grid>
              <Grid item xs={6} sm={2.4}>
                <Typography variant="caption" color="text.secondary">Your Score</Typography>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#2563eb' }}>{result.score}/{result.totalMarks}</Typography>
              </Grid>
              <Grid item xs={12} sm={2.4}>
                <Typography variant="caption" color="text.secondary">Final Result</Typography>
                <Chip
                  label={`${result.percentage}% • ${result.isPassed ? 'PASS' : 'FAIL'}`}
                  color={result.isPassed ? 'success' : 'error'}
                  sx={{ fontWeight: 800, mt: 0.5 }}
                />
              </Grid>
            </Grid>
          </Paper>
          {result.courseCompletion && (() => {
            const cc = result.courseCompletion;
            const bd = cc.breakdown || {};
            const lessonsScore = bd.lessonsScore ?? 0;
            const mcqScore = bd.mcqScore ?? 0;
            const submittedScore = bd.assignmentSubmittedScore ?? 0;
            const gradedScore = bd.assignmentGradedScore ?? 0;
            return (
              <Box sx={{ mb: 3 }}>
                {cc.isComplete ? (
                  <Alert severity="success" sx={{ mb: 2, fontWeight: 700 }}>
                    🎓 Course 100% complete! Your certificate is now available in My Certificates.
                  </Alert>
                ) : (
                  <Alert severity={result.isPassed ? 'info' : 'warning'} sx={{ mb: 2, fontWeight: 700 }}>
                    {result.isPassed
                      ? '✅ MCQ passed! Continue to submit the assignment to unlock your certificate.'
                      : '⚠️ MCQ not passed yet (need ≥70%). Retake the quiz to add 10% to your progress.'}
                  </Alert>
                )}
                <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3, border: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1.5, color: '#0f172a' }}>
                    📊 Your Course Progress Breakdown ({cc.progressPercentage}% / 100%)
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={cc.progressPercentage}
                    sx={{ height: 10, borderRadius: 5, mb: 2 }}
                  />
                  <Grid container spacing={1}>
                    {[
                      { label: 'Course Videos', score: lessonsScore, max: 70, done: lessonsScore >= 70 },
                      { label: 'MCQ / Quiz', score: mcqScore, max: 10, done: mcqScore >= 10 },
                      { label: 'Assignment Submitted', score: submittedScore, max: 10, done: submittedScore >= 10 },
                      { label: 'Instructor Graded', score: gradedScore, max: 10, done: gradedScore >= 10 }
                    ].map((step) => (
                      <Grid item xs={12} sm={6} key={step.label}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {step.done
                            ? <CheckCircle sx={{ color: '#16a34a', fontSize: 18 }} />
                            : <Cancel sx={{ color: '#94a3b8', fontSize: 18 }} />}
                          <Typography variant="body2" sx={{ fontWeight: step.done ? 700 : 400, color: step.done ? '#15803d' : '#475569' }}>
                            {step.label}: <strong>{step.score}/{step.max}%</strong>
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                  {!cc.isComplete && (
                    <Typography variant="caption" sx={{ display: 'block', mt: 1.5, color: '#64748b', fontStyle: 'italic' }}>
                      Complete all pending steps above to reach 100% and unlock your Certificate of Completion.
                    </Typography>
                  )}
                </Paper>
              </Box>
            );
          })()}

          {/* Detailed Question Review */}
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
            Detailed Answers Review
          </Typography>
          <Stack spacing={2.5} sx={{ mb: 4 }}>
            {result.questionResults?.map((q, idx) => (
              <Box
                key={q.questionId}
                sx={{
                  p: 2.5,
                  borderRadius: 3,
                  border: `1px solid ${q.isCorrect ? '#86efac' : '#fca5a5'}`,
                  backgroundColor: q.isCorrect ? '#f0fdf4' : '#fef2f2'
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  {q.isCorrect ? (
                    <CheckCircle sx={{ color: '#10b981', fontSize: 20 }} />
                  ) : (
                    <Cancel sx={{ color: '#ef4444', fontSize: 20 }} />
                  )}
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    Question {idx + 1}: {q.questionText}
                  </Typography>
                </Box>
                {q.explanation && (
                  <Typography variant="body2" sx={{ color: '#475569', mt: 1, fontStyle: 'italic' }}>
                    💡 Explanation: {q.explanation}
                  </Typography>
                )}
              </Box>
            ))}
          </Stack>

          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
            <Button
              variant="outlined"
              onClick={() => {
                setResult(null);
                setAnswers({});
              }}
              sx={{ borderRadius: 2 }}
            >
              Try Again
            </Button>
            <Button
              component={RouterLink}
              to={`/student/learn/${quiz.course.id}`}
              variant="contained"
              sx={{ borderRadius: 2 }}
            >
              Return to Course
            </Button>
          </Box>
        </Card>
      ) : (
        /* QUIZ TAKING INTERFACE */
        <Card sx={{ p: { xs: 3, sm: 5 }, borderRadius: 4, backgroundColor: '#ffffff', border: '1px solid #e2e8f0' }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="caption" sx={{ color: '#2563eb', fontWeight: 700, textTransform: 'uppercase' }}>
              {quiz.course?.title}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a', mb: 1 }}>
              {quiz.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Passing Score: At least 70% • Total Questions: {quiz.questions?.length || 0}
            </Typography>
          </Box>

          <Divider sx={{ mb: 4 }} />

          {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

          <Stack spacing={4} sx={{ mb: 5 }}>
            {quiz.questions?.map((q, idx) => (
              <Box key={q.id} sx={{ p: 2.5, borderRadius: 3, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0f172a', mb: 2 }}>
                  {idx + 1}. {q.questionText}
                </Typography>

                <RadioGroup
                  value={answers[q.id] || ''}
                  onChange={(e) => handleSelectOption(q.id, parseInt(e.target.value))}
                >
                  {q.options?.map((opt) => (
                    <FormControlLabel
                      key={opt.id}
                      value={opt.id}
                      control={<Radio size="small" />}
                      label={opt.optionText}
                      sx={{
                        p: 1,
                        my: 0.5,
                        borderRadius: 2,
                        backgroundColor: answers[q.id] === opt.id ? '#eff6ff' : '#ffffff',
                        border: answers[q.id] === opt.id ? '1px solid #2563eb' : '1px solid #e2e8f0',
                        mr: 0
                      }}
                    />
                  ))}
                </RadioGroup>
              </Box>
            ))}
          </Stack>

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
            <Button
              component={RouterLink}
              to={`/student/learn/${quiz.course.id}`}
              variant="text"
              sx={{ color: '#64748b' }}
            >
              {selectedLanguage === 'ta' ? 'படிப்பிற்குத் திரும்புக' : selectedLanguage === 'ml' ? 'കോഴ്‌സിലേക്ക് മടങ്ങുക' : selectedLanguage === 'hi' ? 'कोर्स पर वापस जाएँ' : 'Return to Course'}
            </Button>
            <Button
              variant="contained"
              size="large"
              onClick={handleSubmit}
              disabled={submitting || Object.keys(answers).length === 0}
              sx={{ px: 4, py: 1.2, borderRadius: 2.5, fontWeight: 700 }}
            >
              {submitting ? <CircularProgress size={24} color="inherit" /> : (
                selectedLanguage === 'ta' ? 'வினாடி வினாவைச் சமர்ப்பிக்கவும்' :
                selectedLanguage === 'ml' ? 'ക്വിസ് സമർപ്പിക്കുക' :
                selectedLanguage === 'hi' ? 'क्विज़ जमा करें' :
                'Submit Quiz'
              )}
            </Button>
          </Box>
        </Card>
      )}
    </Container>
  );
};

export default QuizAttemptPage;
