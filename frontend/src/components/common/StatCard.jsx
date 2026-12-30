import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';

const StatCard = ({ title, value, icon, color = '#2563eb', subtitle }) => {
  return (
    <Card
      className="card-3d"
      sx={{
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid rgba(226, 232, 240, 0.9)',
        borderRadius: 4,
        backgroundColor: '#ffffff',
        boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.05), 0 4px 6px -2px rgba(15, 23, 42, 0.02)',
        transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        '&:hover': {
          transform: 'translateY(-6px) scale(1.02)',
          borderColor: 'rgba(37, 99, 235, 0.3)',
          boxShadow: '0 20px 30px -10px rgba(37, 99, 235, 0.15)'
        }
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 650, mb: 0.8, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.5px' }}>
              {title}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 850, color: '#0f172a', letterSpacing: '-0.5px', mb: 0.5 }}>
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', fontWeight: 500 }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          <Box
            sx={{
              width: 54,
              height: 54,
              borderRadius: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: `linear-gradient(135deg, ${color}20 0%, ${color}08 100%)`,
              border: `1px solid ${color}35`,
              color: color,
              boxShadow: `0 6px 14px ${color}22`
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatCard;
