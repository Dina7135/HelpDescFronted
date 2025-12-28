import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import DushboardCustomer from "./customer/dashboardCustomer";
import DashboardAgent from "./agent/dashboardAgent";
import DashboardAdmin from "./admin/dashboardAdmin";
import { Navigate } from "react-router-dom";

const Dashboard = () => {
    const { user } = useSelector((state: RootState) => state.auth);
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    switch (user?.role) {
        case "customer":
            return <DushboardCustomer />;
        case "agent":
            return <DashboardAgent />;
        case "admin":
            return <DashboardAdmin />;
        default:
            return <Navigate to="/login" replace />;
    }
};

export default Dashboard;