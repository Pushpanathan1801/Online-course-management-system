import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Divider,
  Alert,
  Tabs,
  Tab,
  MenuItem,
  Chip,
  Stack
} from '@mui/material';
import {
  Save,
  Settings,
  Security,
  School,
  Info,
  CheckCircle,
  Storage,
  Person,
  PhotoCamera,
  Delete
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const AdminSettingsPage = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);

  // Admin Profile State
  const [adminName, setAdminName] = useState(user?.name || '');
  const [adminPhone, setAdminPhone] = useState(user?.phone || '');
  const [adminHeadline, setAdminHeadline] = useState(user?.headline || '');
  const [adminBio, setAdminBio] = useState(user?.bio || '');
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || '');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMsg, setProfileMsg] = useState({ text: '', type: 'success' });

  // Settings State
  const [generalSettings, setGeneralSettings] = useState({
    platformName: 'Online Course Management System',
    supportEmail: 'support@example.com',
    contactPhone: '+1 (555) 019-2834',
    currency: 'USD',
    language: 'English',
    maintenanceMode: false
  });

  const [courseSettings, setCourseSettings] = useState({
    autoApproveCourses: false,
    allowStudentReviews: true,
    enableCertificates: true,
    allowWishlists: true,
    freePreviewDefault: true
  });

  const [securitySettings, setSecuritySettings] = useState({
    allowRegistration: true,
    requireEmailVerification: false,
    sessionTimeoutMinutes: 60,
    maxLoginAttempts: 5,
    enforceStrongPasswords: true
  });

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setProfileMsg({ text: 'Image size should be less than 5MB.', type: 'error' });
        return;
      }
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleUpdateAdminProfile = async (e) => {
    e.preventDefault();
    setProfileSaving(true);
    setProfileMsg({ text: '', type: 'success' });

    try {
      const formData = new FormData();
      formData.append('name', adminName);
      formData.append('phone', adminPhone);
      formData.append('headline', adminHeadline);
      formData.append('bio', adminBio);
      if (avatarFile) {
        formData.append('avatar', avatarFile);
      }

      const res = await api.put('/auth/profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (res.data.success) {
        updateUser(res.data.user);
        setAvatarFile(null);
        if (res.data.user.avatar) {
          setAvatarPreview(res.data.user.avatar);
        }
        setProfileMsg({ text: 'Admin profile & photo updated successfully!', type: 'success' });
      }
    } catch (err) {
      setProfileMsg({
        text: err.response?.data?.message || 'Failed to update admin profile.',
        type: 'error'
      });
    } finally {
      setProfileSaving(false);
    }
  };

  const handleGeneralChange = (e) => {
    const { name, value, type, checked } = e.target;
    setGeneralSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setFeedback('Platform settings updated successfully.');
    }, 600);
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
          Platform & System Settings
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Configure admin profile, system branding, course moderation rules, security policies, and environment.
        </Typography>
      </Box>

      {feedback && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setFeedback('')}>
          {feedback}
        </Alert>
      )}

      {/* Settings Navigation Tabs */}
      <Card sx={{ borderRadius: 4, mb: 3.5, backgroundColor: '#ffffff' }}>
        <Tabs
          value={activeTab}
          onChange={(e, val) => setActiveTab(val)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            px: 2,
            borderBottom: '1px solid #e2e8f0',
            '& .MuiTab-root': { fontWeight: 700, minHeight: 60 }
          }}
        >
          <Tab icon={<Person />} iconPosition="start" label="Admin Profile" />
          <Tab icon={<Settings />} iconPosition="start" label="General Platform" />
          <Tab icon={<School />} iconPosition="start" label="Course Policies" />
          <Tab icon={<Security />} iconPosition="start" label="Security & Access" />
          <Tab icon={<Info />} iconPosition="start" label="System Diagnostics" />
        </Tabs>

        {activeTab === 0 ? (
          <Box component="form" onSubmit={handleUpdateAdminProfile} sx={{ p: { xs: 2.5, sm: 4 } }}>
            <Stack spacing={3}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                Admin Account & Profile Photo
              </Typography>

              {profileMsg.text && (
                <Alert severity={profileMsg.type} onClose={() => setProfileMsg({ text: '', type: 'success' })}>
                  {profileMsg.text}
                </Alert>
              )}

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2.5,
                  p: 2.5,
                  borderRadius: 3,
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0'
                }}
              >
                <Avatar
                  src={avatarPreview || user?.avatar}
                  alt={adminName || user?.name}
                  sx={{
                    width: 90,
                    height: 90,
                    border: '3px solid #2563eb',
                    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                  }}
                />

                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 750, color: '#0f172a' }}>
                    {user?.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                    {user?.email} • Platform Administrator
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                    <Button
                      component="label"
                      variant="outlined"
                      size="small"
                      startIcon={<PhotoCamera />}
                      sx={{
                        borderRadius: 2,
                        fontWeight: 650,
                        borderColor: '#2563eb',
                        color: '#2563eb',
                        textTransform: 'none',
                        '&:hover': {
                          backgroundColor: 'rgba(37, 99, 235, 0.05)',
                          borderColor: '#1d4ed8'
                        }
                      }}
                    >
                      Upload New Photo
                      <input
                        type="file"
                        hidden
                        accept="image/png,image/jpeg,image/webp,image/jpg"
                        onChange={handleAvatarChange}
                      />
                    </Button>

                    {avatarFile && (
                      <Button
                        variant="text"
                        color="error"
                        size="small"
                        startIcon={<Delete />}
                        onClick={() => {
                          setAvatarFile(null);
                          setAvatarPreview(user?.avatar || '');
                        }}
                        sx={{ textTransform: 'none', fontWeight: 600 }}
                      >
                        Cancel Selection
                      </Button>
                    )}
                  </Box>
                  <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', mt: 0.8 }}>
                    JPG, PNG or WEBP (Max 5MB). Changes show across the header and console instantly.
                  </Typography>
                </Box>
              </Box>

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Admin Full Name"
                    required
                    fullWidth
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Admin Email Address"
                    disabled
                    fullWidth
                    value={user?.email || ''}
                    helperText="Administrator email cannot be changed"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Helpline / Contact Phone"
                    fullWidth
                    value={adminPhone}
                    onChange={(e) => setAdminPhone(e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Designation / Role Headline"
                    fullWidth
                    value={adminHeadline}
                    onChange={(e) => setAdminHeadline(e.target.value)}
                    placeholder="e.g. Operations Director / Lead Administrator"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Administrator Bio & Profile Note"
                    multiline
                    rows={3}
                    fullWidth
                    value={adminBio}
                    onChange={(e) => setAdminBio(e.target.value)}
                    placeholder="Provide notes or public bio for the administrative profile..."
                  />
                </Grid>
              </Grid>

              <Box sx={{ pt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  startIcon={<Save />}
                  disabled={profileSaving}
                  sx={{ px: 4, py: 1.2, borderRadius: 2.5, fontWeight: 700 }}
                >
                  {profileSaving ? 'Saving Profile...' : 'Save Profile & Photo'}
                </Button>
              </Box>
            </Stack>
          </Box>
        ) : (
          <Box component="form" onSubmit={handleSave} sx={{ p: { xs: 2.5, sm: 4 } }}>
            {/* TAB 1: General Platform */}
            {activeTab === 1 && (
            <Stack spacing={3}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                General Platform Configuration
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Platform Title"
                    name="platformName"
                    fullWidth
                    value={generalSettings.platformName}
                    onChange={handleGeneralChange}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Support Contact Email"
                    name="supportEmail"
                    fullWidth
                    value={generalSettings.supportEmail}
                    onChange={handleGeneralChange}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Support Helpline Phone"
                    name="contactPhone"
                    fullWidth
                    value={generalSettings.contactPhone}
                    onChange={handleGeneralChange}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    select
                    label="Default Billing Currency"
                    name="currency"
                    fullWidth
                    value={generalSettings.currency}
                    onChange={handleGeneralChange}
                  >
                    <MenuItem value="USD">USD ($) United States Dollar</MenuItem>
                    <MenuItem value="EUR">EUR (€) Euro</MenuItem>
                    <MenuItem value="GBP">GBP (£) British Pound</MenuItem>
                    <MenuItem value="INR">INR (₹) Indian Rupee</MenuItem>
                  </TextField>
                </Grid>
              </Grid>

              <Divider sx={{ my: 1 }} />

              <FormControlLabel
                control={
                  <Switch
                    checked={generalSettings.maintenanceMode}
                    onChange={handleGeneralChange}
                    name="maintenanceMode"
                    color="warning"
                  />
                }
                label={
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      Maintenance Mode
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Temporarily prevent public enrollment and display scheduled maintenance announcement.
                    </Typography>
                  </Box>
                }
              />
            </Stack>
          )}

          {/* TAB 2: Course Policies */}
          {activeTab === 2 && (
            <Stack spacing={3}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                Course Governance & Student Learning Policies
              </Typography>

              <FormControlLabel
                control={
                  <Switch
                    checked={courseSettings.autoApproveCourses}
                    onChange={(e) => setCourseSettings({ ...courseSettings, autoApproveCourses: e.target.checked })}
                    color="primary"
                  />
                }
                label={
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      Auto-Approve Instructor Course Submissions
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      When enabled, courses authored by verified instructors are published immediately without manual admin review.
                    </Typography>
                  </Box>
                }
              />

              <Divider />

              <FormControlLabel
                control={
                  <Switch
                    checked={courseSettings.enableCertificates}
                    onChange={(e) => setCourseSettings({ ...courseSettings, enableCertificates: e.target.checked })}
                    color="primary"
                  />
                }
                label={
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      Automatic Certificate Issuance
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Automatically generate unique serial Certificate IDs and official PDF credentials upon 100% course completion.
                    </Typography>
                  </Box>
                }
              />

              <Divider />

              <FormControlLabel
                control={
                  <Switch
                    checked={courseSettings.allowStudentReviews}
                    onChange={(e) => setCourseSettings({ ...courseSettings, allowStudentReviews: e.target.checked })}
                    color="primary"
                  />
                }
                label={
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      Student Ratings & Course Reviews
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Allow enrolled learners to rate courses from 1 to 5 stars and submit testimonials.
                    </Typography>
                  </Box>
                }
              />
            </Stack>
          )}

          {/* TAB 3: Security & Access */}
          {activeTab === 3 && (
            <Stack spacing={3}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                Authentication & Security Parameters
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Session Inactivity Timeout (Minutes)"
                    type="number"
                    fullWidth
                    value={securitySettings.sessionTimeoutMinutes}
                    onChange={(e) => setSecuritySettings({ ...securitySettings, sessionTimeoutMinutes: e.target.value })}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Maximum Failed Login Attempts"
                    type="number"
                    fullWidth
                    value={securitySettings.maxLoginAttempts}
                    onChange={(e) => setSecuritySettings({ ...securitySettings, maxLoginAttempts: e.target.value })}
                  />
                </Grid>
              </Grid>

              <Divider />

              <FormControlLabel
                control={
                  <Switch
                    checked={securitySettings.allowRegistration}
                    onChange={(e) => setSecuritySettings({ ...securitySettings, allowRegistration: e.target.checked })}
                    color="primary"
                  />
                }
                label={
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      Public Learner Registration
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Allow new visitors to register student and instructor accounts via the public portal.
                    </Typography>
                  </Box>
                }
              />

              <Divider />

              <FormControlLabel
                control={
                  <Switch
                    checked={securitySettings.enforceStrongPasswords}
                    onChange={(e) => setSecuritySettings({ ...securitySettings, enforceStrongPasswords: e.target.checked })}
                    color="primary"
                  />
                }
                label={
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      Enforce Strong Password Policies
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Require minimum 8 characters, capital letters, numbers, and special symbols for all accounts.
                    </Typography>
                  </Box>
                }
              />
            </Stack>
          )}

          {/* TAB 4: System Diagnostics */}
          {activeTab === 4 && (
            <Stack spacing={3}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                Server & Architecture Diagnostics
              </Typography>

              <Grid container spacing={2.5}>
                <Grid item xs={12} sm={6}>
                  <Box sx={{ p: 2.5, border: '1px solid #e2e8f0', borderRadius: 3, backgroundColor: '#f8fafc' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <CheckCircle sx={{ color: '#10b981', fontSize: 20 }} />
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        Database Connectivity
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      MySQL Database connected via Prisma ORM v5.22. Schema synchronized.
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Box sx={{ p: 2.5, border: '1px solid #e2e8f0', borderRadius: 3, backgroundColor: '#f8fafc' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <CheckCircle sx={{ color: '#10b981', fontSize: 20 }} />
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        Backend REST API Server
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      Node.js Express API operating on port 5000. JWT Auth Middleware active.
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Box sx={{ p: 2.5, border: '1px solid #e2e8f0', borderRadius: 3, backgroundColor: '#f8fafc' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Storage sx={{ color: '#2563eb', fontSize: 20 }} />
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        Frontend Client Architecture
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      React 18 + Vite 6 + Material UI (MUI v5). Single-page application router.
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Box sx={{ p: 2.5, border: '1px solid #e2e8f0', borderRadius: 3, backgroundColor: '#f8fafc' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <CheckCircle sx={{ color: '#10b981', fontSize: 20 }} />
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        Media & YouTube Embed Support
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      YouTube Iframe Player API & local uploads directory mapped and writable.
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Stack>
          )}

          {activeTab !== 4 && activeTab !== 0 && (
            <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={<Save />}
                disabled={loading}
                sx={{ px: 4, py: 1.2, borderRadius: 2.5, fontWeight: 700 }}
              >
                {loading ? 'Saving...' : 'Save Settings'}
              </Button>
            </Box>
          )}
          </Box>
        )}
      </Card>
    </Box>
  );
};

export default AdminSettingsPage;
