import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  TextField,
  Divider,
  Alert,
  CircularProgress,
  Avatar
} from '@mui/material';
import {
  CreditCard,
  AccountBalance,
  QrCode2,
  CheckCircle,
  Security
} from '@mui/icons-material';
import api from '../../services/api';

const MockCheckoutModal = ({ open, course, onClose, onSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState('Card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('123');
  const [upiId, setUpiId] = useState('student@okbank');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!course) return null;

  const handleProcessPayment = async () => {
    try {
      setLoading(true);
      setError('');

      const res = await api.post('/payments/process-mock', {
        courseId: course.id,
        paymentMethod
      });

      if (res.data.success) {
        if (onSuccess) onSuccess(res.data);
        onClose();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Payment processing failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          p: 1
        }
      }}
    >
      <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>
        Secure Course Checkout
      </DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {/* Course Summary Box */}
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            p: 2,
            borderRadius: 3,
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            mb: 3
          }}
        >
          <Avatar
            variant="rounded"
            src={course.thumbnail}
            sx={{ width: 70, height: 70, borderRadius: 2 }}
          />
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0f172a' }}>
              {course.title}
            </Typography>
            <Typography variant="caption" sx={{ color: '#64748b' }}>
              Instructor: {course.instructor?.name || 'Lead Instructor'}
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#2563eb', mt: 0.5 }}>
              {course.isFree || parseFloat(course.price) === 0
                ? 'FREE'
                : `$${parseFloat(course.price).toFixed(2)}`}
            </Typography>
          </Box>
        </Box>

        {/* Payment Method Selector */}
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5 }}>
          Select Payment Method
        </Typography>

        <RadioGroup
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          sx={{ mb: 3 }}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' },
              gap: 1.5
            }}
          >
            {/* Card */}
            <Box
              onClick={() => setPaymentMethod('Card')}
              sx={{
                p: 1.5,
                borderRadius: 2.5,
                border: paymentMethod === 'Card' ? '2px solid #2563eb' : '1px solid #e2e8f0',
                backgroundColor: paymentMethod === 'Card' ? '#eff6ff' : '#ffffff',
                cursor: 'pointer',
                textAlign: 'center'
              }}
            >
              <CreditCard sx={{ color: paymentMethod === 'Card' ? '#2563eb' : '#64748b' }} />
              <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.5 }}>
                Card
              </Typography>
            </Box>

            {/* UPI */}
            <Box
              onClick={() => setPaymentMethod('UPI')}
              sx={{
                p: 1.5,
                borderRadius: 2.5,
                border: paymentMethod === 'UPI' ? '2px solid #2563eb' : '1px solid #e2e8f0',
                backgroundColor: paymentMethod === 'UPI' ? '#eff6ff' : '#ffffff',
                cursor: 'pointer',
                textAlign: 'center'
              }}
            >
              <QrCode2 sx={{ color: paymentMethod === 'UPI' ? '#2563eb' : '#64748b' }} />
              <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.5 }}>
                UPI / QR
              </Typography>
            </Box>

            {/* NetBanking */}
            <Box
              onClick={() => setPaymentMethod('NetBanking')}
              sx={{
                p: 1.5,
                borderRadius: 2.5,
                border: paymentMethod === 'NetBanking' ? '2px solid #2563eb' : '1px solid #e2e8f0',
                backgroundColor: paymentMethod === 'NetBanking' ? '#eff6ff' : '#ffffff',
                cursor: 'pointer',
                textAlign: 'center'
              }}
            >
              <AccountBalance sx={{ color: paymentMethod === 'NetBanking' ? '#2563eb' : '#64748b' }} />
              <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.5 }}>
                Net Banking
              </Typography>
            </Box>
          </Box>
        </RadioGroup>

        {/* Method inputs */}
        {paymentMethod === 'Card' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Card Number"
              size="small"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              fullWidth
            />
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                label="Expires"
                size="small"
                value={cardExpiry}
                onChange={(e) => setCardExpiry(e.target.value)}
                fullWidth
              />
              <TextField
                label="CVC"
                size="small"
                value={cardCvc}
                onChange={(e) => setCardCvc(e.target.value)}
                fullWidth
              />
            </Box>
          </Box>
        )}

        {paymentMethod === 'UPI' && (
          <Box>
            <TextField
              label="UPI ID / VPA"
              size="small"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="username@bank"
              fullWidth
              helperText="Simulated UPI payment verification"
            />
          </Box>
        )}

        {paymentMethod === 'NetBanking' && (
          <Box sx={{ p: 2, borderRadius: 2, backgroundColor: '#f8fafc', textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Simulated Instant Net Banking Gateway for demo enrollments.
            </Typography>
          </Box>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2.5, color: '#059669' }}>
          <Security sx={{ fontSize: 18 }} />
          <Typography variant="caption" sx={{ fontWeight: 600 }}>
            256-bit SSL encrypted mock payment test environment
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button onClick={onClose} disabled={loading} sx={{ color: '#64748b' }}>
          Cancel
        </Button>
        <Button
          onClick={handleProcessPayment}
          variant="contained"
          disabled={loading}
          sx={{ px: 3, py: 1, minWidth: 150 }}
        >
          {loading ? (
            <CircularProgress size={22} color="inherit" />
          ) : (
            `Pay $${parseFloat(course.price || 0).toFixed(2)} & Enroll`
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default MockCheckoutModal;
