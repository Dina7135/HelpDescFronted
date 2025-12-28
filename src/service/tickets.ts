import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router-dom";
import api from "./api";


export interface user {
    id: number,
    name: string,
    email: string,
    password?: string,
    role: string,
    created_at: string
    
}
export interface priority {
    id: number,
    name: string
}
export interface status {
    id: number,
    name: string
}
export interface ticket {
    id?: number
    subject: string,
    description: string,
    status_id?: number
    status_name?: string
    priority_id?: number
    priority_name?: string
    created_by?: number
    assigned_to?: number
    created_at?: string
    updated_at?: string
}
export interface coment {
    id?: number,
    content: string,
    ticket_id: number,
    author_id?: number,
    author_name?: string,
    author_email?: string,
    created_at?: string
}

export interface updateStatus {
    status_id: number,
    priority_id: number,
    assigned_to: number
}
export const getTicket = async () => {
    const res = await api.get(`/tickets`);
    return res.data;
}


export const getTicketById = async (id: number) => {
    const res = await api.get(`/tickets/${id}`);
    return res.data;
}

export const createTicket = async (t: ticket) => {
    await api.post('/tickets', t);
}

export const ticketAction = async ({ request }: { request: Request }) => {
    const formData = await request.formData();
    const data = {
        subject: formData.get("subject") as string,
        description: formData.get("description") as string,
    };

    try {
        await createTicket(data)
        return { success: true };
    } catch (error) {
        return { error: "שגיאה בשמירת הכרטיס" };
    }
};

export const deleteTicketAction = async ({ params }: ActionFunctionArgs) => {
    const { ticketId } = params;

    try {
        await api.delete(`/tickets/${ticketId}`);
        return { success: true, message: "הטיקט נמחק בהצלחה" };


    } catch (error: any) {
        const errorMessage = " לא נתן למחוק כרטיס עם תגובות";
        return { success: false, error: errorMessage };
    }
}

//
export const getComent = async ({ params }: LoaderFunctionArgs) => {
    const { ticketId } = params;
    const res = await api.get(`/tickets/${ticketId}/comments`);
    return res.data;
}

export const comentAction = async ({ params, request }: ActionFunctionArgs) => {
    const { ticketId } = params;
    const formData = await request.formData()
    const content = formData.get("content")
    const response = await api.post(`/tickets/${ticketId}/comments`, { content: content });
    return response.data;
}


export const changeTicketStatus = async ({ params, request }: ActionFunctionArgs) => {
    const { ticketId } = params;
    const formData = await request.formData();

    const updateData = {
        status_id: Number(formData.get("status_id")),
        priority_id: Number(formData.get("priority_id")),
    };

    // בדיקה פשוטה ב-Console לפני השליחה

    try {
        const response = await api.patch(`/tickets/${ticketId}`, updateData);
        return response.data;
    } catch (error: any) {
        // הדפסת השגיאה המדויקת מהשרת
        console.error("Server responded with:", error.response?.data);
        return { error: error.response?.data?.message || "שגיאה בעדכון" };
    }
}
export const changeTicketAdmin = async ({ params, request }: ActionFunctionArgs) => {
    const { ticketId } = params;
    const formData = await request.formData();

    const updateData = {
        status_id: Number(formData.get("status_id")),
        priority_id: Number(formData.get("priority_id")),
        assigned_to: Number(formData.get("assigned_to")),
    };


    try {
        const response = await api.patch(`/tickets/${ticketId}`, updateData);
        return response.data;
    } catch (error: any) {
        console.error("Server responded with:", error.response?.data);
        return { error: error.response?.data?.message || "שגיאה בעדכון" };
    }
}
export const getUsers = async () => {
    const res = await api.get(`/users`);
    return res.data;
}
export const addUser = async ({ request }: ActionFunctionArgs) => {
    const formData = await request.formData();
    const data = {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        password: formData.get("password") as string,
        role: formData.get("role") as string,
    };

    try {
        const res = await api.post('/users', data);
        return { success: true, data: res.data };
    } catch (error: any) {
        if (error.response && error.response.status === 409) {
            alert("המשתמש כבר קיים במערכת (אימייל תפוס)");
            return { error: "המשתמש כבר קיים במערכת (אימייל תפוס)" };
        }
        return { error: "אירעה שגיאה בשמירת המשתמש" };
    }
}

export const getStatuses = async () => {
    const res = await api.get(`/statuses`);
    return res.data;
}
export const addStatus = async ({ request }: ActionFunctionArgs) => {
    const formData = await request.formData();
    const status = formData.get("status");
    const res = await api.post('/statuses', { name: status })
    return res.data;
}
export const getPriorities = async () => {
    const res = await api.get(`/priorities`);
    return res.data;
}
export const addPriority = async ({ request }: ActionFunctionArgs) => {
    const formData = await request.formData();
    const priority = formData.get("priority");
    const res = await api.post('/priorities', { name: priority })
    return res.data;
}