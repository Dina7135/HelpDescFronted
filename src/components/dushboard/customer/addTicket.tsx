import { useFetcher } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Box } from "@mui/material";
import SubjectIcon from '@mui/icons-material/Subject';
import DescriptionIcon from '@mui/icons-material/Description';
import MakeInput from "../../helpComponents/makeInput";
import Swal from "sweetalert2";
import { useEffect, useState } from "react";
import type { TicketForm } from "../../../types/tickets";


interface AddTicketProps {
    onClose: () => void;
    open: boolean;
}


const AddTicket = ({ onClose, open }: AddTicketProps) => {
    const fetcher = useFetcher();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { handleSubmit, reset, control, formState: { errors } } = useForm<TicketForm>({
        mode: 'onBlur'
    });
    useEffect(() => {
        if (fetcher.state === 'idle' && fetcher.data && isSubmitting) {
            if (fetcher.data.success) {
                // ✅ הצליח - הצג הודעה ואז סגור
                Swal.fire({
                    title: 'הצלחה!',
                    text: 'הטיקט נוצר בהצלחה',
                    icon: 'success',
                    timer: 2000
                });
                reset();
                setIsSubmitting(false);
                onClose();
            } else if (fetcher.data.error) {
                // ❌ נכשל - הצג שגיאה אבל לא סגור את הדיאלוג
                Swal.fire({
                    title: 'שגיאה!',
                    text: fetcher.data.error,
                    icon: 'error'
                });
                setIsSubmitting(false);
            }
        }
    }, [fetcher.state, fetcher.data, reset, onClose]);
    const onSubmit = (data: TicketForm) => {
        setIsSubmitting(true);
        const formData = new FormData();
        formData.append("subject", data.subject);
        formData.append("description", data.description);
        fetcher.submit(formData, { method: "post", action: "/dashboardCustomer" });
    }
    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            // עיצוב המודל עצמו
            PaperProps={{
                sx: {
                    background: 'linear-gradient(145deg, #1a1a2e, #0f3460)',
                    border: '1px solid #00d4ff',
                    borderRadius: '12px',
                    color: '#fff',
                    boxShadow: '0 8px 40px rgba(0, 212, 255, 0.2)',
                }
            }}
        >
            <DialogTitle sx={{ fontWeight: 'bold', textShadow: '0 1px 4px rgba(0, 212, 255, 0.2)' }}>
                Create New Ticket
            </DialogTitle>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <DialogContent>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>

                        <MakeInput
                            name="subject"
                            type="text"
                            control={control}
                            error={errors}
                            // הוספת צבע לאייקון
                            components={<SubjectIcon sx={{ color: '#00d4ff' }} />}
                            rules="required"
                            pattern="^[^<>]{5,}$"
                        />

                        <MakeInput
                            name="description"
                            type="text"
                            control={control}
                            error={errors}
                            // הוספת צבע לאייקון
                            components={<DescriptionIcon sx={{ color: '#00d4ff' }} />}
                            rules="required"
                            pattern="^[^<>]{5,}$"
                        />

                    </Box>
                </DialogContent>

                <DialogActions sx={{ p: '16px 24px' }}>
                    <Button onClick={onClose} sx={{ color: '#a8a8a8' }}>
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        sx={{
                            backgroundColor: '#00d4ff',
                            color: '#1a1a2e',
                            fontWeight: 'bold',
                            '&:hover': { backgroundColor: '#00b8d4' }
                        }}
                    >
                        Create Ticket
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
}

export default AddTicket;