
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useFetcher } from "react-router-dom";
import type { RootState } from "../../../store/store";
import { Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography } from "@mui/material";
import AddCircleOutline from '@mui/icons-material/AddCircleOutline';
import LabelImportantOutlined from '@mui/icons-material/LabelImportantOutlined';
import Save from '@mui/icons-material/Save';
import Cancel from '@mui/icons-material/Cancel';
import Swal from "sweetalert2";
import { PRIORITY_PATTERN } from "../../helpComponents/patterns";
interface AddPrioritiesProps {
    onClose: () => void;
    open: boolean;
}
const AddPriorities = ({ onClose, open }: AddPrioritiesProps) => {

    const fetcher = useFetcher();
    const [newPriority, setNewPriority] = useState("");
    const [error, setError] = useState("");
    const priorities = useSelector((state: RootState) => state.data.priorities);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const priorityRegex = new RegExp(PRIORITY_PATTERN);
    useEffect(() => {
        console.log("Effect running:", { state: fetcher.state, data: fetcher.data, isSubmitting });
        if (fetcher.state === 'idle' && fetcher.data && isSubmitting) {
            const isSuccess = fetcher.data.success || fetcher.data.id || !fetcher.data.error;
            console.log("Inside condition, success:", fetcher.data.success);
            if (isSuccess) {
                Swal.fire({
                    title: 'הצלחה!',
                    text: 'העדיפות נוספה בהצלחה',
                    icon: 'success',
                    timer: 1500,
                    showConfirmButton: false
                });
                handleClose();
            } else if (fetcher.data.error) {
                Swal.fire({
                    title: 'שגיאה!',
                    text: fetcher.data.error || 'שגיאה בהוספת העדיפות',
                    icon: 'error'
                });
                setIsSubmitting(false);
            }
        }
    }, [fetcher.state, fetcher.data, isSubmitting]);
    const handlePriorityChange = (value: string) => {
        setNewPriority(value);
        if (value && !priorityRegex.test(value)) {
            setError("הקלט מכיל תווים לא חוקיים");
        } else if (priorities.some(p => p.name.toLowerCase() === value.toLowerCase())) {
            setError("עדיפות זו כבר קיימת במערכת")
        } else {
            setError("");
        }
    };
    const save_new_priority = () => {

        if (!newPriority.trim() || !!error) return;

        setIsSubmitting(true);
        const formData = new FormData();
        formData.append("priority", newPriority);
        formData.append("intent", "add_priority");

        fetcher.submit(formData, {
            method: "post",
            action: `/addPriority`,
        });
    };

    const handleClose = () => {
        setNewPriority("");
        setError("");
        setIsSubmitting(false);
        onClose();
    };
    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm" PaperProps={{ sx: { borderRadius: 3 } }}>
            <DialogTitle>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <AddCircleOutline color="primary" />
                    <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                        הוספת עדיפות חדשה
                    </Typography>
                </Stack>
            </DialogTitle>
            <DialogContent dividers>
                {priorities.length > 0 && (
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 'medium' }}>
                            עדיפויות קיימות
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {priorities.map((priority) => (
                                <Chip
                                    key={priority.id}
                                    icon={<LabelImportantOutlined />}
                                    label={priority.name}
                                    variant="outlined"
                                    color="primary"
                                />
                            ))}
                        </Box>
                    </Box>
                )}

                <TextField
                    fullWidth
                    label="שם העדיפות"
                    variant="outlined"
                    value={newPriority}
                    onChange={(e) => handlePriorityChange(e.target.value)}
                    error={!!error}
                    helperText={error || "הזן שם לעדיפות החדשה"}
                    required
                    sx={{ mt: 2 }}
                />
            </DialogContent>
            <DialogActions sx={{ p: '16px 24px' }}>
                <Button onClick={handleClose} color="secondary" startIcon={<Cancel />}>
                    ביטול
                </Button>
                <Button
                    onClick={() => save_new_priority()}
                    variant="contained"
                    disabled={!newPriority.trim() || !!error}
                    startIcon={<Save />}
                >
                    שמור עדיפות
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default AddPriorities;


