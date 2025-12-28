import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
interface User {
    id: number;
    name?: string;
    email: string;
    role: string;
}
interface AuthState {
    isLoggedIn: boolean;
    user: User | null;
    token: string | null;
}
const storedUser = localStorage.getItem('user');
const storedToken = localStorage.getItem('token');

const initialState: AuthState = {
    isLoggedIn: !!storedToken,
    token: storedToken,
    user: storedUser ? JSON.parse(storedUser) : null,
};
const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {

        login: (state, action: PayloadAction<{ user: User; token: string }>) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isLoggedIn = true;

            localStorage.setItem('user', JSON.stringify(action.payload.user));
            localStorage.setItem('token', action.payload.token);
        },
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isLoggedIn = false;

            localStorage.removeItem('user');
            localStorage.removeItem('token');
        }
        ,
        updateUserRole: (state, action: PayloadAction<string>) => {
            if (state.user) {
                state.user.role = action.payload;
                localStorage.setItem('user', JSON.stringify(state.user));
            }
        }
    }
});





export const { login, logout } = authSlice.actions;
export default authSlice.reducer;