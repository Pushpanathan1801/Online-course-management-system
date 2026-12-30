import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  InputAdornment,
  Alert,
  CircularProgress,
  Chip,
  Divider,
  Grid
} from '@mui/material';
import {
  VerifiedUser,
  Search,
  CheckCircle,
  ErrorOutline,
  School,
  CalendarToday,
  Person,
  WorkspacePremium
} from '@mui/icons-material';
import api from '../../services/api';

const CertificateVerifyPage = () => {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('id') || '';

  const [certificateId, setCertificateId] = useState(initialId);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleVerify = async (e) => {
    if (e) e.preventDefault();
    if (!certificateId.trim()) return;

    try {
      setLoading(true);
      setError('');
      setResult(null);

      const res = await api.get(`/certificates/verify/${encodeURIComponent(certificateId.trim())}`);
      if (res.data.success) {
        setResult(res.data.certificate);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Certificate verification failed or invalid certificate ID.');
    } finally {
      setLoading(false);
    }
  };

  // Auto verify if ID provided in query
  React.useEffect(() => {
    if (initialId) {
      handleVerify();
    }
  }, [initialId]);

  return (
    <Box sx={{ py: 8, backgroundColor: 'transparent', minHeight: '80vh' }}>
      <Container maxWidth="md">
        <Box
          sx={{
            textAlign: 'center',
            mb: 6,
            p: { xs: 3, md: 4.5 },
            borderRadius: 5,
            background: 'radial-gradient(ellipse at 50% 0%, rgba(37, 99, 235, 0.12) 0%, rgba(255, 255, 255, 0.9) 70%, #ffffff 100%)',
            border: '1px solid rgba(37, 99, 235, 0.15)',
            boxShadow: '0 15px 35px rgba(37, 99, 235, 0.08)'
          }}
        >
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: 3.5,
              background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 2,
              boxShadow: '0 8px 20px rgba(37, 99, 235, 0.3)'
            }}
          >
            <VerifiedUser sx={{ fontSize: 34 }} />
          </Box>
          <Typography variant="h3" sx={{ fontWeight: 850, mb: 1.5, color: '#0f172a', letterSpacing: '-0.5px' }}>
            Verify Certificate
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>
            Enter the unique Certificate ID to verify the authenticity and completion status of an EduPortal credential.
          </Typography>
        </Box>

        {/* Search input card */}
        <Card
          className="card-3d"
          sx={{
            p: 3.5,
            borderRadius: 4.5,
            mb: 4,
            backgroundColor: '#ffffff',
            border: '1px solid rgba(37, 99, 235, 0.18)',
            boxShadow: '0 15px 35px rgba(37, 99, 235, 0.08)'
          }}
        >
          <Box component="form" onSubmit={handleVerify} sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="e.g. CERT-2026-WD-847291"
              value={certificateId}
              onChange={(e) => setCertificateId(e.target.value)}
              sx={{ flexGrow: 1, '& .MuiOutlinedInput-root': { borderRadius: 2.5, backgroundColor: '#f8fafc' } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: '#2563eb' }} />
                  </InputAdornment>
                )
              }}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading || !certificateId.trim()}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2.5,
                fontWeight: 750,
                backgroundColor: '#2563eb',
                boxShadow: '0 6px 16px rgba(37, 99, 235, 0.25)',
                '&:hover': { backgroundColor: '#1d4ed8' }
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Verify Status'}
            </Button>
          </Box>

          <Box sx={{ mt: 2 }}>
            <Typography variant="caption" color="text.secondary">
              Demo sample IDs to test:{' '}
              <span
                style={{ color: '#2563eb', cursor: 'pointer', fontWeight: 600 }}
                onClick={() => setCertificateId('CERT-2026-WD-847291')}
              >
                CERT-2026-WD-847291
              </span>
            </Typography>
          </Box>
        </Card>

        {/* Error message */}
        {error && (
          <Alert severity="error" icon={<ErrorOutline />} sx={{ borderRadius: 3, mb: 4 }}>
            {error}
          </Alert>
        )}

        {/* Success Verification Card */}
        {result && (
          <Card
            sx={{
              p: { xs: 3, sm: 5 },
              borderRadius: 4,
              backgroundColor: '#ffffff',
              border: '2px solid #10b981',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
              <CheckCircle sx={{ color: '#10b981', fontSize: 32 }} />
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#0f172a' }}>
                  Certificate Verified
                </Typography>
                <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 700, textTransform: 'uppercase' }}>
                  Official Record Confirmed
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ mb: 3 }} />

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">
                  Student Name
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a' }}>
                  {result.studentName}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">
                  Course Completed
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#2563eb' }}>
                  {result.courseTitle}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">
                  Course Instructor
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: '#334155' }}>
                  {result.instructorName}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">
                  Issue Date
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: '#334155' }}>
                  {new Date(result.issueDate).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">
                  Certificate ID
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#64748b' }}>
                  {result.certificateId}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">
                  Issuing Organization
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#0f172a' }}>
                  EduPortal Online Academy
                </Typography>
              </Grid>
            </Grid>
          </Card>
        )}
      </Container>
    </Box>
  );
};

export default CertificateVerifyPage;
