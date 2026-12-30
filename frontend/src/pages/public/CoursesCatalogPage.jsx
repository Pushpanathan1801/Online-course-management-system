import React, { useState, useEffect } from 'react';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Chip,
  Pagination,
  Card,
  Divider,
  Button,
  Rating,
  RadioGroup,
  FormControlLabel,
  Radio,
  Snackbar,
  Alert,
  Stack
} from '@mui/material';
import {
  Search,
  FilterList,
  Clear,
  MenuBook,
  Add,
  VideoLibrary,
  Language
} from '@mui/icons-material';
import api from '../../services/api';
import CourseCard from '../../components/common/CourseCard';
import { CourseGridSkeleton } from '../../components/common/LoadingSkeleton';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

const CoursesCatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { isAuthenticated, isStudent, isAdmin, isInstructor } = useAuth();
  const { setSelectedLanguage } = useLanguage();

  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [totalCourses, setTotalCourses] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [wishlistIds, setWishlistIds] = useState(new Set());
  const [toast, setToast] = useState({ open: false, message: '', severity: 'info' });

  // Filter states initialized from URL search params
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedLevel, setSelectedLevel] = useState(searchParams.get('level') || '');
  const [selectedPrice, setSelectedPrice] = useState(searchParams.get('price') || '');
  const [selectedLang, setSelectedLang] = useState(searchParams.get('language') || '');
  const [selectedSort, setSelectedSort] = useState(searchParams.get('sort') || 'newest');
  const [page, setPage] = useState(parseInt(searchParams.get('page')) || 1);

  // Fetch categories once
  useEffect(() => {
    api.get('/categories')
      .then((res) => setCategories(res.data.categories || []))
      .catch((err) => console.error(err));
  }, []);

  // Fetch student wishlist if logged in
  useEffect(() => {
    if (isAuthenticated && isStudent) {
      api.get('/wishlist')
        .then((res) => {
          if (res.data.success) {
            setWishlistIds(new Set(res.data.wishlist.map((item) => item.id)));
          }
        })
        .catch((err) => console.error(err));
    }
  }, [isAuthenticated, isStudent]);

  // Fetch courses with debounce or parameter change
  const fetchCourses = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (selectedCategory) params.append('category', selectedCategory);
      if (selectedLevel) params.append('level', selectedLevel);
      if (selectedPrice) params.append('price', selectedPrice);
      if (selectedLang) params.append('language', selectedLang);
      if (selectedSort) params.append('sort', selectedSort);
      params.append('page', page);
      params.append('limit', 9);

      setSearchParams(params);

      const res = await api.get(`/courses?${params.toString()}`);
      if (res.data.success) {
        const fetchedCourses = res.data.courses || [];
        const languageOrder = ['Tamil', 'English', 'Hindi'];
        const orderedCourses = selectedCategory === 'language-learning'
          ? [...fetchedCourses].sort((a, b) => {
              const getOrder = (course) => languageOrder.findIndex((name) => course.title?.startsWith(name));
              return getOrder(a) - getOrder(b);
            })
          : fetchedCourses;
        setCourses(orderedCourses);
        setTotalCourses(res.data.total || 0);
        setTotalPages(res.data.totalPages || 1);
      }
    } catch (err) {
      console.error('Error fetching courses:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [selectedCategory, selectedLevel, selectedPrice, selectedLang, selectedSort, page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchCourses();
  };

  const handleClearFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setSelectedLevel('');
    setSelectedPrice('');
    setSelectedLang('');
    setSelectedSort('newest');
    setPage(1);
  };

  const handleToggleWishlist = async (courseId) => {
    if (!isAuthenticated) {
      setToast({ open: true, message: 'Please sign in to save courses to your wishlist.', severity: 'warning' });
      return;
    }

    try {
      if (wishlistIds.has(courseId)) {
        await api.delete(`/wishlist/${courseId}`);
        setWishlistIds((prev) => {
          const next = new Set(prev);
          next.delete(courseId);
          return next;
        });
        setToast({ open: true, message: 'Removed from wishlist.', severity: 'info' });
      } else {
        await api.post(`/wishlist/${courseId}`);
        setWishlistIds((prev) => new Set([...prev, courseId]));
        setToast({ open: true, message: 'Added to wishlist!', severity: 'success' });
      }
    } catch (err) {
      setToast({ open: true, message: err.response?.data?.message || 'Error updating wishlist', severity: 'error' });
    }
  };

  return (
    <Box sx={{ py: 6, backgroundColor: 'transparent' }}>
      <Container maxWidth="xl">
        {/* Page Header */}
        <Box
          sx={{
            mb: 4,
            p: { xs: 3, md: 4 },
            borderRadius: 4,
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(239, 246, 255, 0.95) 100%)',
            border: '1px solid rgba(37, 99, 235, 0.15)',
            boxShadow: '0 10px 30px -5px rgba(37, 99, 235, 0.08), 0 4px 6px -2px rgba(15, 23, 42, 0.02)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            flexWrap: 'wrap',
            gap: 2
          }}
        >
          <Box>
            <Typography variant="overline" sx={{ color: '#2563eb', fontWeight: 800, letterSpacing: '1px' }}>
              Explore Catalog
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 850, color: '#0f172a', mb: 0.5, letterSpacing: '-0.5px' }}>
              All Tech & Code Courses
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>
              Discover {totalCourses} comprehensive courses taught by industry practitioners.
            </Typography>
          </Box>

          {(isAdmin || isInstructor) && (
            <Button
              component={RouterLink}
              to="/instructor/courses/new"
              variant="contained"
              size="large"
              startIcon={<Add />}
              sx={{
                borderRadius: 3,
                fontWeight: 750,
                px: 3.5,
                py: 1.4,
                backgroundColor: '#2563eb',
                boxShadow: '0 8px 20px rgba(37, 99, 235, 0.3)',
                transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                '&:hover': {
                  backgroundColor: '#1d4ed8',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 24px rgba(37, 99, 235, 0.4)'
                }
              }}
            >
              + Create New Course
            </Button>
          )}
        </Box>

        {/* Search & Sort Bar */}
        <Card
          sx={{
            p: 2.5,
            mb: 4,
            borderRadius: 4,
            backgroundColor: '#ffffff',
            border: '1px solid rgba(226, 232, 240, 0.9)',
            boxShadow: '0 8px 24px rgba(37, 99, 235, 0.05)'
          }}
        >
          <Grid container spacing={2} alignItems="center">
            {/* Search Input */}
            <Grid item xs={12} md={6}>
              <Box component="form" onSubmit={handleSearchSubmit}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Search by course title, keyword, or instructor..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2.5,
                      backgroundColor: '#f8fafc'
                    }
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search sx={{ color: '#2563eb' }} />
                      </InputAdornment>
                    ),
                    endAdornment: search ? (
                      <InputAdornment position="end">
                        <Button size="small" type="submit" variant="contained" sx={{ borderRadius: 2, fontWeight: 700 }}>
                          Search
                        </Button>
                      </InputAdornment>
                    ) : null
                  }}
                />
              </Box>
            </Grid>

            {/* Sort Dropdown */}
            <Grid item xs={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Sort by</InputLabel>
                <Select
                  value={selectedSort}
                  label="Sort by"
                  sx={{ borderRadius: 2.5, backgroundColor: '#f8fafc' }}
                  onChange={(e) => {
                    setSelectedSort(e.target.value);
                    setPage(1);
                  }}
                >
                  <MenuItem value="newest">Newest First</MenuItem>
                  <MenuItem value="price-low">Price: Low to High</MenuItem>
                  <MenuItem value="price-high">Price: High to Low</MenuItem>
                  <MenuItem value="title">Course Title (A-Z)</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* Clear Filters Button */}
            <Grid item xs={6} md={3} sx={{ textAlign: { xs: 'right', md: 'right' } }}>
              <Button
                variant="outlined"
                startIcon={<Clear />}
                onClick={handleClearFilters}
                sx={{
                  borderRadius: 2.5,
                  borderColor: '#e2e8f0',
                  color: '#64748b',
                  fontWeight: 650,
                  '&:hover': { borderColor: '#cbd5e1', backgroundColor: '#f8fafc' }
                }}
              >
                Reset Filters
              </Button>
            </Grid>
          </Grid>
        </Card>

        {/* Main Grid: Left Filters Sidebar + Right Courses Grid */}
        <Grid container spacing={4}>
          {/* Left Filters Sidebar */}
          <Grid item xs={12} md={3}>
            <Card
              sx={{
                p: 3,
                borderRadius: 4,
                backgroundColor: '#ffffff',
                border: '1px solid rgba(226, 232, 240, 0.9)',
                boxShadow: '0 8px 24px rgba(37, 99, 235, 0.05)',
                position: 'sticky',
                top: 90
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, display: 'flex', alignItems: 'center', gap: 1, color: '#0f172a' }}>
                <FilterList sx={{ fontSize: 22, color: '#2563eb' }} /> Filter Options
              </Typography>

              {/* Categories */}
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: '#0f172a' }}>
                Category
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.8, mb: 3 }}>
                <Chip
                  label="All Categories"
                  onClick={() => { setSelectedCategory(''); setPage(1); }}
                  color={selectedCategory === '' ? 'primary' : 'default'}
                  variant={selectedCategory === '' ? 'filled' : 'outlined'}
                  clickable
                  sx={{ justifyContent: 'flex-start', px: 1 }}
                />
                {categories.map((cat) => (
                  <Chip
                    key={cat.id}
                    label={`${cat.name} (${cat._count?.courses || 0})`}
                    onClick={() => { setSelectedCategory(cat.slug); setPage(1); }}
                    color={selectedCategory === cat.slug ? 'primary' : 'default'}
                    variant={selectedCategory === cat.slug ? 'filled' : 'outlined'}
                    clickable
                    sx={{ justifyContent: 'flex-start', px: 1 }}
                  />
                ))}
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* Course Language */}
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: '#0f172a' }}>
                Course Language
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.8, mb: 3 }}>
                {[
                  { label: 'All Languages', value: '', code: 'en' },
                  { label: '🇬🇧 English', value: 'English', code: 'en' },
                  { label: '🇮🇳 Tamil (தமிழ்)', value: 'Tamil', code: 'ta' },
                  { label: '🇮🇳 Hindi (हिन्दी)', value: 'Hindi', code: 'hi' }
                ].map((lang) => (
                  <Chip
                    key={lang.value}
                    label={lang.label}
                    onClick={() => {
                      setSelectedLang(lang.value);
                      if (lang.code) {
                        setSelectedLanguage(lang.code);
                      }
                      setPage(1);
                    }}
                    color={selectedLang === lang.value ? 'primary' : 'default'}
                    variant={selectedLang === lang.value ? 'filled' : 'outlined'}
                    clickable
                    sx={{ justifyContent: 'flex-start', px: 1, fontWeight: selectedLang === lang.value ? 700 : 500 }}
                  />
                ))}
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* Difficulty Level */}
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#0f172a' }}>
                Difficulty Level
              </Typography>
              <RadioGroup
                value={selectedLevel}
                onChange={(e) => { setSelectedLevel(e.target.value); setPage(1); }}
                sx={{ mb: 2 }}
              >
                <FormControlLabel value="" control={<Radio size="small" />} label="All Levels" />
                <FormControlLabel value="BEGINNER" control={<Radio size="small" />} label="Beginner" />
                <FormControlLabel value="INTERMEDIATE" control={<Radio size="small" />} label="Intermediate" />
                <FormControlLabel value="ADVANCED" control={<Radio size="small" />} label="Advanced" />
              </RadioGroup>

              <Divider sx={{ my: 2 }} />

              {/* Price filter */}
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#0f172a' }}>
                Pricing
              </Typography>
              <RadioGroup
                value={selectedPrice}
                onChange={(e) => { setSelectedPrice(e.target.value); setPage(1); }}
              >
                <FormControlLabel value="" control={<Radio size="small" />} label="All Prices" />
                <FormControlLabel value="free" control={<Radio size="small" />} label="Free Courses" />
                <FormControlLabel value="paid" control={<Radio size="small" />} label="Paid Courses" />
              </RadioGroup>
            </Card>
          </Grid>

          {/* Right Courses Grid */}
          <Grid item xs={12} md={9}>
            {loading ? (
              <CourseGridSkeleton count={6} />
            ) : courses.length === 0 ? (
              <Card sx={{ p: 6, textAlign: 'center', borderRadius: 4, backgroundColor: '#ffffff' }}>
                <MenuBook sx={{ fontSize: 60, color: '#cbd5e1', mb: 2 }} />
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#0f172a', mb: 1 }}>
                  No courses found
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 460, mx: 'auto' }}>
                  {(isAdmin || isInstructor)
                    ? 'No courses matched the selected filters. You can clear filters to view all courses or create a new course now.'
                    : 'Try adjusting your search criteria or resetting the filters to explore other courses.'}
                </Typography>
                <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap" gap={1}>
                  <Button variant="outlined" onClick={handleClearFilters} sx={{ borderRadius: 2 }}>
                    Clear All Filters
                  </Button>
                  {(isAdmin || isInstructor) && (
                    <Button
                      component={RouterLink}
                      to="/instructor/courses/new"
                      variant="contained"
                      startIcon={<Add />}
                      sx={{ borderRadius: 2, fontWeight: 700, backgroundColor: '#2563eb' }}
                    >
                      + Create New Course
                    </Button>
                  )}
                </Stack>
              </Card>
            ) : (
              <>
                <Grid container spacing={3}>
                  {courses.map((course) => (
                    <Grid item xs={12} sm={6} lg={4} key={course.id}>
                      <CourseCard
                        course={course}
                        onToggleWishlist={handleToggleWishlist}
                        isWishlisted={wishlistIds.has(course.id)}
                      />
                    </Grid>
                  ))}
                </Grid>

                {/* Pagination */}
                {totalPages > 1 && (
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                    <Pagination
                      count={totalPages}
                      page={page}
                      onChange={(e, val) => setPage(val)}
                      color="primary"
                      shape="rounded"
                      size="large"
                    />
                  </Box>
                )}
              </>
            )}
          </Grid>
        </Grid>
      </Container>

      {/* Toast */}
      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast({ ...toast, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={toast.severity} sx={{ borderRadius: 2 }}>
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default CoursesCatalogPage;
