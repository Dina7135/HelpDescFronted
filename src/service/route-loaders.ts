import { redirect } from "react-router-dom";
import { store } from "../store/store";
import { getTicket } from "./tickets";
import { loader as adminLoader  } from "../components/dushboard/admin/dashboardAdmin";
import { agentLoader } from "../components/dushboard/agent/dashboardAgent";

export const smartDashboardLoader = async () => {
   const user = store.getState().auth.user;

    if (!user || !user.role) {
        return redirect('/login');
    }
    const role = user.role;
    if (role === 'admin') {
        console.log("Running ADMIN loader from route-loaders.ts...");
        const [tickets] = await Promise.all([
            getTicket(),
            adminLoader()
        ]);
        return tickets;
    }

    if (role === 'agent') {
        console.log("Running AGENT loader from route-loaders.ts...");
        return agentLoader();
    }

    console.log("Running CUSTOMER loader from route-loaders.ts...");
    return getTicket();
};
