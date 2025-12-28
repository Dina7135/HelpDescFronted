import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { signIn } from "../../service/user";
import { login } from '../../store/authSlice';
import { useState } from 'react';
import { Box, Paper, Typography, Button, Alert } from '@mui/material';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import MakeInput from '../helpComponents/makeInput';
import { EMAIL_PATTERN, PASSWORD_PATTERN } from '../helpComponents/patterns';


interface IFormInput {
    // name: string
    email: string
    password: string
}

function Login() {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [serverError, setServerError] = useState<string | null>(null);


    const { control, handleSubmit, formState: { errors } } = useForm<IFormInput>({
        defaultValues: {
            email: "",
            password: "",
        },
        mode: 'onBlur',
    });


    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        setServerError(null);
        try {
            const res = await signIn(data.email, data.password)

            if (res.token) {
                dispatch(login({
                    token: res.token,
                    user: res.user

                }));

                navigate('/dashboard');
            }
            else {
                setServerError(res.message || "אימייל או סיסמה שגויים");
            }

        } catch (err: any) {
            setServerError(err.response?.data?.message || "שגיאה בתקשורת עם השרת");
        }
    };
    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: 'calc(100vh - 140px)',
                px: 2,
            }}
        >
            <Paper
                elevation={12}
                sx={{
                    p: 4,
                    width: '100%',
                    maxWidth: '400px',
                    borderRadius: '12px',
                    background: 'linear-gradient(145deg, #1a1a2e, #0f3460)',
                    border: '2px solid #00d4ff',
                    boxShadow: '0 8px 40px rgba(0, 212, 255, 0.2)',
                }}
            >
                <Typography variant="h4" component="h1" sx={{ textAlign: 'center', mb: 3, color: '#fff', fontWeight: 'bold' }}>
                    Login
                </Typography>
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {serverError && <Alert severity="error">{serverError}</Alert>}

                        <MakeInput
                            name="email"
                            type="email"
                            control={control}
                            error={errors}
                            components={<MailOutlineIcon sx={{ color: '#00d4ff' }} />}
                            rules="required"
                            pattern={EMAIL_PATTERN}
                        />

                        <MakeInput
                            name="password"
                            type="password"
                            control={control}
                            error={errors}
                            components={<LockOpenIcon sx={{ color: '#00d4ff' }} />}
                            rules="required"
                            pattern={PASSWORD_PATTERN}
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            sx={{
                                mt: 2,
                                py: 1.5,
                                fontSize: '1rem',
                                fontWeight: 'bold',
                                backgroundColor: '#00d4ff',
                                color: '#1a1a2e',
                                '&:hover': {
                                    backgroundColor: '#00b8d4',
                                },
                            }}
                        >
                            Login
                        </Button>
                    </Box>
                </form>
            </Paper>
        </Box>
    );
}
export default Login;