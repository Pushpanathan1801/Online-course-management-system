import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Box,
  Chip,
  Button,
  Avatar,
  Rating,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  Schedule,
  Group,
  Star,
  Favorite,
  FavoriteBorder,
  ArrowForward
} from '@mui/icons-material';
import { getCourseImage, handleCourseImageError } from '../../utils/courseImage';

const CourseCard = ({ course, onToggleWishlist, isWishlisted }) => {
  const {
    id,
    slug,
    title,
    thumbnail,
    price,
    isFree,
    level,
    durationHours,
    category,
    instructor,
    language,
    averageRating = 5.0,
    reviewCount = 0,
    enrolledCount = 0
  } = course;

  const levelColors = {
    BEGINNER: { bg: 'rgba(16, 185, 129, 0.1)', text: '#059669', border: 'rgba(16, 185, 129, 0.25)' },
    INTERMEDIATE: { bg: 'rgba(37, 99, 235, 0.1)', text: '#2563eb', border: 'rgba(37, 99, 235, 0.25)' },
    ADVANCED: { bg: 'rgba(239, 68, 68, 0.1)', text: '#dc2626', border: 'rgba(239, 68, 68, 0.25)' }
  };

  const currentLevel = levelColors[level] || levelColors.BEGINNER;

  return (
    <Card
      className="card-3d"
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 4,
        overflow: 'hidden',
        border: '1px solid rgba(226, 232, 240, 0.9)',
        backgroundColor: '#ffffff',
        boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.06), 0 8px 10px -6px rgba(15, 23, 42, 0.03)',
        transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        '&:hover': {
          transform: 'translateY(-8px) scale(1.015)',
          borderColor: 'rgba(37, 99, 235, 0.3)',
          boxShadow: '0 24px 40px -10px rgba(37, 99, 235, 0.18), 0 12px 18px -4px rgba(15, 23, 42, 0.06)'
        }
      }}
    >
      {/* Thumbnail + Overlays */}
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <CardMedia
          component="img"
          height="195"
          image={getCourseImage(thumbnail, title, category)}
          alt={title}
          onError={(e) => handleCourseImageError(e, title, category)}
          sx={{
            objectFit: 'cover',
            width: '100%',
            height: 195,
            display: 'block',
            transition: 'transform 0.5s ease',
            '&:hover': {
              transform: 'scale(1.05)'
            }
          }}
        />
        {/* Category tag */}
        <Chip
          label={category?.name || 'General'}
          size="small"
          sx={{
            position: 'absolute',
            top: 12,
            left: 12,
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            color: '#ffffff',
            backdropFilter: 'blur(8px)',
            fontWeight: 700,
            fontSize: '0.72rem',
            boxShadow: '0 4px 10px rgba(0,0,0,0.15)'
          }}
        />
        {/* Wishlist Button */}
        {onToggleWishlist && (
          <Tooltip title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}>
            <IconButton
              size="small"
              onClick={(e) => {
                e.preventDefault();
                onToggleWishlist(id);
              }}
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                backgroundColor: 'rgba(255, 255, 255, 0.92)',
                backdropFilter: 'blur(6px)',
                boxShadow: '0 4px 10px rgba(15, 23, 42, 0.1)',
                transition: 'all 0.2s ease',
                '&:hover': {
                  backgroundColor: '#ffffff',
                  transform: 'scale(1.1)'
                }
              }}
            >
              {isWishlisted ? (
                <Favorite sx={{ fontSize: 20, color: '#ef4444' }} />
              ) : (
                <FavoriteBorder sx={{ fontSize: 20, color: '#64748b' }} />
              )}
            </IconButton>
          </Tooltip>
        )}
      </Box>

      {/* Content */}
      <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Level, Language & Duration */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5, gap: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
            <Chip
              label={level}
              size="small"
              sx={{
                height: 22,
                fontSize: '0.68rem',
                fontWeight: 700,
                backgroundColor: currentLevel.bg,
                color: currentLevel.text,
                border: `1px solid ${currentLevel.border}`
              }}
            />
            {language && (
              <Chip
                label={language}
                size="small"
                sx={{
                  height: 22,
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  backgroundColor: language.toLowerCase() === 'tamil'
                    ? 'rgba(234, 88, 12, 0.1)'
                    : language.toLowerCase() === 'hindi'
                    ? 'rgba(147, 51, 234, 0.1)'
                    : 'rgba(59, 130, 246, 0.1)',
                  color: language.toLowerCase() === 'tamil'
                    ? '#c2410c'
                    : language.toLowerCase() === 'hindi'
                    ? '#7e22ce'
                    : '#2563eb',
                  border: `1px solid ${
                    language.toLowerCase() === 'tamil'
                      ? 'rgba(234, 88, 12, 0.25)'
                      : language.toLowerCase() === 'hindi'
                      ? 'rgba(147, 51, 234, 0.25)'
                      : 'rgba(59, 130, 246, 0.25)'
                  }`
                }}
              />
            )}
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', color: '#64748b', fontSize: '0.78rem', fontWeight: 600 }}>
            <Schedule sx={{ fontSize: 15, mr: 0.5, color: '#2563eb' }} />
            {durationHours || 10} hrs
          </Box>
        </Box>

        {/* Title */}
        <Typography
          component={RouterLink}
          to={`/courses/${slug || id}`}
          variant="subtitle1"
          sx={{
            fontWeight: 750,
            color: '#0f172a',
            textDecoration: 'none',
            lineHeight: 1.4,
            mb: 1.2,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: '2.8em',
            transition: 'color 0.2s ease',
            '&:hover': { color: '#2563eb' }
          }}
        >
          {title}
        </Typography>

        {/* Instructor */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
          <Avatar
            src={instructor?.avatar}
            alt={instructor?.name}
            sx={{ width: 28, height: 28, border: '1.5px solid rgba(37, 99, 235, 0.2)' }}
          />
          <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.82rem', fontWeight: 600 }}>
            {instructor?.name}
          </Typography>
        </Box>

        {/* Rating and Students enrolled */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 'auto', pt: 1.5, borderTop: '1px solid #f1f5f9' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Star sx={{ color: '#f59e0b', fontSize: 18 }} />
            <Typography variant="body2" sx={{ fontWeight: 700, color: '#0f172a' }}>
              {averageRating}
            </Typography>
            {reviewCount > 0 && (
              <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                ({reviewCount})
              </Typography>
            )}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', color: '#64748b', fontSize: '0.78rem', fontWeight: 500 }}>
            <Group sx={{ fontSize: 16, mr: 0.5, color: '#2563eb' }} />
            {enrolledCount} students
          </Box>
        </Box>
      </CardContent>

      {/* Footer / Action */}
      <CardActions sx={{ px: 2.5, pb: 2.5, pt: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>
          {isFree || parseFloat(price) === 0 ? (
            <span style={{ color: '#059669', fontWeight: 800 }}>Free</span>
          ) : (
            `$${parseFloat(price).toFixed(2)}`
          )}
        </Typography>

        <Button
          component={RouterLink}
          to={`/courses/${slug || id}`}
          variant="contained"
          size="small"
          endIcon={<ArrowForward sx={{ fontSize: 16 }} />}
          sx={{
            fontWeight: 700,
            borderRadius: 2.5,
            px: 2,
            py: 0.8,
            backgroundColor: '#2563eb',
            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
            transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
            '&:hover': {
              backgroundColor: '#1d4ed8',
              transform: 'translateY(-2px)',
              boxShadow: '0 6px 16px rgba(37, 99, 235, 0.35)'
            }
          }}
        >
          View Course
        </Button>
      </CardActions>
    </Card>
  );
};

export default CourseCard;
