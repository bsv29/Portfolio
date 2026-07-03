import React from 'react';
import {
    Box,
    Typography,
    Button,
    Grid,
    useTheme as useMuiTheme,
    Chip,
    Avatar
} from '@mui/material';
import {
    Brush as BrushIcon,
    Code as CodeIcon,
    Speed as SpeedIcon,
    Devices as DevicesIcon,
    Extension as ExtensionIcon,
    CloudSync as ApiIcon,
    Security as SecurityIcon,
    BugReport as BugIcon,
    Storage as StateIcon,
    Groups as AgileIcon,
    VerifiedUser as IntegrityIcon,
    AutoGraph as GrowthIcon,
    KeyboardDoubleArrowDown as DownIcon,
    Work as WorkIcon
} from '@mui/icons-material';
import { useTheme } from '../../context/ThemeContext';

// Import assets
import experienceImg from '../../assets/Experience.jpeg';


const Experience = () => {
    const muiTheme = useMuiTheme();
    const { isDark } = useTheme();

    const modules = [
        { title: 'UI Development', desc: 'Building sophisticated, pixel-perfect interfaces with meticulous attention to detail.', icon: BrushIcon },
        { title: 'Responsive Design', desc: 'Ensuring seamless cross-device compatibility and fluid layout transitions.', icon: DevicesIcon },
        { title: 'Reusable Components', desc: 'Developing modular, atomic design systems for scalable front-end architecture.', icon: ExtensionIcon },
        { title: 'API Integration', desc: 'Connecting dynamic front-end layers with robust back-end data infrastructures.', icon: ApiIcon },
        { title: 'Performance', desc: 'Optimizing load times and runtime efficiency for elite user experiences.', icon: SpeedIcon },
        { title: 'Auth Systems', desc: 'Implementing secure authentication flows and granular state management.', icon: SecurityIcon },
        { title: 'Debug Logic', desc: 'Rigorous identification and resolution of complex software bottlenecks.', icon: BugIcon },
        { title: 'State Sync', desc: 'Managing complex global application states across distributed platforms.', icon: StateIcon }
    ];

    const lifecycle = [
        { phase: 'Requirement', desc: 'Distilling business essentials into core motifs.', step: 'STEP 01' },
        { phase: 'Prototyping', desc: 'Iteration and refining user interaction flows.', step: 'STEP 02' },
        { phase: 'Execution', desc: 'Rigorous coding with modular standards.', step: 'STEP 03' },
        { phase: 'Deployment', desc: 'Continuous integration and production signal.', step: 'STEP 04' }
    ];

    return (
        <Box sx={{
            bgcolor: 'background.default',
            color: 'text.primary',
            minHeight: '100vh',
            transition: 'background-color 0.3s ease, color 0.3s ease'
        }}>
            {/* Hero Section */}
            <Box sx={{
                pt: { xs: 8, md: 12 },
                pb: 10,
                textAlign: 'center',
                px: 2
            }}>
                
                <Typography variant="h1" sx={{
                    fontSize: { xs: '3rem', md: '5rem' },
                    fontWeight: 800,
                    mb: 3,
                    color: 'text.primary',
                    background: isDark
                        ? 'linear-gradient(135deg, #fff 30%, #00d4ff 100%)'
                        : 'linear-gradient(135deg, #1a1a1a 30%, #0066cc 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                }}>
                    Experience Layer
                </Typography>
                <Typography sx={{
                    maxWidth: '800px',
                    mx: 'auto',
                    color: 'text.secondary',
                    fontSize: '1.1rem',
                    lineHeight: 1.6,
                    mb: 6,
                    opacity: 0.8
                }}>
                    Bridging the gap between abstract theory and professional implementation — my journey is defined by the translation of complex requirements into high-performance, user-centric digital realities.
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <DownIcon sx={{
                        color: muiTheme.palette.primary.main,
                        fontSize: '2.5rem',
                        animation: 'float 3s ease-in-out infinite',
                        opacity: 0.5
                    }} />
                </Box>
            </Box>

            {/* Featured Experience Card */}
            <Box sx={{ px: { xs: 2, md: 10 }, mb: 15 }}>
                <Box sx={{
                    background: isDark
                        ? 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)'
                        : 'rgba(0,0,0,0.02)',
                    borderRadius: '40px',
                    border: `1px solid ${muiTheme.palette.divider}`,
                    p: { xs: 4, md: 6 },
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    alignItems: 'center',
                    gap: 6,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                        borderColor: muiTheme.palette.primary.main,
                        boxShadow: `0 20px 40px ${muiTheme.palette.primary.main}10`
                    }
                }}>
                    <Box sx={{ flex: 1 }}>
                        <Chip
                            label="UI HANDS ON EXPERIENCE"
                            sx={{
                                backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                                color: muiTheme.palette.primary.main,
                                fontWeight: 800,
                                fontSize: '0.65rem',
                                letterSpacing: '0.1em',
                                mb: 3,
                                borderRadius: '8px'
                            }}
                        />
                        <Typography variant="h3" sx={{ fontWeight: 800, fontSize: { xs: '1.8rem', md: '2.5rem' }, mb: 2 }}>
                            Frontend Intern — <span style={{ color: muiTheme.palette.primary.main }}>NineStars</span>
                        </Typography>
                        <Typography sx={{ color: 'text.secondary', mb: 4, lineHeight: 1.7 }}>
                            Orchestrating high-fidelity user interfaces and modular system architectures within enterprise-level development environments. Focused on delivering scalable solutions that meet rigorous enterprise standards.
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                            {['REACTJS', 'JAVASCRIPT', 'PYTHON', 'MATERIAL UI', 'FIGMA'].map((tech) => (
                                <Chip
                                    key={tech}
                                    label={tech}
                                    variant="outlined"
                                    sx={{
                                        borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                                        color: 'text.secondary',
                                        fontSize: '0.7rem',
                                        fontWeight: 700
                                    }}
                                />
                            ))}
                        </Box>
                    </Box>
                    <Box sx={{
                        flex: 0.8,
                        width: '100%',
                        position: 'relative',
                        display: 'flex',
                        justifyContent: 'center'
                    }}>
                        <Box
                            component="img"
                            src={experienceImg}
                            sx={{
                                width: '100%',
                                maxWidth: '500px',
                                borderRadius: '24px',
                                filter: isDark ? 'brightness(0.8)' : 'none',
                                border: `1px solid ${muiTheme.palette.divider}`,
                                boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                            }}
                        />
                        {/* <Avatar sx={{
                            position: 'absolute',
                            top: -20,
                            right: -20,
                            bgcolor: '#fbbf24',
                            color: '#fff',
                            width: 60,
                            height: 60,
                            boxShadow: '0 10px 20px rgba(251, 191, 36, 0.4)',
                            zIndex: 2
                        }}>
                            <WorkIcon />
                        </Avatar> */}
                    </Box>
                </Box>
            </Box>

            {/* Core Operational Modules */}
            <Box sx={{ px: { xs: 2, md: 10 }, mb: 20 }}>
                <Typography variant="h2" sx={{ textAlign: 'center', fontWeight: 800, mb: 1, fontSize: '3rem' }}>
                    Core Operational Modules
                </Typography>
                <Typography sx={{ textAlign: 'center', color: 'text.secondary', mb: 8, opacity: 0.7 }}>
                    Defined area of professional focus and execution.
                </Typography>
                <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(3, 1fr)'
                    },
                    gap: 3
                }}>
                    {modules.map((item, index) => (
                        <Box
                            key={index}
                            sx={{
                                p: 4,
                                background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.01)',
                                borderRadius: '24px',
                                border: `1px solid ${muiTheme.palette.divider}`,
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    borderColor: muiTheme.palette.primary.main,
                                    transform: 'translateY(-10px)',
                                    background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)',
                                }
                            }}
                        >
                            <Box sx={{ color: muiTheme.palette.primary.main, mb: 2 }}>
                                <item.icon fontSize="large" />
                            </Box>
                            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5 }}>
                                {item.title}
                            </Typography>
                            <Typography sx={{ color: 'text.secondary', fontSize: '0.85rem', lineHeight: 1.6 }}>
                                {item.desc}
                            </Typography>
                        </Box>
                    ))}
                </Box>

            </Box>

            {/* Development Lifecycle */}
            <Box sx={{ px: { xs: 2, md: 10 }, mb: 20 }}>
                <Typography variant="h2" sx={{ textAlign: 'center', fontWeight: 800, mb: 10, fontSize: '3rem' }}>
                    Development Lifecycle
                </Typography>
                <Grid container spacing={4}>
                    {lifecycle.map((item, index) => (
                        <Grid item xs={12} sm={6} md={3} key={index}>
                            <Box sx={{
                                borderTop: `2px solid ${muiTheme.palette.divider}`,
                                pt: 3,
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    borderTopColor: muiTheme.palette.primary.main,
                                    '& .step-text': { color: muiTheme.palette.primary.main }
                                }
                            }}>
                                <Typography className="step-text" sx={{ fontSize: '0.7rem', fontWeight: 800, color: 'text.secondary', mb: 1, transition: 'color 0.3s ease' }}>
                                    {item.step}
                                </Typography>
                                <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
                                    {item.phase}
                                </Typography>
                                <Typography sx={{ color: 'text.secondary', fontSize: '0.9rem', lineHeight: 1.6 }}>
                                    {item.desc}
                                </Typography>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Box>

            {/* Values Section */}
            <Box sx={{ px: { xs: 2, md: 2 }, mb: 10 }}>
                <Grid container spacing={2}>
                    {[
                        { title: 'Agile Synergy', desc: 'Thriving in collaborative Scrum environments, delivering value in bi-week sprints.', icon: AgileIcon, color: muiTheme.palette.primary.main },
                        { title: 'Code Integrity', desc: 'Committed to clean, documented, and sustainable codebases that enable growth.', icon: IntegrityIcon, color: '#10b981' },
                        // { title: 'Continuous Growth', desc: 'Active adoption of emerging frameworks and industrial standards to maintain edge.', icon: GrowthIcon, color: '#fbbf24' }
                    ].map((item, index) => (
                        <Grid item xs={12} md={2} key={index}>
                            <Box sx={{
                                textAlign: 'center',
                                p: 6,
                                background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                                borderRadius: '32px',
                                height: '100%',
                                border: `1px solid ${muiTheme.palette.divider}`,
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    borderColor: item.color,
                                    transform: 'scale(1.02)'
                                }
                            }}>
                                <Avatar sx={{
                                    width: 80,
                                    height: 80,
                                    bgcolor: `${item.color}20`,
                                    color: item.color,
                                    mx: 'auto',
                                    mb: 4
                                }}>
                                    <item.icon fontSize="large" />
                                </Avatar>
                                <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
                                    {item.title}
                                </Typography>
                                <Typography sx={{ color: 'text.secondary', fontSize: '1rem', lineHeight: 1.7 }}>
                                    {item.desc}
                                </Typography>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </Box>
    );
};

export default Experience;
