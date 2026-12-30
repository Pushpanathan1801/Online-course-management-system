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
  Grid,
  InputAdornment,
  IconButton,
  CircularProgress,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormLabel,
  FormControl
} from '@mui/material';
import {
  Person,
  Email,
  Phone,
  Lock,
  Visibility,
  VisibilityOff,
  School,
  HowToReg
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, login } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'STUDENT'
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = formData.email.trim().toLowerCase();

    // If Admin email is entered on Register page, directly authenticate and open Admin Dashboard without showing "Email already exists"
    if (trimmedEmail === 'pushpanthansugan@gmail.com') {
      setLoading(true);
      try {
        const res = await login(trimmedEmail, formData.password);
        if (res.success && res.user.role === 'ADMIN') {
          navigate('/admin/dashboard');
          return;
        } else {
          setError(res.message || 'Invalid admin password.');
          setLoading(false);
          return;
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Invalid admin password. Please enter the correct admin password.');
        setLoading(false);
        return;
      }
    }

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(formData.password)) {
      setError('Password must be at least 8 characters long, contain at least one uppercase letter and at least one number.');
      return;
    }

    setLoading(true);

    try {
      const res = await register(formData);
      if (res.success) {
        if (res.user.role === 'ADMIN') navigate('/admin/dashboard');
        else if (res.user.role === 'INSTRUCTOR') navigate('/instructor/dashboard');
        else navigate('/student/dashboard');
      } else {
        setError(res.message || 'Registration failed.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please check your details.');
    } finally {
      setLoading(false);
    }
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
          <Box sx={{ textAlign: 'center', mb: 3.5 }}>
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
              Create Your Account
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, mt: 0.5 }}>
              Join EduPortal to learn, explore courses, or start teaching
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2.5 }}>
              {error}
            </Alert>
          )}

          {/* Registration Form */}
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Full Name / Admin Name"
              name="name"
              required
              fullWidth
              value={formData.name}
              onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person sx={{ color: '#94a3b8' }} />
                  </InputAdornment>
                )
              }}
            />

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Email Address / Username"
                  name="email"
                  type="email"
                  required
                  fullWidth
                  value={formData.email}
                  onChange={handleChange}
                  InputProps={{
                    startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: '#94a3b8' }} />
                  </InputAdornment>
                )
              }}
            />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Phone Number"
                  name="phone"
                  fullWidth
                  value={formData.phone}
                  onChange={handleChange}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Phone sx={{ color: '#94a3b8' }} />
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
            </Grid>

            {/* Role Selection */}
            <FormControl component="fieldset" sx={{ mt: 1 }}>
              <FormLabel component="legend" sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#334155' }}>
                Account Role:
              </FormLabel>
              <RadioGroup
                row
                name="role"
                value={formData.role}
                onChange={handleChange}
                sx={{ mt: 0.5, gap: 1 }}
              >
                <FormControlLabel value="STUDENT" control={<Radio size="small" />} label="Student (Learn)" />
                <FormControlLabel value="INSTRUCTOR" control={<Radio size="small" />} label="Instructor (Teach)" />
              </RadioGroup>
            </FormControl>

            <TextField
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              required
              fullWidth
              value={formData.password}
              onChange={handleChange}
              helperText="Min 8 chars, 1 uppercase letter, 1 number"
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

            <TextField
              label="Confirm Password"
              name="confirmPassword"
              type={showPassword ? 'text' : 'password'}
              required
              fullWidth
              value={formData.confirmPassword}
              onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: '#94a3b8' }} />
                  </InputAdornment>
                )
              }}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              startIcon={<HowToReg />}
              sx={{ py: 1.5, mt: 1, borderRadius: 2.5, fontWeight: 700, fontSize: '1rem' }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Account'}
            </Button>
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Login Link */}
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Already have an account?{' '}
              <Button
                component={RouterLink}
                to="/login"
                variant="text"
                sx={{ color: '#2563eb', fontWeight: 700 }}
              >
                Sign In
              </Button>
            </Typography>
          </Box>
        </Card>
      </Container>
    </Box>
  );
};

export default RegisterPage;
