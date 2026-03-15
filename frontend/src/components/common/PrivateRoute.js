import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

// This component protects private routes
// If user is not logged in, redirect to login page
const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  // Show loading spinner while checking auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-eco-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-eco-500 border-t-transparent 
            rounded-full animate-spin mx-auto mb-4">
          </div>
          <p className="text-eco-600 font-semibold text-lg">Loading EcoQuest...</p>
        </div>
      </div>
    );
  }

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // If authenticated, show the page
  return children;
};

export default PrivateRoute;