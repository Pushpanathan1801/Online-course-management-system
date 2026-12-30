import React, { useRef, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  Chip
} from '@mui/material';
import {
  Print,
  CheckCircle,
  WorkspacePremium,
  School,
  Verified
} from '@mui/icons-material';

const CertificateView = ({ certificate }) => {
  const printRef = useRef(null);

  useEffect(() => {
    const handleBeforePrint = () => {
      document.body.classList.add('printing-certificate');
    };
    const handleAfterPrint = () => {
      document.body.classList.remove('printing-certificate');
    };
    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
      document.body.classList.remove('printing-certificate');
    };
  }, []);

  if (!certificate) return null;

  const {
    certificateId,
    user,
    course,
    issueDate,
    completionScore
  } = certificate;

  const handlePrint = () => {
    document.body.classList.add('printing-certificate');
    window.print();
  };

  const formattedDate = new Date(issueDate).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const instructorName = course?.instructor?.name || 'Pushpanathan.SM';
  const adminName = 'Pushpanathan (Administrator)';

  return (
    <Box
      className="certificate-container"
      sx={{
        maxWidth: 1020,
        mx: 'auto',
        p: { xs: 1, md: 2 },
        pageBreakInside: 'avoid',
        breakInside: 'avoid',
        '@media print': {
          maxWidth: '297mm !important',
          width: '297mm !important',
          height: '210mm !important',
          maxHeight: '210mm !important',
          m: '0 auto !important',
          p: '0 !important',
          pageBreakInside: 'avoid !important',
          breakInside: 'avoid !important',
          pageBreakBefore: 'avoid !important',
          pageBreakAfter: 'avoid !important',
          overflow: 'hidden !important'
        }
      }}
    >
      {/* Explicit Print CSS for A4 Landscape Single-Page Output */}
      <style>{`
        @page {
          size: A4 landscape;
          margin: 0;
        }
        @media print {
          @page {
            size: A4 landscape;
            margin: 0;
          }
          .certificate-container,
          .certificate-paper {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            page-break-before: avoid !important;
            page-break-after: avoid !important;
          }
        }
      `}</style>

      {/* Actions toolbar */}
      <Box
        className="no-print"
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 2,
          mb: 2,
          '@media print': { display: 'none !important' }
        }}
      >
        <Button
          variant="contained"
          startIcon={<Print />}
          onClick={handlePrint}
          sx={{
            borderRadius: 2.5,
            px: 3,
            py: 1,
            fontWeight: 700,
            background: 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)',
            boxShadow: '0 4px 14px rgba(15, 23, 42, 0.25)',
            '&:hover': {
              background: 'linear-gradient(135deg, #172554 0%, #020617 100%)'
            }
          }}
        >
          Print / Download Certificate (PDF)
        </Button>
      </Box>

      {/* Single-Page Professional Blue & Gold Certificate */}
      <Paper
        ref={printRef}
        className="certificate-paper"
        elevation={8}
        sx={{
          width: '100%',
          aspectRatio: { xs: 'auto', md: '1.414 / 1' }, // Standard A4 Landscape ratio
          minHeight: { xs: 'auto', md: 680 },
          borderRadius: 2,
          backgroundColor: '#ffffff',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: { xs: 3, sm: 4.5, md: 5.5 },
          boxShadow: '0 25px 60px -15px rgba(15, 23, 42, 0.25)',
          pageBreakInside: 'avoid',
          breakInside: 'avoid',
          '@media print': {
            boxShadow: 'none !important',
            borderRadius: '0 !important',
            border: 'none !important',
            m: '0 !important',
            p: '8mm 14mm !important',
            width: '297mm !important',
            height: '210mm !important',
            minHeight: '210mm !important',
            maxHeight: '210mm !important',
            pageBreakInside: 'avoid !important',
            breakInside: 'avoid !important',
            pageBreakBefore: 'avoid !important',
            pageBreakAfter: 'avoid !important',
            overflow: 'hidden !important',
            backgroundColor: '#ffffff !important',
            WebkitPrintColorAdjust: 'exact !important',
            printColorAdjust: 'exact !important'
          }
        }}
      >
        {/* ================= GEOMETRIC BLUE & GOLD ACCENTS ================= */}
        {/* Top Left Navy & Gold Corner Crest */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: { xs: 120, md: 190 },
            height: { xs: 120, md: 190 },
            pointerEvents: 'none',
            zIndex: 1
          }}
        >
          {/* Main Navy Triangle */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: 0,
              height: 0,
              borderTop: { xs: '110px solid #0f274a', md: '175px solid #0f274a' },
              borderRight: { xs: '110px solid transparent', md: '175px solid transparent' }
            }}
          />
          {/* Royal Blue Inner Overlay */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: 0,
              height: 0,
              borderTop: { xs: '85px solid #1e3a8a', md: '135px solid #1e3a8a' },
              borderRight: { xs: '85px solid transparent', md: '135px solid transparent' }
            }}
          />
          {/* Gold Accent Ribbon Trim */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: 0,
              height: 0,
              borderTop: { xs: '120px solid transparent', md: '190px solid transparent' },
              borderLeft: { xs: '12px solid #d4af37', md: '16px solid #d4af37' },
              filter: 'drop-shadow(2px 2px 4px rgba(212, 175, 55, 0.4))'
            }}
          />
        </Box>

        {/* Bottom Right Navy & Gold Corner Crest */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: { xs: 120, md: 190 },
            height: { xs: 120, md: 190 },
            pointerEvents: 'none',
            zIndex: 1
          }}
        >
          {/* Main Navy Triangle */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: 0,
              height: 0,
              borderBottom: { xs: '110px solid #0f274a', md: '175px solid #0f274a' },
              borderLeft: { xs: '110px solid transparent', md: '175px solid transparent' }
            }}
          />
          {/* Royal Blue Inner Overlay */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: 0,
              height: 0,
              borderBottom: { xs: '85px solid #1e3a8a', md: '135px solid #1e3a8a' },
              borderLeft: { xs: '85px solid transparent', md: '135px solid transparent' }
            }}
          />
          {/* Gold Accent Ribbon Trim */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: 0,
              height: 0,
              borderBottom: { xs: '120px solid transparent', md: '190px solid transparent' },
              borderRight: { xs: '12px solid #d4af37', md: '16px solid #d4af37' },
              filter: 'drop-shadow(-2px -2px 4px rgba(212, 175, 55, 0.4))'
            }}
          />
        </Box>

        {/* Elegant Nested Double Gold Border Frame */}
        <Box
          sx={{
            position: 'absolute',
            top: { xs: 14, md: 22 },
            left: { xs: 14, md: 22 },
            right: { xs: 14, md: 22 },
            bottom: { xs: 14, md: 22 },
            border: '2.5px solid #c59b27',
            pointerEvents: 'none',
            zIndex: 2,
            boxShadow: 'inset 0 0 0 4px #ffffff, inset 0 0 0 5.5px #e5c158',
            '@media print': {
              top: '5mm',
              left: '5mm',
              right: '5mm',
              bottom: '5mm',
              boxShadow: 'inset 0 0 0 3px #ffffff, inset 0 0 0 4.5px #e5c158'
            }
          }}
        />

        {/* Subtle Guilloché Watermark Background */}
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            opacity: 0.035,
            pointerEvents: 'none',
            zIndex: 0,
            '@media print': {
              opacity: 0.04
            }
          }}
        >
          <WorkspacePremium sx={{ fontSize: { xs: 350, md: 520 }, color: '#1e3a8a' }} />
        </Box>

        {/* ================= CONTENT CONTAINER ================= */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 3,
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: '100%',
            px: { xs: 1, sm: 3, md: 5 },
            py: { xs: 1, sm: 2 },
            pageBreakInside: 'avoid',
            breakInside: 'avoid',
            '@media print': {
              height: '100% !important',
              maxHeight: '100% !important',
              py: '2mm',
              pageBreakInside: 'avoid !important',
              breakInside: 'avoid !important'
            }
          }}
        >
          {/* HEADER: Institution / Academy Branding */}
          <Box sx={{ pt: { xs: 1, md: 1.5 } }}>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1.5,
                mb: 0.8
              }}
            >
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #1e3a8a 0%, #0f274a 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#d4af37',
                  border: '1.5px solid #d4af37',
                  boxShadow: '0 2px 8px rgba(15, 39, 74, 0.25)'
                }}
              >
                <School sx={{ fontSize: 20 }} />
              </Box>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Cinzel", "Playfair Display", Georgia, serif',
                  fontWeight: 800,
                  fontSize: { xs: '0.95rem', md: '1.2rem' },
                  letterSpacing: '3px',
                  color: '#0f274a',
                  textTransform: 'uppercase'
                }}
              >
                EduPortal Online Academy
              </Typography>
            </Box>

            <Typography
              variant="caption"
              sx={{
                display: 'block',
                color: '#64748b',
                letterSpacing: '3.5px',
                textTransform: 'uppercase',
                fontWeight: 600,
                fontSize: { xs: '0.62rem', md: '0.72rem' }
              }}
            >
              Excellence in Digital Learning & Professional Certifications
            </Typography>
          </Box>

          {/* MAIN TITLE: CERTIFICATE OF COMPLETION */}
          <Box sx={{ my: { xs: 1, md: 1.5 } }}>
            <Typography
              variant="h3"
              sx={{
                fontFamily: '"Cinzel", "Playfair Display", Georgia, serif',
                fontWeight: 900,
                color: '#0f274a',
                letterSpacing: { xs: '2px', md: '5px' },
                textTransform: 'uppercase',
                fontSize: { xs: '1.4rem', sm: '2rem', md: '2.45rem' },
                lineHeight: 1.15,
                textShadow: '0 1px 2px rgba(15, 39, 74, 0.08)'
              }}
            >
              Certificate of Completion
            </Typography>

            {/* Decorative Gold Divider with Center Diamond */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1.5,
                my: 1,
                maxWidth: 420,
                mx: 'auto'
              }}
            >
              <Box sx={{ flex: 1, height: '1.5px', background: 'linear-gradient(90deg, transparent, #c59b27)' }} />
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  backgroundColor: '#c59b27',
                  transform: 'rotate(45deg)',
                  boxShadow: '0 0 6px rgba(197, 155, 39, 0.5)'
                }}
              />
              <Box sx={{ flex: 1, height: '1.5px', background: 'linear-gradient(90deg, #c59b27, transparent)' }} />
            </Box>

            <Typography
              variant="body2"
              sx={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontStyle: 'italic',
                color: '#475569',
                fontSize: { xs: '0.85rem', md: '1.02rem' },
                mt: 0.5
              }}
            >
              This is to certify that
            </Typography>
          </Box>

          {/* RECIPIENT NAME */}
          <Box sx={{ my: { xs: 0.8, md: 1.2 } }}>
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"Playfair Display", "Cinzel", Georgia, serif',
                fontWeight: 800,
                color: '#0f274a',
                fontSize: { xs: '1.75rem', sm: '2.4rem', md: '2.95rem' },
                lineHeight: 1.1,
                letterSpacing: '0.5px'
              }}
            >
              {user?.name || 'Student Name'}
            </Typography>

            {/* Gold Underline under recipient name */}
            <Box
              sx={{
                width: { xs: 260, sm: 380, md: 460 },
                height: '2px',
                background: 'linear-gradient(90deg, transparent, #d4af37 20%, #c59b27 50%, #d4af37 80%, transparent)',
                mx: 'auto',
                mt: 0.8,
                mb: 1
              }}
            />

            <Typography
              variant="body2"
              sx={{
                fontFamily: '"Inter", sans-serif',
                color: '#64748b',
                maxWidth: 620,
                mx: 'auto',
                fontSize: { xs: '0.78rem', md: '0.88rem' },
                lineHeight: 1.45
              }}
            >
              has demonstrated outstanding academic commitment and successfully fulfilled all coursework,
              practical assignments, and evaluation criteria for the course
            </Typography>
          </Box>

          {/* COURSE TITLE & TRACK */}
          <Box sx={{ my: { xs: 0.8, md: 1.2 } }}>
            <Typography
              variant="h4"
              sx={{
                fontFamily: '"Cinzel", "Playfair Display", Georgia, serif',
                fontWeight: 800,
                color: '#1e3a8a',
                fontSize: { xs: '1.15rem', sm: '1.5rem', md: '1.75rem' },
                letterSpacing: '1px',
                maxWidth: 760,
                mx: 'auto',
                lineHeight: 1.25
              }}
            >
              {course?.title || 'Advanced Technical Course'}
            </Typography>

            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1.2, mt: 1, flexWrap: 'wrap' }}>
              {course?.language && (
                <Chip
                  label={`Language: ${course.language}`}
                  size="small"
                  sx={{
                    height: 22,
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    backgroundColor: 'rgba(30, 58, 138, 0.08)',
                    color: '#1e3a8a',
                    border: '1px solid rgba(30, 58, 138, 0.2)'
                  }}
                />
              )}
              <Chip
                icon={<Verified sx={{ fontSize: '13px !important', color: '#15803d !important' }} />}
                label={`Score: ${completionScore || 100}% Passed`}
                size="small"
                sx={{
                  height: 22,
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  backgroundColor: 'rgba(21, 128, 61, 0.08)',
                  color: '#15803d',
                  border: '1px solid rgba(21, 128, 61, 0.2)'
                }}
              />
            </Box>
          </Box>

          {/* ================= FOOTER / SIGNATURES / SEAL ================= */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              pt: { xs: 2, md: 2.5 },
              mt: 'auto',
              borderTop: '1px solid rgba(212, 175, 55, 0.35)',
              position: 'relative',
              pageBreakInside: 'avoid',
              breakInside: 'avoid',
              '@media print': {
                pt: '3mm',
                mt: 'auto',
                pageBreakInside: 'avoid !important',
                breakInside: 'avoid !important'
              }
            }}
          >
            {/* LEFT: Course Instructor Signature */}
            <Box sx={{ textAlign: 'center', width: { xs: 150, sm: 200, md: 230 } }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Great Vibes", cursive',
                  fontSize: { xs: '1.5rem', md: '1.9rem' },
                  color: '#0f274a',
                  lineHeight: 1,
                  mb: 0.3
                }}
              >
                {instructorName}
              </Typography>
              <Box sx={{ width: '85%', height: '1.5px', backgroundColor: '#94a3b8', mx: 'auto', mb: 0.6 }} />
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 800,
                  color: '#0f274a',
                  fontSize: { xs: '0.78rem', md: '0.86rem' },
                  lineHeight: 1.2
                }}
              >
                {instructorName}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: '#64748b',
                  fontSize: { xs: '0.62rem', md: '0.7rem' },
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  display: 'block'
                }}
              >
                Lead Course Instructor
              </Typography>
            </Box>

            {/* CENTER: Premium Metallic Gold Ribbon Seal */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative',
                px: { xs: 1, sm: 2 }
              }}
            >
              {/* Outer Golden Fluted Badge */}
              <Box
                sx={{
                  width: { xs: 78, md: 92 },
                  height: { xs: 78, md: 92 },
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, #fce08b 0%, #d4af37 55%, #997519 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 24px rgba(212, 175, 55, 0.45), inset 0 0 10px rgba(255, 255, 255, 0.6)',
                  border: '3px solid #ffffff',
                  position: 'relative',
                  zIndex: 2
                }}
              >
                {/* Inner Ring */}
                <Box
                  sx={{
                    width: { xs: 64, md: 76 },
                    height: { xs: 64, md: 76 },
                    borderRadius: '50%',
                    border: '1.5px dashed #684a0c',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#e5c158',
                    color: '#0f274a'
                  }}
                >
                  <WorkspacePremium sx={{ fontSize: { xs: 26, md: 30 }, color: '#0f274a' }} />
                  <Typography
                    variant="caption"
                    sx={{
                      fontSize: { xs: '0.52rem', md: '0.58rem' },
                      fontWeight: 900,
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      color: '#0f274a',
                      lineHeight: 1,
                      mt: 0.2
                    }}
                  >
                    Official Seal
                  </Typography>
                </Box>
              </Box>

              {/* Red / Blue Dual Hanging Ribbon Tails */}
              <Box
                sx={{
                  display: 'flex',
                  gap: '6px',
                  mt: -1.2,
                  zIndex: 1
                }}
              >
                <Box
                  sx={{
                    width: 14,
                    height: 24,
                    backgroundColor: '#1e3a8a',
                    clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 75%, 0% 100%)',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                  }}
                />
                <Box
                  sx={{
                    width: 14,
                    height: 24,
                    backgroundColor: '#c59b27',
                    clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 75%, 0% 100%)',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                  }}
                />
              </Box>

              {/* Issue Date Display */}
              <Typography
                variant="caption"
                sx={{
                  color: '#475569',
                  fontWeight: 700,
                  fontSize: { xs: '0.66rem', md: '0.74rem' },
                  mt: 0.8
                }}
              >
                Date: {formattedDate}
              </Typography>
            </Box>

            {/* RIGHT: Administrator Signature & Verification ID */}
            <Box sx={{ textAlign: 'center', width: { xs: 150, sm: 200, md: 230 } }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Great Vibes", cursive',
                  fontSize: { xs: '1.5rem', md: '1.9rem' },
                  color: '#0f274a',
                  lineHeight: 1,
                  mb: 0.3
                }}
              >
                Pushpanathan S
              </Typography>
              <Box sx={{ width: '85%', height: '1.5px', backgroundColor: '#94a3b8', mx: 'auto', mb: 0.6 }} />
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 800,
                  color: '#0f274a',
                  fontSize: { xs: '0.78rem', md: '0.86rem' },
                  lineHeight: 1.2
                }}
              >
                {adminName}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: '#64748b',
                  fontSize: { xs: '0.62rem', md: '0.7rem' },
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  display: 'block'
                }}
              >
                Director of Academics
              </Typography>

              {/* ID Badge */}
              <Box
                sx={{
                  mt: 0.8,
                  px: 1,
                  py: 0.3,
                  borderRadius: 1,
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  display: 'inline-block'
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    fontFamily: 'monospace',
                    fontSize: { xs: '0.6rem', md: '0.68rem' },
                    fontWeight: 700,
                    color: '#1e3a8a'
                  }}
                >
                  ID: {certificateId}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default CertificateView;
