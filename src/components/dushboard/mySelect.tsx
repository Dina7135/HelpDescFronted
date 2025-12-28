import React from 'react';
import { FormControl, Select, MenuItem, Box, Typography, CircularProgress, type SelectChangeEvent, type SxProps } from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

interface SetProps<T extends { id: number; name: string }> {
    //    arr:user[]| status[]|priority[],
    arr: T[],
    handleChange: (event: SelectChangeEvent) => void,
    selectedStatus: number | string,
    containerSx?: SxProps,
    loading?: boolean;
    error?: string | null;
    type: string
    icon?: React.ReactNode
}

const MySelect = <T extends { id: number; name: string }>({ arr, handleChange, selectedStatus, containerSx, loading, error, type, icon }: SetProps<T>) => {
    return (
        <FormControl fullWidth variant="filled" size="small" sx={containerSx}>
            <Select
                value={selectedStatus.toString()}
                onChange={handleChange}
                disabled={loading || !!error}
                renderValue={(selectedValue) => {
                    if (loading) {
                        return <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><CircularProgress size={16} sx={{ color: '#00d4ff' }} /> <Typography variant="body2">Loading...</Typography></Box>;
                    }
                    if (error) {
                        return <Typography variant="body2" color="error">Error</Typography>;
                    }
                    const value = arr.find(s => s.name === selectedValue);
                    return (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            {icon || <AccountCircleIcon fontSize="small" />}
                            <Typography variant="body2">{value?.name || type}</Typography>
                        </Box>
                    );
                }}
                sx={{
                    color: '#fff',
                    backgroundColor: 'rgba(0, 212, 255, 0.1)',
                    border: '1px solid rgba(0, 212, 255, 0.3)',
                    borderRadius: '6px',
                    '& .MuiSelect-icon': { color: '#00d4ff' },
                    '&:before, &:after': { display: 'none' },
                    '&:hover': { backgroundColor: 'rgba(0, 212, 255, 0.2)' },
                    '.MuiSelect-select': { paddingTop: '6px', paddingBottom: '6px', fontSize: '0.875rem' },
                }}
                MenuProps={{
                    PaperProps: {
                        sx: {
                            backgroundColor: '#1a3a52',
                            color: '#fff',
                            border: '1px solid #00d4ff',
                            maxHeight: 200, // הגבלת גובה הרשימה אם יש הרבה משתמשים
                        }
                    }
                }}
            >
                <MenuItem value="" disabled><em>{type}</em></MenuItem>
                {arr?.map(value => (
                    <MenuItem key={value.name} value={value.id}>
                        {value.name}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
}

export default MySelect;