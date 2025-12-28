
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { AppBar,Toolbar,Box,Typography,useMediaQuery,useTheme,IconButton,Drawer} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { logout } from "../store/authSlice";
import TicketIcon from "@mui/icons-material/ConfirmationNumber";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";

const Header = () => {
    const { isLoggedIn } = useSelector((state: RootState) => state.auth);
    const dispatch = useDispatch();
    const [mobileOpen, setMobileOpen] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
     const navigate = useNavigate(); 

    const handleMenuToggle = () => {
        setMobileOpen(!mobileOpen);
    };

       const handleLogout = () => {
        dispatch(logout());
        setMobileOpen(false);
        navigate('/login'); 
    };

    // סגנון אחיד לכל הכפתורים
    const unifiedButtonStyle = {
        color: "#1a1a2e",
        backgroundColor: "#00d4ff",
        fontSize: "0.95rem",
        fontWeight: 700,
        padding: "8px 20px",
        borderRadius: "6px",
        transition: "all 0.3s ease",
        cursor: "pointer",
        border: "none",
        textDecoration: "none",
        display: 'inline-block',
        textAlign: 'center',
        "&:hover": {
            backgroundColor: "#00b8d4",
            boxShadow: "0 4px 15px rgba(0, 212, 255, 0.4)",
            transform: "translateY(-2px)",
        },
    };

    const logoutStyle = {
        ...unifiedButtonStyle,
        backgroundColor: "#ff6b6b",
        color: "#fff",
        "&:hover": {
            backgroundColor: "#ff5252",
            boxShadow: "0 4px 15px rgba(255, 107, 107, 0.4)",
            transform: "translateY(-2px)",
        },
    };

    const NavigationLinks = () => (
        <>
            {isLoggedIn ? (
                <>
                    <Box
                        component={RouterLink}
                        to={`/dashboard`}    
                        sx={unifiedButtonStyle}                    
                        onClick={() => setMobileOpen(false)}
                    >
                        Dashboard
                    </Box>
                    <Box
                        component="button"
                      onClick={handleLogout}
                        sx={logoutStyle}
                    >
                        Logout
                    </Box>
                </>
            ) : (
                <>
                    <Box
                        component={RouterLink}
                        to="/login"
                        sx={unifiedButtonStyle}
                        onClick={() => setMobileOpen(false)}
                    >
                        Login
                    </Box>
                    <Box
                        component={RouterLink}
                        to="/register"
                        sx={unifiedButtonStyle}
                        onClick={() => setMobileOpen(false)}
                    >
                        Register
                    </Box>
                </>
            )}
        </>
    );

    return (
        <AppBar
            position="sticky"
            sx={{
                background: "linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
                borderBottom: "3px solid #00d4ff",
                width: "100%",
            }}
        >
            <Toolbar
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    py: 1,
                    px: { xs: 2, sm: 3 },
                }}
            >
                {/* לוגו וכותרת */}
                <Box
                    component={RouterLink}
                    to="/"
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        textDecoration: "none",
                        cursor: "pointer",
                    }}
                >
                    <TicketIcon
                        sx={{
                            fontSize: 32,
                            color: "#00d4ff",
                            filter: "drop-shadow(0 0 8px #00d4ff)",
                        }}
                    />
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 700,
                            color: "#fff",
                            letterSpacing: "0.5px",
                            fontSize: "1.3rem",
                            display: { xs: "none", sm: "block" },
                        }}
                    >
                        Helpdesk
                    </Typography>
                </Box>

                {/* קישורים לדסקטופ */}
                {!isMobile && (
                    <Box
                        sx={{
                            display: "flex",
                            gap: 2,
                            alignItems: "center",
                        }}
                    >
                        <NavigationLinks />
                    </Box>
                )}

                {/* תפריט לנייד */}
                {isMobile && (
                    <>
                        <IconButton
                            onClick={handleMenuToggle}
                            sx={{ color: "#00d4ff" }}
                        >
                            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
                        </IconButton>
                        <Drawer
                            anchor="right"
                            open={mobileOpen}
                            onClose={handleMenuToggle}
                            sx={{
                                "& .MuiDrawer-paper": {
                                    backgroundColor: "#1a1a2e",
                                    borderLeft: "3px solid #00d4ff",
                                },
                            }}
                        >
                            <Box
                                sx={{
                                    width: 250,
                                    pt: 2,
                                    px: 2,
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 2,
                                }}
                            >
                                <NavigationLinks />
                            </Box>
                        </Drawer>
                    </>
                )}
            </Toolbar>
        </AppBar>
    );
};

export default Header;