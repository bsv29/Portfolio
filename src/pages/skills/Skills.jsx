import React from 'react';
import {
  Box,
  Typography,
  useTheme as useMuiTheme,
  Avatar
} from '@mui/material';
import {
  Code as CodeIcon,
  Storage as StorageIcon,
  Psychology as MLIcon,
  GitHub as GitHubIcon,
  Terminal as TerminalIcon,
  DataObject as DataIcon,
  CloudQueue as CloudIcon,
  DesignServices as DesignIcon,
  Web as WebIcon,
  Dataset as DatasetIcon,
  Handyman as ToolIcon
} from '@mui/icons-material';
import { useTheme } from '../../context/ThemeContext';

const SkillCard = ({ title, icon: Icon, skills, isDark, muiTheme }) => (
  <Box
    sx={{
      flex: 1,
      minWidth: { xs: '100%', md: '300px' },
      p: 4,
      borderRadius: '24px',
      border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)'}`,
      background: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.01)',
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateY(-5px)',
        borderColor: muiTheme.palette.primary.main,
        boxShadow: `0 20px 40px ${muiTheme.palette.primary.main}10`
      }
    }}
  >
    <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
      <Box sx={{
        p: 1.5,
        borderRadius: '12px',
        bgcolor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
        color: muiTheme.palette.primary.main
      }}>
        <Icon />
      </Box>
      <Typography sx={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>
        {title}
      </Typography>
    </Box>

    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {skills.map((skill) => (
        <Box
          key={skill.name}
          sx={{
            p: 2.5,
            borderRadius: '16px',
            bgcolor: isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)',
            border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)'}`,
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography sx={{ fontWeight: 600, fontSize: '0.95rem' }}>{skill.name}</Typography>
            <Typography sx={{
              fontSize: '0.7rem',
              fontWeight: 700,
              color: muiTheme.palette.primary.main,
              textTransform: 'uppercase',
              letterSpacing: '0.1em'
            }}>
              {skill.level}
            </Typography>
          </Box>
          <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary', lineHeight: 1.4 }}>
            {skill.desc}
          </Typography>
        </Box>
      ))}
    </Box>
  </Box>
);

const ToolCard = ({ icon: Icon, label, isDark }) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 1.5,
      p: 3,
      minWidth: '110px',
      borderRadius: '16px',
      border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)'}`,
      background: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.01)',
      transition: 'all 0.2s ease',
      cursor: 'default',
      '&:hover': {
        background: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)',
        transform: 'scale(1.05)'
      }
    }}
  >
    <Icon sx={{ fontSize: '24px', opacity: 0.8 }} />
    <Typography sx={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', opacity: 0.6 }}>
      {label}
    </Typography>
  </Box>
);

const Skills = () => {
  const muiTheme = useMuiTheme();
  const { isDark } = useTheme();

  const skillData = [
    {
      title: 'Frontend Development',
      icon: WebIcon,
      skills: [
        { name: 'React.js & Next.js', level: 'Advanced', desc: 'SSR, ISR, State Management, Custom Hooks' },
        { name: 'Tailwind CSS', level: 'Expert', desc: 'Utility-First Architecture, Design Systems' },
        // { name: 'TypeScript', level: 'Fluent', desc: 'Type Safety, Generic Systems, Decorators' }
      ]
    },
    {
      title: 'Backend Foundation',
      icon: StorageIcon,
      skills: [
        { name: 'FastAPI', level: 'Basic', desc: 'RESTful API, Microservices' },
        { name: 'SQL', level: 'Intermediate', desc: 'Relational schemas' },
        // { name: 'Cloud Infrastructure', level: 'Hands-on', desc: 'Docker, AWS S3, CI/CD Pipelines' }
      ]
    },
    {
      title: 'Machine Learning & DS',
      icon: MLIcon,
      skills: [
        { name: 'Scikit-learn / PyTorch', level: 'Theoretical', desc: 'Linear Regression, Logistic Regression, SVM, Navies Bayes' },
        { name: 'Python Data Stack', level: 'Advanced', desc: 'Pandas, NumPy, Matplotlib' },
        // { name: 'LLM Integration', level: 'Emerging', desc: 'OpenAI API, LangChain, Vector Databases' }
      ]
    }
  ];

  const tools = [
    { icon: CodeIcon, label: 'VS CODE' },
    { icon: GitHubIcon, label: 'GITHUB' },
    { icon: TerminalIcon, label: 'TERMINAL' },
    // { icon: DatasetIcon, label: 'MONGODB' },
    { icon: StorageIcon, label: 'MYSQL' },
    { icon: CloudIcon, label: 'DOCKER' },
    { icon: DesignIcon, label: 'STITCH' },
    { icon: DatasetIcon, label: 'GOOGLE COLAB' }
  ];

  return (
    <Box sx={{ py: { xs: 8, md: 12 }, px: { xs: 3, md: 6 }, bgcolor: 'background.default' }}>
      <Box sx={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: { xs: 8, md: 12 } }}>

          <Typography variant="h2" sx={{
            fontWeight: 800,
            fontSize: { xs: '2.5rem', md: '4rem' },
            mb: 3,
            color: 'text.primary',
            background: 'none',
            WebkitTextFillColor: 'currentColor'
          }}>
            Skill Architecture
          </Typography>
          <Typography sx={{
            color: 'text.secondary',
            maxWidth: '600px',
            margin: '0 auto',
            fontSize: '1.1rem',
            lineHeight: 1.6
          }}>
            A granular breakdown of core competencies, engineering methodologies, and
            intelligent systems optimized for high-performance scale.
          </Typography>
        </Box>

        {/* Skill Cards Grid */}
        <Box sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: 4,
          mb: { xs: 12, md: 20 }
        }}>
          {skillData.map((category) => (
            <SkillCard
              key={category.title}
              {...category}
              isDark={isDark}
              muiTheme={muiTheme}
            />
          ))}
        </Box>

        {/* Vision Section */}
        <Box sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: 'center',
          gap: { xs: 8, md: 12 },
          mb: { xs: 12, md: 20 }
        }}>
          <Box sx={{ flex: 1, position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <Box sx={{
              width: { xs: '320px', md: '450px' },
              height: { xs: '320px', md: '450px' },
              borderRadius: '50%',
              border: `1px dashed ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              animation: 'spin 40s linear infinite',
              '@keyframes spin': {
                '0%': { transform: 'rotate(0deg)' },
                '100%': { transform: 'rotate(360deg)' }
              }
            }}>
              {/* Outer Satellites (Rotating with the outer ring) */}
              {[
                { label: 'ML', color: '#818cf8', angle: 0 },
                { label: 'SQL', color: '#4db8ff', angle: 120 },
                { label: 'FASTAPI', color: '#10b981', angle: 240 }
              ].map((sat) => (
                <Box
                  key={sat.label}
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    bgcolor: 'background.paper',
                    border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: isDark ? `0 0 20px ${sat.color}20` : 'none',
                    transform: `translate(-50%, -50%) rotate(${sat.angle}deg) translate(225px) rotate(-${sat.angle}deg) rotate(-spin)`,
                    // Complex transform to keep text upright while orbiting
                    transform: `rotate(${sat.angle}deg) translate(${muiTheme.breakpoints.up('md') ? '225px' : '160px'}) rotate(-${sat.angle}deg)`,
                  }}
                >
                  <Box sx={{
                    animation: 'counterSpin 40s linear infinite',
                    '@keyframes counterSpin': {
                      '0%': { transform: 'rotate(0deg)' },
                      '100%': { transform: 'rotate(-360deg)' }
                    }
                  }}>
                    <Typography sx={{ fontSize: '0.6rem', fontWeight: 900, color: sat.color }}>{sat.label}</Typography>
                  </Box>
                </Box>
              ))}

              <Box sx={{
                width: '70%',
                height: '70%',
                borderRadius: '50%',
                border: `1px dashed ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                animation: 'spin 25s linear infinite reverse',
              }}>
                {/* Inner Satellites */}
                {[
                  { label: 'PYTHON', color: '#fbbf24', angle: 45 },
                  { label: 'REACT', color: '#61dafb', angle: 225 }
                ].map((sat) => (
                  <Box
                    key={sat.label}
                    sx={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: 42,
                      height: 42,
                      borderRadius: '50%',
                      bgcolor: 'background.paper',
                      border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transform: `rotate(${sat.angle}deg) translate(${muiTheme.breakpoints.up('md') ? '155px' : '110px'}) rotate(-${sat.angle}deg)`,
                    }}
                  >
                    <Box sx={{
                      animation: 'spin 25s linear infinite',
                      '@keyframes spin': {
                        '0%': { transform: 'rotate(0deg)' },
                        '100%': { transform: 'rotate(360deg)' }
                      }
                    }}>
                      <Typography sx={{ fontSize: '0.55rem', fontWeight: 900, color: sat.color }}>{sat.label}</Typography>
                    </Box>
                  </Box>
                ))}

                <Box sx={{
                  width: '60%',
                  height: '60%',
                  borderRadius: '50%',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: isDark ? 'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)' : 'none',
                  boxShadow: isDark ? '0 0 40px rgba(0,212,255,0.05)' : 'none',
                  animation: 'none' // Central core doesn't rotate
                }}>
                  <Typography sx={{ fontSize: '0.6rem', fontWeight: 800, opacity: 0.5, mb: 0.5 }}>CORE</Typography>
                  <Typography sx={{ fontSize: '1.2rem', fontWeight: 900, letterSpacing: '0.1em' }}>STACK</Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box sx={{ flex: 1.5 }}>
            <Typography sx={{
              fontSize: '0.7rem',
              fontWeight: 800,
              color: muiTheme.palette.primary.main,
              letterSpacing: '0.2em',
              mb: 3
            }}>
              VISION_01
            </Typography>
            <Typography variant="h2" sx={{
              fontWeight: 800,
              fontSize: { xs: '2.5rem', md: '2.5rem' },
              lineHeight: 1.1,
              mb: 4,
              color: 'text.primary',
              background: 'none',
              WebkitTextFillColor: 'currentColor'
            }}>
              "Frontend precision meets 
              Intelligent problem solving."
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ width: 40, height: 1, bgcolor: 'divider' }} />
              {/* <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', opacity: 0.6 }}>
                v.2.0.8 // Premium Deployment
              </Typography> */}
            </Box>
          </Box>
        </Box>

        {/* Tools Section */}
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 6 }}>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>Tools & Environment</Typography>
            <Typography sx={{ fontSize: '0.65rem', fontWeight: 800, opacity: 0.5, letterSpacing: '0.1em' }}>02 / WORKFLOW</Typography>
          </Box>
          <Box sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 2,
            justifyContent: { xs: 'center', md: 'flex-start' }
          }}>
            {tools.map((tool) => (
              <ToolCard key={tool.label} {...tool} isDark={isDark} />
            ))}
          </Box>
        </Box>

      </Box>
    </Box>
  );
};

export default Skills;