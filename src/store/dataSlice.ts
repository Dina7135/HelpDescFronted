import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { priority, user,status, ticket } from '../service/tickets';

interface DataState {
    users: user[];      // ניתן להחליף ב-User Interface שלך
    priorities: priority[]; 
    statuses: status[];
    tickets: ticket[];
}

const initialState: DataState = {
    users: [],
    priorities: [],
    statuses: [],
     tickets: [],
};

const dataSlice = createSlice({
    name: 'data',
    initialState,
    reducers: {
        setUsers: (state, action: PayloadAction<any[]>) => {
            state.users = action.payload;
        },
        setPriorities: (state, action: PayloadAction<any[]>) => {
            state.priorities = action.payload;
        },
        setStatuses: (state, action: PayloadAction<any[]>) => {
            state.statuses = action.payload;
        },
        setTickets: (state, action: PayloadAction<ticket[]>) => {
            state.tickets = action.payload;
        },
        removeTicket: (state, action: PayloadAction<number>) => {
            const ticketIdToRemove = action.payload;
            state.tickets = state.tickets.filter(ticket => ticket.id !== ticketIdToRemove);
        },
    },
});

export const { setUsers, setPriorities, setStatuses, setTickets, removeTicket } = dataSlice.actions;
export default dataSlice.reducer;