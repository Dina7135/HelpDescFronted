import { Box, Button, Container, Grid, Typography, Card, CardContent } from '@mui/material';
import { Link } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SpeedIcon from '@mui/icons-material/Speed';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import SecurityIcon from '@mui/icons-material/Security';

const features = [
    {
        icon: <SpeedIcon fontSize="large" sx={{ color: '#00d4ff' }} />,
        title: 'ניהול יעיל ומהיר',
        description: 'מערכת מתקדמת לניהול קריאות המאפשרת טיפול מהיר ויעיל בפניות לקוחות.',
    },
    {
        icon: <SupportAgentIcon fontSize="large" sx={{ color: '#00d4ff' }} />,
        title: 'תמיכה מקצועית',
        description: 'צוותי תמיכה וניהול יכולים לעקוב ולטפל בקריאות בקלות ובצורה מסודרת.',
    },
    {
        icon: <SecurityIcon fontSize="large" sx={{ color: '#00d4ff' }} />,
        title: 'מאובטח ואמין',
        description: 'המידע שלך מאובטח באמצעות המערכות המתקדמות ביותר, עם דגש על פרטיות.',
    },
];

const Home = () => {
    return (
        <Box sx={{
            color: '#fff',
            py: { xs: 4, md: 8 },
            textAlign: 'center',
        }}>
            <Container maxWidth="lg">
                {/* Hero Section */}
                <Typography
                    variant="h2"
                    component="h1"
                    sx={{
                        fontWeight: 'bold',
                        mb: 2,
                        background: 'linear-gradient(45deg, #00d4ff, #fff)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}
                >
                    Welcome to the Ticket Management System
                </Typography>
                <Typography variant="h6" component="p" sx={{ mb: 4, color: 'rgba(255, 255, 255, 0.7)', maxWidth: '700px', mx: 'auto' }}>
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 8 }}>
                    <Button
                        component={Link}
                        to="/login"
                        variant="contained"
                        endIcon={<ArrowForwardIcon />}
                        sx={{
                            backgroundColor: '#00d4ff',
                            color: '#1a1a2e',
                            fontWeight: 'bold',
                            fontSize: '1rem',
                            px: 4,
                            py: 1.5,
                            '&:hover': { backgroundColor: '#00b8d4' }
                        }}
                    >
                        Login
                    </Button>
                    <Button
                        component={Link}
                        to="/register"
                        variant="outlined"
                        sx={{
                            borderColor: '#00d4ff',
                            color: '#00d4ff',
                            fontWeight: 'bold',
                            fontSize: '1rem',
                            px: 4,
                            py: 1.5,
                            '&:hover': {
                                backgroundColor: 'rgba(0, 212, 255, 0.1)',
                                borderColor: '#00b8d4'
                            }
                        }}
                    >
                        Register
                    </Button>
                </Box>

                                  <Grid container spacing={4} justifyContent="center">
                    {features.map((feature, index) => (
                        <Grid item xs={12} md={4} key={index}>
                            <Card sx={{
                                background: 'linear-gradient(145deg, #1a1a2e, #0f3460)',
                                border: '1px solid rgba(0, 212, 255, 0.2)',
                                borderRadius: '12px',
                                color: '#fff',
                                height: '100%',
                                display: 'flex', // הוספה כדי לשפר את הגמישות
                            }}>
                                <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <Box sx={{ mb: 2 }}>
                                        {feature.icon}
                                    </Box>
                                    <Typography variant="h5" component="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                                        {feature.title}
                                    </Typography>
                                    <Typography sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                                        {feature.description}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
}

export default Home;