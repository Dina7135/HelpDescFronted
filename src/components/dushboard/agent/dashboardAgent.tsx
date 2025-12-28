
import {  useNavigation, type LoaderFunctionArgs } from "react-router-dom";
import { Box, CircularProgress, Container, Typography } from "@mui/material";
import { getStatuses, getTicket } from "../../../service/tickets";
import { setStatuses } from "../../../store/dataSlice";
import ShowTickets from "../showTickets";
import { store } from "../../../store/store";


export const agentLoader = async () => {

    const [tickets, statuses] = await Promise.all([
        getTicket(),
        getStatuses()
    ]);

    store.dispatch(setStatuses(statuses));

    return tickets;
};

const DashboardAgent = () => {
    const navigation = useNavigation();

    if (navigation.state === "loading") {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
                <CircularProgress />
                <Typography sx={{ ml: 2 }}>טוען נתונים...</Typography>
            </Box>
        );
    }


    return (
        <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: '#1a1a2e' }}>
                    Agent Dashboard
                </Typography>
                <Typography variant="subtitle1" sx={{ color: '#666' }}>
                    Manage your assigned tickets
                </Typography>
            </Box>

            <ShowTickets />
        </Container>
    );
};

export default DashboardAgent;