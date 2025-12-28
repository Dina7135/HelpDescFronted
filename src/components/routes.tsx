
import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../App";
import Login from "./auth/login";
import { addPriority, addStatus, addUser, changeTicketAdmin, changeTicketStatus, comentAction, createTicket, deleteTicketAction, getComent, getTicket, getTicketById, getUsers, ticketAction } from "../service/tickets";
// import Role from "./helpComponents/protectedRoute";
import Register from "./auth/register";
import { register } from "../service/user";
import ShowTicket from "./dushboard/showTickets"
import DushboardCustomer from "./dushboard/customer/dashboardCustomer"
import ShowConversation from "./dushboard/showConversation";
import DashboardAgent, { agentLoader } from "./dushboard/agent/dashboardAgent";
// import DashboardAdmin from "./dushboard/admin/dashboardAdmin";
import DashboardAdmin, { loader as adminLoader } from "./dushboard/admin/dashboardAdmin";
import SetStatus from "./dushboard/setStatus";
import ChangePriority from "./dushboard/admin/changePriority";
import { get } from "react-hook-form";
import Home from "./home";
import AddStatus from "./dushboard/admin/addStatus";

import ProtectedRoute from "./helpComponents/protectedRout";
import AddPriorities from "./dushboard/admin/addPriorty";
import NotFoundPage from "./helpComponents/notFoundPage";
import { smartDashboardLoader } from "../service/route-loaders";
import Dashboard from "./dushboard/Dushboard";


const Routes = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        errorElement: <NotFoundPage />,


        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "login", element: <Login />
            },     
            {
                path: "register", element: <Register />
            },
            {
                path: "dashboard",
                element: <ProtectedRoute roles={["customer", "agent", "admin"]}><Dashboard /></ProtectedRoute>,
                loader: smartDashboardLoader
            },
            {
                path: "tickets",
                element: <ProtectedRoute roles={["customer", "agent", "admin"]}><Dashboard /></ProtectedRoute>,
                loader: smartDashboardLoader
            },
            {
                path: "dashboardCustomer",
                element: <ProtectedRoute roles={["customer"]}><DushboardCustomer /></ProtectedRoute>,
                loader: getTicket,
                action: ticketAction

            },
            {
                path: "tickets/:ticketId",
                element: <ProtectedRoute roles={["customer", "agent", "admin"]}><ShowConversation /></ProtectedRoute>,
                loader: getComent,
                action: comentAction
            },
            {
                path: "dashboardAgent",
                element: <ProtectedRoute roles={["agent"]}><DashboardAgent /></ProtectedRoute>,
                loader: agentLoader,

            },
            {
                path: "dashboardAdmin",
                element: <ProtectedRoute roles={["admin"]}><DashboardAdmin /></ProtectedRoute>,
                loader: adminLoader, // קרא ישירות לכאן, לא wrapper
                action: deleteTicketAction
            },
            {
                path: "setStatus/:ticketId",
                element: <ProtectedRoute roles={["admin", "agent"]}></ProtectedRoute>,
                action: changeTicketStatus
            },
            {
                path: "changePriority/:ticketId",
                element: <ProtectedRoute roles={["admin"]}></ProtectedRoute>,
                action: changeTicketAdmin
            },
            {
                path: "changeAssignedTo/:ticketId",
                element: <ProtectedRoute roles={["admin"]}></ProtectedRoute>,
                action: changeTicketAdmin
            },
            {
                path: "changeStatus/:ticketId",
                element: <ProtectedRoute roles={["admin"]}></ProtectedRoute>,
                action: changeTicketAdmin
            },
            {
                path: "deleteTicket/:ticketId",
                element: <ProtectedRoute roles={["admin"]}></ProtectedRoute>,
                action: deleteTicketAction
            },
            {
                path: "addStatus",
                element: <ProtectedRoute roles={["admin"]}></ProtectedRoute>,
                action: addStatus
            },
            {
                path: "addPriority",
                element: <ProtectedRoute roles={["admin"]}></ProtectedRoute>,
                action: addPriority
            },
            {
                path: "addUsers",
                element: <ProtectedRoute roles={["admin"]}></ProtectedRoute>,
                action: addUser
            },
            {
                path: "*",
                element: <NotFoundPage />,
            },

        ]
    }]);

export default Routes;
