
import { FormControl, FormHelperText, InputLabel, MenuItem, Select } from "@mui/material";
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { useDispatch, useSelector } from "react-redux";
import { useFetcher } from "react-router-dom";
import { setUsers } from "../../../store/dataSlice";
import type { RootState } from "../../../store/store";
import { type user } from "../../../service/tickets";
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography, Stack } from "@mui/material";
import { PersonAddAlt1, Save, Cancel, PersonOutline, MailOutline, LockOutlined } from '@mui/icons-material';
import MakeInput from '../../helpComponents/makeInput';
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { EMAIL_PATTERN, NAME_PATTERN, PASSWORD_PATTERN } from "../../helpComponents/patterns";

interface AddUserProps {
    onClose: () => void;
    open: boolean;
}

const AddUser = ({ onClose, open }: AddUserProps) => {

    const [isSubmitting, setIsSubmitting] = useState(false);
    const fetcher = useFetcher();
    const dispatch = useDispatch();
    const users: user[] = useSelector((state: RootState) => state.data.users);

    const { control, handleSubmit, formState: { errors }, reset } = useForm<user>({
        defaultValues: {
            name: "",
            email: "",
            password: "",
            role: ""
        },
        mode: 'onBlur',
    });
    useEffect(() => {
        if (fetcher.state === 'idle' && fetcher.data && isSubmitting) {
            if (fetcher.data.success) {
                Swal.fire({
                    title: 'הצלחה!',
                    text: 'המשתמש נוסף בהצלחה',
                    icon: 'success',
                    timer: 2000,
                    showConfirmButton: false
                });
                setIsSubmitting(false);
                handleClose();
            } else if (fetcher.data.error) {
                Swal.fire({
                    title: 'שגיאה!',
                    text: fetcher.data.error || 'שגיאה ביצירת המשתמש',
                    icon: 'error'
                });
                setIsSubmitting(false);
            }
        }
    }, [fetcher.state, fetcher.data, reset, onClose, isSubmitting]);


    const handleClose = () => {
        reset();
        onClose();
    };
    const onSubmit: SubmitHandler<user> = (data) => {
         setIsSubmitting(true);
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("email", data.email);
        formData.append("password", data?.password || "password");
        formData.append("role", data.role);


        fetcher.submit(formData, {
            method: "post",
            action: `/addUsers`,
        });


    }

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm" PaperProps={{ sx: { borderRadius: 3 } }}>
            <DialogTitle>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <PersonAddAlt1 color="primary" />
                    <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                        הוספת משתמש חדש
                    </Typography>
                </Stack>
            </DialogTitle>
            {/* ה-handleSubmit מקשר את הטופס לפונקציית ה-onSubmit */}
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <DialogContent dividers>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1 }}>
                        <MakeInput
                            name="name"
                            label="שם מלא"
                            control={control}
                            error={errors}
                            rules="שם הוא שדה חובה"
                            pattern={NAME_PATTERN}
                            patternMessage="שם יכול להכיל אותיות ורווחים בלבד"
                            components={<PersonOutline />}
                        />
                        <MakeInput
                            name="email"
                            label="אימייל"
                            type="email"
                            control={control}
                            error={errors}
                            rules="אימייל הוא שדה חובה"
                            pattern={EMAIL_PATTERN}
                            patternMessage="כתובת אימייל לא חוקית"
                            components={<MailOutline />}
                        />
                        <MakeInput
                            name="password"
                            label="סיסמה"
                            type="password"
                            control={control}
                            error={errors}
                            rules="סיסמה היא שדה חובה"
                            pattern={PASSWORD_PATTERN}
                            patternMessage="סיסמ:ה חייבת להכיל לפחות 3 תווים ויכולה לכלול אותיות, מספרים ותווים מיוחדים"
                            components={<LockOutlined />}
                        />

                        <Controller
                            name="role"
                            control={control}
                            rules={{ required: 'תפקיד הוא שדה חובה' }}
                            render={({ field, fieldState: { error } }) => (
                                <FormControl fullWidth error={!!error}>
                                    <InputLabel id="role-select-label">תפקיד</InputLabel>
                                    <Select
                                        labelId="role-select-label"
                                        id="role-select"
                                        label="תפקיד"
                                        {...field}
                                    >
                                        <MenuItem value="admin">מנהל</MenuItem>
                                        <MenuItem value="agent">נציג</MenuItem>
                                        <MenuItem value="customer">לקוח</MenuItem>
                                    </Select>
                                    {error && <FormHelperText>{error.message}</FormHelperText>}
                                </FormControl>
                            )}
                        />
                    </Box>
                </DialogContent>
                <DialogActions sx={{ p: '16px 24px' }}>
                    <Button onClick={handleClose} color="secondary" startIcon={<Cancel />}>
                        ביטול
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        startIcon={<Save />}
                        disabled={isSubmitting} 
                    >
                        שמור משתמש
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};

export default AddUser;