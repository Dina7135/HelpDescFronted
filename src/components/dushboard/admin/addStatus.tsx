
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useFetcher } from "react-router-dom";
import type { RootState } from "../../../store/store";
import { Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography } from "@mui/material";
import Save from "@mui/icons-material/Save";
import LabelImportantOutlined from "@mui/icons-material/LabelImportantOutlined";
import AddCircleOutline from "@mui/icons-material/AddCircleOutline";
import Cancel from "@mui/icons-material/Cancel";
import { STATUS_PATTERN } from "../../helpComponents/patterns";
import Swal from "sweetalert2";
interface AddStatusProps {
    onClose: () => void;
    open: boolean;
}

const AddStatus = ({ onClose, open }: AddStatusProps) => {



    const fetcher = useFetcher();
    const statuses = useSelector((state: RootState) => state.data.statuses);
    const [newStatus, setNewStatus] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const statusRegex = new RegExp(STATUS_PATTERN);
    useEffect(() => {
        if (fetcher.state === 'idle' && fetcher.data && isSubmitting) {
            const isSuccess = fetcher.data.success || fetcher.data.id || !fetcher.data.error;

            if (isSuccess) {
                Swal.fire({
                    title: 'הצלחה!',
                    text: 'הסטטוס נוסף בהצלחה',
                    icon: 'success',
                    timer: 1500,
                    showConfirmButton: false
                });
                handleClose();
            } else if (fetcher.data.error) {
                Swal.fire({
                    title: 'שגיאה!',
                    text: fetcher.data.error || 'שגיאה בהוספת הסטטוס',
                    icon: 'error'
                });
                setIsSubmitting(false);
            }
        }
    }, [fetcher.state, fetcher.data, isSubmitting]);
    const handleStatusChange = (value: string) => {
        setNewStatus(value);
        if (value && !statusRegex.test(value)) {
            setError("הקלט מכיל תווים לא חוקיים");
        } else if (statuses.some(s => s.name.toLowerCase() === value.toLowerCase())) {
            setError("סטטוס זה כבר קיים במערכת");
        } else {
            setError("");
        }
    };

    const save_new_status = (status: string) => {
        if (!status.trim() || !statusRegex.test(status)) {
            setError("יש להזין שם סטטוס חוקי");
            return;
        }
        setIsSubmitting(true);
        const formData = new FormData();
        formData.append("status", status);

        fetcher.submit(formData, {
            method: "post",
            action: `/addStatus`,
        });
    };

    const handleClose = () => {
        setNewStatus("");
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
                        הוספת סטטוס חדש
                    </Typography>
                </Stack>
            </DialogTitle>
            <DialogContent dividers>
                {statuses.length > 0 && (
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 'medium' }}>
                            סטטוסים קיימים
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {statuses.map((status) => (
                                <Chip
                                    key={status.id}
                                    icon={<LabelImportantOutlined />}
                                    label={status.name}
                                    variant="outlined"
                                    color="primary"
                                />
                            ))}
                        </Box>
                    </Box>
                )}

                <TextField
                    fullWidth
                    label="שם הסטטוס"
                    variant="outlined"
                    value={newStatus}
                    onChange={(e) => handleStatusChange(e.target.value)}
                    error={!!error}
                    helperText={error || "הזן שם לסטטוס החדש"}
                    required
                    sx={{ mt: 2 }}
                />
            </DialogContent>
            <DialogActions sx={{ p: '16px 24px' }}>
                <Button onClick={handleClose} color="secondary" startIcon={<Cancel />}>
                    ביטול
                </Button>
                <Button
                    onClick={() => save_new_status(newStatus)}
                    variant="contained"
                    disabled={!newStatus.trim() || !!error}
                    startIcon={<Save />}
                >
                    שמור סטטוס
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default AddStatus;