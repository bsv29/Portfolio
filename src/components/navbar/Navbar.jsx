import { useEffect, useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  Brightness4 as DarkIcon,
  Brightness7 as LightIcon,
  GetApp as ResumeIcon,
} from '@mui/icons-material';
import DeveloperBoardIcon from '@mui/icons-material/DeveloperBoard';
import { useTheme } from '../../context/ThemeContext';
import resumeFile from '../../../BharathVarma_Resume.pdf';
import Home from '../../pages/home/Home';
import About from '../../pages/about/About';
import Skills from '../../pages/skills/Skills';
import Projects from '../../pages/projects/Projects';
import Experience from '../../pages/experience/Experience';
import Certificates from '../../pages/certificates/Certificates';
import Contact from '../../pages/contact/Contact';

export const navItems = [
  { 
    name: 'Home',
    component: <Home />
  },
  {
    name: 'About',
    component: <About />
  },
  {
    name: 'Skills',
    component: <Skills />
  },
  {
    name: 'Projects',
    component: <Projects />
  },
  {
    name: 'Experience',
    component: <Experience />
  },
  {
    name: 'Certificates',
    component: <Certificates />
  },
  {
    name: 'Contact',
    component: <Contact />
  }
];

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (name) => {
    const element = document.getElementById(name.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileOpen(false);
    }
  };

  const handleResumeDownload = () => {
    const link = document.createElement('a');
    link.href = resumeFile;
    link.download = 'BharathVarma_Resume.pdf';
    link.click();
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        background: isDark
          ? 'linear-gradient(135deg, rgba(10, 14, 39, 0.95) 0%, rgba(26, 31, 58, 0.95) 100%)'
          : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(245, 247, 250, 0.95) 100%)',
        backdropFilter: 'blur(10px)',
        boxShadow: scrolled
          ? isDark
            ? '0 4px 30px rgba(0, 212, 255, 0.1)'
            : '0 4px 30px rgba(0, 102, 204, 0.1)'
          : 'none',
        transition: 'all 0.3s ease',
        borderBottom: `1px solid ${isDark ? 'rgba(0, 212, 255, 0.1)' : 'rgba(0, 102, 204, 0.1)'}`,
      }}
    >
        <Toolbar
          sx={{
            display: 'flex',
            alignItems: 'center',
            padding: '10px 0',
          }}
        >
          {/* Logo/Brand Section */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
            }}
          >
            <Box
              sx={{
                width: 60,
                height: 40,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isDark ? '#00d4ff' : '#0066cc',
                fontWeight: 700,
                fontSize: '1.2rem',
              }}
            >
              <DeveloperBoardIcon />
            </Box>
            <Typography
              sx={{
                fontSize: '1.3rem',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #00d4ff 0%, #0066cc 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
             BharathVarma.dev
            </Typography>
          </Box>

          {/* Desktop Navigation */}
          <Stack
            direction="row"
            spacing={3}
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              justifyContent: 'center',
              flex: 1,
            }}
          >
            {navItems.map((item) => (
              <Button
                key={item.name}
                onClick={() => handleNavClick(item.name)}
                sx={{
                  color: isDark ? '#e0e0e0' : '#1a1a1a',
                  position: 'relative',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  transition: 'all 0.3s ease',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: -5,
                    left: 0,
                    width: 0,
                    height: 2,
                    background: 'linear-gradient(90deg, #00d4ff 0%, #0066cc 100%)',
                    transition: 'width 0.3s ease',
                  },
                  '&:hover::after': {
                    width: '100%',
                  },
                }}
              >
                {item.name}
              </Button>
            ))}
          </Stack>

          {/* Right Side Actions Section */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
            }}
          >
            {/* Desktop Actions */}
            <Stack
              direction="row"
              spacing={2}
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
              }}
            >
              {/* Theme Toggle */}
              <IconButton
                onClick={toggleTheme}
                sx={{
                  color: isDark ? '#00d4ff' : '#0066cc',
                  border: `2px solid ${isDark ? '#00d4ff' : '#0066cc'}`,
                  borderRadius: '50%',
                  padding: '8px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: isDark ? 'rgba(0, 212, 255, 0.1)' : 'rgba(0, 102, 204, 0.1)',
                    transform: 'rotate(20deg)',
                  },
                }}
                aria-label="toggle theme"
              >
                {isDark ? <LightIcon /> : <DarkIcon />}
              </IconButton>

              {/* Resume Button */}
              <Button
                onClick={handleResumeDownload}
                variant="contained"
                startIcon={<ResumeIcon />}
                sx={{
                  background: 'linear-gradient(135deg, #00d4ff 0%, #0066cc 100%)',
                  color: '#fff',
                  padding: '8px 16px',
                  fontSize: '0.9rem',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 20px rgba(0, 212, 255, 0.4)',
                  },
                }}
              >
                Resume
              </Button>
            </Stack>

            {/* Mobile Actions Container */}
            <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1, alignItems: 'center' }}>
              {/* Mobile Theme Toggle */}
              <IconButton
                onClick={toggleTheme}
                sx={{
                  color: isDark ? '#00d4ff' : '#0066cc',
                }}
                aria-label="toggle theme"
              >
                {isDark ? <LightIcon /> : <DarkIcon />}
              </IconButton>

              {/* Mobile Menu Toggle */}
              <IconButton
                onClick={() => setMobileOpen(!mobileOpen)}
                sx={{
                  color: isDark ? '#00d4ff' : '#0066cc',
                }}
              >
                {mobileOpen ? <CloseIcon /> : <MenuIcon />}
              </IconButton>
            </Box>
          </Box>
        </Toolbar>
      

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            background: isDark
              ? 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 100%)'
              : 'linear-gradient(135deg, #ffffff 0%, #f5f7fa 100%)',
            width: '100%',
            boxShadow: isDark
              ? '0 4px 30px rgba(0, 212, 255, 0.1)'
              : '0 4px 30px rgba(0, 102, 204, 0.1)',
          },
        }}
      >
        <Box
          sx={{
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px',
            }}
          >
            <Typography
              sx={{
                fontSize: '1.3rem',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #00d4ff 0%, #0066cc 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Navigation
            </Typography>
            <IconButton onClick={() => setMobileOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          {navItems.map((item) => (
            <Button
              key={item.name}
              onClick={() => handleNavClick(item.name)}
              fullWidth
              sx={{
                justifyContent: 'flex-start',
                color: isDark ? '#e0e0e0' : '#1a1a1a',
                fontSize: '1rem',
                padding: '12px 16px',
                borderRadius: '8px',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: isDark ? 'rgba(0, 212, 255, 0.1)' : 'rgba(0, 102, 204, 0.1)',
                  paddingLeft: '24px',
                },
              }}
            >
              {item.name}
            </Button>
          ))}

          <Button
            onClick={handleResumeDownload}
            fullWidth
            variant="contained"
            startIcon={<ResumeIcon />}
            sx={{
              marginTop: '20px',
              background: 'linear-gradient(135deg, #00d4ff 0%, #0066cc 100%)',
              color: '#fff',
            }}
          >
            Download Resume
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
}
