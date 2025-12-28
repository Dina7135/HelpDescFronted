import { Box, Container, Typography, IconButton, Link } from '@mui/material';
import TicketIcon from '@mui/icons-material/ConfirmationNumber';
import YouTubeIcon from '@mui/icons-material/YouTube';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const Footer = () => {
    return (
        <Box
            component="footer"
            sx={{
                background: 'linear-gradient(135deg, #0f3460 0%, #1a1a2e 100%)', // גרדיאנט הפוך מה-header
                borderTop: '3px solid #00d4ff',
                color: 'white',
                py: 3, // ריווח פנימי
                mt: 'auto', // דוחף את הפוטר לתחתית הדף
                boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.3)',
            }}
        >
            <Container maxWidth="lg">
                <Box sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexDirection: { xs: 'column', sm: 'row' }, // עמודה במובייל, שורה בדסקטופ
                    gap: 2,
                    textAlign: { xs: 'center', sm: 'left' },
                }}>
                    {/* צד שמאל: לוגו וזכויות יוצרים */}
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                    }}>
                        <TicketIcon sx={{
                            fontSize: 32,
                            color: '#00d4ff',
                            filter: 'drop-shadow(0 0 8px #00d4ff)',
                        }} />
                        <Typography variant="body1" sx={{ fontSize: '0.9rem' }}>
                            &copy; {new Date().getFullYear()} Helpdesk System. All rights to Dini Ginzburg
                        </Typography>
                    </Box>

                    {/* צד ימין: אייקונים חברתיים */}
                    <Box>
                        <IconButton
                            component={Link}
                            href="https://www.youtube.com" // יש להחליף בקישור הנכון
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="YouTube"
                            sx={{
                                color: 'white',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    color: '#FF0000',
                                    transform: 'scale(1.2)',
                                }
                            }}
                        >
                            <YouTubeIcon />
                        </IconButton>
                        <IconButton
                            component={Link}
                            href="https://wa.me/972500000000" // יש להחליף במספר הנכון
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="WhatsApp"
                            sx={{
                                color: 'white',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    color: '#25D366',
                                    transform: 'scale(1.2)',
                                }
                            }}
                        >
                            <WhatsAppIcon />
                        </IconButton>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}

export default Footer;