
import api from "./api";

export interface AuthResponse {
    id: number;
    name?: string;
    email: string;
    role: string;
    token: string;  // ✅ תיקון: "token" במקום "tocken"
}


export const register = async (name:string,email:string,password:string) => {
    await api.post(`/auth/register`,{name,email,password});
}
export const signIn = async (email:string,password:string) => {
    const respons = await api.post(`/auth/login`, {email,password});
    return respons.data;
}