

import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import type { RootState } from '../../store/store';

interface ProtectedRouteProps {
    roles: string[];
    children?: React.ReactNode;
}

const ProtectedRoute = ({ children, roles }: ProtectedRouteProps) => {
    const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);

    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }

    if (!user || !roles.includes(user.role)) {
        return <Navigate to="/" replace />;
    }

    return <> {children}</>
};

export default ProtectedRoute;