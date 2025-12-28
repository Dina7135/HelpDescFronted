
import { useState } from "react";
import { useNavigation } from "react-router-dom"; // ייבוא useLoaderData
import { Box, Button, CircularProgress, Container, Grid, Typography } from "@mui/material";
import { getPriorities, getStatuses, getUsers } from "../../../service/tickets";
import { setPriorities, setStatuses, setUsers } from "../../../store/dataSlice";
import AddUser from "./addUser";
import AddPriorty from "./addPriorty";
import AddStatus from "./addStatus";
import ShowUsers from "./showUsers";
import ShowTickets from "../showTickets";
import { store } from "../../../store/store"; // ייבוא ה-store
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import GroupIcon from '@mui/icons-material/Group';
import PlaylistAddIcon from '@mui/icons-material/PlaylistAdd';
import AddTaskIcon from '@mui/icons-material/AddTask';

// 1. יצירת פונקציית ה-loader
export const loader = async () => {

    const [users, statuses, priorities] = await Promise.all([
        getUsers(),
        getStatuses(),
        getPriorities(),
    ]);


    store.dispatch(setUsers(users));
    store.dispatch(setStatuses(statuses));
    store.dispatch(setPriorities(priorities));

    return { users, statuses, priorities };
};


const DashboardAdmin = () => {
    const [openAddUser, setOpenAddUser] = useState(false);
    const [openAddPriority, setOpenAddPriority] = useState(false);
    const [openAddStatus, setOpenAddStatus] = useState(false);
    const [openShowUsers, setOpenShowUsers] = useState(false);

    const navigation = useNavigation();


    if (navigation.state === "loading") {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
                <CircularProgress />
                <Typography sx={{ ml: 2 }}>טוען נתונים...</Typography>
            </Box>
        );
    }

    const actionButtons = [
        { label: "הוסף משתמש", icon: <PersonAddIcon />, onClick: () => setOpenAddUser(true) },
        { label: "הצג משתמשים", icon: <GroupIcon />, onClick: () => setOpenShowUsers(true) },
        { label: "הוסף עדיפות", icon: <PlaylistAddIcon />, onClick: () => setOpenAddPriority(true) },
        { label: "הוסף סטטוס", icon: <AddTaskIcon />, onClick: () => setOpenAddStatus(true) },
    ];
    return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: '#1a1a2e' }}>
                    Admin Dashboard
                </Typography>
                <Typography variant="subtitle1" sx={{ color: '#666' }}>
                    System management and overview
                </Typography>
            </Box>

            {/* סרגל כלים */}
            <Box sx={{ mb: 5 }}>
                <Grid container spacing={2}>
                    {actionButtons.map((btn, index) => (
                        <Grid item xs={12} sm={6} md={3} key={index}>
                            <Button
                                variant="contained"
                                fullWidth
                                startIcon={btn.icon}
                                onClick={btn.onClick}
                                sx={{
                                    py: 1.5,
                                    backgroundColor: '#00d4ff',
                                    color: '#1a1a2e',
                                    fontWeight: 'bold',
                                    '&:hover': { backgroundColor: '#00b8d4' }
                                }}
                            >
                                {btn.label}
                            </Button>
                        </Grid>
                    ))}
                </Grid>
            </Box>

            {/* מודלים */}
            {openAddUser && <AddUser open={openAddUser} onClose={() => setOpenAddUser(false)} />}
            {openShowUsers && <ShowUsers open={openShowUsers} onClose={() => setOpenShowUsers(false)} />}
            {openAddPriority && <AddPriorty open={openAddPriority} onClose={() => setOpenAddPriority(false)} />}
            {openAddStatus && <AddStatus open={openAddStatus} onClose={() => setOpenAddStatus(false)} />}

            {/* רשימת הטיקטים */}
            <Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 2, color: '#1a1a2e' }}>
                    All System Tickets
                </Typography>
                <ShowTickets />
            </Box>
        </Container>
    )
};

export default DashboardAdmin;