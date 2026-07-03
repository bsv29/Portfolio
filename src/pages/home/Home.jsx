import { Box, Typography, Button, useTheme } from '@mui/material';
import picture from '../../assets/Picture.jpeg';

const Home = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100vw',
        // minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        py: { xs: 8, md: 0 },
      }}
    >
      {/* Background Glow Effect */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: { xs: '300px', md: '800px' },
          height: { xs: '300px', md: '800px' },
          background: isDark
            ? 'radial-gradient(circle, rgba(0, 212, 255, 0.12) 0%, rgba(0, 212, 255, 0) 70%)'
            : 'radial-gradient(circle, rgba(0, 102, 204, 0.05) 0%, rgba(0, 102, 204, 0) 70%)',
          filter: 'blur(80px)',
          zIndex: 0,
          animation: 'float 10s ease-in-out infinite',
        }}
      />

      <Box
        sx={{
          width: '100vw',
          
          px: { xs: 2, sm: 4, md: 22 },
          position: 'relative',
          zIndex: 1
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column-reverse', md: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: { xs: 6, md: 8 }
          }}
        >
          {/* Left Content */}
          <Box
            sx={{
              flex: 1.2,
              display: 'flex',
              flexDirection: 'column',
              alignItems: { xs: 'center', md: 'flex-start' },
              textAlign: { xs: 'center', md: 'left' },
              gap: 4
            }}
          >
            <Typography
              sx={{
                fontSize: '0.9rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.3em',
                color: isDark ? '#00d4ff' : '#0066cc',
                animation: 'fadeIn 1.5s ease-out',
              }}
            >
              Building Smart & Digital Experiences
            </Typography>

            <Box sx={{ animation: 'slideInUp 1s ease-out' }}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  fontWeight: 800,
                  lineHeight: 1.1,
                  mb: 2,
                  background: isDark
                    ? 'linear-gradient(135deg, #fff 30%, #00d4ff 100%)'
                    : 'linear-gradient(135deg, #1a1a1a 30%, #0066cc 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Bharath Varma
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: { xs: '1.1rem', md: '1.3rem' },
                color: 'text.secondary',
                maxWidth: '650px',
                lineHeight: 1.6,
                fontWeight: 400,
                animation: 'slideInUp 1s ease-out 0.2s both',
              }}
            >
              I build responsive frontend applications and intelligent digital solutions using React.js, Python, FastAPI, SQL, and Machine Learning. Passionate about solving real-world problems through clean design, scalable systems, and data-driven development.
            </Typography>

            <Box
              sx={{
                mt: 4,
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: 3,
                animation: 'slideInUp 1s ease-out 0.4s both'
              }}
            >
              <Button
                variant="contained"
                size="large"
                onClick={() => {
                  const element = document.getElementById('projects');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1rem',
                  background: 'linear-gradient(135deg, #00d4ff 0%, #0066cc 100%)',
                  boxShadow: isDark 
                    ? '0 10px 30px rgba(0, 212, 255, 0.3)' 
                    : '0 10px 30px rgba(0, 102, 204, 0.2)',
                }}
              >
                View Projects
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1rem',
                  borderColor: isDark ? 'rgba(0, 212, 255, 0.5)' : 'rgba(0, 102, 204, 0.5)',
                  color: isDark ? '#00d4ff' : '#0066cc',
                  '&:hover': {
                    borderColor: isDark ? '#00d4ff' : '#0066cc',
                    background: isDark ? 'rgba(0, 212, 255, 0.05)' : 'rgba(0, 102, 204, 0.05)',
                  },
                }}
              >
                Get in Touch
              </Button>
            </Box>
          </Box>

          {/* Right Content (Image) */}
          <Box
            sx={{
              flex: 0.8,
              display: 'flex',
              justifyContent: { xs: 'center', md: 'flex-end' },
              animation: 'fadeIn 2s ease-out',
            }}
          >
            <Box
              component="img"
              src={picture}
              alt="Bharath Varma"
              sx={{
                width: '100%',
                maxWidth: { xs: '280px', md: '400px' },
                borderRadius: '40px',
                boxShadow: isDark
                  ? '0 20px 60px rgba(0, 212, 255, 0.2)'
                  : '0 20px 60px rgba(0, 102, 204, 0.15)',
                border: `1px solid ${isDark ? 'rgba(0, 212, 255, 0.2)' : 'rgba(0, 102, 204, 0.1)'}`,
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  transform: 'translateY(-15px) scale(1.02)',
                  boxShadow: isDark
                    ? '0 30px 70px rgba(0, 212, 255, 0.3)'
                    : '0 30px 70px rgba(0, 102, 204, 0.25)',
                },
              }}
            />
          </Box>
        </Box>

        {/* Stats Section */}
        <Box 
          sx={{ 
            mt: { xs: 10, md: 15 }, 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: 2, 
            justifyContent: 'center',
            animation: 'fadeIn 2.5s ease-out'
          }}
        >
          {[
            { value: '12+', label: 'PROJECTS COMPLETED', color: '#818cf8' },
            { value: '05', label: 'TECHNOLOGIES LEARNED', color: '#4db8ff' },
            { value: '5', label: 'CERTIFICATES EARNED', color: '#f59e0b' },
            { value: '500k+', label: 'LINES OF CODE', color: '#a78bfa' },
            { value: '6 Months', label: 'YEARS OF EXPERIENCE', color: '#f59e0b' },
          ].map((stat) => (
            <Box
              key={stat.label}
              sx={{
                flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 24px)', md: '1 1 calc(20% - 24px)' },
                // minWidth: '220px',
                p: { xs: 3, md: 2 },
                borderRadius: '20px',
                border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'}`,
                background: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.01)',
                textAlign: 'center',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'default',
                '&:hover': {
                  transform: 'translateY(-10px)',
                  borderColor: stat.color,
                  boxShadow: isDark 
                    ? `0 20px 40px ${stat.color}15`
                    : `0 20px 40px ${stat.color}10`,
                  '& .stat-value': {
                    transform: 'scale(1.1)',
                  }
                }
              }}
            >
              <Typography 
                className="stat-value"
                sx={{ 
                  fontSize: { xs: '2.5rem', md: '2rem' }, 
                  fontWeight: 800, 
                  color: stat.color, 
                  mb: 1, 
                  fontFamily: '"Space Grotesk", sans-serif',
                  transition: 'transform 0.4s ease'
                }}
              >
                {stat.value}
              </Typography>
              <Typography 
                sx={{ 
                  fontSize: '0.65rem', 
                  fontWeight: 700, 
                  color: 'text.secondary', 
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase'
                }}
              >
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Home;
