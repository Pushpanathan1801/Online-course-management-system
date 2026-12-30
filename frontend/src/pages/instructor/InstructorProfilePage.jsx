import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  TextField,
  Button,
  Avatar,
  Alert,
  CircularProgress
} from '@mui/material';
import { Person, Lock, Save, PhotoCamera, Delete } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const InstructorProfilePage = () => {
  const { user, updateUser } = useAuth();

  // Profile fields
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [headline, setHeadline] = useState(user?.headline || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || '');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMsg, setProfileMsg] = useState({
    text: '',
    type: 'success'
  });

  // Password fields
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [passSaving, setPassSaving] = useState(false);
  const [passMsg, setPassMsg] = useState({
    text: '',
    type: 'success'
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

  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    setProfileSaving(true);
    setProfileMsg({ text: '', type: 'success' });

    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('phone', phone);
      formData.append('headline', headline);
      formData.append('bio', bio);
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

        setProfileMsg({
          text: 'Profile updated successfully!',
          type: 'success'
        });
      }
    } catch (err) {
      setProfileMsg({
        text:
          err.response?.data?.message ||
          'Failed to update profile.',
        type: 'error'
      });
    } finally {
      setProfileSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmNewPassword) {
      setPassMsg({
        text: 'New passwords do not match.',
        type: 'error'
      });
      return;
    }

    setPassSaving(true);
    setPassMsg({ text: '', type: 'success' });

    try {
      const res = await api.put('/auth/change-password', {
        currentPassword,
        newPassword
      });

      if (res.data.success) {
        setPassMsg({
          text: 'Password changed successfully!',
          type: 'success'
        });

        setCurrentPassword('');
        setNewPassword('');
        setConfirmNewPassword('');
      }
    } catch (err) {
      setPassMsg({
        text:
          err.response?.data?.message ||
          'Failed to change password.',
        type: 'error'
      });
    } finally {
      setPassSaving(false);
    }
  };

  return (
    <Box maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 800, color: '#0f172a' }}
        >
          Instructor Profile & Account Settings
        </Typography>

        <Typography variant="body1" color="text.secondary">
          Update your profile, contact details, and account security.
        </Typography>
      </Box>

      <Grid container spacing={4}>

        {/* Profile Card */}
        <Grid item xs={12} md={7}>
          <Card
            sx={{
              p: 4,
              borderRadius: 4,
              backgroundColor: '#ffffff'
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                mb: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}
            >
              <Person sx={{ color: '#2563eb' }} />
              Personal Information
            </Typography>

            {profileMsg.text && (
              <Alert severity={profileMsg.type} sx={{ mb: 3 }}>
                {profileMsg.text}
              </Alert>
            )}

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2.5,
                mb: 3.5,
                p: 2,
                borderRadius: 3,
                backgroundColor: '#f8fafc',
                border: '1px solid #e2e8f0'
              }}
            >
              <Box sx={{ position: 'relative' }}>
                <Avatar
                  src={avatarPreview || user?.avatar}
                  alt={name || user?.name}
                  sx={{
                    width: 86,
                    height: 86,
                    border: '3px solid #2563eb',
                    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                  }}
                />
              </Box>

              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 750, color: '#0f172a', lineHeight: 1.2 }}
                >
                  {user?.name}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1.5 }}
                >
                  {user?.email} • {user?.role}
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
                    Upload Photo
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
                  JPG, PNG or WEBP (Max 5MB). Photo updates across all sections immediately.
                </Typography>
              </Box>
            </Box>

            <Box
              component="form"
              onSubmit={handleUpdateProfile}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2.5
              }}
            >
              <TextField
                label="Full Name"
                required
                fullWidth
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Email Address"
                    disabled
                    fullWidth
                    value={user?.email || ''}
                    helperText="Email cannot be changed"
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Phone Number"
                    fullWidth
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </Grid>
              </Grid>

              <TextField
                label="Professional Headline"
                fullWidth
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                placeholder="e.g. Senior Web Development Instructor"
              />

              <TextField
                label="Bio"
                multiline
                rows={4}
                fullWidth
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell students about your teaching experience and expertise..."
              />

              <Button
                type="submit"
                variant="contained"
                disabled={profileSaving}
                startIcon={<Save />}
                sx={{
                  py: 1.2,
                  px: 3,
                  alignSelf: 'flex-start',
                  borderRadius: 2.5,
                  fontWeight: 700
                }}
              >
                {profileSaving ? (
                  <CircularProgress
                    size={22}
                    color="inherit"
                  />
                ) : (
                  'Save Profile Changes'
                )}
              </Button>
            </Box>
          </Card>
        </Grid>

        {/* Change Password Card */}
        <Grid item xs={12} md={5}>
          <Card
            sx={{
              p: 4,
              borderRadius: 4,
              backgroundColor: '#ffffff'
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                mb: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}
            >
              <Lock sx={{ color: '#2563eb' }} />
              Change Password
            </Typography>

            {passMsg.text && (
              <Alert severity={passMsg.type} sx={{ mb: 3 }}>
                {passMsg.text}
              </Alert>
            )}

            <Box
              component="form"
              onSubmit={handleChangePassword}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2.5
              }}
            >
              <TextField
                label="Current Password"
                type="password"
                required
                fullWidth
                value={currentPassword}
                onChange={(e) =>
                  setCurrentPassword(e.target.value)
                }
              />

              <TextField
                label="New Password"
                type="password"
                required
                fullWidth
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(e.target.value)
                }
                helperText="Min 8 chars, 1 uppercase letter, 1 number"
              />

              <TextField
                label="Confirm New Password"
                type="password"
                required
                fullWidth
                value={confirmNewPassword}
                onChange={(e) =>
                  setConfirmNewPassword(e.target.value)
                }
              />

              <Button
                type="submit"
                variant="outlined"
                disabled={passSaving}
                sx={{
                  py: 1.2,
                  borderRadius: 2.5,
                  fontWeight: 700
                }}
              >
                {passSaving ? (
                  <CircularProgress
                    size={22}
                    color="inherit"
                  />
                ) : (
                  'Update Password'
                )}
              </Button>
            </Box>
          </Card>
        </Grid>

      </Grid>
    </Box>
  );
};

export default InstructorProfilePage;