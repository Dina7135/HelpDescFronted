import { useState } from "react";
import { Box, Button, Typography, Container } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import ShowTicket from "../showTickets";
import AddTicket from "./addTicket";

const DashboardCustomer = () => {
    const [openAddTicket, setOpenAddTicket] = useState(false);

    return (
        <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>

            <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                mb: 4,
                px: 3 
            }}>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: '#1a1a2e' }}>
                    הפניות שלי
                </Typography>
                
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => setOpenAddTicket(true)}
                    sx={{
                        backgroundColor: '#00d4ff',
                        color: '#1a1a2e',
                        fontWeight: 'bold',
                        '&:hover': { backgroundColor: '#00b8d4' }
                    }}
                >
                    New Ticket
                </Button>
            </Box>

            <AddTicket open={openAddTicket} onClose={() => setOpenAddTicket(false)} />
            <ShowTicket />
        </Container>
    );
}

export default DashboardCustomer;