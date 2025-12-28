
import { useFetcher } from "react-router-dom";
import { IconButton, Tooltip } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import Swal from 'sweetalert2';
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { removeTicket } from "../../../store/dataSlice"; // 1. ודאי שהייבוא הזה קיים

interface FetcherData {
    success: boolean;
    message?: string;
    error?: string;
}

const DeleteTicket = ({ ticketId }: { ticketId: number }) => {
    const fetcher = useFetcher<FetcherData>();
    const dispatch = useDispatch();

    useEffect(() => {
        if (fetcher.state === 'idle' && fetcher.data) {
            
            if (fetcher.data.success) {
                Swal.fire({
                    icon: "success",
                    title: "נמחק בהצלחה!",
                    text: fetcher.data.message,
                    timer: 2000,
                    showConfirmButton: false,
                    background: '#1a2e45',
                    color: '#fff',
                });
                dispatch(removeTicket(ticketId)); 
            } 
            else {
                Swal.fire({
                    icon: "error",
                    title: "שגיאה במחיקה",
                    text: fetcher.data.error,
                    confirmButtonText: "הבנתי",
                    background: '#1a2e45',
                    color: '#fff',
                    confirmButtonColor: '#00d4ff',
                });
            }
        }
    
    }, [fetcher.data, fetcher.state, dispatch, ticketId]);

    const handleDelete = () => {
        Swal.fire({
            title: 'האם אתה בטוח?',
            text: "לא תוכל לשחזר את הפעולה הזו!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#00d4ff',
            cancelButtonColor: '#d33',
            confirmButtonText: 'כן, למחוק!',
            cancelButtonText: 'ביטול',
            background: '#1a2e45',
            color: '#fff',
        }).then((result) => {
            if (result.isConfirmed) {
                // 3. שולחים את הבקשה ל-action שמוחק בשרת
                fetcher.submit(null, {
                    method: "delete",
                    action: `/deleteTicket/${ticketId}`,
                });
            }
        });
    };

    return (
    <Tooltip title="Delete Ticket" placement="top">
        <IconButton
            onClick={handleDelete}
            size="small"
            sx={{
                color: '#f44336',
                backgroundColor: 'rgba(244, 67, 54, 0.1)',
                '&:hover': {
                    backgroundColor: 'rgba(244, 67, 54, 0.2)',
                },
            }}
        >
            <DeleteIcon fontSize="small" />
        </IconButton>
    </Tooltip>
);
}

export default DeleteTicket;