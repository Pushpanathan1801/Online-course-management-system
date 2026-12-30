import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  TextField,
  Button,
  Divider,
  Stack,
  Card
} from '@mui/material';
import {
  School,
  Email,
  Phone,
  LocationOn,
  Facebook,
  Twitter,
  LinkedIn,
  YouTube
} from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#ffffff',
        backgroundImage: 'linear-gradient(180deg, #ffffff 0%, #eff6ff 100%)',
        color: '#0f172a',
        pt: { xs: 6, md: 8 },
        pb: 4,
        mt: 'auto',
        borderTop: '1px solid rgba(37, 99, 235, 0.12)',
        boxShadow: '0 -10px 30px rgba(37, 99, 235, 0.03)'
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4} sx={{ mb: 6 }}>
          {/* Brand info */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 2.5,
                  background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  mr: 1.5,
                  boxShadow: '0 8px 18px rgba(37, 99, 235, 0.25)'
                }}
              >
                <School sx={{ fontSize: 26 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>
                EduPortal
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#64748b', mb: 3, maxWidth: 360, lineHeight: 1.7 }}>
              Empowering learners worldwide through high-quality, practical online education. Master coding skills, build projects, and earn verified certificates.
            </Typography>
            <Stack direction="row" spacing={1.5}>
              {[
                { icon: <Facebook />, color: '#2563eb' },
                { icon: <Twitter />, color: '#0ea5e9' },
                { icon: <LinkedIn />, color: '#0284c7' },
                { icon: <YouTube />, color: '#ef4444' }
              ].map((item, idx) => (
                <IconButton
                  key={idx}
                  sx={{
                    color: '#64748b',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 10px rgba(15, 23, 42, 0.04)',
                    transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    '&:hover': {
                      color: item.color,
                      transform: 'translateY(-3px)',
                      boxShadow: '0 8px 16px rgba(37, 99, 235, 0.15)'
                    }
                  }}
                >
                  {item.icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* Popular Categories */}
          <Grid item xs={6} sm={3} md={2}>
            <Typography variant="subtitle1" sx={{ fontWeight: 750, mb: 2, color: '#0f172a' }}>
              Categories
            </Typography>
            <Stack spacing={1.4}>
              <Link component={RouterLink} to="/courses?category=web-development" sx={{ color: '#64748b', textDecoration: 'none', fontWeight: 500, '&:hover': { color: '#2563eb' } }}>
                Web Development
              </Link>
              <Link component={RouterLink} to="/courses?category=data-science-ai" sx={{ color: '#64748b', textDecoration: 'none', fontWeight: 500, '&:hover': { color: '#2563eb' } }}>
                Data Science & AI
              </Link>
              <Link component={RouterLink} to="/courses?category=cyber-security" sx={{ color: '#64748b', textDecoration: 'none', fontWeight: 500, '&:hover': { color: '#2563eb' } }}>
                Cyber Security
              </Link>
              <Link component={RouterLink} to="/courses?category=cloud-computing" sx={{ color: '#64748b', textDecoration: 'none', fontWeight: 500, '&:hover': { color: '#2563eb' } }}>
                Cloud Computing
              </Link>
              <Link component={RouterLink} to="/courses?category=ui-ux-design" sx={{ color: '#64748b', textDecoration: 'none', fontWeight: 500, '&:hover': { color: '#2563eb' } }}>
                UI/UX Design
              </Link>
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={6} sm={3} md={2}>
            <Typography variant="subtitle1" sx={{ fontWeight: 750, mb: 2, color: '#0f172a' }}>
              Quick Links
            </Typography>
            <Stack spacing={1.4}>
              <Link component={RouterLink} to="/courses" sx={{ color: '#64748b', textDecoration: 'none', fontWeight: 500, '&:hover': { color: '#2563eb' } }}>
                Explore Courses
              </Link>
              <Link component={RouterLink} to="/instructors" sx={{ color: '#64748b', textDecoration: 'none', fontWeight: 500, '&:hover': { color: '#2563eb' } }}>
                Top Instructors
              </Link>
              <Link component={RouterLink} to="/verify-certificate" sx={{ color: '#64748b', textDecoration: 'none', fontWeight: 500, '&:hover': { color: '#2563eb' } }}>
                Verify Certificate
              </Link>
              <Link component={RouterLink} to="/about" sx={{ color: '#64748b', textDecoration: 'none', fontWeight: 500, '&:hover': { color: '#2563eb' } }}>
                About Platform
              </Link>
              <Link component={RouterLink} to="/contact" sx={{ color: '#64748b', textDecoration: 'none', fontWeight: 500, '&:hover': { color: '#2563eb' } }}>
                Contact Support
              </Link>
            </Stack>
          </Grid>

          {/* Newsletter / Contact */}
          <Grid item xs={12} sm={6} md={4}>
            <Card
              sx={{
                p: 3,
                borderRadius: 3.5,
                backgroundColor: '#ffffff',
                border: '1px solid rgba(37, 99, 235, 0.15)',
                boxShadow: '0 10px 25px rgba(37, 99, 235, 0.05)'
              }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: 750, mb: 1, color: '#0f172a' }}>
                Stay Updated
              </Typography>
              <Typography variant="body2" sx={{ color: '#64748b', mb: 2 }}>
                Subscribe to get curated learning tracks, new course alerts, and platform insights.
              </Typography>
              <Box component="form" onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing to updates!'); }} sx={{ display: 'flex', gap: 1, mb: 2.5 }}>
                <TextField
                  size="small"
                  placeholder="Enter your email"
                  fullWidth
                  variant="outlined"
                  sx={{
                    backgroundColor: '#f8fafc',
                    borderRadius: 2,
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' }
                  }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    px: 3,
                    flexShrink: 0,
                    borderRadius: 2,
                    backgroundColor: '#2563eb',
                    fontWeight: 700,
                    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
                    '&:hover': { backgroundColor: '#1d4ed8' }
                  }}
                >
                  Join
                </Button>
              </Box>
              <Stack spacing={1}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#64748b' }}>
                  <Email sx={{ fontSize: 18, color: '#2563eb' }} />
                  <Typography variant="body2">support@eduportal.com</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#64748b' }}>
                  <Phone sx={{ fontSize: 18, color: '#2563eb' }} />
                  <Typography variant="body2">+1 (800) 555-0199</Typography>
                </Box>
              </Stack>
            </Card>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(226, 232, 240, 0.8)', mb: 3 }} />

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" sx={{ color: '#64748b' }}>
            © {new Date().getFullYear()} EduPortal Online Course Management System. All rights reserved.
          </Typography>
          <Stack direction="row" spacing={3}>
            <Link href="#" sx={{ color: '#64748b', fontSize: '0.85rem', textDecoration: 'none', '&:hover': { color: '#2563eb' } }}>
              Privacy Policy
            </Link>
            <Link href="#" sx={{ color: '#64748b', fontSize: '0.85rem', textDecoration: 'none', '&:hover': { color: '#2563eb' } }}>
              Terms of Service
            </Link>
            <Link href="#" sx={{ color: '#64748b', fontSize: '0.85rem', textDecoration: 'none', '&:hover': { color: '#2563eb' } }}>
              Security
            </Link>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
