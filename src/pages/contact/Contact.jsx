import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  useTheme as useMuiTheme,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl
} from '@mui/material';
import {
  Send as SendIcon,
  GitHub as GitHubIcon,
  LinkedIn as LinkedInIcon,
  Instagram as InstagramIcon,
} from '@mui/icons-material';
import AddIcCallIcon from '@mui/icons-material/AddIcCall';
import DraftsIcon from '@mui/icons-material/Drafts';
import * as emailjs from '@emailjs/browser';
import { useTheme } from '../../context/ThemeContext';

const Contact = () => {
  const muiTheme = useMuiTheme();
  const { isDark } = useTheme();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    scope: 'System Architecture',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendPacket = (e) => {
    e.preventDefault();

    const subject = `Project Transmission: ${formData.scope} [${formData.name}]`;
    const body = `--- TRANSMISSION DECODED ---%0D%0A%0D%0A` +
      `ORIGIN_NAME: ${formData.name}%0D%0A` +
      `ORIGIN_EMAIL: ${formData.email}%0D%0A` +
      `SCOPE: ${formData.scope}%0D%0A%0D%0A` +
      `MESSAGE_BODY:%0D%0A${formData.message}%0D%0A%0D%0A` +
      `--- END TRANSMISSION ---`;

    const mailtoUrl = `mailto:bharathvarmabh18@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;

    window.location.href = mailtoUrl;
    setStatus({ type: 'success', msg: '✓ Satellite link established. Opening mail client...' });
  };

  const textFieldStyles = {
    '& .MuiInput-underline:before': {
      borderBottomColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
    },
    '& .MuiInput-underline:hover:not(.Mui-disabled):before': {
      borderBottomColor: isDark ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.3)',
    },
    '& .MuiInput-underline:after': {
      borderBottomColor: muiTheme.palette.primary.main,
    },
    '& .MuiInputBase-input': {
      color: muiTheme.palette.text.primary,
      py: 1,
      fontSize: '0.9rem',
      fontFamily: '"Space Grotesk", sans-serif',
    },
    '& .MuiInputLabel-root': {
      color: muiTheme.palette.text.secondary,
      fontSize: '0.65rem',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.15em',
      '&.Mui-focused': {
        color: muiTheme.palette.primary.main,
      },
    },
  };

  return (
    <Box
      sx={{
        bgcolor: 'background.default',
        color: 'text.primary',
        // minHeight: '85vh', 
        // display: 'flex', 
        // flexDirection: 'row',
        transition: 'all 0.3s ease'
      }}
    >
      <Box sx={{ py: { xs: 6, }, px: { xs: 3 } }}>
        <Box sx={{ Width: '100vw' }}>

          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: { xs: 8, md: 10 }
            }}
          >
            {/* Left Section: Form & Content */}
            <Box sx={{ flex: 1 }}>
              <Box sx={{ mb: 3 }}>
                <Typography
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: '3.5rem', md: '3rem' },
                    lineHeight: 1,
                    mb: 0,
                    color: muiTheme.palette.text.primary,
                    background: 'none',
                    WebkitTextFillColor: 'currentColor'
                  }}
                >
                  Let’s Connect
                </Typography>
                <Typography sx={{ color: 'text.secondary', mt: 3, fontSize: '1.4rem', lineHeight: 1.6 }}>
                  Open to internships, collaborations, and exciting opportunities in frontend development, ML, and software engineering.
                </Typography>
              </Box>

              <Box
                component="form"
                onSubmit={handleSendPacket}
                sx={{
                  p: { xs: 3, md: 3 },
                  borderRadius: '24px',
                  border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)'}`,
                  background: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.01)'
                }}
              >
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                  <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 16px)' } }}>
                    <TextField
                      fullWidth
                      variant="standard"
                      label="NAME_ID"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      InputLabelProps={{ shrink: true }}
                      sx={textFieldStyles}
                    />
                  </Box>
                  <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 16px)' } }}>
                    <TextField
                      fullWidth
                      variant="standard"
                      label="EMAIL_ADDR"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      InputLabelProps={{ shrink: true }}
                      sx={textFieldStyles}
                    />
                  </Box>
                  <Box sx={{ flex: '1 1 100%' }}>
                    <FormControl fullWidth variant="standard" sx={textFieldStyles}>
                      <InputLabel shrink>PROJECT_SCOPE</InputLabel>
                      <Select
                        name="scope"
                        value={formData.scope}
                        onChange={handleChange}
                        sx={{ color: 'text.primary', '&:before': { borderBottomColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)' } }}
                      >
                        <MenuItem value="System Architecture">System Architecture</MenuItem>
                        <MenuItem value="Architecture">Architecture</MenuItem>
                        <MenuItem value="Intelligence">Intelligence</MenuItem>
                        <MenuItem value="Connect">Connect</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                  <Box sx={{ flex: '1 1 100%' }}>
                    <TextField
                      fullWidth
                      variant="standard"
                      multiline
                      rows={4}
                      label="TRANSMISSION"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your mission..."
                      InputLabelProps={{ shrink: true }}
                      sx={textFieldStyles}
                    />
                  </Box>
                  <Box sx={{ flex: '1 1 100%' }}>
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={loading}
                      sx={{
                        mt: 2,
                        px: 5,
                        py: 1.8,
                        borderRadius: '12px',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        transition: 'all 0.2s',
                        '&:active': { transform: 'scale(0.98)' }
                      }}
                      endIcon={!loading && <SendIcon sx={{ fontSize: '1rem !important' }} />}
                    >
                      {loading ? 'TRANSMITTING...' : 'SEND PACKET'}
                    </Button>
                  </Box>
                </Box>
                {status.msg && (
                  <Typography
                    sx={{
                      mt: 3,
                      fontSize: '0.9rem',
                      fontWeight: 500,
                      color: status.type === 'success' ? '#4ade80' : '#f87171'
                    }}
                  >
                    {status.msg}
                  </Typography>
                )}
              </Box>
            </Box>

            {/* Right Section: Info Cards */}
            <Box sx={{ flex: 0.8, display: 'flex', flexDirection: 'column', gap: 3 }}>

              {/* Location Card */}
              <Box
                sx={{
                  p: 4,
                  borderRadius: '24px',
                  border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)'}`,
                  background: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.01)',
                  position: 'relative',
                  overflow: 'hidden',
                  minHeight: '210px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end'
                }}
              >
                {/* SVG Background Pattern */}
                <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: isDark ? 0.07 : 0.04, pointerEvents: 'none' }}>
                  <svg width="100%" height="100%">
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke={isDark ? "white" : "black"} strokeWidth="0.6" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </Box>

                <Typography sx={{ fontSize: '0.6rem', fontWeight: 700, color: muiTheme.palette.primary.main, mb: 2, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                  WORKSPACE_STATUS
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, fontSize: '1rem', color: 'text.primary' }}>
                  Bengaluru, India
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, fontSize: '2rem', color: 'text.primary' }}>
                  Open for Internships & Freelance
                  Remote • Hybrid • On-site
                </Typography>
                <Typography sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                  Frontend Developer | ML Enthusiast
                  Available for Building Exceptional Products
                </Typography>
              </Box>

              {/* Channels Card */}
              <Box
                sx={{
                  p: 4,
                  borderRadius: '24px',
                  border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)'}`,
                  background: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.01)',
                }}
              >
                <Typography sx={{ fontSize: '0.6rem', fontWeight: 700, color: 'text.secondary', mb: 4, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                  Info
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                    <Box sx={{
                      width: 42,
                      height: 42,
                      borderRadius: '10px',
                      bgcolor: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)',
                      color: '#c4a052',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <DraftsIcon sx={{ fontSize: '18px' }} />
                    </Box>
                    <Box>
                      <Typography sx={{ fontSize: '0.6rem', fontWeight: 700, color: 'text.secondary', letterSpacing: '0.1em' }}>Email ID</Typography>
                      <Typography sx={{ fontSize: '0.95rem', fontWeight: 500, color: 'text.primary' }}>bharathvarmabh18@gmail.com</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                    <Box sx={{
                      width: 42,
                      height: 42,
                      borderRadius: '10px',
                      bgcolor: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)',
                      color: '#c4a052',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <AddIcCallIcon sx={{ fontSize: '18px' }} />
                    </Box>
                    <Box>
                      <Typography sx={{ fontSize: '0.6rem', fontWeight: 700, color: 'text.secondary', letterSpacing: '0.1em' }}>CONTACT INFO</Typography>
                      <Typography sx={{ fontSize: '0.95rem', fontWeight: 500, color: 'text.primary' }}>+91 7013353553</Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>

              {/* Socials Card */}
              <Box
                sx={{
                  p: 4,
                  borderRadius: '24px',
                  border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)'}`,
                  background: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.01)',
                }}
              >
                <Typography sx={{ fontSize: '0.6rem', fontWeight: 700, color: 'text.secondary', mb: 4, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                  NETWORK_EXPANSION
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  {[
                    { icon: GitHubIcon, label: 'GITHUB', url: 'https://github.com/BharathVarma2907?tab=repositories' },
                    { icon: LinkedInIcon, label: 'LINKEDIN', url: 'https://www.linkedin.com/in/bharath-varma-bh' },
                  ].map((social) => (
                    <Box
                      key={social.label}
                      onClick={() => window.open(social.url, '_blank')}
                      sx={{
                        flex: 1,
                        height: 76,
                        borderRadius: '12px',
                        background: isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.03)',
                        border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)'}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 1,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          bgcolor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)',
                          transform: 'translateY(-2px)'
                        }
                      }}
                    >
                      <social.icon sx={{ fontSize: '18px', color: isDark ? 'rgba(255, 255, 255, 0.75)' : 'rgba(0, 0, 0, 0.75)' }} />
                      <Typography sx={{ fontSize: '0.55rem', fontWeight: 700, color: 'text.secondary', letterSpacing: '0.1em' }}>
                        {social.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Contact;
