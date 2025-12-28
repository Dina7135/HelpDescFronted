
import {useLoaderData, useNavigate, useNavigation } from "react-router-dom";
import {  type ticket } from "../../service/tickets";
import type { RootState } from "../../store/store";
import {  useSelector } from "react-redux";
import { Box, Typography, Card, CardContent, CardActions, Button, Chip, Divider, CircularProgress } from "@mui/material";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import InfoIcon from '@mui/icons-material/Info';
import LowPriorityIcon from '@mui/icons-material/LowPriority';
import SetStatus from "./setStatus";
import ChangePriority from "./admin/changePriority";
import ChangeAssignedTo from "./admin/changeAsigndTo";
import DeleteTicket from "./admin/deletTicket";

const getStatusChipColor = (statusName?: string) => {
    switch (statusName?.toLowerCase()) {
        case 'open': return 'success';
        case 'in progress': return 'warning';
        case 'closed': return 'error';
        default: return 'default';
    }
};
const getPriorityChipColor = (priorityName?: string) => {
    switch (priorityName?.toLowerCase()) {
        case 'low': return 'info';
        case 'medium': return 'warning';
        case 'high': return 'error';
        default: return 'default';
    }
};


const ShowTicket = () => {
    const CustomerTickets = useLoaderData() as ticket[];
    const navigation = useNavigation();
    const { user } = useSelector((state: RootState) => state.auth);
    const navigate = useNavigate();

    if (navigation.state === 'loading') {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <CircularProgress sx={{ color: '#00d4ff' }} />
            </Box>
        );
    }

    return (
        <Box sx={{ p: { xs: 2, sm: 3 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
                <Typography variant="h4" component="h1" sx={{ color: 'rgba(0, 212, 255, 0.25)', fontWeight: 'bold' }}>
                    All Tickets
                </Typography>
            </Box>

            {CustomerTickets && CustomerTickets.length > 0 ? (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', mx: -1.5 }}>
                    {CustomerTickets.map((ticket: ticket) => (
                        <Box sx={{ width: { xs: '50%', sm: '20%', md: '20.333%' }, p: 1.5 }} key={ticket.id}>
                            <Card
                                sx={{
                                    height: '100%',
                                    minHeight: 380,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    background: 'linear-gradient(145deg, #1a1a2e, #0f3460)',
                                    color: '#fff',
                                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                    '&:hover': {
                                        transform: 'translateY(-5px)',
                                        boxShadow: '0 12px 30px rgba(0, 212, 255, 0.25)',
                                    }
                                }}
                            >
                                <CardContent sx={{ flexGrow: 1 }}>
                                    {user?.role === "admin" && ( //אם יש לו comment אז להראות את הכפתור של הדיליט
                                        <DeleteTicket
                                            ticketId={ticket.id!}
                                        />
                                    )
                                    }
                                    {/* כותרת הכרטיס */}
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                        <Typography variant="h6" component="h2" sx={{ fontWeight: 'bold' }}>
                                            {ticket.subject}
                                        </Typography>
                                    </Box>

                                    <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                                        <Chip icon={<InfoIcon />} label={ticket.status_name} color={getStatusChipColor(ticket.status_name)} size="small" />
                                        <Chip icon={<LowPriorityIcon />} label={ticket.priority_name} color={getPriorityChipColor(ticket.priority_name)} size="small" />
                                    </Box>

                                    {/* תיאור */}
                                    <Typography variant="body2" sx={{ mb: 2, color: '#e6f1ff', height: '40px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {ticket.description}
                                    </Typography>

                                    {/* משויך ל- */}
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#a8a8a8' }}>
                                        <AccountCircleIcon fontSize="small" />
                                        <Typography variant="body2">
                                            Assigned to: {ticket.assigned_to ?? "Not Assigned"}
                                        </Typography>
                                    </Box>
                                </CardContent>

                                <Divider sx={{ borderColor: 'rgba(0, 212, 255, 0.2)' }} />

                                <CardActions sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1.5, alignItems: 'stretch' }}>
                                    {(user?.role === "agent" || user?.role === "admin") &&
                                        <SetStatus
                                            ticketId={ticket.id!}
                                            priorityId={ticket.priority_id!}
                                            assignedToId={ticket.assigned_to!}
                                            currentStatusId={ticket.status_id}
                                            containerSx={{ width: '80%', alignSelf: 'center' }}
                                        />
                                    }
                                    {user?.role === "admin" &&
                                        <ChangePriority
                                            ticketId={ticket.id!}
                                            statusId={ticket.status_id!}
                                            assignedToId={ticket.assigned_to!}
                                            currentPriorityId={ticket.priority_id}
                                            // --- הוספת העיצוב למרכוז ורוחב ---
                                            containerSx={{ width: '80%', alignSelf: 'center' }}
                                        />
                                    }
                                    {user?.role === "admin" &&
                                        <ChangeAssignedTo
                                            ticketId={ticket.id!}
                                            statusId={ticket.status_id!}
                                            priorityId={ticket.priority_id!}
                                            currentAssignedId={ticket.assigned_to}
                                            // --- הוספת העיצוב למרכוז ורוחב ---
                                            containerSx={{ width: '80%', alignSelf: 'center' }}
                                        />
                                    }

                                    {/* כפתור לפרטים */}
                                    <Button
                                        variant="contained"
                                        fullWidth
                                        onClick={() => navigate(`/tickets/${ticket.id}`)}
                                        sx={{
                                            backgroundColor: '#00d4ff', color: '#1a1a2e', fontWeight: 'bold',
                                            '&:hover': { backgroundColor: '#00b8d4' }
                                        }}
                                    >
                                        View Details
                                    </Button>
                                </CardActions>
                            </Card>
                        </Box>
                    ))}
                </Box>
            ) : (
                // --- 6. תצוגה למקרה שאין כרטיסים ---
                <Box sx={{ textAlign: 'center', mt: 8 }}>
                    <ConfirmationNumberIcon sx={{ fontSize: 80, color: 'rgba(255, 255, 255, 0.3)' }} />
                    <Typography variant="h6" sx={{ mt: 2, color: 'rgba(255, 255, 255, 0.7)' }}>
                        No tickets found.
                    </Typography>
                    <Typography sx={{ color: 'rgba(255, 255, 255, 0.5)' }}>
                        When you create a ticket, it will appear here.
                    </Typography>
                </Box>
            )}
        </Box>
    );
}

export default ShowTicket;