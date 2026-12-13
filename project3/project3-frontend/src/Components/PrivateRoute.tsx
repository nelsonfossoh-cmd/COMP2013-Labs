import { Outlet, Navigate } from "react-router-dom";
import type { UserRole } from "../types/authTypes";
import useAuth from "../hooks/useAuth";

interface PrivateRouteProps {
    requireRole: UserRole;
}

export default function PrivateRoute({ requireRole }: PrivateRouteProps) {
    const { isAuthenticated, currentUser } = useAuth();
    if (!isAuthenticated) {
        return <Navigate to="/login" />
    }

    if (currentUser?.role !== requireRole) {
        return <Navigate to="/not-authorized" replace />
    }
    return <Outlet />;
}