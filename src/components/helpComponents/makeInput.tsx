
import { Controller, type Control, type FieldErrors } from 'react-hook-form';
import { TextField, InputAdornment } from '@mui/material';
import type { ReactNode } from 'react';

interface MakeInputProps {
    name: string;
    label?: string;
    type?: string;
    control: Control<any>;
    error: FieldErrors;
    components: ReactNode;
    rules?: string|boolean;
    pattern?: string;
    patternMessage?: string;
    multiline?: boolean;
    rows?: number;
    inputTextColor?: string;
}
const MakeInput = ({ name, label, type, control, error, components, rules, pattern, patternMessage, multiline, rows, inputTextColor = 'black' }: MakeInputProps) => {
       return (
        <Controller
            name={name}
            control={control}
            rules={{
                ...(rules && { required: rules }),
                ...(pattern && {
                    pattern: {
                        value: new RegExp(pattern),
                        message: patternMessage || 'הפורמט אינו תקין'
                    }
                })
            }}
            render={({ field }) => (
                <TextField
                    {...field}
                    type={type}
                    label={label || name.charAt(0).toUpperCase() + name.slice(1)}
                    variant="filled"
                    fullWidth
                    error={!!error[name]}
                    helperText={error[name]?.message as string || ' '}
                    multiline={multiline}
                    rows={rows}
                    sx={{
                        '& .MuiFilledInput-root': {
                            backgroundColor: 'rgba(0, 0, 0, 0.06)', // שינוי לרקע אפרפר בהיר יותר
                            borderRadius: '4px',
                            '&:hover': {
                                backgroundColor: 'rgba(0, 0, 0, 0.09)',
                            },
                            '&.Mui-focused': {
                                backgroundColor: 'rgba(0, 0, 0, 0.09)',
                            },
                        },
                        '& .MuiInputLabel-root': {
                            color: '#555', // שינוי צבע ה-label לאפור כהה
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                            color: '#1976d2', // שינוי צבע הפוקוס לכחול סטנדרטי
                        },
                        '& .MuiFormHelperText-root': {
                            color: '#d32f2f', // צבע אדום סטנדרטי לשגיאה
                            fontWeight: 'bold',
                            marginLeft: 0,
                        }
                    }}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                {components}
                            </InputAdornment>
                        ),
                        // שימוש ב-prop החדש כדי לקבוע את צבע הטקסט
                        style: { color: inputTextColor } 
                    }}
                />
            )}
        />
    );
};

export default MakeInput;