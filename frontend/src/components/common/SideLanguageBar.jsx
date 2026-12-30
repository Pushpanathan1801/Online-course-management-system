import React, { useState } from 'react';
import {
  Box,
  Button,
  Typography,
  Tooltip,
  Paper,
  IconButton,
  Collapse
} from '@mui/material';
import {
  ChevronLeft,
  ChevronRight,
  Language,
  Check
} from '@mui/icons-material';
import { useLanguage } from '../../context/LanguageContext';

const SideLanguageBar = () => {
  const { selectedLanguage, setSelectedLanguage, supportedLanguages } = useLanguage();
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Box
      sx={{
        position: 'fixed',
        left: 0,
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 1300,
        display: 'flex',
        alignItems: 'center',
        filter: 'drop-shadow(0 10px 25px rgba(0,0,0,0.18))'
      }}
    >
      {/* 5 Language Buttons Panel on the Left */}
      <Collapse in={isOpen} orientation="horizontal">
        <Paper
          elevation={6}
          sx={{
            p: 1.5,
            backgroundColor: '#ffffff',
            borderRadius: '0 18px 18px 0',
            border: '2px solid #2563eb',
            borderLeft: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
            minWidth: 165
          }}
        >
          <Box sx={{ px: 0.8, py: 0.5, display: 'flex', alignItems: 'center', gap: 0.8, borderBottom: '1px solid #f1f5f9', pb: 1 }}>
            <Language sx={{ fontSize: 18, color: '#2563eb' }} />
            <Typography variant="caption" sx={{ fontWeight: 800, color: '#1e3a8a', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              Course Language
            </Typography>
          </Box>

          {supportedLanguages.map((lang) => {
            const isSelected = selectedLanguage === lang.code;
            return (
              <Tooltip
                key={lang.code}
                title={`Study courses and video lessons in ${lang.nativeName} (${lang.name})`}
                placement="right"
                arrow
              >
                <Button
                  onClick={() => setSelectedLanguage(lang.code)}
                  variant={isSelected ? 'contained' : 'outlined'}
                  size="small"
                  sx={{
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    borderRadius: 2.5,
                    px: 1.2,
                    py: 0.85,
                    fontWeight: isSelected ? 800 : 600,
                    fontSize: '0.85rem',
                    borderColor: isSelected ? '#2563eb' : '#e2e8f0',
                    backgroundColor: isSelected ? '#2563eb' : '#ffffff',
                    color: isSelected ? '#ffffff' : '#334155',
                    boxShadow: isSelected ? '0 4px 12px rgba(37, 99, 235, 0.35)' : 'none',
                    '&:hover': {
                      borderColor: '#2563eb',
                      backgroundColor: isSelected ? '#1d4ed8' : '#eff6ff',
                      transform: 'translateX(3px)'
                    },
                    transition: 'all 0.2s ease'
                  }}
                >
                  <span style={{ fontSize: '1.15rem', marginRight: 8 }}>{lang.flag}</span>
                  <Box sx={{ textAlign: 'left', flexGrow: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: isSelected ? 800 : 600, lineHeight: 1.15, fontSize: '0.84rem' }}>
                      {lang.nativeName}
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: isSelected ? 0.9 : 0.7, fontSize: '0.68rem', display: 'block' }}>
                      {lang.name}
                    </Typography>
                  </Box>
                  {isSelected && <Check sx={{ fontSize: 16, ml: 0.5 }} />}
                </Button>
              </Tooltip>
            );
          })}
        </Paper>
      </Collapse>

      {/* Collapse/Expand Toggle Tab on the Right side of the Left Bar */}
      <Tooltip title={isOpen ? 'Hide Language Bar' : 'Select Course Language (Tamil, Telugu, English, etc.)'} placement="right">
        <IconButton
          onClick={() => setIsOpen(!isOpen)}
          size="small"
          sx={{
            backgroundColor: '#2563eb',
            color: '#ffffff',
            borderRadius: '0 12px 12px 0',
            px: 0.8,
            py: 1.5,
            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.35)',
            '&:hover': { backgroundColor: '#1d4ed8' }
          }}
        >
          {isOpen ? <ChevronLeft sx={{ fontSize: 20 }} /> : <ChevronRight sx={{ fontSize: 20 }} />}
        </IconButton>
      </Tooltip>
    </Box>
  );
};

export default SideLanguageBar;
