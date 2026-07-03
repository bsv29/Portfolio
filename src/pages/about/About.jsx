import React from 'react';
import {
  Box,
  Typography,
  useTheme as useMuiTheme,
  Button,
  Avatar
} from '@mui/material';
import {
  Code as CodeIcon,
  Psychology as MLIcon,
  Terminal as TerminalIcon,
  Storage as StorageIcon,
  Analytics as DataIcon,
  MilitaryTech as AchievementIcon,
  School as EducationIcon,
  BusinessCenter as IndustryIcon,
  RocketLaunch as LaunchIcon,
  Search as ProblemIcon,
  Brush as DesignIcon,
  Update as LearningIcon,
  Security as ScalableIcon
} from '@mui/icons-material';
import { useTheme } from '../../context/ThemeContext';

const SpecCard = ({ title, desc, icon: Icon, color, isDark }) => (
  <Box
    sx={{
      flex: '1 1 calc(33.33% - 24px)',
      minWidth: '280px',
      p: 4,
      borderRadius: '16px',
      border: `1px solid ${color}40`,
      background: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.01)',
      position: 'relative',
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateY(-5px)',
        background: `${color}05`,
        borderColor: color,
        boxShadow: `0 10px 30px ${color}15`
      }
    }}
  >
    <Box sx={{ color: color, mb: 2 }}>
      <Icon />
    </Box>
    <Typography sx={{ fontWeight: 800, fontSize: '1.1rem', mb: 1.5 }}>{title}</Typography>
    <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary', lineHeight: 1.6 }}>{desc}</Typography>
  </Box>
);

const TimelinePoint = ({ title, desc, align, color, isDark }) => (
  <Box sx={{
    display: 'flex',
    justifyContent: align === 'left' ? 'flex-end' : 'flex-start',
    width: '100%',
    position: 'relative',
    mb: 12
  }}>
    <Box sx={{
      width: { xs: '85%', md: '42%' },
      textAlign: { xs: 'left', md: align }
    }}>
      <Typography sx={{
        fontSize: '0.65rem',
        fontWeight: 800,
        color: color,
        letterSpacing: '0.1em',
        mb: 1
      }}>
        {title}
      </Typography>
      <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary', lineHeight: 1.6 }}>
        {desc}
      </Typography>
    </Box>
    {/* Dot */}
    <Box sx={{
      position: 'absolute',
      left: { xs: '-8px', md: '50%' },
      top: 0,
      transform: 'translateX(-50%)',
      width: 16,
      height: 16,
      borderRadius: '50%',
      bgcolor: color,
      boxShadow: `0 0 15px ${color}`,
      zIndex: 2,
      '&::before': {
        content: '""',
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 32,
        height: 32,
        borderRadius: '50%',
        border: `1px solid ${color}40`,
      }
    }} />
  </Box>
);

const About = () => {
  const muiTheme = useMuiTheme();
  const { isDark } = useTheme();

  const specs = [
    // { title: 'Frontend Developer', desc: 'Crafting pixel-perfect, responsive interfaces with performance-first methodologies.', icon: WebIcon, color: '#818cf8' },
    { title: 'React.js Specialist', desc: 'Building scalable SPAs and complex state management systems with modern hooks.', icon: CodeIcon, color: '#61dafb' },
    { title: 'Python + FastAPI', desc: 'Deploying robust, high-speed asynchronous backends for modern web applications.', icon: TerminalIcon, color: '#fbbf24' },
    { title: 'ML Enthusiast', desc: 'Applying neural networks and predictive models to solve real-world automation challenges.', icon: MLIcon, color: '#f87171' },
    { title: 'Data Science Explorer', desc: 'Discovering insights through rigorous data analysis and interactive dashboards.', icon: DataIcon, color: '#10b981' },
    { title: 'Problem Solver', desc: 'Deconstructing complex requirements into elegant, maintainable technical solutions.', icon: ProblemIcon, color: '#a78bfa' }
  ];

  const strengths = [
    { icon: CodeIcon, label: 'Clean Code' },
    { icon: ProblemIcon, label: 'Problem Solving' },
    { icon: ScalableIcon, label: 'Scalable Thinking' },
    { icon: DesignIcon, label: 'UI Precision' },
    { icon: LearningIcon, label: 'Continuous Learning' },
    { icon: LaunchIcon, label: 'Real-world Impact' }
  ];

  return (
    <Box sx={{ py: { xs: 8, md: 15 }, px: { xs: 3, md: 6 }, bgcolor: 'background.default' }}>
      <Box sx={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header Section */}
        <Box sx={{ textAlign: 'center', mb: 15 }}>
          <Typography sx={{
            fontSize: '0.7rem',
            fontWeight: 800,
            color: muiTheme.palette.primary.main,
            letterSpacing: '0.3em',
            mb: 2,
            textTransform: 'uppercase'
          }}>
            ENGINEERING IDENTITY
          </Typography>
          <Typography variant="h1" sx={{
            fontWeight: 800,
            fontSize: { xs: '3rem', md: '5rem' },
            mb: 4,
            lineHeight: 1.1,
            color: 'text.primary',
            background: 'none',
            WebkitTextFillColor: 'currentColor'
          }}>
            Frontend <span style={{ color: muiTheme.palette.primary.main, fontStyle: 'italic' }}>Developer</span> +<br />
            <span style={{ color: '#fbbf24' }}>ML Enthusiast</span>
          </Typography>
          <Typography sx={{
            color: 'text.secondary',
            maxWidth: '650px',
            margin: '0 auto',
            fontSize: '1.2rem',
            lineHeight: 1.6,
            opacity: 0.8
          }}>
            Bridging high-performance digital interfaces with the boundless potential of intelligent computation.
          </Typography>
        </Box>

        {/* Specialization Grid */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 20 }}>
          {specs.map((spec) => (
            <SpecCard key={spec.title} {...spec} isDark={isDark} />
          ))}
        </Box>

        {/* Progress Path (Timeline) */}
        <Box sx={{ mb: 25, position: 'relative' }}>
          <Typography sx={{ fontSize: '0.65rem', fontWeight: 800, color: 'divider', letterSpacing: '0.3em', textAlign: 'center', mb: 2 }}>STRATEGY</Typography>
          <Typography variant="h2" sx={{ fontWeight: 800, textAlign: 'center', mb: 15, fontSize: '3rem' }}>Progress Path</Typography>

          <Box sx={{ position: 'relative', py: 5 }}>
            {/* Center Line */}
            <Box sx={{
              position: 'absolute',
              left: { xs: '0', md: '50%' },
              top: 0,
              bottom: 0,
              width: '1px',
              background: `linear-gradient(to bottom, transparent, ${muiTheme.palette.divider} 10%, ${muiTheme.palette.divider} 90%, transparent)`,
              transform: 'translateX(-50%)'
            }} />

            <TimelinePoint align="left" color="#818cf8" title="Learning Frontend" desc="Mastering the fundamentals of semantic HTML, modern CSS, Tailwind CSS and core React." isDark={isDark} />
            <TimelinePoint align="right" color="#10b981" title="Professional Internship" desc="Currently working as a Frontend Intern at NineStars, building responsive and user-friendly web interfaces using modern frontend technologies. Contributing to real-world projects through UI development, component-based architecture, API integration, debugging, and improving overall user experience with clean and scalable code." isDark={isDark} />
            <TimelinePoint align="left" color="#fbbf24" title="Learning Backend APIs" desc="Utilizing Python and FastAPI to create performant, asynchronous microservices." isDark={isDark} />
            <TimelinePoint align="right" color="#f87171" title="Learning ML" desc="Learning and Implementing machine learning models to identify patterns" isDark={isDark} />
            <TimelinePoint align="left" color="#61dafb" title="Strengthning SQL Skills" desc="Enhancing my SQL Skills to build efficient database schemas and queries." isDark={isDark} />
          </Box>
        </Box>

        {/* Educational Info Section */}
        <Box sx={{ mb: 20 }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              textAlign: 'center',
              mb: 8,
              fontSize: { xs: '2.5rem', md: '3.5rem' }
            }}
          >
            Educational Info
          </Typography>

          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: 4
            }}
          >
            {/* 10th Class Card */}
            <Box
              sx={{
                flex: 1,
                p: 5,
                borderRadius: '24px',
                background: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
                border: `1px solid ${muiTheme.palette.divider}`,
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: muiTheme.palette.primary.main,
                  transform: 'translateY(-5px)',
                  boxShadow: `0 10px 30px ${muiTheme.palette.primary.main}10`
                }
              }}
            >
              <Typography sx={{ fontSize: '0.6rem', fontWeight: 800, color: muiTheme.palette.primary.main, mb: 2, letterSpacing: '0.15em' }}>SECONDARY</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>10th Class</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: muiTheme.palette.primary.main + '20', color: muiTheme.palette.primary.main }}><EducationIcon /></Avatar>
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>Board: SSC</Typography>
                  <Typography sx={{ fontSize: '1.1rem', fontWeight: 800, color: muiTheme.palette.primary.main }}>9.7 CGPA</Typography>
                  <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>Completed Secondary Education with Distinction.</Typography>
                </Box>
              </Box>
            </Box>

            {/* Intermediate Card */}
            <Box
              sx={{
                flex: 1,
                p: 5,
                borderRadius: '24px',
                background: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
                border: `1px solid ${muiTheme.palette.divider}`,
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: muiTheme.palette.primary.main,
                  transform: 'translateY(-5px)',
                  boxShadow: `0 10px 30px ${muiTheme.palette.primary.main}10`
                }
              }}
            >
              <Typography sx={{ fontSize: '0.6rem', fontWeight: 800, color: muiTheme.palette.primary.main, mb: 2, letterSpacing: '0.15em' }}>HIGHER SECONDARY</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>Intermediate</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: muiTheme.palette.primary.main + '20', color: muiTheme.palette.primary.main }}><EducationIcon /></Avatar>
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>Board: BIEAP (MPC)</Typography>
                  <Typography sx={{ fontSize: '1.1rem', fontWeight: 800, color: muiTheme.palette.primary.main }}>9.1 CGPA</Typography>
                  <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>Specialized in Math, Physics & Chemistry.</Typography>
                </Box>
              </Box>
            </Box>

            {/* B.Tech Card */}
            <Box
              sx={{
                flex: 1,
                p: 5,
                borderRadius: '24px',
                background: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
                border: `1px solid ${muiTheme.palette.divider}`,
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: muiTheme.palette.primary.main,
                  transform: 'translateY(-5px)',
                  boxShadow: `0 10px 30px ${muiTheme.palette.primary.main}10`
                }
              }}
            >
              <Typography sx={{ fontSize: '0.6rem', fontWeight: 800, color: muiTheme.palette.primary.main, mb: 2, letterSpacing: '0.15em' }}>UNDERGRADUATE</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>B.Tech</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: muiTheme.palette.primary.main + '20', color: muiTheme.palette.primary.main }}><EducationIcon /></Avatar>
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>VIT, Amaravati</Typography>
                  <Typography sx={{ fontSize: '1.1rem', fontWeight: 800, color: muiTheme.palette.primary.main }}>8.2 CGPA</Typography>
                  <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>Vellore Institute of Technology</Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Strengths & Philosophy */}
        <Box sx={{ mb: 25 }}>
          <Typography variant="h2" sx={{ fontWeight: 800, textAlign: 'center', mb: 10, fontSize: '3rem' }}>Strengths & Philosophy</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1fr 1fr 1fr' }, gap: 3 }}>
            {strengths.map((s) => (
              <Box key={s.label} sx={{
                p: 4,
                textAlign: 'center',
                borderRadius: '16px',
                border: `1px solid ${muiTheme.palette.divider}`,
                background: isDark ? 'rgba(255,255,255,0.01)' : 'rgba(0,0,0,0.01)',
                transition: 'all 0.3s ease',
                '&:hover': { transform: 'translateY(-5px)', borderColor: muiTheme.palette.primary.main }
              }}>
                <s.icon sx={{ mb: 2, color: muiTheme.palette.primary.main, opacity: 0.8 }} />
                <Typography sx={{ fontSize: '0.8rem', fontWeight: 700 }}>{s.label}</Typography>
              </Box>
            ))}
          </Box>
        </Box>


      </Box>
    </Box>
  );
};

export default About;