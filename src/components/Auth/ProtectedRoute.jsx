import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, userRole, allowedRoles }) => {
    // If not role is provided or role doesn't match, redirect to dashboard
    // The main App component handles unauthenticated users (redirects to Login)
    if (!allowedRoles.includes(userRole)) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
};

export default ProtectedRoute;
