import React from 'react';
import {
    Box,
    Typography,
    Button,
    useTheme as useMuiTheme,
    Chip,
    IconButton
} from '@mui/material';
import {
    GitHub as GitHubIcon,
    Launch as LaunchIcon,
    Code as CodeIcon,
    Layers as LayersIcon,
    Star as StarIcon,
    KeyboardDoubleArrowDown as DownIcon,
    FolderSpecial as ProjectIcon
} from '@mui/icons-material';
import { useTheme } from '../../context/ThemeContext';
import urbanCartImg from '../../assets/Urban Cart.png';

// Project Images (using generated assets)
const jobbyImg = "C:/Users/Bharath Varma/.gemini/antigravity/brain/94cfe369-3b41-4c99-bd6f-3a456993d254/jobby_app_thumbnail_1778139466011.png";
const taskNestImg = "C:/Users/Bharath Varma/.gemini/antigravity/brain/94cfe369-3b41-4c99-bd6f-3a456993d254/task_nest_thumbnail_1778139481067.png";

const Projects = () => {
    const muiTheme = useMuiTheme();
    const { isDark } = useTheme();

    const projects = [
        {
            title: 'Jobby App',
            desc: 'Built a frontend-only job portal using React that allows users to search, filter, and view job listings with a detailed job view, inspired by the Jobby App UI.',
            tech: ['React (Vite)', 'Tailwind CSS'],
            img: jobbyImg,
            github: '#',
            live: '#',
            featured: false
        },
        {
            title: 'Task Nest',
            desc: 'Built a task management user interface using React and Tailwind CSS. Implemented task creation, editing, deletion, and filtering on UI level.Developed reusable components and clean layout structure.',
            tech: ['React (Vite)', 'Tailwind CSS'],
            img: taskNestImg,
            github: '#',
            live: '#',
            featured: false
        },
        {
            title: 'Urban Cart',
            desc: 'Built a frontend-only e-commerce application using React, Vite, Tailwind CSS, and React Router.Implemented product browsing, cart, checkout flow, and protected routes using Context API.Focused on clean UI, reusable components, and scalable state management.',
            tech: ['React (Vite)', 'Tailwind CSS', 'React Router', 'Context API'],
            img: urbanCartImg,
            github: '#',
            live: 'https://urban-cart-7sp69dj7u-bharath-varmas-projects-89fec3be.vercel.app/cart',
            featured: false
        }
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
                        ? 'linear-gradient(to bottom, #fff 0%, rgba(255,255,255,0.7) 100%)'
                        : 'linear-gradient(to bottom, #1a1a1a 0%, #444 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                }}>
                    Project Vault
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
                    Exploring the intersection of high-performance engineering and intuitive design. Each project represents a milestone in technical mastery and architectural innovation.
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

            {/* Featured Project */}
            {/* <Box sx={{ px: { xs: 2, md: 10 }, mb: 15 }}>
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
                            icon={<StarIcon sx={{ color: '#fbbf24 !important', fontSize: '1rem' }} />}
                            label="FEATURED PROJECT"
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
                            Vision AI — <span style={{ color: muiTheme.palette.primary.main }}>V4 Core</span>
                        </Typography>
                        <Typography sx={{ color: 'text.secondary', mb: 4, lineHeight: 1.7 }}>
                            A high-fidelity implementation of neural networks for visual recognition, optimized for real-time edge processing and seamless React integration.
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 4 }}>
                            {['REACTJS', 'TENSORFLOW', 'FASTAPI', 'ML CORE'].map((tech) => (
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
                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <Button
                                variant="contained"
                                startIcon={<LaunchIcon />}
                                sx={{ borderRadius: '12px', px: 3 }}
                            >
                                Live Demo
                            </Button>
                            <IconButton sx={{ bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}>
                                <GitHubIcon />
                            </IconButton>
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
                            src={project1}
                            sx={{
                                width: '100%',
                                maxWidth: '500px',
                                borderRadius: '24px',
                                filter: isDark ? 'brightness(0.8)' : 'none',
                                border: `1px solid ${muiTheme.palette.divider}`,
                                boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                            }}
                        />
                    </Box>
                </Box>
            </Box> */}

            {/* Projects Grid */}
            <Box sx={{ px: { xs: 2, md: 10 }, mb: 20 }}>
                <Typography variant="h2" sx={{ textAlign: 'center', fontWeight: 800, mb: 1, fontSize: '3rem' }}>
                    Project Catalog
                </Typography>
                <Typography sx={{ textAlign: 'center', color: 'text.secondary', mb: 8, opacity: 0.7 }}>
                    A curated selection of technical implementations and research assets.
                </Typography>
                <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(3, 1fr)'
                    },
                    gap: 4
                }}>
                    {projects.filter(p => !p.featured).map((project, index) => (
                        <Box
                            key={index}
                            sx={{
                                p: 4,
                                background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.01)',
                                borderRadius: '32px',
                                border: `1px solid ${muiTheme.palette.divider}`,
                                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                '&:hover': {
                                    borderColor: muiTheme.palette.primary.main,
                                    transform: 'translateY(-10px)',
                                    background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)',
                                }
                            }}
                        >
                            <Box
                                component="img"
                                src={project.img}
                                sx={{
                                    width: '100%',
                                    height: '240px',
                                    objectFit: 'cover',
                                    borderRadius: '20px',
                                    mb: 4,
                                    border: `1px solid ${muiTheme.palette.divider}`,
                                }}
                            />
                            <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
                                {project.title}
                            </Typography>
                            <Typography sx={{ color: 'text.secondary', fontSize: '0.9rem', lineHeight: 1.6, mb: 3, flex: 1 }}>
                                {project.desc}
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                                {project.tech.map((t) => (
                                    <Chip
                                        key={t}
                                        label={t}
                                        size="small"
                                        sx={{
                                            fontSize: '0.65rem',
                                            fontWeight: 700,
                                            bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'
                                        }}
                                    />
                                ))}
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Box sx={{ display: 'flex', gap: 1 }}>
                                    <IconButton size="small" sx={{ color: muiTheme.palette.primary.main }}>
                                        <GitHubIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton 
                                        size="small" 
                                        sx={{ color: muiTheme.palette.primary.main }}
                                        onClick={() => project.live !== '#' && window.open(project.live, '_blank')}
                                    >
                                        <LaunchIcon fontSize="small" />
                                    </IconButton>
                                </Box>
                                <Button size="small" sx={{ fontWeight: 800 }}>
                                    Details
                                </Button>
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Box>

        </Box>
    );
};

export default Projects;
