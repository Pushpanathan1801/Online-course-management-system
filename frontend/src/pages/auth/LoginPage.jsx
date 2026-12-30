import React, { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Alert,
  Divider,
  Stack,
  InputAdornment,
  IconButton,
  CircularProgress,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  Menu,
  MenuItem,
  ListItemText,
  ListItemIcon,
  Avatar
} from '@mui/material';
import {
  Email,
  Lock,
  Visibility,
  VisibilityOff,
  School,
  Login as LoginIcon,
  Person,
  ArrowDropDown,
  CoPresent
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [instructorModalOpen, setInstructorModalOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const trimmedEmail = email.trim().toLowerCase();
      const res = await login(trimmedEmail, password);
      if (res.success) {
        // Navigate strictly based on role
        if (res.user.role === 'ADMIN' && res.user.email.toLowerCase().trim() === 'pushpanthansugan@gmail.com') {
          navigate('/admin/dashboard');
        } else if (res.user.role === 'INSTRUCTOR') {
          navigate('/instructor/dashboard');
        } else {
          navigate('/student/dashboard');
        }
      } else {
        setError(res.message || 'Login failed. Please check credentials.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  // Quick 1-Click Demo Login
  const handleQuickLogin = (demoEmail, demoPassword) => {
    const trimmed = demoEmail.trim().toLowerCase();
    setEmail(demoEmail);
    setPassword(demoPassword);
    login(trimmed, demoPassword)
      .then((res) => {
        if (res.success) {
          if (res.user.role === 'ADMIN' && res.user.email.toLowerCase().trim() === 'pushpanthansugan@gmail.com') {
            navigate('/admin/dashboard');
          } else if (res.user.role === 'INSTRUCTOR') {
            navigate('/instructor/dashboard');
          } else {
            navigate('/student/dashboard');
          }
        }
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Quick login failed.');
      });
  };

  return (
    <Box
      sx={{
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 6,
        backgroundColor: 'transparent'
      }}
    >
      <Container maxWidth="sm">
        <Card
          className="card-3d"
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 5,
            border: '1px solid rgba(37, 99, 235, 0.18)',
            boxShadow: '0 25px 50px -12px rgba(37, 99, 235, 0.15), 0 10px 25px -5px rgba(15, 23, 42, 0.05)',
            backgroundColor: '#ffffff'
          }}
        >
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: 3,
                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                mb: 1.5,
                boxShadow: '0 10px 20px rgba(37, 99, 235, 0.3)'
              }}
            >
              <School sx={{ fontSize: 32 }} />
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 850, color: '#0f172a', letterSpacing: '-0.5px' }}>
              Welcome Back
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, mt: 0.5 }}>
              Sign in to continue your learning and teaching journey
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2.5 }}>
              {error}
            </Alert>
          )}

          {/* Quick Demo Credentials Bar */}
          <Box
            sx={{
              p: 2.5,
              mb: 3,
              borderRadius: 3.5,
              backgroundColor: 'rgba(239, 246, 255, 0.7)',
              border: '1px solid rgba(37, 99, 235, 0.15)',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.04)'
            }}
          >
            <Typography variant="caption" sx={{ fontWeight: 750, color: '#1e40af', display: 'block', mb: 1.2, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              ⚡ 1-Click Instant Demo Login:
            </Typography>
            <Stack direction="row" spacing={1.2} flexWrap="wrap" useFlexGap>
              <Chip
                label="Admin Portal"
                size="medium"
                color="secondary"
                onClick={() => handleQuickLogin('pushpanthansugan@gmail.com', 'subin@143')}
                clickable
                sx={{ fontWeight: 750, borderRadius: 2, boxShadow: '0 4px 8px rgba(147, 51, 234, 0.25)' }}
              />
              <Chip
                label="Instructor Studio Demo"
                size="medium"
                color="primary"
                onClick={() => setInstructorModalOpen(true)}
                clickable
                sx={{ fontWeight: 750, borderRadius: 2, boxShadow: '0 4px 8px rgba(37, 99, 235, 0.25)' }}
              />
              <Chip
                label="Student Account Demo"
                size="medium"
                color="success"
                onClick={() => handleQuickLogin('student1@example.com', 'Student@123')}
                clickable
                sx={{ fontWeight: 750, borderRadius: 2, boxShadow: '0 4px 8px rgba(16, 185, 129, 0.25)' }}
              />
            </Stack>
          </Box>

          {/* Instructor Selection Modal */}
          <Dialog
            open={instructorModalOpen}
            onClose={() => setInstructorModalOpen(false)}
            maxWidth="xs"
            fullWidth
            PaperProps={{
              sx: {
                borderRadius: 4,
                p: 1,
                boxShadow: '0 20px 40px rgba(15, 23, 42, 0.2)'
              }
            }}
          >
            <DialogTitle sx={{ pb: 1, textAlign: 'center' }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2.5,
                  background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  mb: 1
                }}
              >
                <CoPresent sx={{ fontSize: 28 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>
                Select Instructor Account
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Choose an instructor demo profile to access their studio
              </Typography>
            </DialogTitle>
            <DialogContent sx={{ pt: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
              {/* Option 1: Pushpanathan.SM */}
              <Box
                onClick={() => {
                  setInstructorModalOpen(false);
                  handleQuickLogin('pushpanathan2007@gmail.com', 'Pushpanathan@2007');
                }}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  border: '1.5px solid #e2e8f0',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  backgroundColor: '#ffffff',
                  '&:hover': {
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.04)',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 6px 16px rgba(37, 99, 235, 0.12)'
                  }
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar
                    sx={{
                      bgcolor: '#2563eb',
                      width: 46,
                      height: 46,
                      fontWeight: 800,
                      fontSize: '1.1rem'
                    }}
                  >
                    P
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>
                      Pushpanathan.SM
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#475569', display: 'block', mt: 0.3, fontWeight: 500 }}>
                      pushpanathan2007@gmail.com
                    </Typography>
                    <Chip
                      label="Password: Pushpanathan@2007"
                      size="small"
                      sx={{
                        mt: 0.8,
                        height: 22,
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        backgroundColor: 'rgba(37, 99, 235, 0.08)',
                        color: '#1d4ed8'
                      }}
                    />
                  </Box>
                </Stack>
              </Box>

              {/* Option 2: Pradeep */}
              <Box
                onClick={() => {
                  setInstructorModalOpen(false);
                  handleQuickLogin('pradeep2006@gmail.com', 'Pradeep@2006');
                }}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  border: '1.5px solid #e2e8f0',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  backgroundColor: '#ffffff',
                  '&:hover': {
                    borderColor: '#0284c7',
                    backgroundColor: 'rgba(2, 132, 199, 0.04)',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 6px 16px rgba(2, 132, 199, 0.12)'
                  }
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar
                    sx={{
                      bgcolor: '#0284c7',
                      width: 46,
                      height: 46,
                      fontWeight: 800,
                      fontSize: '1.1rem'
                    }}
                  >
                    PR
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>
                      Pradeep
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#475569', display: 'block', mt: 0.3, fontWeight: 500 }}>
                      Pradeep2006@gmail.com
                    </Typography>
                    <Chip
                      label="Password: Pradeep@2006"
                      size="small"
                      sx={{
                        mt: 0.8,
                        height: 22,
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        backgroundColor: 'rgba(2, 132, 199, 0.08)',
                        color: '#0369a1'
                      }}
                    />
                  </Box>
                </Stack>
              </Box>
            </DialogContent>
          </Dialog>

          {/* Login Form */}
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              label="Email Address"
              type="email"
              required
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: '#94a3b8' }} />
                  </InputAdornment>
                )
              }}
            />

            <TextField
              label="Password"
              type={showPassword ? 'text' : 'password'}
              required
              fullWidth
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: '#94a3b8' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                component={RouterLink}
                to="/forgot-password"
                variant="text"
                size="small"
                sx={{ color: '#2563eb', fontWeight: 600 }}
              >
                Forgot Password?
              </Button>
            </Box>

            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              startIcon={<LoginIcon />}
              sx={{ py: 1.5, borderRadius: 2.5, fontWeight: 700, fontSize: '1rem' }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
            </Button>
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Register Link */}
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Don't have an account yet?{' '}
              <Button
                component={RouterLink}
                to="/register"
                variant="text"
                sx={{ color: '#2563eb', fontWeight: 700 }}
              >
                Create an Account
              </Button>
            </Typography>
          </Box>
        </Card>
      </Container>
    </Box>
  );
};

export default LoginPage;
