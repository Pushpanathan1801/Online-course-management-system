import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  Stack,
  Rating,
  Chip
} from '@mui/material';
import {
  Explore,
  RocketLaunch,
  Code,
  SmartToy,
  Security,
  Cloud,
  Palette,
  CheckCircle,
  MenuBook,
  People,
  WorkspacePremium,
  Star,
  FormatQuote,
  Translate
} from '@mui/icons-material';
import api from '../../services/api';
import CourseCard from '../../components/common/CourseCard';
import { CourseGridSkeleton } from '../../components/common/LoadingSkeleton';

const HomePage = () => {
  const [popularCourses, setPopularCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [coursesRes, catRes] = await Promise.all([
          api.get('/courses?limit=6'),
          api.get('/categories')
        ]);
        if (coursesRes.data.success) {
          setPopularCourses(coursesRes.data.courses || []);
        }
        if (catRes.data.success) {
          setCategories(catRes.data.categories || []);
        }
      } catch (err) {
        console.error('Failed to load home page data', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const categoryIcons = {
    'web-development': <Code sx={{ fontSize: 32 }} />,
    'data-science-ai': <SmartToy sx={{ fontSize: 32 }} />,
    'cyber-security': <Security sx={{ fontSize: 32 }} />,
    'cloud-computing': <Cloud sx={{ fontSize: 32 }} />,
    'ui-ux-design': <Palette sx={{ fontSize: 32 }} />,
    'language-learning': <Translate sx={{ fontSize: 32 }} />
  };

  const statistics = [
    { label: 'Active Students', value: '15,000+', icon: <People /> },
    { label: 'Quality Courses', value: '120+', icon: <MenuBook /> },
    { label: 'Verified Certificates', value: '8,400+', icon: <WorkspacePremium /> },
    { label: 'Satisfaction Rate', value: '99.4%', icon: <Star /> }
  ];

  const whyChooseUs = [
    {
      title: 'Industry-Standard Curriculum',
      description: 'Courses designed and structured around real-world demands, modern tech stacks, and practical architectures.',
      icon: <Code sx={{ fontSize: 28, color: '#2563eb' }} />
    },
    {
      title: 'Expert Led Instruction',
      description: 'Learn directly from seasoned engineers, principal architects, and recognized industry practitioners.',
      icon: <People sx={{ fontSize: 28, color: '#0ea5e9' }} />
    },
    {
      title: 'Hands-On Labs & Quizzes',
      description: 'Reinforce theoretical foundations with coding assignments, interactive module quizzes, and project reviews.',
      icon: <CheckCircle sx={{ fontSize: 28, color: '#10b981' }} />
    },
    {
      title: 'Accredited Digital Certificates',
      description: 'Earn cryptographic, verifiable completion certificates with unique verification IDs to showcase on LinkedIn.',
      icon: <WorkspacePremium sx={{ fontSize: 28, color: '#f59e0b' }} />
    }
  ];

  const testimonials = [
    {
      name: 'Alex Johnson',
      role: 'Full Stack Engineer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      quote: 'The Full Stack Web Development course was a complete game-changer. The step-by-step guidance on React, Prisma, and Express helped me land my dream software job!'
    },
    {
      name: 'Emily Watson',
      role: 'Data Analyst',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
      quote: 'Clear, concise, and deeply practical. The quizzes and assignments challenged me to think critically and apply machine learning algorithms with confidence.'
    },
    {
      name: 'Michael Brown',
      role: 'Cloud DevOps Associate',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
      quote: 'The course player and curriculum navigation are amazingly smooth. Being able to track progress and receive an instant verified certificate is top tier.'
    }
  ];

  return (
    <Box>
      {/* 1. ULTRA-MODERN 3D HERO SECTION (BLUE & WHITE THEME) */}
      <Box
        sx={{
          background: 'radial-gradient(ellipse at 85% 15%, rgba(37, 99, 235, 0.12) 0%, rgba(239, 246, 255, 0.85) 45%, #ffffff 100%)',
          pt: { xs: 8, md: 11 },
          pb: { xs: 10, md: 15 },
          position: 'relative',
          overflow: 'hidden',
          borderBottom: '1px solid #e2e8f0',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `radial-gradient(rgba(37, 99, 235, 0.08) 1.5px, transparent 1.5px)`,
            backgroundSize: '28px 28px',
            opacity: 0.6,
            pointerEvents: 'none'
          }
        }}
      >
        {/* Ambient Soft Blue Light Orbs */}
        <Box
          sx={{
            position: 'absolute',
            top: '-5%',
            right: '10%',
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.18) 0%, rgba(37, 99, 235, 0) 70%)',
            filter: 'blur(70px)',
            pointerEvents: 'none'
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '-10%',
            left: '5%',
            width: 420,
            height: 420,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, rgba(56, 189, 248, 0) 70%)',
            filter: 'blur(80px)',
            pointerEvents: 'none'
          }}
        />

        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
          <Grid container spacing={6} alignItems="center">
            {/* Left Column: Blue & White 3D Typography & Actions */}
            <Grid item xs={12} lg={6}>
              <Box sx={{ mb: 2 }}>
                <Chip
                  icon={<RocketLaunch sx={{ fontSize: '1.1rem !important', color: '#2563eb' }} />}
                  label="Next-Generation 3D Learning Experience"
                  sx={{
                    mb: 3,
                    backgroundColor: '#ffffff',
                    color: '#2563eb',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    py: 1,
                    px: 1.5,
                    border: '1.5px solid #bfdbfe',
                    boxShadow: '0 4px 14px rgba(37, 99, 235, 0.12)'
                  }}
                />
              </Box>

              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.8rem', sm: '3.8rem', md: '4.5rem' },
                  lineHeight: 1.1,
                  fontWeight: 900,
                  letterSpacing: '-1.5px',
                  color: '#0f172a',
                  mb: 3
                }}
              >
                Learn New Skills.{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'inline-block'
                  }}
                >
                  Grow.
                </span>{' '}
                Succeed.
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  color: '#475569',
                  fontWeight: 400,
                  lineHeight: 1.7,
                  maxWidth: 580,
                  mb: 5,
                  fontSize: { xs: '1.1rem', md: '1.25rem' }
                }}
              >
                Discover quality online courses and build in-demand skills for your future. Learn programming, web development, cloud computing, and more with expert-led interactive tutorials.
              </Typography>

              {/* 3D Action Buttons */}
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2.5} sx={{ mb: 5 }}>
                <Button
                  component={RouterLink}
                  to="/courses"
                  variant="contained"
                  size="large"
                  startIcon={<Explore />}
                  sx={{
                    py: 1.8,
                    px: 4,
                    fontSize: '1.05rem',
                    fontWeight: 800,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                    boxShadow: '0 12px 28px rgba(37, 99, 235, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.35)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    '&:hover': {
                      transform: 'translateY(-3px) scale(1.02)',
                      boxShadow: '0 18px 36px rgba(37, 99, 235, 0.5)'
                    }
                  }}
                >
                  Explore Courses
                </Button>

                <Button
                  component={RouterLink}
                  to="/register"
                  variant="outlined"
                  size="large"
                  sx={{
                    py: 1.8,
                    px: 4,
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    borderRadius: 3,
                    borderColor: '#cbd5e1',
                    color: '#1e293b',
                    backgroundColor: '#ffffff',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: '#2563eb',
                      color: '#2563eb',
                      backgroundColor: '#eff6ff',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 20px rgba(37, 99, 235, 0.12)'
                    }
                  }}
                >
                  Get Started
                </Button>
              </Stack>

              {/* Trust Indicators */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap', pt: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                  <Rating value={5} readOnly size="small" sx={{ color: '#f59e0b' }} />
                  <Typography variant="body2" sx={{ fontWeight: 800, color: '#0f172a' }}>
                    4.9 / 5.0
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: '#cbd5e1' }}>
                  •
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>
                  Over 15,000+ happy students globally
                </Typography>
              </Box>
            </Grid>

            {/* Right Column: 3D Blue & White Isometric Interactive Stage */}
            <Grid item xs={12} lg={6}>
              <Box
                sx={{
                  position: 'relative',
                  perspective: '1200px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  py: 4
                }}
              >
                {/* 3D Container Stage */}
                <Box
                  sx={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: 540,
                    transform: { xs: 'none', md: 'rotateY(-10deg) rotateX(6deg)' },
                    transformStyle: 'preserve-3d',
                    transition: 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)',
                    '&:hover': {
                      transform: { xs: 'none', md: 'rotateY(-3deg) rotateX(2deg) scale(1.02)' }
                    }
                  }}
                >
                  {/* Main 3D Crisp White Glass Card */}
                  <Box
                    sx={{
                      borderRadius: 4,
                      background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
                      border: '2px solid #e2e8f0',
                      boxShadow: '0 30px 60px -15px rgba(37, 99, 235, 0.18), 0 12px 30px rgba(0, 0, 0, 0.06)',
                      p: 3,
                      overflow: 'hidden',
                      position: 'relative'
                    }}
                  >
                    {/* IDE Top Window Controls */}
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 2, borderBottom: '1px solid #e2e8f0', mb: 2 }}>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Box sx={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#ef4444' }} />
                        <Box sx={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#f59e0b' }} />
                        <Box sx={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#10b981' }} />
                      </Box>
                      <Typography variant="caption" sx={{ color: '#64748b', fontFamily: 'monospace', fontWeight: 700 }}>
                        EduPortal_Studio.jsx — 3D Course Workspace
                      </Typography>
                      <Chip label="LIVE 3D" size="small" sx={{ height: 20, fontSize: '0.65rem', fontWeight: 800, backgroundColor: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe' }} />
                    </Box>

                    {/* Code Snippet Box */}
                    <Box
                      sx={{
                        p: 2.2,
                        borderRadius: 2.5,
                        backgroundColor: '#0f172a',
                        border: '1px solid #334155',
                        fontFamily: '"Fira Code", "Courier New", monospace',
                        fontSize: '0.85rem',
                        lineHeight: 1.6,
                        color: '#f8fafc',
                        mb: 2.5,
                        boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.3)'
                      }}
                    >
                      <Box sx={{ color: '#60a5fa' }}>const <span style={{ color: '#f59e0b' }}>learningTrack</span> = &#123;</Box>
                      <Box sx={{ pl: 2, color: '#94a3b8' }}>courses: [<span style={{ color: '#34d399' }}>'Python'</span>, <span style={{ color: '#34d399' }}>'Java'</span>, <span style={{ color: '#34d399' }}>'Web Dev'</span>],</Box>
                      <Box sx={{ pl: 2, color: '#94a3b8' }}>modules: <span style={{ color: '#c084fc' }}>'100% Comprehensive'</span>,</Box>
                      <Box sx={{ pl: 2, color: '#94a3b8' }}>certificate: <span style={{ color: '#38bdf8' }}>VerifiedCertificate.issue()</span></Box>
                      <Box sx={{ color: '#60a5fa' }}>&#125;;</Box>
                    </Box>

                    {/* Interactive Lesson Card Preview */}
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        p: 2,
                        borderRadius: 3,
                        background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
                        border: '1.5px solid #bfdbfe'
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box
                          sx={{
                            width: 46,
                            height: 46,
                            borderRadius: 2.5,
                            background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#ffffff',
                            boxShadow: '0 4px 14px rgba(37, 99, 235, 0.35)'
                          }}
                        >
                          <Code sx={{ fontSize: 24 }} />
                        </Box>
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#0f172a' }}>
                            Full-Stack Web & AI Architecture
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#64748b' }}>
                            Module 4 • 24 Interactive Lessons
                          </Typography>
                        </Box>
                      </Box>
                      <Chip label="98% Progress" color="primary" size="small" sx={{ fontWeight: 800, fontSize: '0.72rem' }} />
                    </Box>
                  </Box>

                  {/* 3D Floating Tech Badges (Multi-Layer Depth) */}
                  {/* Badge 1: Top Left Python */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -22,
                      left: -22,
                      transform: 'translateZ(50px)',
                      p: 1.5,
                      px: 2,
                      borderRadius: 3,
                      backgroundColor: '#ffffff',
                      border: '1.5px solid #bfdbfe',
                      boxShadow: '0 15px 30px rgba(37, 99, 235, 0.15), 0 4px 10px rgba(0,0,0,0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.2
                    }}
                  >
                    <Box sx={{ fontSize: '1.4rem' }}>🐍</Box>
                    <Box>
                      <Typography variant="caption" sx={{ fontWeight: 800, color: '#2563eb', display: 'block' }}>
                        Python 3.12
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.68rem' }}>
                        Beginner to Pro
                      </Typography>
                    </Box>
                  </Box>

                  {/* Badge 2: Top Right React */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 15,
                      right: -25,
                      transform: 'translateZ(60px)',
                      p: 1.5,
                      px: 2,
                      borderRadius: 3,
                      backgroundColor: '#ffffff',
                      border: '1.5px solid #bfdbfe',
                      boxShadow: '0 15px 30px rgba(37, 99, 235, 0.15), 0 4px 10px rgba(0,0,0,0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.2
                    }}
                  >
                    <Box sx={{ fontSize: '1.4rem' }}>⚛️</Box>
                    <Box>
                      <Typography variant="caption" sx={{ fontWeight: 800, color: '#0284c7', display: 'block' }}>
                        React & Next.js
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.68rem' }}>
                        Full-Stack Apps
                      </Typography>
                    </Box>
                  </Box>

                  {/* Badge 3: Bottom Right Gold Verified Certificate */}
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: -25,
                      right: -20,
                      transform: 'translateZ(80px)',
                      p: 2,
                      borderRadius: 3.5,
                      backgroundColor: '#ffffff',
                      border: '2px solid #f59e0b',
                      boxShadow: '0 20px 40px rgba(245, 158, 11, 0.22), 0 6px 16px rgba(0,0,0,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.8
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#ffffff',
                        boxShadow: '0 6px 16px rgba(245, 158, 11, 0.45)'
                      }}
                    >
                      <WorkspacePremium sx={{ fontSize: 28 }} />
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#0f172a' }}>
                        Verified Certificate
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#d97706', fontWeight: 700 }}>
                        Accredited & Verifiable ID
                      </Typography>
                    </Box>
                  </Box>

                  {/* Badge 4: Bottom Left Java / C++ */}
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: -20,
                      left: -20,
                      transform: 'translateZ(45px)',
                      p: 1.2,
                      px: 2,
                      borderRadius: 3,
                      backgroundColor: '#ffffff',
                      border: '1.5px solid #bfdbfe',
                      boxShadow: '0 15px 30px rgba(37, 99, 235, 0.12), 0 4px 10px rgba(0,0,0,0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1
                    }}
                  >
                    <Box sx={{ fontSize: '1.3rem' }}>☕</Box>
                    <Box>
                      <Typography variant="caption" sx={{ fontWeight: 800, color: '#7c3aed', display: 'block' }}>
                        Java & C++
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.65rem' }}>
                        Object Oriented
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 2. 3D ELEVATED METRICS BAR (CLEAN BLUE & WHITE) */}
      <Box sx={{ py: 6, backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0' }}>
        <Container maxWidth="xl">
          <Grid container spacing={3}>
            {statistics.map((stat, idx) => (
              <Grid item xs={6} md={3} key={idx}>
                <Box
                  sx={{
                    p: 2.8,
                    borderRadius: 3.5,
                    backgroundColor: '#ffffff',
                    border: '1.5px solid #e2e8f0',
                    boxShadow: '0 10px 25px rgba(37, 99, 235, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      borderColor: '#93c5fd',
                      boxShadow: '0 18px 35px rgba(37, 99, 235, 0.16)'
                    }
                  }}
                >
                  <Box
                    sx={{
                      width: 54,
                      height: 54,
                      borderRadius: 2.5,
                      background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 6px 16px rgba(37, 99, 235, 0.3)'
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: '#0f172a' }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>
                      {stat.label}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 3. COURSE CATEGORIES */}
      <Box sx={{ py: 8, backgroundColor: '#f8fafc' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', maxWidth: 640, mx: 'auto', mb: 6 }}>
            <Typography variant="overline" sx={{ color: '#2563eb', fontWeight: 800, letterSpacing: '1px' }}>
              Specializations
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 1.5 }}>
              Explore Top Categories
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Browse technology, creative, and language courses. Choose a topic and learn at your own pace.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {categories.map((cat) => (
              <Grid item xs={12} sm={6} md={4} lg={2.4} key={cat.id}>
                <Card
                  component={RouterLink}
                  to={`/courses?category=${cat.slug}`}
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    textDecoration: 'none',
                    borderRadius: 3.5,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    height: '100%',
                    backgroundColor: '#ffffff',
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      transform: 'translateY(-6px)',
                      borderColor: '#2563eb'
                    }
                  }}
                >
                  <Box
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: 3,
                      backgroundColor: '#eff6ff',
                      color: '#2563eb',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2
                    }}
                  >
                    {categoryIcons[cat.slug] || <Code />}
                  </Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0f172a', mb: 0.5 }}>
                    {cat.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#64748b' }}>
                    {cat._count?.courses || 0} Courses Available
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 4. POPULAR COURSES */}
      <Box sx={{ py: 8, backgroundColor: '#ffffff', borderTop: '1px solid #e2e8f0' }}>
        <Container maxWidth="xl">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 5, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="overline" sx={{ color: '#2563eb', fontWeight: 800, letterSpacing: '1px' }}>
                Trending Programs
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800 }}>
                Popular Courses
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Hand-crafted curriculums rated 4.8+ by thousands of active learners.
              </Typography>
            </Box>
            <Button
              component={RouterLink}
              to="/courses"
              variant="outlined"
              size="medium"
              sx={{ borderRadius: 2.5, fontWeight: 700 }}
            >
              View All Courses
            </Button>
          </Box>

          {loading ? (
            <CourseGridSkeleton count={6} />
          ) : (
            <Grid container spacing={3.5}>
              {popularCourses.map((course) => (
                <Grid item xs={12} sm={6} md={4} key={course.id}>
                  <CourseCard course={course} />
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      </Box>

      {/* 5. WHY CHOOSE US */}
      <Box sx={{ py: 9, backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', maxWidth: 650, mx: 'auto', mb: 7 }}>
            <Typography variant="overline" sx={{ color: '#2563eb', fontWeight: 800, letterSpacing: '1px' }}>
              Why Choose EduPortal
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 1.5 }}>
              Designed for Tangible Success
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Everything you need to master advanced technologies, earn credentials, and build an impressive portfolio.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {whyChooseUs.map((feature, idx) => (
              <Grid item xs={12} sm={6} md={3} key={idx}>
                <Card sx={{ height: '100%', p: 3.5, borderRadius: 3.5, backgroundColor: '#ffffff' }}>
                  <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: '#0f172a' }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b', lineHeight: 1.65 }}>
                    {feature.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 6. STUDENT TESTIMONIALS */}
      <Box sx={{ py: 9, backgroundColor: '#ffffff', borderTop: '1px solid #e2e8f0' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', maxWidth: 650, mx: 'auto', mb: 7 }}>
            <Typography variant="overline" sx={{ color: '#2563eb', fontWeight: 800, letterSpacing: '1px' }}>
              Student Stories
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 1.5 }}>
              Loved by Students Globally
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Hear how EduPortal helped learners accelerate their careers and build confidence.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {testimonials.map((test, idx) => (
              <Grid item xs={12} md={4} key={idx}>
                <Card
                  sx={{
                    height: '100%',
                    p: 4,
                    borderRadius: 4,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0'
                  }}
                >
                  <Box sx={{ mb: 3 }}>
                    <FormatQuote sx={{ fontSize: 36, color: '#cbd5e1', mb: 1 }} />
                    <Typography variant="body1" sx={{ color: '#334155', lineHeight: 1.7, fontStyle: 'italic' }}>
                      "{test.quote}"
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar src={test.avatar} sx={{ width: 46, height: 46 }} />
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        {test.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {test.role}
                      </Typography>
                    </Box>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 7. CALL TO ACTION */}
      <Box
        sx={{
          py: 8,
          background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
          color: '#ffffff',
          textAlign: 'center'
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, color: '#ffffff' }}>
            Start Building Your Dream Tech Career Today
          </Typography>
          <Typography variant="h6" sx={{ color: '#94a3b8', fontWeight: 400, mb: 4, lineHeight: 1.6 }}>
            Join thousands of active students and gain hands-on expertise with industry-level mentorship and verified certifications.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              size="large"
              sx={{
                py: 1.5,
                px: 4,
                fontWeight: 700,
                borderRadius: 2.5,
                backgroundColor: '#2563eb',
                '&:hover': { backgroundColor: '#1d4ed8' }
              }}
            >
              Sign Up Now
            </Button>
            <Button
              component={RouterLink}
              to="/courses"
              variant="outlined"
              size="large"
              sx={{
                py: 1.5,
                px: 4,
                fontWeight: 700,
                borderRadius: 2.5,
                borderColor: '#475569',
                color: '#ffffff',
                '&:hover': { borderColor: '#ffffff', backgroundColor: 'rgba(255,255,255,0.05)' }
              }}
            >
              Browse Catalog
            </Button>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
