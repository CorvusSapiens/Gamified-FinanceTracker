import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
    children: React.ReactNode;
    requiredRole?: string[];
}

const ProtectedRoute = ({ children, requiredRole }: ProtectedRouteProps) => {
    const token = localStorage.getItem('token');
    if (!token) {
        return <Navigate to='/login' replace />;
    }

    const userRole = localStorage.getItem('role') ?? '';
    if (requiredRole && !requiredRole.includes(userRole)){
        return <Navigate to='/unauthorised' />;
    }

    return children;
}

export default ProtectedRoute;
