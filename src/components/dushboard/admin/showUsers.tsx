


import { useSelector } from "react-redux";
import type { RootState } from "../../../store/store";
import { 
    Button, 
    Dialog, 
    DialogActions, 
    DialogContent, 
    DialogTitle, 
    Typography, 
    Table, 
    TableBody, 
    TableCell, 
    TableContainer, 
    TableHead, 
    TableRow, 
    Paper,
    Stack
} from "@mui/material";
import { type user } from "../../../service/tickets";
import { GroupOutlined, Close } from "@mui/icons-material";

interface ShowUsersProps {
    onClose: () => void;
    open: boolean;
}

const ShowUsers = ({ onClose, open }: ShowUsersProps) => {
    // קריאה ישירה של המשתמשים מהמצב הגלובלי
    const users: user[] = useSelector((state: RootState) => state.data.users);

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="md" PaperProps={{ sx: { borderRadius: 3 } }}>
            <DialogTitle>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <GroupOutlined color="primary" />
                    <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                        רשימת משתמשים
                    </Typography>
                </Stack>
            </DialogTitle>
            <DialogContent dividers>
                <TableContainer component={Paper} elevation={3} sx={{ borderRadius: 2 }}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead sx={{ backgroundColor: 'primary.main' }}>
                            <TableRow>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>ID</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>שם</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>אימייל</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>תפקיד</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {users.length > 0 ? (
                                users.map((u) => (
                                    <TableRow
                                        key={u.id}
                                        sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { backgroundColor: '#f5f5f5' } }}
                                    >
                                        <TableCell component="th" scope="row">{u.id}</TableCell>
                                        <TableCell>{u.name}</TableCell>
                                        <TableCell>{u.email}</TableCell>
                                        <TableCell>{u.role}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={4} align="center">
                                        לא נמצאו משתמשים במערכת (או שהנתונים בטעינה).
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </DialogContent>
            <DialogActions sx={{ p: '16px 24px' }}>
                <Button onClick={onClose} variant="contained" color="primary" startIcon={<Close />}>
                    סגור
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default ShowUsers;