import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import ReportProblemIcon from '@mui/icons-material/ReportProblem';

const NotFoundPage = () => {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '80vh',
                textAlign: 'center',
                p: 3,
                color: '#fff'
            }}
        >
            <ReportProblemIcon sx={{ fontSize: 100, color: 'rgba(255, 255, 255, 0.3)' }} />
            <Typography
                variant="h1"
                component="h1"
                sx={{
                    fontSize: '6rem',
                    fontWeight: 'bold',
                    color: 'rgba(0, 212, 255, 0.5)',
                    textShadow: '0 4px 15px rgba(0, 212, 255, 0.2)'
                }}
            >
                404
            </Typography>
            <Typography variant="h5" sx={{ mb: 3, color: 'rgba(255, 255, 255, 0.8)' }}>
                Oops! Page Not Found.
            </Typography>
            <Typography sx={{ mb: 4, color: 'rgba(255, 255, 255, 0.6)' }}>
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </Typography>
            <Button
                component={Link}
                to="/"
                variant="contained"
                sx={{
                    backgroundColor: '#00d4ff',
                    color: '#1a1a2e',
                    fontWeight: 'bold',
                    '&:hover': { backgroundColor: '#00b8d4' }
                }}
            >
                Go to Homepage
            </Button>
        </Box>
    );
};

export default NotFoundPage;