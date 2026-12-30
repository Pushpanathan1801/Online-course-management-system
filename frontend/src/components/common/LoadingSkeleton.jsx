import React from 'react';
import { Grid, Card, CardContent, Skeleton, Box } from '@mui/material';

export const CourseGridSkeleton = ({ count = 6 }) => {
  return (
    <Grid container spacing={3}>
      {Array.from({ length: count }).map((_, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Card sx={{ borderRadius: 4, overflow: 'hidden' }}>
            <Skeleton variant="rectangular" height={190} />
            <CardContent sx={{ p: 2.5 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                <Skeleton width={80} height={24} />
                <Skeleton width={60} height={24} />
              </Box>
              <Skeleton variant="text" height={28} sx={{ mb: 1 }} />
              <Skeleton variant="text" width="60%" height={20} sx={{ mb: 2 }} />
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Skeleton variant="circular" width={28} height={28} />
                <Skeleton width={100} height={20} />
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pt: 1 }}>
                <Skeleton width={60} height={32} />
                <Skeleton width={100} height={36} sx={{ borderRadius: 2 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export const DashboardStatsSkeleton = () => {
  return (
    <Grid container spacing={3}>
      {Array.from({ length: 4 }).map((_, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Card sx={{ p: 3, borderRadius: 3.5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Box>
                <Skeleton width={80} height={20} sx={{ mb: 1 }} />
                <Skeleton width={60} height={40} />
              </Box>
              <Skeleton variant="rounded" width={52} height={52} sx={{ borderRadius: 3 }} />
            </Box>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};
