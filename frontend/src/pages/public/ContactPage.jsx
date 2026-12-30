import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Alert,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import {
  Email,
  Phone,
  LocationOn,
  ExpandMore,
  Send,
  CheckCircleOutline
} from '@mui/icons-material';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  const faqs = [
    {
      q: 'How does course enrollment work?',
      a: 'Browse any course, click "Enroll Now", and complete the streamlined checkout. Free courses provide instant access, while paid courses process via demo test gateway.'
    },
    {
      q: 'Are certificates permanently verifiable?',
      a: 'Yes! Every issued certificate generates a unique cryptographic ID (e.g. CERT-2026-WD-XXXXX) that can be publicly verified on our verification portal anytime.'
    },
    {
      q: 'Can I apply to become an instructor?',
      a: 'Simply select "Instructor" during registration. You will gain access to the Instructor Studio where you can author modules, publish courses, and grade student submissions.'
    }
  ];

  return (
    <Box sx={{ py: 8, backgroundColor: 'transparent' }}>
      <Container maxWidth="xl">
        <Box
          sx={{
            textAlign: 'center',
            maxWidth: 750,
            mx: 'auto',
            mb: 7,
            p: { xs: 3, md: 4.5 },
            borderRadius: 5,
            background: 'radial-gradient(ellipse at 50% 0%, rgba(37, 99, 235, 0.12) 0%, rgba(255, 255, 255, 0.9) 70%, #ffffff 100%)',
            border: '1px solid rgba(37, 99, 235, 0.15)',
            boxShadow: '0 15px 35px rgba(37, 99, 235, 0.08)'
          }}
        >
          <Typography variant="overline" sx={{ color: '#2563eb', fontWeight: 800, letterSpacing: '1.2px', fontSize: '0.85rem' }}>
            Get In Touch
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 850, mb: 1.5, color: '#0f172a', letterSpacing: '-0.5px' }}>
            We're Here to Help
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>
            Have questions about courses, enterprise training, or certificates? Send our team a message.
          </Typography>
        </Box>

        <Grid container spacing={5} sx={{ mb: 8 }}>
          {/* Contact Information & FAQs */}
          <Grid item xs={12} md={5}>
            <Card
              className="card-3d"
              sx={{
                p: 4,
                borderRadius: 4.5,
                mb: 4,
                backgroundColor: '#ffffff',
                border: '1px solid rgba(226, 232, 240, 0.9)',
                boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.06)'
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, color: '#0f172a' }}>
                Contact Details
              </Typography>
              <Stack spacing={2.5}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ width: 48, height: 48, borderRadius: 2.5, backgroundColor: 'rgba(37, 99, 235, 0.1)', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(37, 99, 235, 0.15)' }}>
                    <Email />
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>Email Support</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#0f172a' }}>support@eduportal.com</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ width: 48, height: 48, borderRadius: 2.5, backgroundColor: 'rgba(37, 99, 235, 0.1)', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(37, 99, 235, 0.15)' }}>
                    <Phone />
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>Phone Inquiry</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#0f172a' }}>+1 (800) 555-0199</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ width: 48, height: 48, borderRadius: 2.5, backgroundColor: 'rgba(37, 99, 235, 0.1)', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(37, 99, 235, 0.15)' }}>
                    <LocationOn />
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>Global Operations</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#0f172a' }}>100 Tech Park Way, Silicon Valley, CA</Typography>
                  </Box>
                </Box>
              </Stack>
            </Card>

            <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, color: '#0f172a' }}>
              Frequently Asked Questions
            </Typography>
            {faqs.map((faq, idx) => (
              <Accordion
                key={idx}
                sx={{
                  mb: 1.5,
                  borderRadius: '12px !important',
                  border: '1px solid rgba(226, 232, 240, 0.9)',
                  boxShadow: '0 2px 8px rgba(15, 23, 42, 0.02)',
                  '&:before': { display: 'none' }
                }}
              >
                <AccordionSummary expandIcon={<ExpandMore sx={{ color: '#2563eb' }} />}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 750, color: '#0f172a' }}>
                    {faq.q}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {faq.a}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Grid>

          {/* Contact Form Card */}
          <Grid item xs={12} md={7}>
            <Card
              className="card-3d"
              sx={{
                p: { xs: 3, sm: 5 },
                borderRadius: 5,
                backgroundColor: '#ffffff',
                border: '1px solid rgba(37, 99, 235, 0.18)',
                boxShadow: '0 20px 45px -10px rgba(37, 99, 235, 0.12)'
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 850, mb: 1, color: '#0f172a' }}>
                Send us a Message
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5, fontWeight: 500 }}>
                We typically respond within 24 business hours.
              </Typography>

              {submitted && (
                <Alert
                  icon={<CheckCircleOutline fontSize="inherit" />}
                  severity="success"
                  sx={{ mb: 3, borderRadius: 2.5 }}
                >
                  Thank you! Your message has been sent successfully. Our support team will reach out shortly.
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Your Name"
                      fullWidth
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5, backgroundColor: '#f8fafc' } }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Email Address"
                      type="email"
                      fullWidth
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5, backgroundColor: '#f8fafc' } }}
                    />
                  </Grid>
                </Grid>

                <TextField
                  label="Subject"
                  fullWidth
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5, backgroundColor: '#f8fafc' } }}
                />

                <TextField
                  label="How can we help?"
                  multiline
                  rows={5}
                  fullWidth
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5, backgroundColor: '#f8fafc' } }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  startIcon={<Send />}
                  sx={{
                    borderRadius: 3,
                    py: 1.5,
                    fontWeight: 750,
                    backgroundColor: '#2563eb',
                    boxShadow: '0 8px 20px rgba(37, 99, 235, 0.3)',
                    '&:hover': { backgroundColor: '#1d4ed8', transform: 'translateY(-2px)' }
                  }}
                >
                  Send Message
                </Button>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ContactPage;
