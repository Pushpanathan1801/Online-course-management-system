import React, { useState, useEffect } from 'react';
import { useSearchParams, useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Card,
  Typography,
  TextField,
  Button,
  Alert,
  Divider,
  InputAdornment,
  IconButton,
  CircularProgress
} from '@mui/material';
import {
  Lock,
  VpnKey,
  CheckCircle,
  Visibility,
  VisibilityOff,
  ArrowBack
} from '@mui/icons-material';
import api from '../../services/api';

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const { token: routeToken } = useParams();
  const navigate = useNavigate();

  const queryToken = searchParams.get('token') || routeToken || '';
  const [token, setToken] = useState(queryToken);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [validatingToken, setValidatingToken] = useState(false);
  const [tokenUser, setTokenUser] = useState(null);
  const [tokenValidationError, setTokenValidationError] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // Sync token from URL query param or route param if changed
  useEffect(() => {
    const urlToken = searchParams.get('token') || routeToken || '';
    if (urlToken && urlToken !== token) {
      setToken(urlToken);
    }
  }, [searchParams, routeToken]);

  // Validate the reset token against backend authentication logic
  useEffect(() => {
    const trimmed = (token || '').trim();
    if (!trimmed) {
      setTokenUser(null);
      setTokenValidationError('');
      return;
    }

    let isMounted = true;
    const validateToken = async () => {
      setValidatingToken(true);
      setTokenValidationError('');
      try {
        const res = await api.get(`/auth/validate-reset-token/${encodeURIComponent(trimmed)}`);
        if (isMounted && res.data.success) {
          setTokenUser(res.data.user);
          setTokenValidationError('');
        }
      } catch (err) {
        if (isMounted) {
          setTokenUser(null);
          setTokenValidationError(
            err.response?.data?.message || 'Invalid or expired reset token.'
          );
        }
      } finally {
        if (isMounted) {
          setValidatingToken(false);
        }
      }
    };

    validateToken();

    return () => {
      isMounted = false;
    };
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!token.trim()) {
      setError('Please provide a valid reset token.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(newPassword)) {
      setError('Password must be at least 8 characters long, contain at least one uppercase letter and at least one number.');
      return;
    }

    setLoading(true);

    try {
      const res = await api.post('/auth/reset-password', {
        token: token.trim(),
        newPassword
      });

      if (res.data.success) {
        setSuccess('Password has been successfully updated! Redirecting to login...');
        setTimeout(() => navigate('/login'), 2200);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Password reset failed.');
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
        backgroundColor: '#f8fafc'
      }}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 4.5,
            boxShadow: '0 20px 40px rgba(15, 23, 42, 0.08)',
            backgroundColor: '#ffffff'
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Box
              sx={{
                width: 50,
                height: 50,
                borderRadius: 2.5,
                backgroundColor: '#eff6ff',
                color: '#2563eb',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 1.5
              }}
            >
              <VpnKey sx={{ fontSize: 30 }} />
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
              Reset Password
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Set a strong, new password for your existing registered account
            </Typography>
          </Box>

          {/* Token validation feedback */}
          {validatingToken && (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 2.5 }}>
              <CircularProgress size={18} />
              <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>
                Validating reset token...
              </Typography>
            </Box>
          )}

          {tokenUser && (
            <Alert severity="success" icon={<CheckCircle />} sx={{ mb: 2.5, borderRadius: 2 }}>
              Reset token verified for: <strong>{tokenUser.name}</strong> ({tokenUser.email})
            </Alert>
          )}

          {tokenValidationError && !validatingToken && (
            <Alert severity="warning" sx={{ mb: 2.5, borderRadius: 2 }}>
              {tokenValidationError}
            </Alert>
          )}

          {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}
          {success && <Alert severity="success" icon={<CheckCircle />} sx={{ mb: 3, borderRadius: 2 }}>{success}</Alert>}

          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              label="Reset Token"
              required
              fullWidth
              value={token}
              onChange={(e) => setToken(e.target.value)}
              helperText="Auto-filled from reset link or paste your demo token"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <VpnKey sx={{ color: '#94a3b8' }} />
                  </InputAdornment>
                )
              }}
            />

            <TextField
              label="New Password"
              type={showNewPassword ? 'text' : 'password'}
              required
              fullWidth
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              helperText="Min 8 chars, 1 uppercase letter, 1 number"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: '#94a3b8' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowNewPassword(!showNewPassword)} edge="end">
                      {showNewPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            <TextField
              label="Confirm New Password"
              type={showConfirmPassword ? 'text' : 'password'}
              required
              fullWidth
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: '#94a3b8' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end">
                      {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              sx={{ py: 1.5, borderRadius: 2.5, fontWeight: 700 }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Update Password'}
            </Button>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Box sx={{ textAlign: 'center' }}>
            <Button
              component={RouterLink}
              to="/login"
              startIcon={<ArrowBack />}
              sx={{ color: '#64748b', fontWeight: 600 }}
            >
              Back to Sign In
            </Button>
          </Box>
        </Card>
      </Container>
    </Box>
  );
};

export default ResetPasswordPage;
