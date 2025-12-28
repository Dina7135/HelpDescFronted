export interface TicketForm {
    subject: string;
    description: string;
}
export interface UpdateTicketStatus {
    status_id: number,
    priority_id: number,
    assigned_to?: number
}
export interface priority {
    id: number,
    name: string
}