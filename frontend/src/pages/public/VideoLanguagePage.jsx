import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton
} from '@mui/material';
import {
  PlayCircleOutline,
  Close,
  Language,
  CheckCircle,
  VideoLibrary
} from '@mui/icons-material';
import { getYouTubeEmbedUrl } from '../../utils/youtube';

// Supported languages
const LANGUAGES = [
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' }
];

// Tamil video list (Strictly 10 videos)
const TAMIL_VIDEOS = [
  {
    id: 'ta-1',
    title: 'Python Full Course in Tamil - Complete Beginner Tutorial',
    category: 'Python',
    duration: '4h 15m',
    youtubeUrl: 'https://www.youtube.com/watch?v=m67-bOpOoPU',
    thumbnail: 'https://img.youtube.com/vi/m67-bOpOoPU/maxresdefault.jpg',
    description: 'Master Python fundamentals, variables, data types, loops, and OOP concepts in Tamil.'
  },
  {
    id: 'ta-2',
    title: 'SQL & Database Full Course in Tamil - Complete Query Tutorial',
    category: 'SQL & Database',
    duration: '3h 30m',
    youtubeUrl: 'https://www.youtube.com/watch?v=IzyebUSMVa0',
    thumbnail: 'https://img.youtube.com/vi/IzyebUSMVa0/maxresdefault.jpg',
    description: 'Learn SQL database design, CRUD operations, joins, primary keys, and practical queries in Tamil.'
  },
  {
    id: 'ta-3',
    title: 'HTML & HTML5 Complete Tutorial in Tamil',
    category: 'Web Development',
    duration: '2h 45m',
    youtubeUrl: 'https://www.youtube.com/watch?v=3JglApsLz1I',
    thumbnail: 'https://img.youtube.com/vi/3JglApsLz1I/maxresdefault.jpg',
    description: 'Learn website structure, semantic tags, forms, tables, and media integration in Tamil.'
  },
  {
    id: 'ta-4',
    title: 'CSS & CSS3 Responsive Web Design in Tamil',
    category: 'Web Development',
    duration: '3h 10m',
    youtubeUrl: 'https://www.youtube.com/watch?v=1Rs2ND1ryYc',
    thumbnail: 'https://img.youtube.com/vi/1Rs2ND1ryYc/maxresdefault.jpg',
    description: 'Master modern CSS styling, Flexbox, Grid, animations, and responsive media queries in Tamil.'
  },
  {
    id: 'ta-5',
    title: 'JavaScript Essentials & DOM Manipulation in Tamil',
    category: 'JavaScript',
    duration: '5h 20m',
    youtubeUrl: 'https://www.youtube.com/watch?v=PoRJizFvM7s',
    thumbnail: 'https://img.youtube.com/vi/PoRJizFvM7s/maxresdefault.jpg',
    description: 'Core JavaScript programming, functions, ES6 features, event handling, and DOM in Tamil.'
  },
  {
    id: 'ta-6',
    title: 'Core Java Programming Full Course in Tamil',
    category: 'Java',
    duration: '6h 00m',
    youtubeUrl: 'https://www.youtube.com/watch?v=VHbSopb4AUE',
    thumbnail: 'https://img.youtube.com/vi/VHbSopb4AUE/maxresdefault.jpg',
    description: 'Comprehensive Java tutorial covering OOPs, inheritance, polymorphism, and collections in Tamil.'
  },
  {
    id: 'ta-7',
    title: 'C++ Programming for Beginners in Tamil',
    category: 'C++',
    duration: '3h 50m',
    youtubeUrl: 'https://www.youtube.com/watch?v=j8nAHeVKL08',
    thumbnail: 'https://img.youtube.com/vi/j8nAHeVKL08/maxresdefault.jpg',
    description: 'Understand C++ syntax, pointers, memory allocation, classes, and STL library in Tamil.'
  },
  {
    id: 'ta-8',
    title: 'React.js Modern Frontend Framework in Tamil',
    category: 'React',
    duration: '4h 40m',
    youtubeUrl: 'https://www.youtube.com/watch?v=9VIiL_sZ-b8',
    thumbnail: 'https://img.youtube.com/vi/9VIiL_sZ-b8/maxresdefault.jpg',
    description: 'Build interactive Single Page Applications using React components, hooks, and state in Tamil.'
  },
  {
    id: 'ta-9',
    title: 'Node.js & Express Backend Development in Tamil',
    category: 'Backend',
    duration: '3h 25m',
    youtubeUrl: 'https://www.youtube.com/watch?v=d_k8q159o-Y',
    thumbnail: 'https://img.youtube.com/vi/d_k8q159o-Y/maxresdefault.jpg',
    description: 'Learn REST APIs, routing, middleware, and backend server development with Node.js in Tamil.'
  },
  {
    id: 'ta-10',
    title: 'Full Stack Web Development Roadmap in Tamil',
    category: 'Career & Roadmap',
    duration: '1h 30m',
    youtubeUrl: 'https://www.youtube.com/watch?v=nu_pCVPKzTk',
    thumbnail: 'https://img.youtube.com/vi/nu_pCVPKzTk/maxresdefault.jpg',
    description: 'Complete step-by-step roadmap to become a successful software developer in Tamil.'
  }
];

// Video datasets per language (English and Hindi currently have no videos)
const VIDEOS_BY_LANGUAGE = {
  ta: TAMIL_VIDEOS,
  en: [],
  hi: []
};

const VideoLanguagePage = () => {
  // Default state must be empty (no language chosen, no videos visible)
  const [selectedLang, setSelectedLang] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  // When a language is selected, get strictly that language's videos
  const visibleVideos = selectedLang ? (VIDEOS_BY_LANGUAGE[selectedLang] || []) : [];
  const activeLangObj = LANGUAGES.find((l) => l.code === selectedLang);

  const handleSelectLanguage = (langCode) => {
    setSelectedLang(langCode);
  };

  return (
    <Box sx={{ py: 6, minHeight: '80vh', backgroundColor: '#f8fafc' }}>
      <Container maxWidth="lg">
        {/* Page Title & Subtitle */}
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Typography variant="overline" sx={{ color: '#2563eb', fontWeight: 800, letterSpacing: 1.5 }}>
            Language Video Hub
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 850, color: '#0f172a', mb: 1.5 }}>
            Select Video Language
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 640, mx: 'auto', mb: 4 }}>
            Choose a language below to view available videos. Only videos in your selected language will be shown.
          </Typography>

          {/* 5-Language Selector Buttons */}
          <Stack
            direction="row"
            spacing={1.5}
            justifyContent="center"
            flexWrap="wrap"
            sx={{ gap: 1.5 }}
          >
            {LANGUAGES.map((lang) => {
              const isSelected = selectedLang === lang.code;
              return (
                <Button
                  key={lang.code}
                  variant={isSelected ? 'contained' : 'outlined'}
                  onClick={() => handleSelectLanguage(lang.code)}
                  sx={{
                    px: 3,
                    py: 1.2,
                    borderRadius: 3,
                    fontSize: '1rem',
                    fontWeight: 750,
                    textTransform: 'none',
                    borderColor: isSelected ? '#2563eb' : '#cbd5e1',
                    backgroundColor: isSelected ? '#2563eb' : '#ffffff',
                    color: isSelected ? '#ffffff' : '#1e293b',
                    boxShadow: isSelected ? '0 8px 20px rgba(37, 99, 235, 0.25)' : 'none',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: isSelected ? '#1d4ed8' : '#eff6ff',
                      borderColor: '#2563eb'
                    }
                  }}
                >
                  <span style={{ marginRight: 8, fontSize: '1.2rem' }}>{lang.flag}</span>
                  {lang.name} ({lang.nativeName})
                </Button>
              );
            })}
          </Stack>
        </Box>

        {/* Content Area */}
        {selectedLang === null ? (
          // Default state: Empty with instruction
          <Card
            sx={{
              p: 8,
              textAlign: 'center',
              borderRadius: 4,
              backgroundColor: '#ffffff',
              border: '2px dashed #cbd5e1',
              boxShadow: 'none'
            }}
          >
            <Language sx={{ fontSize: 60, color: '#94a3b8', mb: 2 }} />
            <Typography variant="h5" sx={{ fontWeight: 750, color: '#0f172a', mb: 1 }}>
              No Language Selected
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 480, mx: 'auto' }}>
              Please choose Tamil, English, or Hindi above to display video courses.
            </Typography>
          </Card>
        ) : visibleVideos.length === 0 ? (
          // When English or Hindi is chosen (No videos available, Tamil is completely hidden)
          <Card
            sx={{
              p: 8,
              textAlign: 'center',
              borderRadius: 4,
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)'
            }}
          >
            <VideoLibrary sx={{ fontSize: 56, color: '#94a3b8', mb: 2 }} />
            <Typography variant="h5" sx={{ fontWeight: 750, color: '#0f172a', mb: 1 }}>
              No Videos Available for {activeLangObj?.name} ({activeLangObj?.nativeName})
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 500, mx: 'auto', mb: 3 }}>
              There are currently no videos uploaded in {activeLangObj?.name}. Select Tamil above to view the 10 available Tamil course videos.
            </Typography>
            <Button
              variant="contained"
              onClick={() => handleSelectLanguage('ta')}
              sx={{ borderRadius: 2.5, fontWeight: 700, textTransform: 'none', px: 3 }}
            >
              Switch to Tamil (10 Videos Available)
            </Button>
          </Card>
        ) : (
          // When Tamil is chosen: Exactly 10 Tamil videos
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#0f172a' }}>
                {activeLangObj?.flag} {activeLangObj?.name} Videos ({visibleVideos.length})
              </Typography>
              <Chip
                icon={<CheckCircle sx={{ color: '#16a34a !important' }} />}
                label={`${visibleVideos.length} Tamil Videos Available`}
                color="success"
                variant="outlined"
                sx={{ fontWeight: 700 }}
              />
            </Box>

            <Grid container spacing={3}>
              {visibleVideos.map((video, index) => (
                <Grid item xs={12} sm={6} md={4} key={video.id}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: 3.5,
                      border: '1px solid #e2e8f0',
                      transition: 'transform 0.2s, box-shadow 0.2s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 12px 24px rgba(37, 99, 235, 0.12)'
                      }
                    }}
                  >
                    {/* Thumbnail with play overlay */}
                    <Box
                      sx={{ position: 'relative', cursor: 'pointer', pt: '56.25%', backgroundColor: '#000000' }}
                      onClick={() => setActiveVideo(video)}
                    >
                      <CardMedia
                        component="img"
                        image={video.thumbnail}
                        alt={video.title}
                        sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          backgroundColor: 'rgba(0, 0, 0, 0.35)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'background-color 0.2s',
                          '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.15)' }
                        }}
                      >
                        <PlayCircleOutline sx={{ fontSize: 56, color: '#ffffff' }} />
                      </Box>
                      <Chip
                        label={video.duration}
                        size="small"
                        sx={{
                          position: 'absolute',
                          bottom: 10,
                          right: 10,
                          backgroundColor: 'rgba(0,0,0,0.8)',
                          color: '#ffffff',
                          fontWeight: 700,
                          fontSize: '0.72rem'
                        }}
                      />
                      <Chip
                        label={`#${index + 1}`}
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 10,
                          left: 10,
                          backgroundColor: '#2563eb',
                          color: '#ffffff',
                          fontWeight: 800,
                          fontSize: '0.72rem'
                        }}
                      />
                    </Box>

                    <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                      <Chip
                        label={video.category}
                        size="small"
                        sx={{
                          alignSelf: 'flex-start',
                          mb: 1.2,
                          fontWeight: 700,
                          fontSize: '0.7rem',
                          backgroundColor: '#eff6ff',
                          color: '#2563eb',
                          border: '1px solid #bfdbfe'
                        }}
                      />
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 750,
                          color: '#0f172a',
                          mb: 1,
                          lineHeight: 1.4,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}
                      >
                        {video.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mb: 2,
                          lineHeight: 1.5,
                          flexGrow: 1,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}
                      >
                        {video.description}
                      </Typography>
                      <Button
                        variant="contained"
                        fullWidth
                        startIcon={<PlayCircleOutline />}
                        onClick={() => setActiveVideo(video)}
                        sx={{
                          borderRadius: 2,
                          fontWeight: 700,
                          textTransform: 'none',
                          backgroundColor: '#2563eb'
                        }}
                      >
                        Watch Video
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Video Player Modal */}
        <Dialog
          open={Boolean(activeVideo)}
          onClose={() => setActiveVideo(null)}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: 3, overflow: 'hidden' } }}
        >
          {activeVideo && (
            <>
              <DialogTitle
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: '#0f172a',
                  color: '#ffffff',
                  py: 1.5
                }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 700, pr: 2 }}>
                  {activeVideo.title}
                </Typography>
                <IconButton onClick={() => setActiveVideo(null)} sx={{ color: '#ffffff' }}>
                  <Close />
                </IconButton>
              </DialogTitle>
              <DialogContent sx={{ p: 0, backgroundColor: '#000000' }}>
                <Box sx={{ position: 'relative', pt: '56.25%', width: '100%' }}>
                  <Box
                    component="iframe"
                    src={`${getYouTubeEmbedUrl(activeVideo.youtubeUrl)}?autoplay=1&rel=0`}
                    title={activeVideo.title}
                    sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </Box>
                <Box sx={{ p: 2.5, backgroundColor: '#ffffff' }}>
                  <Chip label={activeVideo.category} size="small" sx={{ mb: 1, fontWeight: 700 }} />
                  <Typography variant="body1" sx={{ color: '#334155' }}>
                    {activeVideo.description}
                  </Typography>
                </Box>
              </DialogContent>
            </>
          )}
        </Dialog>
      </Container>
    </Box>
  );
};

export default VideoLanguagePage;
