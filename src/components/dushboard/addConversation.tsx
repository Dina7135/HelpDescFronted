

import { useFetcher } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
    Dialog, DialogTitle, DialogContent, DialogActions,
    Button, Box
} from "@mui/material";

import MakeInput from "../helpComponents/makeInput";
import CommentIcon from '@mui/icons-material/Comment';


interface ComentForm {
    content: string;
}

interface AddTicketProps {
    onClose: () => void;
    open: boolean;
}


const AddComment = ({ onClose, open }: AddTicketProps) => {
    const fetcher = useFetcher();
    const { handleSubmit, reset, control, formState: { errors } } = useForm<ComentForm>({
        mode: 'onBlur'
    });

    const onSubmit = (data: ComentForm) => {
        const formData = new FormData();
        formData.append("content", data.content);

        fetcher.submit(formData, { method: "post" });

        reset();
        onClose();

    }
    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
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
                Add New Comment
            </DialogTitle>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <DialogContent>
                    <Box sx={{ pt: 1 }}>
                        {/* --- 4. שימוש ב-MakeInput עם התכונות החדשות --- */}
                        <MakeInput
                            name="content"
                            type="text"
                            control={control}
                            error={errors}
                            components={<CommentIcon sx={{ color: '#00d4ff' }} />}
                            rules="required"
                            // --- זה החלק שהופך את השדה לתיבת טקסט גדולה ---
                            multiline={true}
                            rows={4}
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
                        Send Comment
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};

export default AddComment;
