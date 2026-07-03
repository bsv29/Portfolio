import React, { useState } from 'react';
import {
  Box,
  Typography,
  useTheme as useMuiTheme,
  Button,
  Grid,
  Avatar
} from '@mui/material';
import {
  Verified as VerifiedIcon,
  Launch as LaunchIcon,
  Code as CodeIcon,
  Terminal as TerminalIcon,
  Psychology as MLIcon,
  Storage as StorageIcon,
  Analytics as DataIcon,
  Web as WebIcon,
  School as SchoolIcon,
  WorkspacePremium as PremiumIcon,
  HistoryEdu as HistoryIcon,
  Download as DownloadIcon,
  Article as PortfolioIcon
} from '@mui/icons-material';
import { useTheme } from '../../context/ThemeContext';
import pythonCert from '../../assets/Python.png';
import sqlCert from '../../assets/SQL.png';

const CertCard = ({ title, issuer, desc, icon: Icon, isDark, muiTheme, downloadUrl }) => {
  const handleDownload = () => {
    if (!downloadUrl) return;
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = `${title.replace(/\s+/g, '_')}_Certificate.png`;
    link.click();
  };

  return (
    <Box
      sx={{
        p: 4,
        borderRadius: '24px',
        border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)'}`,
        background: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.01)',
        transition: 'all 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        '&:hover': {
          transform: 'translateY(-5px)',
          borderColor: muiTheme.palette.primary.main,
          background: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.02)',
        }
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 3 }}>
        <Box sx={{
          p: 1,
          borderRadius: '12px',
          bgcolor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
          color: muiTheme.palette.primary.main
        }}>
          <Icon />
        </Box>
        <Typography sx={{ fontSize: '0.6rem', fontWeight: 800, opacity: 0.5, letterSpacing: '0.1em' }}>VERIFIED</Typography>
      </Box>

      <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, fontSize: '1.1rem' }}>{title}</Typography>
      <Typography sx={{ color: muiTheme.palette.primary.main, fontSize: '0.75rem', fontWeight: 700, mb: 2, letterSpacing: '0.05em' }}>{issuer}</Typography>
      <Typography sx={{ color: 'text.secondary', fontSize: '0.85rem', lineHeight: 1.6, mb: 4, flex: 1 }}>{desc}</Typography>

      <Button
        fullWidth
        variant="outlined"
        onClick={handleDownload}
        disabled={!downloadUrl}
        endIcon={<LaunchIcon sx={{ fontSize: '14px !important' }} />}
        sx={{
          borderRadius: '12px',
          fontSize: '0.7rem',
          fontWeight: 700,
          py: 1,
          borderColor: 'divider',
          color: 'text.primary',
          '&:hover': {
            borderColor: muiTheme.palette.primary.main,
            bgcolor: 'transparent'
          }
        }}
      >
        View Credentials
      </Button>
    </Box>
  );
};

const Certificates = () => {
  const muiTheme = useMuiTheme();
  const { isDark } = useTheme();
  const [showCompetencies, setShowCompetencies] = useState(false);

  const certs = [
    { title: 'React.js Development', issuer: 'Meta | Coursera', desc: 'Advanced state management, component architecture, and high-performance frontend patterns using React 18 and Next.js.', icon: WebIcon, downloadUrl: null },
    { title: 'Python Programming', issuer: 'University of Michigan | Coursera', desc: 'Deep dive into data structures, algorithms, and object-oriented programming for scalable software architecture.', icon: TerminalIcon, downloadUrl: pythonCert },
    { title: 'SQL & Database Systems', issuer: 'IBM Skills Network', desc: 'Relational database management, complex query optimization, and schema architecture for enterprise data.', icon: StorageIcon, downloadUrl: sqlCert },
    // { title: 'Data Science Foundations', issuer: 'Google | Cloud Learning', desc: 'Statistical analysis, data visualization, and predictive modeling for data-driven decision making.', icon: DataIcon }
  ];

  return (
    <Box sx={{ py: { xs: 8, md: 15 }, px: { xs: 3, md: 6 }, bgcolor: 'background.default' }}>
      <Box sx={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header Section */}
        <Box sx={{ textAlign: 'center', mb: 15, position: 'relative' }}>
          <Box sx={{
            position: 'absolute',
            top: '-50%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '600px',
            height: '600px',
            background: `radial-gradient(circle, ${muiTheme.palette.primary.main}10 0%, transparent 70%)`,
            zIndex: 0,
            pointerEvents: 'none'
          }} />

          
          <Typography variant="h1" sx={{
            fontWeight: 800,
            fontSize: { xs: '3rem', md: '5rem' },
            mb: 4,
            lineHeight: 1.1,
            color: 'text.primary',
            position: 'relative',
            zIndex: 1
          }}>
            Certification Vault
          </Typography>
          <Typography sx={{
            color: 'text.secondary',
            maxWidth: '700px',
            margin: '0 auto',
            fontSize: '1.1rem',
            lineHeight: 1.6,
            mb: 6,
            position: 'relative',
            zIndex: 1
          }}>
            A comprehensive chronicle of technical mastery and academic rigor, featuring
            a curated collection of verified industry certifications across modern software
            engineering stacks.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', position: 'relative', zIndex: 1 }}>
            <Button
              variant="contained"
              onClick={() => setShowCompetencies(true)}
              startIcon={<VerifiedIcon />}
              sx={{ bgcolor: muiTheme.palette.primary.main, color: 'white', px: 4, borderRadius: '50px' }}
            >
              Verify My Skills
            </Button>
          </Box>
        </Box>

        {/* Grid Section */}
        {showCompetencies && (
          <Box sx={{
            mb: 20,
            animation: 'fadeIn 0.8s ease-out',
            '@keyframes fadeIn': {
              from: { opacity: 0, transform: 'translateY(20px)' },
              to: { opacity: 1, transform: 'translateY(0)' }
            }
          }}>
            <Box sx={{ display: 'flex', gap: 2, mb: 6 }}>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>Core Competencies</Typography>
              <Box sx={{ flex: 1, height: '1px', bgcolor: 'divider' }} />
            </Box>
            <Box 
              sx={{ 
                display: 'grid', 
                gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, 
                gap: 4 
              }}
            >
              {certs.map((cert, index) => (
                <CertCard key={index} {...cert} isDark={isDark} muiTheme={muiTheme} />
              ))}
            </Box>
          </Box>
        )}

        {/* Technical Evolution Timeline */}
        {/* <Box sx={{ mb: 25, textAlign: 'center' }}>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>Technical Evolution</Typography>
          <Typography sx={{ color: 'text.secondary', mb: 10 }}>Tracing the path from foundational syntax to architectural mastery.</Typography>
          
          <Box sx={{ position: 'relative', py: 5, px: { xs: 2, md: 10 } }}>
            <Box sx={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, transparent, ${muiTheme.palette.divider}, transparent)`, transform: 'translateY(-50%)' }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
              {[
                { label: 'Backend Syntax', sub: 'Python/C++', color: '#818cf8' },
                { label: 'Fullstack Integration', sub: 'React/Node', color: '#10b981' },
                { label: 'Advanced AI Theory', sub: 'PyTorch/Stats', color: '#fbbf24' },
                { label: 'Cloud-Native Systems', sub: 'Docker/AWS', color: '#f87171' }
              ].map((item, i) => (
                <Box key={i} sx={{ textAlign: 'center' }}>
                  <Box sx={{ 
                    width: 24, 
                    height: 24, 
                    borderRadius: '50%', 
                    bgcolor: item.color, 
                    margin: '0 auto', 
                    mb: 2,
                    boxShadow: `0 0 15px ${item.color}50`,
                    border: '4px solid background.default'
                  }} />
                  <Typography sx={{ fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.05em' }}>{item.label}</Typography>
                  <Typography sx={{ fontSize: '0.6rem', opacity: 0.5 }}>{item.sub}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box> */}

        {/* Stats Section */}
        {/* <Box sx={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: 4, 
          mb: 25,
          justifyContent: 'center'
        }}>
          {[
            { value: '40+', label: 'Tasks Learned' },
            { value: '15+', label: 'Certifications' },
            { value: '01', label: 'Internship Verified' },
            { value: '25+', label: 'Hands-on Projects' }
          ].map((stat, i) => (
            <Box key={i} sx={{ 
              flex: '1 1 200px', 
              textAlign: 'center', 
              p: 4, 
              borderRadius: '24px', 
              border: `1px solid ${muiTheme.palette.divider}`,
              background: isDark ? 'rgba(255,255,255,0.01)' : 'rgba(0,0,0,0.01)'
            }}>
              <Typography sx={{ fontSize: '3rem', fontWeight: 800, color: muiTheme.palette.primary.main, lineHeight: 1 }}>{stat.value}</Typography>
              <Typography sx={{ fontSize: '0.7rem', fontWeight: 800, opacity: 0.6, letterSpacing: '0.1em', mt: 1 }}>{stat.label.toUpperCase()}</Typography>
            </Box>
          ))}
        </Box> */}

        {/* Partners Row */}
        {/* <Box sx={{ mb: 25, textAlign: 'center' }}>
          <Typography sx={{ fontSize: '0.65rem', fontWeight: 800, color: 'divider', letterSpacing: '0.3em', mb: 6 }}>ACCREDITED BY GLOBAL INSTITUTIONS</Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: { xs: 4, md: 8 }, flexWrap: 'wrap', opacity: 0.4 }}>
            {[SchoolIcon, HistoryIcon, PremiumIcon, VerifiedIcon, DataIcon, PremiumIcon].map((Icon, i) => (
              <Icon key={i} sx={{ fontSize: '2.5rem' }} />
            ))}
          </Box>
        </Box> */}



        {/* Offline Portfolio Card */}
        {/* <Box sx={{
          p: { xs: 4, md: 6 },
          borderRadius: '32px',
          background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
          border: `1px solid ${muiTheme.palette.divider}`,
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: 'center',
          gap: 4
        }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>Offline Portfolio</Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '0.9rem' }}>Access my full dossier for recruitment and evaluation purposes.</Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Button variant="contained" startIcon={<DownloadIcon />} sx={{ bgcolor: '#818cf8', color: 'white', borderRadius: '12px', px: 3 }}>Download Resume</Button>
          </Box>
        </Box> */}

      </Box>
    </Box>
  );
};

export default Certificates;