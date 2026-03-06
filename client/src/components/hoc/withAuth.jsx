import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const withAuth = (WrappedComponent) => {
    const AuthenticatedComponent = (props) => {
        const { user, loading } = useAuth();

        if (loading) {
            return <div className="p-8 text-center text-gray-500">Loading Configuration...</div>;
        }

        if (!user) {
            return <Navigate to="/login" replace />;
        }

        return <WrappedComponent {...props} />;
    };

    return AuthenticatedComponent;
};

export default withAuth;
